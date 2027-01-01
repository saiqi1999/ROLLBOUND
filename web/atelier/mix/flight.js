import {add,clamp,ease,mix,mul,rad} from '../table/plan.js'
import {flat,spin,tilt,Y} from '../table/geometry.js'
import {resting,slidePose} from '../table/board.js'
import {rgb} from '../table/light.js'

const lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
// Reuse the board's orthonormal pose interpolation with an independent clock.
const between=(a,b,t)=>slidePose(a,b,1-Math.cbrt(1-t))
function screen(cam,aspect,d,x,y){
 const [right,up,back]=cam.basis
 return add(add(add(cam.eye,back,-d),right,x*aspect*d/cam.f),up,y*d/cam.f)
}
export function drawn(end,cam,aspect,q,index,elapsed){
 const t=clamp((elapsed-index*q.beat)/q.flight)
 if(t<=0)return null
 if(t>=1-1e-6)return end
 const u=1-(1-t)**2,arch=Math.sin(t*Math.PI),d=cam.d*.62
 const start={center:screen(cam,aspect,d,q.x*.02-1,1-q.y*.02),size:.32,
  axis:tilt(spin(cam.basis,q.turn*rad),.59)}
 const pose=between(start,end,u)
 pose.center=add(pose.center,cam.basis[1],arch*q.arc*d/cam.f)
 pose.size*=ease(t*4)*(1+.065*arch)
 return pose
}

export function journey(start,end,cam,q,time){
 const up=ease(time/q.lift),t=clamp((time-q.lift-q.hold)/q.flight)
 const v=q.mode===2?t*t*t:q.mode===1?ease(t):t*t*(2-t)
 const arc=Math.sin(Math.PI*t)
 const d=Math.min(cam.d*.57,6.3)
 const high={center:screen(cam,1,d,0,q.height*2-1),axis:cam.basis,size:q.size*d/cam.f*.43}
 // Keep the lifted card on its own side of the fan until release.
 high.center=add(high.center,cam.basis[0],start.center[0]*.24)
 const pose=between(between(start,high,up),end,v)
 pose.center=add(pose.center,Y,q.arc*arc)
 if(q.mode===1){
  pose.center=add(pose.center,cam.basis[0],(end.center[0]>0?-1:1)*arc*q.arc*.74)
  pose.axis=spin(pose.axis,.32*arc)
 }
 if(q.mode===2)pose.axis=tilt(pose.axis,-.32*arc)
 const hold=clamp((time-q.lift)/Math.max(.001,q.hold))
 pose.size*=1+.055*Math.sin(hold*Math.PI)
 return {pose,t,energy:up*(1-.74*v),impact:clamp((time-q.lift-q.hold-q.flight)/q.settle)}
}
function rim(m,p,pose,color,energy){
 if(!energy)return
 const {center,axis,size}=pose,[x,y,z]=axis,w=p.width*size,h=p.length*size
 const front=add(center,z,p.thick*size*.5+.009)
 m.glow(add(center,z,-.09),w*2.4,h*2.1,axis,color,.65*energy)
 for(const dir of [-1,1]){
  const a=add(front,x,dir*w*.497),b=add(front,y,dir*h*.497)
  m.glow(a,w*.26,h*1.67,axis,color,energy)
  m.glow(b,w*1.71,h*.22,axis,color,energy)
  m.panel(a,.016*w,h,axis,mul(color,energy*1.6),8)
  m.panel(b,w,.016*w,axis,mul(color,energy*1.6),8)
  const pt=add(a,y,dir*h*.49)
  m.glow(pt,.5*w,.5*w,axis,color,energy*.9)
  m.glow(pt,1.04*w,.067*w,axis,[1,.94,.8],energy*.95)
 }
}
function ring(m,center,r,width,color,power,segments,turn,broken){
 for(let i=0;i<segments;i++){
  const a=turn+Math.PI*2*i/segments,axis=spin(flat,a)
  const pos=add(center,axis[1],r),w=2*r*Math.tan(Math.PI/segments)*(broken?.72:1.02)
  m.glow(pos,w*2.1,width*7,axis,color,power*.8)
  m.panel(pos,w,width,axis,mul(color,power),8)
 }
}
export const landingTime=q=>q.lift+q.hold+q.flight
export function deploymentFold(q,time){
 const t=time-landingTime(q)
 return t<0?ease(time/q.lift):1-ease(t/q.settle)
}

export function flightFX({m,cam},p,q,start,target,time,draw){
 const end=resting(p,target)
 const {pose,energy,impact,t}=journey(start,end,cam,q,time),color=rgb(q.color)
 const ground=add(end.center,Y,p.thick*.5+.018)
 const intensity=q.power*energy
 if(t<1){
  m.contact([pose.center[0],.024,pose.center[2]],2.8,3,.46)
  draw(pose)
  rim(m,p,pose,color,intensity*.52)
  const steps=Math.ceil(q.trail*16)
  for(let i=1;i<=steps&&t>0;i++){
   const f=i/steps
   const a=journey(start,end,cam,q,time-q.flight*f*q.trail*.72).pose
   const w=a.size*(1-f*.88)
   const pos=add(a.center,a.axis[2],-.08)
   m.glow(pos,w*1.82,w*2.1,a.axis,color,.038*intensity)
   if(q.mode===1)for(const side of [-1,1]){
    const edge=add(pos,a.axis[0],side*p.width*a.size*.55)
    m.glow(edge,w*.64,w*.41,cam.basis,color,.25*intensity*(1-f))
   }
  }
 }
 const fade=1-ease(impact)
 if(fade>0){
  m.glow(ground,3.2,3.6,flat,color,t===1?1.08*q.shock*fade:.39*intensity)
  if(q.mode===1&&t<1&&intensity>0)
   ring(m,ground,.84+.14*(1-t),.026,color,intensity,12,time*3,true)
  if(t===1&&q.shock>0){
   const wave=(1-(1-impact)**3),size=q.mode===2?1.67:1.21
   ring(m,ground,.36+size*wave,.05*fade,color,1.75*q.shock*fade,q.mode===2?8:28,.39,q.mode===1)
   if(q.mode===2)for(let i=0;i<10;i++){
    const a=i*2.4,dist=wave*(.8+(i%4)*.36),h=Math.sin(impact*Math.PI)*(.36+i%3*.14)
    const pos=add(ground,[Math.cos(a)*dist,h,Math.sin(a)*dist])
    m.glow(pos,.32,.41,cam.basis,color,q.shock*fade)
    m.panel(pos,.07*fade,.21*fade,spin(cam.basis,a),mul(color,2*q.shock),8)
   }
  }
 }
}
