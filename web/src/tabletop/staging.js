import {overheadFrame} from '../../atelier/mix/overhead.js'
import {clamp,ease,mix} from '../../atelier/table/plan.js'

export function cameraMix(p,cfg,n,time,rise){
 if(!cfg?.mode)return p
 const u=clamp((n-cfg.start)/(cfg.full-cfg.start))
 const t=ease(cfg.curve===1?1-(1-u)**2:cfg.curve===2?u*u:u)*ease((time-rise)/cfg.duration)
 const out={...p}
 for(const k of ['angle','dolly','aim','fov'])out[k]=mix(p[k],cfg[k],t)
 return out
}

// Effects are frame-local. The light rises on the actual contact frame,
// then falls off on the same playback clock as the fighter animation.
export function lightingFrame(staging,elapsed=1){
 const {impact}=staging
 const layers={...staging.layers}
 if(elapsed<.6){
  const t=ease(elapsed/.6)
  for(const k in layers)layers[k]=mix(1,layers[k],t)
 }
 const lights=[]
 return {impact,layers,lights,overhead:overheadFrame(staging.overhead,elapsed),
  flash(age){return age>=0&&age*1000<impact.flash?impact.white:0},
  hit(q,side,age){
   if(!impact.power||!(age>=0&&age*1000<impact.life))return
   const strength=impact.power*(1-ease(age*1000/impact.life))
   lights.push([q[0]+(side?-1:1)*impact.reach,impact.height,q[2]+impact.reach*.78,strength])
  }}
}

// Animate the shot and fade in the per-layer grade before the first unit rises.
export function battleView(plan,staging,count,time,rise){
 const pose=cameraMix(plan,staging.camera,count,time,rise)
 if(time<rise-.6)return pose
 return {...pose,battleFX:lightingFrame(staging,time-rise+.6)}
}
