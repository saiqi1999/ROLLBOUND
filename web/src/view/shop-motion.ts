const orbArt=new Image();
const flashArt=new Image();
orbArt.src=import.meta.env.BASE_URL+'art/purchase-orb.png';
flashArt.src=import.meta.env.BASE_URL+'art/purchase-flash.png';

// Integrating the sigmoid makes speed rise through the flight. The position still ends at 100%.
const flightDistance=(t:number)=>.10*t+Math.log1p(Math.exp(11*(t-.46)))/11;
const initialDistance=flightDistance(0),totalDistance=flightDistance(1)-initialDistance;
const flightSamples=Array.from({length:25},(_,index)=>{
  const time=index/24;
  return {time,progress:(flightDistance(time)-initialDistance)/totalDistance};
});

type Point={x:number;y:number};

function center(element:HTMLElement,bounds:DOMRect):Point{
  const box=element.getBoundingClientRect();
  return {x:box.left-bounds.left+box.width/2,y:box.top-bounds.top+box.height/2};
}

function showOrb(layer:HTMLElement,art:HTMLImageElement,at:Point,size:number){
  const orb=art.cloneNode() as HTMLImageElement;
  orb.alt='';
  orb.className='purchase-orb';
  orb.style.left=at.x+'px';
  orb.style.top=at.y+'px';
  orb.style.width=size+'px';
  layer.append(orb);
  return orb;
}

function flashAt(layer:HTMLElement,point:Point,size:number){
  if(!flashArt.naturalWidth)return;
  const flash=showOrb(layer,flashArt,point,size);
  flash.animate([
    {transform:'scale(.65)',opacity:.75},
    {transform:'scale(1.05)',opacity:.62,offset:.3},
    {transform:'scale(1.45)',opacity:0},
  ],{duration:170,easing:'ease-out'}).onfinish=()=>flash.remove();
}

export function paintRecruitFlights(root:HTMLElement){
  const incoming=new Set([...root.querySelectorAll<HTMLElement>('[data-recruit-for]')].map(orb=>orb.dataset.recruitFor));
  for(const tile of root.querySelectorAll<HTMLElement>('#reels [data-unit-id]')){
    tile.classList.toggle('recruit-arriving',incoming.has(tile.dataset.unitId));
  }
}

export function clearRecruitFlights(root:HTMLElement){
  root.querySelector('.purchase-fx')?.replaceChildren();
  paintRecruitFlights(root);
}

export function playRecruitFlights(root:HTMLElement,source:HTMLElement,ids:Set<string>){
  const layer=root.querySelector<HTMLElement>('.purchase-fx');
  const portrait=source.closest('.offer')?.querySelector<HTMLElement>('.party');
  if(!layer||!portrait||!orbArt.naturalWidth||typeof layer.animate!=='function'||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;

  const bounds=layer.getBoundingClientRect();
  const origin=center(portrait,bounds);
  const targets=[...root.querySelectorAll<HTMLElement>('#reels [data-unit-id]')]
    .filter(tile=>ids.has(tile.dataset.unitId!));
  if(!targets.length){
    flashAt(layer,origin,Math.max(20,Math.min(31,portrait.clientWidth*.38)));
    return;
  }

  for(const [index,tile] of targets.entries()){
    const id=tile.dataset.unitId!;
    const target=center(tile.querySelector<HTMLElement>('.sprite')??tile,bounds);
    const dx=target.x-origin.x,dy=target.y-origin.y;
    const lift=Math.min(36,Math.hypot(dx,dy)*.085);
    const size=Math.max(18,Math.min(34,tile.clientWidth*.32));
    const orb=showOrb(layer,orbArt,origin,size);
    orb.dataset.recruitFor=id;
    tile.classList.add('recruit-arriving');
    const flight=orb.animate(flightSamples.map(({time,progress})=>({
      offset:time,
      transform:`translate(${dx*progress}px, ${dy*progress-4*lift*progress*(1-progress)}px) scale(${.76+.24*Math.min(1,time*4)})`,
      opacity:Math.min(1,.50+time*4),
    })),{duration:520,delay:index*62,fill:'both'});
    const finish=(landed:boolean)=>{
      if(!orb.isConnected)return;
      orb.remove();
      // Another purchase can redraw the wheel while the first orb is in flight.
      const current=root.querySelector<HTMLElement>('#reels [data-unit-id="'+CSS.escape(id)+'"]');
      if(!current)return;
      current.classList.remove('recruit-arriving');
      if(!landed)return;
      const landing=center(current.querySelector<HTMLElement>('.sprite')??current,layer.getBoundingClientRect());
      flashAt(layer,landing,size);
    };
    flight.onfinish=()=>finish(true);
    flight.oncancel=()=>finish(false);
  }
}
