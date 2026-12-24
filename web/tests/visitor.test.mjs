import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,groups,casts,composition,parse,encode,timeline,direction,cue} from '../atelier/table/arrival.js'
import {initial as desk,camera,timing,ease,add,dot} from '../atelier/table/plan.js'
import {foes,heroes} from '../atelier/table/surfaces.js'
import {visitor,pose} from '../atelier/table/visitor.js'
import {vertexStream} from '../atelier/table/geometry.js'

test('workshop round trip keeps visitor settings separate and accepts prior tabletop exports',()=>{
 const old=parse(encode(desk))
 for(const key of Object.keys(desk))assert.equal(old[key],desk[key])
 assert.equal(old.alias,initial.alias)
 const fields=Object.values(groups).flat()
 assert.equal(fields.length,Object.keys(initial).length)
 for(const edge of [0,1]){
  const p=Object.fromEntries(fields.map(([k,,v,a,b])=>[k,a==='text'?'旅人 <&>':typeof v==='string'?'#0d2067':
   Array.isArray(a)?edge*(a.length-1):edge?b:a]))
  assert.deepEqual(parse(encode(p)),p)
 }
 for(const o of [{alias:'山'.repeat(25)},{write:null},{steps:2.5},{cast:4},{trim:'url(foo)'},{walk:0},{seat:30}]){
  assert.throws(()=>parse(encode(o)))
 }
})

test('the displayed counts are from the party that fights and all members have animation sheets',()=>{
 const known=new Set([...heroes,...foes])
 for(const party of casts){
  for(const kind of party)assert.ok(known.has(kind))
  const rows=composition(party)
  assert.equal(rows.reduce((n,[,size])=>n+size,0),party.length)
  assert.ok(rows.every(([,n],i)=>!i||n<=rows[i-1][1]))
 }
 assert.deepEqual(composition(casts[0]),[['兽人',4],['亡灵',1]])
 assert.deepEqual(composition(casts[2]),[['亡灵',3],['人类',2],['兽人',1]])
})

test('the shop stays playable, then the full name precedes every hinge, even at time limits',()=>{
 for(const p of [initial,{...initial,walk:.4,sit:.2,settle:0,move:.5,wait:0,write:.15,read:.2,withdraw:.4,delay:0,rise:.35,stagger:0},
  {...initial,walk:5,sit:3,move:8,wait:2,write:2,read:5,delay:3,withdraw:3,stagger:.65}]){
  const a=timeline(p)
  assert.equal(cue(p,0),'走近')
  assert.equal(cue(p,p.walk),'落座')
  assert.equal(cue(p,a.ready),'整备')
  assert.equal(direction(p,a.ready).local,0)
  assert.equal(direction(p,a.portrait).text,0)
  assert.equal(direction(p,a.portrait).portrait,1)
  assert.equal(direction(p,a.shown+.01).text,1)
  assert.equal(cue(p,a.shown+.01),'对手')
  assert.ok(a.returnAt<a.rise&&a.rise<a.deploy&&a.deploy<a.charge&&a.charge<a.hit)
  for(const t of [a.ready,a.name,a.shown,a.returnAt,a.rise]){
   const {local,view}=direction(p,t)
   assert.equal(ease((local-view.delay)/view.rise),0)
  }
  const q=direction(p,a.rise+.05)
  assert.equal(q.text,0)
  assert.equal(q.portrait,0)
  assert.ok(ease((q.local-q.view.delay)/p.rise)>0)
  assert.ok(Math.abs(timing(q.view).hit+a.ready-a.hit)<1e-8)
  assert.equal(q.view.angle,p.angle)
 }
})

test('walk direction, chair and camera can be scrubbed in reverse, with the hood inside the matte',()=>{
 const p=initial,a=timeline(p),m=vertexStream()
 for(const t of [a.hit,a.shown,a.seat,p.walk,.7,0]){
  const d=direction(p,t),q=pose(p,d),cam=camera(d.view,d.local,[0,p.orbitPitch,p.orbitZoom])
  if(t===0){
   assert.ok(q.x<p.seat)
   assert.ok(pose({...p,entrySide:1},d).x>p.seat)
   assert.ok(q.y>pose(p,direction(p,a.seat)).y)
  }
  if(t>=a.seat)assert.ok(Math.abs(q.x-p.seat)<1e-8)
  if(t===a.shown){
   const peak=add([q.x,q.y+5.62,q.z+1],cam.eye,-1)
   assert.ok(cam.f*dot(peak,cam.basis[1])/-dot(peak,cam.basis[2])<1-p.bars/50)
  }
  m.reset()
  visitor({m,cam},p,d)
  const {data,count,opaque,shaded}=m.finish()
  assert.ok(opaque>0&&shaded>opaque&&count>shaded)
  assert.ok(data.subarray(0,count).every(Number.isFinite))
  assert.equal(m.targets.length,0)
 }
})
