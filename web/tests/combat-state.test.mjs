import test from 'node:test';
import assert from 'node:assert/strict';
import {advance,commitBattleWindow,newRun,simulateBattleWindow,startBattle} from '../src/engine.ts';
import {hasRace} from '../src/data.ts';
import {tagCount} from '../src/magic-tags.ts';
import {createBattle} from '../src/battle/resolve.ts';
import {battleStatistics} from '../src/battle/statistics.ts';
import {createEffects} from '../src/battle/effects.ts';
import {COMBAT,FIELD_LIMIT,profile} from '../src/battle/model.ts';
import {ARENA_APPROACH_MS,openingProjection,battleUnitScale,heavyAttackShake} from '../src/battle/presentation.ts';
import {currentAttack,deployed,maxHealth} from '../src/battle/unit-state.ts';
import {distance,resolveMovement} from '../src/battle/movement.ts';
import {actorFeedback,frameMessage,playbackFrames} from '../src/playback.ts';
import {recruit,resolveSpin} from '../src/shop/rules.ts';
import {ATTACK_MS,COMBAT_TICK_MS,DEATH_MS,EFFECT_MS} from '../src/timing.ts';
import {attackContactFrame,attackContactMs,HEAVY_ATTACK_POWER,KNOCKOUT_FLIGHT_MS} from '../src/battle/attack-presentation.ts';

test('large health pools progressively scale fighters and only heavy swings shake the arena',()=>{
  assert.equal(battleUnitScale(36),1);
  const sizes=[100,300,1_000,10_000,1_000_000].map(battleUnitScale);
  assert.ok(sizes.slice(1).every((size,index)=>size>sizes[index]));
  assert.ok(battleUnitScale(1_000_000_000)<=3);
  assert.equal(heavyAttackShake(999),0);
  assert.ok(heavyAttackShake(1_000)>0);
  assert.ok(heavyAttackShake(1_000_000)>heavyAttackShake(10_000));
});

test('a finishing hit records its own power and full closing animation time',()=>{
  const hit=(power,source)=>({phase:'攻击',action:'attack',tick:1,focus:['target'],source,target:'target',damage:power});
  const death={phase:'阵亡',action:'death',tick:1,focus:['target']};
  const window=events=>({events,ticks:[{state:{},from:0,until:events.length}],outcome:'胜利'});
  const heavy=hit(HEAVY_ATTACK_POWER,'heavy');
  const regular=hit(12,'regular');
  const [normalFrame]=playbackFrames(window([heavy,regular,death]));
  const [flightFrame]=playbackFrames(window([regular,heavy,death]));
  assert.equal(normalFrame.duration,ATTACK_MS+DEATH_MS);
  assert.equal(flightFrame.duration,ATTACK_MS+KNOCKOUT_FLIGHT_MS);
  assert.deepEqual(actorFeedback(flightFrame.moments).get('target').impacts.at(-1),
    {source:'heavy',power:HEAVY_ATTACK_POWER,followUp:undefined,lethal:true});
});

test('contact timing follows the attack art and the rider follow-up lands one frame later',()=>{
  assert.equal(attackContactFrame('lancer'),4);
  assert.equal(attackContactFrame('hammerPunisher'),8);
  assert.equal(attackContactFrame('orcRider',true),attackContactFrame('orcRider')+1);
  assert.ok(attackContactMs('hammerPunisher')>attackContactMs('lancer'));
  assert.ok(attackContactMs('evilEye')<COMBAT_TICK_MS);
});

function scenario(allies,enemies){
  const run=newRun(365);
  const recruits=allies.map(([kind])=>recruit(run,kind));
  run.battle=createBattle({
    id:'test',seed:365,allies:recruits,healthScale:1,enemies:enemies.map(([kind])=>({kind,attack:0,health:0})),
    openingSpells:run.shop.openingSpells,
  });
  run.phase='battle';
  for(const [side,team] of [allies,enemies].entries()){
    team.forEach(([,x,y],index)=>{
      const actor=run.battle.runtime.actors[side+'-'+index];
      if(actor&&x!==undefined)actor.position={x,y};
    });
  }
  return run;
}
const live=(battle,side)=>battle.units.filter(unit=>unit.side===side&&deployed(unit));
const fireballs=count=>Array.from({length:count},(_,index)=>({id:'fire-'+index,kind:'fireball'}));

function charge(battle,attacker,target,readyAt=1){
  Object.assign(battle.runtime.actors[attacker],{phase:'windup',readyAt,targetId:target});
}

