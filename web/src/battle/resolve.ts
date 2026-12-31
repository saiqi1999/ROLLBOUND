import published from '../tabletop/mix.json' with {type:'json'};
import {arrange,type Formation} from './formation.ts';
import {applyAura} from '../summons.ts';
import {hasRace,units} from '../data.ts';
import {capStat,HEALTH_MULTIPLIER} from '../health.ts';
import {normalizeAppliedTag} from '../magic-tags.ts';
import {assignEnemyNames,unitNames} from '../unit-names.ts';
import {advanceCombatTick,deployUnit} from './combat.ts';
import {createEffects,empowerSummon} from './effects.ts';
import {
  BATTLE_RULESET,COMBAT,createCombat,DEATHS_PER_REINFORCEMENT,FIELD_LIMIT,
  type Battle,type BattlePlan,type BattleWindow,type Outcome,type RecordMoment,type Unit,
} from './model.ts';
import {shuffle} from './random.ts';
import {deployed,makeUnit} from './unit-state.ts';

function deployClones(battle:Battle,originals:Unit[],recorded?:boolean[]){
  const clones:Unit[]=[];
  for(const original of originals){
    if(original.tag!=='clone')continue;
    const {tag,...stats}=original;
    const clone:Unit={...stats,id:original.id+'-clone',temporary:true,cloneOf:original.id};
    battle.units.push(clone);
    deployUnit(battle,clone);
    // Mirrors store the shared aura, but recreate each clone from its unbuffed original.
    empowerSummon(battle,clone,recorded?.[clone.side]);
    clones.push(clone);
  }
  return clones;
}

function recordClones(clones:Unit[],record:RecordMoment){
  for(const clone of clones){
    const label=(clone.side?'敌方':'我方')+unitNames(clone).label;
    record('召唤',label+'召唤一个分身。',[clone.id],{
      action:'empower',source:clone.cloneOf,value:'分身',valueTargets:[clone.id],
    });
  }
}

export function createBattle(plan:BattlePlan,formation:Formation=published.staging.formation):Battle{
  const healthScale=plan.healthScale??HEALTH_MULTIPLIER;
  const friendly=plan.undeadAura??0;
  const allies=plan.allies.map(ally=>{
    const {id,kind,gainedAttack,gainedHealth,startingArmor,tag,personalName,necromancerSacrifices,spellbladeActivations}=ally;
    const unit=makeUnit(id,kind,0,gainedAttack,gainedHealth,healthScale);
    unit.shield=capStat(startingArmor);
    if(personalName)unit.personalName=personalName;
    if(necromancerSacrifices)unit.necromancerSacrifices=necromancerSacrifices;
    if(ally.lamp)unit.lamp=structuredClone(ally.lamp);
    applyAura(unit,friendly);
    if(spellbladeActivations)unit.spellbladeActivations=spellbladeActivations;
    if(tag)unit.tag=tag;
    return unit;
  });
  const opposition=plan.enemies;
  const mirror=Array.isArray(opposition)?undefined:opposition;
  const hostile=mirror?.undeadAura??0;
  const enemies=Array.isArray(opposition)?
    opposition.map(({kind,attack,health},index)=>makeUnit('1-'+index,kind,1,attack,health,healthScale)):
    [...opposition.starters,...opposition.reserves].map(({kind,atk,hp,armor,tag,lamp},index)=>{
      const unit=makeUnit('1-'+index,kind,1,atk-units[kind].atk-(hasRace(kind,'undead')?hostile:0),hp-units[kind].hp,healthScale);
      unit.shield=capStat(armor);
      if(lamp)unit.lamp=structuredClone(lamp);
      applyAura(unit,hostile);
      const equippedTag=normalizeAppliedTag(tag);
      if(equippedTag)unit.tag=equippedTag;
      return unit;
    });
  assignEnemyNames(enemies);
  const battle:Battle={
    stage:plan.stage??0,undeadAura:[friendly,hostile],id:plan.id,ruleset:BATTLE_RULESET,units:[...allies,...enemies],reserves:[[],[]],recruitedDeaths:[0,0],
    openingResolved:false,openingSpells:structuredClone(plan.openingSpells),runtime:createCombat(plan.seed),
  };
  const groups=[allies,enemies];
  for(const side of [0,1] as const){
    const random={rng:(plan.seed^Math.imul(side+1,0x2ba9d777))>>>0};
    const snapshot=side===1?mirror:undefined;
    const order=snapshot?groups[side]:shuffle(groups[side].slice(),random);
    const starters=snapshot?snapshot.starters.length:FIELD_LIMIT;
    for(const unit of order.slice(0,starters))deployUnit(battle,unit);
    battle.reserves[side]=order.slice(starters).map(unit=>unit.id);
  }
  deployClones(battle,battle.units.filter(deployed),[!!plan.recordedAllies,!!mirror?.undeadAura]);
  arrange(battle,formation);
  return battle;
}

