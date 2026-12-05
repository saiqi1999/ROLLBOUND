import bossMusic from './assets/m5-action-boss-battle.mp3?url';
import curiousMusic from './assets/m2-curious-theme.mp3?url';

const tracks=[bossMusic,curiousMusic];
const fadeSeconds=5;
const trackSecondsBeforeShopSwitch=210;

type Track={index:number;source:AudioBufferSourceNode;gain:GainNode;started:number;fade:number};

export function createMusicPlayer(context:AudioContext,output:GainNode){
  const buffers=new Map<number,Promise<AudioBuffer>>();
  let active:Track|undefined;
  let requestedIndex=0,transitioning=false,loading=false,retryAfter=0;

  function start(index:number,buffer:AudioBuffer,when:number,fade:number):Track{
    const source=context.createBufferSource();
    const gain=context.createGain();
    source.buffer=buffer;
    source.loop=true;
    gain.gain.setValueAtTime(0,when);
    gain.gain.linearRampToValueAtTime(1,when+fade);
    source.connect(gain).connect(output);
    source.start(when);
    return {index,source,gain,started:when,fade};
  }

  function load(index:number){
    const saved=buffers.get(index);
    if(saved)return saved;
    const pending=fetch(tracks[index]).then(async response=>{
      if(!response.ok)throw new Error('Music could not be loaded');
      return context.decodeAudioData(await response.arrayBuffer());
    }).catch(error=>{
      buffers.delete(index);
      throw error;
    });
    buffers.set(index,pending);
    return pending;
  }

  function ensurePlaying(){
    if(context.state!=='running'||loading||transitioning||active?.index===requestedIndex||
      performance.now()<retryAfter)return;
    loading=true;
    const outgoing=active;
    const index=requestedIndex;
    void load(index).then(buffer=>{
      if(index!==requestedIndex)return;
      const when=context.currentTime;
      active=start(index,buffer,when,outgoing?fadeSeconds:.24);
      if(!outgoing){
        void load((index+1)%tracks.length).catch(()=>{});
        return;
      }

      const end=when+fadeSeconds;
      const currentGain=Math.max(0,Math.min(1,(when-outgoing.started)/outgoing.fade));
      const gain=outgoing.gain.gain;
      gain.cancelScheduledValues(when);
      gain.setValueAtTime(currentGain,when);
      gain.linearRampToValueAtTime(0,end);
      transitioning=true;
      outgoing.source.onended=()=>{
        outgoing.source.disconnect();
        outgoing.gain.disconnect();
        transitioning=false;
        ensurePlaying();
      };
      outgoing.source.stop(end);
    }).catch(()=>{
      // A failed download leaves the current track looping.
      if(outgoing)requestedIndex=outgoing.index;
      retryAfter=performance.now()+5000;
    }).finally(()=>{
      loading=false;
      if(index!==requestedIndex)ensurePlaying();
    });
  }

  function advanceTrack(){
    if(!active||context.state!=='running'||loading||transitioning||performance.now()<retryAfter||
      context.currentTime-active.started<trackSecondsBeforeShopSwitch)return;
    requestedIndex=(active.index+1)%tracks.length;
    ensurePlaying();
  }

  return {ensurePlaying,advanceTrack};
}
