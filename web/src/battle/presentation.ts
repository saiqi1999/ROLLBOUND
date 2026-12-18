const growthHealth=100;
export const ARENA_APPROACH_MS=1000;

// World distances are measured in viewport widths. The two formations run
// equal distances to their deployment lines, then combat movement takes over.
export function openingProjection(width:number,homeX:number,progress:number){
  const center=1.125*width;
  const travel=.875*width-(width/2-homeX);
  const remaining=1-Math.min(1,Math.max(0,progress));
  const camera=center-.625*width*remaining;
  return {
    camera,
    groundOffset:center-camera,
    worldX:(x:number,side:0|1)=>center+(x-width/2)+(side?1:-1)*travel*remaining,
  };
}

export function battleUnitScale(maxHealth:number){
  return 1+Math.min(2,.48*Math.log10(Math.max(growthHealth,maxHealth)/growthHealth));
}

export function heavyAttackShake(maxHealth:number){
  if(maxHealth<1_000)return 0;
  return Math.min(9,2.4+4.3*(battleUnitScale(maxHealth)-battleUnitScale(1_000)));
}
