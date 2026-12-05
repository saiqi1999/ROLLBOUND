import type {Battle,Moment} from '../battle/model.ts';
import type {Kind} from '../data.ts';
import type {PlaybackFrame} from '../playback.ts';
import type {EffectSound} from './effect-slices.ts';

type HitSound=Extract<EffectSound,`hit${string}`>;
type Hit={sound:HitSound;damage:number};
type Cue={sound:EffectSound;gain:number};

const unitHits:Partial<Record<Kind,HitSound>>={
  archer:'hitArrow',bone:'hitArrow',
  medic:'hitMagic',wizard:'hitMagic',king:'hitMagic',warlock:'hitMagic',
  axeman:'hitHeavy',templar:'hitHeavy',armoredOrc:'hitHeavy',tauren:'hitHeavy',
  orcRider:'hitHeavy',armoredSkeleton:'hitHeavy',greatswordSkeleton:'hitHeavy',
  eliteOrc:'hitHeavy',werebear:'hitHeavy',felGuard:'hitHeavy',felKnight:'hitHeavy',
};
const crowdGains=[.86,.52,.41];

function hitSound(kind:Kind|undefined,spell:Moment['spell'],shield:boolean):HitSound{
  if(shield)return 'hitArmor';
  if(spell==='fireball')return 'hitMagic';
  return (kind&&unitHits[kind])??'hitBlade';
}

export function battleSoundCues(before:Battle,frame:PlaybackFrame,voiceLimit:number):Cue[]{
  const units=new Map(before.units.map(unit=>[unit.id,unit]));
  const shields=new Map<string,number>();
  const shieldFor=(id:string)=>shields.get(id)??units.get(id)?.shield??0;
  const hits=new Map<string|Moment,Hit>();
  let brokeShield=false,summon=0;
  for(const moment of frame.moments){
    const {target,source,phase,spell,healthLost=0,shieldLost=0,shieldGain}=moment;
    let shattered=false;
    if(target&&shieldLost){
      const shield=shieldFor(target);
      const remaining=Math.max(0,shield-shieldLost);
      shields.set(target,remaining);
      shattered=shield>0&&remaining===0;
      brokeShield||=shattered;
    }
    if(source&&shieldGain)shields.set(source,shieldFor(source)+shieldGain);
    if(phase==='召唤')summon=1;
    else if(phase==='补员')summon=Math.max(summon,.62);

    if((healthLost===0&&shieldLost===0)||(shattered&&healthLost===0))continue;
    const damage=healthLost+shieldLost;
    // A multi-target strike has one contact cue. Independent strikes can overlap.
    const attack=moment.attackId??moment;
    if((hits.get(attack)?.damage??0)>=damage)continue;
    const kind=source?units.get(source)?.kind:undefined;
    hits.set(attack,{sound:hitSound(kind,spell,shieldLost>0&&!shattered),damage});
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
  for(const [index,hit] of audible.entries()){
    const gain=audible.length===1?1:(crowdGains[index]??crowdGains[2]);
    cues.push({sound:hit.sound,gain:brokeShield?gain*.78:gain});
  }
  return cues;
}
