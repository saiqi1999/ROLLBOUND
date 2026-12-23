import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,encode,parse,fields,timing,camera,dot,add,axes} from '../atelier/table/plan.js'
import {vertexStream,flat} from '../atelier/table/geometry.js'

test('table settings round trip independently of RB2, including boundary values',()=>{
 assert.equal(Object.keys(initial).length,fields.length)
 for(const edge of [0,1]){
  const p=Object.fromEntries(fields.map(([k,,v,a,b])=>[k,typeof v==='string'?'#132157':Array.isArray(a)?edge*(a.length-1):edge?b:a]))
  assert.deepEqual(parse(encode(p)),p)
 }
 assert.throws(()=>parse('{"version":"RB2"}'))
 for(const o of [{paper:'<img>'},{wood:1.5},{power:null},{angle:100},{limit:0}]){
  assert.throws(()=>parse(encode(o)))
 }
})
test('last row finishes standing and the camera settles before the charge',()=>{
 for(const p of [initial,{...initial,delay:3,stagger:.65,rise:5},{...initial,move:8,curtain:3}]){
  const seq=timing(p)
  assert.ok(seq.deploy>seq.up&&seq.charge>p.move)
  assert.ok(seq.charge>seq.deploy&&seq.hit>seq.charge&&seq.total>seq.hit)
  for(const time of [0,seq.up,seq.deploy,seq.charge,seq.hit,seq.total]){
   const {basis,eye}=camera(p,time)
   assert.ok(eye[1]>0)
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)assert.ok(Math.abs(dot(basis[i],basis[j])-Number(i===j))<1e-6)
  }
 }
})
test('ray picks the closest physical surface in front of a perspective lens',()=>{
 const stream=vertexStream()
 const cam=camera(initial,0)
 const pos=add(cam.eye,cam.basis[2],-cam.d)
 stream.targets.push(['hand',add(cam.eye,cam.basis[2],-4),1,2,cam.basis],['card',pos,1,2,flat],['hidden',add(cam.eye,cam.basis[2],3),4,5,axes(0,0)])
 assert.equal(stream.pick(0,0,cam,1.9),'hand')
 assert.equal(stream.pick(.97,0,cam,1.9),undefined)
 stream.reset()
 assert.equal(stream.pick(0,0,cam,1.9),undefined)
})
test('a rotated and zoomed preview can be saved and recreated',()=>{
 const p={...initial,orbitYaw:-35,orbitPitch:12,orbitZoom:.83}
 const q=parse(encode(p))
 const view=a=>camera(a,2.2,[a.orbitYaw,a.orbitPitch,a.orbitZoom])
 assert.deepEqual(view(p),view(q))
})

import {WHEEL_SIZE,WHEEL_WIDTH} from '../src/shop/wheel.ts'
import {slot,nearest,tablePoint,rotate,slidePose,resting,held} from '../atelier/table/board.js'

test('camera and wheel agree on all sixteen positions, including the corners',()=>{
 const p=initial
 const empty=Array(WHEEL_SIZE).fill(null)
 assert.equal(WHEEL_SIZE,16)
 for(const orbit of [[p.orbitYaw,p.orbitPitch,p.orbitZoom],[28,-20,1.2],[-55,14,.7]]){
  const cam=camera(p,0,orbit)
  for(let i=0;i<WHEEL_SIZE;i++){
   const rel=add(slot(p,i),cam.eye,-1)
   const xy=cam.basis.slice(0,2).map(axis=>-dot(rel,axis)*cam.f/dot(rel,cam.basis[2]))
   assert.equal(nearest(p,empty,tablePoint(cam,xy)),i)
  }
 }
 const seq=timing(p)
 assert.ok(Math.abs(seq.up-1.96)<1e-6)
 assert.ok(seq.deploy>p.delay+p.rise+(WHEEL_WIDTH-1)*p.stagger)
})
test('an occupied drop chooses the closest available slot and never replaces an earlier purchase',()=>{
 const slots=Array(WHEEL_SIZE).fill(null)
 const target=add(slot(initial,5),[.1,0,0])
 for(const expected of [5,6,4]){
  const i=nearest(initial,slots,target)
  assert.equal(i,expected)
  slots[i]='guard'
 }
 assert.equal(nearest(initial,slots,[6,0,6]),-1)
 assert.equal(nearest(initial,slots,null),-1)
 assert.equal(nearest(initial,slots.fill('guard'),target),-1)
 const cards=Array.from(slots.keys())
 assert.equal(rotate(cards)[3],0)
 assert.deepEqual(rotate(rotate(rotate(rotate(cards)))),cards)
})
test('the entire placement follows one line, slows down and ends on the tabletop',()=>{
 const cam=camera(initial,0),end=resting(initial,15)
 const start=held(initial,cam,[-.2,.3])
 let prev=-1
 for(let i=0;i<=20;i++){
  const {center}=slidePose(start,end,i/20)
  const t=(center[0]-start.center[0])/(end.center[0]-start.center[0])
  assert.ok(t>=prev&&t<=1)
  for(let j=0;j<3;j++)assert.ok(Math.abs(center[j]-start.center[j]-t*(end.center[j]-start.center[j]))<1e-9)
  prev=t
 }
 assert.equal(prev,1)
})

