import {canEnterLamp,encounters,spells,tagOffer,unitOffer,units} from './data.ts';
import {RUN_SAVE_VERSION,type Run} from './engine.ts';
import {expeditionProgress} from './expedition.ts';
import {normalizeAppliedTag,normalizeTag,type AppliedTag,type TagInventory} from './magic-tags.ts';
import {isMirrorBundle} from './mirror-lineups.ts';
import {MIRROR_BATCH_ID} from './shadow-selection.ts';
import {limitFelKnightReturns,updateSavedShopOffers} from './shop/rules.ts';
import {WHEEL_SIZE} from './shop/wheel.ts';

const key='rollbound.shop-wheel.v'+RUN_SAVE_VERSION;
type StoredRun=Omit<Run,'phase'>&{phase:Run['phase']|'verdict';verdictSlot?:number};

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
    let removedStoryId=false;
    const saved:StoredRun|null=JSON.parse(localStorage.getItem(key)??'null',(field,value)=>{
      if(field==='lamp'&&Array.isArray(value))return value.filter(s=>s&&Object.hasOwn(units,s.kind)&&canEnterLamp(s.kind));
      if(field!=='storyId')return value;
      removedStoryId=true;
      return undefined;
    });
    if(saved?.version===RUN_SAVE_VERSION&&encounters[saved.stage]&&Array.isArray(saved.roster)&&Array.isArray(saved.pendingRecruits)&&
      [...saved.roster,...saved.pendingRecruits].every(unit=>unit&&Object.hasOwn(units,unit.kind)&&
        (unit.tag===undefined||normalizeAppliedTag(unit.tag)!==undefined))&&
      Array.isArray(saved.spells)&&Array.isArray(saved.history)&&Array.isArray(saved.results)&&saved.shop?.board?.length===WHEEL_SIZE&&
      saved.tagInventory&&Object.entries(saved.tagInventory).every(([tag,count])=>
        normalizeTag(tag)!==undefined&&Number.isSafeInteger(count)&&count>0)&&
      (saved.phase!=='battle'||saved.battle?.runtime)){
      for(const offer of saved.shop.offers){
        if(offer.type==='spell'&&!offer.sold)offer.price=spells[offer.spell].price;
        if(offer.type==='unit'){
          const current=unitOffer(offer.kinds[0]);
          offer.kinds=current.kinds;
          offer.title=current.title;
          if(!offer.sold)offer.price=current.price;
        }
        if(offer.type==='tag'){
          const tag=normalizeTag(offer.tag);
          if(!tag)return;
          Object.assign(offer,tagOffer(tag),{sold:offer.sold});
        }
      }
      saved.sacrifices??=0;
      delete saved.verdictSlot;
      for(const battle of [...saved.history,saved.battle])if(battle)battle.undeadAura??=[0,0];
      const run:Run={...saved,phase:saved.phase==='verdict'?'result':saved.phase};
      if((run.phase==='shop'||run.phase==='battle')&&expeditionProgress(run.results).finished)run.phase='end';
      migrateSavedTags(run);
      limitFelKnightReturns(run);
      updateSavedShopOffers(run);
      if(run.mirrors&&(!isMirrorBundle(run.mirrors)||run.mirrors.batchId!==MIRROR_BATCH_ID))delete run.mirrors;
      if(removedStoryId)saveRun(run);
      return run;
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
