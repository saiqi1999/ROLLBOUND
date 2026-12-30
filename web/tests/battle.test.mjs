import test from 'node:test';
import assert from 'node:assert/strict';
import {encounters,hasRace,races,shopKinds,spellOffer,spells,tagOffer,unitEffectText,unitGrade,unitKinds,unitOffer,unitRaces,units} from '../src/data.ts';
import {advance,canStartBattle,commitBattleWindow,newRun,RUN_SAVE_VERSION,simulateBattleWindow,startBattle} from '../src/engine.ts';
import {EXPEDITION_MAX_ROUNDS,expeditionProgress} from '../src/expedition.ts';
import {MIDAS_GOLD_GAIN,addTag,magicTags,tagCount,tagIds,teamTagGain} from '../src/magic-tags.ts';
import {unitStats} from '../src/shop/model.ts';
import {loadRun,saveRun} from '../src/save.ts';
import {buy,frozenShopSlots,hasShopAction,recruit,refreshShop,resolveSpin,shopOffers,spinCost,toggleShopFreeze} from '../src/shop/rules.ts';
import {applyMagicTag,buyAndApplyMagicTag} from '../src/shop/tags.ts';
import {drawShopBoard,neighborSlots} from '../src/shop/wheel.ts';

function sampleSpin(kinds,spellKinds,condition,prepare=()=>{}){
  for(let seed=0;seed<1000;seed++){
    const run=newRun(seed);
    const roster=kinds.map(kind=>recruit(run,kind));
    prepare(roster);
    const spells=spellKinds.map(kind=>({kind,id:'spell-'+run.nextId++,...(kind==='demonPact'?{strength:1}:{})}));
    run.spells.push(...spells);
    const roll=resolveSpin(run);
    const nearby=(left,right)=>neighborSlots(roll.drawn.findIndex(slot=>slot?.id===left.id))
      .includes(roll.drawn.findIndex(slot=>slot?.id===right.id));
    if(condition(nearby,roster,spells,roll))return {run,roster,spells,roll};
  }
  assert.fail('The seeded samples never produced the required layout');
}

test('every shop has three distinct unit cards, one spell or tag, and the round income',()=>{
  assert.equal(encounters.length,EXPEDITION_MAX_ROUNDS);
  assert.deepEqual(encounters.map(stage=>stage.gold),[20,8,10,12,14,16,18,20,22]);
  const run=newRun(78);
  assert.equal(run.gold,20);
  for(let stage=0;stage<encounters.length;stage++){
    const offers=shopOffers(run.seed,stage);
    assert.equal(new Set(offers.slice(0,3).map(offer=>offer.kinds[0])).size,3);
    assert.ok(offers.slice(0,3).every(offer=>offer.type==='unit'));
    assert.ok(['spell','tag'].includes(offers[3].type));
  }
  assert.equal(unitOffer('page').price,1);
  assert.equal(unitOffer('guard').price,2);
  assert.equal(unitOffer('king').price,5);
  assert.equal(unitOffer('orcRider').price,6);
  assert.equal(units.armoredOrc.atk,6);
  assert.equal(units.orcRider.atk,9);
  assert.equal(spellOffer('recruit').price,2);
  assert.equal(spellOffer('surge').price,1);
  assert.equal(spellOffer('summonSkeletons').price,2);
  assert.equal(spellOffer('summonOrc').price,3);
  assert.equal(unitGrade('tauren'),2);
  assert.equal(unitGrade('werewolf'),2);
  assert.equal(unitGrade('wizard'),3);
  assert.equal(unitGrade('eliteOrc'),4);
  assert.equal(tagOffer('poisonBurst').price,4);
  assert.equal(spellOffer('fireball').price,2);
  assert.equal(spells.fireball.grade,3);
  assert.equal(spells.summonOrc.grade,3);
  assert.equal(canStartBattle(run),false);
});

test('each shop slot draws a grade with the odds for the current round',()=>{
  const expectedOdds=[
    [75,25,0,0],[65,35,0,0],[50,38,12,0],[37,37,26,0],[33,31,24,12],[30,27,25,18],
    [25,25,25,25],[25,25,25,25],[25,25,25,25],
  ];
  const samples=2048,seen=new Set();
  assert.equal(expectedOdds.length,encounters.length);
  for(const [stage,odds] of expectedOdds.entries()){
    const counts=Array.from({length:4},()=>[0,0,0,0]);
    for(let sample=0;sample<samples;sample++){
      const seed=Math.imul(sample+1,2654435761)>>>0;
      const cards=shopOffers(seed,stage,sample%5);
      assert.equal(new Set(cards.slice(0,3).map(card=>card.kinds[0])).size,3);
      cards.forEach((card,slot)=>{
        if(card.type==='unit'){
          const [kind]=card.kinds;
          counts[slot][unitGrade(kind)-1]++;
          seen.add(kind);
        }else{
          const grade=card.type==='spell'?spells[card.spell].grade:magicTags[card.tag].grade;
          counts[slot][grade-1]++;
        }
      });
    }
    for(const slot of counts){
      odds.forEach((chance,grade)=>{
        if(chance===0)assert.equal(slot[grade],0);
        else assert.ok(Math.abs(slot[grade]/samples-chance/100)<.035,
          'round '+(stage+1)+', grade '+(grade+1)+' should appear about '+chance+'% of the time');
      });
    }
  }
  assert.deepEqual([...seen].sort(),[...shopKinds].sort());
});

test('the fight cue waits for affordable shop actions and usable tags',()=>{
  const run=newRun(78);
  run.shop.offers=[unitOffer('soldier')];
  assert.ok(buy(run,0));
  run.shop.offers=[unitOffer('lancer'),tagOffer('growth')];
  run.shop.paidSpins=4;
  run.gold=1;
  assert.equal(hasShopAction(run),false);

  run.shop.offers.push(unitOffer('page'));
  assert.ok(hasShopAction(run));
  run.shop.offers.pop();
  run.gold=2;
  assert.ok(hasShopAction(run));

  run.gold=1;
  run.shop.paidSpins=0;
  assert.ok(hasShopAction(run));

  run.gold=0;
  assert.ok(hasShopAction(run));
  assert.ok(resolveSpin(run)); // A free activation still counts as an action.
  addTag(run.tagInventory,'corner');
  assert.ok(hasShopAction(run));
  assert.ok(applyMagicTag(run,run.roster[0].id,'corner').ok);
  addTag(run.tagInventory,'corner');
  assert.equal(hasShopAction(run),false);
  addTag(run.tagInventory,'center');
  assert.ok(hasShopAction(run));
  run.shop.board.fill(null);
  assert.equal(hasShopAction(run),false);
});

test('the undead Orc forms can be purchased one grade above their living forms',()=>{
  const run=newRun(30);
  const forms=[['orc','felSquire'],['armoredOrc','felGuard'],['orcRider','felKnight']];
  for(const [living,undead] of forms){
    const offer=unitOffer(undead);
    assert.equal(unitGrade(undead),unitGrade(living)+1);
    run.shop.offers=[offer];
    assert.ok(buy(run,0));
    assert.equal(run.roster.at(-1).kind,undead);
  }
  assert.equal(run.gold,7);
});

test('werebears earn one free tag per paid shop unit of grade one or two',()=>{
  const run=newRun(57);
  run.shop.offers=['werebear','guard','bone','king'].map(unitOffer);
  assert.ok(buy(run,0));
  assert.ok(hasRace('werebear','orc'));
  assert.equal(tagCount(run.tagInventory),0);
  assert.ok(buy(run,1));
  assert.equal(tagCount(run.tagInventory),1);
  assert.ok(buy(run,2));
  assert.equal(tagCount(run.tagInventory),2);
  assert.ok(buy(run,3));
  assert.ok(!buy(run,2));
  assert.equal(tagCount(run.tagInventory),2);
  assert.ok(Object.keys(run.tagInventory).every(tag=>tagIds.includes(tag)));
  assert.ok(run.roster.every(unit=>unit.tag===undefined));
});

test('low-grade demons use the new prices even in a previously frozen shop',t=>{
  const demons=shopKinds.filter(kind=>hasRace(kind,'demon'));
  const prices=Object.fromEntries(demons.map(kind=>[kind,unitOffer(kind).price]));
  assert.deepEqual(prices,{
    violetWitch:6,hellbat:2,hellhound:3,demonArcher:3,demonImp:2,tridentGuard:3,hammerPunisher:4,
    hellSlime:3,succubusReaper:4,flailBearer:4,twinbladeLord:8,bloodMouth:3,flameGolem:3,fleshImp:2,
  });
  assert.equal(unitOffer('werewolf').price,4);

  const run=newRun(57);
  run.gold=2;
  run.shop.offers[0]={...unitOffer('demonImp'),price:3};
  assert.ok(toggleShopFreeze(run));
  mockStorage(t);
  assert.ok(saveRun(run));
  const loaded=loadRun();
  assert.ok(frozenShopSlots(loaded).includes(0));
  assert.equal(loaded.shop.offers[0].price,2);
  assert.ok(buy(loaded,0));
  assert.equal(loaded.gold,0);
});

test('each hellbat gains a pact when a demon is recruited, including its own recruitment',()=>{
  const run=newRun(57);
  run.shop.offers=['hellbat','guard','hellhound','hellbat'].map(unitOffer);
  for(const [slot,count] of [1,1,2,4].entries()){
    assert.ok(buy(run,slot));
    assert.equal(run.spells.length,count);
    assert.ok(run.spells.every(spell=>spell.kind==='demonPact'&&spell.strength===1));
    assert.ok(run.spells.every(spell=>run.shop.board.some(slot=>slot?.id===spell.id)));
  }
});

test('hellhounds gain two pacts when at least one neighboring wheel slot is open',()=>{
  const {run}=sampleSpin(['hellhound'],[],()=>true);
  assert.deepEqual(run.spells.map(spell=>[spell.kind,spell.strength]),[['demonPact',1],['demonPact',1]]);
  assert.equal(run.shop.board.filter(slot=>slot?.kind==='demonPact').length,2);
  assert.ok(startBattle(run));
  assert.equal(run.spells.length,2);

  const blocked=sampleSpin(['hellhound',...Array(8).fill('werebear')],[],(_near,[hound],_spells,roll)=>{
    const index=roll.drawn.findIndex(slot=>slot?.id===hound.id);
    return neighborSlots(index).every(position=>roll.drawn[position]!==null);
  });
  assert.ok(blocked.roll.drawn.includes(null));
  assert.equal(blocked.run.spells.length,0);
});

test('earned pacts fill the remaining wheel vacancy after all links resolve',()=>{
  const {run,roster:[,imp],spells:[surge],roll}=sampleSpin(
    ['hellhound','demonImp',...Array(13).fill('werebear')],['surge'],
    (near,[hound,imp],[surge])=>near(hound,surge)&&near(imp,surge),
  );
  assert.equal(run.spells.length,2);
  const [pact,waiting]=run.spells;
  assert.ok(pact?.kind==='demonPact');
  assert.equal(waiting.kind,'demonPact');
  assert.equal(run.spellCasts,1);
  assert.ok(roll.events.every(event=>event.source!==imp.id));
  const open=roll.drawn.findIndex(slot=>slot?.id===surge.id);
  assert.deepEqual(roll.settled[open],{...pact,type:'spell'});
  assert.ok(!roll.settled.some(slot=>slot?.id===waiting.id));
  assert.deepEqual(run.shop.board,roll.settled);
});

test('the trident guard and demon archer grow for every spell cast',()=>{
  const {run,roster:[guard,archer]}=sampleSpin(
    ['tridentGuard','demonArcher','succubusReaper'],['fireball','summonSkeletons'],()=>true,
  );
  assert.equal(run.spellCasts,2);
  assert.deepEqual([guard.gainedAttack,guard.gainedHealth],[4,4]);
  assert.deepEqual([archer.gainedAttack,archer.gainedHealth],[4,0]);
  assert.equal(run.gold,20);
});

