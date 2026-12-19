import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,startBattle,currentAttack,maxHealth} from '../src/engine.ts';
import {recruit,resolveSpin,chooseSearch} from '../src/shop/rules.ts';
import {grantGrowth,unitStats} from '../src/shop/model.ts';
import {unitEffectText,countHumans,units} from '../src/data.ts';
import {formatStat,scaledHealth,MAX_STAT} from '../src/health.ts';
import {grantPermanentStats,grantBattleStats} from '../src/battle/unit-state.ts';

function put(run,kind,lockedSlot,charge=0){
  return Object.assign(recruit(run,kind),{tag:'lock',lockedSlot,charge});
}

test('human odds omit self, count duplicates and cap at 100%, gunner gains once per human including its base',()=>{
  const r=newRun(19);
  const gun=put(r,'matchlockGunner',1);
  put(r,'matchlockGunner',2);
  put(r,'page',3);
  const others=countHumans(r.roster,gun);
  assert.equal(others,1);
  assert.match(unitEffectText('swordsman',{otherHumans:others}),/20%/);
  assert.match(unitEffectText('codexSister',{otherHumans:others}),/2%/);
  assert.match(unitEffectText('swordsman',{otherHumans:22}),/100%/);
  assert.ok(startBattle(r));
  assert.equal(gun.gainedAttack,10);
  assert.equal(startBattle(r),false);
  assert.equal(gun.gainedAttack,10);
});

test('red feather counts only adjacent humans, drummer includes reserves and itself',()=>{
  const r=newRun(1);
  const hunter=put(r,'plumeDuelist',0,2);
  const drummer=put(r,'fieldDrummer',1,1);
  put(r,'guard',5);
  put(r,'fleshImp',4);
  put(r,'guard',15);
  for(let i=0;i<18;i++)recruit(r,'fleshImp');
  const gold=r.gold;
  resolveSpin(r);
  assert.equal(r.gold,gold-1+3);
  assert.deepEqual([hunter.charge,drummer.charge],[0,0]);
  for(const u of r.roster){
    const gain=u===hunter?47:2;
    assert.deepEqual([u.gainedAttack,u.gainedHealth],[gain,gain]);
  }
});

test('astrologer releases on third activation and grants exactly the chosen tag after reload',()=>{
  const r=newRun(11);
  put(r,'lampKeeper',0);
  resolveSpin(r);resolveSpin(r);
  assert.ok(!r.shop.searches?.length);
  resolveSpin(r);
  const copy=JSON.parse(JSON.stringify(r));
  const [{race,choices}]=copy.shop.searches;
  assert.equal(race,'tag');
  assert.equal(new Set(choices).size,3);
  assert.equal(startBattle(copy),false);
  chooseSearch(copy,4);
  chooseSearch(copy,1);
  chooseSearch(copy,2);
  assert.deepEqual(copy.tagInventory,{[choices[1]]:1});
});

test('saint doubles all adjacent races on a single roll, assassin rolls independently',()=>{
  let hit=false,miss=false,stab=false,skip=false;
  for(let seed=1;seed<=1500&&!(hit&&miss&&stab&&skip);seed++){
    const r=newRun(seed);
    put(r,'codexSister',0);
    const ally=put(r,'page',1),guard=put(r,'guard',4),knife=put(r,'twinKnives',15);
    resolveSpin(r);
    if(ally.gainedAttack)hit=true;else miss=true;
    for(const u of [ally,guard]){
      const base=units[u.kind];
      assert.deepEqual([u.gainedAttack,u.gainedHealth],ally.gainedAttack?[base.atk,base.hp]:[0,0]);
    }
    if(knife.gainedAttack)stab=true;else skip=true;
    assert.deepEqual([knife.gainedAttack,knife.gainedHealth],knife.gainedAttack?[9,6]:[0,0]);
  }
  assert.ok(hit&&miss&&stab&&skip);
});

test('large numbers compact consistently and doubling cannot overfill capped or injured units',()=>{
  assert.deepEqual([1000,1001,1530,999999,1250000,2e9,4e9].map(formatStat),['1000','1.0K','1.5K','1.0M','1.3M','2.0B','2.0B']);
  const r=newRun(10),u=put(r,'guard',0);
  for(let i=0;i<45;i++)grantGrowth(u,unitStats(u));
  const stats=unitStats(u);
  assert.equal(stats.attack,MAX_STAT);
  assert.equal(scaledHealth(stats.health),MAX_STAT);
  startBattle(r);
  const fighter=r.battle.units.find(v=>v.id===u.id);
  fighter.hp-=42;
  grantBattleStats(fighter,300,300);
  grantPermanentStats(fighter,300,300);
  assert.deepEqual([currentAttack(fighter),maxHealth(fighter),fighter.hp],[MAX_STAT,MAX_STAT,MAX_STAT-42]);
});

test('new humans and capped stats survive lineup serialization and shadow reconstruction',async()=>{
  const {captureLineup,BATTLE_RULESET,isLineup}=await import('../src/lineup-log.ts');
  const {createBattle}=await import('../src/battle/resolve.ts');
  const r=newRun(21);
  for(const kind of ['plumeDuelist','fieldDrummer','codexSister','lampKeeper','matchlockGunner','twinKnives']){
    grantGrowth(recruit(r,kind),{attack:4e9,health:4e9,armor:4e9});
  }
  startBattle(r);
  r.lineupRunId='a'.repeat(32);
  r.battle.lineupLog={id:'b'.repeat(32),startedAt:1795478400000,ruleset:BATTLE_RULESET};
  const {lineup}=JSON.parse(JSON.stringify(captureLineup(r)));
  assert.ok(isLineup(lineup));
  const b=createBattle({id:'shadow',seed:3,allies:r.roster,enemies:lineup,openingSpells:[]});
  assert.equal(b.units.length,12);
  for(const u of b.units)assert.deepEqual([currentAttack(u),maxHealth(u),u.shield],[MAX_STAT,MAX_STAT,MAX_STAT]);
});
