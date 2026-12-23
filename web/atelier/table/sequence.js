import {WHEEL_WIDTH,WHEEL_SIZE} from '../../src/shop/wheel.ts'
import {slot,scale as boardScale,held,resting,twist,slidePose,nearest,tablePoint} from './board.js'
import {mix,clamp,ease,rad,axes,camera,timing,add,mul} from './plan.js'
import {flat,spin,vertexStream,white} from './geometry.js'
import {tile,face,foes,heroes,paint,random} from './surfaces.js'
import {rgb,renderer} from './light.js'
import {fanPose} from './fan.js'
import {desk,lamp} from './desk.js'

const lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t))
const up=[0,1,0]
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
 const draw=renderer(canvas,atlas,art.roster,wood)
 const m=vertexStream(),{panel,box,contact,glow}=m
 let cam,aspect,ink=''
 const poses=[]
 function dropInfo(p,s,pointer){
  const lens=camera(p,0,s.orbit)
  const target=nearest(p,s.slots,tablePoint(lens,pointer))
  return {target,pose:held(p,lens,pointer)}
 }
 function render(p,s,clock,w,h){
  const t=s.t,{deploy,charge,hit}=timing(p)
  cam=camera(p,t,s.orbit);aspect=w/h
  const live=s.live
  const newInk=[live?.revision,s.money,s.locked,p.ink,p.paper,p.fiber].join('/')
  if(ink!==newInk||atlas.live!==live){atlas.live=live;ink=newInk;paint(atlas,p,s.money,s.locked,live)}
  const normalizedTime=t>0?t:clock
  const onTable=ease(t/p.move),clear=ease((t-deploy+.52)/1.45)
  const gold=rgb(p.gold),key=rgb(p.key),flame=rgb(p.flame)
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
  function portrait(k,foot,basis,scale,action,sec,flip=false,flash=0){
   const frames=art.frames[k],b=frames.bounds
   const strip=frames[action==='card'?'idle':action]
   const i=action==='attack'||action==='death'?Math.min(strip.length-1,Math.floor(sec*strip.length)):Math.floor(sec*10)%strip.length
   const [x,y,n]=basis,dir=flip?-1:1
   const pos=add(add(foot,x,dir*(40-b.mid)*scale),y,(b.bottom-32)*scale)
   panel(pos,80*scale,64*scale,[mul(x,dir),y,n],white,action==='card'?9:4,strip[i],flash)
  }
  function card(k,center,axis,r,id,raised=false){
   const W=p.width*r,H=p.length*r,thick=p.thick*r
   const highlighted=id&&(s.hover===id||id==='h'+s.chosen||live?.lit.has(id))
   const tint=k.disabled?.68:highlighted?1.16:1
   const front=add(center,axis[2],thick*.5+.003)
   if(highlighted)box(center,W+.055,H+.055,thick,axis,[1,.75,.26],8)
   box(center,W,H,thick,axis,[.52,.29,.104])
   panel(front,W,H,axis,mul(white,tint),raised?3:10,live?tile(k.tile):face(k))
   if(id&&!t&&(live||raised||(!s.drag&&s.spinAt<0)))m.targets.push([id,front,W,H,axis])
   const foot=add(add(front,axis[1],-H*.227),axis[2],.009)
   const kind=live?k.kind:k
   if(!kind)return
   const b=art.frames[kind].bounds
   const scale=Math.min(.514*H/b.h,.77*W/b.w)*p.icon
   if(!raised)portrait(kind,foot,axis,scale,'card',0)
   return {foot,scale}
  }
  const team=[]
  for(let i=0;i<WHEEL_SIZE;i++){
   const pos=slot(p,i),k=s.slots[i],id='s'+i
   const mark=s.target===i
   const W=p.width*boardScale,H=p.length*boardScale
   panel(pos,W,H,flat,mul(white,(mark?1.84:1.14)*mix(1,p.trace,clear)),5,tile(16))
   if(!k){if(!t)m.targets.push([id,pos,W,H,flat]);continue}
   const end=resting(p,i),slide=s.slides.get(i)
   if(slide&&(!live||slide.id===k.id)){
    const u=(clock-slide.start)*1000/p.slide
    if(u<1){
     const pose=slidePose(slide.pose,end,u)
     card(k,pose.center,pose.axis,pose.size,null)
     contact([pose.center[0],.018,pose.center[2]],W*1.46,H*1.38,.42)
     continue
    }
    s.slides.delete(i)
   }
   const r=ease((t-p.delay-Math.floor(i/WHEEL_WIDTH)*p.stagger)/p.rise)
   const lean=ease((t-deploy+.12)/.86)
   const center=add(end.center,up,-.36*clear+s.bump+(live?.lit.has(id)?.093:0))
   const basis=spin(end.axis,s.spin*2*Math.PI)
   const painted=card(k,center,basis,boardScale,id,true)
   if(!painted)continue
   const foot=add(painted.foot,up,.36*clear-p.thick*boardScale*lean)
   if(clear<.28)contact([pos[0],.018,pos[2]],W*1.5,H*1.45,.8*(1-clear))
   if(live?.lit.has(id)&&!t){
    const a=live.turn*2*Math.PI
    foot[0]+=.084*Math.sin(a);foot[2]+=.084*(Math.cos(a)-1)
    glow(add(foot,up,.026),1.65,1.49,flat,[.52,1,.67],.65)
   }
   team.push({i,k:live?k.kind:k,unitId:k.id,r,foot,basis,scale:painted.scale})
  }
  // Keep each figure attached at its boots. Rotate first, then walk to formation.
  const attackAge=t-hit,approach=ease((t-charge)/p.rush)
  team.sort((a,b)=>Number(b.i===WHEEL_WIDTH+1)-Number(a.i===WHEEL_WIDTH+1))
  const lanes=[0,-1,1]
  function fighter(k,index,enemy,base){
   const side=enemy?1:-1,b=art.frames[k].bounds
   const line=Math.floor(index/lanes.length)
   const rank=lanes[index%lanes.length]
   const spacing=enemy?1:Math.min(1,2.35/Math.max(1,Math.ceil(team.length/lanes.length)-1))
   const start=deploy+.12*(index%3),arrive=ease((t-start)/1.06)
   const r=enemy?ease((t-deploy+.48)/.83):base.r
   const form=[side*(p.split/2+line*.93*spacing),.06,rank*p.gap+(line%2?.56:0)]
   const from=enemy?[3.01+line*.24,.03,rank*p.gap]:base.foot
   const q=lerp(from,form,arrive)
   const beat=attackAge-(index%3)*.19-(enemy?.38:0)
   const cycle=beat<0?-1:beat%1.52
   const dead=enemy&&attackAge>2.45+index*.31
   const dying=attackAge-2.45-index*.31
   if(dead&&dying>.84)return
   const moving=t>start&&arrive<1||t>charge&&approach<1
   const strike=cycle>=0&&cycle<.84&&attackAge<3.78
   const recent=(beat+(enemy?0:-.74))%1.52
   const flash=!dead&&attackAge<3.84&&recent>=0&&recent<.105
   const reach=side*(.85+line*1.23*spacing+(rank===0?0:.16))
   const travel=mix(form[0],reach,approach)
   q[0]+=travel-form[0]+side*.21*rank*approach
   if(strike&&!dead)q[0]-=side*Math.sin(cycle/.84*Math.PI)*.51
   if(flash)q[0]+=side*.12
   const scale=mix(enemy?.0001:base.scale,p.height/Math.max(21,b.h)*mix(.84,1,r),r)
   const angle=t===0?0:Math.atan2(cam.basis[2][0],cam.basis[2][2])/rad
   const stand=axes(angle*r,90*(1-r))
   const axis=enemy?axes(angle,0):spin(stand,twist(base.i)*(1-r)+s.spin*2*Math.PI)
   if(r>.01)contact([q[0],mix(p.thick*boardScale+.036,.031,clear),q[2]],1.64,1.15,.83*r)
   const action=dead?'death':strike?'attack':moving?'walk':'idle'
   const sec=dead?dying/.84:strike?cycle/.84:normalizedTime+index*.28
   portrait(k,q,axis,scale,r===0?'card':action,action==='idle'&&r<1?0:sec,enemy,flash&&!dead?.92:0)
   if(r>0&&r<1)glow(add(q,up,.08),1.38,.34,cam.basis,[1,.61,.21],Math.sin(r*Math.PI)*.84)
   if(strike&&line>0&&cycle<.44&&!dead&&p.sparks>0){
    const point=clamp(cycle/.44),color=enemy?[1,.49,.15]:[.34,.88,1.]
    for(let j=0;j<7;j++){
     const u=clamp(point-j*.038)
     const pos=[mix(q[0],-.62*side,u),.71+.37*Math.sin(Math.PI*u),mix(q[2],rank*p.gap,u)]
     glow(pos,.32,.28,cam.basis,color,(1-j/7)*p.sparks)
    }
   }
   if(strike&&cycle>.28&&cycle<.58&&!dead&&p.sparks>0){
    const phase=(cycle-.28)/.3
    const center=[side*(-.46-.28*phase),.84-.33*phase,rank*p.gap+.17]
    glow(center,1.46,1.18,cam.basis,flame,Math.sin(phase*Math.PI)*1.3*p.sparks)
    for(let j=0;j<12*p.sparks;j++){
     const spark=add(add(center,cam.basis[0],Math.cos(j*2.4)*phase*1.18),up,Math.sin(j*2.4)*phase+.4*phase)
     panel(spark,.046,.16*(1-phase),spin(cam.basis,j*2.4),[1,.88,.52],8)
    }
   }
  }
  if(live){
   if(live.battle)live.battle({m,p,cam,t,team,art,portrait,clock:normalizedTime})
   else for(const a of team)portrait(a.k,a.foot,a.basis,a.scale,'card',0)
  }else{
   team.forEach((a,i)=>fighter(a.k,i,false,a))
   if(t>deploy-.48)foes.forEach((k,i)=>fighter(k,i,true))
  }
  poses.length=0
  if(t<.68){
   s.handCards.forEach((k,i)=>{
    const id='h'+i
    const pose=s.drag&&s.chosen===i?held(p,cam,s.drag):
     fanPose(p,cam,aspect,s.handCards.length,i,s.fold,s.raised[i]||0,t,s.chosen===i)
    if(!pose)return
    poses[i]=pose
    card(k,pose.center,pose.axis,pose.size,id)
   })
  }
  // Amber pin lights behind the desk stay in world space as the lens moves.
  const rand=random(63)
  for(let i=0;i<31;i++){
   const x=rand()*26-13,y=rand()*4.8,z=-10-rand()*3
   const c=i%4===0?[.12,.48,.44]:flame
   const pos=[x,y,z]
   glow(pos,1.9,2.6,cam.basis,c,.071*flick*p.fire)
   glow(pos,.24,.27,cam.basis,c,.32*p.fire)
  }
  for(let i=0;i<p.motes*172;i++){
   const x=rand()*15-7.5,y=(rand()*4+normalizedTime*.1)%4,z=rand()*10-5
   const center=[x+.26*Math.sin(normalizedTime+i),y,z]
   const size=.038+.051*rand()
   glow(center,size*2,size*2,cam.basis,[1,.72,.34],.6+.51*Math.sin(i+normalizedTime*1.8))
  }
  draw(m.finish(),cam,light,p,w,h)
  live?.project?.(m.targets,cam)
 }
 return {render,dropInfo,handPose:i=>poses[i],pick:(x,y)=>cam&&m.pick(x,y,cam,aspect)}
}
