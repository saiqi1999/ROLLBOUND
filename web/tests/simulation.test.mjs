import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,canStartBattle} from '../src/engine.ts';
import {spellOffer,unitOffer} from '../src/data.ts';
import {simulateDifficulty,spendShopGold} from '../scripts/simulate-difficulty.mjs';

test('the simulation retains enough budget for the planned shop spins',()=>{
  const run=newRun(1);
  run.stage=2;
  run.gold=5; // Two spins reserve one coin.
  run.shop.offers=[unitOffer('king'),unitOffer('soldier'),unitOffer('medic'),spellOffer('fireball')];
  spendShopGold(run);
  assert.equal(run.gold,0);
  assert.equal(run.shop.refreshes,0);
  assert.deepEqual(run.roster.map(unit=>unit.kind),['soldier']);
  assert.equal(run.shop.openingSpells.length,1);
  assert.equal(run.shop.paidSpins,2);
  assert.ok(canStartBattle(run));
});

test('the simulated shop does not spend its last coin when a refresh cannot lead to a purchase',()=>{
  const run=newRun(3);
  run.stage=1;
  run.gold=1;
  run.shop.offers=[unitOffer('king'),unitOffer('soldier'),unitOffer('medic'),spellOffer('fireball')];
  spendShopGold(run,{spins:0});
  assert.equal(run.gold,1);
  assert.equal(run.shop.refreshes,0);
});

test('the nine-stage simulation is seeded and sends unfinished runs to the next shop',()=>{
  const result=simulateDifficulty(12,100000);
  assert.deepEqual(result,simulateDifficulty(12,100000));
  assert.equal(result.stages[0].reached,12);
  assert.equal(result.stages.length,9);
  result.stages.forEach((stage,index)=>{
    assert.equal(stage.reached,stage.wins+stage.losses+stage.draws);
    assert.ok(stage.full<=stage.reached);
    assert.ok(stage.reserves<=stage.full);
    if(index>0){
      const previous=result.stages[index-1];
      assert.equal(stage.reached,previous.wins+previous.survived-previous.clears);
    }
  });
  assert.equal(result.clears,result.stages.reduce((total,stage)=>total+stage.clears,0));
  assert.equal(result.stages.at(-1).survived,0);
});
