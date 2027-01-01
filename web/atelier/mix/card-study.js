import {resolveSpin} from '../../src/shop/rules.ts'
import {formatStat,scaledHealth} from '../../src/health.ts'
import {cardsFor} from '../../src/tabletop/model.js'
import {ease} from '../table/plan.js'
import {rollTiming,linkLength} from '../table/lab.js'
import {burstShader,inkPhase,portableInk,setInk} from './ink-burst.js'
import {engraving} from '../table/surfaces.js'

// Reprint just the cards with moving digits. Their UVs, depth, lights and
// shadows are the original cards'. The shared 2048² atlas stays resident.
export function proofPass(base){
 return {...base,
  uniforms:base.uniforms+burstShader+`
   uniform sampler2D proofSheet;
   uniform highp int changing;
   uniform float paperFill;`,
  surface:`
   if(id==12&&paperFill>=0.){
    if(changing!=0){
     vec2 at=tex*2048.,tile=floor(at/vec2(256.,336.));
     int slot=int(tile.x+8.*tile.y);
     if(slot<16&&(changing&(1<<slot))!=0){
      vec2 uv=(mod(at,vec2(256.,336.))-4.)/vec2(240.,320.);
      vec2 cell=vec2(slot%4,slot/4);
      vec3 ink=texture(proofSheet,(cell+uv)*.25,-.91).rgb*C;
      if(inkTiming.w>0.){
       vec4 origin=inkCentres[slot];
       vec2 pos=uv*vec2(240.,320.);
       float a=inkMark(pos,origin.xy,float(slot)+1.4);
       float b=inkMark(pos,origin.zw,float(slot)+29.7);
       ink=mix(ink,inkPigment,max(a,b));
      }
      rgb=ink*(vec3(.44,.40,.34)+ambient*.48+key*.71)*fill;
      albedo=ink;
     }
    }
    rgb=mix(rgb,albedo,paperFill);
   }`,
  setup(gl,tex,...args){
   const pass=base.setup(gl,tex,...args)
   tex(10,true)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
   let allocated=false
   return {...pass,world(u,p,mesh){
    pass.world(u,p,mesh)
    const study=p.statStudy
    gl.uniform1f(u.paperFill,study?.clarity??-1)
    gl.uniform1i(u.proofSheet,10)
    setInk(gl,u,study)
    let mask=0
    if(study?.prints.size){
     gl.activeTexture(gl.TEXTURE10)
     if(!allocated){
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,960,1280,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
      allocated=true
     }
     for(const [i,canvas] of study.prints){
      gl.texSubImage2D(gl.TEXTURE_2D,0,i%4*240,Math.floor(i/4)*320,gl.RGBA,gl.UNSIGNED_BYTE,canvas)
      mask|=1<<i
     }
     gl.generateMipmap(gl.TEXTURE_2D)
    }
    gl.uniform1i(u.changing,mask)
   }}
  }}
}

const sword='M-15 12 L-7 4 -12 -1 -9 -4 -5 0 7 -13 16 -15 14 -6 1 6 6 11 3 14 -3 8 -11 16Z'
const heart='M0 14 Q-23 -4 -13 -12 Q-5 -17 0 -9 Q6 -17 13 -12 Q23 -4 0 14'
function rule(c,y,ink){
 c.save();c.strokeStyle=ink;c.lineWidth=1.6
 c.beginPath()
 for(const d of [-1,1]){c.moveTo(120+10*d,y);c.lineTo(120+95*d,y)}
 c.stroke()
 c.translate(120,y);c.rotate(Math.PI/4);c.fillStyle=ink;c.fillRect(-3,-3,6,6)
 c.restore()
}

// One set of coordinates for the print, the scaled glyph and the ink shader.
// Left/right and up/down move the text alone, preserving the two icons.
export function digitLayout(q,health,x,y,w,h){
 const symbol=w<90?21:28
 const [dx,dy,font]=health?[q.healthX,q.healthY,q.healthSize]:[q.attackX,q.attackY,q.attackSize]
 const center=Math.max(28,Math.min(212,x+(w+symbol)/2+dx))
 const baseline=Math.max(68,Math.min(270,y+dy))
 return {symbol,center,baseline,font:Math.min(font,(h-2)*1.28)}
}

