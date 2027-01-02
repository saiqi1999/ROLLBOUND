import {attacks} from './attacks.js';
import published from '../tabletop/mix.json';
import effects from './assets/effects.wav?url';
import {effectSampleRate,effectSlices,type EffectSound} from './effect-slices.ts';
import {createMusicPlayer} from './music.ts';
import {isSong,type SongId,type MusicSlot} from './tracks.ts';

export const volumeGroups={
  music:{label:'音乐',level:Math.round(published.audio.volume*100)},
  actions:{label:'操作音效',level:70},
  reels:{label:'轮盘音效',level:70},
  battle:{label:'战斗与结算音效',level:68},
} as const;

type VolumeGroup=keyof typeof volumeGroups;
type EffectGroup=Exclude<VolumeGroup,'music'>;
type SoundOptions={gain?:number;rate?:number;signal?:AbortSignal;delayMs?:number;repeatKey?:string};
type Voice={
  source:AudioBufferSourceNode;gain:GainNode;group:EffectGroup;priority:number;
  startAt:number;availableAt:number;repeatKey?:string;fading?:Voice;
};
type SoundMix={group:EffectGroup;level:number;priority?:number;pitchCents?:number};
type VariantHistory={remaining:number[];last?:number};

const volumesKey='rollbound.audio.volumes.v1';
const groups=Object.keys(volumeGroups) as VolumeGroup[];
const soundMix:Record<EffectSound,SoundMix>={
  confirm:{group:'actions',level:.38},
  pickup:{group:'actions',level:.55},
  recruit:{group:'actions',level:.88,priority:1},
  spend:{group:'actions',level:.48},
  refresh:{group:'actions',level:.70,priority:1},
  freeze:{group:'actions',level:.57,priority:1},
  tag:{group:'actions',level:.72,priority:1},
  roll:{group:'reels',level:.64},
  stop:{group:'reels',level:.80,priority:1},
  link:{group:'reels',level:.87,priority:1},
  fight:{group:'battle',level:.78,priority:2},
  attackSwing:{group:'battle',level:.34,pitchCents:50},
  attackBow:{group:'battle',level:.37,pitchCents:45},
  attackCast:{group:'battle',level:.36,pitchCents:50},
  shieldContact:{group:'battle',level:.48,priority:2,pitchCents:40},
  shieldBreak:{group:'battle',level:.60,priority:2,pitchCents:35},
  deathOrc:{group:'battle',level:.42,priority:2},
  deathHuman:{group:'battle',level:.43,priority:2},
  deathDemon:{group:'battle',level:.47,priority:2},
  deathUndead:{group:'battle',level:.52,priority:2},
  deathFlesh:{group:'battle',level:.52,priority:2},
  deathGel:{group:'battle',level:.51,priority:2},
  deathBone:{group:'battle',level:.51,priority:2,pitchCents:45},
  deathArmor:{group:'battle',level:.46,priority:2,pitchCents:40},
  deathStone:{group:'battle',level:.54,priority:2,pitchCents:40},
  summon:{group:'battle',level:.85,priority:2},
  win:{group:'battle',level:.83,priority:3},
  loss:{group:'battle',level:.78,priority:3},
  verdict:{group:'battle',level:.88,priority:3},
};

export const effectVoiceLimit=4;
const voices=new Set<Voice>();
const fadingVoices=new Set<Voice>();
const variants=new Map<EffectSound,VariantHistory>();

function clampVolume(value:number){return Math.max(0,Math.min(100,Math.round(value)));}

function readVolumes(){
  const values=Object.fromEntries(groups.map(group=>[group,volumeGroups[group].level])) as Record<VolumeGroup,number>;
  try{
    const saved=JSON.parse(localStorage.getItem(volumesKey)??'{}') as Partial<typeof values>|null;
    for(const group of groups){
      const value=saved?.[group];
      if(typeof value==='number'&&Number.isFinite(value))values[group]=clampVolume(value);
    }
  }catch{/* Storage availability must not affect gameplay. */}
  return values;
}

const volumes=readVolumes();
const musicKey='rollbound.audio.tracks.v1';
const choices:Partial<Record<MusicSlot,SongId>>={};
try{
  const stored=JSON.parse(localStorage.getItem(musicKey)??'{}');
  for(const slot of ['shop','battle'] as const){
    if(isSong(stored?.[slot]))choices[slot]=stored[slot];
  }
}catch{/* Use the published mix if storage is unavailable. */}