test('a pact prefers a demon and pays nothing to a distant reaper',()=>{
  const {run,roster:[guard,archer]}=sampleSpin(
    ['guard','demonArcher','succubusReaper'],['demonPact'],
    (near,[guard,archer,reaper],[pact])=>near(guard,pact)&&near(archer,pact)&&!near(reaper,pact),
  );
  assert.deepEqual([guard.gainedAttack,guard.gainedHealth],[0,0]);
  assert.deepEqual([archer.gainedAttack,archer.gainedHealth],[4,2]);
  assert.equal(run.spellCasts,1);
  assert.equal(run.gold,20);
});

test('each successful pact pays its adjacent reaper, including diagonals',()=>{
  const {run,roster:[reaper,distant],spells:pacts,roll}=sampleSpin(
    ['succubusReaper','succubusReaper'],['demonPact','demonPact'],
    (near,[reaper,distant],pacts,roll)=>{
      const index=id=>roll.drawn.findIndex(slot=>slot?.id===id);
      const reaperSlot=index(reaper.id),pactSlot=index(pacts[0].id);
      const diagonal=Math.abs(reaperSlot%4-pactSlot%4)===1&&Math.abs(Math.floor(reaperSlot/4)-Math.floor(pactSlot/4))===1;
      return diagonal&&pacts.every(pact=>near(reaper,pact)&&!near(distant,pact));
    },
  );
  assert.equal(run.spellCasts,2);
  assert.equal(run.gold,22);
  for(const pact of pacts){
    const event=roll.events.find(event=>event.source===pact.id);
    assert.ok(event.focus.includes(reaper.id));
    assert.ok(!event.focus.includes(distant.id));
    assert.match(event.text,/共使你获得 1 金币/);
  }
});

test('the twinblade lord extends a pact to every neighbor',()=>{
  const {run,roster:[guard,archer,,,,lord]}=sampleSpin(
    ['guard','demonArcher','succubusReaper','succubusReaper','werebear','twinbladeLord'],['demonPact'],
    (near,[guard,archer,firstReaper,secondReaper,,lord],[pact])=>
      [guard,archer,firstReaper,secondReaper].every(unit=>near(unit,pact))&&!near(lord,pact),
  );
  assert.deepEqual([guard.gainedAttack,guard.gainedHealth],[2,2]);
  assert.deepEqual([archer.gainedAttack,archer.gainedHealth],[4,2]);
  assert.deepEqual([lord.gainedAttack,lord.gainedHealth],[0,0]);
  assert.equal(run.spellCasts,1);
  assert.equal(run.gold,22);
});

test('a pact with no neighbor has no cast rewards',()=>{
  const {run,roster}=sampleSpin(
    ['tridentGuard','demonArcher','succubusReaper','twinbladeLord'],['demonPact'],
    (near,roster,[pact])=>roster.every(unit=>!near(unit,pact)),
  );
  assert.equal(run.spellCasts,0);
  assert.equal(run.spells.length,1);
  assert.equal(run.gold,20);
  assert.ok(roster.every(unit=>!unit.gainedAttack&&!unit.gainedHealth));
});

test('the flail bearer strengthens held and future pacts once per adjacent demon',()=>{
  const {run,spells:[pact],roll}=sampleSpin(['flailBearer','tridentGuard','succubusReaper','guard'],['demonPact'],
    (near,roster,[pact])=>roster.slice(1).every(unit=>near(roster[0],unit))&&roster.every(unit=>!near(unit,pact)));
  assert.equal(run.demonPactStrength,3);
  assert.deepEqual(run.spells,[{...pact,strength:3}]);
  assert.equal(roll.drawn.find(slot=>slot?.id===pact.id).strength,1);
  assert.equal(run.spellCasts,0);
  run.shop.offers[0]=unitOffer('hellbat');
  assert.ok(buy(run,0));
  assert.deepEqual(run.spells.map(spell=>spell.strength),[3,3]);
});

test('a blood mouth earns two pacts if any other demon is adjacent',()=>{
  const active=sampleSpin(['bloodMouth','tridentGuard','succubusReaper','guard'],[],
    (near,[mouth,...others])=>others.every(unit=>near(mouth,unit)));
  assert.deepEqual(active.run.spells.map(spell=>[spell.kind,spell.strength]),[['demonPact',1],['demonPact',1]]);
  assert.equal(active.roll.settled.filter(slot=>slot?.kind==='demonPact').length,2);
  const inactive=sampleSpin(['bloodMouth','tridentGuard','guard'],[],
    (near,[mouth,demon,guard])=>!near(mouth,demon)&&near(mouth,guard));
  assert.equal(inactive.run.spells.length,0);
});

test('imps pay only on arrival at the next shop, including reserves',()=>{
  assert.equal(unitGrade('demonImp'),1);
  const {run,roster:[imp]}=sampleSpin(['demonImp',...Array(8).fill('werebear')],[],(_near,[imp],_spells,roll)=>{
    const index=roll.drawn.findIndex(slot=>slot?.id===imp.id);
    return neighborSlots(index).every(position=>roll.drawn[position]!==null);
  });
  assert.equal(run.gold,20);
  assert.deepEqual([imp.gainedAttack,imp.gainedHealth],[0,0]);
  assert.equal(run.spells.length,0);
  const second=recruit(run,'demonImp');
  assert.ok(!run.shop.board.some(slot=>slot?.id===second.id));
  assert.ok(startBattle(run));
  assert.equal(run.gold,0);
  assert.equal(startBattle(run),false);
  assert.equal(run.gold,0);
  run.phase='result';
  advance(run);
  assert.equal(run.gold,encounters[1].gold+4);
  advance(run);
  assert.equal(run.gold,encounters[1].gold+4);
});

test('tags leave pact strength alone, while hell slime removal strengthens held and future pacts',t=>{
  const run=newRun(42);
  run.stage=2;
  run.shop.offers=[...['hellbat','bloodMouth','hellSlime','demonArcher'].map(unitOffer),tagOffer('growth')];
  for(const index of [0,1,2])assert.ok(buy(run,index));
  const [,mouth,slime]=run.roster;
  const original=run.shop.board.find(slot=>slot?.kind==='demonPact');
  assert.equal(original.strength,1);
  addTag(run.tagInventory,'shield');
  addTag(run.tagInventory,'shield');
  assert.ok(applyMagicTag(run,mouth.id,'shield').ok);
  assert.equal(applyMagicTag(run,mouth.id,'shield').ok,false);
  assert.equal(run.demonPactStrength??1,1);
  assert.ok(buyAndApplyMagicTag(run,4,mouth.id).ok);
  assert.equal(run.demonPactStrength??1,1);

  addTag(run.tagInventory,'remove');
  assert.ok(applyMagicTag(run,slime.id,'remove').ok);
  assert.ok(!run.roster.includes(slime));
  assert.equal(run.demonPactStrength,3);
  assert.equal(run.spells.length,6);
  assert.ok(buy(run,3));
  assert.equal(run.spells.length,7);
  assert.ok(run.spells.every(spell=>spell.strength===3&&
    run.shop.board.some(slot=>slot?.id===spell.id&&slot.strength===3)));
  assert.equal(original.strength,1);

  mockStorage(t);
  assert.ok(saveRun(run));
  assert.equal(loadRun().demonPactStrength,3);
  assert.deepEqual(loadRun().spells,run.spells);
});

test('the hammer punisher gives permanent pact strength from death effects and battle settlement',()=>{
  const {run:shop}=sampleSpin(['starJelly','hammerPunisher'],[],
    (near,[jelly,hammer])=>near(jelly,hammer));
  assert.equal(shop.demonPactStrength,2);

  const run=newRun(33);
  const hammer=recruit(run,'hammerPunisher',-4,-8);
  run.spells.push({id:'spell-'+run.nextId++,kind:'demonPact',strength:1});
  assert.ok(startBattle(run));
  let result;
  while(run.phase==='battle'){
    result=simulateBattleWindow(run.battle,{captureFrames:false});
    assert.ok(commitBattleWindow(run,result));
  }
  assert.equal(run.battle.units.find(unit=>unit.id===hammer.id).hp,0);
  assert.equal(run.battle.pactStrengthReward,1);
  assert.equal(run.demonPactStrength,2);
  assert.equal(run.spells[0].strength,2);
  assert.equal(commitBattleWindow(run,result),false);
  assert.equal(run.demonPactStrength,2);
});

test('the team tag is grade four and grants five percent before rounding',()=>{
  assert.equal(magicTags.team.grade,4);
  assert.match(magicTags.team.text,/5%/);
  assert.deepEqual([19,20,39,40].map(teamTagGain),[0,1,1,2]);
});

test('a four-by-four draw contains distinct symbols and includes diagonal neighbors',()=>{
  assert.deepEqual(neighborSlots(0),[1,4,5]);
  assert.deepEqual(neighborSlots(5),[0,1,2,4,6,8,9,10]);
  const run=newRun(99);
  for(let i=0;i<24;i++)recruit(run,'guard');
  run.spells.push({kind:'fireball',id:'spell-'+run.nextId++});
  const board=drawShopBoard(run.roster,run.spells,{rng:42});
  assert.equal(board.length,16);
  assert.equal(new Set(board.map(slot=>slot.id)).size,16);
  assert.equal(drawShopBoard(run.roster.slice(0,1),[],{rng:42}).filter(Boolean).length,1);
});

test('the corner tag repeats an activation exactly once at each absolute corner',()=>{
  for(let index=0;index<16;index++){
    const {roster:[lancer],roll}=sampleSpin(['lancer','guard'],[],
      (_near,[unit],_spells,result)=>result.drawn[index]?.id===unit.id,
      ([unit])=>{unit.tag='corner';});
    const corner=[0,3,12,15].includes(index);
    assert.deepEqual([lancer.gainedAttack,lancer.gainedHealth],corner?[4,2]:[2,1]);
    assert.equal(roll.positioned,0);
    assert.equal(roll.events.filter(event=>event.text.startsWith('角落')).length,Number(corner));
  }
});

test('a corner jelly repeats the death effect once despite rechecks from new recruits',()=>{
  const {run,roster:[jelly],roll}=sampleSpin(['starJelly','armoredSkeleton'],[],
    (near,[jelly,armor],_spells,result)=>near(jelly,armor)&&
      [0,3,12,15].some(index=>result.drawn[index]?.id===jelly.id),
    ([unit])=>{unit.tag='corner';});
  assert.equal(run.roster.filter(unit=>unit.kind==='page').length,6);
  assert.equal(roll.events.filter(event=>event.focus.includes(jelly.id)&&event.text.includes('触发死亡效果')).length,2);
});

test('a greatsword skeleton destroyed in a corner repeats its copying effect',()=>{
  const {run}=sampleSpin(['king','greatswordSkeleton'],[],
    (near,[king,skeleton],_spells,result)=>near(king,skeleton)&&
      [0,3,12,15].some(index=>result.drawn[index]?.id===skeleton.id),
    ([,unit])=>{unit.tag='corner';});
  assert.equal(run.pendingRecruits.length,2);
  assert.equal(new Set(run.pendingRecruits.map(unit=>unit.id)).size,2);
  assert.ok(run.pendingRecruits.every(unit=>unit.kind==='greatswordSkeleton'&&unit.tag==='corner'&&unit.gainedAttack===8));
  assert.equal(run.gold,22);
});

test('a corner Orc can take a second promotion when its armored attack also meets the threshold',()=>{
  const {roster:[orc,other],roll}=sampleSpin(['orc','orc'],[],
    (near,[unit,other],_spells,result)=>!near(unit,other)&&[0,3,12,15].some(index=>result.drawn[index]?.id===unit.id),
    ([unit,other])=>{unit.tag='corner';unit.gainedAttack=other.gainedAttack=14;});
  assert.equal(orc.kind,'orcRider');
  assert.equal(other.kind,'armoredOrc');
  assert.ok(roll.events.some(event=>event.text.startsWith('角落')&&event.focus.includes(orc.id)));
});

