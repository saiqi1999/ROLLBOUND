import {WHEEL_SIZE,WHEEL_WIDTH} from '../../src/shop/wheel.ts'
import {add,mul,mix,clamp} from './plan.js'
import {flat,spin} from './geometry.js'

// Board cards are miniatures of the cards in hand. Keep the frame inside
// the original table footprint, just behind the near fan of cards.
export const scale=.75
export const boardZ=-.33
export function frameSize(p){
 return {w:(p.width+p.padding)*scale*WHEEL_WIDTH+.15,h:(p.length+p.padding)*scale*WHEEL_WIDTH+.15}
}
export function slot(p,i){
 const mid=(WHEEL_WIDTH-1)*.5
 return [(i%WHEEL_WIDTH-mid)*(p.width+p.padding)*scale,.015,
  boardZ+(Math.floor(i/WHEEL_WIDTH)-mid)*(p.length+p.padding)*scale]
}
export const twist=i=>i%2?-.011:.009
export function resting(p,i){
 return {center:add(slot(p,i),[0,1,0],p.thick*scale*.5+.01),axis:spin(flat,twist(i)),size:scale}
}
export function rotate(slots){
 const out=Array(WHEEL_SIZE)
 slots.forEach((k,i)=>{out[(i%WHEEL_WIDTH)*WHEEL_WIDTH+WHEEL_WIDTH-1-Math.floor(i/WHEEL_WIDTH)]=k})
 return out
}
// Project the pointer onto the physical table. This includes the gaps between
// cards, and makes the highlighted open cell independent of camera angle.
export function tablePoint(cam,[x,y],height=.015){
 const [u,v,n]=cam.basis
 const dir=add(add(mul(n,-1),u,x/cam.f),v,y/cam.f)
 if(dir[1]>=-.00001)return null
 return add(cam.eye,dir,(height-cam.eye[1])/dir[1])
}
export function nearest(p,slots,point){
 if(!point)return -1
 const {w,h}=frameSize(p)
 if(Math.abs(point[0])>w*.5+.08||Math.abs(point[2]-boardZ)>h*.5+.08)return -1
 let best=-1,min=Infinity
 for(let i=0;i<slots.length;i++){
  if(slots[i])continue
  const pos=slot(p,i)
  const d=(pos[0]-point[0])**2+(pos[2]-point[2])**2
  if(d<min){best=i;min=d}
 }
 return best
}
export function held(p,cam,pointer){
 const center=tablePoint(cam,pointer,.22+p.thick)
 if(!center)return null
 center[2]-=.18
 return {center,axis:flat,size:scale}
}
// One eased distance on a straight line, no loft or overshoot.
export function slidePose(start,end,fraction){
 const t=1-(1-clamp(fraction))**3
 const lerp=(a,b)=>a.map((v,i)=>mix(v,b[i],t))
 const unit=v=>mul(v,1/Math.hypot(...v))
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
 const x=unit(lerp(start.axis[0],end.axis[0]))
 const y=unit(cross(lerp(start.axis[2],end.axis[2]),x))
 return {center:lerp(start.center,end.center),axis:[x,y,cross(x,y)],size:mix(start.size,end.size,t)}
}
