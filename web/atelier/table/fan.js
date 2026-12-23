import {rotate} from './board.js'
import {add,clamp,ease,mix,rad} from './plan.js'
import {spin,tilt} from './geometry.js'

// Shop and hand share a lens. Only the cards move as the player aims or spins.
export function updateFan(s,p,step){
 const down=s.collapsed||s.chosen>=0||s.spinAt>=0||s.slides.size>0
 const next=clamp(s.fold+(down?1:-1)*step*1000/p.foldMs)
 let changed=next!==s.fold
 s.fold=next
 s.raised.length=s.handCards.length
 for(let i=0;i<s.handCards.length;i++){
  const hovered=!down&&!s.t&&(s.pressed==='h'+i||s.hover==='h'+i)
  const old=s.raised[i]||0
  s.raised[i]=clamp(old+(hovered?1:-1)*step/.12)
  if(s.raised[i]!==old)changed=true
 }
 return changed
}

export function fanPose(p,cam,aspect,count,i,fold,raised,time,chosen=false){
 const down=ease(fold),focus=ease(raised)*(1-down),exit=ease(time/.56)
 const f=i-(count-1)/2
 const [right,up,back]=cam.basis
 const depth=Math.max(1.5,Math.min(cam.d*.81,12.4-p.front)-i*.052-(.32+Math.max(0,count-5)*.052)*focus)
 const half=depth/cam.f
 const size=p.size*mix(1,.82,down)*mix(1,p.enlarge/100,focus)
 // With extra tags, overlap the fan inside the two brass controls. Keep
 // the physical card scale, readable top edge and projected centre unchanged.
 const arc=f*Math.min(1,3/Math.max(1,count-1))
 const turn=-p.fan*arc*rad*(1-down)*(1-focus)
 const axis=tilt(spin(cam.basis,turn),p.tilt*rad*(1-down))
 const spread=p.width*p.size*p.spread*mix(.82,.55,down)
 const span=count>4?Math.min(aspect,1.045*cam.f*Math.tan(20*rad)):aspect
 const room=Math.max(0,(2*span*half-p.width*p.size*1.19)/Math.max(1,count-1))
 const x=f*Math.min(spread,room)
 const open=half*(-.46-.036*Math.abs(arc)+.25*p.handY)+focus*p.lift
 // Keep a small lip at the screen edge, independent of depth and card size.
 const closed=(depth-size*p.thick*.5-.003)/cam.f*(-1+.02*p.edge)-p.length*size*.5
 const y=mix(open,closed,down)+down*(chosen?.06*half:0)-exit*(half+p.length*size)
 const center=add(add(add(cam.eye,back,-depth),right,x),up,y)
 return {center,axis,size}
}

export function updateTurn(s,clock){
 // The last row must be clear before the turn starts.
 if(s.spinAt===0&&s.fold===1){
  s.slots=rotate(s.slots)
  s.spinAt=clock
 }
 if(s.spinAt>0){
  const u=clamp((clock-s.spinAt)/.58)
  s.bump=.36*Math.sin(u*Math.PI);s.spin=ease(u)
  if(u===1){s.spin=s.bump=0;s.spinAt=-1}
 }
}
