const growthHealth=100;
export const OPENING_ADVANCE_TICKS=4;

export function battleUnitScale(maxHealth:number){
  return 1+Math.min(2,.48*Math.log10(Math.max(growthHealth,maxHealth)/growthHealth));
}

export function heavyAttackShake(maxHealth:number){
  if(maxHealth<1_000)return 0;
  return Math.min(9,2.4+4.3*(battleUnitScale(maxHealth)-battleUnitScale(1_000)));
}
