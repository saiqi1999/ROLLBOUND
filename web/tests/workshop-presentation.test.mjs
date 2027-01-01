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
import {paperLight} from '../atelier/mix/parchment.js'
import {growthClip,rollTrack,rollFrame,statStudy} from '../atelier/mix/card-study.js'
import {unitOffer} from '../src/data.ts'
import {buy} from '../src/shop/rules.ts'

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

test('previous plaque drafts keep lighting settings and gain the new card study',()=>{
 const old=initial(),q=old.presentation
 delete q.sample
 q.hud={mode:2,size:1.16,base:'#482717',trim:'#efb65c',ink:'#fff2c4',relief:.48,light:.86,paper:.46,props:.52,fill:.43,candle:1.25}
 q.deploy.arc=.72
 const restored=decode(JSON.stringify(old)).presentation
 assert.deepEqual(restored.sample,presentation().sample)
 assert.equal(restored.hud.ink,presentation().hud.ink)
 assert.equal(restored.hud.light,.86)
 assert.equal(restored.deploy.arc,.72)
 q.hud.paper=-1
 assert.throws(()=>decode(JSON.stringify(old)))
 for(const [id,key,v] of [['hud','grain',2],['hud','shadow',null],['hud','curl',.01],['sample','stack',.8],['sample','font',300],['sample','gain','#zzzzzz'],['sample','clarity',1.1],['sample','pop',-1],['sample','hold',NaN]]){
  const d=presentation()
  d[id][key]=v
  assert.throws(()=>presentation(d))
 }
})
test('the sheet responds to torch position and key direction, with an unlit option',()=>{
 const q=presentation().hud
 const light={source:[5,2,0],ambient:[.1,.1,.1],key:[.6,.6,.6],candle:[-5,2,0],flame:[.8,.4,.2]}
 assert.deepEqual(paperLight({...q,light:0},light,-1,0),[255,255,255])
 assert.ok(paperLight({...q,candle:0},light,1,0)[0]>paperLight({...q,candle:0},light,-1,0)[0])
 assert.ok(paperLight(q,light,-1,0)[0]>paperLight({...q,candle:0},light,-1,0)[0])
})
test('only overlapping offers stack their stats, leaving board cards alone',()=>{
 const q=presentation().sample
 assert.equal(statStudy(q,.4).stacked({price:0}),true)
 assert.equal(statStudy(q,.4).stacked({}),false)
 assert.equal(statStudy(q,1).stacked({price:3}),false)
 assert.equal(statStudy({...q,stack:1},.2).stacked({price:1}),false)
})
test('growth preview tracks the actual roll, scales health once and leaves the source unchanged',()=>{
 const run=newRun(43),q=presentation().sample
 run.gold=999
 run.shop.offers=['templar','archer','wizard','lancer','swordsman','spellblade','woodlandArbalist'].map(unitOffer)
 run.shop.offers.forEach((_,i)=>buy(run,i,[5,10,1,7,9,4,3][i]))
 const copy=structuredClone(run),clip=growthClip(run,{})
 assert.deepEqual(run,copy)
 const {timing,peak,duration}=rollTrack(p,q,clip)
 assert.equal(rollFrame(p,q,clip,0).slots,null)
 assert.equal(rollFrame(p,q,clip,timing.swallowed).slots,clip.drawn)
 const frame=rollFrame(p,q,clip,duration*peak)
 assert.equal(frame.fx.type,'link')
 const {i,attack,health}=frame.changes[0]
 assert.equal(health,3)
 assert.equal(Number(frame.slots[i].hp)-Number(clip.drawn[i].hp),health)
 assert.equal(Number(frame.slots[i].attack)-Number(clip.drawn[i].attack),attack)
 assert.equal(rollFrame(p,q,clip,duration).slots,clip.settled)
 assert.ok(rollTrack(p,{...q,hold:1.8},clip).duration>duration)
})
