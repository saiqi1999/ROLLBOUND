export const HEALTH_MULTIPLIER=3;
export const MAX_STAT=2_000_000_000;
export const capStat=(value:number)=>Math.min(MAX_STAT,value);
export const maxBaseHealth=(scale=HEALTH_MULTIPLIER)=>Math.ceil(MAX_STAT/scale);

export function formatStat(value:number){
  const n=capStat(value);
  if(n<=1000)return String(n);
  if(n>=999_950_000)return (n/1e9).toFixed(1)+'B';
  if(n>=999_950)return (n/1e6).toFixed(1)+'M';
  return (n/1e3).toFixed(1)+'K';
}

// Round up in snapshots so the last partial health point survives a reload.
export function scaledHealth(health:number,multiplier=HEALTH_MULTIPLIER){
  return capStat(health*multiplier);
}

export function statGain(attack:number,health:number,multiplier=HEALTH_MULTIPLIER){
  return '+'+formatStat(attack)+'/+'+formatStat(scaledHealth(health,multiplier));
}
