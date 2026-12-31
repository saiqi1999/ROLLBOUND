import {attackContactMs} from '../../src/battle/attack-presentation.ts'
import {crowd} from './staging.js'
import {battleView} from '../../src/tabletop/staging.js'
import published from '../../src/tabletop/mix.json'
import {battlePass} from './battle-pass.js'
import {samples,fanLayout} from './fan.js'
import {handPrint,coinReady} from './hand-print.js'
import {updateFan} from '../table/fan.js'
import {ease,mix,camera} from '../table/plan.js'
import {graphics,lightingPass} from './portable.js'
import preset from '../../src/tabletop/plan.json'
import {normalPass} from './relight.js'
import {fitCamera,tableScene} from '../../src/tabletop/game.js'
import {combat,openingLength} from '../../src/tabletop/combat.js'
import {rewards,giftDuration} from '../table/rewards.js'
import {tablePoint} from '../table/board.js'
import {pointer} from '../../src/tabletop/model.js'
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
 const mode={...graphics(canvas),battlePass},pass=await lightingPass(mode,()=>normalPass(getLight))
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
 let plain,gifted,lens,run,sampleKey
 coinReady.then(invalidate)
 function refreshHand(){
  const {hand:h,fan}=scheme.design
  const key=[h.count,h.frozen,h.hero,h.deck,fan.owned].join()
  if(key===sampleKey)return
  sampleKey=key
  plain=samples(run,art.icons,h,fan)
  gifted=samples(run,art.icons,h,fan,true)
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
 live.project=(_,cam)=>{lens=cam}
 function point(x,y){return lens&&tablePoint(lens,pointer(canvas.getBoundingClientRect(),x,y),.32)}
 let clip,viewer,last=-1,index=0
 function prepare(count,hp){
  if(count!==rosterSize&&shownCount!==undefined){
   previousCount=shownCount;transition=performance.now()
  }
  rosterSize=count;boost=hp;refreshClip()
  live.party=clip.first.units.filter(u=>u.side===1).map(u=>u.kind)
  run=newRun(43)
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
 function render(at,look,audible,demo,coins){
  refreshHand()
  const gift=demo?.kind==='gift',hand=gift?gifted:plain
  if(hand.handCards!==s.handCards){Object.assign(s,hand);live.revision++}
  s.money=at?0:coins
  live.labels[4]=s.money+' 金'
  s.fx=demo?.kind==='burn'?{type:'burn',elapsed:demo.elapsed}:null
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
  const p=fitCamera(pose,live.alias,width,height)
  if(!online&&at<p.burnTime){
   const {hand:h,fan}=scheme.design
   const layout=fanLayout(p,camera(p,0,s.orbit),width/height,s.handCards.length,h,fan)
   p.handStudy=handPrint(h,fan,layout)
  }
  const dpi=Math.min(devicePixelRatio||1,p.limit/Math.max(width,height))
  view.render(p,s,time,Math.round(width*dpi),Math.round(height*dpi))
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
 return {prepare,render,configure,point,contact,inspect,pick,fanStep}
}