test('a Flame Golem gains 10 percent of the strongest adjacent unit’s stats, rounded up',()=>{
  const {run,roster:[golem,guard,bear,wolf],roll}=sampleSpin(['flameGolem','guard','werebear','werewolf'],[],
    (near,[source,highest,attacker,distant],_,result)=>{
      const slot=unit=>result.drawn.findIndex(entry=>entry?.id===unit.id);
      const diagonal=Math.abs(slot(source)%4-slot(highest)%4)===1&&
        Math.abs(Math.floor(slot(source)/4)-Math.floor(slot(highest)/4))===1;
      return diagonal&&near(source,attacker)&&!near(source,distant);
    },
    ([,guard,bear,wolf])=>{
      Object.assign(guard,{gainedAttack:15,gainedHealth:20,startingArmor:40,tag:'shield'});
      bear.gainedAttack=27;
      Object.assign(wolf,{gainedAttack:90,gainedHealth:90});
    });
  assert.ok(hasRace(golem.kind,'demon'));
  assert.equal(unitGrade(golem.kind),4);
  assert.equal(unitOffer(golem.kind).price,3);
  assert.equal(unitOffer(golem.kind).title,'熔岩傀儡');
  assert.deepEqual(roll.events.map(event=>event.focus),[[golem.id,guard.id]]);
  assert.deepEqual(unitStats(golem),{attack:5,health:11});
  assert.equal(golem.startingArmor,0);
  assert.deepEqual(unitStats(guard),{attack:17,health:32,tag:'shield'});
  assert.equal(unitStats(bear).attack,30);
  assert.equal(unitStats(wolf).attack,93);
  assert.ok(startBattle(run));
  assert.equal(run.battle.units.find(unit=>unit.id===golem.id).hp,33);
});

test('adjacent Flame Golems cannot use each other as a source of stats',()=>{
  const {roster:[first,second,guard],roll}=sampleSpin(['flameGolem','flameGolem','guard'],[],
    (near,[first,second,guard])=>near(first,second)&&near(first,guard)&&!near(second,guard),
    ([,second])=>Object.assign(second,{gainedAttack:90,gainedHealth:90}));
  assert.deepEqual(unitStats(first),{attack:4,health:9});
  assert.deepEqual(unitStats(second),{attack:93,health:97});
  assert.deepEqual(roll.events.map(event=>event.focus),[[first.id,guard.id]]);
});

test('a wheel change can recheck a Flame Golem without granting stats twice in the same spin',()=>{
  const {roster:[golem,guard,king,page],roll}=sampleSpin(['flameGolem','guard','king','page'],[],
    (near,[source,ally,necromancer,skeleton],_,result)=>
      near(source,ally)&&near(source,skeleton)&&near(necromancer,skeleton)&&
      result.drawn.findIndex(slot=>slot?.id===source.id)<result.drawn.findIndex(slot=>slot?.id===necromancer.id));
  assert.equal(roll.settled.some(slot=>slot?.id===page.id),false);
  assert.equal(roll.events.filter(event=>event.buffed?.includes(golem.id)).length,1);
  assert.deepEqual(roll.events[0].focus,[golem.id,guard.id]);
  assert.ok(roll.events.some(event=>event.focus.includes(king.id)));
  assert.deepEqual(unitStats(golem),{attack:4,health:9});
});

test('shop spins cost 0, 1, 2, 3, 4, 5 with no counter change on refresh or rejection',()=>{
  const run=newRun(8);
  assert.equal(resolveSpin(run),undefined);
  recruit(run,'guard');
  for(const price of [0,1,2,3,4,5]){
    const before=run.gold;
    assert.equal(spinCost(run.shop.paidSpins),price);
    assert.ok(resolveSpin(run));
    assert.equal(run.gold,before-price);
  }
  assert.equal(run.gold,5);
  assert.ok(refreshShop(run));
  assert.equal(run.gold,4);
  assert.equal(run.shop.paidSpins,6);
  run.gold=3;
  assert.equal(resolveSpin(run),undefined);
  assert.equal(run.shop.paidSpins,6);
  run.phase='result';
  advance(run);
  assert.equal(run.gold,8);
  assert.equal(run.shop.paidSpins,0);
  assert.equal(run.shop.lastSpin,null);
});

test('frozen offers survive a save and the next shop opening until its first refresh',t=>{
  mockStorage(t);
  const original=newRun(78);
  original.tagInventory={remove:1,center:2};
  assert.ok(toggleShopFreeze(original));
  assert.equal(refreshShop(original),false);
  assert.equal(original.gold,20);
  assert.ok(buy(original,1));
  assert.ok(saveRun(original));
  const run=loadRun();
  assert.deepEqual(frozenShopSlots(run),[0,2,3]);
  run.phase='result';
  run.results.push('胜利');
  advance(run);
  assert.equal(run.stage,1);
  assert.deepEqual(frozenShopSlots(run),[0,2,3]);
  for(const index of frozenShopSlots(run))assert.deepEqual(run.shop.offers[index],original.shop.offers[index]);
  assert.ok(run.shop.offers.every(offer=>!offer.sold));
  assert.equal(new Set(run.shop.offers.slice(0,3).map(offer=>offer.kinds[0])).size,3);

  const gold=run.gold;
  assert.ok(refreshShop(run));
  assert.equal(run.gold,gold-1);
  assert.deepEqual(run.shop.offers.map(({identity,...offer})=>offer),shopOffers(run.seed,run.stage,1));
  assert.deepEqual(frozenShopSlots(run),[]);
  assert.deepEqual(run.tagInventory,original.tagInventory);
});

test('unfreezing unlocks refresh and a freeze cannot carry across two shop openings',()=>{
  const run=newRun(52);
  assert.ok(toggleShopFreeze(run));
  assert.ok(toggleShopFreeze(run));
  assert.deepEqual(frozenShopSlots(run),[]);
  assert.ok(refreshShop(run));
  assert.ok(toggleShopFreeze(run));
  run.phase='result';
  advance(run);
  assert.deepEqual(frozenShopSlots(run),[0,1,2,3]);
  run.phase='result';
  advance(run);
  assert.deepEqual(run.shop.offers.map(({identity,...offer})=>offer),shopOffers(run.seed,2));
  assert.deepEqual(frozenShopSlots(run),[]);
});

test('buying a necromancer recruits exactly one unit, and a bat grants a deterministic spell',()=>{
  const run=newRun(144);
  run.shop.offers=[unitOffer('king'),unitOffer('bat')];
  const restored=JSON.parse(JSON.stringify(run));
  for(const candidate of [run,restored]){
    assert.equal(buy(candidate,0),true);
    assert.equal(buy(candidate,0),false);
    assert.equal(buy(candidate,1),true);
    assert.equal(candidate.gold,12);
    assert.deepEqual(candidate.roster.map(unit=>unit.kind),['king','bat']);
    assert.equal(new Set(candidate.roster.map(unit=>unit.id)).size,2);
    assert.equal(candidate.spells.length,1);
    assert.equal(candidate.shop.board.filter(slot=>slot?.type==='unit').length,2);
    assert.deepEqual(candidate.shop.board.filter(slot=>slot?.type==='spell'),[{...candidate.spells[0],type:'spell'}]);
    assert.ok(candidate.roster.every(unit=>unit.gainedAttack===0&&unit.gainedHealth===0));
    assert.equal(candidate.shop.paidSpins,0);
  }
  assert.deepEqual(restored,run);
});

test('recruiting another orc grows each existing werewolf and earns gold',()=>{
  const run=newRun(144);
  run.shop.offers=['werewolf','werewolf','king','orc'].map(unitOffer);
  assert.ok(hasRace('werewolf','orc'));
  assert.ok(buy(run,0));
  const [first]=run.roster;
  assert.deepEqual(unitStats(first),{attack:3,health:8});
  assert.equal(run.gold,16);
  assert.ok(buy(run,1));
  const second=run.roster[1];
  assert.deepEqual(unitStats(first),{attack:5,health:10});
  assert.deepEqual(unitStats(second),{attack:3,health:8});
  assert.equal(run.gold,13);
  assert.ok(buy(run,2));
  assert.equal(run.gold,8);
  assert.deepEqual(unitStats(first),{attack:5,health:10});
  assert.ok(buy(run,3));
  assert.equal(buy(run,3),false);
  assert.equal(run.gold,7);
  assert.deepEqual(unitStats(first),{attack:7,health:12});
  assert.deepEqual(unitStats(second),{attack:5,health:10});
  assert.deepEqual(run.roster.slice(2).map(unit=>[unit.kind,unit.gainedAttack,unit.gainedHealth]),
    [['king',0,0],['orc',0,0]]);
});

test('wheel spells can trigger werewolf recruitment rewards without awarding bear tags',()=>{
  const run=newRun(62);
  const wolf=recruit(run,'werewolf');
  recruit(run,'werebear');
  run.spells.push({kind:'summonSkeletons',id:'spell-2'});
  run.nextId=3;
  assert.ok(resolveSpin(run));
  assert.equal(tagCount(run.tagInventory),0);
  assert.equal(run.gold,20);
  assert.equal(wolf.gainedAttack,0);

  run.stage=2;
  run.spells.push({kind:'summonOrc',id:'spell-'+run.nextId++});
  assert.ok(resolveSpin(run));
  assert.equal(tagCount(run.tagInventory),0);
  assert.equal(run.gold,20);
  assert.deepEqual(unitStats(wolf),{attack:5,health:10});
});

test('buying a wooden shield guard adds an independent copy for the same payment',()=>{
  const run=newRun(77);
  const wolf=recruit(run,'werewolf');
  const offer=unitOffer('guard');
  run.shop.offers=[offer];
  const gold=run.gold;
  assert.ok(buy(run,0));
  assert.equal(buy(run,0),false);
  const [,guard,copy]=run.roster;
  assert.equal(run.roster.length,3);
  assert.equal(run.gold,gold-offer.price);
  assert.notEqual(copy.id,guard.id);
  assert.notEqual(copy.personalName,guard.personalName);
  assert.deepEqual(copy,{...guard,id:copy.id,personalName:copy.personalName});
  assert.ok([guard,copy].every(unit=>run.shop.board.some(slot=>slot?.id===unit.id)));
  assert.deepEqual([wolf.gainedAttack,wolf.gainedHealth],[0,0]);
});

test('dropping a unit on a wheel slot places it there when the slot is empty',()=>{
  const run=newRun(77);
  run.shop.offers=[unitOffer('guard'),unitOffer('soldier')];
  const slot=7;
  assert.ok(buy(run,0,slot));
  const [guard,copy]=run.roster;
  assert.equal(run.shop.board[slot].id,guard.id);
  assert.ok(run.shop.board.some(piece=>piece?.id===copy.id));

  assert.ok(buy(run,1,slot));
  assert.equal(run.shop.board[slot].id,guard.id);
  assert.ok(run.shop.board.some(piece=>piece?.id===run.roster[2].id));
});

test('each axeman grants three magic surges per paid human purchase, including its own',()=>{
  const run=newRun(77);
  run.shop.offers=[unitOffer('axeman'),unitOffer('axeman'),unitOffer('guard'),unitOffer('orc'),spellOffer('recruit')];
  assert.ok(buy(run,0));
  assert.deepEqual(run.spells.map(spell=>spell.kind),Array(3).fill('surge'));
  assert.equal(buy(run,0),false);
  assert.ok(buy(run,1));
  assert.equal(run.spells.length,9);
  assert.ok(buy(run,2));
  assert.equal(run.roster.filter(unit=>unit.kind==='guard').length,2);
  assert.deepEqual(run.spells.map(spell=>spell.kind),Array(15).fill('surge'));
  assert.ok(buy(run,3));
  assert.equal(run.spells.length,15);
  assert.ok(buy(run,4));

  assert.equal(run.spells.length,16);
  run.spells.splice(0,12); // Keep all remaining spells in the next draw.
  const before=run.roster.length;
  assert.ok(resolveSpin(run));
  assert.equal(run.roster.length,before+1);
  assert.equal(run.spells.length,0);
});