test('the opening tracks both formations in world coordinates and joins combat without a jump',()=>{
  const width=1000,home=310;
  const start=openingProjection(width,home,0);
  assert.equal(start.worldX(home,0),250);
  assert.equal(start.worldX(width-home,1),2000);
  assert.equal(start.camera,500);
  for(const t of [.25,.5,.75,1]){
    const frame=openingProjection(width,home,t);
    const left=frame.worldX(home,0),right=frame.worldX(width-home,1);
    assert.ok(Math.abs((left-250)-(2000-right))<1e-9);
    assert.equal((left+right)/2,1125);
    assert.equal(frame.camera+frame.groundOffset,1125);
    assert.ok(left-frame.camera+500>250);
  }
  const end=openingProjection(width,home,1);
  assert.equal(end.camera,1125);
  assert.equal(end.worldX(home,0)-end.camera+500,home);
});

test('twenty recruits randomly deploy sixteen, with four queued and the same reload order',()=>{
  const run=newRun(87);
  for(let i=0;i<20;i++)recruit(run,'guard');
  const saved=JSON.parse(JSON.stringify(run));
  assert.ok(startBattle(run));
  assert.ok(startBattle(saved));
  assert.deepEqual(saved.battle,run.battle);
  assert.equal(live(run.battle,0).length,FIELD_LIMIT);
  assert.equal(run.battle.reserves[0].length,4);
  const reserve=new Set(run.battle.reserves[0]);
  assert.ok(run.battle.units.filter(unit=>unit.side===0&&!unit.field).every(unit=>reserve.has(unit.id)));
  assert.notDeepEqual([...reserve],run.roster.slice(16).map(unit=>unit.id));
});

test('the first two opening deaths release one of four reserves before regular combat starts',()=>{
  const {battle}=scenario([['guard']],Array.from({length:20},()=>['orc']));
  const expected=battle.reserves[1][0];
  battle.openingSpells=fireballs(2);
  const result=simulateBattleWindow(battle,{tickLimit:0});
  assert.equal(live(result.next,1).length,15);
  assert.equal(result.next.reserves[1].length,3);
  assert.equal(result.next.recruitedDeaths[1],0);
  assert.deepEqual(result.events.find(event=>event.phase==='补员').focus,[expected]);
  assert.equal(playbackFrames(result)[0].duration,EFFECT_MS);
});

test('a summoned skeleton always enters immediately even when the side goes above sixteen',()=>{
  const {battle}=scenario([['guard']],Array.from({length:18},()=>['armoredSkeleton']));
  battle.openingSpells=fireballs(1);
  const result=simulateBattleWindow(battle,{tickLimit:0});
  assert.equal(live(result.next,1).length,18);
  assert.equal(live(result.next,1).filter(unit=>unit.temporary).length,3);
  assert.equal(result.next.reserves[1].length,2);
  assert.equal(result.next.recruitedDeaths[1],1);
  assert.ok(result.events.some(event=>event.phase==='召唤'));
});

test('a temporary skeleton dying does not pay for a reserve or enter the permanent roster',()=>{
  const run=scenario(Array.from({length:18},()=>['armoredSkeleton']),[['orc']]);
  const {battle}=run;
  const enemy=live(battle,1)[0];
  enemy.bonus=99;
  const effects=createEffects(battle,()=>{});
  effects.attack(enemy,[live(battle,0)[0]]);
  const skeleton=live(battle,0).find(unit=>unit.temporary);
  effects.attack(enemy,[skeleton]);
  const result=simulateBattleWindow(battle,{tickLimit:1});
  assert.equal(result.next.recruitedDeaths[0],1);
  assert.equal(result.next.reserves[0].length,2);
  assert.equal(result.events.filter(event=>event.phase==='补员').length,0);
  commitBattleWindow(run,result);
  assert.equal(run.roster.length,18);
});

test('opening lethal damage removes the templar and grants other deployed humans eight attack and health',()=>{
  const {battle}=scenario([['guard']],Array.from({length:18},()=>['templar']));
  battle.openingSpells=fireballs(1);
  const {next,events}=simulateBattleWindow(battle,{tickLimit:0});
  const survivors=live(next,1);
  assert.equal(survivors.length,15);
  assert.ok(survivors.every(unit=>currentAttack(unit)===10&&unit.hp===17&&maxHealth(unit)===17));
  assert.equal(next.recruitedDeaths[1],1);
  assert.equal(next.reserves[1].length,2);
  const fallen=next.units.find(unit=>unit.hp===0);
  assert.equal(fallen.field,false);
  assert.ok(events.some(event=>event.phase==='阵亡'&&event.action==='empower'));
});

test('an armored skeleton on the last tile summons before the loss check',()=>{
  const {battle}=scenario([['guard']],[['armoredSkeleton']]);
  battle.openingSpells=fireballs(1);
  const result=simulateBattleWindow(battle,{tickLimit:0});
  assert.equal(result.outcome,undefined);
  assert.equal(live(result.next,1).length,3);
});

