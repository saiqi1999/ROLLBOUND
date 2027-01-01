import {resolveSpin} from '../../src/shop/rules.ts'
import {formatStat,scaledHealth} from '../../src/health.ts'
import {cardsFor,project} from '../../src/tabletop/model.js'
import {resting} from '../table/board.js'
import {add,ease} from '../table/plan.js'
import {orbit,rollTiming,linkLength} from '../table/lab.js'

// Mark only the two printed rectangles, leaving the illustration, prices,
// spells and tags in the normal depth-of-field and vignette passes.
export function proofPass(base){
 return {...base,
  uniforms:base.uniforms+'\nuniform vec4 statBand; uniform vec2 statSide;',
  surface:`
   bool printed=false;
   if(id==12&&type.y>.5&&statBand.w>0.){
    vec2 pt=mod(tex*2048.,vec2(256.,336.))-4.;
    bool side=type.y>1.5;
    float foot=side?statSide.x:statBand.x;
    float h=side?statSide.y:statBand.y;
    printed=pt.y>=foot-h&&pt.y<foot&&pt.x>10.&&pt.x<(side?statBand.z:230.);
    if(printed)rgb=mix(rgb,albedo*1.13,statBand.w);
   }`,
  coverage:'printed?.83:'+base.coverage,
  classify:'if(abs(sampleColor.a-.83)<.01){color=vec4(sampleColor.rgb,1.);return;}'+base.classify,
  setup(gl,...args){
   const pass=base.setup(gl,...args)
   return {...pass,world(u,p,mesh){
    const q=p.statStudy
    if(q){
     const foot=309-p.descH,side=foot-(p.handStudy?.middle?32:0)
     gl.uniform4f(u.statBand,foot,q.band,q.width+16,q.clarity)
     gl.uniform2f(u.statSide,side,2*q.row(side))
    }else gl.uniform4f(u.statBand,0,0,0,0)
    pass.world(u,p,mesh)
   }}
  }}
}
export function statStudy(q,visible=1){
 const vertical=q.stack===2||q.stack===0&&visible<.94
 const width=Math.round(Math.max(62,Math.min(102,visible*240-17)))
 const stacked=card=>card.price!=null&&vertical
 const row=bottom=>Math.min(q.band,(bottom-96)/2)
 return {width,row,clarity:q.clarity,key:JSON.stringify([q.mode,q.font,q.band,q.attack,q.health,q.digits,q.outline,q.stroke,vertical,width]),band:q.band,stacked,
  draw(c,card,bottom){
   c.save()
   const side=stacked(card)
   const band=side?row(bottom):q.band,h=band-6
   const cell=side?width:106
   c.fillStyle='#29180e'
   c.fillRect(10,bottom-band*(side?2:1),side?cell+6:220,band*(side?2:1))
   c.lineJoin='round';c.textBaseline='middle';c.textAlign='center'
   for(const [i,label] of [card.attack,card.hp].entries()){
    const x=13+(side?0:108*i),y=bottom-band*(side?2-i:1),cy=y+band/2
    c.fillStyle=i?q.health:q.attack
    if(q.mode===1){
     c.beginPath();c.roundRect(x,y+4,cell,h-2,[14,4,14,4]);c.fill()
     c.strokeStyle='#ffce6e';c.lineWidth=2;c.stroke()
    }else c.fillRect(x,y+3,cell,h)
    const compact=String(label).length>2||cell<94
    const a=x+(compact?14:20)
    c.save();c.translate(a,cy);c.scale(compact?.6:.87,compact?.6:.87)
    c.fillStyle=q.mode===2?(i?'#93252a':'#59310b'):(i?'#ffa893':'#ffdc78')
    c.fill(new Path2D(i?'M0 14 Q-23 -4 -13 -12 Q-5 -17 0 -9 Q6 -17 13 -12 Q23 -4 0 14':
     'M-15 12 L-7 4 -12 -1 -9 -4 -5 0 7 -13 16 -15 14 -6 1 6 6 11 3 14 -3 8 -11 16Z'))
    c.restore()
    const dx=x+cell/2+(compact?11:16),max=cell-(compact?32:41)
    c.font='900 '+Math.min(q.font,(h-q.stroke)*1.18)+'px Arial,sans-serif'
    if(q.stroke){
     c.lineWidth=q.stroke*2;c.strokeStyle=q.outline;c.strokeText(label,dx,cy+2,max)
    }
    c.fillStyle=q.digits;c.fillText(label,dx,cy+2,max)
   }
   c.restore()
  }}
}