test('a purchased spell enters the chosen vacancy and releases on a later spin',t=>{
  const run=newRun(43);
  run.shop.offers=[spellOffer('surge'),spellOffer('fireball')];
  assert.ok(buy(run,0,5));
  const [surge]=run.spells;
  assert.deepEqual(run.shop.board[5],{...surge,type:'spell'});
  assert.ok(buy(run,1,5));
  const fireball=run.spells[1];
  assert.equal(run.shop.board[5].id,surge.id);
  assert.ok(run.shop.board.some(slot=>slot?.id===fireball.id));
  assert.equal(run.spellCasts,0);
  assert.equal(run.shop.paidSpins,0);

  mockStorage(t);
  assert.ok(saveRun(run));
  const saved=loadRun();
  assert.deepEqual(saved.shop.board,run.shop.board);
  assert.ok(resolveSpin(saved));
  assert.equal(saved.spellCasts,2);
  assert.equal(saved.spells.length,0);
  assert.deepEqual(saved.shop.openingSpells,[fireball]);
});

test('uncast spells are visible in vacancies when the next shop opens',()=>{
  const run=newRun(82);
  const soldier=recruit(run,'soldier');
  run.shop.offers=[spellOffer('surge')];
  assert.ok(buy(run,0));
  const [spell]=run.spells;
  run.phase='result';
  advance(run);
  assert.ok(run.shop.board.some(slot=>slot?.id===soldier.id));
  assert.equal(run.shop.board.filter(slot=>slot?.id===spell.id).length,1);
  assert.deepEqual(run.spells,[spell]);
  assert.equal(run.spellCasts,0);
});

test('entering a new shop shows the existing team and a full wheel keeps all its slots on purchase',()=>{
  const run=newRun(4);
  for(let i=0;i<16;i++)recruit(run,i===0?'king':'page');
  run.phase='result';
  advance(run);
  assert.equal(run.shop.board.filter(Boolean).length,16);
  assert.ok(run.roster.every(unit=>run.shop.board.some(slot=>slot?.id===unit.id)));
  assert.equal(run.shop.lastSpin,null);
  const previous=structuredClone(run.shop.board);
  run.shop.offers=[unitOffer('king'),spellOffer('surge')];
  assert.ok(buy(run,0));
  assert.ok(buy(run,1));
  assert.deepEqual(run.shop.board,previous);
  assert.equal(run.roster.length,17);
  assert.deepEqual(run.spells.map(spell=>spell.kind),['surge']);
  assert.equal(run.shop.paidSpins,0);
  assert.equal(run.shop.lastSpin,null);
  assert.ok(startBattle(run));
  assert.equal(run.battle.reserves[0].length,1);
});

test('buying two guards fills only the remaining vacancy without changing occupied slots',()=>{
  const run=newRun(4);
  for(let i=0;i<15;i++)recruit(run,'soldier');
  run.phase='result';
  advance(run);
  const previous=run.shop.board.slice();
  run.shop.offers=[unitOffer('guard')];
  assert.ok(buy(run,0));
  assert.equal(run.roster.length,17);
  assert.equal(run.shop.board.filter(Boolean).length,16);
  assert.ok(previous.every((slot,index)=>!slot||slot.id===run.shop.board[index].id));
  assert.equal(run.shop.board.filter(slot=>slot?.kind==='guard').length,1);
  assert.equal(run.roster.filter(unit=>unit.kind==='guard').length,2);
});

test('a shop save restores the current preview and the prior stop without rolling or spending',t=>{
  const run=newRun(18);
  run.shop.offers=[unitOffer('guard'),unitOffer('archer'),unitOffer('lancer')];
  assert.ok(buy(run,0));
  assert.ok(buy(run,1));
  const spin=resolveSpin(run);
  assert.ok(buy(run,2));
  run.shop.offers[1].title='见习弓手';
  const store=mockStorage(t);
  assert.ok(saveRun(run));
  assert.ok(store.has('rollbound.shop-wheel.v8'));
  const saved=loadRun();
  assert.equal(saved.shop.offers[1].title,'弓箭手');
  assert.equal(saved.shop.paidSpins,1);
  assert.equal(saved.gold,run.gold);
  assert.deepEqual(saved.roster,run.roster);
  assert.ok(saved.roster.every(unit=>saved.shop.board.some(slot=>slot?.id===unit.id)));
  assert.ok(spin.settled.every((slot,index)=>!slot||slot.id===saved.shop.board[index].id));
  assert.deepEqual(saved.shop.board,run.shop.board);
});

test('archer permanently gains one attack per adjacent human',()=>{
  const {run,roster,roll}=sampleSpin(['archer','guard','swordsman','armoredSkeleton'],[],(near,[bow,...others])=>
    others.every(unit=>near(bow,unit)));
  const [archer,left,right]=roster;
  assert.equal(archer.gainedAttack,2);
  assert.deepEqual(new Set(roll.events[0].focus),new Set([archer.id,left.id,right.id]));
  run.gold=100;
  for(let turn=0;turn<10;turn++)resolveSpin(run);
  assert.ok(archer.gainedAttack>2);
});

test('bounty hunter reaches certainty with nine other humans including reserves',()=>{
  const humans=['swordsman',...Array(9).fill('guard')];
  const exact=sampleSpin(humans,[],()=>true);
  assert.equal(exact.run.gold,encounters[0].gold+1);
  const effects=exact.roll.events.filter(event=>event.text.includes('金币 +1'));
  assert.equal(effects.length,1);
  assert.equal(effects[0].source,exact.roster[0].id);
  assert.deepEqual(new Set(effects[0].focus),new Set([exact.roster[0].id]));
  assert.equal(effects[0].buffed,undefined);

  const offWheel=sampleSpin([...humans,...Array(8).fill('page')],[],(_, [swordsman],__, roll)=>
    roll.drawn.some(slot=>slot?.id===swordsman.id)&&roll.drawn.filter(slot=>slot&&hasRace(slot.kind,'human')).length<10);
  assert.equal(offWheel.run.gold,encounters[0].gold+1);
  assert.equal(offWheel.roll.events.some(event=>event.text.includes('金币 +1')),true);
});

test('soldiers record the activating piece and all on-board humans while deduplicating stat gains',()=>{
  const {roster,roll}=sampleSpin(['soldier','soldier','guard','medic','page'],[],()=>true);
  const humans=roster.filter(unit=>hasRace(unit.kind,'human'));
  const effects=roll.events.filter(event=>event.text.includes('士兵 ·'));
  assert.equal(effects.length,2);
  assert.deepEqual(new Set(effects.map(effect=>effect.source)),new Set(roster.slice(0,2).map(unit=>unit.id)));
  assert.equal(effects[0].buffed.length,humans.length-1);
  assert.equal(effects[1].buffed.length,1);
  for(const effect of effects)assert.deepEqual(new Set(effect.focus),new Set(humans.map(unit=>unit.id)));
});

test('wheel buffs add permanently across rolls and battles, while a single roll deduplicates the same ability',()=>{
  const {run,roster}=sampleSpin(['wizard','soldier','soldier','guard'],[],
    (near,[wizard,,,guard])=>near(wizard,guard),([wizard,,,guard])=>{wizard.charge=1;guard.startingArmor=3;});
  const guard=roster[3];
  assert.deepEqual(unitStats(guard),{attack:3,health:14});
  assert.equal(guard.startingArmor,3);
  assert.ok(startBattle(run));
  const fighter=run.battle.units.find(unit=>unit.id===guard.id);
  assert.equal(fighter.hp,42);
  assert.equal(fighter.shield,3);
  assert.equal(fighter.bonus,1);
  run.phase='result';
  advance(run);
  assert.deepEqual(unitStats(guard),{attack:3,health:14});
  assert.ok(startBattle(run));
  assert.equal(run.battle.units.find(unit=>unit.id===guard.id).shield,3);
});

test('the necromancer gains two gold for a sacrifice and the skeleton has no death effect',()=>{
  const {run,roster,roll}=sampleSpin(['king','page'],[],(near,[king,page])=>near(king,page));
  const [king,page]=roster;
  assert.equal(run.gold,22);
  assert.deepEqual(run.roster,[king]);
  assert.deepEqual([king.gainedAttack,king.gainedHealth],[3,3]);
  assert.equal(king.necromancerSacrifices,1);
  assert.doesNotMatch(unitEffectText('page'),/死亡时/);
  assert.ok(roll.drawn.some(slot=>slot?.id===page.id));
  assert.ok(roll.settled.every(slot=>slot?.id!==page.id));
});

test('the three new units are offered at their grades and the former monster units have no race',t=>{
  assert.deepEqual(Object.keys(races),['human','orc','undead','demon']);
  assert.deepEqual(unitRaces('cursedSkull'),['undead']);
  assert.deepEqual(unitRaces('fleshImp'),['demon']);
  for(const kind of ['evilEye','slime','bat'])assert.deepEqual(unitRaces(kind),[]);
  assert.deepEqual(['cursedSkull','evilEye','fleshImp'].map(unitGrade),[1,3,1]);
  assert.equal(units.axeman.name,'监狱守卫');
  const run=newRun(78);
  run.stage=2;
  run.shop.offers=[{...unitOffer('king'),kinds:['king','page','page']},unitOffer('evilEye')];
  mockStorage(t);
  assert.ok(saveRun(run));
  const loaded=loadRun();
  assert.deepEqual(loaded.shop.offers[0].kinds,['king']);
  assert.ok(buy(loaded,0));
  assert.ok(buy(loaded,1));
  assert.deepEqual(loaded.roster.map(unit=>unit.kind),['king','evilEye']);
  assert.ok(loaded.roster[1].personalName);
});

test('a cursed skull recruits a skeleton into an adjacent vacancy and has no spawn on a full wheel',()=>{
  const {run,roster:[skull],roll}=sampleSpin(['cursedSkull'],[],()=>true);
  const page=run.roster.find(unit=>unit.kind==='page');
  assert.ok(page);
  assert.equal(run.roster.length,2);
  const origin=roll.drawn.findIndex(slot=>slot?.id===skull.id);
  const destination=roll.settled.findIndex(slot=>slot?.id===page.id);
  assert.ok(neighborSlots(origin).includes(destination));
  assert.equal(roll.events.filter(event=>event.source===skull.id).length,1);
  const full=sampleSpin(['cursedSkull',...Array(15).fill('guard')],[],()=>true);
  assert.equal(full.run.roster.length,16);
  assert.ok(full.roll.settled.every(Boolean));
  assert.ok(!full.roll.events.some(event=>event.source===full.roster[0].id));
});

test('skeletons grow once each per spin when next to another skeleton',()=>{
  const {roster,roll}=sampleSpin(['page','page','page'],[],(near,[one,two,three])=>
    near(one,two)&&near(one,three)&&near(two,three));
  assert.deepEqual(roster.map(unit=>[unit.gainedAttack,unit.gainedHealth]),[[1,1],[1,1],[1,1]]);
  assert.equal(roll.events.length,3);
  const mixed=sampleSpin(['page','bone'],[],(near,[page,archer])=>near(page,archer));
  assert.equal(mixed.roster[0].gainedAttack,0);
});

test('the evil eye counts distinct adjacent races, including each of a dual-race unit',()=>{
  const allAdjacent=(near,[eye,...others])=>others.every(unit=>near(eye,unit));
  const mix=sampleSpin(['evilEye','guard','felSquire','slime'],[],allAdjacent);
  const [eye]=mix.roster;
  assert.deepEqual([eye.gainedAttack,eye.gainedHealth,mix.run.gold],[10,10,23]);
  assert.equal(mix.roll.events.filter(event=>event.source===eye.id).length,1);
  const duplicate=sampleSpin(['evilEye','guard','soldier','orc','slime'],[],allAdjacent);
  assert.deepEqual([duplicate.roster[0].gainedAttack,duplicate.roster[0].gainedHealth,duplicate.run.gold],[0,0,20]);
});

