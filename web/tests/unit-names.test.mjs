import assert from 'node:assert/strict';
import test from 'node:test';
import {createBattle} from '../src/battle/resolve.ts';
import {unitKinds} from '../src/data.ts';
import {newRun,startBattle} from '../src/engine.ts';
import {captureLineup} from '../src/lineup-log.ts';
import {finishedPlaytestRun,recordPlaytestBattle} from '../src/playtest-run.ts';
import {unitAnecdote,unitAnecdotes} from '../src/unit-anecdotes.ts';
import {buy,recruit} from '../src/shop/rules.ts';
import {allocateUnitName,unitNames} from '../src/unit-names.ts';

test('unit names are deterministic, resolve slot collisions and remain unique past the pool size',()=>{
  const run=newRun(1);
  run.shop.offers=[];
  const names=new Set();
  for(let i=0;i<35;i++){
    const unit=recruit(run,'orc');
    assert.equal(unit.personalName,allocateUnitName(unit.id,unit.kind,names));
    assert.ok(!names.has(unit.personalName));
    assert.equal(unit.personalName.includes('·'),i>=30);
    names.add(unit.personalName);
  }
  assert.equal(new Set(run.roster.map(unit=>unit.personalName)).size,35);
  const otherRun=newRun(2);
  otherRun.shop.offers=[];
  assert.equal(recruit(otherRun,'orc').personalName,run.roster[0].personalName);
});

test('changed unit types, combat snapshots and battle clones retain the recruited name',()=>{
  const run=newRun(1);
  const orc=recruit(run,'orc');
  const personalName=orc.personalName;
  orc.kind='armoredOrc';
  orc.tag='clone';
  const enemies=Array.from({length:32},()=>({kind:'orc',attack:0,health:0}));
  const battle=createBattle({id:'names',seed:1,allies:run.roster,enemies,openingSpells:[]});
  const ally=battle.units.find(unit=>unit.id===orc.id);
  const clone=battle.units.find(unit=>unit.cloneOf===orc.id);
  assert.equal(unitNames(orc).name,personalName);
  assert.equal(ally.personalName,personalName);
  assert.equal(clone.personalName,personalName);
  assert.equal(new Set(battle.units.filter(unit=>unit.side===1).map(unit=>unit.personalName)).size,enemies.length);
});

test('every piece has 17 distinct short anecdotes and the ID selects one consistently',()=>{
  for(const kind of unitKinds){
    const stories=unitAnecdotes[kind];
    assert.equal(stories.length,17,kind);
    assert.equal(new Set(stories).size,17,kind);
    assert.ok(stories.every(text=>[2,3].includes(text.match(/[。！？]/g)?.length)),kind);
    assert.equal(unitAnecdote(kind,'0-5'),unitAnecdote(kind,'0-5'));
    assert.ok(stories.includes(unitAnecdote(kind,'0-6')));
    assert.equal(new Set(Array.from({length:200},(_,id)=>unitAnecdote(kind,'0-'+id))).size,17,kind);
  }
});

test('shelf identity survives recruitment but stays out of both cloud payloads',()=>{
  const run=newRun(78);
  const offer=run.shop.offers[0];
  const {personalName,storyId}=offer.identity;
  const kind=offer.kinds[0], anecdote=unitAnecdote(kind,storyId);
  assert.ok(buy(run,0));
  const original=run.roster[0];
  assert.equal(original.personalName,personalName);
  assert.equal(original.storyId,storyId);
  assert.equal(unitAnecdote(original.kind,original.storyId),anecdote);
  assert.equal(unitNames(original).label,offer.title+' · '+personalName);

  assert.ok(startBattle(run));
  const actor=run.battle.units.find(unit=>unit.id===original.id);
  assert.equal(actor.storyId,storyId);
  assert.equal(actor.personalName,personalName);
  run.lineupRunId='a'.repeat(32);
  run.battle.lineupLog={id:'b'.repeat(32),startedAt:1000,ruleset:run.battle.ruleset};
  const lineup=captureLineup(run);
  run.history.push(structuredClone(run.battle));
  run.battle.runtime.tick=5;
  run.phase='end';
  run.results.push('胜利');
  recordPlaytestBattle(run,2000);
  const report=finishedPlaytestRun(run);
  for(const payload of [lineup,report]){
    assert.ok(payload);
    const body=JSON.stringify(payload);
    for(const text of ['personalName','storyId',personalName,storyId,anecdote])assert.ok(!body.includes(text),text);
  }
});
