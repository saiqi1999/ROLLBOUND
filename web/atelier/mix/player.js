import cuts from './cuts.json'
import oldUrl from '../../src/audio/assets/effects.wav?url'
import {effectSlices} from '../../src/audio/effect-slices.ts'
import {lanes,variation} from './settings.js'

const file=name=>import.meta.env.BASE_URL+'soundbench/'+name
export function player(settings,message){
 let ctx,music,fx,delay,wet,nowPlaying,requested,epoch=0,enabled=false
 let lastTime=-1
 const buffers=new Map(),previous={},active=new Set()
 function buffer(key){
  if(!buffers.has(key)){
   const url=key==='native'?oldUrl:file(key==='hits'?'gestures.wav':key+'.mp3')
   const pending=fetch(url).then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()})
    .then(bytes=>ctx.decodeAudioData(bytes)).catch(()=>{buffers.delete(key);throw Error('音频载入失败，请重新试听')})
   buffers.set(key,pending)
  }
  return buffers.get(key)
 }
 function levels(){
  if(!ctx)return
  const s=settings()
  for(const [target,value] of [[music,s.volume],[fx,s.level],[wet,s.echo]]){
   target.gain.setTargetAtTime(value,ctx.currentTime,.02)
  }
 }
 function enable(){
  if(!ctx){
   ctx=new AudioContext()
   const compressor=ctx.createDynamicsCompressor()
   compressor.threshold.value=-12;compressor.ratio.value=5;compressor.connect(ctx.destination)
   music=ctx.createGain();fx=ctx.createGain();delay=ctx.createDelay();wet=ctx.createGain()
   delay.delayTime.value=.079
   music.connect(compressor);fx.connect(compressor);fx.connect(delay).connect(wet).connect(compressor)
   wet.connect(delay)
   levels()
  }
  enabled=true
  if(ctx.state!=='running')ctx.resume().catch(()=>message('请再次点击开启声音'))
  buffer('hits').catch(e=>message(e.message))
 }
 function fadeOut(seconds){
  if(!nowPlaying)return
  const {src,gain}=nowPlaying,t=ctx.currentTime
  gain.gain.cancelScheduledValues(t);gain.gain.setValueAtTime(gain.gain.value,t)
  gain.gain.linearRampToValueAtTime(0,t+seconds)
  src.stop(t+seconds+.02);nowPlaying=null
 }
 async function song(key){
  if(!enabled||key===requested)return
  requested=key
  const ticket=++epoch
  if(key==='off'){fadeOut(.18);return}
  try{
   const clip=await buffer(key)
   if(!enabled||ticket!==epoch)return
   const fade=nowPlaying?settings().fade:.13
   fadeOut(fade)
   const src=ctx.createBufferSource(),gain=ctx.createGain()
   src.buffer=clip;src.loop=true;src.connect(gain).connect(music)
   const t=ctx.currentTime
   gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(1,t+fade)
   src.start(t);nowPlaying={src,gain}
  }catch(e){if(ticket===epoch){requested=null;message(e.message)}}
 }
 function silence(){
  enabled=false;epoch++;requested=null
  if(!ctx)return
  fadeOut(.06)
  for(const voice of active)voice.stop()
  lastTime=-1
 }
 async function hit(lane,choice,solo=false){
  if(!enabled||!lanes[lane])return
  const cfg=settings(),track=cfg[lane],t=ctx.currentTime
  if(!solo&&(t-lastTime<cfg.interval/1000||active.size>=8))return
  const key=choice??variation(track.pool,previous[lane])
  if(!key)return
  previous[lane]=key
  if(!solo)lastTime=t
  const alt=track.accent,extra=alt!=='off'&&alt!==key&&!choice&&cfg.layer>0
  try{
   const [sample,layer]=await Promise.all([buffer(key==='native'?'native':'hits'),extra?buffer('hits'):null])
   if(!enabled||(!solo&&ctx.currentTime-t>.24))return
   const rate=choice?1:1+(2*Math.random()-1)*cfg.variation/100
   const volume=track.gain*(choice?1:1-Math.random()*cfg.distance/100)
   function play(buf,id,level,offset){
    const native=id==='native'
    const [start,n]=native?effectSlices[lane][Math.random()<.5?0:1]:cuts[id]
    const src=ctx.createBufferSource(),gain=ctx.createGain()
    src.buffer=buf;src.playbackRate.value=rate
    gain.gain.value=volume*level
    src.connect(gain).connect(fx);active.add(src);src.onended=()=>active.delete(src)
    src.start(ctx.currentTime+offset,start/24000,n/24000)
   }
   play(sample,key,1,0)
   if(extra)play(layer,alt,cfg.layer,.017)
  }catch(e){message(e.message)}
 }
 return {enable,levels,song,silence,hit,get on(){return enabled}}
}
