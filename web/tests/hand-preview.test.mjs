import test from 'node:test'
import assert from 'node:assert/strict'
import {defaults,parse} from '../atelier/options.js'
import {samples} from '../atelier/mix/fan.js'
import {fanLayout,tableHand} from '../src/tabletop/hand.js'
import {handPrint} from '../atelier/mix/hand-print.js'
import {imprint} from '../atelier/mix/marks.js'
import {parse as readTable} from '../atelier/table/arrival.js'
import {fanPose,focusHand,updateFan,wheelDelay} from '../atelier/table/fan.js'
import {camera} from '../atelier/table/plan.js'
import plan from '../src/tabletop/plan.json' with {type:'json'}
import {corners,project} from '../src/tabletop/model.js'
import {newRun} from '../src/engine.ts'

test('hand editor accepts legacy drafts and validates new controls',()=>{
 const draft=defaults(),roundtrip=obj=>parse(JSON.stringify(obj))
 const {fan,...old}=draft
 assert.deepEqual(roundtrip(old).fan,fan)
 Object.assign(draft.hand,{priceDemo:5,count:20,frozen:20,priceFont:142})
 Object.assign(fan,{wide:98,owned:true,glint:163,style:1})
 assert.deepEqual(roundtrip(draft).fan,fan)
 assert.deepEqual(roundtrip(draft).hand,draft.hand)
 for(const bad of [{wide:101},{wide:56,narrow:65},{full:7},{start:1.5},{owned:1},{style:2}]){
  assert.throws(()=>roundtrip({...draft,fan:{...fan,...bad}}))
 }
 for(const count of [0,1.5,21])assert.throws(()=>roundtrip({...draft,hand:{...draft.hand,count}}))
})

test('preview uses independent tag counts, store prices and unique atlas tiles, even during gifts',()=>{
 const run=newRun(43),before=structuredClone(run)
 const {hand,fan}=defaults()
 for(const deck of [0,1,2])for(const owned of [false,true])for(let count=1;count<=20;count++){
  for(const gift of [false,true]){
   const {handCards:cards}=samples(run,{},{...hand,deck,count,frozen:2},{...fan,owned},gift)
   assert.ok(cards.length<=20)
   assert.equal(new Set(cards.map(c=>c.tile)).size,cards.length)
   if(!gift)assert.equal(cards.length,count)
   const shop=cards.filter(c=>!c.count)
   assert.equal(shop.length,Math.min(owned?4:20,count,20-(cards.length-shop.length)))
   assert.ok(cards.slice(0,cards.length-shop.length).every(c=>c.count>0&&c.price===undefined))
   assert.ok(shop.every((c,i)=>Number.isFinite(c.price)&&c.frozen===(i<2)))
  }
 }
 assert.deepEqual(run,before)
})

test('hand spreads towards both edges with stable projected card size and no horizontal clipping',()=>{
 const {hand,fan}=defaults()
 for(const aspect of [390/844,1.5,1.92,844/390]){
  const p={...plan.table,fov:360/Math.PI*Math.atan(Math.tan(40*Math.PI/360)*Math.max(1,1.92/aspect))}
  const cam=camera(p,0,[p.orbitYaw,p.orbitPitch,p.orbitZoom])
  const rect={left:0,top:0,width:aspect*1000,height:1000}
  let size,span=0
  for(let n=1;n<=20;n++){
   const {pose,visible}=fanLayout(p,cam,aspect,n,hand,fan)
   assert.ok(visible>0&&visible<=1)
   const centers=[]
   for(let i=0;i<n;i++){
    const tile=pose(p,cam,aspect,n,i,0,0,0)
    const [x]=project(cam,rect,tile.center)
    centers.push(x)
    const points=corners(cam,rect,[i,tile.center,p.width*tile.size,p.length*tile.size,tile.axis])
    assert.ok(points.every(([x])=>x>=0&&x<=rect.width))
    const width=Math.hypot(...points[0].map((v,j)=>v-points[1][j]))
    size??=width
    assert.ok(Math.abs(width-size)<size*.05)
   }
   assert.ok(Math.abs(centers[0]+centers.at(-1)-rect.width)<1e-6)
   const next=centers.at(-1)-centers[0]
   assert.ok(next>=span-1e-6)
   if(n===9)assert.ok(next>span)
   span=next
  }
  const args=[p,cam,aspect,10,2,.45,0,0]
  const original=fanLayout(p,cam,aspect,10,hand,{...fan,flow:2})
  assert.deepEqual(original.pose(...args),fanPose(...args))
 }
})

test('card names keep their own fixed centre for prices, held tags and crowded hands',()=>{
 const {hand,fan}=defaults()
 for(const visible of [1,.62,.61,.49,.21])for(let mark=0;mark<=5;mark++){
  for(const anchor of [0,1,2,7])for(const card of [{price:1},{price:99},{count:3}]){
   const print=handPrint({...hand,anchor,priceSize:165,priceFont:145},{...fan,mark},{visible})
   const calls=[]
   print.heading({fillText:(...args)=>calls.push(args)},{...card,name:'麦达斯炸弹'},plan.table)
   assert.deepEqual(calls,[['麦达斯炸弹',120,30,114]])
  }
 }
})

