import assert from 'node:assert/strict';
import test from 'node:test';
import {newRun,startBattle,commitBattleWindow,currentAttack,maxHealth} from '../src/engine.ts';
import {recruit,buy,resolveSpin,chooseSearch} from '../src/shop/rules.ts';
import {unitOffer,unitGrade,unitEffectText,units} from '../src/data.ts';
import {createEffects} from '../src/battle/effects.ts';
import {isRanged} from '../src/battle/model.ts';

test('two minstrels still give two activations, including a release between charge steps',()=>{
  const run=newRun(15);
  const knight=recruit(run,'templar');
  for(const [index,unit] of [knight,recruit(run,'luteMinstrel'),recruit(run,'luteMinstrel')].entries()){
    unit.tag='lock';unit.lockedSlot=index;
  }
  assert.equal(unitGrade('luteMinstrel'),3);
  for(const levels of [[1,2],[3,4],[0,1]]){
    const roll=resolveSpin(run);
    assert.deepEqual(roll.events.map(e=>e.after.stats[knight.id].charge),levels);
  }
  assert.equal(knight.gainedAttack,units.luteMinstrel.atk);
  knight.charge=4;
  assert.deepEqual(resolveSpin(run).events.map(e=>e.after.stats[knight.id].charge),[0,1]);
});

test('princess casts each spell twice, consuming one card and keeping both search choices and fireballs',()=>{
  const run=newRun(8);
  recruit(run,'violetWitch');recruit(run,'violetWitch');
  const archer=recruit(run,'demonArcher');
  assert.equal(unitGrade('violetWitch'),4);
  assert.equal(units.violetWitch.name,'恶魔公主');
  run.spells.push({kind:'search',id:'s'},{kind:'fireball',id:'f'});
  resolveSpin(run);
  assert.equal(run.spellCasts,4);
  assert.equal(archer.gainedAttack,8);
  assert.equal(run.spells.length,0);
  assert.equal(new Set(run.shop.openingSpells.map(s=>s.id)).size,2);
  assert.equal(run.shop.searches.length,2);
  assert.ok(chooseSearch(run,0));assert.ok(chooseSearch(run,1));
  assert.equal(run.shop.searches.length,0);
});

test('double summoning keeps units in the original spell cell and counts only arrivals on the wheel',()=>{
  const run=newRun(23);
  for(const kind of ['violetWitch','dirgeBanshee',...Array(13).fill('guard')])recruit(run,kind);
  run.spells.push({kind:'summonSkeletons',id:'s'});
  const spin=resolveSpin(run);
  assert.equal(spin.settled[spin.drawn.findIndex(slot=>slot?.id==='s')].kind,'page');
  assert.equal(run.roster.filter(u=>u.kind==='page').length,4);
  assert.equal(run.undeadAura,1);
});

test('dirge counts purchases, search and spell arrivals, not shuffling the same units',()=>{
  const run=newRun(15);
  run.shop.offers=['dirgeBanshee','bone','guard'].map(unitOffer);
  assert.ok(buy(run,0));assert.ok(buy(run,1));assert.ok(buy(run,2));
  const [singer,archer]=run.roster;
  assert.equal(unitGrade(singer.kind),3);
  assert.ok(isRanged(singer.kind));
  assert.equal(archer.undeadAura,1);
  run.shop.searches=[{race:'undead',choices:['bone','page','king']}];
  assert.equal(chooseSearch(run,0).undeadAura,2);
  run.spells.push({id:'s',kind:'summonSkeletons'});
  resolveSpin(run);
  assert.equal(singer.undeadAura,4);
  assert.match(unitEffectText(singer.kind,singer),/\+1/);
  resolveSpin(run);
  assert.equal(singer.undeadAura,4);
});

test('dirge counts friendly temporary clones and death summons, retaining growth after combat',()=>{
  const run=newRun(5);
  const singer=recruit(run,'dirgeBanshee');
  run.undeadAura=1;
  recruit(run,'page').tag='clone';
  recruit(run,'armoredSkeleton');
  startBattle(run);
  const next=structuredClone(run.battle);
  const temp=()=>next.units.filter(u=>u.temporary);
  assert.equal(temp()[0].undeadAura,2);
  const victim=next.units.find(u=>u.kind==='armoredSkeleton');
  const foe=next.units.find(u=>u.side===1);
  foe.bonus=200;
  createEffects(next,()=>{}).attack(foe,[victim]);
  assert.deepEqual(temp().map(u=>u.undeadAura),[5,5,5,5]);
  assert.ok(commitBattleWindow(run,{startTick:0,startedAfterOpening:false,next,events:[],ticks:[],outcome:'胜利'}));
  assert.equal(singer.undeadAura,5);
  assert.equal(run.roster.length,3);
});

test('priest heals deployed friends once per attack even for multiple targets and caps at max health',()=>{
  const run=newRun(4);
  recruit(run,'medic',20);recruit(run,'guard');recruit(run,'guard');
  startBattle(run);
  const [priest,guard,reserve,...foes]=run.battle.units;
  priest.hp-=10;guard.hp--;reserve.field=false;reserve.hp=1;
  const hp=priest.hp;
  assert.equal(currentAttack(priest),21);
  createEffects(run.battle,()=>{}).attack(priest,foes.slice(0,2));
  assert.equal(priest.hp,hp+3);
  assert.equal(guard.hp,maxHealth(guard));
  assert.equal(reserve.hp,1);
});

test('adjacent templars exclude one another even when both release on the same spin',()=>{
  const run=newRun(42);
  const knights=[0,1].map(lockedSlot=>Object.assign(recruit(run,'templar',10,20),{tag:'lock',lockedSlot,charge:4}));
  Object.assign(recruit(run,'guard'),{tag:'lock',lockedSlot:4});
  resolveSpin(run);
  for(const knight of knights){
    assert.equal(knight.charge,0);
    assert.equal(knight.gainedAttack,10+units.guard.atk);
    assert.equal(knight.gainedHealth,20+units.guard.hp);
  }
  assert.match(unitEffectText('templar'),/其他人类/);
});

test('adjacent necromancers survive and only gain rewards from other undead kinds',()=>{
  const run=newRun(12);
  const pair=[0,1].map(lockedSlot=>Object.assign(recruit(run,'king'),{tag:'lock',lockedSlot}));
  Object.assign(recruit(run,'page'),{tag:'lock',lockedSlot:2});
  const gold=run.gold;
  resolveSpin(run);
  assert.deepEqual(run.roster,pair);
  assert.deepEqual(pair.map(unit=>unit.necromancerSacrifices??0),[0,1]);
  assert.equal(run.gold,gold-1+2);
  assert.match(unitEffectText('king'),/其他友方亡灵/);
});
