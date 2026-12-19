import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,startBattle,advance,currentAttack,commitBattleWindow} from '../src/engine.ts';
import {buy,recruit,resolveSpin} from '../src/shop/rules.ts';
import {unitStats} from '../src/shop/model.ts';
import {BONE_ATTACK_GAIN,unitOffer,units} from '../src/data.ts';
import {createBattle} from '../src/battle/resolve.ts';
import {createEffects} from '../src/battle/effects.ts';
import {isRanged} from '../src/battle/model.ts';
import {BATTLE_RULESET,captureLineup,isLineup} from '../src/lineup-log.ts';
import {isCompletedPlaytestRun} from '../src/server/playtest-archive.ts';
import {collectShadowRounds} from '../src/server/approved-playtests.ts';

test('two spirits contribute to one aura, including existing units and later recruits',()=>{
  const run=newRun(15);
  run.gold=50;
  run.shop.offers=['dirgeBanshee','dirgeBanshee','bone','guard'].map(unitOffer);
  for(let i=0;i<4;i++)assert.ok(buy(run,i));
  assert.equal(run.undeadAura,3);
  const {settledStats}=resolveSpin(run);
  for(const u of run.roster){
    const bonus=u.kind==='guard'?0:3;
    assert.equal(settledStats[u.id].attack,units[u.kind].atk+bonus);
    assert.equal(u.gainedAttack,0);
  }
  run.roster=run.roster.slice(2);
  const late=recruit(run,'bone');
  assert.equal(unitStats(late).attack,units.bone.atk+3);
  startBattle(run);
  const next=structuredClone(run.battle);
  commitBattleWindow(run,{startTick:0,startedAfterOpening:false,next,events:[],ticks:[],outcome:'胜利'});
  advance(run);
  assert.equal(run.undeadAura,3);
  assert.equal(unitStats(late).attack,units.bone.atk+3);
  assert.equal(isRanged('soulWarden'),false);
});

test('cloud lineup stores the shared aura once and does not count opening clones twice',()=>{
  const run=newRun(9);
  run.undeadAura=5;
  recruit(run,'dirgeBanshee');
  recruit(run,'dirgeBanshee');
  recruit(run,'bone',4).tag='clone';
  recruit(run,'armoredSkeleton');
  startBattle(run);
  assert.deepEqual(run.battle.undeadAura,[7,0]);
  run.lineupRunId='a'.repeat(32);
  run.battle.lineupLog={id:'b'.repeat(32),startedAt:100,ruleset:BATTLE_RULESET};
  const record={...captureLineup(run),result:'loss',ticks:50};
  const archive=JSON.parse(JSON.stringify({schemaVersion:1,runId:run.lineupRunId,seed:run.seed,finishedAt:200,battles:[record]}));
  assert.ok(isCompletedPlaytestRun(archive));
  const {lineup}=collectShadowRounds([archive]).rounds.get(1)[0];
  assert.equal(lineup.undeadAura,7);
  assert.equal(isLineup({...lineup,undeadAura:-1}),false);
  assert.equal(isLineup({...lineup,undeadAura:999}),false);
  const battle=createBattle({id:'mirror',seed:1,allies:[recruit(newRun(7),'guard')],enemies:lineup,openingSpells:[]});
  assert.deepEqual(battle.undeadAura,[0,7]);
  const enemies=battle.units.filter(u=>u.side===1);
  assert.deepEqual(enemies.filter(u=>u.kind==='bone').map(currentAttack),[units.bone.atk+11,units.bone.atk+11]);
  const guard=battle.units[0];
  guard.bonus=999;
  createEffects(battle,()=>{}).attack(guard,[enemies.find(u=>u.kind==='armoredSkeleton')]);
  assert.deepEqual(battle.undeadAura,[0,13]);
  assert.equal(battle.units.at(-1).undeadAura,13);
  assert.equal(currentAttack(enemies.find(u=>u.kind==='bone')),units.bone.atk+17+BONE_ATTACK_GAIN);
});