test('price bounds stay clear of both name layouts including rotated and displaced prints',()=>{
 const p=plan.table
 const {hand,fan}=defaults()
 for(let anchor=0;anchor<8;anchor++)for(const priceX of [-45,-4,0,45]){
  for(const priceY of [-45,-4,0,28,45])for(const priceAngle of [-45,0,25]){
   for(const style of [0,1])for(const inset of [3,22])for(const visible of [.18,1]){
    const h={...hand,priceSize:165,names:true,composition:1,anchor,priceX,priceY,priceAngle}
    const {x,y,r}=imprint(h,{...fan,style,inset},visible,{price:12},p)
    assert.ok(x-r>=inset-1e-6&&x+r<=240-inset+1e-6&&y-r>=inset-1e-6&&y+r<=320-inset+1e-6)
    if(style){
     const mid=255-p.descH
     assert.ok(Math.abs(x-120)>=78+r-1e-6||y+r<=mid-41+1e-6||y-r>=mid+19-1e-6)
    }else assert.ok(y-r>=51-1e-6||x+r<=61+1e-6||x-r>=179-1e-6)
   }
  }
 }
})

test('3D drafts retire automatic portraits even with the previous manual corner switch',()=>{
 const a=defaults()
 delete a.fan.mark
 a.fan.identify=true
 a.hand.corner=true
 const {hand,fan}=parse(JSON.stringify(a))
 assert.equal(fan.mark,4)
 assert.equal(Object.hasOwn(fan,'identify'),false)
 // No thumbnail draw during the final pass, even for the narrowest exposure.
 const print=handPrint(hand,{...fan,mark:5},{visible:.2})
 print.finish({drawImage(){assert.fail('unexpected duplicate illustration')}},{price:4},plan.table)
 assert.equal(imprint(hand,{...fan,mark:5},.2,{count:3},plan.table).value,'3')
 for(let mark=0;mark<=5;mark++){
  a.fan.mark=mark
  assert.equal(parse(JSON.stringify(a)).fan.mark,mark)
 }
 for(const bad of [{mark:6},{wear:101},{mark:1.5}])assert.throws(()=>parse(JSON.stringify({...a,fan:{...fan,...bad}})))
})

test('published hand matches the workshop at real shop counts and keeps the chosen coin',()=>{
 const selection=defaults(),p=plan.table
 const run=newRun(43),before=structuredClone(run)
 const cameraOrbit=[p.orbitYaw,p.orbitPitch,p.orbitZoom]
 const lens=camera(p,0,cameraOrbit)
 for(const n of [1,4,8,10,16,20]){
  const {handCards}=samples(run,{},{...selection.hand,count:n},selection.fan)
  const state={handCards,orbit:cameraOrbit}
  const live=tableHand(p,state,2)
  const preview=tableHand(p,state,2,selection)
  for(const i of [0,n-1]){
   const args=[p,lens,2,n,i,0,0,0]
   assert.deepEqual(live.pose(...args),preview.pose(...args))
   const area=fold=>{
    const {center,size,axis}=live.pose(p,lens,2,n,i,fold,0,0)
    return corners(lens,{left:0,top:32,width:800,height:400},[i,center,p.width*size,p.length*size,axis])
   }
   const lip=area(1)
   assert.ok(lip.slice(0,2).every(([,y])=>Math.abs(y-(432-400*p.edge/100))<1))
   assert.ok(area(0).every(([x])=>x>800*.08&&x<800*.92))
  }
  assert.equal(handCards.length,n)
 }
 assert.deepEqual(run,before)
})

test('the hand defaults to instant inspection without changing wheel tap behaviour',()=>{
 const read=overrides=>readTable(JSON.stringify({...plan,table:{...plan.table,...overrides}}))
 const {hoverMs,pressMs,enlarge}=read({})
 assert.deepEqual([hoverMs,pressMs,enlarge],[0,0,140])
 assert.deepEqual(wheelDelay,{mouse:230,touch:330})
 for(const key of ['hoverMs','pressMs']){
  for(const value of [0,230,330])assert.equal(read({[key]:value})[key],value)
  for(const value of [-1,710,null])assert.throws(()=>read({[key]:value}))
 }
})

function handState(count){
 return {handCards:Array(count).fill(1),spinAt:-1,chosen:-1,fold:0,slides:new Map(),raised:[]}
}

test('a sweep and immediate reversal animate each strip independently, even between rendered frames',()=>{
 for(const count of [4,12,20]){
  const s=handState(count),tick=dt=>updateFan(s,plan.table,dt)
  const last='h'+(count-1)
  focusHand(s,'h0')
  tick(.1)
  assert.equal(s.raised[0],1)
  focusHand(s,last)
  tick(.02)
  assert.ok(s.raised[0]<1&&s.raised[0]>0)
  assert.ok(s.raised.slice(1).every(level=>level>0))
  tick(.08)
  assert.equal(s.raised.at(-1),1)
  const before=s.raised[0]
  focusHand(s,'h0')
  tick(.02)
  assert.ok(s.raised[0]>before&&s.raised.at(-1)<1)
  tick(.1);tick(.14)
  assert.deepEqual(s.raised,[1,...Array(count-1).fill(0)])
  focusHand(s,null)
  tick(.14)
  assert.equal(tick(.02),false)
  assert.ok(s.raised.every(level=>level===0))
 }
})

test('a sub-frame visit shows a pulse but folding clears all pending hand motion',()=>{
 const s=handState(4)
 for(const id of ['h0','h1','h2',null])focusHand(s,id)
 updateFan(s,plan.table,.02)
 assert.ok(s.raised.slice(0,3).every(level=>level>0))
 assert.equal(s.raised[3],0)
 s.chosen=2
 updateFan(s,plan.table,.16)
 assert.ok(s.raised.every(level=>level===0))
 assert.equal(s.handPulses.size,0)
 assert.equal(s.handFocus,null)
})
