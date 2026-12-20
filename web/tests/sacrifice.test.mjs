import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun} from '../src/engine.ts';
import {tagOffer,unitOffer,unitEffectText,unitGrade} from '../src/data.ts';
import {magicTags,normalizeAppliedTag} from '../src/magic-tags.ts';
import {buy,recruit,chooseSearch} from '../src/shop/rules.ts';
import {unitSlot} from '../src/shop/wheel.ts';
import {applyMagicTag,buyAndApplyMagicTag} from '../src/shop/tags.ts';
import {unitStats} from '../src/shop/model.ts';

function put(r,kind,slot){
  const u=recruit(r,kind);
  r.shop.board[slot]=unitSlot(u);
  return u;
}

test('hunter grants a consumable on purchase or discovery and sacrifice works without a recipient',()=>{
  const r=newRun(12);
  assert.equal(magicTags.sacrifice.grade,2);
  assert.equal(normalizeAppliedTag('sacrifice'),undefined);
  assert.deepEqual(['firePot','boneJavelin','tuskBrawler'].map(unitGrade),[2,2,3]);
  r.shop.offers=[unitOffer('boneJavelin')];
  assert.ok(buy(r,0,15));
  assert.equal(r.tagInventory.sacrifice,1);
  const victim=put(r,'firePot',3);
  const pig=put(r,'tuskBrawler',4);
  const result=applyMagicTag(r,victim.id,'sacrifice');
  assert.ok(result.ok&&result.removed&&!result.transfer);
  assert.deepEqual(r.tagInventory,{midasBomb:1});
  assert.equal(r.shop.board[3],null);
  assert.deepEqual([pig.gainedAttack,pig.gainedHealth],[6,6]);
  r.shop.searches=[{race:'orc',choices:['boneJavelin','orc','tauren']}];
  assert.equal(chooseSearch(r,0).kind,'boneJavelin');
  assert.equal(r.tagInventory.sacrifice,1);
  assert.equal(applyMagicTag(r,victim.id,'sacrifice').ok,false);
  assert.equal(r.sacrifices,1);
});

test('one adjacent orc inherits panel stats including aura but not armor, locks or death effects',()=>{
  const ids=new Set();
  for(let seed=1;seed<=32;seed++){
    const r=newRun(seed*997);
    r.undeadAura=17;
    const victim=put(r,'armoredSkeleton',5);
    Object.assign(victim,{gainedAttack:11,gainedHealth:4,startingArmor:9,tag:'lock',lockedSlot:5});
    const {attack,health}=unitStats(victim);
    const candidates=[put(r,'boneJavelin',0),put(r,'firePot',6)];
    put(r,'guard',1);
    r.shop.offers=[tagOffer('sacrifice')];
    const gold=r.gold;
    const result=buyAndApplyMagicTag(r,0,victim.id);
    assert.equal(gold-r.gold,2);
    assert.equal(r.roster.length,3);
    assert.equal(r.sacrifices,1);
    const receiver=result.transfer.receiver;
    assert.ok(candidates.includes(receiver));
    ids.add(receiver.id);
    assert.deepEqual([receiver.gainedAttack,receiver.gainedHealth,receiver.startingArmor,receiver.tag],[attack,health,0,undefined]);
    assert.equal(candidates.find(u=>u!==receiver).gainedAttack,0);
    assert.equal(buyAndApplyMagicTag(r,0,receiver.id).ok,false);
  }
  assert.equal(ids.size,2);
});

test('all pigs use the same run count, including late recruits and units off the wheel',()=>{
  const r=newRun(88);
  r.tagInventory={sacrifice:2,remove:1};
  assert.match(unitEffectText('tuskBrawler',r),/\+6\/\+18/);
  applyMagicTag(r,put(r,'guard',0).id,'sacrifice');
  const a=put(r,'tuskBrawler',1),b=recruit(r,'tuskBrawler');
  assert.match(unitEffectText('tuskBrawler',r),/\+12\/\+36/);
  const victim=put(r,'firePot',0);
  const stats=unitStats(victim);
  applyMagicTag(r,victim.id,'sacrifice');
  assert.deepEqual([a.gainedAttack,a.gainedHealth],[stats.attack+12,stats.health+12]);
  assert.deepEqual([b.gainedAttack,b.gainedHealth],[12,12]);
  applyMagicTag(r,put(r,'firePot',0).id,'remove');
  assert.equal(r.tagInventory.midasBomb,1);
  assert.match(unitEffectText('tuskBrawler',r),/\+18\/\+54/);
  assert.equal(r.sacrifices,2);
  assert.equal(newRun(88).sacrifices,0);
});

test('sacrifice retains removal effects and triggers orc evolution',()=>{
  const r=newRun(3);
  const orc=put(r,'orc',5);
  const slime=put(r,'slime',1);
  slime.gainedAttack=6;
  const observer=put(r,'guard',15);
  r.tagInventory={sacrifice:1};
  applyMagicTag(r,slime.id,'sacrifice');
  assert.equal(orc.kind,'armoredOrc');
  assert.ok(observer.gainedAttack>0);
});
