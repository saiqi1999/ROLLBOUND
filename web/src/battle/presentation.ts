const growthHealth=100;
const openingTravelTicks=4;
export const ARENA_OPENING_HOLD_MS=220;

export function battleCameraX(width:number,alliedStartX:number,tick:number){
  const initialOffset=Math.max(0,width/3-alliedStartX);
  const progress=Math.min(1,tick/openingTravelTicks);
  return width/2-initialOffset*(1-progress);
}

export function battleUnitScale(maxHealth:number){
  return 1+Math.min(2,.48*Math.log10(Math.max(growthHealth,maxHealth)/growthHealth));
}

export function heavyAttackShake(maxHealth:number){
  if(maxHealth<1_000)return 0;
  return Math.min(9,2.4+4.3*(battleUnitScale(maxHealth)-battleUnitScale(1_000)));
}
