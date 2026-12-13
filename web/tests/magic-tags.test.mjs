import test from 'node:test';
import assert from 'node:assert/strict';
import {tagOffer} from '../src/data.ts';
import {newRun,startBattle} from '../src/engine.ts';
import {addTag,cornerSlots,magicTags,normalizeAppliedTag,tagCount,tagIds,tagRegions} from '../src/magic-tags.ts';
import {wheelFrame} from '../src/shop/model.ts';
import {buy,recruit,resolveSpin,shopOffers} from '../src/shop/rules.ts';
import {applyMagicTag,buyAndApplyMagicTag} from '../src/shop/tags.ts';
import {drawPaidShopBoard,unitSlot} from '../src/shop/wheel.ts';

test('the mixed slot splits categories evenly in grades with both spells and tags',()=>{
  const samples=4096, kinds=new Set();
  let spells=0,lowerGradeTags=0;
  for(let index=0;index<samples;index++){
    const seed=Math.imul(index,2654435761)>>>0;
    const [a,b,c,mixed]=shopOffers(seed,index%7,index%9);
    assert.equal(new Set([a,b,c].map(offer=>offer.kinds[0])).size,3);
    if(mixed.type==='spell')spells++;
    else{
      kinds.add(mixed.tag);
      if(magicTags[mixed.tag].grade<4)lowerGradeTags++;
    }
    if(index<10)assert.deepEqual(shopOffers(seed,index%7,index%9)[3],mixed);
  }
  assert.ok(Math.abs(spells/(spells+lowerGradeTags)-.5)<.025);
  assert.deepEqual([...kinds].sort(),[...tagIds].sort());
});

test('buying a tag pays once, and replacing a tag updates only the live wheel',()=>{
  const run=newRun(19);
  const unit=recruit(run,'guard',3,2);
  const first=resolveSpin(run);
  run.shop.offers=[tagOffer('shield')];
  const gold=run.gold;
  assert.ok(buy(run,0));
  assert.equal(run.gold,gold-5);
  assert.ok(!buy(run,0));
  assert.deepEqual(run.tagInventory,{shield:1});
  assert.equal(applyMagicTag(run,'missing','shield').reason,'unknownTarget');
  assert.ok(applyMagicTag(run,unit.id,'shield').ok);
  assert.equal(first.settledStats[unit.id].tag,undefined);
  assert.equal(wheelFrame(run.shop.board,run.roster).stats[unit.id].tag,'shield');
  addTag(run.tagInventory,'shield');
  assert.equal(applyMagicTag(run,unit.id,'shield').reason,'alreadyApplied');
  addTag(run.tagInventory,'growth');
  assert.equal(applyMagicTag(run,unit.id,'growth').previous,'shield');
  assert.deepEqual(run.tagInventory,{shield:1});
  assert.equal(unit.tag,'growth');
  assert.deepEqual([unit.gainedAttack,unit.gainedHealth],[3,2]);
});

test('dropping a shop tag onto a wheel unit buys and applies it with one payment',()=>{
  const run=newRun(19);
  const unit=recruit(run,'guard');
  const reserve=recruit(run,'guard');
  run.shop.board[3]=unitSlot(unit);
  run.shop.offers=[tagOffer('shield')];
  unit.tag='growth';
  addTag(run.tagInventory,'shield');
  const gold=run.gold;

  assert.equal(buyAndApplyMagicTag(run,0,reserve.id).reason,'unknownTarget');
  assert.equal(run.gold,gold);
  assert.equal(run.shop.offers[0].sold,false);
  assert.equal(buyAndApplyMagicTag(run,0,unit.id).previous,'growth');
  assert.equal(unit.tag,'shield');
  assert.equal(tagCount(run.tagInventory,'shield'),1);
  assert.equal(run.gold,gold-5);
  assert.equal(run.shop.offers[0].sold,true);
  assert.equal(buyAndApplyMagicTag(run,0,unit.id).reason,'unavailableOffer');
  assert.equal(run.gold,gold-5);
});

test('a rejected shop tag leaves gold and offer available for another target',()=>{
  const run=newRun(42);
  const unit=recruit(run,'slime');
  const ally=recruit(run,'guard');
  run.shop.board[0]=unitSlot(unit);
  run.shop.board[1]=unitSlot(ally);
  unit.tag='shield';
  run.shop.offers=[tagOffer('shield'),tagOffer('remove')];
  const before=structuredClone(run);
  assert.equal(buyAndApplyMagicTag(run,0,unit.id).reason,'alreadyApplied');
  assert.deepEqual(run,before);

  run.gold=1;
  assert.equal(buyAndApplyMagicTag(run,1,unit.id).reason,'unavailableOffer');
  assert.equal(run.gold,1);
  assert.equal(run.shop.offers[1].sold,false);
  run.gold=2;
  assert.equal(buyAndApplyMagicTag(run,1,unit.id).removed,true);
  assert.equal(run.gold,0);
  assert.equal(run.shop.board[0],null);
  assert.deepEqual(run.roster,[ally]);
  assert.deepEqual([ally.gainedAttack,ally.gainedHealth],[2,2]);
  assert.deepEqual(run.tagInventory,{});
});