import {fanPose,updateFan} from '../atelier/table/fan.js'

test('hand overlays row four at rest and clears every cell during a drag or spin',()=>{
 const p=initial,cam=camera(p,0,[p.orbitYaw,p.orbitPitch,p.orbitZoom])
 const screenY=point=>{
  const ray=add(point,cam.eye,-1)
  return .5+.5*cam.f*dot(ray,cam.basis[1])/dot(ray,cam.basis[2])
 }
 const nearRow=slot(p,13)
 const bottom=screenY(add(nearRow,[0,0,1],.75*p.length/2))
 const s={chosen:-1,spinAt:-1,fold:0,handCards:[0,1,2,3],raised:[],slides:new Map()}
 const topEdge=i=>{
  const pose=fanPose(p,cam,1.91,4,i,s.fold,0,0,s.chosen===i)
  return screenY(add(pose.center,pose.axis[1],p.length*pose.size/2))
 }
 for(const reason of ['chosen','spinAt']){
  s[reason]=0
  assert.ok(topEdge(1)<screenY(nearRow))
  updateFan(s,p,p.foldMs/2000)
  assert.equal(s.fold,.5)
  updateFan(s,p,p.foldMs/2000)
  assert.equal(s.fold,1)
  for(let i=0;i<4;i++)assert.ok(topEdge(i)>bottom&&topEdge(i)<1)
  s[reason]=-1
  updateFan(s,p,p.foldMs/1000)
  assert.equal(s.fold,0)
 }
})
test('raising one hand card does not shift the other cards or change the shop lens',()=>{
 const p=initial,cam=camera(p,0),before=structuredClone(cam)
 const pose=i=>fanPose(p,cam,1.91,4,i,0,0,0)
 const next=pose(1),original=pose(2)
 const raised=fanPose(p,cam,1.91,4,2,0,1,0)
 assert.ok(raised.size>original.size)
 assert.ok(dot(add(raised.center,original.center,-1),cam.basis[1])>0)
 assert.deepEqual(pose(1),next)
 assert.deepEqual(cam,before)
})
test('slider reversals are continuous and the fan stays down until the last slide ends',()=>{
 const s={chosen:2,spinAt:-1,fold:0,handCards:[0,1,2],raised:[],slides:new Map()}
 const dt=initial.foldMs/4000
 updateFan(s,initial,dt)
 s.chosen=-1
 s.slides.set(7,{});s.slides.set(8,{})
 updateFan(s,initial,dt)
 assert.equal(s.fold,.5)
 s.slides.delete(7)
 updateFan(s,initial,dt)
 assert.equal(s.fold,.75)
 s.slides.clear()
 updateFan(s,initial,dt)
 assert.equal(s.fold,.5)
})

import {updateTurn} from '../atelier/table/fan.js'

test('the workshop waits for a clear wheel, turns once and then restores the cards',()=>{
 const slots=Array.from({length:WHEEL_SIZE},(_,i)=>i)
 const s={slots,fold:0,spinAt:0,chosen:-1,handCards:[1,2,3,4],raised:[],slides:new Map()}
 let clock=3
 const tick=dt=>{clock+=dt;updateFan(s,initial,dt);updateTurn(s,clock)}
 tick(.08)
 assert.deepEqual(s.slots,slots)
 tick(.08)
 assert.equal(s.fold,1)
 assert.deepEqual(s.slots,rotate(slots))
 tick(.29)
 assert.ok(Math.abs(s.spin-.5)<1e-5)
 assert.equal(s.fold,1)
 tick(.3)
 assert.equal(s.spinAt,-1)
 assert.equal(s.spin,0)
 tick(.16)
 assert.equal(s.fold,0)
 assert.deepEqual(s.slots,rotate(slots))
})
