import effects from './assets/effects.wav?url';
import {effectSampleRate,effectSlices,type EffectSound} from './effect-slices.ts';
import {createMusicPlayer} from './music.ts';

export const volumeGroups={
  music:{label:'音乐',level:35},
  actions:{label:'操作音效',level:70},
  reels:{label:'轮盘音效',level:70},
  battle:{label:'战斗与结算音效',level:68},
} as const;

type VolumeGroup=keyof typeof volumeGroups;
type EffectGroup=Exclude<VolumeGroup,'music'>;
type SoundOptions={gain?:number;rate?:number;signal?:AbortSignal};
type Voice={source:AudioBufferSourceNode;group:EffectGroup;priority:number};
type SoundMix={group:EffectGroup;level:number;priority?:number};
type VariantHistory={remaining:number[];last?:number};

const volumesKey='rollbound.audio.volumes.v1';
const groups=Object.keys(volumeGroups) as VolumeGroup[];
const soundMix:Record<EffectSound,SoundMix>={
  confirm:{group:'actions',level:.38},
  pickup:{group:'actions',level:.55},
  place:{group:'actions',level:.88,priority:1},
  spend:{group:'actions',level:.48},
  refresh:{group:'actions',level:.70,priority:1},
  freeze:{group:'actions',level:.57,priority:1},
  tag:{group:'actions',level:.72,priority:1},
  roll:{group:'reels',level:.64},
  stop:{group:'reels',level:.80,priority:1},
  link:{group:'reels',level:.87,priority:1},
  fight:{group:'battle',level:.78,priority:2},
  hitArrow:{group:'battle',level:.56,priority:1},
  hitClash:{group:'battle',level:.60,priority:1},
  hitImpact:{group:'battle',level:.48,priority:1},
  hitFel:{group:'battle',level:.48,priority:1},
  hitMagic:{group:'battle',level:.55,priority:1},
  shield:{group:'battle',level:.82,priority:2},
  summon:{group:'battle',level:.85,priority:2},
  win:{group:'battle',level:.88,priority:3},
  loss:{group:'battle',level:.83,priority:3},
  verdict:{group:'battle',level:.88,priority:3},
};

export const effectVoiceLimit=3;
const voices=new Set<Voice>();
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
let context:AudioContext|undefined,buses:Record<VolumeGroup,GainNode>|undefined;
let music:ReturnType<typeof createMusicPlayer>|undefined;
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
      audio.addEventListener('statechange',sync);
    }catch{return;}
  }
  prepareEffects();
  if(isAudioReady())sync();
  else void context.resume().then(sync).catch(()=>{/* Retry from the next user gesture. */});
}

export function isAudioReady(){return context?.state==='running';}

export function advanceShopMusic(){music?.advanceTrack();}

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
  voices.delete(voice);
  voice.source.stop();
}

export function stopEffects(group?:EffectGroup){
  for(const voice of voices){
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
  const {group,level,priority=0}=soundMix[sound];
  if(!context||!buses||!effectBuffer||!isAudioReady()||!volumes[group]||
    document.hidden||options.signal?.aborted)return;

  if(voices.size>=effectVoiceLimit){
    // Set iteration gives the oldest voice precedence when priorities match.
    let weakest:Voice|undefined;
    for(const voice of voices){
      if(!weakest||voice.priority<weakest.priority)weakest=voice;
    }
    if(!weakest||weakest.priority>priority)return;
    stopVoice(weakest);
  }
  const source=context.createBufferSource();
  const gain=context.createGain();
  gain.gain.value=level*(options.gain??1);
  source.buffer=effectBuffer;
  source.playbackRate.value=options.rate??1;
  source.connect(gain).connect(buses[group]);
  const voice={source,group,priority};
  source.onended=()=>{
    voices.delete(voice);
    source.disconnect();
    gain.disconnect();
  };
  const [offset,length]=effectSlice(sound);
  source.start(0,offset/effectSampleRate,length/effectSampleRate);
  voices.add(voice);
}