test('a greatsword skeleton destroyed in combat leaves no copy',()=>{
  const {battle}=scenario([['guard']],[['greatswordSkeleton']]);
  battle.openingSpells=fireballs(1);
  const {next,outcome}=simulateBattleWindow(battle,{tickLimit:0});
  assert.equal(outcome,'胜利');
  assert.equal(next.units.filter(unit=>unit.kind==='greatswordSkeleton').length,1);
  assert.equal(live(next,1).length,0);
});

test('werebears and wooden shield guards have no innate armour gain on attack',()=>{
  for(const kind of ['werebear','guard']){
    const {battle}=scenario([[kind]],[['guard']]);
    const [attacker,target]=battle.units;
    attacker.bonus=7-currentAttack(attacker);
    target.shield=10;
    const events=[];
    createEffects(battle,(phase,text,focus,detail)=>events.push({phase,text,focus,...detail})).attack(attacker,[target]);
    assert.equal(attacker.shield,0);
    assert.equal(target.hp,12);
    assert.equal(target.shield,3);
    assert.equal(events[0].shieldGain,0);
  }
});

test('a Tauren death immediately summons one temporary Orc for its side',()=>{
  const {battle}=scenario([['guard']],[['tauren']]);
  battle.openingSpells=fireballs(1);
  const {next,outcome,events}=simulateBattleWindow(battle,{tickLimit:0});
  const [summoned]=live(next,1);
  assert.equal(outcome,undefined);
  assert.equal(live(next,1).length,1);
  assert.ok(hasRace(summoned.kind,'orc'));
  assert.equal(summoned.temporary,true);
  assert.deepEqual(next.recruitedDeaths,[0,1]);
  assert.deepEqual(events.find(event=>event.phase==='召唤').focus,[summoned.id]);
});

test('opened spells can end a fight before the first combat tick and replay their effect',()=>{
  const run=scenario([['guard']],[['orc']]);
  run.battle.openingSpells=fireballs(1);
  const window=simulateBattleWindow(run.battle);
  assert.equal(window.outcome,'胜利');
  assert.equal(window.next.runtime.tick,0);
  const [frame]=playbackFrames(window);
  assert.equal(window.ticks.length,1);
  assert.equal(frame.duration,EFFECT_MS);
  const defeated=actorFeedback(frame.moments).get('1-0');
  assert.equal(defeated.death,true);
  assert.equal(defeated.hit,true);
  assert.ok(commitBattleWindow(run,window));
  assert.equal(commitBattleWindow(run,window),false);
  assert.deepEqual(run.results,['胜利']);
  assert.deepEqual(window,simulateBattleWindow(run.history[0],{tickLimit:0}));
});

test('battle windows produce the same state with effects or fast-forwarded frames',()=>{
  const {battle}=scenario([['guard'],['archer'],['orc']],[['orc'],['guard']]);
  const ordinary=simulateBattleWindow(battle);
  const fast=simulateBattleWindow(JSON.parse(JSON.stringify(battle)),{captureEvents:false});
  assert.deepEqual(fast.next,ordinary.next);
  assert.equal(fast.outcome,ordinary.outcome);
  assert.equal(fast.ticks.length,0);
  assert.ok(ordinary.ticks.length);
});

test('both sides move from the same snapshot without passing through each other',()=>{
  const p=[{x:300,y:300},{x:420,y:300}];
  const v=[{x:100,y:0},{x:-100,y:0}];
  const [left,right]=resolveMovement(p,v);
  assert.equal(left.x+right.x,720);
  assert.equal(right.x-left.x,COMBAT.separation);
  assert.deepEqual(resolveMovement(p.toReversed(),v.toReversed()).toReversed(),[left,right]);
  assert.deepEqual(p,[{x:300,y:300},{x:420,y:300}]);
});

test('a werewolf gets to attack against a full opposing team',()=>{
  const run=newRun(247);
  recruit(run,'armoredSkeleton');
  recruit(run,'greatswordSkeleton');
  const wolf=recruit(run,'werewolf');
  assert.ok(startBattle(run));
  const result=simulateBattleWindow(run.battle,{captureFrames:false,tickLimit:100});
  const attacks=result.events.filter(event=>event.action==='attack'&&event.source===wolf.id);
  assert.ok(attacks.length);
});

test('a blocked wolf steps sideways around an ally and strikes the enemy after reload',()=>{
  const {battle}=scenario([['werewolf',200,300],['orc',200+COMBAT.separation,300]],[['bone',460,300]]);
  for(const unit of battle.units.slice(1))Object.assign(battle.runtime.actors[unit.id],{phase:'recover',readyAt:30});
  const [wolf,blocker,archer]=battle.units.map(unit=>unit.id);
  const actors=battle.runtime.actors;
  const first=simulateBattleWindow(battle,{tickLimit:1}).next;
  const position=first.runtime.actors[wolf].position;
  assert.ok(distance(position,actors[archer].position)>distance(actors[wolf].position,actors[archer].position));
  assert.ok(first.runtime.actors[wolf].detour.waypoints.length);
  const continued=simulateBattleWindow(JSON.parse(JSON.stringify(first)),{tickLimit:12});
  const attack=continued.events.find(event=>event.action==='attack'&&event.source===wolf);
  assert.equal(attack?.target,archer);
  for(const {state} of continued.ticks){
    const actors=state.runtime.actors;
    assert.equal(actors[wolf].targetId,archer);
    assert.ok(distance(actors[wolf].position,actors[blocker].position)>=COMBAT.separation-1e-6);
  }
});

