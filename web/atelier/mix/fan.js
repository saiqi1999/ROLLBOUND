import {offers} from '../hand.js'
import {cardsFor} from '../../src/tabletop/model.js'
import {tagIds} from '../../src/magic-tags.ts'
import {add,clamp,ease,mix,rad} from '../table/plan.js'
import {spin,tilt} from '../table/geometry.js'
import {fanPose} from '../table/fan.js'

export function samples(run,icons,h,fan,gift=false){
 const stored=fan.owned?Math.max(0,h.count-4):0
 const tags=Object.fromEntries(tagIds.slice(0,stored).map((k,i)=>[k,i%3+1]))
 if(gift)Object.assign(tags,{midas:2,midasBomb:1})
 const count=Math.min(h.count-stored,20-Object.keys(tags).length)
 const shop={...run.shop,offers:offers({...h,count})}
 const hand=cardsFor({...run,shop,tagInventory:tags},icons,Array.from({length:h.frozen},(_,i)=>i))
 const offset=hand.handCards.length-count
 hand.handCards.forEach((c,i)=>{c.personalName=shop.offers[i-offset]?.identity?.personalName})
 return hand
}

// Work in projected screen units. The depth of each layer changes for
// occlusion, but adding more cards does not resize the existing card faces.
export function fanLayout(p,cam,aspect,n,h,fan){
 const amount=ease((n-fan.start)/(fan.full-fan.start))
 const fill=(fan.flow===1?fan.wide:mix(fan.narrow,fan.wide,amount))/100
 const depth=Math.max(1.5,Math.min(cam.d*.81,12.4-p.front))
 const size=p.size*h.width/100
 const width=p.width*size,height=p.length*size
 const half=depth/cam.f,view=2*half*aspect
 const angle=n<2?0:h.angle*rad
 const margin=width+height*Math.sin(angle)+view*.022
 const gap=Math.min(width*(1-h.spread/100),Math.max(0,view*fill-margin)/Math.max(1,n-1))
 const visible=n===1?1:clamp((gap-height*.6*angle*2/(n-1))/width)
 function pose(plan,lens,ratio,count,i,fold,raised,time,chosen){
  if(fan.flow===2)return fanPose(plan,lens,ratio,count,i,fold,raised,time,chosen)
  const down=ease(fold),focus=ease(raised)*(1-down)
  const f=i-(count-1)/2,side=count===1?0:f*2/(count-1)
  const d=depth-i*.061-(count*.061+.24)*focus
  const scale=Math.max(.2,d/depth)
  const tiltAngle=plan.tilt*rad*(1-down)
  const turn=-side*angle*(1-down)*(1-focus)
  const axis=tilt(spin(lens.basis,turn),tiltAngle)
  const sizeHere=size*scale*mix(1,.82,down)*mix(1,plan.enlarge/100,focus)
  const open=half*(-.46+.25*plan.handY-.02*(h.rise*side*side+fan.lower*amount))+plan.lift*focus
  const closed=(d-sizeHere*plan.thick*.5-.003)/lens.f*(-1+.02*plan.edge)-plan.length*sizeHere*.5
  const y=mix(open*scale,closed,down)-ease(time/.56)*(half+height)
  const x=gap*f*scale*mix(1,.69,down)
  const [right,up,back]=lens.basis
  return {center:add(add(add(lens.eye,back,-d),right,x),up,y),axis,size:sizeHere}
 }
 return {pose,visible:fan.flow===2?Math.min(1,3.1/Math.max(1,n-1)):visible}
}
