import {GRAVE_GOLD_PERCENT,ARMORED_SKELETON_SPAWNS,FEL_SQUIRE_GAIN,orcKinds,undeadKinds,type Kind} from './data.ts';
import {unlockedUnits} from './shop/level.ts';
import {rng,pick,type RandomState} from './battle/random.ts';
import {teamTagGain,type AppliedTag} from './magic-tags.ts';

// Feed only surviving, active allies after a real undead death, never a copied death effect.
export function undeadDeathListeners<T extends {kind:Kind}>(allies:T[]){
  return allies.filter(unit=>unit.kind==='bone'||unit.kind==='graveDigger');
}

export const digGold=(random:RandomState)=>rng(random)<GRAVE_GOLD_PERCENT/100;

type DeathEffectActions = {
  growAllies(amount:number,scope:'field'|'roster'):void;
  summon(kind:Kind,count:number):void;
  rewardTag():void;
  strengthenPacts(amount:number):void;
};

export function drawUndead(random:RandomState,stage:number){
  const pool=unlockedUnits(undeadKinds,stage);
  return Array.from({length:3},()=>pick(pool,random));
}

type UnitDeathEffect=(actions:DeathEffectActions,random:RandomState,stage:number)=>void;
const unitDeathEffects:Partial<Record<Kind,UnitDeathEffect>>={
  armoredSkeleton:actions=>actions.summon('page',ARMORED_SKELETON_SPAWNS),
  tauren:(actions,random,stage)=>actions.summon(pick(unlockedUnits(orcKinds,stage),random),1),
  headlessKnight:(actions,random,stage)=>{
    for(const kind of drawUndead(random,stage))actions.summon(kind,1);
  },
  felSquire:actions=>actions.growAllies(FEL_SQUIRE_GAIN,'roster'),
  felGuard:actions=>actions.rewardTag(),
  hammerPunisher:actions=>actions.strengthenPacts(1),
};

export function activateDeathEffects(
  unit:{kind:Kind;tag?:AppliedTag},health:number,random:RandomState,stage:number,actions:DeathEffectActions,
){
  if(unit.tag==='team'){
    const amount=teamTagGain(health);
    if(amount)actions.growAllies(amount,'field');
  }
  unitDeathEffects[unit.kind]?.(actions,random,stage);
}
