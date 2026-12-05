import type {Battle} from '../battle/model.ts';
import type {PlaybackFrame} from '../playback.ts';
import {playSound} from './mixer.ts';

export function playBattleSounds(before:Battle,frame:PlaybackFrame){
  let hit=false,broken=false,summon=0;
  const shields=new Map(before.units.map(unit=>[unit.id,unit.shield]));
  for(const {target,source,phase,healthLost,shieldLost,shieldGain} of frame.moments){
    if(healthLost||shieldLost)hit=true;
    if(target&&shieldLost){
      const left=(shields.get(target)??0)-shieldLost;
      shields.set(target,Math.max(0,left));
      if(left<=0)broken=true;
    }
    if(source&&shieldGain)shields.set(source,(shields.get(source)??0)+shieldGain);
    if(phase==='召唤')summon=1;
    else if(phase==='补员')summon=Math.max(summon,.62);
  }
  if(hit)playSound('hit',{gain:broken ? .66 : 1});
  if(broken)playSound('shield');
  if(summon)playSound('summon',{gain:summon});
}
