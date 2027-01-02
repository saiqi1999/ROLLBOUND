import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,decode} from '../atelier/mix/settings.js'
import {presentation,duration,styles,giltSettings} from '../atelier/mix/presentation.js'
import {drawn,journey,flightFX} from '../atelier/mix/flight.js'
import {resting} from '../atelier/table/board.js'
import {fanPose} from '../atelier/table/fan.js'
import {camera,dot} from '../atelier/table/plan.js'
import {vertexStream} from '../atelier/table/geometry.js'
import {samples} from '../atelier/mix/fan.js'
import {newRun} from '../src/engine.ts'
import preset from '../src/tabletop/plan.json' with {type:'json'}
import {paperLight} from '../atelier/mix/parchment.js'
import {growthClip,rollTrack,rollFrame,statStudy,digitLayout,statScale,statChanges} from '../atelier/mix/card-study.js'
import {inkPhase} from '../atelier/mix/ink-burst.js'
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
test('the saved interface choice survives export independently of paper and card settings',()=>{
 const draft=initial()
 Object.assign(draft.presentation.hud,{mode:2,light:.29})
 draft.presentation.sample.mode=1
 delete draft.presentation.hud.source
 const read=()=>decode(JSON.stringify(draft))
 assert.deepEqual(read().presentation.hud,{...draft.presentation.hud,source:'parchment'})
 for(const source of ['live','parchment']){
  draft.presentation.hud.source=source
  assert.deepEqual(read(),draft)
 }
 for(const source of [null,0,'online','',{},true]){
  draft.presentation.hud.source=source
  assert.throws(read,/界面受光版本/)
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
 for(const [id,key,v] of [['hud','grain',2],['hud','shadow',null],['hud','curl',.01],['sample','stack',.8],['sample','attackSize',300],['sample','healthX',-60],['sample','attackY',1.2],['sample','ink','#zzzzzz'],['sample','detail',0],['sample','shrink',0],['sample','clarity',1.1],['sample','mode',-1],['sample','hold',NaN]]){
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
 assert.ok(rollTrack(p,{...q,hold:.8,shrink:.7},clip).duration>duration)
})

test('old plaques retain geometry but never reuse fill colours for paper lettering',()=>{
 const draft=initial()
 draft.presentation.sample={
  mode:1,stack:2,font:48,band:51,clarity:.83,stroke:3,attack:'#644120',health:'#822832',digits:'#fff5ce',
  outline:'#211112',pop:1,scale:1.24,hold:.6,glow:.65,rise:.12,gain:'#fff29c'}
 const migrated=decode(JSON.stringify(draft)).presentation.sample
 assert.deepEqual(migrated,{...presentation().sample,attackSize:48,healthSize:48,band:51,stack:2,clarity:.83})
 draft.presentation.sample.font=75
 assert.throws(()=>decode(JSON.stringify(draft)))
})

test('independent glyph sizes and positions round trip across all three effects',()=>{
 const draft=initial(),q=draft.presentation.sample
 const attack=()=>digitLayout(q,false,16,207,99,57)
 const hp=()=>digitLayout(q,true,125,207,99,57)
 const a=attack(),h=hp()
 Object.assign(q,{attackX:q.attackX+7,attackY:-15,attackSize:60})
 assert.deepEqual(attack(),{...a,center:a.center+7,baseline:192,font:60})
 assert.deepEqual(hp(),h)
 const moved=attack()
 Object.assign(q,{healthX:-3,healthY:9,healthSize:42,noise:1.23,drops:.92,ink:'#1a0c09'})
 assert.deepEqual(attack(),moved)
 assert.deepEqual(hp(),{...h,center:h.center-3,baseline:216,font:42})
 for(const choice of Object.values(styles.sample)){
  Object.assign(q,choice)
  assert.deepEqual(decode(JSON.stringify(draft)),draft)
 }
})
test('pulse and ink target only changed stats, and scrubbing back restores the previous values',()=>{
 const q=presentation().sample
 const t=q.delay+q.grow+q.hold/2,end=q.delay+q.grow+q.hold+q.shrink+.01
 close(statScale(q,0),1)
 close(statScale(q,t),q.scale)
 close(statScale(q,end),1)
 assert.ok(statScale({...q,bounce:.12},end-.01-q.shrink*.32)<1)
 const card={print:(_,params)=>params},images=new Map([['s3',card],['s9',card],['s11',card]])
 const slots={3:{attack:'4',hp:'18'},9:{attack:'9',hp:'1.2K'}}
 const changes=[{i:3,attack:2,health:0,oldAttack:'2',oldHealth:'18'},{i:9,attack:0,health:12,oldAttack:'9',oldHealth:'999'}]
 function at(age){
  const s=statStudy(q)
  s.animate(images,{slots,changes,age},p,false)
  return s
 }
 assert.deepEqual(at(t).prints.get(3),{attack:'4',hp:'18',attackScale:q.scale,healthScale:1})
 assert.deepEqual(at(t).prints.get(9),{attack:'9',hp:'1.2K',attackScale:1,healthScale:q.scale})
 assert.equal(at(t).prints.has(11),false)
 assert.equal(at(end).prints.size,0)
 q.mode=1
 assert.deepEqual(inkPhase(q,t),{active:true,gather:1,burst:0})
 const splash=at(t)
 assert.equal(splash.prints.get(3).attackScale,0)
 assert.equal(splash.prints.get(3).healthScale,1)
 assert.ok(splash.ink.centres[12]>0&&splash.ink.centres[14]===-1)
 assert.ok(splash.ink.centres[36]===-1&&splash.ink.centres[38]>0)
 assert.equal(at(end).ink,undefined)
 assert.equal(at(end).prints.size,0)
 assert.equal(at(0).prints.get(9).hp,'999')
 q.mode=2
 assert.equal(at(0).prints.get(3).attack,'2')
 assert.equal(at(q.delay).prints.size,0)
})

test('single card cue follows the actual first gain and tracks timing edits',()=>{
 const clip={rank:new Map(),steps:[{changes:[{i:4}]},{changes:[{i:1}]}]}
 for(const mode of [0,1,2]){
  const q={...presentation().sample,mode,delay:.6,hold:.51,shrink:.79}
  const {duration,peak}=rollTrack(p,q,clip,true)
  const render=t=>rollFrame(p,q,clip,duration*t,true)
  assert.ok(peak>0&&peak<1)
  assert.equal(render(peak).changes[0].i,4)
  assert.equal(render(1).changes[0].i,4)
  if(mode===0)close(statScale(q,render(peak).age),q.scale)
  if(mode===1)close(inkPhase(q,render(peak).age).burst,.2)
  assert.ok(render(peak).age>=q.delay)
 }
})

test('published presentation applies the submitted gilt interface and deployment',()=>{
 const {hud,sample,draw,deploy}=initial().presentation
 assert.equal(hud.source,'gilt')
 assert.deepEqual([hud.gilt.blur,hud.gilt.dim,hud.gilt.accent,hud.gilt.title,hud.gilt.offset,hud.gilt.frame],[1.5,.18,'#28339e',.82,-6,0])
 assert.deepEqual([hud.gilt.width,hud.gilt.height,hud.gilt.track,hud.gilt.finalWidth,hud.gilt.photo],[79,79,7,85,.54])
 assert.deepEqual([sample.stack,sample.attackSize,sample.attackX,sample.healthSize,sample.band],[1,59,-2,58,46])
 assert.equal(statStudy(sample,.1).stacked({price:1}),false)
 close(statScale(sample,.18),1.99)
 assert.deepEqual([draw.exit,draw.battle,draw.x,draw.y,draw.turn,draw.beat],[0,1,55,68,-3,.072])
 close(duration('draw',p,{draw},4),.456)
 assert.deepEqual([deploy.mode,deploy.lift,deploy.hold,deploy.height,deploy.size,deploy.color,deploy.power,deploy.flight,deploy.arc,deploy.trail,deploy.shock,deploy.settle],
  [0,.04,0,.27,.8,'#ffd477',.35,.23,0,.82,.4,.5])
 close(duration('deploy',p,{deploy}),.77)
})

test('activation values follow unit identity before a disappearing piece leaves the wheel',()=>{
 const previous={a:{attack:3,health:5},b:{attack:9,health:10},c:{attack:2,health:1}}
 const before=[{id:'a'},{id:'b'},null,{id:'c'}]
 const after={board:[null,{id:'a'},{id:'c'},{id:'new'}],stats:{
  a:{attack:4,health:5},c:{attack:2,health:5},new:{attack:5,health:4}}}
 const changes=statChanges(previous,after,before)
 assert.deepEqual(changes,[
  {i:0,attack:1,health:0,oldAttack:'3',oldHealth:'15'},
  {i:3,attack:0,health:12,oldAttack:'2',oldHealth:'3'}])
 assert.deepEqual(statChanges(previous,after).map(e=>e.i),[1,2])
})

test('gilt controls round-trip even while the chosen window style is live or parchment',()=>{
 const draft=initial(),hud=draft.presentation.hud
 delete hud.gilt // Export created before the gilded controls were added.
 hud.source='gilt'
 const read=()=>decode(JSON.stringify(draft))
 assert.deepEqual(read().presentation.hud.gilt,giltSettings())
 hud.gilt={...giltSettings(),blur:6.25,offset:-5,win:'#abcdef',row:1.2,columns:3}
 for(const source of ['live','parchment','gilt']){
  hud.source=source
  assert.deepEqual(read(),draft)
 }
})
test('malformed gilt settings are rejected even for a hidden draft',()=>{
 const draft=initial()
 draft.presentation.hud.source='live'
 for(const bad of [null,{}, {...giltSettings(),blur:13},{...giltSettings(),panel:'transparent'},
                    {...giltSettings(),height:-1},{...giltSettings(),columns:3.5}]){
  draft.presentation.hud.gilt=bad
  assert.throws(()=>decode(JSON.stringify(draft)),/请检查/)
 }
})
