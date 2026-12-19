import {capStat,maxBaseHealth,MAX_STAT} from '../health.ts';
import {chargeLimit,units,type Kind,type Race,type Offer,type ShopSpellKind} from '../data.ts';
import type {AppliedTag,TagId} from '../magic-tags.ts';

export type UnitInstance = {
  id:string;kind:Kind;gainedAttack:number;gainedHealth:number;startingArmor:number;tag?:AppliedTag;personalName?:string;
  necromancerSacrifices?:number;spellbladeActivations?:number;fleshImpTagCopyStage?:number;
  lamp?:StoredSoul[];charge?:number;undeadAura?:number;lockedSlot?:number;
};
// Stored units have no live identity or claim on a locked wheel slot.
export type StoredSoul=Omit<UnitInstance,'id'|'lockedSlot'|'lamp'|'undeadAura'>;
export type PendingRecruit = UnitInstance & {atRoundEnd?:true};
export type SpellInstance = {id:string}&({kind:ShopSpellKind}|{kind:'demonPact';strength:number});
export type OpeningSpell = SpellInstance&{kind:'fireball'};
export type ShopSlot =
  | {type:'unit';id:string;kind:Kind}
  | ({type:'spell'}&SpellInstance)
  | null;

export type UnitGrowth = {attack?:number;health?:number;armor?:number};

export type ShopEvent = {
  text:string;
  source?:string;
  focus:string[];
  buffed?:string[];
  after:ShopFrame;
};
export type WheelStats = {undeadAura?:number;charge?:number;attack:number;health:number;tag?:AppliedTag};
export type ShopFrame = {board:ShopSlot[];stats:Record<string,WheelStats>;lockedSlots?:number[]};
export type ShopSpinResult = {
  drawn:ShopSlot[];
  drawnStats:ShopFrame['stats'];
  settled:ShopSlot[];
  settledStats:ShopFrame['stats'];
  drawnLocks?:number[];
  settledLocks?:number[];
  events:ShopEvent[];
  positioned:number;
  fallbackDraws:number;
};
export type ShopState = {
  searches?:({race:Race;choices:Kind[]}|{race:"tag";choices:TagId[]})[];
  offers:Offer[];
  freeze?:{throughStage:number;slots:number[]};
  refreshes:number;
  paidSpins:number;
  openingSpells:OpeningSpell[];
  board:ShopSlot[];
  lastSpin:ShopSpinResult|null;
};

export function grantGrowth(unit:UnitInstance,amount:UnitGrowth){
  const base=units[unit.kind];
  unit.gainedAttack=Math.min(MAX_STAT-base.atk,unit.gainedAttack+(amount.attack??0));
  unit.gainedHealth=Math.min(maxBaseHealth()-base.hp,unit.gainedHealth+(amount.health??0));
  unit.startingArmor=capStat(unit.startingArmor+(amount.armor??0));
}

export function unitStats(unit:UnitInstance):WheelStats{
  return {
    ...(unit.undeadAura?{undeadAura:unit.undeadAura}:{}),
    attack:capStat(units[unit.kind].atk+unit.gainedAttack+(unit.undeadAura??0)),
    health:Math.min(maxBaseHealth(),units[unit.kind].hp+unit.gainedHealth),
    ...(chargeLimit(unit.kind)?{charge:unit.charge??0}:{}),
    ...(unit.tag?{tag:unit.tag}:{}),
  };
}

export function wheelFrame(board:ShopSlot[],roster:UnitInstance[],lockedSlots?:number[]):ShopFrame{
  const rosterById=new Map(roster.map(unit=>[unit.id,unit]));
  const stats:ShopFrame['stats']={};
  for(const slot of board){
    if(slot?.type!=='unit')continue;
    const unit=rosterById.get(slot.id);
    if(unit)stats[slot.id]=unitStats(unit);
  }
  return {board:board.slice(),stats,...(lockedSlots?.length?{lockedSlots}:{})};
}
