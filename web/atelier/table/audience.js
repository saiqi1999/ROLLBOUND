import {unitGrade,units} from '../../src/data.ts'
import {scaledHealth} from '../../src/health.ts'
import {visitor,pose} from './visitor.js'
import {casts,composition,direction} from './arrival.js'
import {timing} from './plan.js'
import {axes,add,mul,dot,ease,mix,rad} from './plan.js?visitor'

const up=[0,1,0]
const symbols={'人类':'M2 3h3v2h2V1h2v4h2V3h3v4h-2v5H4V7H2zM4 13h8v2H4z',
 '兽人':'M1 2h2v4h2v2h2v2h2V8h2V6h2V2h2v7h-2v2h-2v2H9v2H7v-2H5v-2H3V9H1z',
 '亡灵':'M4 2h8v2h2v7h-3v3H9v-2H7v2H5v-3H2V4h2zM4 6v3h3V6zM9 6v3h3V6z',
 '恶魔':'M1 1h2v2h2v2h6V3h2V1h2v6h-2v4h-2v2H9v2H7v-2H5v-2H3V7H1zM4 7v2h3V7zM9 7v2h3V7z'}

function floatName(el){
 const name=el.querySelector('strong'),traits=el.querySelector('.traits')
 let cast
 return (p,d,cam,aspect)=>{
  el.hidden=!d.text
  if(!d.text)return
  if(cast!==p.cast){
   cast=p.cast
   traits.innerHTML=composition(casts[cast]).map(([race,count])=>
    '<span><svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="'+symbols[race]+'"/></svg>'+
    race+' <b>'+count+'</b></span>').join('')
  }
  const title=p.alias.trim()||'无名旅人'
  if(name.textContent!==title)name.textContent=title
  const sign=p.side?-1:1
  const {x,y,z}=pose(p,d)
  const ref=add([x,y+3.49*p.bodyScale,z+.9],cam.eye,-1)
  const depth=Math.max(1,-dot(ref,cam.basis[2])),f=cam.f/depth
  const cx=50+50*f*dot(ref,cam.basis[0])/aspect
  const cy=50-50*f*dot(ref,cam.basis[1])
  const offset=Math.max(22,50*f*5.12*p.bodyScale/aspect)
  const l=Math.max(18,Math.min(82,cx+sign*offset+p.textX))
  const top=Math.max(28,Math.min(72,cy+p.textY))
  const scale=p.textScale*Math.min(1,8/(p.textScale*Math.max(1,[...title].length)))
  el.style.cssText='left:'+l+'%;top:'+(top+(1-d.text)*p.ascend)+'%;opacity:'+d.text+';--font:'+scale+
   ';--size:'+p.textScale+';--ink:'+p.inscription+';--seal:'+p.seal
  const flow=ease((d.text-.29)/.71)
  traits.style.opacity=flow;traits.style.transform='translateY('+(1-flow)*.57+'em)'
 }
}

