import effects from './assets/effects.wav?url';
import {effectSampleRate,effectSlices} from './effect-slices.ts';
import {createMusicPlayer} from './music.ts';

export const audioChannels={
  music:{label:'音乐',level:35},
  actions:{label:'操作音效',level:70},
  reels:{label:'轮盘音效',level:70},
  battle:{label:'战斗与结算音效',level:68},
} as const;

type AudioChannel=keyof typeof audioChannels;
type EffectChannel=Exclude<AudioChannel,'music'>;
type Sound=keyof typeof effectSlices;
type SoundOptions={gain?:number;rate?:number;signal?:AbortSignal};
type Voice={source:AudioBufferSourceNode;gain:GainNode};
type SoundMix={channel:EffectChannel;level:number;gap?:number};

const volumesKey='rollbound.audio.volumes.v1';
const channels=Object.keys(audioChannels) as AudioChannel[];
const soundMix:Record<Sound,SoundMix>={
  confirm:{channel:'actions',level:.38},
  pickup:{channel:'actions',level:.55},
  place:{channel:'actions',level:.88},
  spend:{channel:'actions',level:.48},
  refresh:{channel:'actions',level:.70},
  tag:{channel:'actions',level:.72},
  roll:{channel:'reels',level:.64},
  stop:{channel:'reels',level:.80},
  link:{channel:'reels',level:.87},
  fight:{channel:'battle',level:.78},
  hit:{channel:'battle',level:.55,gap:.075},
  shield:{channel:'battle',level:.82,gap:.085},
  summon:{channel:'battle',level:.85,gap:.10},
  win:{channel:'battle',level:.88},
  loss:{channel:'battle',level:.83},
  verdict:{channel:'battle',level:.88},
};

const channelPlayback={
  actions:{voices:new Set<Voice>(),generation:0,limit:3},
  reels:{voices:new Set<Voice>(),generation:0,limit:3},
  battle:{voices:new Set<Voice>(),generation:0,limit:4},
};

function clampVolume(value:number){return Math.max(0,Math.min(100,Math.round(value)));}

function readVolumes(){
  const values=Object.fromEntries(channels.map(channel=>[channel,audioChannels[channel].level])) as Record<AudioChannel,number>;
  try{
    const saved=JSON.parse(localStorage.getItem(volumesKey)??'{}') as Partial<typeof values>|null;
    for(const channel of channels){
      const value=saved?.[channel];
      if(typeof value==='number'&&Number.isFinite(value))values[channel]=clampVolume(value);
    }
  }catch{/* Storage availability must not affect gameplay. */}
  return values;
}

const volumes=readVolumes();
let context:AudioContext|undefined,buses:Record<AudioChannel,GainNode>|undefined;
let music:(()=>void)|undefined,resuming:Promise<void>|undefined;
let effectBytes:Promise<ArrayBuffer|undefined>|undefined,effectDecoding:Promise<void>|undefined;
let effectBuffer:AudioBuffer|undefined,effectRetry=0;
const lastPlayed=new Map<Sound,number>();

function prefetchEffects(){
  effectBytes??=fetch(effects).then(response=>{
    if(!response.ok)throw new Error('Effects could not be loaded');
    return response.arrayBuffer();
  }).catch(()=>{
    effectBytes=undefined;
    effectRetry=performance.now()+4000;
    return undefined;
  });
  return effectBytes;
}

function prepareEffects(){
  if(effectBuffer||effectDecoding||!context||performance.now()<effectRetry)return effectDecoding;
  const audio=context;
  effectDecoding=prefetchEffects().then(async bytes=>{
    if(bytes)effectBuffer=await audio.decodeAudioData(bytes);
  }).catch(()=>{
    effectBytes=undefined;
    effectRetry=performance.now()+4000;
  }).finally(()=>{
    effectBytes=undefined;
    effectDecoding=undefined;
  });
  return effectDecoding;
}

function startOutput(){
  if(volumes.music)music?.();
  void prepareEffects();
}

