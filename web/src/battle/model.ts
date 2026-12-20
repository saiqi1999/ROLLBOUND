import type {Kind} from '../data.ts';
import type {Lineup} from '../lineup-log.ts';
import type {AppliedTag,TagId} from '../magic-tags.ts';
import type {OpeningSpell,StoredSoul,UnitInstance} from '../shop/model.ts';

export type Point = {x:number;y:number};
export type Side = 0|1;
export type Outcome = '胜利'|'落败'|'平局';
export type Unit = {
  id:string;kind:Kind;side:Side;hp:number;shield:number;bonus:number;healthBonus:number;field:boolean;
  battleAttackBonus?:number;battleHealthBonus?:number;healthScale?:number;temporary?:true;tag?:AppliedTag;cloneOf?:string;personalName?:string;
  necromancerSacrifices?:number;
  lamp?:StoredSoul[];undeadAura?:number;spellbladeActivations?:number;
};

export type Actor = {
  position:Point;
  facing:1|-1;
  phase:'ready'|'approach'|'windup'|'recover'|'dead';
  readyAt:number;
  targetId?:string;
  blockedTicks?:number;
  detour?:{waypoints:Point[];retryAt:number};
};
export type CombatRuntime = {
  tick:number;
  rng:number;
  effectRandom:{rng:number};
  actors:Record<string,Actor>;
};

export type BattlePlan = {
  stage?:number;
  undeadAura?:number;recordedAllies?:boolean;
  id:string;
  seed:number;
  allies:UnitInstance[];
  enemies:{kind:Kind;attack:number;health:number}[]|Lineup;
  openingSpells:OpeningSpell[];
  healthScale?:number;
};
export type Battle = {
  stage:number;
  undeadAura:[number,number];
  id:string;
  ruleset?:number;
  lineupLog?:{id:string;startedAt:number;ruleset?:number};
  units:Unit[];
  reserves:[string[],string[]];
  recruitedDeaths:[number,number];
  tagRewards?:TagId[];
  roundRemovalReward?:true;
  graveGold?:number;
  pactStrengthReward?:number;
  openingResolved:boolean;
  openingSpells:OpeningSpell[];
  runtime:CombatRuntime;
};

type Phase = '召唤'|'补员'|'法术'|'移动'|'攻击'|'阵亡';
export type Moment = {
  phase:Phase;text:string;focus:string[];tick:number;
  action?:'attack'|'death'|'empower';spell?:'fireball';
  source?:string;target?:string;value?:string;valueTargets?:string[];followUp?:true;
  attackId?:string;damage?:number;shieldLost?:number;healthLost?:number;shieldGain?:number;healing?:number;
};
export type RecordMoment = (
  phase:Phase,text:string,focus?:string[],
  detail?:Omit<Moment,'phase'|'text'|'focus'|'tick'>,
)=>void;
export type CombatTick = {state:Battle;from:number;until:number;opening?:true};
export type BattleWindow = {
  startTick:number;startedAfterOpening:boolean;next:Battle;events:Moment[];ticks:CombatTick[];outcome?:Outcome;
};

export const BATTLE_RULESET=5;
export const FIELD_LIMIT=16;
export const DEATHS_PER_REINFORCEMENT=2;
export const COMBAT = {
  width:1000,
  height:640,
  separation:31,
  fieldMargin:31,
  ticksPerWindow:10,
  maxTicks:1000,
} as const;

const ranged=374;
// Speed is battlefield units per tick. Interval includes both windup and recovery.
const pace=(speed:number,interval:number,windup:number,range=112)=>({speed,range,windup,recover:interval-windup});
const profiles:Record<Kind,ReturnType<typeof pace>>={
  guard:pace(54,10,2),
  archer:pace(60,9,3,ranged),
  woodlandArbalist:pace(55,10,3,ranged),ivoryHussar:pace(80,9,2),
  luteMinstrel:pace(53,11,3,ranged),violetWitch:pace(48,11,3,ranged),
  dirgeBanshee:pace(64,11,3,ranged),starJelly:pace(47,11,3,ranged),plumeDuelist:pace(68,8,2),fieldDrummer:pace(55,10,2),lampKeeper:pace(52,11,3,ranged),codexSister:pace(52,11,3,ranged),matchlockGunner:pace(52,12,3,ranged),twinKnives:pace(78,7,2),
  headlessKnight:pace(61,11,3,ranged),graveDigger:pace(54,10,2),soulWarden:pace(47,11,3),
  medic:pace(47,11,3,ranged),
  soldier:pace(64,9,2),
  swordsman:pace(72,8,2),
  axeman:pace(46,11,3),
  lancer:pace(62,10,2,154),
  templar:pace(48,11,3),
  wizard:pace(43,12,4,ranged),
  spellblade:pace(68,8,2),

  king:pace(41,13,4,ranged),
  page:pace(66,8,2),
  bone:pace(54,10,3,ranged),
  armoredSkeleton:pace(44,12,3),
  greatswordSkeleton:pace(47,12,4),
  cursedSkull:pace(78,9,2),

  orc:pace(60,9,2),
  armoredOrc:pace(44,11,3),
  firePot:pace(56,11,3,ranged),boneJavelin:pace(59,10,3,ranged),tuskBrawler:pace(64,10,3),
  tauren:pace(43,12,3),
  orcRider:pace(79,10,2),
  eliteOrc:pace(55,9,2),
  werebear:pace(45,12,3),
  werewolf:pace(81,7,2),
  warlock:pace(46,12,4,ranged),
  felSquire:pace(57,9,2),
  felGuard:pace(45,11,3),
  felKnight:pace(70,10,3),

  hellbat:pace(82,8,2),
  hellhound:pace(78,7,2),
  demonArcher:pace(56,9,3,ranged),
  demonImp:pace(74,8,2),
  tridentGuard:pace(53,10,3),
  hammerPunisher:pace(42,12,4),
  hellSlime:pace(40,10,2),
  succubusReaper:pace(64,8,2),
  flailBearer:pace(50,11,3),
  twinbladeLord:pace(67,7,2),
  bloodMouth:pace(65,10,2),
  flameGolem:pace(38,12,4),
  fleshImp:pace(70,8,2),

  slime:pace(36,11,2),
  bat:pace(84,8,2),
  evilEye:pace(56,10,3),
};

export function profile(kind:Kind){
  return profiles[kind];
}

export function isRanged(kind:Kind){
  return profiles[kind].range===ranged;
}

export function createCombat(seed:number):CombatRuntime{
  return {tick:0,rng:(seed^0xb28e8d6b)>>>0,effectRandom:{rng:(seed^0x92dbf76b)>>>0},actors:{}};
}
