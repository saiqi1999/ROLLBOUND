import {COMBAT,type Battle,type Moment,type Unit} from '../battle/model.ts';
import {maxHealth} from '../battle/unit-state.ts';
import {unitRaces,type Kind} from '../data.ts';
import type {PlaybackFrame} from '../playback.ts';
import {attackContactMs} from '../battle/attack-presentation.ts';
import type {EffectSound} from './effect-slices.ts';

type Cue={pan?:number;sound:EffectSound;gain:number;delayMs?:number;repeatKey?:string};

const materialSounds={
  flesh:{death:'deathFlesh'},
  gel:{death:'deathGel'},
  bone:{death:'deathBone'},
  armor:{death:'deathArmor'},
  stone:{death:'deathStone'},
} as const;
type Material=keyof typeof materialSounds;

const unitMaterials:Record<Kind,Material>={
  guard:'armor',archer:'flesh',medic:'flesh',king:'bone',page:'bone',orc:'flesh',bone:'bone',
  soldier:'armor',swordsman:'flesh',axeman:'armor',lancer:'flesh',templar:'armor',wizard:'flesh',
  armoredOrc:'armor',tauren:'flesh',slime:'gel',orcRider:'armor',armoredSkeleton:'armor',bat:'flesh',
  greatswordSkeleton:'bone',eliteOrc:'armor',werebear:'flesh',werewolf:'flesh',warlock:'flesh',
  felSquire:'armor',felGuard:'armor',felKnight:'armor',hellbat:'flesh',hellhound:'flesh',
  demonArcher:'flesh',demonImp:'flesh',tridentGuard:'flesh',hammerPunisher:'armor',hellSlime:'gel',
  succubusReaper:'flesh',flailBearer:'flesh',twinbladeLord:'flesh',bloodMouth:'flesh',flameGolem:'stone',
  cursedSkull:'bone',evilEye:'flesh',fleshImp:'flesh',spellblade:'armor',
};

const releases:Partial<Record<Kind,EffectSound>>={
  archer:'attackBow',bone:'attackBow',demonArcher:'attackBow',
  wizard:'attackCast',medic:'attackCast',king:'attackCast',warlock:'attackCast',
};

type Contact={
  pan?:number;
  moment:Moment;
  target:string;
  sound:EffectSound;
  score:number;
  loss:number;
  gain:number;
};

const spellImpactDelayMs=13;
const fallAfterImpactMs=24;

function material(unit:Unit|undefined){
  return materialSounds[unit?unitMaterials[unit.kind]:'flesh'];
}

const raceDeaths={human:'deathHuman',orc:'deathOrc',undead:'deathUndead',demon:'deathDemon'} as const;
function deathSound(unit:Unit|undefined){
  const race=unit&&unitRaces(unit.kind)[0];
  return race?raceDeaths[race]:material(unit).death;
}

function releaseSound(moment:Moment|undefined,units:Map<string,Unit>):EffectSound|undefined{
  if(moment?.spell==='fireball'&&moment.target)return 'attackCast';
  if(moment?.action!=='attack'||!moment.source)return;
  const attacker=units.get(moment.source);
  return (attacker&&releases[attacker.kind])??'attackSwing';
}

function compareContacts(a:Contact,b:Contact){
  return b.score-a.score||b.loss-a.loss;
}

function impact(contact:Contact,delayMs:number,gain=1):Cue{
  return {pan:contact.pan,sound:contact.sound,gain:contact.gain*gain,delayMs,repeatKey:contact.target+':'+contact.sound};
}

function contactDelay(moment:Moment|undefined,units:Map<string,Unit>){
  const source=moment?.source?units.get(moment.source):undefined;
  return source?attackContactMs(source.kind,moment?.followUp):spellImpactDelayMs;
}

