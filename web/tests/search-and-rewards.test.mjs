import assert from 'node:assert/strict';
import test from 'node:test';
import {hasRace,spellOffer,tagOffer,unitGrade} from '../src/data.ts';
import {newRun,commitBattleWindow,startBattle,canStartBattle} from '../src/engine.ts';
import {applyMagicTag,buyAndApplyMagicTag} from '../src/shop/tags.ts';
import {canSpin,chooseSearch,recruit,resolveSpin} from '../src/shop/rules.ts';
import {unitSlot,spellSlot,shopReservations} from '../src/shop/wheel.ts';
import {normalizeAppliedTag} from '../src/magic-tags.ts';

test('only even rounds grant their specific rewards once, regardless of outcome',()=>{
  for(const outcome of ['胜利','落败','平局'])for(let stage=0;stage<9;stage++){
    const run=newRun(1);
    run.stage=stage;
    recruit(run,'guard');
    assert.ok(startBattle(run));
    const next=structuredClone(run.battle);
    next.tagRewards=['shield'];
    const window={startTick:0,startedAfterOpening:false,next,events:[],ticks:[],outcome};
    assert.ok(commitBattleWindow(run,window));
    assert.equal(commitBattleWindow(run,window),false);
    const bonus={1:{remove:1},3:{midasBomb:1},5:{midas:1},7:{midas:2}}[stage];
    assert.deepEqual(run.tagInventory,{shield:1,...bonus});
    assert.equal(next.tagRewards.length,1+Object.values(bonus??{}).reduce((a,b)=>a+b,0));
  }
});

function put(run,index,kind){
  const unit=recruit(run,kind);
  run.shop.board[index]=unitSlot(unit);
  return unit;
}

test('the bomb removes a frozen snapshot of the eight neighbors and center, preserving spells and reserves',()=>{
  const run=newRun(11);
  for(let i=0;i<16;i++)if(i!==6)put(run,i,i===0?'slime':i===10?'hellSlime':'guard');
  const spell={id:'spell-test',kind:'fireball'};
  run.spells.push(spell);
  run.shop.board[6]=spellSlot(spell);
  const reserve=recruit(run,'guard');
  run.tagInventory.midasBomb=1;
  const gold=run.gold;
  const result=applyMagicTag(run,run.shop.board[5].id,'midasBomb');
  assert.equal(result.removedCount,8);
  assert.equal(run.gold,gold+8);
  assert.equal(run.roster.length,8);
  assert.deepEqual(run.shop.board[6],spellSlot(spell));
  assert.ok(reserve.gainedAttack>0);
  assert.equal(run.spells.filter(s=>s.kind==='demonPact').length,3);
  assert.equal(normalizeAppliedTag('midasBomb'),undefined);
});

test('corner bombs include diagonals without wrapping across rows',()=>{
  const run=newRun(11);
  const target=put(run,3,'templar');
  for(const slot of [2,4,6,7])put(run,slot,'guard');
  run.tagInventory.midasBomb=1;
  assert.equal(applyMagicTag(run,target.id,'midasBomb').goldGained,7);
  assert.equal(run.roster[0].id,run.shop.board[4].id);
});

test('mutation advances one grade in place, clears the old lock and rerolls maximum grade into a different kind',()=>{
  const run=newRun(91);
  const target=put(run,7,'guard');
  Object.assign(target,{gainedAttack:6,tag:'lock',lockedSlot:7});
  assert.equal(normalizeAppliedTag('mutate'),undefined);
  for(let grade=1;grade<=4;grade++){
    const gold=run.gold;
    const before=target.kind;
    const card=tagOffer('mutate');
    run.shop.offers=[card];
    const result=buyAndApplyMagicTag(run,0,target.id);
    assert.equal(result.ok,true);
    assert.notEqual(target.kind,before);
    assert.equal(card.sold,true);
    assert.equal(run.gold,gold-1);
    assert.equal(target.gainedAttack,6);
    assert.equal(unitGrade(target.kind),Math.min(4,grade+1));
    assert.deepEqual(run.shop.board[7],unitSlot(target));
    assert.equal(shopReservations(run).size,0);
    assert.equal(run.roster.length,1);
  }
});

test('search freezes three distinct majority-race choices per cast, queues selections and recruits only once',()=>{
  let run=newRun(31);
  assert.equal(spellOffer('search').price,2);
  for(const kind of ['orc','guard','werewolf','felSquire'])recruit(run,kind);
  run.spells=[{id:'one',kind:'search'},{id:'two',kind:'search'}];
  assert.ok(resolveSpin(run));
  assert.equal(run.spellCasts,2);
  assert.equal(run.shop.searches.length,2);
  assert.equal(run.spells.length,0);
  assert.equal(canStartBattle(run),false);
  assert.equal(canSpin(run),false);
  assert.equal(chooseSearch(run,3),undefined);
  run=JSON.parse(JSON.stringify(run));
  for(const index of [1,2]){
    const {race,choices}=run.shop.searches[0];
    assert.equal(race,'orc');
    assert.equal(new Set(choices).size,3);
    assert.ok(choices.every(kind=>hasRace(kind,race)));
    const gold=run.gold;
    assert.equal(chooseSearch(run,index).kind,choices[index]);
    assert.ok(run.gold>gold);
  }
  assert.equal(run.roster.length,6);
  assert.equal(chooseSearch(run,0),undefined);
  assert.ok(canStartBattle(run));
});

test('search handles a tie or an empty team without losing the choice',()=>{
  for(const kinds of [[],['guard','page'],['slime']]){
    const run=newRun(42);
    for(const kind of kinds)recruit(run,kind);
    run.spells=[{id:'a',kind:'search'}];
    resolveSpin(run);
    const {race,choices}=run.shop.searches[0];
    if(kinds.length===2)assert.ok(['human','undead'].includes(race));
    assert.equal(choices.length,3);
    assert.ok(chooseSearch(run,0));
  }
});