test('a tank can advance between two allies without hopping through either',()=>{
  const {battle}=scenario(
    [['armoredOrc',302,317],['guard',375,282],['guard',375,352]],
    [['armoredSkeleton',620,317]],
  );
  for(const unit of battle.units.slice(1))Object.assign(battle.runtime.actors[unit.id],{phase:'recover',readyAt:100});
  const [tank,left,right,enemy]=battle.units.map(unit=>unit.id);
  const window=simulateBattleWindow(battle,{tickLimit:12});
  const tankPositions=window.ticks.map(({state})=>state.runtime.actors[tank].position);
  assert.ok(tankPositions.some(point=>point.x>375));
  for(const point of tankPositions){
    for(const ally of [left,right])assert.ok(distance(point,battle.runtime.actors[ally].position)>=COMBAT.separation-1e-6);
  }
  assert.ok(window.events.some(event=>event.source===tank&&event.target===enemy&&event.action==='attack'));
});

test('units with different movement and attack speeds use their own pace in combat',()=>{
  const times=[];
  for(const kind of ['werewolf','hammerPunisher']){
    const {battle}=scenario([[kind,260,320]],[['guard',650,320]]);
    const [fighter,target]=battle.units;
    battle.runtime.actors[target.id].phase='recover';
    battle.runtime.actors[target.id].readyAt=100;
    target.hp=1000;
    const {events,ticks}=simulateBattleWindow(battle,{tickLimit:36});
    const attacks=events.filter(event=>event.action==='attack'&&event.source===fighter.id);
    const pace=profile(kind);
    assert.equal(ticks[0].state.runtime.actors[fighter.id].position.x,260+pace.speed);
    assert.ok(attacks.length>=2);
    assert.equal(attacks[1].tick-attacks[0].tick,pace.windup+pace.recover);
    times.push(attacks[0].tick);
  }
  assert.ok(times[0]<times[1]);
});

test('a fighter stops to engage the enemy that is closest after both sides move into range',()=>{
  const {battle}=scenario([['werewolf',300,300]],[['armoredSkeleton',445,300],['orc',350,465]]);
  const [wolf,skeleton,orc]=battle.units.map(unit=>unit.id);
  Object.assign(battle.runtime.actors[skeleton],{phase:'recover',readyAt:30});
  const first=simulateBattleWindow(battle,{tickLimit:1}).next;
  const actors=first.runtime.actors;
  assert.ok(actors[wolf].position.x>300);
  assert.ok(distance(actors[wolf].position,actors[skeleton].position)<=profile('werewolf').range);
  assert.equal(actors[wolf].targetId,orc);
  assert.equal(actors[wolf].phase,'windup');
});

test('a ranged fighter keeps an in-range target and retargets when it leaves range',()=>{
  const {battle}=scenario([['archer',200,310]],[['templar',525,310],['orc',390,310],['page',450,450]]);
  const [archer,templar,orc,skeleton]=battle.units.map(unit=>unit.id);
  for(const unit of live(battle,1))Object.assign(battle.runtime.actors[unit.id],{phase:'recover',readyAt:40});
  const first=simulateBattleWindow(battle,{tickLimit:1}).next;
  assert.equal(first.runtime.actors[archer].targetId,orc);
  first.runtime.actors[skeleton].position={x:330,y:410};
  const locked=simulateBattleWindow(first,{tickLimit:10});
  assert.equal(locked.events.find(event=>event.source===archer)?.target,orc);
  assert.equal(locked.next.runtime.actors[archer].targetId,orc);
  assert.equal(locked.next.runtime.actors[archer].phase,'windup');
  locked.next.runtime.actors[orc].position={x:640,y:310};
  const retargeted=simulateBattleWindow(locked.next,{tickLimit:4});
  assert.equal(retargeted.events.find(event=>event.source===archer)?.target,skeleton);

  // Older saves must reproduce their original actions when a fight is replayed.
  delete battle.ruleset;
  const legacy=simulateBattleWindow(battle,{tickLimit:4});
  assert.equal(legacy.events.find(event=>event.source===archer)?.target,templar);
});

