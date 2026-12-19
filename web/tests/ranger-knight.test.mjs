import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,startBattle,currentAttack,maxHealth} from '../src/engine.ts';
import {buy,recruit,resolveSpin,chooseSearch} from '../src/shop/rules.ts';
import {unitSlot} from '../src/shop/wheel.ts';
import {applyMagicTag,buyAndApplyMagicTag} from '../src/shop/tags.ts';
import {tagOffer,unitOffer,unitGrade,units} from '../src/data.ts';
import {MIDAS_GOLD_GAIN} from '../src/magic-tags.ts';
import {createEffects} from '../src/battle/effects.ts';
import {createBattle} from '../src/battle/resolve.ts';
import {isRanged} from '../src/battle/model.ts';

test('wizard charges, spends the live spell bonus and works with a minstrel',()=>{
  const r=newRun(82);
  const mage=Object.assign(recruit(r,'wizard'),{tag:'lock',lockedSlot:0});
  const target=Object.assign(recruit(r,'fleshImp'),{tag:'lock',lockedSlot:1});
  resolveSpin(r);
  assert.deepEqual([mage.charge,target.gainedAttack],[1,0]);
  r.spellCasts=4;
  resolveSpin(r);
  assert.deepEqual([mage.charge,target.gainedAttack,target.gainedHealth],[0,5,5]);
  recruit(r,'luteMinstrel');
  resolveSpin(r);
  assert.deepEqual([mage.charge,target.gainedAttack,target.gainedHealth],[0,10,10]);
});

test('ranger pays for every successful tag including a paid overwrite, never for rejected applications',()=>{
  const r=newRun(23),u=recruit(r,'woodlandArbalist');
  assert.equal(unitGrade(u.kind),2);
  assert.ok(isRanged(u.kind));
  r.shop.board[0]=unitSlot(u);
  r.tagInventory={growth:2,midas:1};
  const gold=r.gold;
  assert.ok(applyMagicTag(r,u.id,'growth').ok);
  assert.equal(applyMagicTag(r,u.id,'growth').reason,'alreadyApplied');
  assert.deepEqual([u.gainedAttack,r.gold],[3,gold+2]);
  const offer=tagOffer('shield');
  r.shop.offers=[offer];
  assert.ok(buyAndApplyMagicTag(r,0,u.id).ok);
  assert.deepEqual([u.gainedAttack,r.gold],[6,gold+4-offer.price]);
  assert.ok(applyMagicTag(r,u.id,'midas').removed);
  assert.equal(r.gold,gold+6-offer.price+MIDAS_GOLD_GAIN);
});

test('ranger keeps growth through mutation and does not trigger as collateral damage',()=>{
  const r=newRun(18),a=recruit(r,'woodlandArbalist'),b=recruit(r,'woodlandArbalist');
  r.shop.board[0]=unitSlot(a);r.shop.board[1]=unitSlot(b);
  r.tagInventory={mutate:1,midasBomb:1};
  const before=r.gold;
  assert.ok(applyMagicTag(r,a.id,'mutate').mutated);
  assert.deepEqual([a.gainedAttack,r.gold],[3,before+2]);
  assert.equal(applyMagicTag(r,a.id,'midasBomb').removedCount,2);
  assert.equal(r.gold,before+2+3+2);
});

test('knights stack on arrivals, including search and shop summons, never on simple reshuffles',()=>{
  const r=newRun(86);
  r.shop.offers=['ivoryHussar','ivoryHussar','guard'].map(unitOffer);
  for(let i=0;i<3;i++)assert.ok(buy(r,i));
  assert.equal(unitGrade('ivoryHussar'),4);
  assert.equal(isRanged('ivoryHussar'),false);
  assert.deepEqual(r.roster.map(u=>u.gainedAttack),[0,15,30,30]);
  r.shop.searches=[{race:'undead',choices:['bone','page','king']}];
  const target=chooseSearch(r,0);
  assert.deepEqual([target.gainedAttack,target.gainedHealth],[30,30]);
  const skull=recruit(r,'cursedSkull');
  resolveSpin(r);
  assert.equal(skull.gainedAttack,30);
  assert.equal(target.gainedAttack,30);
  const page=r.roster.find(u=>u.kind==='page');
  assert.deepEqual([page.gainedAttack,page.gainedHealth],[30,30]);
});

test('knight buffs only its own temporary summons, including clones with an archived aura',()=>{
  const r=newRun(61);
  recruit(r,'ivoryHussar');
  recruit(r,'armoredSkeleton');
  recruit(r,'guard').tag='clone';
  startBattle(r);
  const b=r.battle,clone=b.units.find(u=>u.cloneOf);
  assert.equal(currentAttack(clone),units.guard.atk+15);
  assert.equal(maxHealth(clone),units.guard.hp*3+45);
  const enemy=b.units.find(u=>u.side===1);
  enemy.bonus=999;
  createEffects(b,()=>{}).attack(enemy,[b.units.find(u=>u.kind==='armoredSkeleton'&&u.side===0)]);
  const pages=b.units.filter(u=>u.temporary&&u.kind==='page'&&u.side===0);
  assert.equal(pages.length,3);
  assert.ok(pages.every(u=>currentAttack(u)===units.page.atk+15&&maxHealth(u)===units.page.hp*3+45));
  const mirror=createBattle({id:'archived',seed:123,allies:r.roster,enemies:{undeadAura:5,reserves:[],starters:[
    {kind:'ivoryHussar',atk:5,hp:12,armor:0},{kind:'bone',atk:12,hp:8,armor:0,tag:'clone'},
  ]},openingSpells:[]});
  assert.deepEqual(mirror.units.filter(u=>u.side===1&&u.kind==='bone').map(currentAttack),[12,27]);
});
