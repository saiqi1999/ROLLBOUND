export const HEALTH_MULTIPLIER=3;

// Roster growth and shadow snapshots store the original health units.
export function scaledHealth(health:number,multiplier=HEALTH_MULTIPLIER){
  return health*multiplier;
}

export function statGain(attack:number,health:number,multiplier=HEALTH_MULTIPLIER){
  return '+'+attack+'/+'+scaledHealth(health,multiplier);
}
