import published from '../src/tabletop/mix.json' with {type:'json'}
import {battleView} from '../src/tabletop/staging.js'
import {newRun,startBattle} from '../src/engine.ts'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {COMBAT} from '../src/battle/model.ts'
import {initial,decode} from '../atelier/mix/settings.js'
import {arrange,defaults,stageSettings,presets,crowd,cameraMix,lightingFrame} from '../atelier/mix/staging.js'
import {match} from '../atelier/mix/match.js'

test('workshop camera, formation, lights and lens parameters migrate and round-trip without shared state',()=>{
 const plan=initial(),original=initial()
 delete plan.staging
 assert.equal(decode(JSON.stringify(plan)).staging.layers.unitGrade,.44)
 plan.figures.sharp=.63
 assert.equal(decode(JSON.stringify(plan)).staging.layers.unitBlur,.37)
 for(const [id,options] of Object.entries(presets)){
  for(const option of Object.values(options)){
   const updated=initial()
   Object.assign(updated.staging[id],option)
   assert.deepEqual(decode(JSON.stringify(updated)),updated)
  }
 }
 assert.deepEqual(initial(),original)
 for(const [id,k,bad] of [['camera','mode',3],['camera','full',4],['formation','lanes',3.8],
  ['impact','limit',5],['impact','color','#f0'],['layers','deskGlow',NaN]]){
  const s=stageSettings()
  s[id][k]=bad
  assert.throws(()=>stageSettings(s))
 }
})
test('both armies remain mirrored and spaced within the arena, from solo to full rosters',()=>{
 const {first}=match(16,32)
 for(let n=1;n<=16;n++){
  const teams=[0,1].map(side=>first.units.filter(u=>u.side===side).slice(0,n))
  const state={...first,units:teams.flat()}
  const pos=u=>state.runtime.actors[u.id].position
  for(const mode of [1,2,3])for(const lanes of [3,4,5])for(const width of [210,320]){
   arrange(state,{...defaults('formation'),mode,lanes,width,front:360,depth:570,offset:.9,bend:70})
   const points=teams[0].map(pos)
   for(const [i,{x,y}] of points.entries()){
    assert.ok(x>=COMBAT.fieldMargin-1e-6&&x<=360&&y>=COMBAT.fieldMargin&&y<=COMBAT.height-COMBAT.fieldMargin)
    assert.deepEqual(pos(teams[1][i]),{x:COMBAT.width-x,y})
    for(const p of points.slice(i+1))assert.ok(Math.hypot(p.x-x,p.y-y)>COMBAT.fieldMargin)
   }
  }
 }
})
test('live opening matches the published workshop formation and draft edits stay isolated',()=>{
 const old=match(16,32,{mode:0}),custom=match(16,32,defaults('formation'))
 assert.deepEqual(custom.first,match(16,32).first)
 assert.notDeepEqual(old.first.runtime.actors,custom.first.runtime.actors)
 assert.deepEqual(old.first.units,custom.first.units)
 assert.deepEqual(old.first,match(16,32,{mode:0}).first)
 assert.equal(custom.changes[0].n,32)
 assert.ok(custom.changes.some(c=>c.n<32))
 for(const c of custom.changes.slice(1)){
  assert.ok(custom.frames.some(f=>f.at===c.at))
 }
})
test('population curves ease across deployment, losses and summons even when scrubbing backwards',()=>{
 const {figures,staging:{camera:c}}=initial(),p={...figures,fov:40}
 const changes=[{at:0,n:32},{at:1,n:16},{at:2,n:22}]
 const lens=(n,t)=>cameraMix(p,c,n,t,1)
 assert.equal(crowd(c,changes,10),32)
 assert.deepEqual(lens(32,1),p)
 assert.deepEqual(lens(6,8),p)
 assert.equal(lens(32,8).angle,c.angle)
 assert.equal(lens(32,8).dolly,c.dolly)
 assert.ok(Math.abs(lens(32,1.001).angle-p.angle)<.001)
 assert.ok(lens(19,8).angle>p.angle&&lens(19,8).angle<c.angle)
 c.mode=0
 assert.deepEqual(lens(32,8),p)
 c.mode=2;c.lag=2
 const samples=[1,2,3,4,2,1].map(t=>crowd(c,changes,t))
 assert.deepEqual(samples,[32,24,19,22,24,32])
 assert.ok(32-crowd(c,changes,1.001)<.001)
})
test('attack light and flash have independent strengths and lifetimes and never leak into another frame',()=>{
 const cfg=stageSettings(),fx=lightingFrame(cfg)
 const point=[.7,.055,1]
 for(const t of [-.1,0,.04,.07])fx.hit(point,0,t)
 assert.equal(fx.lights.length,2)
 assert.ok(fx.lights[0][3]>fx.lights[1][3])
 assert.equal(fx.flash(0),cfg.impact.white)
 assert.equal(fx.flash(.12),0)
 assert.deepEqual(lightingFrame(cfg).lights,[])
 assert.equal(lightingFrame(cfg,0).layers.unitGlow,1)
 assert.equal(fx.layers.unitGlow,cfg.layers.unitGlow)
 cfg.impact.power=0
 const muted=lightingFrame(cfg)
 muted.hit(point,1,0)
 assert.deepEqual(muted.lights,[])
 assert.ok(muted.flash(0)>0)
})
test('published desk battle locks the lens to opening count and separates the light and flash cutoffs',()=>{
 const {figures,staging}=published
 assert.deepEqual(initial(),decode(JSON.stringify(published)))
 assert.equal(initial().staging.overhead.mode,1)
 for(const [id,group] of Object.entries(staging))for(const [key,v] of Object.entries(group))assert.equal(initial().staging[id][key],v)
 const base={...figures,fov:40}
 assert.deepEqual(battleView(base,staging,32,0,4),base)
 const shot=n=>battleView(base,staging,n,7,4)
 assert.equal(shot(6).angle,13)
 const full=shot(32),fx=full.battleFX
 assert.deepEqual([full.angle,full.dolly,full.aim,full.fov],[23,11.7,.94,39])
 assert.equal(fx.overhead.power,.85)
 assert.deepEqual([fx.overhead.color,fx.overhead.turn,fx.overhead.unit,fx.overhead.desk],['#ffdfa8',-28,1.25,.65])
 assert.equal(fx.flash(.064),.71)
 assert.equal(fx.flash(.065),0)
 fx.hit([0,0,0],0,.065)
 fx.hit([0,0,0],0,.070)
 assert.equal(fx.lights.length,1)
 assert.deepEqual([fx.layers.unitBlur,fx.layers.unitGlow,fx.layers.deskBlur,fx.layers.backGlow],[0,.09,.6,1.28])
 assert.deepEqual(shot(32).battleFX.lights,[])
})
test('actual shop to combat transition uses the approved five ranks, including cloned starters',()=>{
 const run=newRun(121)
 run.roster=Array.from({length:16},(_,i)=>({id:'0-'+i,kind:'guard',gainedAttack:0,gainedHealth:0,startingArmor:0}))
 assert.ok(startBattle(run))
 const points=b=>b.units.filter(u=>!u.side&&u.field).map(u=>b.runtime.actors[u.id].position)
 const pos=points(run.battle)
 assert.deepEqual(pos.slice(0,5).map(p=>p.y),[35,177.5,320,462.5,605])
 // The 70 bend is limited to 51 to keep the rearmost unit on the field.
 assert.deepEqual([pos[0].x,pos[2].x,pos.at(-1).x],[351,402-320/6,COMBAT.fieldMargin])
 const cloneRun=newRun(122)
 cloneRun.roster=run.roster.map(u=>({...u,tag:'clone'}))
 assert.ok(startBattle(cloneRun))
 const group=points(cloneRun.battle)
 assert.equal(group.length,32)
 for(const [i,p] of group.entries())for(const q of group.slice(i+1)){
  assert.ok(Math.hypot(p.x-q.x,p.y-q.y)>=COMBAT.separation)
 }
})
