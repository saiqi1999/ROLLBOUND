import {processPCM,slicePCM} from '../../atelier/mix/clip.js'
import published from '../tabletop/mix.json' with {type:'json'}

export function variation(pool,previous,random=Math.random){
 const options=pool.length>1?pool.filter(i=>i!==previous):pool
 return options[Math.floor(random()*options.length)]
}

// Compile the selected gesture slices once, with the same PCM edits as the
// workbench. Unselected drafts stay editable without entering the sound pool.
export function attacks(ctx,reel,random=Math.random){
 const cfg=published.audio,previous={},samples=new Map()
 let last=-Infinity
 for(const lane of ['attackSwing','attackBow','attackCast']){
  for(const id of cfg[lane].pool){
   if(samples.has(id))continue
   const pcm=processPCM(slicePCM(reel,id),cfg.edits[id])
   const buffer=ctx.createBuffer(1,pcm.length,reel.sampleRate)
   buffer.copyToChannel(pcm,0)
   samples.set(id,buffer)
  }
 }
 return (lane,now)=>{
  if(now-last<cfg.interval/1000)return
  const track=cfg[lane],id=variation(track.pool,previous[lane],random)
  if(!id)return
  last=now
  previous[lane]=id
  return {buffer:samples.get(id),rate:1+(2*random()-1)*cfg.variation/100,
   gain:cfg.level*track.gain*(1-random()*cfg.distance/100)}
 }
}
