import {graphics,lightingPass} from './portable.js'
import preset from '../../src/tabletop/plan.json'
import {normalPass} from './relight.js'
import {fitCamera,tableScene} from '../../src/tabletop/game.js'
import {combat,openingLength} from '../../src/tabletop/combat.js'
import {rewards,giftDuration} from '../table/rewards.js'
import {tablePoint} from '../table/board.js'
import {cardsFor,pointer} from '../../src/tabletop/model.js'
import {timeline} from '../table/arrival.js'
import {newRun} from '../../src/engine.ts'
import {unitOffer,spellOffer} from '../../src/data.ts'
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
 const mode=graphics(canvas),pass=await lightingPass(mode,()=>normalPass(getLight))
 const {view,art,studio,kit,refreshModels}=await tableScene(canvas,viewport,invalidate,{kit:{...scheme.desk.kit},normalPass:pass,graphics:mode})
 let base=scheme.desk.table
 function configure(compare=false){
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
 let plain,gifted,lens
 live.project=(_,cam)=>{lens=cam}
 function point(x,y){return lens&&tablePoint(lens,pointer(canvas.getBoundingClientRect(),x,y),.32)}
 let clip,viewer,last=-1,index=0
 function prepare(count,hp){
  clip=match(count,hp)
  live.party=clip.first.units.filter(u=>u.side===1).map(u=>u.kind)
  const run=newRun(43)
  run.gold=999
  run.shop.offers=allies.slice(0,count).map(unitOffer)
  run.shop.offers.forEach((_,i)=>buy(run,i,[5,10,1,7,9,4,3,8,13,0,11,12,2,6,14,15][i]))
  run.shop.offers=[unitOffer('archer'),spellOffer('search'),spellOffer('fireball'),spellOffer('summonSkeletons')]
  plain=cardsFor(run,art.icons)
  gifted=cardsFor({...run,tagInventory:{midas:2,midasBomb:1}},art.icons)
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
  const gift=demo?.kind==='gift',hand=gift?gifted:plain
  if(hand.handCards!==s.handCards){Object.assign(s,hand);live.revision++}
  s.money=at?0:coins
  live.labels[4]=s.money+' 金'
  s.fx=demo?.kind==='burn'?{type:'burn',elapsed:demo.elapsed}:null
  const time=times.ready+at+(demo?.elapsed??0)
  live.gifts=gift?rewards(['midasBomb','midas','midas'],times.ready,base).filter(g=>time-g.start<giftDuration(base)-1e-6):[]
  const rect=canvas.getBoundingClientRect(),{width,height}=rect
  if(!width||!height)return
  if(last<0||at<last)rewind()
  while(index<clip.frames.length&&clip.frames[index].at+opening<=at){
   const {at:offset,frame,sounds}=clip.frames[index++]
   viewer.tick(Math.max(0,opening+offset-last),rect)
   viewer.set(frame.state,frame,1,false)
   last=opening+offset
   if(audible&&at-last<.15)for(const sound of sounds)play(sound)
  }
  viewer.tick(Math.max(0,at-last),rect)
  last=at;s.t=at;s.cursor=times.ready+at
  const p=fitCamera(at?{...base,...look}:base,live.alias,width,height)
  const dpi=Math.min(devicePixelRatio||1,p.limit/Math.max(width,height))
  view.render(p,s,time,Math.round(width*dpi),Math.round(height*dpi))
 }
 return {prepare,render,configure,point}
}
