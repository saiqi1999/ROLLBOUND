import {handFrame} from '../tabletop/hand-frame.ts';
import plan from '../tabletop/plan.json';

// Move the painted layers together while leaving the article's hit area
// on the original fan. The price has its own offset and scale.
export function flatHand(tile:HTMLElement,drag:boolean,touch:boolean,x:number,y:number){
  const w=tile.offsetWidth,h=tile.offsetHeight;
  if(!w||!h)return;
  const r=tile.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  const a=-(parseFloat(getComputedStyle(tile).rotate)||0)*Math.PI/180;
  const cos=Math.cos(a),sin=Math.sin(a);
  const H=Math.min(innerHeight,tile.closest('.hand-tray')!.getBoundingClientRect().bottom);
  const price=tile.querySelector<HTMLElement>(':scope > .rb-cost');
  const scale=Number(price?.style.scale)||1;
  const overhang=price&&!drag?Math.max(0,price.offsetHeight*scale/2-price.offsetTop):0;
  const height=h+overhang;
  const point=touch||drag?{x:x/H,y:y/H,touch}:undefined;
  const {readHeight,dragHeight,fingerGap}=plan.table;
  // Some flat layouts already show very tall cards. Never shrink on hover.
  const read=Math.max(readHeight,Math.min(84,110*height/H));
  const box=handFrame(innerWidth/H,w/height,cx/H,drag?dragHeight:read,fingerGap,point,drag);
  const k=box.h*H/height;
  const dx=box.x*H-cx,dy=box.y*H+overhang*k/2-cy;
  const tx=dx*cos-dy*sin,ty=dx*sin+dy*cos;
  const transform=(x:number,y:number)=>'translate('+x+'px,'+y+'px) rotate('+a+'rad) scale('+k+')';
  tile.style.setProperty('--hand-print',transform(tx,ty));
  if(price){
    const u=price.offsetLeft-w/2,v=price.offsetTop-h/2;
    tile.style.setProperty('--hand-price',transform((tx+k*(u*cos-v*sin)-u)/scale,(ty+k*(u*sin+v*cos)-v)/scale));
  }
}
