import {test} from 'node:test'
import assert from 'node:assert/strict'
import {COMBAT} from '../src/battle/model.ts'
import {initial,decode} from '../atelier/mix/settings.js'
import {arrange,defaults,stageSettings,presets,crowd,cameraMix,lightingFrame} from '../atelier/mix/staging.js'
import {match} from '../atelier/mix/match.js'

test('workshop camera, formation, lights and lens parameters migrate and round-trip without shared state',()=>{
 const plan=initial(),original=initial()
 delete plan.staging
 assert.deepEqual(decode(JSON.stringify(plan)),original)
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
test('only the preview starts in the selected formation, leaving the original replay reproducible',()=>{
 const old=match(16,32),custom=match(16,32,defaults('formation'))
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
 for(const t of [-.1,0,.12,.65])fx.hit(point,0,t)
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
