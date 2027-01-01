import {attackContactMs} from '../../src/battle/attack-presentation.ts'
import {crowd} from './staging.js'
import {battleView} from '../../src/tabletop/staging.js'
import published from '../../src/tabletop/mix.json'
import {overheadFrame,workshopPass} from './overhead.js'
import {drawn,flightFX} from './flight.js'
import {interfaceStudy} from './hud.js'
import {proofPass,statStudy,growthClip,rollFrame,rollTrack,proofView} from './card-study.js'
import {samples} from './fan.js'
import {tableHand} from '../../src/tabletop/hand.js'
import {updateFan} from '../table/fan.js'
import {add,ease,mix} from '../table/plan.js'
import {graphics,lightingPass} from './portable.js'
import preset from '../../src/tabletop/plan.json'
import {normalPass} from './relight.js'
import {fitCamera,tableScene} from '../../src/tabletop/game.js'
import {combat,openingLength} from '../../src/tabletop/combat.js'
import {rewards,giftDuration} from '../table/rewards.js'
import {tablePoint} from '../table/board.js'
import {cardPages,pointer} from '../../src/tabletop/model.js'
import {timeline} from '../table/arrival.js'
import {newRun} from '../../src/engine.ts'
import {unitOffer} from '../../src/data.ts'
import {buy} from '../../src/shop/rules.ts'
import {allies,match} from './match.js'

export let rise,opening,shots
let times,plan
export function retime(base){
 times=timeline(base)
 plan={...base,delay:times.delay}
 rise=times.delay;opening=openingLength(plan)
 shots={shop:0,reveal:times.shown-times.ready+.45,rise:rise+.7*base.rise,stand:opening-.16,fight:opening+1.02}
}

