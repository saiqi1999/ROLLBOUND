import assert from 'node:assert/strict';
import test from 'node:test';
import {createBattle} from '../src/battle/resolve.ts';
import {newRun} from '../src/engine.ts';
import {recruit} from '../src/shop/rules.ts';
import {allocateUnitName,unitNames} from '../src/unit-names.ts';

test('unit names are deterministic, resolve slot collisions and remain unique past the pool size',()=>{
  const run=newRun(1);
  const names=new Set();
  for(let i=0;i<35;i++){
    const unit=recruit(run,'orc');
    assert.equal(unit.personalName,allocateUnitName(unit.id,unit.kind,names));
    assert.ok(!names.has(unit.personalName));
    assert.equal(unit.personalName.includes('·'),i>=30);
    names.add(unit.personalName);
  }
  assert.equal(new Set(run.roster.map(unit=>unit.personalName)).size,35);
  assert.equal(recruit(newRun(2),'orc').personalName,run.roster[0].personalName);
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