test('a lethal hit interrupts a queued strike, and the dead fighter is ignored by later hits',()=>{
  const {battle}=scenario([['orc',430,310],['archer',400,220]],[['guard',520,310]]);
  battle.units[2].hp=2;
  charge(battle,'0-0','1-0',2);
  charge(battle,'0-1','1-0',2);
  charge(battle,'1-0','0-0',2);
  const {next,events,outcome}=simulateBattleWindow(battle);
  assert.equal(outcome,'胜利');
  assert.equal(next.units[2].hp,0);
  assert.deepEqual(events.filter(event=>event.action==='attack').map(event=>event.source),['0-0']);
});

test('ranged fighters leave enough space for other fighters to pass',()=>{
  const {battle}=scenario([['bone',340,320],['orc',273,320]],[['guard',570,322]]);
  battle.units[2].hp=160;
  for(const tick of simulateBattleWindow(battle).ticks){
    const positions=Object.values(tick.state.runtime.actors).map(actor=>actor.position);
    for(let i=0;i<positions.length;i++)for(const other of positions.slice(i+1)){
      assert.ok(distance(positions[i],other)>=COMBAT.separation-1e-6);
    }
  }
  assert.ok(distance(battle.runtime.actors['0-1'].position,battle.runtime.actors['1-0'].position)>profile('orc').range);
});

test('rider extra attacks find a live enemy and use the earlier permanent kill growth',()=>{
  const run=scenario([['orcRider',450,310]],[['page',550,310],['orc',468,410],['armoredOrc',800,420]]);
  charge(run.battle,'0-0','1-0');
  const window=simulateBattleWindow(run.battle,{tickLimit:1});
  assert.deepEqual(window.events.filter(event=>event.action==='attack').map(event=>
    [event.target,event.damage,event.followUp]),[['1-0',9,undefined],['1-1',10,true]]);
  assert.equal(window.next.units.find(unit=>unit.id==='1-1').hp,0);
  assert.equal(frameMessage(playbackFrames(window)[0]).phase,'连击');
  assert.ok(commitBattleWindow(run,window));
  while(run.phase==='battle')commitBattleWindow(run,simulateBattleWindow(run.battle,{captureEvents:false}));
  assert.ok(run.roster[0].gainedAttack>=1);
  assert.equal(run.roster[0].gainedAttack,run.roster[0].gainedHealth);
});

test('poison burst kills both units through armor and resolves their deaths in the same strike',()=>{
  const {battle}=scenario([['orcRider',450,310]],[['armoredSkeleton',550,310],['orc',468,410]]);
  const [rider,target,other]=battle.units;
  Object.assign(rider,{tag:'poisonBurst',shield:50});
  Object.assign(target,{hp:100,healthBonus:88,shield:200});
  charge(battle,rider.id,target.id);
  const {next,events}=simulateBattleWindow(battle,{tickLimit:1});
  assert.deepEqual(next.units.slice(0,2).map(({hp,shield,field})=>[hp,shield,field]),[[0,0,false],[0,0,false]]);
  assert.equal(next.units[2].hp,other.hp);
  assert.deepEqual(next.recruitedDeaths,[1,1]);
  assert.deepEqual(events.filter(event=>event.action==='attack').map(event=>event.target),[target.id]);
  assert.deepEqual(events.filter(event=>event.action==='death').map(event=>event.focus[0]),[rider.id,target.id]);
  assert.equal(live(next,1).filter(unit=>unit.temporary).length,3);
});

test('a canceled attack keeps poison burst available and an even-round draw awards a removal tag',()=>{
  const run=scenario([['soldier',450,310]],[['orc',750,310]]);
  run.stage=1;
  const {battle}=run;
  const [attacker,target]=battle.units;
  attacker.tag='poisonBurst';
  charge(battle,attacker.id,target.id);
  const missed=simulateBattleWindow(battle,{tickLimit:1});
  assert.ok(missed.next.units.every(deployed));
  assert.equal(missed.events.some(event=>event.action==='attack'),false);
  assert.ok(commitBattleWindow(run,missed));
  assert.equal(tagCount(run.tagInventory,'remove'),0);

  missed.next.runtime.actors[target.id].position={x:530,y:310};
  charge(missed.next,attacker.id,target.id,2);
  const strike=simulateBattleWindow(missed.next,{tickLimit:1});
  assert.equal(strike.outcome,'平局');
  assert.equal(strike.next.units.some(deployed),false);
  assert.ok(commitBattleWindow(run,strike));
  assert.equal(tagCount(run.tagInventory,'remove'),1);
  assert.equal(commitBattleWindow(run,strike),false);
  assert.equal(tagCount(run.tagInventory,'remove'),1);
});