export function musicChoice(slot:MusicSlot){return choices[slot]??'';}
export function defaultSong(slot:MusicSlot){
  const id=published.audio[slot];
  return isSong(id)?id:'off';
}
function currentSong(){
  const slot=battleMusic?'battle':'shop';
  return choices[slot]??defaultSong(slot);
}
export function setMusicChoice(slot:MusicSlot,id:string){
  if(id==='')delete choices[slot];
  else if(isSong(id))choices[slot]=id;
  else return;
  try{localStorage.setItem(musicKey,JSON.stringify(choices));}catch{/* Keep this session's choices. */}
  if(slot===(battleMusic?'battle':'shop')){
    music?.select(currentSong(),.2);
    if(volumes.music)music?.ensurePlaying();
  }
}
let context:AudioContext|undefined,buses:Record<VolumeGroup,GainNode>|undefined;
let music:ReturnType<typeof createMusicPlayer>|undefined;
let battleMusic=false;
let gesture:ReturnType<typeof attacks>|undefined,attackBus:GainNode|undefined;
let loadingGestures=false,gestureRetry=0;

async function prepareGestures(audio:AudioContext){
  if(gesture||loadingGestures||performance.now()<gestureRetry)return;
  loadingGestures=true;
  try{
    const response=await fetch(import.meta.env.BASE_URL+'soundbench/gestures.wav');
    if(!response.ok)throw new Error('Gesture reel unavailable');
    const decoder=typeof OfflineAudioContext==='function'?new OfflineAudioContext(1,1,effectSampleRate):audio;
    gesture=attacks(audio,await decoder.decodeAudioData(await response.arrayBuffer()));
  }catch{
    // The original attack slices remain available if the extra reel is offline.
    gestureRetry=performance.now()+4000;
  }finally{loadingGestures=false;}
}

function gestureBus(audio:AudioContext,battle:GainNode){
  const dry=audio.createGain(),delay=audio.createDelay(),wet=audio.createGain();
  delay.delayTime.value=.079;
  wet.gain.value=published.audio.echo;
  dry.connect(battle);
  dry.connect(delay).connect(wet).connect(battle);
  wet.connect(delay);
  return dry;
}

let effectBuffer:AudioBuffer|undefined,loadingEffects=false,effectRetry=0;

function prepareEffects(){
  if(effectBuffer||loadingEffects||performance.now()<effectRetry||
    (!context&&typeof OfflineAudioContext!=='function'))return;
  loadingEffects=true;
  void fetch(effects).then(async response=>{
    if(!response.ok)throw new Error('Effects could not be loaded');
    const decoder=typeof OfflineAudioContext==='function'?new OfflineAudioContext(1,1,effectSampleRate):context!;
    effectBuffer=await decoder.decodeAudioData(await response.arrayBuffer());
  }).catch(()=>{
    effectRetry=performance.now()+4000;
  }).finally(()=>{
    loadingEffects=false;
  });
}

function startOutput(){
  if(context)void prepareGestures(context);
  if(volumes.music)music?.ensurePlaying();
  prepareEffects();
}

function unlock(sync:()=>void){
  if(document.hidden||typeof AudioContext!=='function')return;
  if(!context){
    try{
      const audio=new AudioContext();
      const output=audio.createDynamicsCompressor();
      output.threshold.value=-3;
      output.knee.value=3;
      output.connect(audio.destination);
      buses=Object.fromEntries(groups.map(group=>{
        const bus=audio.createGain();
        bus.gain.value=volumes[group]/100;
        bus.connect(output);
        return [group,bus];
      })) as Record<VolumeGroup,GainNode>;
      context=audio;
      music=createMusicPlayer(audio,buses.music);
      music.select(currentSong(),published.audio.fade);
      attackBus=gestureBus(audio,buses.battle);
      audio.addEventListener('statechange',sync);
    }catch{return;}
  }
  prepareEffects();
  if(isAudioReady())sync();
  else void context.resume().then(sync).catch(()=>{/* Retry from the next user gesture. */});
}

export function isAudioReady(){return context?.state==='running';}

export function setBattleMusic(inBattle:boolean){
  battleMusic=inBattle;
  music?.select(currentSong(),published.audio.fade);
  if(volumes.music)music?.ensurePlaying();
}

export function bindGameAudio(onReadyChange:()=>void){
  if(typeof window.requestIdleCallback==='function')window.requestIdleCallback(prepareEffects,{timeout:1200});
  else window.setTimeout(prepareEffects,400);
  let ready=false;
  const sync=()=>{
    const running=isAudioReady();
    if(running!==ready){
      ready=running;
      onReadyChange();
    }
    if(!running)return;
    if(document.hidden)void context?.suspend().catch(()=>{});
    else startOutput();
  };
  const activate=(event:Event)=>{if(event.isTrusted)unlock(sync);};
  document.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse')activate(event);},true);
  document.addEventListener('pointerup',activate,true);
  document.addEventListener('touchend',activate,{capture:true,passive:true});
  document.addEventListener('keydown',activate,true);
  document.addEventListener('click',activate,true);
  document.addEventListener('visibilitychange',()=>{
    if(!context)return;
    if(document.hidden){
      stopEffects();
      if(context.state==='running')void context.suspend().catch(()=>{});
    }else void context.resume().then(sync).catch(()=>{});
  });
}

