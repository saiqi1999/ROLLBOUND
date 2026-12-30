import test from 'node:test';
import assert from 'node:assert/strict';
import {advance,newRun,startBattle,commitBattleWindow} from '../src/engine.ts';
import {resolveSpin,recruit} from '../src/shop/rules.ts';
import {createEffects} from '../src/battle/effects.ts';
import {NECROMANCER_GOLD,BONE_ATTACK_GAIN} from '../src/data.ts';

test('each surviving digger rolls separately for the same undead death as an archer, paid once even on defeat',()=>{
  const run=newRun(1);
  for(const kind of ['graveDigger','graveDigger','graveDigger','bone','page','guard'])recruit(run,kind);
  startBattle(run);
  const next=structuredClone(run.battle),gold=run.gold;
  const foe=next.units.find(u=>u.side===1);
  foe.bonus=999;
  const effects=createEffects(next,()=>{});
  const [,backup,miss,archer,victim,human]=next.units;
  next.runtime.effectRandom.rng=0; // first three draws are .236, .279 and .820
  effects.attack(foe,[human]);
  assert.equal(next.runtime.effectRandom.rng,0);
  effects.attack(foe,[victim]);
  assert.equal(next.graveGold,2);
  assert.equal(archer.battleAttackBonus,BONE_ATTACK_GAIN);
  assert.ok(backup.field&&miss.field);
  const window={startTick:0,startedAfterOpening:false,next,events:[],ticks:[],outcome:'落败'};
  assert.ok(commitBattleWindow(run,window));
  assert.equal(commitBattleWindow(run,window),false);
  assert.equal(gold,0);
  assert.equal(run.gold,gold+2);
  advance(run);
  assert.equal(run.gold,8+2);
});

test('no gold from own death, inactive diggers or enemy deaths',()=>{
  const run=newRun(9);
  recruit(run,'graveDigger');
  recruit(run,'graveDigger');
  recruit(run,'page');
  startBattle(run);
  const battle=run.battle,[self,reserve,page]=battle.units;
  const foe=battle.units.find(u=>u.side===1);
  foe.kind='page';
  foe.bonus=999;
  reserve.field=false;
  const effects=createEffects(battle,()=>{});
  battle.runtime.effectRandom.rng=0;
  const enemy=battle.units.find(u=>u.side===1&&u!==foe);
  enemy.kind='page';
  self.bonus=999;
  effects.attack(self,[enemy]);
  assert.equal(battle.runtime.effectRandom.rng,0);
  effects.attack(foe,[self,page]);
  assert.equal(battle.runtime.effectRandom.rng,0);
  assert.equal(battle.graveGold??0,0);
});

test('shop sacrifices share the bone trigger, with both successful and failed gold rolls',()=>{
  for(const [seed,bonus] of [[4000,1],[1,0]]){
    const run=newRun(seed);
    for(const [kind,slot] of [['king',0],['page',1],['bone',14],['graveDigger',15]]){
      Object.assign(recruit(run,kind),{tag:'lock',lockedSlot:slot});
    }
    const gold=run.gold;
    resolveSpin(run);
    assert.equal(run.gold,gold+NECROMANCER_GOLD+bonus);
    assert.equal(run.roster.find(u=>u.kind==='bone').gainedAttack,BONE_ATTACK_GAIN);
  }
});