export async function stage(canvas,hud,viewport,play,invalidate,scheme,getLight){
 const mode=graphics(canvas,invalidate)
 mode.battlePass=proofPass(workshopPass)
 const pass=await lightingPass(mode,()=>normalPass(getLight,true))
 const {view,art,studio,kit,refreshModels}=await tableScene(canvas,viewport,invalidate,{kit:{...scheme.desk.kit},normalPass:pass,graphics:mode})
 let base=scheme.desk.table,online=false,rosterSize,boost,layout
 let previousCount,transition,shownCount
 function refreshClip(){
  const formation=online?published.staging.formation:scheme.mix.staging.formation
  const key=JSON.stringify([rosterSize,boost,formation])
  if(key===layout)return
  layout=key
  clip=match(rosterSize,boost,formation)
  last=-1
 }
 function configure(compare=false){
  online=compare
  const active=compare?preset:scheme.desk
  base=active.table
  if(!active.kit.swatches)delete kit.swatches
  Object.assign(kit,active.kit)
  live.alias=base.alias
  s.orbit=[base.orbitYaw,base.orbitPitch,base.orbitZoom]
  live.revision++
  refreshModels()
 }
 const live={alias:base.alias,labels:['转动 0','刷新 1','冻结','开战','12 金'],revision:1,disabled:[],exits:new Map(),lit:new Set()}
 const s={kit,studio,live,orbit:[base.orbitYaw,base.orbitPitch,base.orbitZoom],chosen:-1,raised:[],target:-1,slides:new Map(),
  money:12,locked:false,fold:0,spinAt:-1,bump:0,spin:0}
 const windowPreview=interfaceStudy(art),samplePreview=proofView()
 let spin
 let plain,gifted,refill,units,lens,run,sampleKey,order,oldCards
 const emptyExits=new Map()
 function deployment(target,index){
  const hand=plain.handCards.some(c=>c.kind)?plain:units
  const i=hand.handCards[index]?.kind?index:hand.handCards.findIndex(c=>c.kind)
  if(order?.hand===hand&&order.target===target&&order.i===i)return order
  const slots=hand.slots.slice(),landed=slots.slice()
  // Reserve this one demonstration slot, even in the 16-person stress test.
  slots[target]=null
  const {price,frozen,personalName,...face}=hand.handCards[i]
  landed[target]={...face,tile:target}
  return order={hand,i,target,air:{slots,handCards:hand.handCards},landed:{slots:landed,handCards:hand.handCards.filter((_,j)=>j!==i)}}
 }
 function offers(){
  refreshHand()
  const hand=plain.handCards.some(c=>c.kind)?plain:units
  return hand.handCards.flatMap((card,i)=>card.kind?[{i,name:card.name}]:[])
 }
 function sampleOptions(){
  refreshHand()
  return [['手牌',plain.handCards,'h'],['轮盘',plain.slots,'s']].flatMap(([where,cards,prefix])=>
   cards.flatMap((card,i)=>card?.kind?[{id:prefix+i,label:where+' '+(i+1)+' · '+card.name}]:[]))
 }
 function rollInfo(solo){
  spin??=growthClip(run,art.icons)
  return {...rollTrack(scheme.desk.table,scheme.mix.presentation.sample,spin,solo),hasGain:!!spin?.steps.length}
 }
 function drawCount(){refreshHand();return refill.handCards.filter(c=>c.price!=null).length}
 function refreshHand(){
  const {hand:h,fan}=scheme.design
  const key=[h.count,h.frozen,h.hero,h.deck,fan.owned].join()
  if(key===sampleKey)return
  sampleKey=key
  plain=samples(run,art.icons,h,fan)
  gifted=samples(run,art.icons,h,fan,true)
  refill=samples(run,art.icons,{...h,frozen:0},fan,false,true)
  units=h.deck===2?samples(run,art.icons,{...h,deck:1},fan):plain
  // Comparison uses the actual outgoing-on-top dissolve, including the
  // limited page budget shared with large hands and full boards.
  const used=new Set([...refill.slots,...refill.handCards].filter(Boolean).map(c=>c.tile))
  const free=cardPages.filter(k=>!used.has(k))
  oldCards=new Map()
  for(let i=plain.handCards.length-1;i>=0&&free.length;i--){
   const card=plain.handCards[i]
   if(card.price!=null)oldCards.set('out'+i,{i,card,page:free.pop()})
  }
  inspect()
 }
 function inspect(id,x){
  s.inspect=id;s.inspectX=x;s.hover=id
  invalidate()
 }
 function pick(x,y){
  const rect=canvas.getBoundingClientRect()
  const id=view.pick(...pointer(rect,x,y))
  return id?.startsWith('h')?id:undefined
 }
 function fanStep(dt,fold){
  s.collapsed=fold
  return updateFan(s,base,dt)
 }
 let lighting
 live.project=(_,cam,colors)=>{lens=cam;lighting=colors}
 function point(x,y,height=.32){return lens&&tablePoint(lens,pointer(canvas.getBoundingClientRect(),x,y),height)}
 let clip,viewer,last=-1,index=0
 function prepare(count,hp){
  if(count!==rosterSize&&shownCount!==undefined){
   previousCount=shownCount;transition=performance.now()
  }
  rosterSize=count;boost=hp;refreshClip()
  live.party=clip.first.units.filter(u=>u.side===1).map(u=>u.kind)
  spin=null;run=newRun(43)
  run.gold=999
  run.shop.offers=allies.slice(0,count).map(unitOffer)
  run.shop.offers.forEach((_,i)=>buy(run,i,[5,10,1,7,9,4,3,8,13,0,11,12,2,6,14,15][i]))
  sampleKey=null;refreshHand()
  Object.assign(s,plain)
  live.revision++
  last=-1
  return opening+clip.elapsed
 }
 function rewind(){
  viewer?.close()
  viewer=combat(clip.first,plan,canvas,hud,false)
  canvas.after(hud)
  live.battle=viewer.draw
  index=0;last=0
 }
 function renderHud(showUI){
  if(lighting)windowPreview(!online&&showUI,scheme.mix.presentation.hud,clip,lighting)
 }
 function render(at,look,audible,demo,coins,showUI,sample){
  refreshHand()
  const {draw,deploy}=scheme.mix.presentation
  const elapsed=demo?.elapsed??0,kind=demo?.kind,gift=kind==='gift'
  const exit=!online&&draw.exit?base.burnTime:0
  const purchase=kind==='deploy'?deployment(demo.slot,demo.source):null
  const landed=purchase&&elapsed+1e-6>=(online?base.slide/1000:deploy.lift+deploy.hold+deploy.flight)
  const q=scheme.mix.presentation.sample
  const frame=kind==='roll'?rollFrame(base,q,spin,elapsed,demo.solo):null
  const hand=frame?.slots?{slots:frame.slots,handCards:plain.handCards}:purchase?(landed?purchase.landed:purchase.air):gift?gifted:kind==='draw'&&elapsed>=exit?refill:plain
  if(hand.handCards!==s.handCards||hand.slots!==s.slots){Object.assign(s,hand);live.revision++}
  s.money=at?0:coins
  live.labels[4]=s.money+' 金'
  s.fx=frame?.fx??(demo?.kind==='burn'?{type:'burn',elapsed:demo.elapsed}:null)
  const time=times.ready+at+(demo?.elapsed??0)
  live.gifts=gift?rewards(['midasBomb','midas','midas'],times.ready,base).filter(g=>time-g.start<giftDuration(base)-1e-6):[]
  const rect=canvas.getBoundingClientRect(),{width,height}=rect
  if(!width||!height)return
  refreshClip()
  const rebuilt=last<0
  if(rebuilt||at<last)rewind()
  while(index<clip.frames.length&&clip.frames[index].at+opening<=at){
   const {at:offset,frame,sounds}=clip.frames[index++]
   viewer.tick(Math.max(0,opening+offset-last),rect)
   viewer.set(frame.state,frame,1,false)
   last=opening+offset
   if(audible&&!rebuilt&&at-last<.15)for(const sound of sounds)play(sound)
  }
  viewer.tick(Math.max(0,at-last),rect)
  last=at;s.t=at;s.cursor=times.ready+at
  const cfg=online?published.staging:scheme.mix.staging
  const count=crowd(cfg.camera,clip.changes,at-opening)
  const progress=transition===undefined?1:ease((performance.now()-transition)/(cfg.camera.lag*1000))
  shownCount=progress<1?mix(previousCount,count,progress):count
  if(progress<1)invalidate()
  const battle=at?{...base,...look}:base
  const pose=battleView(battle,cfg,shownCount,at,rise)
  if(pose.battleFX)pose.battleFX.overhead=overheadFrame(cfg.overhead,at-rise+.6)
  const p=fitCamera(pose,live.alias,width,height)
  const study=sample&&!at||frame
  if(at<p.burnTime)p.handStudy=tableHand(p,s,width/height,online?undefined:scheme.design)
  if(study&&!online)p.statStudy=statStudy(q,p.handStudy?.visible)
  live.exits=emptyExits
  if(online&&kind==='draw'&&demo.progress<1&&lens){
   live.exits=oldCards
   for(const item of oldCards.values()){
    item.start=time-demo.progress*p.burnTime
    item.pose=p.handStudy.pose(p,lens,width/height,s.handCards.length,item.i,0,0,0,false)
   }
  }
  const fold=s.fold
  if(frame)s.fold=frame.fold
  s.target=purchase&&!landed?purchase.target:-1
  if(purchase){
   const phase=landed?1-ease((elapsed-(online?base.slide/1000:deploy.lift+deploy.hold+deploy.flight))/deploy.settle):ease(elapsed/deploy.lift)
   s.fold=phase
  }
  const first=hand.handCards.findIndex(k=>k.price!=null)
  s.live.handFX=({cam},pose,i)=>{
   if((at>0||kind==='battle')&&!online&&!draw.battle)return 1
   if(kind==='battle')return ease(demo.progress)
   if(purchase&&!landed&&i===purchase.i)return 1
   if(kind!=='draw'||i<first)return
   if(elapsed<exit)return ease(elapsed/exit)
   if(online)return 0
   const next=drawn(pose,cam,width/height,draw,i-first,elapsed-exit)
   if(!next)return 1
   Object.assign(pose,next)
   return 0
  }
  s.live.present=(ctx,images,card)=>{
   p.statStudy?.animate(images,frame,p,mode.lite)
   if(sample&&demo?.solo&&frame?.changes?.length){
    const {cam,m}=ctx,d=cam.d*.42
    const size=Math.min(height/width>1?width/height*.84/p.width:1,.84/p.length)*2*d/cam.f
    const pose={center:add(cam.eye,cam.basis[2],-d),axis:cam.basis,size}
    card(m,p,images.get('s'+frame.changes[0].i),pose,null,0,false)
   }
   samplePreview(sample,images,frame,at>0)
   if(purchase&&(!landed||!online)){
    const {cam,m}=ctx,n=purchase.hand.handCards.length
    const start=p.handStudy.pose(p,cam,width/height,n,purchase.i,0,0,0,false)
    flightFX(ctx,p,deploy,start,purchase.target,elapsed,
     pose=>card(m,p,images.get('h'+purchase.i),pose,null,0,false),online)
   }
  }
  const dpi=Math.min(devicePixelRatio||1,p.limit/Math.max(width,height))
  view.render(p,s,time,Math.round(width*dpi),Math.round(height*dpi))
  renderHud(showUI)
  s.fold=fold
  return {end:opening+clip.elapsed,count:clip.changes.findLast(c=>c.at<=Math.max(0,at-opening)).n,angle:pose.angle,dolly:pose.dolly,
   lights:Math.min(p.battleFX?.lights.length??0,cfg.impact.limit)}
 }
 function contact(){
  refreshClip()
  for(const {at,frame} of clip.frames){
   const hit=frame.moments.find(m=>m.action==='attack'&&m.target)
   if(!hit)continue
   const source=frame.state.units.find(u=>u.id===hit.source)
   if(source)return opening+at+attackContactMs(source.kind,hit.followUp)*.001+.012
  }
  return shots.fight
 }
 return {prepare,render,renderHud,configure,point,contact,inspect,pick,fanStep,offers,drawCount,sampleOptions,rollInfo}
}
