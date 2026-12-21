import {sequence} from './looks.js'
const tau=Math.PI*2
const clamp=t=>Math.max(0,Math.min(1,t))
let active,origin=0
export function stop(){
 active?.close()
 active=null
}
export function transport(name,value){
 if(name==='seek'&&!active)return
 active?.control(name,value)
}
function line(ctx,points,color,width){
 ctx.beginPath()
 for(const [x,y] of points)ctx.lineTo(x,y)
 ctx.strokeStyle=color
 ctx.lineWidth=width
 ctx.stroke()
}
function ring(ctx,r,color,width){
 ctx.beginPath()
 ctx.arc(0,0,r,0,tau)
 ctx.strokeStyle=color
 ctx.lineWidth=width
 ctx.stroke()
}
function star(ctx,x,y,r){
 ctx.fillRect(x-r,y-1,2*r,2)
 ctx.fillRect(x-1,y-r,2,2*r)
}
function beam(ctx,w,a,b,t){
 if(!w.beam||t<0||t>1)return
 const at=u=>[a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u-([2,6].includes(w.beam)?4*u*(1-u)*w.arc:0)]
 const [x,y]=at(t)
 ctx.save()
 ctx.globalAlpha=w.strength/100*clamp((1-t)*6)
 ctx.shadowBlur=8;ctx.shadowColor=w.light;ctx.fillStyle=w.target
 if(w.beam===4){
  ctx.translate(a.x,a.y)
  ring(ctx,t*Math.hypot(a.x-b.x,a.y-b.y),w.light,w.stroke)
 }else if(w.beam===3){
  const path=Array.from({length:15},(_,i)=>{
   const [px,py]=at(i/14)
   const noise=Math.sin(i*9+Math.floor(t*6))*Math.sin(i*Math.PI/14)*w.arc*.45
   const len=Math.hypot(a.x-b.x,a.y-b.y)||1
   return [px+noise*(a.y-b.y)/len,py+noise*(b.x-a.x)/len]
  })
  line(ctx,path,w.light,w.stroke+2)
  line(ctx,path,'white',w.stroke/2)
 }else{
  for(let i=0;i<20;i++){
   const u=t-i*w.trail/2000
   if(u<=0)break
   const pt=at(u)
   const size=w.stroke*(1-i/20)
   if(w.beam===6)star(ctx,...pt,size*(1+i%3))
   else line(ctx,[pt,at(Math.max(0,u-w.trail/2000))],i<4?w.target:w.light,w.beam===5?size*4*Math.sin(i*.16):size)
  }
  star(ctx,x,y,w.stroke*2)
  ctx.fillStyle='white';ctx.fillRect(x-2,y-2,4,4)
 }
 ctx.restore()
}
function burst(ctx,w,slot,t,color){
 const peak=Math.sin(Math.PI*t)
 const a=t*tau*w.turns*(w.reverse?-1:1)
 let x=0,y=0,angle=0
 if(w.motion===1||w.effect===2)y=-peak*w.orbit
 if(w.motion===2){x=w.orbit*(Math.cos(a)-1);y=w.orbit*Math.sin(a)}
 if(w.motion===3)angle=a
 if(w.motion===4)x=Math.sin(t*tau*4)*w.orbit*(1-t)
 slot.sprite.style.transform='translate('+x+'px,'+y+'px) rotate('+angle+'rad) scale('+(1+peak*(w.zoom/100-1))+')'
 const r=w.radiusFX
 ctx.save()
 ctx.translate(slot.x,slot.y)
 ctx.globalAlpha=peak*w.strength/100
 ctx.shadowColor=color;ctx.shadowBlur=9;ctx.fillStyle=color
 const width=slot.width-3,height=slot.height-3
 if(w.effect===0||w.effect===4){
  ctx.globalAlpha*=w.effect ? .85 : .45
  if(w.effect)ctx.fillStyle='#fff'
  ctx.fillRect(-width/2,-height/2,width,height)
 }else if(w.effect===1){
  ctx.strokeStyle=color;ctx.lineWidth=w.stroke
  ctx.strokeRect(-width/2,-height/2,width,height)
  ctx.setLineDash([(width+height)*.42,(width+height)*.58])
  ctx.lineDashOffset=-t*(width+height)
  ctx.strokeStyle='white';ctx.strokeRect(-width/2,-height/2,width,height)
 }else if(w.effect===3){
  ring(ctx,r*t,color,w.stroke)
  ring(ctx,r*t*.74,'white',1)
 }else if(w.effect===5){
  ctx.rotate(a/3)
  ring(ctx,r,color,2)
  for(let j=0;j<2;j++){
   ctx.rotate(Math.PI)
   line(ctx,Array.from({length:4},(_,i)=>[Math.sin(i*tau/3)*r,Math.cos(i*tau/3)*r]),color,1.5)
  }
 }else if(w.effect===6){
  for(const d of [-1,1]){
   ctx.beginPath();ctx.moveTo(-r*d,r);ctx.quadraticCurveTo(r*d*t,r*t,r*d,-r)
   ctx.lineTo(0,0);ctx.fill()
  }
 }else if(w.effect===7){
  ctx.rotate(t*.65)
  star(ctx,0,0,r*peak)
  ctx.rotate(Math.PI/4);star(ctx,0,0,r*.6*peak)
 }
 ctx.shadowBlur=0
 for(let i=0;i<w.sparks;i++){
  const d= r*(.24+.86*t)*(1+(i%3)*.17)
  ctx.fillStyle=i%2?color:'#fff'
  const px=Math.cos(i*2.4)*d,py=Math.sin(i*2.4)*d+6*t*t
  if(i%4)ctx.fillRect(px,py,3,3)
  else star(ctx,px,py,4)
 }
 ctx.restore()
}
export function play(w,spin=false,index=origin){
 stop()
 const grid=document.querySelector('#reels')
 if(!grid)return
 const rect=grid.getBoundingClientRect()
 const slots=new Map()
 for(const el of grid.querySelectorAll('[data-wheel-slot]')){
  const sprite=el.querySelector('.unit .sprite')
  if(!sprite)continue
  const box=el.getBoundingClientRect()
  slots.set(+el.dataset.wheelSlot,{sprite,x:box.left+box.width/2-rect.left,y:box.top+box.height/2-rect.top,width:box.width,height:box.height})
 }
 const ids=sequence([...slots.keys()].sort((a,b)=>a-b),index,w.path,w.limit)
 if(!ids.length)return
 origin=ids[0]
 const canvas=document.createElement('canvas')
 canvas.width=grid.clientWidth;canvas.height=grid.clientHeight
 canvas.style.cssText='position:absolute;inset:0;z-index:8;pointer-events:none'
 grid.append(canvas)
 const ctx=canvas.getContext('2d')
 ctx.lineCap='round'
 const cols=spin?[...grid.querySelectorAll('.reel')]:[]
 const start=spin?w.roll+w.stagger*(cols.length-1):0
 const events=ids.map((id,i)=>{
  const from=i&&w.scatter?slots.get(ids[w.scatter===2?0:i-1]):null
  const launch=(w.scatter?w.duration*.42:w.duration)+w.pause
  const time=start+(i?(w.scatter===2?1:i)*(launch+(from?w.travel:0)):0)
  return {from,to:slots.get(id),time,color:i?w.target:w.light}
 })
 const end=events.at(-1).time+w.duration
 let frame,paused=false,clock=0,last=performance.now()
 function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height)
  cols.forEach((col,i)=>{
   const u=clamp(clock/(w.roll+i*w.stagger))
   col.style.translate=u===1?'':'0 '+Math.sin(u*tau*5)*(1-u)*22+'%'
   col.style.filter=u===1?'':'blur('+(1-u)*3+'px)'
  })
  for(const {from,to,time,color} of events){
   if(from&&w.travel)beam(ctx,w,from,to,1+(clock-time)/w.travel)
   const t=(clock-time)/w.duration
   if(t>=0&&t<1)burst(ctx,w,to,t,color)
   else to.sprite.style.transform=''
  }
  parent.timeline?.(Math.min(clock,end),end,paused)
 }
 function tick(now){
  clock+=Math.max(0,now-last)*w.speed/100;last=now
  if(clock>=end+(w.loop?w.hold:0)){
   if(w.loop)clock=0
   else paused=true
  }
  draw()
  if(!paused)frame=requestAnimationFrame(tick)
 }
 active={
  control(name,value){
   cancelAnimationFrame(frame)
   if(name==='seek'){clock=end*value;paused=true}
   else{paused=!paused;if(!paused&&clock>=end)clock=0}
   last=performance.now();draw()
   if(!paused)frame=requestAnimationFrame(tick)
  },
  close(){
   cancelAnimationFrame(frame);canvas.remove()
   for(const {to} of events)to.sprite.style.transform=''
   for(const col of cols){col.style.translate='';col.style.filter=''}
   parent.timeline?.(0,0,true)
  }
 }
 frame=requestAnimationFrame(tick)
}