test('a flesh imp’s tag copy limit survives reloading until the next shop round',t=>{
  const run=newRun(1);
  run.shop.offers=[unitOffer('fleshImp'),tagOffer('growth')];
  assert.ok(buy(run,0,5));
  const [imp]=run.roster;
  const price=run.shop.offers[1].price;
  const gold=run.gold;
  assert.deepEqual(applyMagicTag(run,imp.id,'growth'),{ok:false,reason:'outOfStock'});
  assert.equal(buyAndApplyMagicTag(run,1,imp.id).copiedTag,'growth');
  assert.equal(imp.tag,'growth');
  assert.equal(run.gold,gold-price);
  assert.equal(run.tagInventory.growth,1);
  assert.deepEqual(applyMagicTag(run,imp.id,'growth'),{ok:false,reason:'alreadyApplied'});
  assert.equal(run.tagInventory.growth,1);
  addTag(run.tagInventory,'shield');
  assert.equal(applyMagicTag(run,imp.id,'shield').copiedTag,undefined);
  assert.equal(imp.tag,'shield');
  assert.equal(tagCount(run.tagInventory,'shield'),0);

  mockStorage(t);
  assert.ok(saveRun(run));
  const loaded=loadRun();
  assert.ok(resolveSpin(loaded));
  assert.equal(applyMagicTag(loaded,imp.id,'growth').copiedTag,undefined);
  assert.equal(tagCount(loaded.tagInventory,'growth'),0);
  assert.ok(startBattle(loaded));
  loaded.phase='result';
  loaded.results.push('胜利');
  advance(loaded);
  addTag(loaded.tagInventory,'shield');
  assert.equal(applyMagicTag(loaded,imp.id,'shield').copiedTag,'shield');
  assert.equal(tagCount(loaded.tagInventory,'shield'),1);
});

test('a fresh flesh imp copies removal and Midas tags while their effects still remove it',()=>{
  for(const tag of ['remove','midas']){
    const run=newRun(1);
    const alreadyUsed=recruit(run,'fleshImp');
    addTag(run.tagInventory,'growth');
    assert.equal(applyMagicTag(run,alreadyUsed.id,'growth').copiedTag,'growth');
    const offer=tagOffer(tag);
    run.shop.offers=[unitOffer('fleshImp'),offer];
    assert.ok(buy(run,0,5));
    const imp=run.roster.at(-1);
    const gold=run.gold;
    if(tag==='remove')addTag(run.tagInventory,tag);
    const result=tag==='remove'?applyMagicTag(run,imp.id,tag):buyAndApplyMagicTag(run,1,imp.id);
    assert.ok(result.ok&&result.removed);
    assert.equal(result.copiedTag,tag);
    assert.equal(tagCount(run.tagInventory,tag),1);
    assert.equal(run.gold,tag==='midas'?gold-offer.price+MIDAS_GOLD_GAIN:gold);
    assert.equal(run.roster.includes(imp),false);
    assert.equal(run.shop.board.some(slot=>slot?.id===imp.id),false);
    assert.equal(applyMagicTag(run,alreadyUsed.id,tag).copiedTag,undefined);
    assert.equal(tagCount(run.tagInventory,tag),0);
    assert.equal(run.roster.includes(alreadyUsed),false);
  }
});

test('greatsword copies keep permanent stats and join at checkout even after a reload',t=>{
  const team=['king','greatswordSkeleton',...Array(14).fill('guard')];
  const {run,roster:[king,original],roll}=sampleSpin(team,[],(near,[king,skeleton])=>near(king,skeleton),
    ([,skeleton])=>Object.assign(skeleton,{gainedAttack:4,gainedHealth:7,startingArmor:3}));
  assert.equal(roll.events.length,1);
  assert.match(roll.events[0].text,/下次转动轮盘或开战前入队/);
  assert.equal(run.roster.length,15);
  const [copy]=run.pendingRecruits;
  assert.ok(copy.personalName);
  assert.notEqual(copy.personalName,original.personalName);
  assert.deepEqual(run.pendingRecruits,[{
    id:'0-16',kind:'greatswordSkeleton',gainedAttack:12,gainedHealth:15,startingArmor:3,personalName:copy.personalName,
  }]);
  assert.ok(roll.settled.every(slot=>slot?.id!==original.id&&slot?.id!==copy.id));
  assert.deepEqual([king.gainedAttack,king.gainedHealth],[3,3]);

  mockStorage(t);
  assert.ok(saveRun(run));
  const loaded=loadRun();
  assert.deepEqual(loaded,run);
  loaded.gold=0;
  assert.equal(resolveSpin(loaded),undefined);
  assert.deepEqual(loaded.pendingRecruits,[copy]);
  assert.ok(startBattle(loaded));
  const fighter=loaded.battle.units.find(unit=>unit.id===copy.id);
  assert.deepEqual([fighter.side,fighter.bonus,fighter.hp,fighter.shield],[0,12,69,3]);
  assert.equal(fighter.personalName,copy.personalName);
  assert.deepEqual(loaded.pendingRecruits,[]);
  loaded.phase='result';
  advance(loaded);
  assert.equal(loaded.roster.filter(unit=>unit.id===copy.id).length,1);
});

test('a necromancer earns increasing stats and two gold per sacrifice, including within one spin',t=>{
  const {run,roster:[king],roll}=sampleSpin(
    ['king',...Array(15).fill('greatswordSkeleton')],[],(_, [source], __, result)=>
      neighborSlots(result.drawn.findIndex(slot=>slot?.id===source.id)).length===8,
  );
  assert.deepEqual([king.gainedAttack,king.gainedHealth],[52,52]);
  assert.equal(run.gold,36);
  assert.equal(king.necromancerSacrifices,8);
  assert.equal(run.pendingRecruits.length,8);
  assert.equal(roll.settled.filter(Boolean).length,8);
  assert.equal(roll.events.length,1);
  assert.match(roll.events[0].text,/下次每名 \+11\/\+33/);
  mockStorage(t);
  assert.ok(saveRun(run));
  const loaded=loadRun();
  assert.equal(loaded.roster[0].necromancerSacrifices,8);
  assert.match(unitEffectText('king',loaded.roster[0]),/\+11\/\+33，获得 2 金币/);
  assert.ok(startBattle(loaded));
  assert.equal(loaded.battle.units.find(unit=>unit.id===king.id).necromancerSacrifices,8);
});

test('a jelly and the removal marker cannot create a greatsword skeleton copy',()=>{
  const {run,roster:[jelly,skeleton],roll}=sampleSpin(['starJelly','greatswordSkeleton'],[],
    (near,[jelly,skeleton])=>near(jelly,skeleton));
  assert.deepEqual(roll.events,[]);
  assert.deepEqual(run.roster,[jelly,skeleton]);
  run.results=['胜利','胜利'];
  addTag(run.tagInventory,'remove');
  assert.ok(applyMagicTag(run,skeleton.id,'remove').ok);
  assert.deepEqual(run.roster,[jelly]);
});

test('templar holds four charges then absorbs adjacent human stats on the fifth activation',()=>{
  const run=newRun(20);
  const knight=recruit(run,'templar'),guard=recruit(run,'guard',4,6),other=recruit(run,'page',50,50);
  knight.tag=guard.tag=other.tag='lock';
  knight.lockedSlot=5;guard.lockedSlot=0;other.lockedSlot=6;
  for(const level of [1,2,3,4,0,1]){
    const spin=resolveSpin(run);
    assert.equal(spin.settledStats[knight.id].charge,level);
    assert.equal(spin.events.filter(event=>event.source===knight.id).length,1);
    if(level===4)assert.equal(knight.gainedAttack,0);
  }
  assert.deepEqual([knight.gainedAttack,knight.gainedHealth],[6,18]);
});

test('a jelly summons from an armored skeleton once even when those recruits requeue the jelly',()=>{
  const {run,roster,roll}=sampleSpin(['starJelly','armoredSkeleton','werebear'],[],(near,[jelly,armor])=>near(jelly,armor));
  const [jelly,armor]=roster;
  assert.equal(run.roster.filter(unit=>unit.kind==='page').length,3);
  assert.equal(tagCount(run.tagInventory),0);
  assert.ok(run.roster.includes(armor));
  assert.ok(roll.settled.some(slot=>slot?.id===jelly.id));
  assert.ok(roll.settled.some(slot=>slot?.id===armor.id));
  assert.equal(roll.events.filter(event=>event.text.includes('触发死亡效果')).length,1);
});

test('the jelly can trigger a Tauren to recruit an Orc even when the wheel is full',()=>{
  const team=['starJelly','tauren',...Array(14).fill('guard')];
  const {run,roster,roll}=sampleSpin(team,[],(near,[jelly,tauren])=>near(jelly,tauren));
  const tauren=roster[1],recruit=run.roster.at(-1);
  assert.equal(run.roster.length,team.length+1);
  assert.ok(run.roster.includes(tauren));
  assert.ok(hasRace(recruit.kind,'orc'));
  assert.notEqual(recruit.id,tauren.id);
  assert.ok(roll.settled.every(slot=>slot?.id!==recruit.id));
  assert.match(roll.events[0].text,/星辰能量体.*牛头人.*入队/);
});

test('the jelly activates the team tag without destroying its wearer',()=>{
  const {run,roster}=sampleSpin(['starJelly','greatswordSkeleton','guard'],[],
    (near,[jelly,skeleton])=>near(jelly,skeleton),
    ([,skeleton])=>Object.assign(skeleton,{tag:'team',gainedHealth:12}));
  const [jelly,skeleton,guard]=roster;
  assert.deepEqual(run.roster,roster);
  assert.deepEqual(run.pendingRecruits,[]);
  assert.deepEqual([jelly.gainedAttack,jelly.gainedHealth],[1,1]);
  assert.deepEqual([guard.gainedAttack,guard.gainedHealth],[1,1]);
  assert.equal(skeleton.gainedHealth,12);
});

test('destruction triggers both the greatsword copy and the wearer’s team tag',()=>{
  const {run,roster}=sampleSpin(['king','greatswordSkeleton','guard'],[],
    (near,[king,skeleton])=>near(king,skeleton),
    ([,skeleton])=>Object.assign(skeleton,{tag:'team',gainedHealth:12}));
  const [king,skeleton,guard]=roster;
  assert.deepEqual(run.roster,[king,guard]);
  assert.deepEqual([king.gainedAttack,king.gainedHealth],[4,4]);
  assert.deepEqual([guard.gainedAttack,guard.gainedHealth],[1,1]);
  assert.deepEqual(run.pendingRecruits.map(({kind,tag,gainedAttack,gainedHealth})=>[kind,tag,gainedAttack,gainedHealth]),
    [[skeleton.kind,'team',8,20]]);
});

test('armored skeleton destruction fills randomized empty slots and can chain multiple destructions',()=>{
  const {run,roster,roll}=sampleSpin(['king','armoredSkeleton'],[],(near,[king,armored])=>near(king,armored));
  const [king,armored]=roster;
  const [death]=roll.events;
  const positions=death.after.board.flatMap((slot,index)=>slot?.kind==='page'?[index]:[]);
  assert.equal(positions.length,3);
  assert.ok(positions.every(index=>!roll.drawn[index]||roll.drawn[index].id===armored.id));
  assert.equal(new Set(positions.map(index=>death.after.board[index].id)).size,3);
  assert.deepEqual(roll.drawnStats[king.id],{attack:3,health:12});
  assert.deepEqual(death.after.stats[king.id],{attack:6,health:15});
  assert.ok(death.buffed.includes(king.id));
  assert.ok(roll.events.slice(1).some(event=>event.source===king.id&&event.text.startsWith('连锁')));
  const chomped=positions.filter(index=>neighborSlots(roll.drawn.findIndex(slot=>slot?.id===king.id)).includes(index)).length;
  const additional=4*chomped+chomped*(chomped-1)/2;
  assert.deepEqual(roll.settledStats[king.id],{attack:6+additional,health:15+additional});
  assert.equal(run.roster.filter(unit=>unit.kind==='page').length,3-chomped);
  assert.equal(run.gold,22+2*chomped);
});

