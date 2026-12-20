import route from '../route.json';
import {layers,decor} from '../../.generated/route-art.ts';
import {drawCamp,drawLandscape} from './landscape.ts';
import cavernURL from './pixel/cavern.png';
import groundURL from './pixel/battle-ground.png';

function image(url:string){
  const img=new Image();
  img.src=url;
  return img;
}

function surface(){
  const canvas=document.createElement('canvas');
  canvas.width=960;
  canvas.height=504;
  return canvas.getContext('2d')!;
}

const ground=image(groundURL),cavern=image(cavernURL);
let cache:{stage:number;images:HTMLImageElement[];ready:Promise<unknown>}|undefined;

// Decode the current set during shopping and reuse it during replays.
function battleArt(stage:number){
  if(cache?.stage===stage)return cache;
  const images=layers[stage].map(image);
  const ready=Promise.all([ground,...images].map(im=>im.decode())).then(()=>true,()=>false);
  return cache={stage,images,ready};
}

export function mountCamp(root:HTMLElement,stage:number){
  const config=route.rounds[stage];
  const camp=document.createElement('div');
  camp.className='route-camp';
  camp.setAttribute('aria-hidden','true');
  camp.dataset.scene=String(config.scene);
  const ctx=surface();
  camp.append(ctx.canvas);
  for(const item of config.items){
    const img=image(decor[item.id]);
    img.alt='';
    img.style.left=item.x+'%';
    img.style.top=item.y+'%';
    img.style.width=item.size+'%';
    img.style.opacity=String(item.opacity/100);
    img.style.transform='translate(-50%,-50%)'+(item.flip?' scaleX(-1)':'');
    camp.append(img);
  }
  root.prepend(camp);
  void cavern.decode().then(()=>{
    if(camp.isConnected)drawCamp(ctx,config,cavern);
  },()=>{}); // The original cave remains underneath if decoding fails.
  battleArt(stage);
}

export function mountBackdrop(host:HTMLElement,stage:number){
  const config=route.rounds[stage];
  const {images,ready}=battleArt(stage);
  const ctx=surface(),buffer=surface();
  let offset=0,loaded=false;
  const paint=()=>drawLandscape(ctx,buffer,config,images,ground,offset);
  host.dataset.scene=String(config.scene);
  void ready.then(ok=>{
    if(!ok||!host.isConnected)return;
    loaded=true;
    paint();
    host.replaceChildren(ctx.canvas);
  });
  return {
    horizon:config.horizon/100,
    move(cameraFraction:number){
      const dx=cameraFraction*ctx.canvas.width*config.depth/100;
      if(dx===offset)return;
      offset=dx;
      if(loaded)paint();
    },
  };
}
