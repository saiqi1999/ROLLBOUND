const growthHealth=100;
export const ARENA_APPROACH_MS=1100;

// Integrate a velocity ramp, cruise and brake. Both tracks use the same
// simulation clock so pauses, speed changes and replay preserve the lag.
function track(ms:number,delay:number,rise:number,brake:number){
  const duration=ARENA_APPROACH_MS-delay;
  const t=ms-delay;
  if(t<=0)return 0;
  if(t>=duration)return 1;
  const area=duration-(rise+brake)/2;
  if(t<rise)return t*t/(2*rise*area);
  if(t>duration-brake)return 1-(duration-t)**2/(2*brake*area);
  return (t-rise/2)/area;
}

// World distances are measured in viewport widths. The two formations run
// equal distances to their deployment lines, then combat movement takes over.
export function openingProjection(width:number,homeX:number,progress:number){
  const center=1.125*width;
  const travel=.875*width-(width/2-homeX);
  const ms=progress*ARENA_APPROACH_MS;
  const remaining=1-track(ms,0,60,210);
  const cameraRemaining=1-track(ms,95,180,280);
  const camera=center-.625*width*cameraRemaining;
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

export function showHealthBar(hp:number,maximum:number){
  return hp>0&&hp<maximum;
}