test('death recruits that cannot fit stay in the roster without displacing an existing tile',()=>{
  const full=['king','armoredSkeleton',...Array(14).fill('guard')];
  const {run,roster,roll}=sampleSpin(full,[],(near,[king,armored])=>near(king,armored));
  const death=roll.events[0];
  const open=roll.drawn.findIndex(slot=>slot.id===roster[1].id);
  assert.ok(death.after.board.every((slot,index)=>index===open||slot.id===roll.drawn[index].id));
  assert.equal(death.after.board[open].kind,'page');
  assert.equal(run.roster.filter(unit=>unit.kind==='page').length,2);
  assert.equal(roll.settled.filter(slot=>slot?.kind==='page').length,0);
});

test('a space opened by a later unit rechecks vulnerable earlier slots',()=>{
  const team=['lancer','king','page',...Array(13).fill('guard')];
  const {roster,roll}=sampleSpin(team,[],(near,[lancer,king,page],_,result)=>{
    const position=unit=>result.drawn.findIndex(slot=>slot.id===unit.id);
    return position(lancer)<position(king)&&near(lancer,page)&&near(king,page);
  });
  const [lancer]=roster;
  assert.match(roll.events[0].text,/^亡灵法师/);
  assert.match(roll.events[1].text,/^连锁 · 长枪兵/);
  assert.deepEqual(roll.events[1].after.stats[lancer.id],{attack:4,health:7});
});

test('a surviving skeleton archer buffs itself once per allied undead destruction',()=>{
  const {run,roster}=sampleSpin(['king','page','page','bone','greatswordSkeleton','guard'],[],
    (near,[king,first,second,observer,ally])=>near(king,first)&&near(king,second)&&!near(king,observer)&&!near(king,ally));
  const [king,,,observer,ally,human]=roster;
  assert.deepEqual(run.roster,[king,observer,ally,human]);
  assert.deepEqual([king.gainedAttack,observer.gainedAttack,ally.gainedAttack,human.gainedAttack],[7,8,0,0]);
});

test('warlock evolves all three adjacent orc tiers without awarding gold',()=>{
  const {run,roster:[warlock,orc,armor,rider],roll}=sampleSpin(
    ['warlock','orc','armoredOrc','orcRider'],[],(near,[source,light,heavy,rider],_,roll)=>{
      const position=unit=>roll.drawn.findIndex(slot=>slot?.id===unit.id);
      return position(source)<position(heavy)&&near(source,light)&&near(source,heavy)&&near(source,rider)&&
        !near(rider,light)&&!near(rider,heavy);
    },
    ([,light,,rider])=>{
      Object.assign(light,{gainedAttack:1,gainedHealth:4,startingArmor:2,tag:'shield'});
      Object.assign(rider,{gainedAttack:5,gainedHealth:8,startingArmor:3,tag:'clone'});
    },
  );
  assert.deepEqual(run.roster.map(unit=>unit.kind),['warlock','felSquire','felGuard','felKnight']);
  for(const unit of [orc,armor,rider])assert.ok(hasRace(unit.kind,'orc')&&hasRace(unit.kind,'undead'));
  assert.deepEqual([orc.gainedAttack,orc.gainedHealth,orc.startingArmor,orc.tag],[1,4,2,'shield']);
  assert.deepEqual([unitStats(rider),rider.startingArmor],[{attack:14,health:32,tag:'clone'},3]);
  assert.equal(run.gold,20);
  assert.equal(roll.events.length,1);
  assert.match(roll.events[0].text,/永久进化为邪能侍从/);
  assert.doesNotMatch(roll.events[0].text,/金币/);
  assert.doesNotMatch(unitEffectText('warlock'),/金币/);
  assert.ok(roll.events[0].focus.includes(warlock.id));
  assert.equal(roll.settled.find(slot=>slot?.id===orc.id).kind,'felSquire');
  assert.equal(roll.settled.find(slot=>slot?.id===armor.id).kind,'felGuard');
  assert.equal(roll.settled.find(slot=>slot?.id===rider.id).kind,'felKnight');
});

test('the necromancer can chain into freshly transformed fel undead',()=>{
  const {run,roster:[warlock,orc,armor,king,human],roll}=sampleSpin(
    ['warlock','orc','armoredOrc','king','soldier'],[],(near,[source,light,heavy,necromancer])=>
      near(source,light)&&near(source,heavy)&&near(necromancer,light)&&near(necromancer,heavy),
  );
  assert.equal(orc.kind,'felSquire');
  assert.equal(armor.kind,'felGuard');
  assert.deepEqual(run.roster,[warlock,king,human]);
  assert.equal(run.gold,24);
  assert.equal(tagCount(run.tagInventory),1);
  assert.deepEqual([king.gainedAttack,king.gainedHealth],[10,10]);
  assert.equal(human.gainedAttack,3);
  assert.match(roll.events.map(event=>event.text).join('\n'),/消灭邪能.*金币 \+4/);
});

test('a fel knight consumes adjacent undead and returns copies at round end even after a reload',t=>{
  const {run,roster:[knight,king,archer,guard],roll}=sampleSpin(['felKnight','king','bone','guard'],[],
    (near,[knight,king,archer,guard],_,result)=>{
      const position=unit=>result.drawn.findIndex(slot=>slot?.id===unit.id);
      return near(knight,king)&&near(knight,archer)&&near(knight,guard)&&
        position(knight)<position(king)&&position(king)<position(archer);
    },
    ([,king,archer])=>{
      Object.assign(king,{gainedAttack:5,gainedHealth:7,startingArmor:11,tag:'shield'});
      Object.assign(archer,{gainedAttack:4,gainedHealth:5});
    });
  assert.deepEqual(run.roster,[knight,guard]);
  assert.deepEqual(unitStats(knight),{attack:23,health:55});
  assert.equal(knight.startingArmor,0);
  assert.equal(archer.gainedAttack,8);
  assert.equal(run.gold,20);
  assert.ok(roll.settled.every(slot=>slot?.id!==king.id&&slot?.id!==archer.id));
  assert.equal(roll.events.length,1);
  assert.match(roll.events[0].text,/邪能骑士 · [^ ·]+ · 消灭.*永久 \+14\/\+93/);
  assert.match(roll.events[0].text,/回合结束时召回 2 名亡灵/);

  const [kingCopy,archerCopy]=run.pendingRecruits;
  assert.equal(new Set([king.id,archer.id,kingCopy.id,archerCopy.id]).size,4);
  assert.deepEqual(run.pendingRecruits,[
    {...king,id:kingCopy.id,atRoundEnd:true},
    {...archer,id:archerCopy.id,atRoundEnd:true},
  ]);
  mockStorage(t);
  assert.ok(saveRun(run));
  const loaded=loadRun();
  const nextRoll=resolveSpin(loaded);
  assert.ok(nextRoll.drawn.every(slot=>slot?.id!==kingCopy.id&&slot?.id!==archerCopy.id));
  assert.deepEqual(loaded.roster,[knight,guard]);
  assert.deepEqual(loaded.pendingRecruits,run.pendingRecruits);

  assert.ok(startBattle(loaded));
  assert.deepEqual(loaded.pendingRecruits,[]);
  assert.deepEqual(loaded.roster.slice(-2),[{...king,id:kingCopy.id},{...archer,id:archerCopy.id}]);
  const fighter=loaded.battle.units.find(unit=>unit.id===kingCopy.id);
  assert.deepEqual([fighter.side,fighter.bonus,fighter.hp,fighter.shield,fighter.tag],[0,5,57,11,'shield']);
  assert.ok(loaded.battle.units.some(unit=>unit.id===archerCopy.id&&unit.side===0));
  assert.equal(startBattle(loaded),false);
});

test('a fel knight and a greatsword skeleton copy the same victim on different timings',()=>{
  const {run,roster:[knight,skeleton]}=sampleSpin(['felKnight','greatswordSkeleton'],[],
    (near,[knight,skeleton])=>near(knight,skeleton));
  assert.deepEqual(run.roster,[knight]);
  const [roundEndCopy,nextSpinCopy]=run.pendingRecruits;
  assert.deepEqual([roundEndCopy.gainedAttack,roundEndCopy.atRoundEnd],[0,true]);
  assert.deepEqual([nextSpinCopy.gainedAttack,nextSpinCopy.atRoundEnd],[8,undefined]);

  const nextRoll=resolveSpin(run);
  assert.ok(nextRoll.drawn.some(slot=>slot?.id===nextSpinCopy.id));
  assert.ok(nextRoll.drawn.every(slot=>slot?.id!==roundEndCopy.id));
  assert.ok(run.pendingRecruits.includes(roundEndCopy));
});

test('fel knights return the three highest-health victims across multiple spins',t=>{
  const {run,roster:[knight,...firstVictims],roll}=sampleSpin(['felKnight','bone','bone','bone','bone'],[],
    (near,[source,...victims])=>victims.every(unit=>near(source,unit)),
    ([,...victims])=>victims.forEach((unit,index)=>{
      unit.gainedHealth=index*10;
      unit.gainedAttack=(3-index)*10;
    }));
  const returningHealth=run=>run.pendingRecruits.filter(unit=>unit.atRoundEnd)
    .map(unit=>unit.gainedHealth).sort((a,b)=>b-a);
  assert.deepEqual(run.roster,[knight]);
  assert.deepEqual(returningHealth(run),[30,20,10]);
  assert.match(roll.events[0].text,/回合结束时召回 3 名亡灵/);

  const nextVictims=Array.from({length:12},(_,index)=>{
    const unit=recruit(run,'bone');
    unit.gainedHealth=100+index;
    return unit;
  });
  assert.ok(resolveSpin(run));
  const destroyed=nextVictims.filter(unit=>!run.roster.includes(unit));
  assert.ok(destroyed.length>0);
  const expected=[...firstVictims,...destroyed].map(unit=>unit.gainedHealth).sort((a,b)=>b-a).slice(0,3);
  assert.deepEqual(returningHealth(run),expected);

  // A save from before the cap can contain additional round-end copies.
  run.pendingRecruits.push({...firstVictims[0],atRoundEnd:true});
  mockStorage(t);
  assert.ok(saveRun(run));
  const loaded=loadRun();
  assert.deepEqual(returningHealth(loaded),expected);
  const returned=loaded.pendingRecruits.map(unit=>unit.id);
  assert.ok(startBattle(loaded));
  assert.deepEqual(loaded.roster.filter(unit=>returned.includes(unit.id))
    .map(unit=>unit.gainedHealth).sort((a,b)=>b-a),expected);
  assert.deepEqual(loaded.pendingRecruits,[]);
});

test('a shared target is destroyed by the first necromancer in display order exactly once',()=>{
  const {run,roster,roll}=sampleSpin(['king','king','page'],[],(near,[left,right,page])=>
    near(left,page)&&near(right,page)&&!near(left,right));
  const first=roll.drawn.find(slot=>slot?.kind==='king');
  assert.equal(roster.find(unit=>unit.id===first.id).gainedAttack,3);
  assert.equal(roster.filter(unit=>unit.kind==='king'&&unit.gainedAttack===0).length,1);
  assert.equal(run.gold,22);
  assert.equal(roll.events.length,1);
});

test('adjacent necromancers grant no sacrifice growth or gold from one another',()=>{
  const {run,roll}=sampleSpin(['king','king'],[],(near,[left,right])=>near(left,right));
  assert.equal(run.roster.length,2);
  assert.ok(run.roster.every(unit=>!unit.necromancerSacrifices&&!unit.gainedAttack&&!unit.gainedHealth));
  assert.equal(run.gold,20);
  assert.equal(roll.events.length,0);
});

test('an Orc that reaches six attack stays in its first form',()=>{
  const {roster,roll}=sampleSpin(['orc'],['surge'],(near,[orc],[surge])=>near(orc,surge),
    ([orc])=>{orc.gainedAttack=1;});
  assert.equal(roster[0].kind,'orc');
  assert.equal(roster[0].gainedAttack,3);
  assert.equal(roll.settledStats[roster[0].id].attack,6);
});

