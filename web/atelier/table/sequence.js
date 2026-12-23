import {mix,clamp,ease,rad,axes,camera,timing,add,mul} from './plan.js'
import {flat,spin,tilt,vertexStream,white} from './geometry.js'
import {tile,face,foes,heroes,paint,random} from './surfaces.js'
import {rgb,renderer} from './light.js'
import {desk,lamp} from './desk.js'

const lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t))
const up=[0,1,0]
export const initialShop=()=>({
 slots:['archer',null,'wizard',null,'templar',null,'guard',null,'plumeDuelist'],
 handCards:heroes.slice(5,9),money:18,locked:false,chosen:-1,cycles:0
})
export function layout(p,i){
 return [(i%3-1)*(p.width+p.padding),.015,(Math.floor(i/3)-1)*(p.length+p.padding)]
}
export function scene(canvas,atlas,art,wood){
 const draw=renderer(canvas,atlas,art.roster,wood)
 const m=vertexStream(),{panel,box,contact,glow}=m
 let cam,aspect,ink=''
 function render(p,s,clock,w,h){
  const t=s.t,hand=ease(s.look),{deploy,charge,hit}=timing(p)
  cam=camera(p,t,hand,s.orbit);aspect=w/h
  const newInk=[s.money,s.locked,p.ink,p.paper,p.fiber].join('/')
  if(ink!==newInk){ink=newInk;paint(atlas,p,s.money,s.locked)}
  const normalizedTime=t>0?t:clock
  const onTable=ease(t/p.move),clear=ease((t-deploy+.52)/1.45)
  const gold=rgb(p.gold),key=rgb(p.key),flame=rgb(p.flame)
  const flick=1+p.flicker*(.56*Math.sin(normalizedTime*6.2)+.35*Math.sin(normalizedTime*14))
  const light={battle:onTable,
   axes:axes(Math.atan2(p.kx,p.kz)/rad,Math.atan2(p.ky,Math.hypot(p.kx,p.kz))/rad),
   colors:{source:[p.kx,p.ky,p.kz],key:mul(key,p.power),ambient:mul(rgb(p.sky),p.ambient),
    candle:lamp(p),flame:mul(flame,p.fire*flick)},
   bars:ease(t/p.curtain)*p.bars/100,
   dof:p.dof*mix(.09,1,Math.max(onTable,hand)),
   focus:mix(cam.d,p.fanDepth,hand)+p.focus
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
   const highlighted=s.hover===id||s.chosen>=0&&id==='h'+s.chosen
   const front=add(center,axis[2],thick*.5+.003)
   if(highlighted)box(center,W+.055,H+.055,thick,axis,[1,.75,.26],8)
   box(center,W,H,thick,axis,[.52,.29,.104])
   panel(front,W,H,axis,mul(white,highlighted?1.16:1),raised?3:10,face(k))
   if(!t&&(!s.drag||raised))m.targets.push([id,front,W,H,axis])
   const foot=add(add(front,axis[1],-H*.227),axis[2],.009)
   const b=art.frames[k].bounds
   const scale=Math.min(.514*H/b.h,.77*W/b.w)*p.icon
   if(!raised)portrait(k,foot,axis,scale,'card',0)
   return {foot,scale}
  }
  const team=[]
  for(let i=0;i<9;i++){
   const pos=layout(p,i),k=s.slots[i],id='s'+i
   const mark=s.hover===id||s.chosen>=0&&!k
   panel(pos,p.width,p.length,flat,mul(white,(mark?2.2:1.14)*mix(1,p.trace,clear)),5,tile(16))
   if(!k){if(!t)m.targets.push([id,pos,p.width,p.length,flat]);continue}
   const r=ease((t-p.delay-Math.floor(i/3)*p.stagger)/p.rise)
   const lean=ease((t-deploy+.12)/.86)
   const twist=(i%2?-.011:.009)+s.spin*2*Math.PI
   const center=add(pos,up,p.thick*.5+.01-.36*clear+(mark&&!t?.09:0)+s.bump)
   const basis=spin(flat,twist)
   const painted=card(k,center,basis,1,id,true)
   const foot=add(painted.foot,up,.36*clear-.043*lean)
   if(clear<.28)contact([pos[0],.018,pos[2]],p.width*1.5,p.length*1.45,.8*(1-clear))
   team.push({i,k,r,foot,basis,scale:painted.scale})
  }
  // Keep each figure attached at its boots. Rotate first, then walk to formation.
  const attackAge=t-hit,approach=ease((t-charge)/p.rush)
  const rows=[1,0,2,1,2,0,1,2,0]
  const priority=[4,0,8,3,2,6,5,1,7]
  team.sort((a,b)=>priority.indexOf(a.i)-priority.indexOf(b.i))
  function fighter(k,index,enemy,base){
   const side=enemy?1:-1,b=art.frames[k].bounds
   const rank=rows[index]-1,line=Math.floor(index/3)
   const start=deploy+.12*(index%3),arrive=ease((t-start)/1.06)
   const r=enemy?ease((t-deploy+.48)/.83):base.r
   const form=[side*(p.split/2+line*.93),.06,rank*p.gap+(line===1?.56:0)]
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
   const reach=side*(.85+line*1.23+(rank===0?0:.16))
   const travel=mix(form[0],reach,approach)
   q[0]+=travel-form[0]+side*.21*rank*approach
   if(strike&&!dead)q[0]-=side*Math.sin(cycle/.84*Math.PI)*.51
   if(flash)q[0]+=side*.12
   const scale=mix(enemy?.0001:base.scale,p.height/Math.max(21,b.h)*mix(.84,1,r),r)
   const angle=t===0?0:Math.atan2(cam.basis[2][0],cam.basis[2][2])/rad
   const stand=axes(angle*r,90*(1-r))
   const axis=enemy?axes(angle,0):spin(stand,(base.i%2?-.011:.009)*(1-r)+s.spin*2*Math.PI)
   if(r>.01)contact([q[0],mix(p.thick+.036,.031,clear),q[2]],1.64,1.15,.83*r)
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
  team.forEach((a,i)=>fighter(a.k,i,false,a))
  if(t>deploy-.48)foes.forEach((k,i)=>fighter(k,i,true))
  if(t<.8){
   const cards=s.handCards
   cards.forEach((k,i)=>{
    const f=i-(cards.length-1)/2,active=s.chosen===i,hover=s.hover==='h'+i
    const id='h'+i,r=p.size,fall=ease(t/.67)
    const front=hand
    const axis=tilt(spin(cam.basis,-p.fan*f*rad),p.tilt*rad)
    const wide=p.width*r*p.spread
    const x=f*wide*(1-.29*front)
    const lift=(active?.53:hover?.27:0)-Math.abs(f)*.105-3.2*fall+p.handY
    const overview=add([x,.85+lift,p.front],cam.basis[2],i*.115)
    const zoom=active||hover&&!s.handCards[s.chosen]
    const close=add(add(add(cam.eye,cam.basis[2],-p.fanDepth+i*.085+(zoom?.52:0)),cam.basis[0],x*(active?.83:1)),cam.basis[1],-.27+lift-(active?.21:0))
    const center=lerp(overview,close,front)
    if(s.drag&&active){
     const depth=3.2
     const dragPos=add(add(add(cam.eye,cam.basis[2],-depth),cam.basis[0],s.drag[0]*depth/cam.f),cam.basis[1],s.drag[1]*depth/cam.f+.2)
     card(k,dragPos,cam.basis,.26,id)
    }else card(k,center,axis,r*(active?1.125:1),id)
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
 }
 return {render,pick:(x,y)=>cam&&m.pick(x,y,cam,aspect)}
}
