import {liveEntry,timing,waveAt,type EntryPlan} from './entry-plan.ts';
import {drawArrival,type Arrival} from './entry-paint.ts';
import {WHEEL_WIDTH} from '../shop/wheel.ts';
import './entry.css';

export function illuminate(root:HTMLElement,p:EntryPlan=liveEntry){
  const shop=root.querySelector<HTMLElement>('.shop')!;
  shop.dataset.edge=String(p.edge);
  for(const [k,v] of Object.entries({ink:p.edgeColor,zone:p.zoneColor,width:p.edgeWidth+'px',glow:p.edgeGlow+'px',power:p.edgePower/100,pulse:p.pulse+'ms'}))
    shop.style.setProperty('--play-'+k,String(v));
  shop.toggleAttribute('data-pulse',!!p.pulse);
}
type Release={x:number;y:number;image:HTMLImageElement};
type Report=(time:number,end:number,paused:boolean)=>void;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');

// One transparent layer and clock per shop. Each transaction owns an independent
// track keyed by symbol ID, never by a DOM node that the next purchase replaces.
export function entryPlayer(root:HTMLElement,p:EntryPlan=liveEntry,report?:Report){
  let shots:Arrival[]=[],cells:HTMLElement[]=[],images:(HTMLElement|null)[]=[];
  let board:HTMLElement|null=null;
  let elapsed=0,end=0,frame=0,previous=0,previousEnd=0,paused=false;
  const canvas=document.createElement('canvas');
  canvas.className='entry-layer';canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d');
  const cue=timing(p);
  function resetTransforms(){
    if(board)board.style.removeProperty('transform');
    for(const el of images)if(el)el.style.removeProperty('transform');
    for(const cell of cells)cell.removeAttribute('data-in-flight');
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;paused=false;previousEnd=0;
    resetTransforms();
    shots=[];cells=[];images=[];board=null;end=elapsed=0;
    canvas.remove();report?.(0,0,true);
  }
  function paint(){
    if(!ctx)return;
    if(!board?.isConnected||board.hasAttribute('aria-busy')){stop();return;}
    ctx.clearRect(0,0,innerWidth,innerHeight);
    const waves=cells.map(()=>({x:0,y:0,scale:0,hidden:false}));
    let shift=0;
    for(const s of shots){
      const age=elapsed-s.start-cue.hit;
      const idx=cells.findIndex(cell=>Number(cell.dataset.wheelSlot)===s.slot);
      const cell=cells[idx];
      if(s.symbol&&cell?.firstElementChild?.getAttribute('data-symbol')!==s.symbol)continue;
      if(s.symbol&&age<0)waves[idx].hidden=true;
      if(s.slot>=0&&age>=0){
        if(age<p.rebound){
          const u=age/p.rebound;
          waves[idx].scale+=Math.sin(u*2*Math.PI)*(1-u)**2*p.squash/55;
        }
        if(p.shake>=2)shift+=waveAt(p,age,0)*s.unit*p.board/100;
        if(p.shake===1||p.shake===3)cells.forEach((neighbor,i)=>{
          if(!images[i]||i===idx)return;
          const slot=Number(neighbor.dataset.wheelSlot);
          const dx=slot%WHEEL_WIDTH-s.slot%WHEEL_WIDTH,dy=Math.floor(slot/WHEEL_WIDTH)-Math.floor(s.slot/WHEEL_WIDTH);
          const d=Math.max(Math.abs(dx),Math.abs(dy));
          const wave=waveAt(p,age,d)*p.force*s.unit/100/d;
          waves[i].x+=wave*dx;waves[i].y+=wave*dy;
        });
      }
      drawArrival(ctx,p,s,elapsed);
    }
    // Only the portraits move. Buttons and drop hit areas stay in place.
    const bound=shots[0].unit*.18;
    const limit=(x:number)=>Math.max(-bound,Math.min(x,bound));
    board.style.transform=shift?'translateY('+limit(shift)+'px)':'';
    cells.forEach((cell,i)=>{
      const {x,y,scale,hidden}=waves[i],img=images[i];
      cell.toggleAttribute('data-in-flight',hidden);
      if(img)img.style.transform=x||y||scale?'translate('+limit(x)+'px,'+limit(y)+'px) scale('+(1+scale)+','+(1-scale)+')':'';
    });
    report?.(elapsed,end,paused);
  }
  function tick(now:number){
    frame=0;
    elapsed=Math.min(end,elapsed+Math.max(0,now-previous)*p.speed/100);
    previous=now;
    if(elapsed>=end&&report&&p.loop){
      if(now-previousEnd<p.hold&&previousEnd){frame=requestAnimationFrame(tick);return;}
      if(!previousEnd)previousEnd=now;
      else{elapsed=0;previousEnd=0;}
    }
    paint();
    if(!end)return;
    if(elapsed<end||report&&p.loop)frame=requestAnimationFrame(tick);
    else if(!report)stop();
    else{paused=true;report(elapsed,end,true);}
  }
  function resume(){
    if(!end)return;
    cancelAnimationFrame(frame);paused=false;previous=performance.now();previousEnd=0;
    frame=requestAnimationFrame(tick);
  }
  function control(action:string,value=0){
    if(!end)return;
    if(action==='pause'&&paused){
      if(elapsed===end)elapsed=0;
      resume();return;
    }
    cancelAnimationFrame(frame);frame=0;paused=true;
    if(action==='seek')elapsed=value*end;
    paint();
  }
  function capture(drop:Release,tagSlot?:number){
    if(!ctx||(!report&&reduced.matches))return;
    const existing=new Set(Array.from(root.querySelectorAll<HTMLElement>('#reels [data-symbol]'),n=>n.dataset.symbol));
    return (offset=0)=>{
      if(paused||elapsed>=end)stop();
      resetTransforms();
      board=root.querySelector<HTMLElement>('#reels');
      if(!board)return;
      cells=Array.from(board.querySelectorAll<HTMLElement>('[data-wheel-slot]'));
      images=cells.map(c=>c.querySelector<HTMLElement>('.wheel-portrait,.spell>.sprite'));
      if(!canvas.isConnected){
        // Keep the raster deliberately coarse and bounded on high DPI devices.
        const pixel=Math.max(1,Math.round(innerHeight/400));
        canvas.width=Math.ceil(innerWidth/pixel);canvas.height=Math.ceil(innerHeight/pixel);
        ctx.setTransform(canvas.width/innerWidth,0,0,canvas.height/innerHeight,0,0);ctx.imageSmoothingEnabled=false;
        root.append(canvas);
      }
      const targets=cells.filter(cell=>{
        if(tagSlot!==undefined)return Number(cell.dataset.wheelSlot)===tagSlot;
        const id=cell.firstElementChild?.getAttribute('data-symbol');
        return id&&!existing.has(id);
      });
      if(!targets.length){
        // A full wheel sends the purchase to the roster instead of a fictitious slot.
        targets.push(root.querySelector<HTMLElement>('[data-act="roster"]')??board);
      }
      const unit=cells[0].getBoundingClientRect().height;
      targets.forEach((cell,i)=>{
        const slot=Number(cell.dataset.wheelSlot??-1);
        const img=slot>=0&&tagSlot===undefined?cell.querySelector<HTMLImageElement>('.sprite'):null;
        const rect=(img??cell).getBoundingClientRect(),start=elapsed+offset+Math.min(i,5)*52;
        const x=rect.left+rect.width/2,y=rect.top+rect.height/2;
        const h=img?rect.height:unit*(slot<0 ? .35 : .52);
        shots.push({slot,start,x,y,feet:y+h*.44,unit:slot<0?unit*.5:unit,
          symbol:img?cell.firstElementChild?.getAttribute('data-symbol')??undefined:undefined,
          source:{x:drop.x,y:drop.y},image:img??drop.image,w:img?rect.width:h,h});
        end=Math.max(end,start+cue.end);
      });
      // Manual streaks never wait for an earlier flight or extend its lifetime.
      if(!report)shots=shots.filter(s=>s.start+cue.end>elapsed);
      paint();if(!frame)resume();
    };
  }
  return {capture,stop,control};
}
