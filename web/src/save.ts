import {encounters,tagOffer,unitOffer,units} from './data.ts';
import {isVerdictSlot,RUN_SAVE_VERSION,type Run} from './engine.ts';
import {normalizeAppliedTag,normalizeTag,type AppliedTag,type TagInventory} from './magic-tags.ts';
import {isMirrorBundle} from './mirror-lineups.ts';
import {limitFelKnightReturns,updateSavedShopOffers} from './shop/rules.ts';
import {WHEEL_SIZE} from './shop/wheel.ts';

const key='rollbound.shop-wheel.v'+RUN_SAVE_VERSION;

function migrateAppliedTags(units:Iterable<{tag?:AppliedTag}>){
  for(const unit of units){
    if(unit.tag)unit.tag=normalizeAppliedTag(unit.tag);
  }
}

function migrateSavedTags(run:Run){
  const inventory:TagInventory={};
  for(const [savedTag,count] of Object.entries(run.tagInventory)){
    const tag=normalizeTag(savedTag)!;
    inventory[tag]=(inventory[tag]??0)+count;
  }
  run.tagInventory=inventory;
  migrateAppliedTags(run.roster);
  migrateAppliedTags(run.pendingRecruits);

  const lastSpin=run.shop.lastSpin;
  if(lastSpin){
    migrateAppliedTags(Object.values(lastSpin.drawnStats));
    migrateAppliedTags(Object.values(lastSpin.settledStats));
    for(const event of lastSpin.events)migrateAppliedTags(Object.values(event.after.stats));
  }

  const battles=run.battle?[run.battle,...run.history]:run.history;
  for(const battle of battles){
    migrateAppliedTags(battle.units);
    if(battle.tagRewards)battle.tagRewards=battle.tagRewards.flatMap(savedTag=>{
      const tag=normalizeTag(savedTag);
      return tag?[tag]:[];
    });
  }
}

export function loadRun():Run|undefined{
  try{
    const saved:Run|null=JSON.parse(localStorage.getItem(key)??'null');
    if(saved?.version===RUN_SAVE_VERSION&&encounters[saved.stage]&&Array.isArray(saved.roster)&&Array.isArray(saved.pendingRecruits)&&
      [...saved.roster,...saved.pendingRecruits].every(unit=>unit&&Object.hasOwn(units,unit.kind)&&
        (unit.tag===undefined||normalizeAppliedTag(unit.tag)!==undefined))&&
      Array.isArray(saved.spells)&&Array.isArray(saved.history)&&saved.shop?.board?.length===WHEEL_SIZE&&
      saved.tagInventory&&Object.entries(saved.tagInventory).every(([tag,count])=>
        normalizeTag(tag)!==undefined&&Number.isSafeInteger(count)&&count>0)&&
      (saved.phase!=='battle'||saved.battle?.runtime)){
      for(const offer of saved.shop.offers){
        if(offer.type==='unit'){
          offer.title=units[offer.kinds[0]].name;
          if(!offer.sold)offer.price=unitOffer(offer.kinds[0]).price;
        }
        if(offer.type==='tag'){
          const tag=normalizeTag(offer.tag);
          if(!tag)return;
          Object.assign(offer,tagOffer(tag),{sold:offer.sold});
        }
      }
      migrateSavedTags(saved);
      limitFelKnightReturns(saved);
      updateSavedShopOffers(saved);
      if(saved.mirrors&&!isMirrorBundle(saved.mirrors))delete saved.mirrors;
      if(!isVerdictSlot(saved.verdictSlot))delete saved.verdictSlot;
      return saved;
    }
  }catch{
    return;
  }
}

export function saveRun(run:Run){
  try{
    localStorage.setItem(key,JSON.stringify(run));
    return true;
  }catch{
    return false;
  }
}
