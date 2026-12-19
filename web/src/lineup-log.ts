import type {Run} from './engine.ts';
import {FIELD_LIMIT,type Unit} from './battle/model.ts';
import {currentAttack,unscaledMaxHealth} from './battle/unit-state.ts';
import type {StoredSoul} from './shop/model.ts';
import {LAMP_CAPACITY,hasRace,canEnterLamp,units,type Kind} from './data.ts';
import {normalizeAppliedTag,type RecordedAppliedTag} from './magic-tags.ts';

export {BATTLE_RULESET} from './battle/model.ts';
const outcomes={胜利:'win',落败:'loss',平局:'draw'} as const;
const ruleset1Attack:Partial<Record<Kind,number>>={armoredOrc:3,orcRider:3};

export type LineupUnit = {
  lamp?:StoredSoul[];
  id:string;kind:Kind;atk:number;hp:number;armor:number;tag?:RecordedAppliedTag;cloneOf?:string;
};
export type Lineup = {undeadAura?:number;starters:LineupUnit[];reserves:LineupUnit[]};
export type LineupRecord = {
  battleId:string;runId:string;round:number;seed:number;ruleset:number;startedAt:number;fireballs:number;
  lineup:Lineup;
  result:null|'win'|'loss'|'draw';ticks:number|null;
};

const unitIdPattern=/^0-\d+(?:-clone)?$/;
// Previous archives contain individual counters. Validate them only when reading old records.
const unitFields=new Set(['id','kind','atk','hp','armor','tag','cloneOf','lamp','dirgeSummons']);
const soulFields=new Set(['kind','gainedAttack','gainedHealth','startingArmor','tag','dirgeSummons']);
const count=(n:unknown)=>typeof n==='number'&&Number.isSafeInteger(n)&&n>=0;

function validLamp(kind:Kind,lamp:unknown):boolean{
  if(lamp===undefined)return true;
  if(kind!=='soulWarden'||!Array.isArray(lamp)||lamp.length>LAMP_CAPACITY)return false;
  return lamp.every(s=>s&&typeof s==='object'&&Object.keys(s).every(key=>soulFields.has(key))&&
    typeof s.kind==='string'&&Object.hasOwn(units,s.kind)&&canEnterLamp(s.kind)&&
    (s.dirgeSummons===undefined||(s.kind==='dirgeBanshee'&&count(s.dirgeSummons)))&&
    [s.gainedAttack,s.gainedHealth,s.startingArmor].every(count)&&
    (s.tag===undefined||(s.tag!=='lock'&&normalizeAppliedTag(s.tag)===s.tag)));
}

// Keep local names and placement data out of the playtest archive.
function snapshotSoul(soul:StoredSoul):StoredSoul{
  const {kind,gainedAttack,gainedHealth,startingArmor,tag}=soul;
  return {kind,gainedAttack,gainedHealth,startingArmor,...(tag&&tag!=='lock'?{tag}:{})};
}

function isLineupUnit(value:unknown):value is LineupUnit{
  if(!value||typeof value!=='object')return false;
  const unit=value as Partial<Omit<LineupUnit,'tag'>>&{tag?:unknown;dirgeSummons?:unknown};
  return Object.keys(unit).every(key=>unitFields.has(key))&&typeof unit.id==='string'&&unitIdPattern.test(unit.id)&&
    typeof unit.kind==='string'&&Object.hasOwn(units,unit.kind)&&
    validLamp(unit.kind,unit.lamp)&&
    (unit.dirgeSummons===undefined||(unit.kind==='dirgeBanshee'&&count(unit.dirgeSummons)))&&
    [unit.atk,unit.armor].every(stat=>typeof stat==='number'&&Number.isSafeInteger(stat)&&stat>=0)&&
    typeof unit.hp==='number'&&Number.isSafeInteger(unit.hp)&&unit.hp>0&&
    (unit.tag===undefined||normalizeAppliedTag(unit.tag)!==undefined)&&
    (unit.cloneOf===undefined||(typeof unit.cloneOf==='string'&&unit.id===unit.cloneOf+'-clone'&&unit.tag===undefined));
}

export function isLineup(value:unknown):value is Lineup{
  if(!value||typeof value!=='object')return false;
  const {starters,reserves,undeadAura=0}=value as Partial<Lineup>;
  if(!Array.isArray(starters)||!starters.length||starters.length>2*FIELD_LIMIT||!Array.isArray(reserves)||
    !starters.every(isLineupUnit)||!reserves.every(isLineupUnit))return false;
  const roster=[...starters,...reserves];
  if(!count(undeadAura)||roster.some(u=>hasRace(u.kind,'undead')&&u.atk<undeadAura))return false;
  return new Set(roster.map(unit=>unit.id)).size===roster.length;
}

function snapshot(unit:Unit,ruleset:number):LineupUnit{
  const oldBase=ruleset===1?ruleset1Attack[unit.kind]:undefined;
  const attack=oldBase===undefined?currentAttack(unit):oldBase+unit.bonus+(unit.battleAttackBonus??0);
  return {
    ...(unit.lamp?.length?{lamp:unit.lamp.map(snapshotSoul)}:{}),
    id:unit.id,kind:unit.kind,atk:attack,hp:unscaledMaxHealth(unit),armor:unit.shield,
    ...(unit.tag&&unit.tag!=='lock'?{tag:unit.tag}:{}),...(unit.cloneOf?{cloneOf:unit.cloneOf}:{}),
  };
}

export function captureLineup(run:Run):LineupRecord|undefined{
  const {battle,lineupRunId}=run;
  if(!battle?.lineupLog||!lineupRunId)return;
  const opening=run.history[0]??battle;
  if(opening.id!==battle.id||opening.runtime.tick!==0||opening.openingResolved)return;

  const allies=opening.units.filter(unit=>unit.side===0);
  const byId=new Map(allies.map(unit=>[unit.id,unit]));
  const outcome=run.results[run.stage];
  const ruleset=battle.lineupLog.ruleset??1;
  return {
    battleId:battle.lineupLog.id,runId:lineupRunId,round:run.stage+1,seed:run.seed,
    ruleset,startedAt:battle.lineupLog.startedAt,fireballs:opening.openingSpells.length,
    lineup:{
      ...(opening.undeadAura?.[0]?{undeadAura:opening.undeadAura[0]}:{}),
      starters:allies.filter(unit=>unit.field).map(unit=>snapshot(unit,ruleset)),
      reserves:opening.reserves[0].map(id=>snapshot(byId.get(id)!,ruleset)),
    },
    result:outcome?outcomes[outcome]:null,
    ticks:outcome?battle.runtime.tick:null,
  };
}