function deployReinforcements(battle:Battle,byId:Map<string,Unit>,record:RecordMoment,enterCombat:(units:Unit[])=>void){
  for(const side of [0,1] as const){
    const qualified=Math.floor(battle.recruitedDeaths[side]/DEATHS_PER_REINFORCEMENT);
    battle.recruitedDeaths[side]%=DEATHS_PER_REINFORCEMENT;
    const arriving=battle.reserves[side].splice(0,qualified);
    if(!arriving.length)continue;
    const originals=arriving.map(id=>byId.get(id)!);
    for(const unit of originals)deployUnit(battle,unit);
    record('补员',(side?'敌方':'我方')+'候补入场 '+originals.map(unit=>unitNames(unit).label).join('、')+'。',arriving);
    const clones=deployClones(battle,originals);
    recordClones(clones,record);
    enterCombat([...originals,...clones]);
  }
}

function fieldOutcome(battle:Battle):Outcome|undefined{
  const allies=battle.units.some(unit=>unit.side===0&&deployed(unit));
  const enemies=battle.units.some(unit=>unit.side===1&&deployed(unit));
  if(!allies)return enemies?'落败':'平局';
  if(!enemies)return '胜利';
  if(battle.runtime.tick>=COMBAT.maxTicks)return '平局';
}

export function simulateBattleWindow(start:Battle,{
  captureEvents=true,captureFrames=captureEvents,tickLimit=COMBAT.ticksPerWindow,
}:{captureEvents?:boolean;captureFrames?:boolean;tickLimit?:number}={}):BattleWindow{
  const battle=structuredClone(start),events:BattleWindow['events']=[],ticks:BattleWindow['ticks']=[];
  const byId=new Map(battle.units.map(unit=>[unit.id,unit]));
  const record:RecordMoment=(phase,text,focus=[],detail={})=>{
    if(captureEvents)events.push({phase,text,focus,tick:battle.runtime.tick,...detail});
  };
  const effects=createEffects(battle,record);
  if(!battle.openingResolved){
    battle.openingResolved=true;
    recordClones(battle.units.filter(unit=>unit.cloneOf),record);
    effects.enterCombat(battle.units.filter(deployed));
    for(const spell of battle.openingSpells){
      effects.fireball(spell.id);
      deployReinforcements(battle,byId,record,effects.enterCombat);
    }
    battle.openingSpells=[];
    if(captureFrames&&events.length)ticks.push({state:structuredClone(battle),from:0,until:events.length,opening:true});
  }

  let outcome=fieldOutcome(battle);
  for(let i=0;i<tickLimit&&!outcome;i++){
    const from=events.length;
    advanceCombatTick(battle,{
      motion:()=>record('移动','单位正在接近目标。'),
      attack:effects.attack,
    });
    deployReinforcements(battle,byId,record,effects.enterCombat);
    if(captureFrames)ticks.push({state:structuredClone(battle),from,until:events.length});
    outcome=fieldOutcome(battle);
  }
  return {startTick:start.runtime.tick,startedAfterOpening:start.openingResolved,next:battle,events,ticks,outcome};
}

export function replayBattleWindow(start:Battle,end:Battle,captureFrames=true){
  return simulateBattleWindow(start,{captureFrames,tickLimit:end.runtime.tick-start.runtime.tick});
}