// Use real per-event snapshots instead of subtracting abbreviated card text.
// Only replay links that change stats. All other changes remain in the frames.
export function growthClip(run,icons){
 const copy=structuredClone(run),spin=resolveSpin(copy)
 if(!spin)return
 const slots=frame=>cardsFor(copy,icons,[],frame).slots
 const drawn=slots({board:spin.drawn,stats:spin.drawnStats,lockedSlots:spin.drawnLocks})
 let previous=spin.drawnStats
 const steps=[]
 for(const e of spin.events){
  const changes=[]
  e.after.board.forEach((slot,i)=>{
   if(!slot)return
   const a=previous[slot.id],b=e.after.stats[slot.id]
   if(!a||!b)return
   const attack=b.attack-a.attack,health=scaledHealth(b.health)-scaledHealth(a.health)
   if(attack||health)changes.push({i,attack,health})
  })
  previous=e.after.stats
  if(!changes.length)continue
  const anchor=e.after.board.findIndex(k=>k&&k.id===e.source)
  const chosen={anchor:anchor<0?changes[0].i:anchor}
  chosen.related=changes.map(t=>t.i).filter(i=>i!==chosen.anchor)
  steps.push({slots:slots(e.after),changes,chosen,text:e.text})
 }
 const indices=drawn.flatMap((card,i)=>card?[i]:[])
 return {drawn,steps,rank:new Map(indices.map((i,j)=>[i,j])),settled:slots({board:spin.settled,stats:spin.settledStats,lockedSlots:spin.settledLocks})}
}
export function rollTrack(p,q,clip){
 const timing=rollTiming(p,clip?.rank.size??0)
 const span=Math.max(linkLength(p),q.hold+.48)
 const duration=timing.landed+Math.max(1,clip?.steps.length??0)*span+.2
 return {timing,span,duration,peak:(timing.landed+.24)/duration}
}
export function rollFrame(p,q,clip,elapsed){
 if(!clip)return
 const {timing,span}=rollTrack(p,q,clip)
 if(elapsed<timing.landed)return {
  slots:elapsed<timing.swallowed?null:clip.drawn,fold:ease(elapsed/timing.open),
  fx:{type:'roll',elapsed,timing,rank:clip.rank}}
 const t=elapsed-timing.landed,n=Math.floor(t/span),step=clip.steps[n]
 if(!step)return {slots:clip.settled,fold:1}
 const age=t-n*span
 return {...step,fold:1,age,fx:{type:'link',elapsed:age,chosen:step.chosen}}
}

const examples=[null,{attack:'8',hp:'21'},{attack:'128',hp:'999'},{attack:'1000',hp:'1.2K'}]
function popup(c,point,w,q,slot,delta,age,single){
 const fade=ease(age/.12)*(1-ease((age-q.hold-.19)/.26))
 if(fade<=0)return
 const bump=1+.22*Math.sin(Math.PI*ease(age/.32))
 const size=Math.min(w*(single?1.85:1.1),Math.max(32,w*.84*q.scale))*bump
 const [x,y]=point
 c.save();c.globalAlpha=fade
 c.translate(x,Math.max(size*.55,y-w*q.rise*ease(age/.57)))
 c.textAlign='center';c.textBaseline='middle'
 const rim='#21110b'
 c.shadowColor=q.gain;c.shadowBlur=size*q.glow*.28
 c.fillStyle=rim;c.fillRect(-size/2,-size*.22,size,size*.44)
 c.shadowBlur=0
 for(const [index,value] of [delta.attack,delta.health].entries()){
  const dx=size*(index?.245:-.245)
  c.fillStyle=index?q.health:q.attack
  c.fillRect(dx-size*.233,-size*.19,size*.466,size*.38)
  c.font='900 '+size*.32+'px Arial,sans-serif'
  c.fillStyle=q.digits
  c.fillText(index?slot.hp:slot.attack,dx,1,size*.415)
  if(q.pop===1&&value){
   const label=(value>0?'+':'−')+formatStat(Math.abs(value))
   c.font='900 '+size*.265+'px Arial,sans-serif'
   c.strokeStyle=rim;c.lineJoin='round';c.lineWidth=size*.065
   c.strokeText(label,dx,-size*.365,size*.48)
   c.fillStyle=q.gain;c.fillText(label,dx,-size*.365,size*.48)
  }
 }
 c.restore()
}
export function proofView(){
 const layer=document.getElementById('sampleLayer'),host=document.getElementById('proofCard')
 const canvas=document.getElementById('growth'),c=canvas.getContext('2d')
 const note=document.getElementById('sampleNote'),intro=note.textContent
 let previous,example
 return (sample,images,frame,q,p,cam,online,battle)=>{
  layer.hidden=!sample||battle
  if(!sample||battle){
   if(sample)note.textContent='点「商店样张」查看攻血排版，或点「定位成长」停在摇盘加成出现的瞬间。'
   return
  }
  const first=frame?.changes?.[0],index=first?.i
  const entry=images?.get(first?'s'+index:sample.id)
  const test=first?0:sample.digits
  host.hidden=!entry||sample.digits===4
  if(entry&&!host.hidden&&(entry!==previous||test!==example)){
   previous=entry;example=test
   const print=entry.print(2,examples[test])
   host.replaceChildren(print);print.ariaLabel=print.title
  }
  const message=frame?(frame.text??(frame.fx?'摇盘中 · 观察落位后的攻血变化':sample.hasGain?'联动结束 · 攻血已更新':'本次没有攻血变化，试试 7 对 7 阵容。')):intro
  if(note.textContent!==message)note.textContent=message
  const dpi=Math.min(devicePixelRatio||1,2),width=layer.clientWidth,height=layer.clientHeight
  if(canvas.width!==Math.round(width*dpi)||canvas.height!==Math.round(height*dpi)){
   canvas.width=Math.round(width*dpi);canvas.height=Math.round(height*dpi)
  }
  c.setTransform(dpi,0,0,dpi,0,0);c.clearRect(0,0,width,height)
  if(!first||online||!q.pop)return
  const rect={left:0,top:0,width,height}
  for(const change of frame.changes){
   const pose=resting(p,change.i)
   const motion=orbit(p,frame.age,change.i===frame.chosen.anchor)
   const center=add(pose.center,motion.offset)
   const point=project(cam,rect,center)
   const corner=project(cam,rect,add(center,pose.axis[0],p.width*pose.size*.5))
   popup(c,point,2*Math.abs(point[0]-corner[0]),q,frame.slots[change.i],change,frame.age,frame.changes.length===1)
  }
 }
}