test('a Midas tag costs one gold, removes the target, and pays out five gold once',()=>{
  const run=newRun(42);
  const first=recruit(run,'slime'),second=recruit(run,'guard'),third=recruit(run,'page');
  run.shop.board[0]=unitSlot(first);
  run.shop.board[1]=unitSlot(second);
  run.shop.offers=[tagOffer('midas')];
  assert.equal(magicTags.midas.grade,3);
  assert.equal(normalizeAppliedTag('midas'),undefined);
  run.gold=0;
  assert.equal(buyAndApplyMagicTag(run,0,first.id).reason,'unavailableOffer');
  run.gold=1;
  assert.equal(buyAndApplyMagicTag(run,0,third.id).reason,'unknownTarget');
  assert.equal(run.gold,1);
  assert.equal(run.shop.offers[0].sold,false);
  assert.equal(buyAndApplyMagicTag(run,0,first.id).goldGained,5);
  assert.equal(run.gold,5);
  assert.equal(run.shop.board[0],null);
  assert.deepEqual(run.roster,[second,third]);
  assert.deepEqual([second.gainedAttack,second.gainedHealth],[2,2]);
  assert.equal(buyAndApplyMagicTag(run,0,second.id).reason,'unavailableOffer');

  addTag(run.tagInventory,'midas');
  assert.equal(applyMagicTag(run,second.id,'midas').goldGained,5);
  assert.equal(applyMagicTag(run,third.id,'midas').reason,'outOfStock');
  assert.equal(run.gold,10);
  assert.deepEqual(run.roster,[third]);
});

test('center tags get placement priority and corner tags use the ordinary draw',()=>{
  const run=newRun(12);
  const centered=Array.from({length:4},()=>recruit(run,'guard'));
  for(const unit of centered)unit.tag='center';
  const corner=recruit(run,'guard');
  corner.tag='corner';
  const ordinaryPositions=new Set();
  for(let seed=0;seed<100;seed++){
    const {board,positioned}=drawPaidShopBoard(run.roster,[],{rng:seed});
    assert.equal(positioned,4);
    for(const unit of centered)assert.ok(tagRegions.center.includes(board.findIndex(slot=>slot?.id===unit.id)));
    ordinaryPositions.add(board.findIndex(slot=>slot?.id===corner.id));
  }
  assert.ok([...ordinaryPositions].some(index=>index>=0&&!cornerSlots.includes(index)));
  assert.ok(tagIds.includes('corner'));
  assert.ok(['topLeft','topRight','bottomLeft','bottomRight'].every(tag=>!tagIds.includes(tag)));
});

test('excess center pieces return to the ordinary pool alongside spells',()=>{
  const run=newRun(18);
  for(let index=0;index<5;index++)recruit(run,'guard').tag='center';
  const spell={id:'spell-0',kind:'fireball'};
  run.spells.push(spell);
  const {board,positioned}=drawPaidShopBoard(run.roster,run.spells,{rng:12});
  assert.equal(positioned,4);
  assert.equal(new Set(board.filter(Boolean).map(slot=>slot.id)).size,6);
  assert.ok(board.some(slot=>slot?.id===spell.id));
  assert.equal(tagOffer('growth').price,3);
});

test('a tagged greatsword replacement waits and competes for its region on the next paid spin',()=>{
  const run=newRun(94);
  const mage=recruit(run,'king'),skeleton=recruit(run,'greatswordSkeleton',4,2);
  mage.tag=skeleton.tag='center';
  const first=resolveSpin(run);
  assert.equal(first.drawnStats[skeleton.id].tag,'center');
  const [copy]=run.pendingRecruits;
  assert.equal(copy.tag,'center');
  assert.notEqual(copy.id,skeleton.id);
  assert.ok(!first.settled.some(slot=>slot?.id===copy.id));
  const second=resolveSpin(run);
  assert.ok(tagRegions.center.includes(second.drawn.findIndex(slot=>slot?.id===copy.id)));
  assert.deepEqual(second.drawnStats[copy.id],{attack:15,health:18,tag:'center',personalName:copy.personalName});
});

test('all growth tags resolve once at departure, preserving a tag through evolution',()=>{
  const run=newRun(17);
  const orc=recruit(run,'orc');
  orc.tag='growth';
  for(let index=0;index<15;index++)recruit(run,'guard');
  assert.ok(resolveSpin(run));
  assert.equal(orc.kind,'orc');
  assert.deepEqual([orc.gainedAttack,orc.gainedHealth],[0,0]);
  assert.ok(startBattle(run));
  assert.equal(orc.kind,'armoredOrc');
  assert.equal(orc.tag,'growth');
  assert.deepEqual([orc.gainedAttack,orc.gainedHealth],[7,7]);
  assert.equal(run.shop.board.find(slot=>slot?.id===orc.id).kind,'armoredOrc');
  assert.equal(run.battle.units.find(unit=>unit.id===orc.id).tag,'growth');
  assert.ok(!startBattle(run));
  assert.deepEqual([orc.gainedAttack,orc.gainedHealth],[7,7]);
});

test('removing a slime immediately evolves Orcs that cross their attack thresholds',()=>{
  const run=newRun(7);
  const slime=recruit(run,'slime'),orc=recruit(run,'orc',2),armor=recruit(run,'armoredOrc',12);
  run.shop.board[0]=unitSlot(orc);
  run.shop.board[4]=unitSlot(armor);
  addTag(run.tagInventory,'remove');
  assert.ok(applyMagicTag(run,slime.id,'remove').ok);
  assert.deepEqual([orc.kind,armor.kind],['armoredOrc','orcRider']);
  assert.deepEqual([run.shop.board[0].kind,run.shop.board[4].kind],[orc.kind,armor.kind]);
  assert.deepEqual([orc.gainedHealth,armor.gainedHealth],[2,2]);
});
