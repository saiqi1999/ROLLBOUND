import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,startBattle} from '../src/engine.ts';
import {hasRace,unitGrade,unitOffer,spells} from '../src/data.ts';
import {magicTags} from '../src/magic-tags.ts';
import {shopLevel} from '../src/shop/level.ts';
import {recruit,resolveSpin,buy} from '../src/shop/rules.ts';
import {createBattle,simulateBattleWindow,replayBattleWindow} from '../src/battle/resolve.ts';
import {createEffects} from '../src/battle/effects.ts';

test('shelf levels cap bat spells, search, astrologer, human and orc circles',()=>{
  assert.equal(unitGrade('soulWarden'),4);
  assert.equal(unitGrade('headlessKnight'),3);
  assert.deepEqual(Array.from({length:9},(_,stage)=>shopLevel(stage)),[2,2,3,3,4,4,4,4,4]);
  for(let stage=0;stage<5;stage++)for(let seed=1;seed<=48;seed++){
    const level=shopLevel(stage);
    const r=newRun(seed);
    r.stage=stage;
    r.shop.offers=[unitOffer('bat')];
    assert.ok(buy(r,0));
    assert.ok(spells[r.spells[0].kind].grade<=level);
    const s=newRun(seed);
    s.stage=stage;
    s.spells=(level===2?['recruit']:['recruit','summonOrc']).map((kind,i)=>({kind,id:'circle'+i}));
    assert.ok(resolveSpin(s));
    assert.equal(s.spells.length,0);
    assert.equal(s.roster.length,level===2?1:2);
    assert.ok(s.roster.every(u=>unitGrade(u.kind)<=level));
    if(level>=3)assert.ok(s.roster.some(u=>hasRace(u.kind,'orc')&&unitGrade(u.kind)>=3));
    const t=newRun(seed);
    t.stage=stage;
    Object.assign(recruit(t,'lampKeeper'),{charge:2,tag:'lock',lockedSlot:1});
    t.spells=[{kind:'search',id:'find'}];
    resolveSpin(t);
    assert.equal(t.shop.searches.length,2);
    for(const {race,choices} of t.shop.searches){
      assert.equal(new Set(choices).size,3);
      assert.ok(choices.every(c=>(race==='tag'?magicTags[c].grade:unitGrade(c))<=level));
    }
  }
});

test('copied knight and tauren deaths respect the level even for early transformed units',()=>{
  for(const [kind,race,n] of [['headlessKnight','undead',3],['tauren','orc',1]]){
    for(let seed=1;seed<=36;seed++){
      const r=newRun(seed);
      for(const [slot,k] of ['starJelly',kind,...Array(14).fill('guard')].entries())Object.assign(recruit(r,k),{tag:'lock',lockedSlot:slot});
      resolveSpin(r);
      assert.equal(r.roster.length,16+n);
      assert.ok(r.roster.slice(16).every(u=>hasRace(u.kind,race)&&unitGrade(u.kind)<=2));
    }
  }
});

test('knight entering, dying, replaying and returning from reserves summons once per trigger',()=>{
  const r=newRun(37);
  recruit(r,'headlessKnight');
  recruit(r,'dirgeBanshee');
  assert.ok(startBattle(r));
  const first=simulateBattleWindow(r.battle,{tickLimit:0});
  const b=first.next;
  assert.equal(b.units.filter(u=>u.temporary).length,3);
  assert.equal(b.undeadAura[0]-r.battle.undeadAura[0],3);
  assert.deepEqual(replayBattleWindow(r.battle,b).next,b);
  assert.equal(simulateBattleWindow(b,{tickLimit:0}).events.length,0);
  const knight=b.units[0],foe=b.units.find(u=>u.side===1);
  knight.hp=1;
  createEffects(b,()=>{}).attack(foe,[knight]);
  assert.equal(b.units.filter(u=>u.temporary).length,6);
  assert.equal(new Set(b.units.map(u=>u.id)).size,b.units.length);
  assert.ok(b.units.filter(u=>u.temporary).every(u=>hasRace(u.kind,'undead')&&unitGrade(u.kind)<=2));
  const enemy=kind=>({kind,hp:8,atk:3,armor:0});
  const reserve=createBattle({seed:9,id:'late',allies:r.roster.slice(1),openingSpells:[],
    enemies:{starters:[enemy('guard')],reserves:[enemy('headlessKnight')]}});
  reserve.recruitedDeaths[1]=2;
  const late=simulateBattleWindow(reserve,{tickLimit:1}).next;
  assert.equal(late.units.filter(u=>u.temporary&&u.side===1).length,3);
});
