import {ARMORED_SKELETON_SPAWNS,FEL_SQUIRE_GAIN,HUMAN_ARMOR,TEMPLAR_DEATH_GAIN,orcKinds,type Kind} from './data.ts';
import {pick,type RandomState} from './battle/random.ts';
import {teamTagGain,type AppliedTag} from './magic-tags.ts';

type DeathEffectActions = {
  addArmorToHumans(amount:number):void;
  growAllies(amount:number,scope:'field'|'humans'|'roster'):void;
  summon(kind:Kind,count:number):void;
  rewardTag():void;
};

type UnitDeathEffect=(actions:DeathEffectActions,random:RandomState)=>void;
const unitDeathEffects:Partial<Record<Kind,UnitDeathEffect>>={
  axeman:actions=>actions.addArmorToHumans(HUMAN_ARMOR),
  templar:actions=>actions.growAllies(TEMPLAR_DEATH_GAIN,'humans'),
  armoredSkeleton:actions=>actions.summon('page',ARMORED_SKELETON_SPAWNS),
  tauren:(actions,random)=>actions.summon(pick(orcKinds,random),1),
  felSquire:actions=>actions.growAllies(FEL_SQUIRE_GAIN,'roster'),
  felGuard:actions=>actions.rewardTag(),
};

export function activateDeathEffects(
  unit:{kind:Kind;tag?:AppliedTag},health:number,random:RandomState,actions:DeathEffectActions,
){
  if(unit.tag==='team'){
    const amount=teamTagGain(health);
    if(amount)actions.growAllies(amount,'field');
  }
  unitDeathEffects[unit.kind]?.(actions,random);
}
