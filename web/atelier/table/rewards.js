import {add,ease,mix,clamp,rad} from './plan.js'
import {spin} from './geometry.js'

// One item per physical reward, even when the destination is a counted stack.
// Resolve the fan slot by tag every frame. Refreshes and other purchases move it.
export function rewards(ids,now,p){
 return ids.map((tag,i)=>({tag,start:now+i*p.giftBeat,index:i}))
}
export const giftDuration=p=>p.giftHold+p.giftFlight
export function giftPose(target,cam,p,age,index){
 const u=clamp((age-p.giftHold)/p.giftFlight),flight=ease(u)
 const appear=ease(age/Math.min(.19,p.giftHold))
 const stride=cam.d*.395
 const depth=Math.min(stride,4.2)+.12*index
 const origin=add(cam.eye,cam.basis[2],-depth)
 const aim=add(origin,cam.basis[0],(index%2?1:-1)*Math.min(index,1)*depth*.095/cam.f)
 const center=aim.map((v,i)=>mix(v,target.center[i],flight))
 const angle=rad*((index%2?6:-6)*(1-appear)+Math.sin(u*Math.PI)*5)
 const face=spin(cam.basis,angle)
 const axis=face.map((a,i)=>a.map((v,j)=>mix(v,target.axis[i][j],flight)))
 const opening=p.giftSize*depth*2/(cam.f*p.length)
 const size=mix(opening*appear*(1+.075*Math.sin(appear*Math.PI)),target.size,flight)
 return {center,axis,size,light:appear*(1-flight)}
}
