import {hasRace,type Kind} from './data.ts';

type Member={id:string;kind:Kind;undeadAura?:number};

// The run or side owns the total. Unit projections are only for stats and display.
export function applyAura(unit:Member,total=0){
  if(total&&hasRace(unit.kind,'undead'))unit.undeadAura=total;
  else delete unit.undeadAura;
}

export function auraGain(target:Member,active:Iterable<Member>){
  if(!hasRace(target.kind,'undead'))return 0;
  let gain=0;
  for(const ally of active)if(ally.kind==='dirgeBanshee'&&ally.id!==target.id)gain++;
  return gain;
}

// Buff only the arriving piece. Health is in unscaled roster units.
export function knightGain(target:Member,active:Iterable<Member>){
  let gain=0;
  for(const ally of active)if(ally.kind==='ivoryHussar'&&ally.id!==target.id)gain+=15;
  return gain;
}
