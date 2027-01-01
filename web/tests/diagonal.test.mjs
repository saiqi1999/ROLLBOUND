import {test} from 'node:test'
import assert from 'node:assert/strict'
import {COMBAT} from '../src/battle/model.ts'
import published from '../src/tabletop/mix.json' with {type:'json'}
import {defaults,stageSettings,presets} from '../atelier/mix/staging.js'
import {balance,counts,diagonalPoints,ranks} from '../atelier/mix/diagonal.js'
import {overheadFrame} from '../atelier/mix/overhead.js'
import {match} from '../atelier/mix/match.js'
import {decode} from '../atelier/mix/settings.js'

test('rank controls always use 16 places and honour the edited row',()=>{
 const cfg=defaults('formation')
 assert.deepEqual(counts(cfg,16),[6,5,5])
 for(const rank of ranks)for(let value=1;value<=8;value++){
  cfg[rank]=value;balance(cfg,rank)
  assert.equal(cfg[rank],value)
  assert.equal(ranks.reduce((sum,k)=>sum+cfg[k],0),16)
  assert.ok(ranks.every(k=>cfg[k]>=1&&cfg[k]<=8))
 }
})
test('three ranks respect the closest legal spacing in both directions, even at extreme angles',()=>{
 for(let a=1;a<=8;a++)for(let b=1;b<=8;b++){
  const c=16-a-b
  if(c<1||c>8)continue
  for(const axis of [0,1])for(const slant of [-55,0,55])for(const offset of [0,.9]){
   const cfg={...defaults('formation'),mode:4,width:210,depth:340,front:360,axis,slant,offset,rankA:a,rankB:b,rankC:c}
   for(let n=1;n<=16;n++){
    const points=diagonalPoints(cfg,n)
    assert.equal(points.length,n)
    if(n===16)assert.deepEqual(ranks.map((_,i)=>points.filter(p=>p.rank===i).length),[a,b,c])
    for(const [i,{x,y}] of points.entries()){
     assert.ok(x>=COMBAT.fieldMargin-1e-6&&x<=cfg.front+1e-6)
     assert.ok(y>=COMBAT.fieldMargin&&y<=COMBAT.height-COMBAT.fieldMargin)
     for(let j=0;j<i;j++)assert.ok(Math.hypot(x-points[j].x,y-points[j].y)>=COMBAT.separation-1e-6)
    }
   }
  }
 }
})
test('the preview simulates the mirrored formation, leaving the published replay unchanged',()=>{
 const live=match(16,32).first
 for(const layout of Object.values(presets.formation).filter(x=>x.mode===4)){
  const cfg={...defaults('formation'),...layout}
  const {first,frames}=match(16,32,cfg)
  assert.deepEqual(live.units,first.units)
  const points=diagonalPoints(cfg,16)
  for(const side of [0,1])first.units.filter(u=>u.side===side).forEach((u,i)=>{
   const {x,y}=points[i]
   assert.deepEqual(first.runtime.actors[u.id].position,{x:side?COMBAT.width-x:x,y})
  })
  assert.ok(frames.some(f=>f.sounds.length))
 }
 assert.deepEqual(live,match(16,32).first)
})
test('earlier drafts inherit the published formation and lamp unless explicitly overridden',()=>{
 const cfg=decode(JSON.stringify(published))
 assert.equal(cfg.staging.overhead.mode,1)
 const legacy=structuredClone(published)
 delete legacy.staging.overhead
 for(const k of ['axis','rankA','rankB','rankC','slant'])delete legacy.staging.formation[k]
 assert.deepEqual(decode(JSON.stringify(legacy)),cfg)
 legacy.staging.overhead={...published.staging.overhead,mode:0}
 assert.equal(decode(JSON.stringify(legacy)).staging.overhead.mode,0)
 assert.equal(cfg.staging.formation.mode,3)
 assert.deepEqual(stageSettings(published.staging),cfg.staging)
 for(const [group,patch] of [['formation',{rankA:5}],['formation',{rankA:null}],['formation',{axis:2}],['formation',{slant:-56}],['overhead',{height:0}],['overhead',{soft:0}],['overhead',{color:'rgb'}]]){
  const next=structuredClone(cfg)
  Object.assign(next.staging[group],patch)
  assert.throws(()=>decode(JSON.stringify(next)))
 }
})
test('ceiling fades and rotates deterministically without changing the published lamp',()=>{
 const lamp=defaults('overhead')
 lamp.mode=0
 assert.equal(overheadFrame(lamp,10),undefined)
 lamp.mode=1;lamp.turn=90;lamp.radius=6;lamp.ratio=.5
 assert.equal(overheadFrame(lamp,0),undefined)
 const a=overheadFrame(lamp,lamp.fade/2)
 assert.equal(a.power,lamp.power/2)
 assert.ok(Math.abs(a.matrix[2]*6-1)<1e-6&&Math.abs(a.matrix[1]*3+1)<1e-6)
 assert.equal(overheadFrame(lamp,10).power,lamp.power)
 assert.equal(overheadFrame(published.staging.overhead,10).power,.85)
})
