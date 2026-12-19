import {dirgeGain,hasRace,type Kind} from './data.ts';

type Singer={id:string;kind:Kind;dirgeSummons?:number};

// Each singer has its own permanent counter. The target never sings for itself.
export function dirgeAttack(target:Singer,allies:Iterable<Singer>){
  if(!hasRace(target.kind,'undead'))return 0;
  let gain=0;
  for(const ally of allies){
    if(ally.kind!=='dirgeBanshee'||ally.id===target.id)continue;
    gain+=dirgeGain(ally.dirgeSummons);
    ally.dirgeSummons=(ally.dirgeSummons??0)+1;
  }
  return gain;
}
