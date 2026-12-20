import type {Kind} from '../data.ts';
import {ATTACK_MS} from '../timing.ts';

// One-based contact frame and sheet length, reviewed on the exported battle strips.
const attackFrames:Record<Kind,readonly [contact:number,total:number]>={
  guard:[4,7],archer:[7,9],medic:[5,9],soldier:[4,6],swordsman:[4,7],axeman:[5,9],
  lancer:[4,6],templar:[5,7],wizard:[3,6],spellblade:[4,8],
  woodlandArbalist:[7,9],ivoryHussar:[4,6],
  luteMinstrel:[5,9],violetWitch:[6,9],
  dirgeBanshee:[6,9],starJelly:[4,6],plumeDuelist:[4,7],fieldDrummer:[4,6],lampKeeper:[4,6],codexSister:[6,9],matchlockGunner:[6,9],twinKnives:[4,7],
  headlessKnight:[4,7],graveDigger:[4,6],soulWarden:[4,8],king:[6,9],page:[4,6],bone:[7,9],armoredSkeleton:[5,8],greatswordSkeleton:[6,9],cursedSkull:[4,6],
  orc:[4,6],armoredOrc:[5,7],firePot:[6,6],boneJavelin:[5,6],tuskBrawler:[6,8],tauren:[6,8],orcRider:[5,8],eliteOrc:[4,7],
  werebear:[6,9],werewolf:[6,9],warlock:[3,6],felSquire:[6,16],felGuard:[5,7],felKnight:[6,8],
  hellbat:[4,6],hellhound:[6,8],demonArcher:[7,9],demonImp:[5,7],tridentGuard:[4,6],
  hammerPunisher:[8,11],hellSlime:[4,6],succubusReaper:[6,9],flailBearer:[6,8],
  twinbladeLord:[6,8],bloodMouth:[4,8],flameGolem:[7,9],fleshImp:[5,8],
  slime:[4,6],bat:[4,6],evilEye:[7,8],
};

export function attackContactFrame(kind:Kind,followUp=false){
  const [contact,total]=attackFrames[kind];
  return Math.min(total,contact+(followUp?1:0));
}

export function attackContactMs(kind:Kind,followUp=false){
  return (attackContactFrame(kind,followUp)-1)*ATTACK_MS/attackFrames[kind][1];
}

export function verifyAttackSheet(kind:Kind,frameCount:number){
  if(attackFrames[kind]?.[1]!==frameCount){
    throw Error('Review contact frames for '+kind+' after changing its attack sheet to '+frameCount+' frames');
  }
}

export const HEAVY_ATTACK_POWER=1200;
export const KNOCKOUT_FLIGHT_MS=440;
