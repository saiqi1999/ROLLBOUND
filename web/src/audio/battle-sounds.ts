import type {Battle,Moment} from '../battle/model.ts';
import type {Kind} from '../data.ts';
import type {PlaybackFrame} from '../playback.ts';
import type {EffectSound} from './effect-slices.ts';

type HitSound=Extract<EffectSound,`hit${string}`>;
type Hit={sound:HitSound;damage:number};
type Cue={sound:EffectSound;gain:number;rate?:number};

const unitHits:Record<Kind,HitSound>={
  soldier:'hitClash',swordsman:'hitClash',lancer:'hitClash',axeman:'hitClash',templar:'hitClash',tridentGuard:'hitClash',
  page:'hitClash',armoredSkeleton:'hitClash',greatswordSkeleton:'hitClash',
  orc:'hitClash',armoredOrc:'hitClash',orcRider:'hitClash',eliteOrc:'hitClash',
  guard:'hitImpact',tauren:'hitImpact',slime:'hitImpact',bat:'hitImpact',
  hammerPunisher:'hitImpact',hellSlime:'hitImpact',flailBearer:'hitImpact',
  werewolf:'hitImpact',werebear:'hitImpact',flameGolem:'hitImpact',hellbat:'hitImpact',hellhound:'hitImpact',
  archer:'hitArrow',bone:'hitArrow',demonArcher:'hitArrow',
  wizard:'hitMagic',medic:'hitMagic',king:'hitMagic',
  warlock:'hitFel',felSquire:'hitFel',felGuard:'hitFel',felKnight:'hitFel',demonImp:'hitFel',
  succubusReaper:'hitFel',twinbladeLord:'hitFel',bloodMouth:'hitFel',
};
const crowdGains=[.86,.52,.41];
const overlappingArrowRates=[1,.965,1.035];

export function battleSoundCues(before:Battle,frame:PlaybackFrame,voiceLimit:number):Cue[]{
  const shields=new Map(before.units.map(unit=>[unit.id,unit.shield]));
  const kinds=new Map(frame.state.units.map(unit=>[unit.id,unit.kind]));
  const hits=new Map<string|Moment,Hit>();
  let brokeShield=false,summon=0;
  for(const moment of frame.moments){
    const {target,source,phase,spell,healthLost=0,shieldLost=0,shieldGain}=moment;
    let shattered=false;
    if(target&&shieldLost){
      const shield=shields.get(target)??0;
      const remaining=Math.max(0,shield-shieldLost);
      shields.set(target,remaining);
      shattered=shield>0&&remaining===0;
      brokeShield||=shattered;
    }
    if(source&&shieldGain)shields.set(source,(shields.get(source)??0)+shieldGain);
    if(phase==='召唤')summon=1;
    else if(phase==='补员')summon=Math.max(summon,.62);

    if((healthLost===0&&shieldLost===0)||(shattered&&healthLost===0))continue;
    const damage=healthLost+shieldLost;
    // A multi-target strike has one contact cue. Independent strikes can overlap.
    const attack=moment.attackId??moment;
    if((hits.get(attack)?.damage??0)>=damage)continue;
    const kind=source?kinds.get(source):undefined;
    const sound=spell==='fireball'?'hitMagic':kind?unitHits[kind]:'hitClash';
    hits.set(attack,{sound,damage});
  }

  const cues:Cue[]=[];
  if(brokeShield&&cues.length<voiceLimit)cues.push({sound:'shield',gain:1});
  if(summon&&cues.length<voiceLimit)cues.push({sound:'summon',gain:summon});
  if(!hits.size||cues.length===voiceLimit)return cues;

  const foreground:Hit[]=[],background:Hit[]=[];
  const heard=new Set<HitSound>();
  for(const hit of [...hits.values()].sort((a,b)=>b.damage-a.damage)){
    (heard.has(hit.sound)?background:foreground).push(hit);
    heard.add(hit.sound);
  }
  const audible=[...foreground,...background].slice(0,voiceLimit-cues.length);
  let arrows=0;
  for(const [index,hit] of audible.entries()){
    const weight=audible.length===1?1:(crowdGains[index]??crowdGains[2]);
    const gain=brokeShield?weight*.78:weight;
    const rate=hit.sound==='hitArrow'?(overlappingArrowRates[arrows++]??1):undefined;
    cues.push(rate===undefined?{sound:hit.sound,gain}:{sound:hit.sound,gain,rate});
  }
  return cues;
}