function number(c,q,health,label,x,y,w,h,scale){
 const ink=health?q.health:q.attack
 const {symbol:size,center,baseline:cy,font}=digitLayout(q,health,x,y,w,h)
 c.save()
 c.translate(x+size/2+2,y);c.scale(size/32,size/32)
 c.fillStyle=ink;c.fill(new Path2D(health?heart:sword))
 c.restore()
 c.save()
 c.textAlign='center';c.textBaseline='alphabetic'
 c.font='900 '+font+'px "Arial Black",Arial,sans-serif'
 // Centre the visible glyph, not the font's em box. Keep the baseline
 // stable while the stamped numeral grows, even for narrow ones and 1.2K.
 const m=c.measureText(label)
 const glyphHeight=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
 const sy=Math.min(scale,(h+11)/(glyphHeight+2*q.stroke))
 const sx=Math.min(sy,Math.min(w-size-3,(center-11)*2,(229-center)*2)/(m.width+2*q.stroke))
 c.translate(center,cy);c.scale(sx,sy)
 const baseline=(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5
 if(q.stroke){
  c.lineJoin='round';c.lineWidth=q.stroke*2;c.strokeStyle=q.outline
  c.strokeText(label,0,baseline)
 }
 c.fillStyle=ink;c.fillText(label,0,baseline)
 c.restore()
}

export function statStudy(q,visible=1){
 const vertical=q.stack===2||q.stack===0&&visible<.94
 const width=Math.round(Math.max(63,Math.min(104,visible*240-18)))
 const stacked=card=>card.price!=null&&vertical
 const key=JSON.stringify([vertical,width,q.attackSize,q.healthSize,q.attackX,q.attackY,q.healthX,q.healthY,q.band,q.stroke,q.outline,q.attack,q.health,q.body])
 const prints=new Map()
 return {key,stacked,prints,clarity:q.clarity,
  animate(images,frame,p,lite){
   if(!frame?.changes)return
   const age=frame.age,old=age<q.delay
   const scale=q.mode===0?statScale(q,age):1
   const phase=q.mode===1&&inkPhase(q,age)
   if(!old&&scale===1&&!phase?.active)return
   if(phase?.active)this.ink={...phase,q,centres:new Float32Array(64).fill(-1)}
   for(const {i,attack,health,oldAttack,oldHealth} of frame.changes){
    const entry=images.get('s'+i)
    if(!entry)continue
    const card=frame.slots[i]
    const before=old||(phase&&phase.gather<1)
    const factor=phase?.active?(before?1-.9*phase.gather:ease(phase.burst/.24)):scale
    const values={
     attack:attack&&before?oldAttack:card.attack,hp:health&&before?oldHealth:card.hp,
     attackScale:attack?factor:1,healthScale:health?factor:1}
    const print=entry.print(1,values)
    if(this.ink){
     for(const hp of [false,true]){
      if(!(hp?health:attack))continue
      const {center,baseline}=digitLayout(q,hp,hp?125:16,309-p.descH-q.band/2,99,q.band)
      const offset=4*i+(hp?2:0)
      this.ink.centres.set([center,baseline],offset)
      if(lite)portableInk(print.getContext('2d'),[center,baseline],phase,q,offset)
     }
    }
    prints.set(i,print)
   }
  },
  face(c,card,art,icon,p,hand,linesFor){
   const {text,edge,crest,disk,path}=engraving(c)
   const ink=p.ink,foot=309-p.descH,side=card.kind&&stacked(card)
   const row=side?Math.min(q.band,(foot-97)/2):q.band
   const end=foot-(card.kind?(side?2:1)*row:37)
   const top=53
   edge(ink,hand?.ornament(card,p))
   if(hand)hand.heading(c,card,p)
   else text(card.name,120,30,28,ink,168)
   rule(c,51,ink)
   c.save()
   c.globalAlpha=.15
   crest(120,(top+foot)/2,(foot-top)*.45,ink)
   c.restore()
   c.imageSmoothingEnabled=false
   if(card.kind){
    const b=art.frames[card.kind].bounds
    const size=Math.min(158/b.w,(end-top-7)/b.h)*p.icon
    const middle=side?Math.max(79,width*.75):120
    c.save()
    c.beginPath();c.rect(13,top,214,end-top);c.clip()
    c.drawImage(icon,middle-b.mid*size,end-4-b.bottom*size,80*size,64*size)
    c.restore()
    number(c,q,false,card.attack,16,foot-row*(side?1.5:.5),side?width:99,row,card.attackScale??1)
    number(c,q,true,card.hp,side?16:125,foot-row*.5,side?width:99,row,card.healthScale??1)
    if(card.charge!=null){
     c.save();c.translate(18,end-33)
     const tint=card.full?'#862c13':ink
     path('M0 0H17V4H15V7L10 12L15 17V20H17V24H0V20H2V17L7 12L2 7V4H0Z',tint,1,true)
     text(card.charge,30,12,22,tint,22);c.restore()
    }
    if(card.aura)text('+'+card.aura,193,top+17,22,'#13463a',65)
    if(card.badge)c.drawImage(card.badge,174,end-51,48,48)
   }else{
    const d=Math.min(130,end-top-7)
    if(card.icon)c.drawImage(icon??card.icon,120-d/2,top+(end-top-d)/2,d,d)
    text(card.caption,120,foot-20,25,ink,198)
   }
   for(let i=0;i<card.grade;i++)disk(25,top+12+i*12,4,ink)
   rule(c,foot,q.body)
   const lines=linesFor(card.description||'无特殊效果',p.descRows,(p.descW-18)/p.descSize)
   const size=Math.min(p.descSize,(p.descH-11)/lines.length)
   const lineH=Math.min(size*1.22,(p.descH-10)/lines.length)
   lines.forEach((s,i)=>text(s,120,foot+p.descH/2+(i-(lines.length-1)/2)*lineH,size,q.body,p.descW-16))
   if(card.frozen){
    c.strokeStyle='#86cddd';c.lineWidth=4;c.strokeRect(4,4,232,312)
    text('冻结',195,74,19,'#134663',48)
   }
   hand?.finish(c,card,p)
  }}
}

// Diff the underlying stats, including gains that cross an abbreviation boundary.
// The live wheel can still be showing the previous layout during a link.
export function statChanges(previous,after,board=after.board){
 const changes=[]
 board.forEach((slot,i)=>{
  if(!slot)return
  const a=previous[slot.id],b=after.stats[slot.id]
  if(!a||!b)return
  const attack=b.attack-a.attack,health=scaledHealth(b.health)-scaledHealth(a.health)
  if(attack||health)changes.push({i,attack,health,oldAttack:formatStat(a.attack),oldHealth:formatStat(scaledHealth(a.health))})
 })
 return changes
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
  const changes=statChanges(previous,e.after)
  previous=e.after.stats
  if(!changes.length)continue
  const anchor=e.after.board.findIndex(k=>k&&k.id===e.source)
  const chosen={anchor:anchor<0?changes[0].i:anchor}
  chosen.related=changes.map(t=>t.i).filter(i=>i!==chosen.anchor)
  steps.push({slots:slots(e.after),changes,chosen})
 }
 const indices=drawn.flatMap((card,i)=>card?[i]:[])
 return {drawn,steps,rank:new Map(indices.map((i,j)=>[i,j])),settled:slots({board:spin.settled,stats:spin.settledStats,lockedSlots:spin.settledLocks})}
}

