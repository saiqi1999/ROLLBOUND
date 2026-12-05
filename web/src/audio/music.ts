import bossMusic from './assets/m5-action-boss-battle.mp3?url';
import curiousMusic from './assets/m2-curious-theme.mp3?url';

const tracks=[bossMusic,curiousMusic];
const targetSeconds=180;
const fadeSeconds=2;

type Track={index:number;source:AudioBufferSourceNode;gain:GainNode;started:number;duration:number};

export function musicLoopEnd(duration:number,started:number,now:number){
  const nearTarget=Math.round(targetSeconds/duration);
  const stillReachable=Math.ceil((now+fadeSeconds+.06-started)/duration);
  return started+duration*Math.max(1,nearTarget,stillReachable);
}

export function createMusicPlayer(context:AudioContext,output:GainNode){
  const buffers=new Map<number,AudioBuffer>();
  let active:Track|undefined;
  let queued=false,loading=false,retryAfter=0;

  function start(index:number,buffer:AudioBuffer,when:number,fade:number):Track{
    const source=context.createBufferSource();
    const gain=context.createGain();
    source.buffer=buffer;
    source.loop=true;
    gain.gain.setValueAtTime(0,when);
    gain.gain.linearRampToValueAtTime(1,when+fade);
    source.connect(gain).connect(output);
    source.start(when);
    return {index,source,gain,started:when,duration:buffer.duration};
  }

  async function load(index:number){
    const saved=buffers.get(index);
    if(saved)return saved;
    const response=await fetch(tracks[index]);
    if(!response.ok)throw new Error('Music could not be loaded');
    const buffer=await context.decodeAudioData(await response.arrayBuffer());
    buffers.set(index,buffer);
    return buffer;
  }

  function ensurePlaying(){
    if(loading||queued||performance.now()<retryAfter)return;
    loading=true;
    const outgoing=active;
    const index=outgoing?(outgoing.index+1)%tracks.length:0;
    void load(index).then(buffer=>{
      if(!outgoing){
        active=start(index,buffer,context.currentTime+.025,.24);
        return;
      }

      // End on a whole loop close to three minutes, including the crossfade.
      const end=musicLoopEnd(outgoing.duration,outgoing.started,context.currentTime);
      const overlap=end-fadeSeconds;
      const incoming=start(index,buffer,overlap,fadeSeconds);
      outgoing.gain.gain.setValueAtTime(1,overlap);
      outgoing.gain.gain.linearRampToValueAtTime(0,end);
      outgoing.source.onended=()=>{
        outgoing.source.disconnect();
        outgoing.gain.disconnect();
        active=incoming;
        queued=false;
        ensurePlaying();
      };
      queued=true;
      outgoing.source.stop(end);
    }).catch(()=>{
      // A failed download leaves the current track looping.
      retryAfter=performance.now()+5000;
    }).finally(()=>{
      loading=false;
      if(!outgoing&&active)ensurePlaying();
    });
  }

  return ensurePlaying;
}