export function isVolumeGroup(value:string|undefined):value is VolumeGroup{
  return value!==undefined&&Object.hasOwn(volumeGroups,value);
}

export function audioVolume(group:VolumeGroup){return volumes[group];}

export function setAudioVolume(group:VolumeGroup,value:number){
  if(!Number.isFinite(value))return;
  volumes[group]=clampVolume(value);
  if(context&&buses){
    const gain=buses[group].gain,now=context.currentTime;
    gain.cancelScheduledValues(now);
    gain.setTargetAtTime(volumes[group]/100,now,.015);
    if(group==='music'&&volumes.music&&isAudioReady())music?.ensurePlaying();
    if(group!=='music'&&!volumes[group])stopEffects(group);
  }
}

export function storeAudioVolumes(){
  try{localStorage.setItem(volumesKey,JSON.stringify(volumes));}catch{/* Audio still works in this tab. */}
}

function stopVoice(voice:Voice){
  const reserved=voices.delete(voice);
  if(fadingVoices.delete(voice)||reserved)voice.source.stop();
  const fading=voice.fading;
  if(fading&&fadingVoices.delete(fading))fading.source.stop();
}

function fadeForReplacement(voice:Voice,now:number):Pick<Voice,'availableAt'|'fading'>{
  voices.delete(voice);
  if(voice.startAt>now){
    voice.source.stop();
    return {availableAt:voice.availableAt,fading:voice.fading};
  }
  const silenceAt=now+.006;
  voice.gain.gain.setValueAtTime(voice.gain.gain.value,now);
  voice.gain.gain.linearRampToValueAtTime(0,silenceAt);
  voice.source.stop(silenceAt);
  voice.fading=undefined;
  fadingVoices.add(voice);
  // The replacement cannot begin until this same voice has finished fading.
  return {availableAt:silenceAt,fading:voice};
}

export function stopEffects(group?:EffectGroup){
  for(const voice of [...voices,...fadingVoices]){
    if(group===undefined||voice.group===group)stopVoice(voice);
  }
}

function effectSlice(sound:EffectSound){
  const clips=effectSlices[sound];
  if(clips.length===1)return clips[0];
  let history=variants.get(sound);
  if(!history){
    history={remaining:[]};
    variants.set(sound,history);
  }
  if(history.remaining.length===0)history.remaining=clips.map((_,index)=>index);
  // Use every variant once per shuffle and avoid repeats across shuffles.
  const previous=history.remaining.indexOf(history.last??-1);
  const choice=Math.floor(Math.random()*(history.remaining.length-Number(previous>=0)));
  const [index]=history.remaining.splice(previous>=0&&choice>=previous?choice+1:choice,1);
  history.last=index;
  return clips[index];
}

export function playSound(sound:EffectSound,options:SoundOptions={}){
  const {group,level,priority=0,pitchCents=0}=soundMix[sound];
  if(!context||!buses||!isAudioReady()||!volumes[group]||
    document.hidden||options.signal?.aborted)return;

  const now=context.currentTime;
  const lane=sound==='attackSwing'||sound==='attackBow'||sound==='attackCast'?sound:undefined;
  const custom=lane&&gesture?gesture(lane,now):undefined;
  // An intentional rest in the new mix must not trigger the old attack slice.
  if(lane&&gesture&&!custom)return;
  const buffer=custom?.buffer??effectBuffer;
  if(!buffer)return;
  if(options.repeatKey&&[...voices].some(voice=>voice.repeatKey===options.repeatKey&&now-voice.startAt<.055))return;
  let slot:Pick<Voice,'availableAt'|'fading'>={availableAt:now};
  if(voices.size>=effectVoiceLimit){
    // Set iteration gives the oldest voice precedence when priorities match.
    let weakest:Voice|undefined;
    for(const voice of voices){
      if(!weakest||voice.priority<weakest.priority)weakest=voice;
    }
    if(!weakest||weakest.priority>priority)return;
    slot=fadeForReplacement(weakest,now);
  }
  const source=context.createBufferSource();
  const gain=context.createGain();
  gain.gain.value=(custom?.gain??level)*(options.gain??1);
  source.buffer=buffer;
  const cents=!custom&&pitchCents?(2*Math.random()-1)*pitchCents:0;
  source.playbackRate.value=(options.rate??1)*(custom?.rate??2**(cents/1200));
  source.connect(gain);
  gain.connect(custom?attackBus!:buses[group]);
  const startAt=Math.max(slot.availableAt,now+(options.delayMs??0)/1000);
  const voice:Voice={source,gain,group,priority,startAt,repeatKey:options.repeatKey,...slot};
  source.onended=()=>{
    voices.delete(voice);
    fadingVoices.delete(voice);
    source.disconnect();
    gain.disconnect();
  };
  if(custom)source.start(startAt);
  else{
    const [offset,length]=effectSlice(sound);
    source.start(startAt,offset/effectSampleRate,length/effectSampleRate);
  }
  voices.add(voice);
}
