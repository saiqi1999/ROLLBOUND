import {priceNames,prices,links,sequence} from '../atelier/looks.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {defaults,parse,defs} from '../atelier/options.js'
import {rune} from '../atelier/runes.js'
import {tagIds} from '../src/magic-tags.ts'

test('RB2 keeps all five drafts, tag requests, panel positions and separate endings',()=>{
 const a=defaults()
 a.end[1].title='归途'
 a.tags.sacrifice.note='暗红 / 封印（双层）'
 a.tags.sacrifice.redraw=true
 a.hand.count=12
 a.wheel.duration=490
 a.layout.shop={金币:{...defs('region'),x:-13.5,visible:false}}
 a.ui.skin=3
 assert.notEqual(a.end[0].title,a.end[1].title)
 assert.deepEqual(parse(JSON.stringify(a)),a)
 assert.deepEqual(Object.keys(a.tags),tagIds)
 for(const id of tagIds)assert.doesNotMatch(rune(id,a.tags[id]),/undefined/)
})
test('RB2 rejects scene-only data and unsafe or out-of-range settings',()=>{
 for(const mutate of [p=>p.version='RB1',p=>p.hand.count=100,p=>p.tags.lock.color='unsafe',p=>p.end.pop(),p=>p.end[0].scene=-1]){
  const p=defaults()
  mutate(p)
  assert.throws(()=>parse(JSON.stringify(p)))
 }
})


test('RB2 loads earlier drafts without changing price indices or wheel timings',()=>{
 const old=defaults()
 old.hand={price:3}
 old.wheel={duration:380,orbit:9,hold:380,loop:false}
 const next=parse(JSON.stringify(old))
 assert.equal(next.hand.price,3)
 assert.equal(next.hand.priceSize,100)
 assert.equal(next.wheel.duration,380)
 assert.equal(next.wheel.orbit,9)
 assert.equal(next.wheel.turns,1)
 assert.equal(priceNames.length,prices.length+5)
})
test('every price and link preset round-trips with its custom settings',()=>{
 for(const {name,...preset} of links){
  for(const i of prices.keys()){
   const plan=defaults()
   Object.assign(plan.wheel,preset,{turns:3,reverse:true,arc:-40})
   Object.assign(plan.hand,{price:i+5,priceTint:true,priceX:-14,priceInk:'#56ff12'})
   assert.deepEqual(parse(JSON.stringify(plan)),plan,name)
  }
 }
})
test('link previews start at the selected unit and never target blanks or repeat units',()=>{
 assert.deepEqual(sequence([0,1,2,3,4,5,6,7,8,9],5,1,5),[5,1,4,6,9])
 assert.deepEqual(sequence([0,1,4,5],14,3,16),[0,1,5,4])
 assert.deepEqual(sequence([0,1,4,5],4,0,1),[4])
 assert.deepEqual(sequence([],0,1,5),[])
})

test('live workshop defaults use the shop reel and buff timings and keep custom mode selectable',()=>{
 const p=defaults()
 const {native,duration,orbit,turns,reverse,zoom,speed,roll,stagger}=p.wheel
 assert.deepEqual({native,duration,orbit,turns,reverse,zoom,speed},
   {native:true,duration:380,orbit:5,turns:1,reverse:false,zoom:180,speed:100})
 assert.deepEqual([0,1,2,3].map(i=>roll+i*stagger),[600,710,820,930])
 p.wheel.native=false
 assert.equal(parse(JSON.stringify(p)).wheel.native,false)
 delete p.wheel.native
 assert.equal(parse(JSON.stringify(p)).wheel.native,false)
})

test('shop selection restores the approved coin, hand fan and finale backdrops',()=>{
 const {hand,fan,end}=parse(JSON.stringify(defaults()))
 assert.deepEqual([hand.price,hand.anchor,hand.priceX,hand.priceY,hand.priceSize,hand.priceAngle],[7,1,2,-9,132,0])
 assert.deepEqual([hand.count,hand.priceDepth,hand.priceGlow,hand.priceFont],[8,5,9,133])
 assert.deepEqual(fan,{flow:0,start:4,full:10,narrow:58,wide:83,lower:4,mark:4,wear:63,
  owned:false,fit:false,outline:2,glint:100,inset:3,style:0})
 assert.deepEqual([hand.scale,hand.rise,hand.priceDemo],[124,5,0])
 assert.deepEqual(end.map(e=>e.scene),[6,5])
})
