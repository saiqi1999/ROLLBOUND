import test from 'node:test'
import assert from 'node:assert/strict'
import {newRun,advance,startBattle,commitBattleWindow,simulateBattleWindow} from '../src/engine.ts'
import {recruit,resolveSpin,canSpin} from '../src/shop/rules.ts'
import {encounters} from '../src/data.ts'
import {camera,encode} from '../atelier/table/plan.js'
import {parse,initial} from '../atelier/table/arrival.js'
import {fanPose} from '../atelier/table/fan.js'
import {giftDuration,giftPose,rewards} from '../atelier/table/rewards.js'
import {vertexStream} from '../atelier/table/geometry.js'
import {treasury} from '../atelier/table/treasury.js'
import {cardsFor,project} from '../src/tabletop/model.js'

test('a zero balance permits exactly one roll and does not change the next shop budget',()=>{
 const run=newRun(34)
 recruit(run,'guard')
 run.gold=0
 assert.ok(canSpin(run))
 assert.ok(resolveSpin(run))
 assert.equal(run.gold,0)
 assert.equal(canSpin(run),false)
 assert.equal(resolveSpin(run),undefined)
 assert.equal(run.shop.paidSpins,1)
 run.gold=125
 recruit(run,'demonImp');recruit(run,'demonImp')
 assert.ok(startBattle(run))
 assert.equal(run.gold,0)
 while(run.phase==='battle')assert.ok(commitBattleWindow(run,simulateBattleWindow(run.battle)))
 assert.equal(run.gold,0)
 advance(run);advance(run)
 assert.equal(run.gold,encounters[1].gold+4)
 assert.equal(run.shop.paidSpins,0)
})

test('two round-eight rewards enter once, share an owned destination and ignore a paid duplicate',()=>{
 const run=newRun(87)
 run.stage=7;run.results=[...Array(5).fill('胜利'),'落败','落败']
 recruit(run,'guard',999,999)
 startBattle(run)
 while(run.phase==='battle')commitBattleWindow(run,simulateBattleWindow(run.battle))
 const gifts=rewards(run.battle.tagRewards,3,initial)
 assert.deepEqual(gifts.map(g=>g.tag),['midas','midas'])
 assert.equal(gifts[1].start,3+initial.giftBeat)
 advance(run)
 run.shop.offers=[{type:'tag',tag:'midas',price:1}]
 const hand=cardsFor(run,{}).handCards
 assert.deepEqual(hand.map(k=>[k.tagId,k.count]),[['midas',2],['midas',undefined]])
 const cam=camera(initial,0),rect={left:0,top:0,height:500,width:900}
 const to=fanPose(initial,cam,1.8,2,0,0,0,0)
 const from=giftPose(to,cam,initial,.32,0)
 assert.deepEqual(project(cam,rect,from.center).map(Math.round),[450,250])
 const moved=fanPose(initial,cam,1.8,4,1,.7,0,0)
 const end=giftPose(moved,cam,initial,giftDuration(initial),1)
 assert.ok(Math.abs(end.size-moved.size)<1e-9)
 assert.ok(end.center.every((v,i)=>Math.abs(v-moved.center[i])<1e-9))
})

test('all treasury styles expose their moved target, without phantom coins at zero',()=>{
 for(let purseStyle=0;purseStyle<4;purseStyle++){
  const p=parse(encode({...initial,purseStyle,purseX:3.18,purseZ:-2.47,purseScale:1.3,purseTurn:45}))
  assert.deepEqual(parse(encode(p)),p)
  const m=vertexStream(true)
  for(const money of [0,12]){
   m.reset();treasury(m,p,{money,live:{}},0)
   assert.equal(m.targets.length,1)
   const [[id,pos]]=m.targets
   assert.deepEqual([id,pos[0],pos[2]],['b4',3.18,-2.47])
   assert.equal(m.finish().faces.filter(f=>f.id===3).length>1,!!money)
  }
 }
 for(const invalid of [{purseStyle:4},{purseStyle:1.5},{purseZ:-8},{purseMetal:'red'},{giftFlight:0},{giftBeat:-1}]){
  assert.throws(()=>parse(encode({...initial,...invalid})))
 }
})
