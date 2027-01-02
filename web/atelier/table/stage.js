import {fieldFrame} from '../../src/tabletop/hand-frame.ts'
import {corners} from '../../src/tabletop/model.js'
import {giftDuration,giftPose} from './rewards.js'
import {add,mul,axes,rad,mix,ease,clamp} from './plan.js?visitor'
import {rgb} from './light.js?visitor'
import {slidePose,resting} from './board.js?visitor'
import {fanPose,readingPose} from './fan.js?visitor'
import {prefab,rect,stamp} from './prefab.js'
import {links,orbit,rollTiming,rotateIndex} from './lab.js'
const flat=axes(0,90),up=[0,1,0],white=[1,1,1]
const lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t))
const tint=(c,x)=>c.map(v=>v*x)
function spin([x,y,z],a){
 const c=Math.cos(a),s=Math.sin(a)
 return [add(mul(x,c),y,s),add(mul(y,c),x,-s),z]
}
function mimic(m,p,clock,jaw,kick,away){
 const S=p.petScale*(1-.17*away),gold=[.92,.54,.18],wood=rgb(p.petColor),dark=[.09,.04,.07],eye=rgb(p.petEye)
 const base=[p.petX-3.6*away,.24,p.petZ-1.84*away],axis=axes(p.petTurn,0),[x,y,z]=axis
 const at=(u,v,w)=>add(add(add(base,x,S*u),y,S*v),z,S*w)
 const block=(u,v,w,a,b,d,c,mat=0)=>m.box(at(u,v,w),a*S,b*S,d*S,axis,c,mat)
 m.contact(add(base,up,-.21),S*2.7,S*2,.96)
 for(const side of [-1,1]){
  block(.51*side,-.044,.33,.34,.26,.46,dark)
  block(.51*side,-.082,.51,.27,.15,.2,gold,2)
 }
 const lip=.48+.03*Math.sin(clock*3)-.09*kick
 block(0,lip-.28,0,1.55,.52,1.04,wood,1)
 block(0,lip-.5,0,1.62,.11,1.09,gold,2)
 block(0,lip-.04,0,1.64,.1,1.1,gold,2)
 block(0,lip+.005,0,1.46,.035,.98,[.055,.008,.032],8)
 block(0,lip+.03,.27,.57,.05,.47,[.64,.073,.16],8)
 const a=(28+Math.sin(clock*2.8)*3+jaw*p.gape)*rad
 const cap=axes(p.petTurn,a/rad),hinge=at(0,lip,-.53)
 const lid=(u,v,w,b,h,d,col,mat=0)=>m.box(add(add(add(hinge,cap[0],u*S),cap[1],v*S),cap[2],w*S),b*S,h*S,d*S,cap,col,mat)
 lid(0,.22,.55,1.62,.44,1.12,wood,1)
 lid(0,.45,.55,1.4,.09,.87,tint(wood,1.36),1)
 lid(0,.03,.55,1.68,.08,1.18,gold,2)
 for(const side of [-1,1]){
  block(.56*side,lip-.25,.01,.115,.52,1.09,gold,2)
  lid(.56*side,.24,.54,.13,.52,1.16,gold,2)
  lid(.28*side,.26,1.12,.35,.26,.087,dark,8)
  const blink=(clock%4.7)<.09?.02:.16
  lid(.28*side,.26,1.18,.19,blink,.045,eye,8)
  lid(.28*side,.26,1.21,.05,blink,.036,dark,8)
  lid(.28*side,.5,.86,.23,.027,.13,eye,8)
 }
 for(let i=-3;i<=3;i++){
  const h=i%2?.13:.22
  lid(i*.21,-h*.4,1,.138,h,.11,[1,.89,.63],8)
  lid(i*.21,-h*.92,1,.073,h*.42,.09,[1,.87,.62],8)
  if(i<3)block(i*.21+.1,lip+.064,.49,.1,.12,.09,[1,.92,.78],8)
 }
 const mouth=at(0,lip+.43,.38)
 m.glow(mouth,2*S,1.7*S,flat,eye,jaw*.41)
 return mouth
}
function buttons(m,p,s,t){
 const fade=1-ease(t/.68)
 if(fade<=0)return
 // Only the four physical seals accept clicks. The gold plaque stays passive.
 for(let i=0;i<4;i++){
  if(s.studio?.tool(m,p,s,t,i,fade))continue
  const id='b'+i,r=p.buttons*p['markSize'+i]*fade,hover=s.hover===id,pressed=s.pressed===id
  const x=p.buttonX+p['markX'+i],z=p['markZ'+i],h=p.buttonY*(pressed?.39:hover?1.27:1)*fade,w=1.09*r
  const top=[x,.12+h,z],trim=rgb(p.gold)
  m.contact([x,.015,z],w*1.62,w*1.56,.9)
  m.box([x,.06,z],w+.11*fade,w+.11*fade,.095,flat,trim,2)
  m.box([x,.104+h*.5,z],w,w,h,flat,[.28,.13,.076],1)
  const cue=i===3&&s.live?.cue
  if(cue)m.box([x,.07,z],w+.18,w+.18,.08,flat,[.41,1,.6],8)
  const strength=s.live?.disabled[i] ? .84 : hover?2.5:1.91
  m.panel(top,w,w,flat,tint(white,strength),3,rect(24+i))
  if(!t)m.targets.push([id,top,w,w,flat])
 }
}
function handRim(m,p,pose,drag,strength){
 if(drag&&!p.dragHalo)return
 const spread=drag?p.dragHaloSpread:1,width=drag?p.dragHaloWidth:1
 if(drag)strength*=p.dragHaloPower
 if(!strength)return
 const {axis,center,size}=pose,w=p.width*size,h=p.length*size
 const color=drag?rgb(p.dragHaloColor):[.32,.96,.39]
 const plane=add(center,axis[2],p.thick*size*.5+.001)
 if(spread)for(const dir of [-1,1]){
  const a=add(plane,axis[0],dir*w*.505),b=add(plane,axis[1],dir*h*.504)
  m.glow(a,w*.23*spread,h*1.7,axis,color,.83*strength)
  m.glow(b,w*1.7,h*.18*spread,axis,color,.83*strength)
 }
 if(width)m.panel(plane,w*(1+.038*width),h*(1+.031*width),axis,mul(color,strength*1.6),8)
}
function card(m,p,entry,pose,id,fade,lit){
 if(!entry||!pose||fade>=1||pose.size<.005)return
 const {axis,center,size}=pose,z=axis[2]
 const w=p.width*size,h=p.length*size,thick=p.thick*size
 const front=add(center,z,thick/2+.003)
 const tintCard=tint(white,lit?1.22:entry.disabled?.72:1)
 if(id)m.targets.push([id,front,w,h,axis])
 if(fade<=0){
  m.box(center,w+(lit?.046:0),h+(lit?.046:0),thick,axis,lit?rgb(p.linkColor):[.51,.32,.13],lit?8:0)
  m.panel(front,w,h,axis,tintCard,12,entry.uv)
  return
 }
 // The fragment mask is shared by the shadow pass and the visible face.
 m.panel(front,w,h,axis,tintCard,11,entry.uv,fade)
 // Embers lift off the receding edge and cool above the card.
 for(let i=0;i<18;i++){
  const t=fade*2.8+i*.718,u=t-Math.floor(t),a=i*2.4
  const f=clamp(fade-u*.25)
  const heat=Math.sin(fade*Math.PI)*Math.sin(u*Math.PI)
  const side=i%4,along=Math.sin(a)*.49
  let x=along,y=(.5-f)*(p.burnFlow===0?1:-1)
  if(p.burnFlow===2){x=Math.cos(a)*f*.59;y=Math.sin(a)*f*.59}
  if(p.burnFlow===3){
   x=(side<2?along:side===2?.5:-.5)*(1-f)
   y=(side>=2?along:side===0?.5:-.5)*(1-f)
  }
  const here=add(add(add(front,axis[0],w*(x+.08*Math.sin(i+u*4)*u)),axis[1],h*(y+.31*u*u)),z,w*(.035+.16*u))
  const scale=w*heat*(1-u*.5)
  m.glow(here,.24*scale,.29*scale,axis,[1,.24,.018],heat*.89)
  m.panel(here,.016*scale,.037*scale,spin(axis,a+u),[1,.31+.48*(1-u),.047],8)
 }
}
function atmosphere({m,cam},p,time){
 const col=rgb(p.dustTint)
 for(let i=0;i<p.motes*148;i++){
  const h=(i*.317+time*p.drift*.14)%1,k=.5+.5*Math.sin(i*2.41+time*1.6)
  const a=[(i*3.176%15)-7.5+.49*Math.sin(h*7+i),h*5,-9+(i*7.284%14)]
  const sz=(.031+.12*k)*p.dustSize
  m.glow(a,sz,sz,cam.basis,col,p.dustPower*k)
  if(i%6===0)m.glow(a,sz*4,sz*4,cam.basis,col,p.haloPower*k*.5)
 }
 for(const pos of [[-p.candleX,p.candleH,p.candleZ],[5,2,-4.6],[5.76,1.2,-4.12]])
  m.glow(add(pos,up,.23),2.45*p.halo,2.45*p.halo,cam.basis,rgb(p.flame),p.haloPower*(.9+.1*Math.cos(time*4)))
}
export function stage(atlas,art,heroes,price,viewport){
 const cards=prefab(atlas,art,heroes,price)
 const poses=[],preview=viewport.querySelector('#inspect')
 let last,inspected
 function inspect(s,p,images,cam,targets,firstFace){
  const sample=s.inspect==='sample'
  // Ignore floor targets with the same id. A pending hold becomes visible
  // as soon as the actual card lands, even if its impact is still playing.
  const target=s.inspect&&!sample&&targets.find((t,i)=>i>=firstFace&&t[0]===s.inspect)
  const entry=(sample||target)&&images.get(s.inspect)
  preview.hidden=!entry
  if(!entry){inspected=null;return}
  const w=viewport.clientWidth,h=viewport.clientHeight
  if(!w||!h)return
  let box
  if(sample){
   const width=Math.min(Math.sqrt(w*h*p.magnify*.0075),h*.71,w*.78)
   box={left:(w-width)/2,top:(h-width*4/3)/2,width}
  }else{
   // Project the very same face used for hits. Its centre is not necessarily
   // the cursor, especially on a tilted board or with touch input.
   const area=corners(cam,{left:0,top:0,width:w,height:h},target)
   const xs=area.map(x=>x[0]),ys=area.map(x=>x[1])
   const source={left:Math.min(...xs),top:Math.min(...ys),right:Math.max(...xs),bottom:Math.max(...ys)}
   box=fieldFrame(w,h,source,p.fieldHeight,s.inspectTouch?Math.max(p.fieldGap,p.fingerGap):p.fieldGap)
  }
  const css='width:'+box.width+'px;left:'+box.left+'px;top:'+box.top+'px'
  if(preview.dataset.box!==css){
   preview.dataset.box=css
   preview.style.cssText=css
  }
  if(entry!==inspected){
   inspected=entry;const print=entry.print(3)
   preview.replaceChildren(print);preview.setAttribute('aria-label',print.title)
  }
 }
 return {handPose:i=>poses[i],draw(ctx,p,s,d,time,aspect){
  const {m,cam,t}=ctx,images=cards.build(p,s)
  if(atlas.dirty)stamp(atlas,s.locked,s.live)
  const shade=[p.shade,p.shadeStop,p.shadeTint].join()
  if(last!==shade){
   viewport.style.setProperty('--corner','radial-gradient(ellipse at center,transparent '+p.shadeStop+'%,'+p.shadeTint+' 110%)')
   viewport.style.setProperty('--density',p.shade);last=shade
  }
  atmosphere(ctx,p,t||time)
  buttons(m,p,s,t)
  const fx=s.fx,u=fx?.elapsed||0,roll=fx?.type==='roll',idx=s.slots.flatMap((k,i)=>k?[i]:[])
  const rt=fx?.timing??rollTiming(p,idx.length)
  const jaw=roll?ease(u/rt.open)*(1-ease((u-rt.landed+.09)/.27)):0
  const kick=roll?Math.max(0,Math.sin((u-rt.swallowed)*22))*jaw:0,away=ease(t/.97)
  const mouth=s.studio?.pet(m,p,time,jaw,kick,away)??mimic(m,p,time,jaw,kick,away)
  const chosen=fx?.chosen??links(s.slots,p)
  const linkTime=roll?u-rt.landed:fx?.type==='link'?u:-1
  const vanish=ease((t-p.move*.6)/p.burnTime)
  const shopTime=s.live?.shopTime??time
  const firstFace=m.targets.length
  for(const i of idx){
   let pose=resting(p,i),fade=vanish
   if(fx?.type==='burn'&&i===chosen.anchor)fade=ease(u/p.burnTime)
   const slide=s.slides.get(i)
   if(slide&&s.live?.deploy){
    if(s.live.deploy(ctx,images.get('s'+i),card,i,slide))continue
   }else if(slide){
    const part=(time-slide.start)*1000/p.slide
    if(part<1)pose=slidePose(slide.pose,pose,part)
    else s.slides.delete(i)
   }
   if(roll&&u<rt.landed){
    if(s.live&&!s.slots[i].id){
     card(m,p,images.get('s'+i),pose,null,0,false)
     continue
    }
    const target=s.live?i:rotateIndex(i),rank=fx.rank?.get(i)??idx.indexOf(i)
    const start=rt.out+rank*p.beat
    const inside=u<rt.out
    const v=inside?ease((u-rt.open)/p.inhale):1-ease((u-start)/p.deal)
    if(v>=1)continue
    if(!inside)pose=resting(p,target)
    pose.center=add(lerp(pose.center,mouth,v),up,Math.sin(v*Math.PI)*p.arch)
    pose.axis=spin(pose.axis,(inside?-1:1)*v*.43)
    pose.size*=1-v*.97
   }
   const primary=i===chosen.anchor,linked=chosen.related.includes(i)
   const light=linkTime>=0&&(primary||linked)
   if(fx?.leaving?.has(i))fade=ease(u/p.burnTime)
   if(light){
    const motion=orbit(p,linkTime,primary)
    pose.center=add(pose.center,motion.offset);pose.axis=spin(pose.axis,motion.angle)
    if(motion.light>.01)m.glow(add(pose.center,up,-.035),2.3,2.7,flat,rgb(p.linkColor),motion.light*.96)
   }
   const id='s'+i
   if(fade<1)m.contact([pose.center[0],.024,pose.center[2]],pose.size*2.31,pose.size*2.88,.83*(1-fade))
   card(m,p,images.get(id),pose,t||fx?null:id,fade,light||s.hover===id||s.inspect===id||s.live?.lit.has(id))
  }
  inspect(s,p,images,cam,m.targets,firstFace)
  for(const [id,exit] of s.live?.exits??[]){
   const u=clamp((shopTime-exit.start)/p.burnTime)
   if(u>=1){s.live.exits.delete(id);continue}
   const pose={...exit.pose,center:add(exit.pose.center,exit.pose.axis[2],.04)}
   card(m,p,images.get(id),pose,null,ease(u),false)
  }
  poses.length=0
  if(!s.watch&&!s.closeUp&&t<p.burnTime)s.handCards.forEach((k,i)=>{
   const id='h'+i,active=s.handFocus===id,raised=s.raised[i]||0
   const layout=p.handStudy?.pose??fanPose
   const at=level=>layout(p,cam,aspect,s.handCards.length,i,s.fold,level,0,s.chosen===i)
   const drag=s.chosen===i&&s.drag
   const reading=s.readings?.[i]
   const pose=readingPose(p,cam,aspect,at(raised),reading,drag,s.dragTouch)
   // Move the current face in front of neighbours still returning to rest.
   // Scaling around the eye keeps its projected size and location unchanged.
   if((active&&raised)||drag){
    const depth=.94-s.handCards.length*.008
    pose.center=lerp(cam.eye,pose.center,depth)
    pose.size*=depth
   }
   poses[i]=pose
   const fade=s.live?.handFX?.(ctx,pose,i)??s.studio?.hand(ctx,p,s,pose,i)??(fx?.type==='refresh'?ease(u/p.burnTime):ease(t/p.burnTime))
   const entry=images.get(id)
   const incoming=k.tagId&&k.count&&!t&&s.chosen!==i&&s.live?.gifts?.filter(g=>g.tag===k.tagId)
   const highlight=s.live?.reduced&&incoming?.some(g=>shopTime>=g.start&&shopTime-g.start<p.giftHold)
   // Keep hit areas on the resting fan. A growing face must never steal
   // pointer hits from either neighbour or move away from a stationary finger.
   if(!t&&!fx&&fade<1){
    const hit=raised||reading?.level||drag?at(0):pose
    const front=add(hit.center,hit.axis[2],p.thick*hit.size/2+.003)
    m.targets.push([id,front,p.width*hit.size,p.length*hit.size,hit.axis])
   }
   if((active||drag)&&!entry?.disabled&&fade<=0&&!incoming?.length){
    handRim(m,p,pose,!!drag,drag?1:.4+.6*raised)
   }
   if(!incoming?.length||k.count>incoming.length||s.live?.reduced)card(m,p,entry,pose,null,fade,highlight||active||(!drag&&i===s.chosen))
   if(s.live?.reduced)return
   if(incoming?.length){
    for(const g of incoming){
     const age=shopTime-g.start
     if(age<0||age>=giftDuration(p))continue
     const fly=giftPose(pose,cam,p,age,g.index)
     const w=p.width*fly.size,h=p.length*fly.size
     if(w<.003)continue
     const glow=add(fly.center,fly.axis[2],-.08)
     m.glow(glow,w*2.5,h*2.3,fly.axis,[1,.55,.17],fly.light*1.3)
     for(let n=0;n<12;n++){
      const a=n*2.4,d=.58+age*.52
      const q=add(add(glow,fly.axis[0],w*d*Math.sin(a)),fly.axis[1],h*d*Math.cos(a))
      m.glow(q,w*.21,h*.15,fly.axis,[1,.73,.25],fly.light*.92)
     }
     card(m,p,images.get('gift'+i)??entry,fly,null,0,fly.light>.12)
    }
   }
  })
  s.live?.present?.(ctx,images,card)
 }}
}
