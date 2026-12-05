import type {Battle} from '../battle/model.ts';
import type {PlaybackFrame} from '../playback.ts';
import {effectVoiceLimit,playSound} from './mixer.ts';

const hitRates=[1,.93,1.07];

export function playBattleSounds(before:Battle,frame:PlaybackFrame){
  let hits=0,broken=false,summon=0;
  const shields=new Map(before.units.map(unit=>[unit.id,unit.shield]));
  for(const {target,source,phase,healthLost,shieldLost,shieldGain} of frame.moments){
    if(healthLost||shieldLost)hits++;
    if(target&&shieldLost){
      const left=(shields.get(target)??0)-shieldLost;
      shields.set(target,Math.max(0,left));
      if(left<=0)broken=true;
    }
    if(source&&shieldGain)shields.set(source,(shields.get(source)??0)+shieldGain);
    if(phase==='召唤')summon=1;
    else if(phase==='补员')summon=Math.max(summon,.62);
  }
  if(broken)playSound('shield');
  if(summon)playSound('summon',{gain:summon});
  const audibleHits=Math.min(hits,effectVoiceLimit-Number(broken)-Number(summon>0));
  const gain=(broken ? .70 : 1)/Math.sqrt(Math.max(1,audibleHits));
  for(let i=0;i<audibleHits;i++)playSound('hit',{gain,rate:hitRates[i]});
}
