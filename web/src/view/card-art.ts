import {unitRaces,type Kind} from '../data.ts';
import type {liveFace} from './selection.ts';
import './card-art.css';

// Distant sky, horizon, sun, far relief, silhouette, and trim. Each family
// retains the same palette across the hand, with a stable scene for each card.
const palettes={
  neutral:['#23515b','#80ebc2','#fff0aa','#348682','#173543','#7be6be'],
  human:['#285984','#a3e3eb','#ffefaa','#517a99','#243959','#7ad7e9'],
  orc:['#244946','#b8dc79','#fff1a9','#53805b','#1e423b','#b6dd63'],
  undead:['#413170','#c796ed','#fff0e3','#6e558e','#302746','#d6a1ff'],
  demon:['#63213c','#ff8c52','#ffe69e','#b14246','#461f33','#ff865e'],
  spell:['#263899','#5bcce5','#faf6c2','#4265b7','#202350','#9eecff'],
  tag:['#894637','#f0bf5c','#fff2b7','#ba7043','#552f38','#ffd77b'],
  owned:['#372646','#906987','#f5cce4','#694779','#302336','#d1a2ca'],
};
const scenes=new Map<string,HTMLCanvasElement>();
function landscape(family:keyof typeof palettes,key:string){
  const previous=scenes.get(key);
  if(previous)return previous;
  const canvas=document.createElement('canvas');
  canvas.width=80;canvas.height=56;
  const c=canvas.getContext('2d')!;
  const [sky,horizon,sun,far,near,trim]=palettes[family];
  let state=47;
  for(const ch of key)state=(Math.imul(state,31)+ch.charCodeAt(0))>>>0;
  const rand=(n:number)=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return Math.floor(state*n/4294967296);};
  function block(x:number,y:number,w:number,h:number,color:string){
    c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  }
  const gradient=c.createLinearGradient(0,0,0,47);
  gradient.addColorStop(0,sky);gradient.addColorStop(1,horizon);c.fillStyle=gradient;c.fillRect(0,0,80,56);
  const sx=10+rand(16),sy=13+rand(13),r=5+rand(6);
  for(let j=-r;j<=r;j++){
    const half=Math.round(Math.sqrt(r*r-j*j));
    block(sx-half,sy+j,half*2,1,sun);
    if(family==='undead'&&j<r-3)block(sx-half+4,sy+j,Math.max(0,2*half-4),1,sky);
  }
  for(let i=0;i<24;i++){
    const x=rand(80),y=rand(35);
    block(x,y,1+rand(2),1,sun+'bc');
    if(i%4===0){block(x-1,y,3,1,sun);block(x,y-1,1,3,sun);}
  }
  for(let i=0;i<13;i++)block(rand(92)-11,rand(25)+8,rand(18)+3,1+rand(2),horizon+'88');
  for(let j=0;j<2;j++){
    const phase=rand(36);
    for(let i=0;i<80;i++){
      const m=Math.sin(i*.15+phase)*4+Math.cos(i*.36+phase)*2;
      block(i,34+j*8+m+rand(2),1,30,j?near:far);
    }
  }
  function pine(x:number,b:number,h:number){
    for(let i=0;i<h;i++){
      const w=Math.floor((i+i%6)/5);
      block(x-w,b-h+i,2*w+1,1,near);
    }
    block(x-1,b,2,5,near);
  }
  for(let side=0;side<2;side++){
    c.save();if(side){c.translate(80,0);c.scale(-1,1);}
    if(family==='orc'||family==='human'&&!side){
      for(let j=0;j<6;j++)pine(j*4,43+rand(4),rand(10)+24-j*3);
    }else if(family==='human'||family==='undead'){
      for(let j=0;j<3;j++){
        const x=j*8,y=13+rand(18);
        block(x,y,6,32,near);block(x-1,y,8,3,near);
        for(let i=0;i<6;i++)block(x+2-i*.65,y-6+i,i+1,1,near);
        block(x+1,y+5,1,3,sun);block(x+4,y+5,1,3,sun);
      }
    }else if(family==='demon'){
      for(let j=0;j<4;j++){
        const y=11+rand(18);
        for(let i=0;i<35;i++)block(j*5+(i>>2),y+i,1+(i>>2),1,near);
      }
      for(let j=0;j<15;j++)block(rand(19),rand(26)+28,1,2,sun);
    }else{
      for(let i=0;i<=32;i++){
        const y=13+32-i,x=7+Math.floor(19-Math.sqrt(361-Math.min(361,Math.max(0,i-13)**2)));
        block(x,y,2,1,sun+'a0');block(x+3,y,1,1,trim);
      }
      for(let j=0;j<4;j++)block(3+rand(16),23+rand(19),2,2,sun);
    }
    c.restore();
  }
  for(let j=0;j<17;j++)block(rand(80),rand(9)+46,rand(12)+2,1,far);
  scenes.set(key,canvas);return canvas;
}
export function composeCard(card:HTMLElement,{composition:layout,land,sky:brightness,scale}:Pick<typeof liveFace,'composition'|'land'|'sky'|'scale'>){
  card.dataset.composition=String(layout);
  const type=card.dataset.cardType!;
  const kind=card.querySelector<HTMLElement>('[data-kind]')?.dataset.kind as Kind|undefined;
  const family=kind?(unitRaces(kind)[0]??'neutral'):type==='held-tag'?'owned':type==='tag'?'tag':'spell';
  const portrait=card.querySelector<HTMLElement>('.hand-portrait')!;
  const art=portrait.querySelector('img')!;
  card.style.setProperty('--portrait-zoom',String(scale/100));
  if(land){
    const key=kind??type+'-'+art.getAttribute('src');
    card.dataset.family=family;
    const tint=palettes[family][5];
    card.style.setProperty('--affinity',tint);
    const canvas=document.createElement('canvas');
    canvas.width=80;canvas.height=56;canvas.className='card-scene';
    canvas.setAttribute('aria-hidden','true');
    const ctx=canvas.getContext('2d')!;
    if(land===1)ctx.drawImage(landscape(family,key),0,0);
    else{
      ctx.fillStyle=palettes[family][0];ctx.fillRect(0,0,80,56);
      ctx.fillStyle=tint+'50';
      for(let x=-56;x<80;x+=10)for(let i=0;i<56;i++)ctx.fillRect(x+i,i,2,1);
    }
    // Keep the foreground untouched. Tint only the illustration's sky.
    const shift=[...key].reduce((hash,k)=>(hash*37+k.charCodeAt(0))%47,0)-23;
    canvas.style.filter='brightness('+brightness+'%) hue-rotate('+shift+'deg)';
    portrait.append(canvas);
  }
  // The small identifier belongs to the overlapping hand, regardless of scenery.
  if(layout){
    const mark=art.cloneNode() as HTMLImageElement;
    mark.removeAttribute('style');
    mark.className='card-motif';
    mark.alt='';
    portrait.append(mark);
  }
}


// Measure the exposed strip without altering card width or moving the fan.
// The observer also covers rotation and resizing the workshop viewport.
let current:HTMLElement|undefined;
function measure(hand:HTMLElement){
  const first=hand.firstElementChild as HTMLElement|null,second=first?.nextElementSibling as HTMLElement|null;
  const visible=first&&second?(second.offsetLeft-first.offsetLeft)/first.offsetWidth:1;
  hand.dataset.overlap=visible<.48?'dense':visible<.78?'half':'light';
}
const observe=new ResizeObserver(()=>{if(current?.isConnected)measure(current);});
export function measureHand(hand:HTMLElement){
  if(current!==hand){
    observe.disconnect();
    current=hand;
    observe.observe(hand);
  }
  measure(hand);
}
