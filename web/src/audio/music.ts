import {musicUrl,type SongId} from './tracks.ts';

type Playable=Exclude<SongId,'off'>;
type Track={id:Playable;source:AudioBufferSourceNode;gain:GainNode;started:number;fade:number};

export function createMusicPlayer(context:AudioContext,output:GainNode){
  const buffers=new Map<Playable,Promise<AudioBuffer>>();
  let active:Track|undefined,requested:SongId='off';
  let fadeSeconds=.24,retryAfter=0,loading:Playable|undefined;

  function load(id:Playable){
    const saved=buffers.get(id);
    if(saved)return saved;
    const pending=fetch(musicUrl(id)).then(async response=>{
      if(!response.ok)throw new Error('Music could not be loaded');
      return context.decodeAudioData(await response.arrayBuffer());
    }).catch(error=>{
      buffers.delete(id);
      throw error;
    });
    buffers.set(id,pending);
    return pending;
  }

  function fadeOut(when:number,seconds:number){
    if(!active)return;
    const {source,gain,started,fade}=active;
    const currentGain=Math.max(0,Math.min(1,(when-started)/fade));
    gain.gain.cancelScheduledValues(when);
    gain.gain.setValueAtTime(currentGain,when);
    gain.gain.linearRampToValueAtTime(0,when+seconds);
    source.onended=()=>{source.disconnect();gain.disconnect();};
    source.stop(when+seconds);
    active=undefined;
  }

  function ensurePlaying(){
    const id=requested;
    if(id==='off'||context.state!=='running'||loading===id||active?.id===id||
      performance.now()<retryAfter)return;
    loading=id;
    void load(id).then(buffer=>{
      // A later choice or a phase change may have overtaken the download.
      if(id!==requested||active?.id===id)return;
      const when=context.currentTime,fade=active?fadeSeconds:.24;
      const source=context.createBufferSource(),gain=context.createGain();
      source.buffer=buffer;
      source.loop=true;
      gain.gain.setValueAtTime(0,when);
      gain.gain.linearRampToValueAtTime(1,when+fade);
      source.connect(gain).connect(output);
      source.start(when);
      fadeOut(when,fade);
      active={id,source,gain,started:when,fade};
    }).catch(()=>{
      if(requested===id)retryAfter=performance.now()+5000;
    }).finally(()=>{
      if(loading===id)loading=undefined;
    });
  }

  function select(id:SongId,fade:number){
    if(id===requested)return;
    requested=id;
    fadeSeconds=fade;
    retryAfter=0;
    if(id==='off')fadeOut(context.currentTime,fade);
  }

  return {ensurePlaying,select};
}
