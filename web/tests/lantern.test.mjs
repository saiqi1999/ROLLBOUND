import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,startBattle} from '../src/engine.ts';
import {recruit,resolveSpin} from '../src/shop/rules.ts';
import {createEffects} from '../src/battle/effects.ts';
import {captureLineup,isLineup,BATTLE_RULESET} from '../src/lineup-log.ts';
import {createBattle} from '../src/battle/resolve.ts';

const put=(run,kind,slot)=>Object.assign(recruit(run,kind),{tag:'lock',lockedSlot:slot});
function fixture(){
  const run=newRun(1);
  const warden=put(run,'soulWarden',5);
  const bones=[0,1,2,4].map(slot=>put(run,'bone',slot));
  for(const unit of bones)unit.gainedAttack=7;
  assert.ok(resolveSpin(run));
  assert.equal(warden.lamp.length,3);
  assert.equal(run.roster.length,2);
  assert.ok(run.roster.includes(warden));
  for(const soul of warden.lamp){
    assert.ok(!('id' in soul)&&!('lockedSlot' in soul)&&!soul.tag);
    assert.ok(bones.some(b=>b.personalName===soul.personalName&&!run.roster.includes(b)));
  }
  return JSON.parse(JSON.stringify(run));
}
test('jelly repeatedly releases saved souls with original names and fresh IDs',()=>{
  const run=fixture(),warden=run.roster[0];
  put(run,'starJelly',6);
  for(let n=1;n<=2;n++){
    assert.ok(resolveSpin(run));
    assert.equal(warden.lamp.length,3);
    assert.equal(new Set(run.roster.map(u=>u.id)).size,3+3*n);
    for(const soul of warden.lamp){
      const copies=run.roster.filter(u=>u.personalName===soul.personalName);
      assert.equal(copies.length,n);
      assert.equal(copies[0].gainedAttack,7);
    }
  }
});
test('lamp survives cloud validation and enemy replay, real death returns temporary units',()=>{
  const run=fixture();
  assert.ok(startBattle(run));
  run.lineupRunId='a'.repeat(32);
  const battle=run.battle;
  battle.lineupLog={id:'b'.repeat(32),startedAt:1795478400000,ruleset:BATTLE_RULESET};
  const lineup=JSON.parse(JSON.stringify(captureLineup(run).lineup));
  assert.ok(isLineup(lineup));
  const souls=lineup.starters.find(u=>u.kind==='soulWarden').lamp;
  assert.equal(souls.length,3);
  assert.ok(!('personalName' in souls[0]));
  const mirror=createBattle({id:'x',seed:7,allies:run.roster,enemies:lineup,openingSpells:[]});
  assert.deepEqual(mirror.units.find(u=>u.side===1&&u.kind==='soulWarden').lamp,souls);
  souls[0].id='0-1';
  assert.equal(isLineup(lineup),false);
  const foe=battle.units.find(u=>u.side===1),warden=battle.units.find(u=>u.kind==='soulWarden');
  foe.bonus=999;
  createEffects(battle,()=>{}).attack(foe,[warden]);
  const returned=battle.units.filter(u=>u.side===0&&u.temporary);
  assert.deepEqual(returned.map(u=>u.personalName),warden.lamp.map(s=>s.personalName));
  assert.equal(new Set(battle.units.map(u=>u.id)).size,battle.units.length);
});
test('a nested lamp returns as a new independent warden without swallowing its summoner',()=>{
  const run=newRun(7);
  const outer=put(run,'soulWarden',5),inner=put(run,'soulWarden',6);
  inner.lamp=[{kind:'bone',startingArmor:1,gainedHealth:2,gainedAttack:3,personalName:'星火'}];
  put(run,'starJelly',9);
  assert.ok(resolveSpin(run));
  const copy=run.roster.find(u=>u.kind==='soulWarden'&&u!==outer);
  assert.ok(run.roster.includes(outer));
  assert.notEqual(copy.id,inner.id);
  assert.equal(copy.personalName,inner.personalName);
  assert.deepEqual(copy.lamp,inner.lamp);
  copy.lamp[0].gainedAttack++;
  assert.equal(outer.lamp[0].lamp[0].gainedAttack,3);
});
