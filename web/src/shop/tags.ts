import {SLIME_REMOVAL_GAIN,type Offer} from '../data.ts';
import type {Run} from '../engine.ts';
import {GROWTH_TAG_GAIN,MIDAS_GOLD_GAIN,addTag,isRemovalTag,tagCount,type AppliedTag,type TagId} from '../magic-tags.ts';
import {grantGrowth} from './model.ts';
import {detachShopUnit,resolveShopEvolutions,rewardHellSlimeRemoval} from './rules.ts';

type TagActionResult =
  | {ok:true;unitId:string;previous?:AppliedTag;removed:boolean;goldGained?:number;copiedTag?:TagId}
  | {ok:false;reason:'notShop'|'outOfStock'|'unknownTarget'|'alreadyApplied'|'unavailableOffer'};

function playTag(run:Run,unitId:string,tag:TagId,offer?:Extract<Offer,{type:'tag'}>):TagActionResult{
  if(run.phase!=='shop')return {ok:false,reason:'notShop'};
  if(offer&&(offer.sold||run.gold<offer.price))return {ok:false,reason:'unavailableOffer'};
  const stock=tagCount(run.tagInventory,tag);
  if(!offer&&!stock)return {ok:false,reason:'outOfStock'};
  const unit=run.roster.find(candidate=>candidate.id===unitId);
  const slot=run.shop.board.findIndex(symbol=>symbol?.type==='unit'&&symbol.id===unitId);
  if(!unit||((offer||tag==='lock')&&slot<0))return {ok:false,reason:'unknownTarget'};
  if(unit.tag===tag)return {ok:false,reason:'alreadyApplied'};

  if(offer){
    run.gold-=offer.price;
    offer.sold=true;
  }else if(stock===1)delete run.tagInventory[tag];
  else run.tagInventory[tag]=stock-1;

  const removed=isRemovalTag(tag);
  const result:Extract<TagActionResult,{ok:true}>={ok:true,unitId,previous:unit.tag,removed};
  if(unit.kind==='fleshImp'&&unit.fleshImpTagCopyStage!==run.stage){
    unit.fleshImpTagCopyStage=run.stage;
    addTag(run.tagInventory,tag);
    result.copiedTag=tag;
  }
  if(!removed){
    unit.tag=tag;
    if(tag==='lock')unit.lockedSlot=slot;
    else delete unit.lockedSlot;
    return result;
  }

  detachShopUnit(run,unitId);
  if(slot>=0)run.shop.board[slot]=null;
  if(unit.kind==='slime'){
    for(const ally of run.roster)grantGrowth(ally,{attack:SLIME_REMOVAL_GAIN,health:SLIME_REMOVAL_GAIN});
    resolveShopEvolutions(run);
  }
  if(unit.kind==='hellSlime')rewardHellSlimeRemoval(run);
  if(tag==='midas'){
    run.gold+=MIDAS_GOLD_GAIN;
    result.goldGained=MIDAS_GOLD_GAIN;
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
