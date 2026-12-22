import test from 'node:test'
import assert from 'node:assert/strict'
import {defaults,parse,fields} from '../atelier/options.js'
import {liveEntry,timing,flightPose,waveAt} from '../src/view/entry-plan.ts'
import {presets} from '../atelier/entrance-options.js'

test('RB2 accepts older workshop exports and rejects invalid entrance parameters',()=>{
 const plan=defaults()
 assert.deepEqual(plan.entry,liveEntry)
 delete plan.entry
 assert.deepEqual(parse(JSON.stringify(plan)).entry,liveEntry)
 for(const patch of [{flight:0},{radius:-10},{pulse:-1},{decay:0},{apex:100},{impact:4},{hitColor:'red'},{speed:0}]){
   assert.throws(()=>parse(JSON.stringify({...plan,entry:patch})))
 }
 assert.equal(Object.keys(liveEntry).length,fields.entry.filter(Array.isArray).length)
})
test('every preset preserves endpoints for any flight curve and scrubs deterministically',()=>{
 for(const [,patch] of presets){
  const a=defaults()
  Object.assign(a.entry,patch)
  const p=parse(JSON.stringify(a)).entry
  assert.deepEqual(p,a.entry)
  for(const path of [0,1,2,3])for(const curve of [0,1,2]){
    const pose=t=>flightPose({...p,path,curve},t,20,100,370,140,53)
    const {hit,end}=timing(p)
    assert.ok(end>=hit+p.ring)
    const top=pose(p.lead+p.flight*p.apex/100)
    assert.ok(Math.abs(top.size-p.enlarge/100)<1e-6)
    const last=pose(hit)
    assert.ok(Math.abs(last.x-370)<1e-6&&Math.abs(last.y-140)<1e-6)
    assert.equal(last.size,1)
    assert.deepEqual(pose(0),pose(p.lead))
    assert.deepEqual(pose(p.lead+p.flight*p.apex/100),top)
  }
 }
})
test('shock passes successive rings of cells without touching unselected ones',()=>{
 const p=liveEntry
 assert.ok(waveAt(p,p.wave+8,1)>0)
 assert.equal(waveAt(p,p.wave+8,2),0)
 assert.ok(waveAt(p,2*p.wave+8,2)>0)
 assert.equal(waveAt(p,3*p.wave+8,3),0)
 for(const distance of [0,1,2,3])assert.equal(waveAt(p,timing(p).end-timing(p).hit,distance),0)
 assert.equal(waveAt({...p,shake:0},80,0),0)
 assert.deepEqual(timing({...p,impact:0,shake:0,rebound:0}),{hit:913,end:913})
})
test('all card compositions preserve their setting when passed back to the workshop',()=>{
 for(const composition of [0,1,2])for(const land of [0,1,2]){
  const plan=defaults()
  Object.assign(plan.hand,{composition,land,sky:96})
  assert.deepEqual(parse(JSON.stringify(plan)),plan)
 }
})

test('live ripple lands after 913 ms and four overlapping purchases finish independently',()=>{
 const p=defaults()
 const {entry,hand}=p
 assert.deepEqual(timing(entry),{hit:913,end:1323})
 assert.deepEqual([0,1,2,3].map(i=>i*entry.interval+timing(entry).hit),[913,1088,1263,1438])
 assert.deepEqual([entry.edgeColor,entry.edgeWidth,entry.edgeGlow,entry.release,entry.hitColor],['#00ffff',1,11,3,'#ffffff'])
 assert.deepEqual([hand.land,hand.priceFont,hand.shine],[0,110,53])
 assert.deepEqual(parse(JSON.stringify(p)),p)
 p.layout={}
 assert.deepEqual(parse(JSON.stringify(p)).layout,{})
})