test('a triple strike hits the nearest additional enemies before the rider finds another target',()=>{
  const {battle}=scenario([['orcRider',450,310]],[
    ['page',550,310],['templar',450,200],['page',450,398],['page',355,310],['axeman',800,310],
  ]);
  const rider=battle.units[0];
  rider.tag='triple';
  battle.units[2].hp=3;
  charge(battle,rider.id,'1-0');
  const window=simulateBattleWindow(battle,{tickLimit:1});
  const attacks=window.events.filter(event=>event.action==='attack');
  const [primary]=attacks;
  assert.deepEqual(attacks.map(hit=>hit.target),['1-0','1-2','1-3','1-1']);
  assert.ok(attacks.slice(0,3).every(hit=>hit.attackId===primary.attackId&&hit.damage===9));
  assert.equal(window.next.units[0].bonus,4);
  assert.equal(actorFeedback(window.events).get(rider.id).attack,true);
  assert.equal(attacks.at(-1).followUp,true);
  assert.equal(attacks.at(-1).damage,12);
});

test('triple rider hits use one snapshot, followed by an independent single strike with kill growth',()=>{
  const {battle}=scenario([['orcRider',450,310]],[
    ['page',550,310],['guard',450,210],['orc',450,410],
  ]);
  battle.units[0].tag='triple';
  charge(battle,'0-0','1-0');
  const window=simulateBattleWindow(battle,{tickLimit:1});
  const attacks=window.events.filter(event=>event.action==='attack');
  assert.equal(new Set(attacks.slice(0,3).map(event=>event.target)).size,3);
  assert.equal(new Set(attacks.slice(0,3).map(event=>event.attackId)).size,1);
  assert.deepEqual(attacks.map(event=>event.damage),[9,9,9,10]);
  assert.equal(attacks.at(-1).followUp,true);
  assert.notEqual(attacks.at(-1).target,'1-0');
  assert.notEqual(attacks.at(-1).attackId,attacks[0].attackId);
});

test('battle statistics replay saved windows and count capped damage, multi-target swings, and follow-ups',()=>{
  const run=scenario([['orcRider',450,310]],[
    ['page',550,310],['guard',450,210],['orc',450,410],
  ]);
  const {battle}=run;
  battle.units[0].tag='triple';
  battle.units[1].shield=2;
  charge(battle,'0-0','1-0');
  let dealt=0,swings=0;
  while(run.phase==='battle'){
    const first=!run.history.length;
    const window=simulateBattleWindow(run.battle,{captureFrames:false,tickLimit:first?1:undefined});
    const hits=window.events.filter(event=>event.action==='attack'&&event.source==='0-0');
    if(first){
      assert.equal(hits[0].damage,9);
      assert.equal(hits[0].shieldLost+hits[0].healthLost,5);
      assert.equal(hits.length,4);
      assert.equal(new Set(hits.map(event=>event.attackId)).size,2);
    }
    dealt+=hits.reduce((total,event)=>total+event.shieldLost+event.healthLost,0);
    swings+=new Set(hits.map(event=>event.attackId)).size;
    assert.ok(commitBattleWindow(run,window));
  }
  assert.ok(run.history.length>1);
  const saved=JSON.parse(JSON.stringify(run));
  const before=structuredClone(saved);
  const [allies,enemies]=battleStatistics(saved.history,saved.battle);
  assert.equal(allies[0].damageDealt,dealt);
  assert.equal(allies[0].attacks,swings);
  assert.equal(enemies[0].damageTaken,5);
  assert.equal(enemies.reduce((sum,row)=>sum+row.damageTaken,0),dealt);
  assert.deepEqual(saved,before);
});

test('battle statistics include opening spells and count poison only against the target',()=>{
  const opening=scenario([['guard']],[['armoredSkeleton']]);
  opening.battle.openingSpells=fireballs(1);
  opening.battle.units[1].shield=4;
  const fire=simulateBattleWindow(opening.battle,{tickLimit:0,captureFrames:false});
  const [allies,enemies]=battleStatistics([opening.battle],fire.next);
  assert.equal(allies[0].damageDealt,0);
  assert.equal(allies[0].attacks,0);
  assert.equal(enemies[0].damageTaken,16);
  assert.equal(enemies.filter(row=>row.unit.temporary).length,3);

  const poison=scenario([['orc',450,310]],[['guard',550,310]]).battle;
  poison.units[0].tag='poisonBurst';
  poison.units[1].shield=4;
  charge(poison,'0-0','1-0');
  const burst=simulateBattleWindow(poison,{tickLimit:1,captureFrames:false});
  const [[source],[victim]]=battleStatistics([poison],burst.next);
  assert.equal(source.damageDealt,16);
  assert.equal(source.damageTaken,0);
  assert.equal(source.attacks,1);
  assert.equal(victim.damageTaken,16);
});

