import {capStat} from '../health.ts';
import {applyAura} from '../summons.ts';
import {pick} from '../battle/random.ts';
import {neighborSlots,unitSlot} from './wheel.ts';
import {hasRace,ironPigGain,shopKinds,unitGrade,SLIME_REMOVAL_GAIN,type Offer} from '../data.ts';
import type {Run} from '../engine.ts';
import {GROWTH_TAG_GAIN,MIDAS_GOLD_GAIN,addTag,isRemovalTag,tagCount,type AppliedTag,type TagId} from '../magic-tags.ts';
import {grantGrowth,unitStats,type UnitInstance} from './model.ts';
import {detachShopUnit,resolveShopEvolutions,rewardHellSlimeRemoval} from './rules.ts';

type TagActionResult =
  | {ok:true;unitId:string;previous?:AppliedTag;removed:boolean;removedCount?:number;transfer?:{receiver:UnitInstance;attack:number;health:number};rangerReward?:true;mutated?:true;goldGained?:number;copiedTag?:TagId}
  | {ok:false;reason:'notShop'|'outOfStock'|'unknownTarget'|'alreadyApplied'|'unavailableOffer'};

function playTag(run:Run,unitId:string,tag:TagId,offer?:Extract<Offer,{type:'tag'}>):TagActionResult{
  if(run.phase!=='shop')return {ok:false,reason:'notShop'};
  if(offer&&(offer.sold||run.gold<offer.price))return {ok:false,reason:'unavailableOffer'};
  const stock=tagCount(run.tagInventory,tag);
  if(!offer&&!stock)return {ok:false,reason:'outOfStock'};
  const unit=run.roster.find(candidate=>candidate.id===unitId);
  const slot=run.shop.board.findIndex(symbol=>symbol?.type==='unit'&&symbol.id===unitId);
  if(!unit||((offer||tag==='sacrifice'||tag==='lock'||tag==='midasBomb'||tag==='mutate')&&slot<0))return {ok:false,reason:'unknownTarget'};
  if(unit.tag===tag)return {ok:false,reason:'alreadyApplied'};

  if(offer){
    run.gold-=offer.price;
    offer.sold=true;
  }else if(stock===1)delete run.tagInventory[tag];
  else run.tagInventory[tag]=stock-1;

  const removed=isRemovalTag(tag);
  const result:Extract<TagActionResult,{ok:true}>={ok:true,unitId,previous:unit.tag,removed};
  if(unit.kind==='woodlandArbalist'){
    grantGrowth(unit,{attack:3});
    run.gold=capStat(run.gold+2);
    result.rangerReward=true;
  }
  if(unit.kind==='fleshImp'&&unit.fleshImpTagCopyStage!==run.stage){
    unit.fleshImpTagCopyStage=run.stage;
    addTag(run.tagInventory,tag);
    result.copiedTag=tag;
  }
  if(tag==='mutate'){
    const grade=Math.min(4,unitGrade(unit.kind)+1);
    const pool=shopKinds.filter(kind=>kind!==unit.kind&&unitGrade(kind)===grade);
    const random={rng:(run.seed^Math.imul(run.nextId+1,0x9e3779b1)^Math.imul(slot+1,0x85ebca6b)^Math.imul(unitGrade(unit.kind),0x7f4a7c15)^run.stage)>>>0};
    unit.kind=pick(pool,random);
    delete unit.tag;
    delete unit.lockedSlot;
    delete unit.necromancerSacrifices;
    delete unit.spellbladeActivations;
    delete unit.charge;
    applyAura(unit,run.undeadAura);
    delete unit.lamp;
    run.shop.board[slot]=unitSlot(unit);
    return {...result,mutated:true};
  }
  if(!removed){
    unit.tag=tag;
    if(tag==='lock')unit.lockedSlot=slot;
    else delete unit.lockedSlot;
    return result;
  }

  // Snapshot and detach the entire group before any removal effect can fill a slot.
  const targets=tag==='midasBomb'?[slot,...neighborSlots(slot)]:[slot];
  const victims=targets.flatMap(index=>{
    const symbol=run.shop.board[index];
    const id=index<0?unitId:symbol?.type==='unit'?symbol.id:undefined;
    const victim=id&&detachShopUnit(run,id);
    if(!victim)return [];
    if(index>=0)run.shop.board[index]=null;
    return [victim];
  });
  let grow=false;
  if(tag==='sacrifice'){
    const {attack,health}=unitStats(unit);
    const adjacent=new Set(neighborSlots(slot).map(index=>run.shop.board[index]?.id));
    const receivers=run.roster.filter(other=>adjacent.has(other.id)&&hasRace(other.kind,'orc'));
    const count=run.sacrifices;
    if(receivers.length){
      const random={rng:(run.seed^Math.imul(count+1,0x9e3779b1)^Math.imul(slot+1,0x85ebca6b)^run.stage)>>>0};
      const receiver=pick(receivers,random);
      grantGrowth(receiver,{attack,health});
      result.transfer={receiver,attack,health};
      grow=true;
    }
    if(unit.kind==='firePot')addTag(run.tagInventory,'midasBomb');
    const gain=ironPigGain(count);
    for(const ally of run.roster){
      if(ally.kind==='tuskBrawler')grantGrowth(ally,{attack:gain,health:gain});
    }
    run.sacrifices=count+1;
  }
  for(const victim of victims){
    if(victim.kind==='slime'){
      for(const ally of run.roster)grantGrowth(ally,{attack:SLIME_REMOVAL_GAIN,health:SLIME_REMOVAL_GAIN});
      grow=true;
    }
    if(victim.kind==='hellSlime')rewardHellSlimeRemoval(run);
  }
  if(grow)resolveShopEvolutions(run);
  if(tag==='midasBomb')result.removedCount=victims.length;
  if(tag==='midas'||tag==='midasBomb'){
    result.goldGained=tag==='midas'?MIDAS_GOLD_GAIN:victims.reduce((sum,victim)=>sum+unitGrade(victim.kind),0);
    run.gold=capStat(run.gold+result.goldGained);
  }
  return result;
}

export function applyMagicTag(run:Run,unitId:string,tag:TagId):TagActionResult{
  return playTag(run,unitId,tag);
}

export function buyAndApplyMagicTag(run:Run,index:number,unitId:string):TagActionResult{
  const offer=run.shop.offers[index];
  if(offer?.type!=='tag')return {ok:false,reason:'unavailableOffer'};
  return playTag(run,unitId,offer.tag,offer);
}

export function applyShopEndTags(run:Run){
  for(const unit of run.roster){
    if(unit.tag==='growth')grantGrowth(unit,{attack:GROWTH_TAG_GAIN,health:GROWTH_TAG_GAIN});
  }
}
