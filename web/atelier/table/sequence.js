import {WHEEL_WIDTH,WHEEL_SIZE} from '../../src/shop/wheel.ts'
import {slot,scale as boardScale,held,nearest,tablePoint} from './board.js'
import {mix,ease,rad,axes,camera,timing,add,mul} from './plan.js'
import {flat,vertexStream,white} from './geometry.js'
import {tile,heroes,paint,random} from './surfaces.js'
import {rgb,renderer} from './light.js'
import {desk,lamp} from './desk.js'

export function initialShop(){
 const slots=Array(WHEEL_SIZE).fill(null)
 const middle=WHEEL_WIDTH+1
 slots[0]='archer'
 slots[WHEEL_WIDTH-1]='wizard'
 slots[middle]='templar'
 slots[WHEEL_SIZE-WHEEL_WIDTH]='guard'
 slots[WHEEL_SIZE-1]='plumeDuelist'
 return {slots,handCards:heroes.slice(5,9),money:18,locked:false,chosen:-1,cycles:0,slides:new Map(),target:-1}
}
export function scene(canvas,atlas,art,wood){
 let draw=renderer(canvas,atlas,art.roster,wood)
 let m=vertexStream(draw.portable)
 if(!draw.portable)atlas.onContextLoss?.(()=>{
  draw=atlas.fallback(canvas,atlas,art.roster,Error('图形上下文已丢失'))
  m=vertexStream(true)
 })
 let cam,aspect,ink=''
 function dropInfo(p,s,pointer){
  const lens=camera(p,0,s.orbit)
  const target=nearest(p,s.slots,tablePoint(lens,pointer))
  return {target,pose:held(p,lens,pointer)}
 }
 function render(p,s,clock,w,h){
  const {panel,glow}=m
  const t=s.t,{deploy}=timing(p)
  cam=camera(s.live?{...p,steady:true}:p,t,s.orbit);aspect=w/h
  s.studio?.camera(cam,p,s)
  const live=s.live
  const newInk=[live?.revision,s.money,s.locked,p.ink,p.paper,p.fiber,p.purseStyle,p.purseBase,p.purseInk,p.purseMetal].join('/')
  if(ink!==newInk||atlas.live!==live){atlas.live=live;ink=newInk;paint(atlas,p,s.money,live)}
  const normalizedTime=t>0?t:clock
  const onTable=ease(t/p.move),clear=ease((t-deploy+.52)/1.45)
  const key=rgb(p.key),flame=rgb(p.flame)
  const flick=1+p.flicker*(.56*Math.sin(normalizedTime*6.2)+.35*Math.sin(normalizedTime*14))
  const light={battle:onTable,
   axes:axes(Math.atan2(p.kx,p.kz)/rad,Math.atan2(p.ky,Math.hypot(p.kx,p.kz))/rad),
   colors:{source:[p.kx,p.ky,p.kz],key:mul(key,p.power),ambient:mul(rgb(p.sky),p.ambient),
    candle:lamp(p),flame:mul(flame,p.fire*flick)},
   bars:ease(t/p.curtain)*p.bars/100,
   dof:p.dof*mix(.09,1,onTable),
   focus:cam.d+p.focus
  }
  m.reset()
  desk(m,p,s,cam,t,normalizedTime)
  function portrait(k,foot,basis,scale,action,sec,flip=false,flash=0,side){
   const frames=art.frames[k],b=frames.bounds
   const strip=frames[action==='card'?'idle':action]
   const i=action==='attack'||action==='death'?Math.min(strip.length-1,Math.floor(sec*strip.length)):Math.floor(sec*10)%strip.length
   const [x,y,n]=basis,dir=flip?-1:1
   const pos=add(add(foot,x,dir*(40-b.mid)*scale),y,(b.bottom-32)*scale)
   if(p.battleFX&&action!=='card')p.battleFX.firstCaster??=m.vertexCount
   panel(pos,80*scale,64*scale,[mul(x,dir),y,n],white,action==='card'?9:4,strip[i],flash+(side===1?2:0))
  }
  for(let i=0;i<WHEEL_SIZE;i++){
   const pos=slot(p,i),mark=s.target===i||live?.lit?.has('s'+i)
   const W=p.width*boardScale,H=p.length*boardScale
   panel(pos,W,H,flat,mul(white,(mark?2.65:1.14)*mix(1,p.trace,clear)),5,tile(16))
   if(!t)m.targets.push(['s'+i,pos,W,H,flat])
  }
  s.compose({m,p,cam,t,art,portrait,clock:normalizedTime})
  // Amber pin lights behind the desk stay in world space as the lens moves.
  const rand=random(63)
  for(let i=0;i<31;i++){
   const x=rand()*26-13,y=rand()*4.8,z=-10-rand()*3
   const c=i%4===0?[.12,.48,.44]:flame
   const pos=[x,y,z]
   glow(pos,1.9,2.6,cam.basis,c,.071*flick*p.fire)
   glow(pos,.24,.27,cam.basis,c,.32*p.fire)
  }
  draw(m.finish(),cam,light,p,w,h)
  live?.project?.(m.targets,cam,light.colors)
 }
 return {render,dropInfo,pick:(x,y)=>cam&&m.pick(x,y,cam,aspect)}
}
