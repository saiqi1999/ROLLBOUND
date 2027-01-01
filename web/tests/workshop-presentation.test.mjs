import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,decode} from '../atelier/mix/settings.js'
import {presentation,duration,styles} from '../atelier/mix/presentation.js'
import {drawn,journey,flightFX} from '../atelier/mix/flight.js'
import {resting} from '../atelier/table/board.js'
import {fanPose} from '../atelier/table/fan.js'
import {camera,dot} from '../atelier/table/plan.js'
import {vertexStream} from '../atelier/table/geometry.js'
import {samples} from '../atelier/mix/fan.js'
import {newRun} from '../src/engine.ts'
import preset from '../src/tabletop/plan.json' with {type:'json'}
const p=preset.table,cam=camera(p,0,[p.orbitYaw,p.orbitPitch,p.orbitZoom])
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' vs '+b)
const pose=fanPose(p,cam,1.92,8,1,0,0,0)

test('legacy mixes migrate to instant refresh and retain the separate battle dissolve',()=>{
 const old=initial()
 delete old.presentation
 const next=decode(JSON.stringify(old))
 assert.deepEqual(next.presentation,presentation())
 assert.equal(next.presentation.draw.exit,0)
 assert.equal(next.presentation.draw.battle,1)
 for(const id in styles)for(const choice of Object.values(styles[id])){
  Object.assign(next.presentation[id],choice)
  assert.deepEqual(decode(JSON.stringify(next)),next)
 }
 for(const [id,key,value] of [['draw','battle',2],['draw','beat',-.01],['deploy','color','red'],['hud','mode',1.2],['hud','fill',null],['deploy','flight',0]]){
  const draft=initial()
  draft.presentation[id][key]=value
  assert.throws(()=>decode(JSON.stringify(draft)))
 }
 for(const invalid of [[],null,false,{deploy:{}},{draw:null}]){
  assert.throws(()=>presentation(invalid))
 }
})
test('draw changes the shop sample without moving owned stacks or altering the run',()=>{
 const run=newRun(77),copy=structuredClone(run)
 const h={count:8,hero:0,frozen:0,deck:0},fan={owned:true}
 const original=samples(run,{},h,fan).handCards
 const next=samples(run,{},h,fan,false,true).handCards
 assert.equal(original.length,8)
 assert.deepEqual(original.slice(0,4),next.slice(0,4))
 assert.notDeepEqual(original.slice(4),next.slice(4))
 assert.deepEqual(run,copy)
})
test('the last refreshed card reaches the fan on time for one to twenty offers',()=>{
 const q=presentation()
 for(const count of [1,4,8,20]){
  const last=count-1,at=duration('draw',p,q,count)
  assert.equal(drawn(pose,cam,1.92,q.draw,last,q.draw.beat*last),null)
  assert.equal(drawn(pose,cam,1.92,q.draw,last,at),pose)
  const origin=drawn(pose,cam,1.92,q.draw,0,.001)
  assert.ok(origin.center[0]>0)
  assert.ok(dot(origin.center,cam.basis[1])<0)
 }
 const old=duration('draw',p,q,4)
 q.draw.exit=1
 close(duration('draw',p,q,4)-old,p.burnTime)
 close(duration('battle',p,q,4),p.burnTime)
 q.draw.battle=0
 close(duration('burn',p,q,4),p.burnTime)
 close(duration('draw',p,q,4),old+p.burnTime)
})
test('all three trajectories land at each physical slot, retain rigid frames and can be scrubbed in reverse',()=>{
 for(const q of Object.values(styles.deploy)){
  const total=duration('deploy',p,{deploy:q},4)
  for(let i=0;i<16;i++){
   const end=resting(p,i),at=t=>journey(pose,end,cam,q,t)
   const held=at(q.lift+q.hold/2)
   assert.equal(held.energy,1)
   const land=at(total-q.settle)
   end.center.forEach((x,k)=>close(land.pose.center[k],x))
   close(land.pose.size,end.size)
   close(at(total).impact,1)
   assert.deepEqual(held,at(q.lift+q.hold/2))
   for(const time of [0,q.lift,total*.51,total*.8,total]){
    const frame=at(time).pose
    for(const axis of frame.axis)close(dot(axis,axis),1)
    close(dot(frame.axis[0],frame.axis[1]),0)
    const m=vertexStream(true)
    flightFX({cam,m},p,q,pose,i,time,()=>{})
    const mesh=m.finish()
    assert.ok(mesh.data.subarray(0,mesh.count).every(Number.isFinite))
   }
  }
 }
})