// Workshop cast uses the same paper, sprite sheets, blade contact glow and
// camera as the desk. All poses are analytic so reverse scrubbing is exact.
function pieces({m,p,cam,t,team,art,portrait,clock},roster){
 const {deploy,charge,hit}=timing(p)
 const yaw=Math.atan2(cam.basis[2][0],cam.basis[2][2])/rad
 const rush=ease((t-charge)/p.rush)
 function draw(kind,i,enemy,base){
  const dir=enemy?1:-1,lane=[0,-1,1][i%3],line=Math.floor(i/3)
  const spacing=Math.min(1,2.32/Math.max(1,Math.ceil((enemy?roster.length:team.length)/3)-1))
  const start=deploy+.12*(i%3),arrive=ease((t-start)/1.06)
  const r=enemy?ease((t-deploy+.48)/.83):base.r
  if(enemy&&!r)return
  const z=p.gap*lane+(line%2?.56:0)
  const form=[dir*(p.split*.5+line*.93*spacing),.06,z]
  const from=enemy?[3.01+line*.24,.03,lane*p.gap]:base.foot
  const q=from.map((v,k)=>mix(v,form[k],arrive))
  const age=t-hit,beat=age-(i%3)*.19-(enemy?.38:0)
  const cycle=beat<0?-1:beat%1.52
  const dying=enemy?age-2.45-i*(1.25/Math.max(1,roster.length-1)):-1
  if(dying>.84)return
  const strike=cycle>=0&&cycle<.84&&age<3.78&&dying<0
  const recent=(beat-(enemy?0:.74))%1.52
  const flash=dying<0&&age<3.84&&recent>=0&&recent<.105
  const reach=dir*(.85+line*1.23*spacing+(lane===0?0:.16)+.21*lane)
  q[0]=mix(q[0],reach,rush)
  if(strike)q[0]-=dir*Math.sin(cycle/.84*Math.PI)*.51
  if(flash)q[0]+=dir*.12
  const size=mix(enemy?.0001:base.scale,p.height/Math.max(21,art.frames[kind].bounds.h)*mix(.84,1,r),r)
  // Match the actual printed orientation at the hinge, even if the card spun.
  const startYaw=enemy?yaw:Math.atan2(-base.basis[0][2],base.basis[0][0])/rad
  const basis=enemy?axes(yaw,0):r===0?base.basis:axes(mix(startYaw,yaw,r),90*(1-r))
  if(r>.01)m.contact([q[0],mix(p.thick*.75+.036,.031,arrive),q[2]],1.64,1.15,.83*r)
  const moving=t>start&&arrive<1||t>charge&&rush<1
  const move=dying>=0?'death':strike?'attack':moving?'walk':'idle'
  const sec=dying>=0?dying/.84:strike?cycle/.84:r<1?0:clock+i*.28
  portrait(kind,q,basis,size,r===0?'card':move,sec,enemy,flash?.92:0)
  if(r>0&&r<1)m.glow(add(q,up,.08),1.38,.34,cam.basis,[1,.61,.21],Math.sin(r*Math.PI)*.84)
  if(strike&&line>0&&cycle<.44){
   for(let j=0;j<7;j++){
    const u=Math.max(0,cycle/.44-j*.038)
    m.glow([mix(q[0],-.62*dir,u),.71+.37*Math.sin(Math.PI*u),mix(q[2],lane*p.gap,u)],
     .32,.28,cam.basis,enemy?[1,.49,.15]:[.34,.88,1],(1-j/7)*p.sparks)
   }
  }
  if(strike&&cycle>.28&&cycle<.58){
   const u=(cycle-.28)/.30,at=[dir*(-.46-.28*u),.84-.33*u,lane*p.gap+.17]
   m.glow(at,1.46,1.18,cam.basis,[1,.59,.21],Math.sin(u*Math.PI)*1.3*p.sparks)
   for(let j=0;j<12*p.sparks;j++){
    const [x,y,n]=cam.basis,c=Math.cos(j*2.4),s=Math.sin(j*2.4)
    const ray=add(mul(x,c),y,s)
    const spark=add(add(at,ray,u*1.1),up,.4*u)
    m.panel(spark,.16*(1-u),.046,[ray,add(mul(y,c),x,-s),n],[1,.88,.52],8)
   }
  }
 }
 team.forEach((a,i)=>draw(a.k,i,false,a))
 if(t>deploy-.48)roster.forEach((k,i)=>draw(k,i,true))
}

// Adapter lives exclusively in the workshop entry. Neither the production
// renderer nor its schema, storage keys or match clocks have to know about it.
export function audience(view,caption,heroes,price){
 const art=heroes.map((kind,tile)=>({kind,tile,price:price(kind),grade:unitGrade(kind),name:units[kind].name,
  attack:units[kind].atk,hp:scaledHealth(units[kind].hp)}))
 const byName=new Map(art.map(card=>[card.kind,card]))
 const title=floatName(caption)
 const live={revision:1,lit:new Set(),cards:art,disabled:[]}
 let plan,d,aspect
 live.battle=ctx=>{
  const {cam}=ctx
  if(d.watch)cam.eye[1]+=2.54*plan.bodyScale
  cam.eye[0]+=d.portrait*(plan.seat+(plan.side?-1:1)*plan.portraitBias)
  visitor(ctx,plan,d)
  title(plan,d,cam,aspect)
  pieces(ctx,casts[plan.cast])
 }
 return {...view,
  dropInfo(p,s,point){return view.dropInfo(direction(p,0).view,s,point)},
  render(p,s,clock,w,h){
   plan=p;aspect=w/h;d=direction(p,s.cursor)
   const slots=s.slots.map(k=>byName.get(k)),handCards=s.handCards.map(k=>byName.get(k))
   // A temporary wide view lets the artist inspect the deliberately offscreen
   // approach. Its camera never changes the player's shot or saved preset.
   if(s.watch){
    d.watch=true
    const back=1.5*Math.max(0,p.drop-1.7)+6*Math.max(0,p.bodyScale-1)
    const wide={...d.view,top:10,distance:15.2+back,yaw:0,center:-5.5,fov:42}
    view.render(wide,{...s,t:0,live,slots,handCards:[],orbit:[0,0,1]},clock,w,h)
   }else view.render(d.view,{...s,t:d.local,live,slots,handCards},clock,w,h)
  }
 }
}