test('a full neighborhood no longer promotes a low-attack Orc',()=>{
  const {roster:[orc],roll}=sampleSpin(['orc',...Array(10).fill('guard')],[],(_, [orc],__,result)=>{
    const slot=result.drawn.findIndex(entry=>entry?.id===orc.id);
    return neighborSlots(slot).every(index=>result.drawn[index]!==null);
  });
  assert.equal(roll.drawnStats[orc.id].attack,3);
  assert.equal(orc.kind,'orc');
  assert.equal(roll.settledStats[orc.id].attack,3);
});

test('an Orc evolves at exactly seven attack even beside empty cells',()=>{
  const {roster:[orc],roll,spells:[surge]}=sampleSpin(['orc'],['surge'],
    (near,[orc],[surge])=>near(orc,surge),([orc])=>{orc.gainedAttack=2;});
  assert.equal(roll.events.find(event=>event.source===surge.id).after.stats[orc.id].attack,7);
  assert.equal(orc.kind,'armoredOrc');
  assert.equal(roll.settled.find(slot=>slot?.id===orc.id).kind,'armoredOrc');
  assert.match(unitEffectText('orc'),/^回合结束时.*\+2\/\+6。\n攻击力达到 7/);
});

test('spells resolve before a charged wizard and evolution cannot reactivate it',()=>{
  const {run,roster,spells,roll}=sampleSpin(['orc','wizard',...Array(13).fill('guard')],['surge'],
    (near,[orc,wizard],[surge])=>near(wizard,surge)&&near(wizard,orc)&&!near(surge,orc),
    ([orc,wizard])=>{wizard.charge=1;orc.gainedAttack=2;});
  assert.ok(roll.events[0].focus.includes(spells[0].id));
  assert.equal(roster[0].gainedAttack,7);
  assert.equal(roster[0].kind,'armoredOrc');
  assert.equal(run.spellCasts,1);
  assert.equal(run.spells.length,0);
  assert.equal(roll.settled.find(slot=>slot?.id===roster[0].id).kind,'armoredOrc');
  assert.equal(roll.events.filter(event=>/法师 · [^ ·]+ · 相邻友方/.test(event.text)).length,1);
});

test('an armored Orc grows itself and adjacent Orcs, including dual-race units',()=>{
  const {roster:[armor,orc,fel,human,distant]}=sampleSpin(['armoredOrc','orc','felSquire','guard','werewolf'],[],
    (near,[armor,orc,fel,human,distant])=>[orc,fel,human].every(unit=>near(armor,unit))&&!near(armor,distant));
  for(const unit of [armor,orc,fel])assert.deepEqual([unit.gainedAttack,unit.gainedHealth],[3,3]);
  for(const unit of [human,distant])assert.deepEqual([unit.gainedAttack,unit.gainedHealth],[0,0]);
  assert.equal(armor.kind,'armoredOrc');
  assert.match(unitEffectText('armoredOrc'),/^激活时，使自身和相邻友方兽人.*\+3\/\+9。\n攻击力达到 20/);
});

test('two armored Orcs each grow their shared neighbor once',()=>{
  const {roster:[first,second,fel],roll}=sampleSpin(['armoredOrc','armoredOrc','felSquire'],[],
    (near,[first,second,fel])=>near(first,second)&&near(first,fel)&&near(second,fel));
  for(const unit of [first,second,fel])assert.deepEqual([unit.gainedAttack,unit.gainedHealth],[6,6]);
  assert.equal(roll.events.length,2);
});

test('an armored Orc below twenty stays armored and one reaching twenty becomes a rider',()=>{
  const {roster:[below]}=sampleSpin(['armoredOrc'],[],()=>true,([armor])=>{armor.gainedAttack=10;});
  assert.equal(below.kind,'armoredOrc');
  assert.equal(unitStats(below).attack,19);
  const {roster:[at],roll}=sampleSpin(['armoredOrc'],[],()=>true,([armor])=>{
    armor.gainedAttack=11;
    armor.gainedHealth=9;
  });
  assert.equal(roll.events[0].after.stats[at.id].attack,20);
  assert.equal(at.kind,'orcRider');
  assert.equal(at.gainedHealth,12);
  assert.equal(roll.settled.find(slot=>slot?.id===at.id).kind,'orcRider');
});

test('each Orc evolution doubles only the elite’s adjacent Orcs, including undead forms',()=>{
  const {roster:[,first,second,elite,guard,bear],roll}=sampleSpin(
    ['warlock','orc','armoredOrc','eliteOrc','guard','werebear'],[],
    (near,[caster,first,second,elite,guard,bear])=>
      near(caster,first)&&near(caster,second)&&near(elite,guard)&&
      near(elite,first)&&!near(elite,second)&&!near(elite,bear),
    ([,,,,guard])=>Object.assign(guard,{gainedAttack:1,gainedHealth:3,startingArmor:7}));
  assert.deepEqual([first.kind,second.kind],['felSquire','felGuard']);
  assert.deepEqual(unitStats(first),{attack:12,health:40});
  assert.deepEqual(unitStats(second),{attack:6,health:24});
  assert.deepEqual(unitStats(guard),{attack:3,health:15});
  assert.equal(guard.startingArmor,7);
  assert.deepEqual(unitStats(elite),{attack:4,health:16});
  assert.deepEqual(unitStats(bear),{attack:3,health:18});
  assert.ok(roll.events[0].focus.includes(elite.id));
  assert.match(unitEffectText('eliteOrc'),/^友方兽人进化时，若自身在盘上，\n相邻友方兽人.*翻倍/);
});

test('Orcs grow once at departure and can evolve outside the wheel at seven attack',()=>{
  const run=newRun(41);
  const elite=recruit(run,'eliteOrc'),early=recruit(run,'orc',1),late=recruit(run,'orc',2);
  const human=recruit(run,'guard');
  assert.ok(startBattle(run));
  assert.equal(early.kind,'orc');
  assert.equal(late.kind,'armoredOrc');
  assert.deepEqual([unitStats(early).attack,unitStats(late).attack],[6,10]);
  assert.deepEqual([early.gainedHealth,late.gainedHealth],[2,2]);
  assert.equal(run.battle.units.find(unit=>unit.id===late.id).kind,'armoredOrc');
  assert.ok(!startBattle(run));
  assert.deepEqual([early.gainedHealth,late.gainedHealth],[2,2]);
  assert.equal(elite.gainedAttack,0);
  assert.equal(human.gainedAttack,0);
});

test('the wizard shows the current bonus in both the shop and battle',()=>{
  assert.equal(unitEffectText('wizard'),'充能 1，使相邻单位 +1/+3。\n每释放 1 个法术，提升此效果。');
  assert.equal(unitEffectText('wizard',{spellCasts:2}),'充能 1，使相邻单位 +3/+9。\n每释放 1 个法术，提升此效果。');
  assert.equal(unitEffectText('wizard',{spellCasts:0,inBattle:true}),'充能 1，使相邻单位 +1/+3。');
  assert.equal(unitEffectText('wizard',{spellCasts:2,inBattle:true}),'充能 1，使相邻单位 +3/+9。');
  assert.equal(unitEffectText('wizard',{spellCasts:9,inBattle:true}),'充能 1，使相邻单位 +10/+30。');
});

test('a four-star spellblade buffs all neighbors and preserves its next bonus after reload and into battle',t=>{
  assert.equal(unitGrade('spellblade'),4);
  assert.ok(shopKinds.includes('spellblade')&&hasRace('spellblade','human'));
  const {run,roster:[blade,first,second,demon,distant],roll}=sampleSpin(
    ['spellblade','guard','guard','demonImp','guard'],[],
    (near,[source,first,second,demon,distant])=>near(source,first)&&near(source,second)&&near(source,demon)&&!near(source,distant),
  );
  assert.deepEqual([blade,first,second,demon,distant].map(unit=>unit.gainedHealth),[0,1,1,1,0]);
  assert.deepEqual(roll.events[0].buffed.sort(),[first.id,second.id,demon.id].sort());
  assert.equal(blade.spellbladeActivations,1);
  mockStorage(t);
  assert.ok(saveRun(run));
  const loaded=loadRun();
  const source=loaded.roster[0];
  assert.match(unitEffectText(source.kind,source),/\+3\/\+9/);
  const next=resolveSpin(loaded);
  const positions=neighborSlots(next.drawn.findIndex(slot=>slot?.id===source.id));
  const buffed=positions.flatMap(index=>next.drawn[index]?[next.drawn[index].id]:[]);
  for(const [index,unit] of loaded.roster.entries()){
    const gain=buffed.includes(unit.id)?3:0;
    assert.equal(unit.gainedAttack,run.roster[index].gainedAttack+gain);
    assert.equal(unit.gainedHealth,run.roster[index].gainedHealth+gain);
  }
  assert.equal(source.spellbladeActivations,2);
  assert.ok(startBattle(loaded));
  const fighter=loaded.battle.units.find(unit=>unit.id===source.id);
  assert.match(unitEffectText(fighter.kind,{...fighter,inBattle:true}),/\+5\/\+15/);
});

test('a corner spellblade improves after both activations and skips incidental rechecks',()=>{
  const run=newRun(1306);
  const [blade,king,page,guard]=['spellblade','king','page','guard'].map(kind=>recruit(run,kind));
  blade.tag='corner';
  const roll=resolveSpin(run);
  assert.ok(roll.settled.every(slot=>slot?.id!==page.id));
  assert.deepEqual(roll.events.map(event=>event.source),[blade.id,blade.id,king.id]);
  assert.match(roll.events[1].text,/^角落/);
  assert.equal(guard.gainedHealth,4);
  assert.equal(blade.spellbladeActivations,2);
});

test('unit descriptions use at most four lines and distinguish spin and event triggers',()=>{
  for(const kind of unitKinds){
    const text=unitEffectText(kind);
    assert.ok(text.split('\n').length<=4,kind);
    assert.doesNotMatch(text,/【激活|商店死亡效果|阵亡时/,kind);
    if(kind!=='orcRider'&&kind!=='dirgeBanshee')assert.doesNotMatch(text,/永久/,kind);
  }
  for(const kind of ['guard','bat'])assert.match(unitEffectText(kind),/^购买本单位时/);
  for(const kind of ['felGuard','felSquire','armoredSkeleton','tauren','hammerPunisher']){
    assert.match(unitEffectText(kind),/^死亡时，[^\n]+。$/);
  }
  assert.match(unitEffectText('templar'),/^充能 4/);
  assert.match(unitEffectText('medic'),/^攻击时/);
  assert.equal(unitEffectText('starJelly'),'激活时，触发相邻单位的死亡效果。');
  for(const kind of ['king','felKnight'])assert.doesNotMatch(unitEffectText(kind),/触发.*死亡效果/);
  assert.equal(unitEffectText('flameGolem'),'激活时，获得相邻最强友方 10% 的攻血。');
});

test('summoning circle places a boosted human who can trigger links in the same roll',()=>{
  const {run,roll}=sampleSpin(['guard'],['fireball','recruit'],(_,__,___,result)=>
    result.events.some(event=>event.text.startsWith('连锁 · ')));
  assert.equal(run.spells.length,0);
  assert.equal(run.spellCasts,2);
  assert.equal(run.roster.length,2);
  const recruit=run.roster[1];
  assert.deepEqual([recruit.gainedAttack,recruit.gainedHealth],[3,3]);
  assert.ok(roll.drawn.every(slot=>slot?.id!==recruit.id));
  assert.ok(roll.settled.some(slot=>slot?.id===recruit.id));
  const ownCast=roll.events.find(event=>event.text.startsWith('召唤法阵'));
  assert.ok(ownCast.after.board.some(slot=>slot?.id===recruit.id));
  assert.ok(ownCast.buffed.includes(recruit.id));
  assert.equal(run.shop.openingSpells.length,1);
  assert.equal(run.shop.openingSpells[0].kind,'fireball');
});