test('shield and lifesteal use full damage after armor and overkill, with healing capped at max health',()=>{
  for(const [tag,hp,shield,healing] of [['shield',5,40,0],['lifesteal',5,0,40],['lifesteal',92,0,8]]){
    const {battle}=scenario([['werewolf',450,310]],[['werebear',550,310]]);
    const [attacker,target]=battle.units;
    Object.assign(attacker,{tag,hp,healthBonus:92,bonus:37});
    Object.assign(target,{hp:14,shield:10});
    charge(battle,attacker.id,target.id);
    const window=simulateBattleWindow(battle,{tickLimit:1});
    const hit=window.events.find(event=>event.action==='attack');
    assert.deepEqual([hit.damage,hit.shieldLost,hit.healthLost,hit.shieldGain,hit.healing],[40,10,14,shield,healing]);
    assert.deepEqual([window.next.units[0].hp,window.next.units[0].shield],[hp+healing,shield]);
    assert.equal(actorFeedback(window.events).get(attacker.id).healing,healing);
  }
});

test('clones deploy after the originals, retain their birth stats and do not contribute to reserve deaths',()=>{
  const run=newRun(87);
  for(let index=0;index<17;index++)recruit(run,'werewolf',3,4);
  const plan={
    id:'clones',seed:87,allies:run.roster,enemies:[{kind:'orc',attack:50,health:50}],openingSpells:[],
  };
  const initial=createBattle(plan);
  const reserve=initial.reserves[0][0],first=initial.units.filter(unit=>unit.side===0&&unit.field).slice(0,2);
  const taggedIds=[...first.map(unit=>unit.id),reserve];
  for(const unit of run.roster.filter(unit=>taggedIds.includes(unit.id))){
    unit.tag='clone';
    unit.startingArmor=2;
  }
  const battle=createBattle(plan);
  const clones=battle.units.filter(unit=>unit.cloneOf);
  assert.equal(live(battle,0).length,FIELD_LIMIT+2);
  assert.equal(clones.length,2);
  assert.ok(clones.every(clone=>clone.temporary&&!clone.tag&&clone.shield===2&&currentAttack(clone)===6&&clone.hp===36));
  assert.ok(!clones.some(clone=>clone.cloneOf===reserve));

  const guard=battle.units.find(unit=>unit.side===1);
  const effects=createEffects(battle,()=>{});
  effects.attack(guard,[clones[0]]);
  assert.equal(battle.recruitedDeaths[0],0);
  effects.attack(guard,first.map(unit=>battle.units.find(part=>part.id===unit.id)));
  const result=simulateBattleWindow(battle,{tickLimit:1});
  assert.equal(result.next.reserves[0].length,0);
  assert.equal(result.next.units.filter(unit=>unit.cloneOf===reserve).length,1);
  assert.ok(result.events.some(event=>event.phase==='召唤'&&event.source===reserve));
  const replay=simulateBattleWindow(battle,{tickLimit:1,captureEvents:false});
  assert.deepEqual(replay.next,result.next);
});

test('a team-tagged death applies max-health growth before the unit summons its temporary allies',()=>{
  const {battle}=scenario([['armoredSkeleton'],['werewolf']],[['orc']]);
  const [tagged,ally,enemy]=battle.units;
  Object.assign(tagged,{tag:'team',hp:1,healthBonus:30,battleHealthBonus:5,shield:1});
  ally.hp=4;
  const events=[];
  const effects=createEffects(battle,(phase,text,focus,detail)=>events.push({phase,text,focus,...detail}));
  effects.attack(enemy,[tagged]);
  assert.equal(currentAttack(ally),5);
  assert.equal(maxHealth(ally),10);
  assert.equal(ally.hp,6);
  assert.equal(ally.bonus,0);
  assert.deepEqual(battle.units.filter(unit=>unit.temporary).map(currentAttack),[1,1,1]);
  const growth=events.findIndex(event=>event.value==='+2/+2');
  assert.ok(growth>=0&&growth<events.findIndex(event=>event.phase==='召唤'));
});

test('new battles triple base health, death buffs and summons while keeping attack gains comparable',()=>{
  const run=newRun(98);
  recruit(run,'armoredSkeleton',0,8).tag='team';
  const survivor=recruit(run,'guard',0,2);
  assert.ok(startBattle(run));
  const battle=run.battle;
  const [skeleton,guard,...opponents]=battle.units;
  assert.equal(maxHealth(skeleton),60);
  assert.equal(maxHealth(guard),42);
  assert.equal(guard.hp,42);
  assert.equal(maxHealth(opponents[0]),24);
  const enemy=opponents[0];
  enemy.bonus=60;
  const effects=createEffects(battle,()=>{});
  effects.attack(enemy,[skeleton]);
  assert.equal(guard.hp,45);
  assert.equal(maxHealth(guard),45);
  assert.equal(currentAttack(guard),3);
  assert.equal(survivor.gainedHealth,2);
  const summons=battle.units.filter(unit=>unit.temporary);
  assert.equal(summons.length,3);
  assert.ok(summons.every(unit=>unit.hp===9&&maxHealth(unit)===9));
});