function unlock(){
  if(document.hidden||typeof AudioContext!=='function')return;
  if(!context){
    try{
      const audio=new AudioContext();
      const output=audio.createDynamicsCompressor();
      output.threshold.value=-3;
      output.knee.value=3;
      output.connect(audio.destination);
      buses=Object.fromEntries(channels.map(channel=>{
        const bus=audio.createGain();
        bus.gain.value=volumes[channel]/100;
        bus.connect(output);
        return [channel,bus];
      })) as Record<AudioChannel,GainNode>;
      context=audio;
      music=createMusicPlayer(audio,buses.music);
    }catch{return;}
  }
  if(context.state==='running'){
    startOutput();
  }else if(!resuming){
    const audio=context;
    resuming=audio.resume().then(()=>{
      if(document.hidden)void audio.suspend().catch(()=>{});
      else startOutput();
    }).catch(()=>{/* Retry from the next user gesture. */}).finally(()=>{resuming=undefined;});
  }
}

export function bindGameAudio(){
  const prepare=()=>{void prefetchEffects();};
  if(typeof window.requestIdleCallback==='function')window.requestIdleCallback(prepare,{timeout:1200});
  else window.setTimeout(prepare,400);
  const activate=(event:Event)=>{if(event.isTrusted)unlock();};
  document.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse')activate(event);},true);
  document.addEventListener('pointerup',activate,true);
  document.addEventListener('touchend',activate,{capture:true,passive:true});
  document.addEventListener('keydown',activate,true);
  document.addEventListener('click',activate,true);
  document.addEventListener('visibilitychange',()=>{
    if(!context)return;
    if(document.hidden){
      for(const channel of ['actions','reels','battle'] as const)stopEffects(channel);
      if(context.state==='running')void context.suspend().catch(()=>{});
    }else unlock();
  });
}

export function isAudioChannel(value:string|undefined):value is AudioChannel{
  return value!==undefined&&Object.hasOwn(audioChannels,value);
}

export function audioVolume(channel:AudioChannel){return volumes[channel];}

export function setAudioVolume(channel:AudioChannel,value:number){
  if(!Number.isFinite(value))return;
  volumes[channel]=clampVolume(value);
  if(context&&buses){
    const gain=buses[channel].gain,now=context.currentTime;
    gain.cancelScheduledValues(now);
    gain.setTargetAtTime(volumes[channel]/100,now,.015);
    if(channel==='music'&&volumes.music)music?.();
    if(channel!=='music'&&!volumes[channel])stopEffects(channel);
  }
}

export function storeAudioVolumes(){
  try{localStorage.setItem(volumesKey,JSON.stringify(volumes));}catch{/* Audio still works in this tab. */}
}

export function stopEffects(channel:EffectChannel){
  const playback=channelPlayback[channel];
  playback.generation++;
  for(const voice of playback.voices)voice.source.stop();
  playback.voices.clear();
}

export function playSound(sound:Sound,options:SoundOptions={}){
  const audio=context,outputs=buses;
  const {channel,level,gap=0}=soundMix[sound];
  if(!audio||!outputs||!volumes[channel]||document.hidden||options.signal?.aborted)return;

  const playback=channelPlayback[channel],generation=playback.generation;
  function start(buffer:AudioBuffer){
    if(!audio||!outputs||audio.state!=='running'||document.hidden||!volumes[channel]||
      playback.generation!==generation||options.signal?.aborted)return;
    const now=audio.currentTime,previous=lastPlayed.get(sound);
    if(previous!==undefined&&now-previous<gap)return;
    lastPlayed.set(sound,now);

    if(playback.voices.size>=playback.limit){
      const oldest=playback.voices.values().next().value!;
      oldest.source.stop();
      playback.voices.delete(oldest);
    }
    const source=audio.createBufferSource();
    const gain=audio.createGain();
    gain.gain.value=level*(options.gain??1);
    source.buffer=buffer;
    source.playbackRate.value=options.rate??1;
    source.connect(gain).connect(outputs[channel]);
    const voice={source,gain};
    playback.voices.add(voice);
    source.onended=()=>{
      playback.voices.delete(voice);
      source.disconnect();
      gain.disconnect();
    };
    const [offset,length]=effectSlices[sound];
    source.start(0,offset/effectSampleRate,length/effectSampleRate);
  }

  if(effectBuffer&&audio.state==='running')start(effectBuffer);
  else{
    const requested=performance.now();
    void Promise.all([prepareEffects(),resuming]).then(()=>{
      if(effectBuffer&&performance.now()-requested<100)start(effectBuffer);
    });
  }
}