export function statScale(q,age){
 const t=age-q.delay
 if(t<=0||q.scale===1)return 1
 if(t<q.grow)return 1+(q.scale-1)*ease(t/q.grow)
 const fall=(t-q.grow-q.hold)/q.shrink
 if(fall<=0)return q.scale
 if(fall>=1)return 1
 if(!q.bounce)return q.scale-(q.scale-1)*ease(fall)
 const dip=Math.min(q.bounce,q.scale-1)
 return fall<.68?q.scale-(q.scale-1+dip)*ease(fall/.68):1-dip*(1-ease((fall-.68)/.32))
}

export function rollTrack(p,q,clip,solo=false){
 const timing=rollTiming(p,clip?.rank.size??0)
 const start=solo ? .26 : timing.landed
 const effect=q.mode===2?0:q.grow+q.hold+q.shrink
 const span=Math.max(linkLength(p),q.delay+effect+.08)
 const duration=start+(solo?span:Math.max(1,clip?.steps.length??0)*span)+.2
 const peakTime=q.mode===1?q.grow+q.hold+q.shrink*.2:q.mode===2 ? .02 : q.grow+q.hold*.5
 return {timing,span,duration,peak:(start+q.delay+peakTime)/duration,start}
}
export function rollFrame(p,q,clip,elapsed,solo=false){
 if(!clip)return
 const {timing,span,start}=rollTrack(p,q,clip,solo)
 if(!solo&&elapsed<start)return {
  slots:elapsed<timing.swallowed?null:clip.drawn,fold:ease(elapsed/timing.open),
  fx:{type:'roll',elapsed,timing,rank:clip.rank}}
 const t=elapsed-start,n=solo?0:Math.floor(t/span),step=clip.steps[n]
 if(!step)return {slots:clip.settled,fold:1}
 const age=t-n*span
 return {...step,fold:1,age,fx:solo?undefined:{type:'link',elapsed:age,chosen:step.chosen}}
}

const examples=[null,{attack:'8',hp:'21'},{attack:'128',hp:'999'},{attack:'1000',hp:'1.2K'}]
export function proofView(){
 const layer=document.getElementById('sampleLayer'),host=document.getElementById('proofCard')
 const note=document.getElementById('sampleNote')
 let previous,example
 return (sample,images,frame,battle)=>{
  layer.hidden=!sample||battle||!!frame||sample.digits===4
  note.hidden=!sample||!frame||sample.hasGain
  if(!note.hidden)note.textContent='这个阵容本次没有攻血变化，可用 7 对 7 预览。'
  if(layer.hidden)return
  const entry=images.get(sample.id)
  host.hidden=!entry
  if(entry&&(entry!==previous||sample.digits!==example)){
   previous=entry;example=sample.digits
   const print=entry.print(2,examples[example])
   host.replaceChildren(print);print.ariaLabel=print.title
  }
 }
}