test('simultaneous strikes and movement share one fixed playback beat',()=>{
  const {battle}=scenario([
    ['archer',385,210],['archer',400,280],['guard',255,529],
  ],[
    ['guard',493,302],['bone',484,160],['orc',780,522],
  ]);
  charge(battle,'0-0','1-0');
  charge(battle,'0-1','1-0');
  charge(battle,'1-1','0-0');
  const result=simulateBattleWindow(battle);
  const frames=playbackFrames(result),frame=frames[0];
  assert.deepEqual(frame.moments.filter(event=>event.action==='attack').map(event=>event.source),['1-1','0-0','0-1']);
  assert.ok(frame.moments.some(event=>event.phase==='移动'));
  assert.equal(frame.duration,COMBAT_TICK_MS);
  assert.deepEqual(frameMessage(frame),{phase:'攻击',text:'3 名单位出手。'});
  assert.equal(actorFeedback(frame.moments).get('1-0').damage,6);
  assert.deepEqual(frames.flatMap(frame=>frame.moments),result.events);
});

test('each active skeleton archer gains four attack for each allied undead death',()=>{
  const {battle}=scenario([['bone'],['bone'],['page'],['page'],['king'],['guard'],['greatswordSkeleton']],[['orc']]);
  const [archer,other,first,second,king,human,reserve,enemy]=battle.units;
  reserve.field=false;
  delete battle.runtime.actors[reserve.id];
  battle.reserves[0].push(reserve.id);
  const effects=createEffects(battle,()=>{});
  effects.attack(enemy,[first]);
  effects.attack(enemy,[second]);
  assert.deepEqual([archer,other,king,reserve,human,enemy].map(currentAttack),[10,10,3,3,2,3]);
  assert.deepEqual([first,second].map(currentAttack),[1,1]);
});

test('fel deaths grow surviving allies, trigger the archer and award one saved tag once',()=>{
  const run=scenario([['felSquire'],['felGuard'],['bone'],['guard']],[['orc']]);
  const {battle}=run;
  const [squire,felGuard,archer,reserve,enemy]=battle.units;
  reserve.field=false;
  delete battle.runtime.actors[reserve.id];
  battle.reserves[0].push(reserve.id);
  enemy.bonus=40;
  const effects=createEffects(battle,()=>{});
  effects.attack(enemy,[squire,felGuard]);
  assert.deepEqual([archer,reserve,enemy].map(currentAttack),[13,5,43]);
  assert.deepEqual([archer,reserve,enemy].map(maxHealth),[10,15,10]);
  assert.equal(tagCount(run.tagInventory),0);
  assert.equal(battle.tagRewards.length,1);
  const [reward]=battle.tagRewards;

  enemy.hp=0;
  const settled=simulateBattleWindow(JSON.parse(JSON.stringify(battle)));
  assert.equal(settled.outcome,'胜利');
  assert.ok(commitBattleWindow(run,settled));
  assert.equal(tagCount(run.tagInventory,reward),1);
  assert.equal(commitBattleWindow(run,settled),false);
  assert.equal(tagCount(run.tagInventory),1);
  assert.equal(run.roster.find(unit=>unit.id===archer.id).gainedAttack,0);
});

test('the adventure can progress seven times with one grant per shop and three even-round removal marks',()=>{
  const run=newRun(5);
  for(let index=0;index<12;index++)recruit(run,'archer',100,200);
  for(let stage=0;stage<7;stage++){
    assert.equal(run.stage,stage);
    assert.equal(run.shop.paidSpins,0);
    assert.ok(resolveSpin(run));
    assert.ok(startBattle(run));
    while(run.phase==='battle')commitBattleWindow(run,simulateBattleWindow(run.battle,{captureEvents:false}));
    assert.equal(run.results.at(-1),'胜利');
    const prior=run.gold;
    advance(run);
    if(stage<6){
      assert.equal(run.phase,'shop');
      assert.equal(run.gold-prior,[8,10,12,14,16,18][stage]);
    }
  }
  assert.equal(run.phase,'end');
  assert.equal(tagCount(run.tagInventory,'remove'),1);
  assert.equal(tagCount(run.tagInventory,'midasBomb'),1);
  assert.equal(tagCount(run.tagInventory,'midas'),1);
});

test('opening camera waits for the charge, follows the line and eases to rest',()=>{
  const at=ms=>openingProjection(1000,310,ms/ARENA_APPROACH_MS);
  const screen=ms=>at(ms).worldX(310,0)-at(ms).camera+500;
  assert.equal(at(90).camera,500);
  assert.ok(screen(90)>285);
  assert.ok(at(220).camera>500);
  assert.ok(at(300).camera-at(250).camera>at(150).camera-at(100).camera);
  const end=ARENA_APPROACH_MS;
  assert.ok(at(end).camera-at(end-50).camera<6);
  for(let ms=10;ms<=end;ms+=10){
    assert.ok(at(ms).camera>=at(ms-10).camera);
    assert.ok(screen(ms)>=250&&screen(ms)<400);
  }
});
