import assert from 'node:assert/strict';
import test from 'node:test';
import {createBattle} from '../src/battle/resolve.ts';
import {newRun,RUN_SAVE_VERSION,startBattle} from '../src/engine.ts';
import {captureLineup} from '../src/lineup-log.ts';
import {finishedPlaytestRun,recordPlaytestBattle} from '../src/playtest-run.ts';
import {loadRun} from '../src/save.ts';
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

test('opening an existing save removes obsolete story indices from storage',t=>{
  const run=newRun(78);
  assert.ok(buy(run,0));
  const unit=run.roster[0];
  Object.assign(unit,{storyId:'old-recruit'});
  Object.assign(run.shop.offers[0].identity,{storyId:'old-offer'});
  assert.ok(startBattle(run));
  Object.assign(run.battle.units.find(actor=>actor.id===unit.id),{storyId:'old-actor'});
  run.history.push(structuredClone(run.battle));
  const backup=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
  const key='rollbound.shop-wheel.v'+RUN_SAVE_VERSION;
  const storage=new Map([[key,JSON.stringify(run)]]);
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:key=>storage.get(key)??null,
    setItem:(key,value)=>storage.set(key,value),
  }});
  t.after(()=>{
    if(backup)Object.defineProperty(globalThis,'localStorage',backup);
    else delete globalThis.localStorage;
  });

  const loaded=loadRun();
  assert.equal(loaded?.phase,'battle');
  assert.equal(loaded.roster[0].personalName,unit.personalName);
  assert.equal(loaded.history.length,1);
  assert.doesNotMatch(JSON.stringify(loaded),/"storyId"/);
  assert.doesNotMatch(storage.get(key),/"storyId"/);
});

test('shelf names survive recruitment and stay local',()=>{
  const run=newRun(78);
  const offer=run.shop.offers[0];
  const {personalName}=offer.identity;
  assert.ok(buy(run,0));
  const original=run.roster[0];
  assert.equal(original.personalName,personalName);
  assert.equal(unitNames(original).label,offer.title+' · '+personalName);

  assert.ok(startBattle(run));
  const actor=run.battle.units.find(unit=>unit.id===original.id);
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
    assert.ok(!body.includes('personalName'));
    assert.ok(!body.includes(personalName));
  }
});