test('the gray circle adds two permanent skeletons when there is only one open position',()=>{
  const run=newRun(144);
  for(let i=0;i<15;i++)recruit(run,'guard');
  run.shop.offers=[spellOffer('summonSkeletons')];
  assert.ok(buy(run,0));
  const spin=resolveSpin(run);
  const skeletons=run.roster.filter(unit=>unit.kind==='page');
  assert.equal(skeletons.length,2);
  assert.ok(skeletons.every(unit=>unit.gainedAttack===0&&unit.gainedHealth===0));
  assert.equal(spin.settled.filter(slot=>slot?.kind==='page').length,1);
  assert.equal(run.spellCasts,1);
  assert.equal(run.spells.length,0);
});

test('the green circle recruits one unbuffed Orc of grade three or four',()=>{
  const run=newRun(32);
  run.stage=4;
  run.shop.offers=[spellOffer('summonOrc')];
  assert.ok(buy(run,0));
  const spin=resolveSpin(run);
  const [orc]=run.roster;
  assert.equal(run.roster.length,1);
  assert.ok(hasRace(orc.kind,'orc'));
  assert.ok(unitGrade(orc.kind)>=3);
  assert.deepEqual([orc.gainedAttack,orc.gainedHealth],[0,0]);
  assert.ok(spin.settled.some(slot=>slot?.id===orc.id));
  assert.equal(run.spellCasts,1);
  assert.equal(run.spells.length,0);
});

test('slime removal grants permanent growth and preserves each remaining instance and its starting armour',()=>{
  const run=newRun(19);
  const orc=recruit(run,'orc',1,0);
  const slime=recruit(run,'slime');
  const guard=recruit(run,'guard',4,4);
  guard.startingArmor=3;
  addTag(run.tagInventory,'remove');
  run.shop.board[5]={type:'unit',id:slime.id,kind:'slime'};
  run.shop.board[6]={type:'unit',id:orc.id,kind:'orc'};
  assert.equal(tagCount(run.tagInventory,'remove'),1);
  assert.ok(applyMagicTag(run,slime.id,'remove').ok);
  assert.equal(tagCount(run.tagInventory,'remove'),0);
  assert.equal(applyMagicTag(run,slime.id,'remove').ok,false);
  assert.deepEqual(run.roster,[orc,guard]);
  assert.deepEqual([guard.gainedAttack,guard.gainedHealth],[6,6]);
  assert.equal(orc.kind,'orc');
  assert.equal(run.shop.board[5],null);
  assert.equal(run.shop.board[6].kind,'orc');
  assert.equal(guard.startingArmor,3);
});

test('a committed shop result survives reload without consuming its spells or money again',()=>{
  const {run}=sampleSpin(['archer','guard'],['fireball'],(near,[archer,guard])=>near(archer,guard));
  const saved=JSON.parse(JSON.stringify(run));
  assert.deepEqual(saved,run);
  assert.equal(saved.shop.paidSpins,1);
  assert.equal(saved.shop.openingSpells.length,1);
  assert.deepEqual(resolveSpin(saved),resolveSpin(run));
  assert.deepEqual(saved,run);
});

function mockStorage(t){
  const storage=new Map();
  const previous=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value),
  }});
  t.after(()=>{
    if(previous)Object.defineProperty(globalThis,'localStorage',previous);
    else delete globalThis.localStorage;
  });
  return storage;
}

function loseBattle(run){
  assert.ok(startBattle(run));
  while(run.phase==='battle')assert.ok(commitBattleWindow(run,simulateBattleWindow(run.battle,{captureEvents:false})));
  assert.equal(run.results.at(-1),'落败');
  assert.equal(run.phase,'result');
}

test('the first two defeats spend one heart each, the second grants a removal tag, and the third ends the run',t=>{
  mockStorage(t);
  let run=newRun(0);
  recruit(run,'page');
  for(let stage=0;stage<3;stage++){
    loseBattle(run);
    assert.equal(expeditionProgress(run.results).hearts,2-stage);
    assert.ok(saveRun(run));
    run=loadRun();
    assert.equal(run.results.length,stage+1);
    const removalTags=[0,1,1][stage];
    assert.equal(tagCount(run.tagInventory,'remove'),removalTags);
    const gold=run.gold;
    advance(run);
    assert.equal(tagCount(run.tagInventory,'remove'),removalTags);
    if(stage<2){
      assert.equal(run.phase,'shop');
      assert.equal(run.stage,stage+1);
      assert.equal(run.gold,gold+encounters[stage+1].gold);
    }else{
      assert.equal(run.phase,'end');
      assert.equal(run.stage,stage);
      assert.equal(run.gold,gold);
    }
  }
});

test('a legacy verdict reloads at battle settlement with one heart spent',t=>{
  const storage=mockStorage(t);
  const run=newRun(0);
  recruit(run,'page');
  loseBattle(run);
  storage.set('rollbound.shop-wheel.v'+RUN_SAVE_VERSION,JSON.stringify({...run,phase:'verdict',verdictSlot:3}));
  const resumed=loadRun();
  assert.equal(resumed.phase,'result');
  assert.equal(resumed.verdictSlot,undefined);
  assert.equal(expeditionProgress(resumed.results).hearts,2);
  advance(resumed);
  assert.equal(resumed.phase,'shop');
  assert.equal(resumed.stage,1);
});

test('all reachable scores stop at seven trophies or zero hearts and enter round nine at six-two',()=>{
  const walk=(results)=>{
    const progress=expeditionProgress(results);
    const stage=results.length-1;
    if(stage>=0){
      const run={...newRun(1),stage,results,phase:'result'};
      advance(run);
      assert.equal(run.phase,progress.finished?'end':'shop');
      assert.equal(run.stage,progress.finished?stage:stage+1);
    }
    assert.ok(results.length<=EXPEDITION_MAX_ROUNDS);
    if(progress.finished)return;
    if(results.length===8)assert.deepEqual([progress.trophies,progress.hearts],[6,1]);
    for(const result of ['胜利','落败','平局'])walk([...results,result]);
  };
  walk([]);
});

test('an older save opens a new game while v6 restores the inventory and equipped tags',t=>{
  const storage=mockStorage(t);
  const run=newRun(88);
  const guard=recruit(run,'guard',2,3);
  storage.set('rollbound.shop-wheel.v5',JSON.stringify({...run,version:5}));
  assert.equal(loadRun(),undefined);
  addTag(run.tagInventory,'shield');
  addTag(run.tagInventory,'remove');
  assert.ok(applyMagicTag(run,guard.id,'shield').ok);
  assert.ok(saveRun(run));
  assert.deepEqual(loadRun(),run);
});

test('v6 saves merge retired corner tags and refresh tag offers and displayed snapshots',t=>{
  mockStorage(t);
  const run=newRun(69);
  const unit=recruit(run,'guard');
  unit.tag='bottomLeft';
  assert.ok(resolveSpin(run));
  assert.ok(startBattle(run));
  run.tagInventory={topLeft:2,topRight:1,bottomLeft:1,bottomRight:1,corner:1};
  run.shop.offers=[
    {type:'tag',tag:'bottomRight',title:'右下',price:2,sold:true},
    {...tagOffer('growth'),price:5},
  ];
  assert.ok(saveRun(run));
  const loaded=loadRun();
  assert.deepEqual(loaded.tagInventory,{corner:6});
  assert.equal(loaded.roster[0].tag,'corner');
  assert.equal(loaded.shop.lastSpin.drawnStats[unit.id].tag,'corner');
  assert.equal(loaded.battle.units.find(piece=>piece.id===unit.id).tag,'corner');
  assert.deepEqual(loaded.shop.offers,[{...tagOffer('corner'),sold:true},tagOffer('growth')]);
});

test('all Orc prices follow their new tiers, including dual-race units and the two overrides',()=>{
  const prices=Object.fromEntries(shopKinds.filter(kind=>hasRace(kind,'orc')).map(kind=>[kind,unitOffer(kind).price]));
  assert.deepEqual(prices,{orc:3,armoredOrc:4,firePot:3,boneJavelin:3,tuskBrawler:4,tauren:4,orcRider:6,eliteOrc:3,werebear:3,werewolf:4,warlock:3,
    felSquire:3,felGuard:3,felKnight:7});
});

test('an unbought rider offer in an existing save uses the updated price',t=>{
  mockStorage(t);
  const run=newRun(69);
  run.stage=3;
  run.shop.offers=[{...unitOffer('orcRider'),price:9}];
  assert.ok(saveRun(run));
  const loaded=loadRun();
  assert.equal(loaded.shop.offers[0].price,6);
  assert.ok(buy(loaded,0));
  assert.equal(loaded.gold,14);
});

test('an early saved shop replaces only unbought cards with newly unavailable grades and drops their freeze',t=>{
  mockStorage(t);
  const run=newRun(69);
  run.stage=3;
  run.shop.refreshes=2;
  run.shop.offers=[unitOffer('guard'),unitOffer('soldier'),unitOffer('eliteOrc'),tagOffer('triple')];
  assert.ok(toggleShopFreeze(run));
  assert.ok(buy(run,0));
  assert.ok(saveRun(run));

  const loaded=loadRun();
  const {offers}=loaded.shop;
  assert.deepEqual(offers.slice(0,2).map(({identity,...offer})=>offer),run.shop.offers.slice(0,2));
  assert.deepEqual(frozenShopSlots(loaded),[1]);
  assert.ok(unitGrade(offers[2].kinds[0])<=3);
  assert.equal(new Set(offers.slice(0,3).map(offer=>offer.kinds[0])).size,3);
  assert.ok((offers[3].type==='spell'?spells[offers[3].spell].grade:magicTags[offers[3].tag].grade)<=3);
  assert.equal(loaded.gold,run.gold);
  assert.equal(loaded.shop.refreshes,run.shop.refreshes);
  assert.deepEqual(loaded.roster,run.roster);
});

test('a frozen elite orc from an older save can only carry into an unlocked shop',()=>{
  for(const stage of [2,3]){
    const run=newRun(69);
    run.stage=stage;
    const elite=unitOffer('eliteOrc');
    const offers=[unitOffer('guard'),elite,unitOffer('werewolf'),tagOffer('remove')];
    run.shop.offers=offers;
    assert.ok(toggleShopFreeze(run));
    run.phase='result';
    advance(run);
    if(stage===2){
      assert.deepEqual(frozenShopSlots(run),[0,2,3]);
      assert.ok(unitGrade(run.shop.offers[1].kinds[0])<=3);
    }else{
      assert.deepEqual(frozenShopSlots(run),[0,1,2,3]);
      assert.deepEqual(run.shop.offers[1],elite);
    }
  }
});

test('fireball unlocks in round three on shelves and from bats, and saved shelves use the new price',t=>{
  mockStorage(t);
  for(const stage of [0,1,2]){
    let shelf=false,bat=false;
    for(let i=1;i<=512;i++){
      const seed=Math.imul(i,0x9e3779b1)>>>0;
      shelf ||= shopOffers(seed,stage)[3].spell==='fireball';
      const run=newRun(seed);
      run.stage=stage;
      run.shop.offers=[unitOffer('bat')];
      assert.ok(buy(run,0));
      bat ||= run.spells[0].kind==='fireball';
    }
    assert.equal(shelf,stage===2);
    assert.equal(bat,stage===2);
    const run=newRun(11);
    run.stage=stage;
    run.shop.offers=[{...unitOffer('starJelly'),title:'old'},unitOffer('guard'),unitOffer('orc'),{...spellOffer('fireball'),price:4}];
    assert.ok(saveRun(run));
    const saved=loadRun();
    assert.equal(saved.shop.offers[3].spell==='fireball',stage===2);
    if(stage===2){
      assert.equal(saved.shop.offers[0].title,'星辰能量体');
      const gold=saved.gold;
      assert.ok(buy(saved,3));
      assert.equal(saved.gold,gold-2);
    }
  }
});