export function battleSoundCues(before:Battle,frame:PlaybackFrame,voiceLimit:number):Cue[]{
  const units=new Map(before.units.map(unit=>[unit.id,unit]));
  for(const unit of frame.state.units)if(!units.has(unit.id))units.set(unit.id,unit);
  const shields=new Map(before.units.map(unit=>[unit.id,unit.shield]));
  const contacts=new Map<string|Moment,Contact>();
  const lastContact=new Map<string,Moment>();
  const casualties=new Set<string>();
  const attacks=new Map<string,Moment>();
  let firstAttack:Moment|undefined,shieldBreak:Moment|undefined,summon=0;

  for(const moment of frame.moments){
    const {target,source,phase,action,healthLost=0,shieldLost=0,shieldGain=0}=moment;
    if(action==='attack'&&source)attacks.set(source,moment);
    if(target&&(action==='attack'||moment.spell==='fireball'))lastContact.set(target,moment);
    if((action==='attack'&&source)||(moment.spell==='fireball'&&target))firstAttack??=moment;
    if(action==='death')for(const casualty of moment.focus)casualties.add(casualty);
    if(phase==='召唤')summon=1;
    else if(phase==='补员')summon=Math.max(summon,.62);

    let shattered=false;
    const shield=target?shields.get(target)??0:0;
    if(target&&shieldLost>0){
      const remaining=Math.max(0,shield-shieldLost);
      shields.set(target,remaining);
      shattered=shield>0&&remaining===0;
      if(shattered)shieldBreak??=moment;
    }
    if(source&&shieldGain>0)shields.set(source,(shields.get(source)??0)+shieldGain);
    if(!target||(healthLost===0&&(shieldLost===0||shattered)))continue;

    const victim=units.get(target);
    const fraction=Math.min(1,healthLost>0?
      healthLost/Math.max(1,victim?maxHealth(victim):healthLost):
      shieldLost/Math.max(1,shield));
    const contact:Contact={
      moment,target,sound:healthLost>0?'hit':'shieldContact',
      score:Number(healthLost>0)+fraction,loss:healthLost+shieldLost,gain:.85+.25*fraction,
    };
    if(healthLost>0){
      const point=frame.state.runtime?.actors[target]?.position??before.runtime?.actors[target]?.position;
      if(point){
        contact.pan=.72*(2*point.x/COMBAT.width-1);
        contact.gain*=.72+.28*point.y/COMBAT.height;
      }
    }
    const strike=moment.attackId??moment;
    const previous=contacts.get(strike);
    if(!previous||compareContacts(previous,contact)>0)contacts.set(strike,contact);
  }

  const [primary,...others]=[...contacts.values()].sort(compareContacts);
  const secondary=primary&&(others.find(contact=>contact.sound!==primary.sound)??
    others.filter(contact=>contact.target!==primary.target)
      .sort((a,b)=>Math.abs((b.pan??0)-(primary.pan??0))-Math.abs((a.pan??0)-(primary.pan??0)))[0]);
  const fallen=primary&&casualties.has(primary.target)?primary.target:casualties.values().next().value;
  const release=releaseSound(primary?.moment,units)??releaseSound(firstAttack,units);

  // Leave room for the first hit and a casualty before layering extra movements.
  const cues:Cue[]=[];
  if(shieldBreak)cues.push({sound:'shieldBreak',gain:1,delayMs:contactDelay(shieldBreak,units)});
  if(primary)cues.push(impact(primary,contactDelay(primary.moment,units),shieldBreak ? .78 : 1));
  if(fallen)cues.push({
    sound:deathSound(units.get(fallen)),gain:1,
    delayMs:Math.max(contactDelay(lastContact.get(fallen),units)+fallAfterImpactMs,contactDelay(attacks.get(fallen),units)),
  });
  if(summon)cues.push({sound:'summon',gain:summon});
  if(release)cues.push({sound:release,gain:1});
  if(secondary)cues.push(impact(secondary,contactDelay(secondary.moment,units),.55));
  return cues.slice(0,voiceLimit);
}
