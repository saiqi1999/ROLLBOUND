import {spin} from '../../atelier/table/geometry.js'
import {showHealthBar} from '../battle/presentation.ts'
import {actorFeedback} from '../playback.ts'
import {currentAttack,maxHealth,deployed} from '../battle/unit-state.ts'
import {COMBAT,isRanged} from '../battle/model.ts'
import {attackContactMs,HEAVY_ATTACK_POWER,KNOCKOUT_FLIGHT_MS} from '../battle/attack-presentation.ts'
import {ATTACK_MS,DEATH_MS,COMBAT_TICK_MS} from '../timing.ts'
import {formatStat} from '../health.ts'
import {axes,add,mix,clamp,ease,timing,rad} from '../../atelier/table/plan.js'
import {fighterHeight} from '../../atelier/table/lab.js'
import {project} from './model.js'

const up=[0,1,0],lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t))
export const field=({x,y},p)=>[(x/COMBAT.width-.5)*(p.span??8.5),.055,(y/COMBAT.height-.5)*p.gap*3]
const sideColor=[[.41,.91,1],[1,.42,.2]]

// This is a view of PlaybackFrame. It never advances the simulation, selects
// opponents, rolls for damage or decides when a unit leaves the field.
export const openingLength=p=>timing(p).deploy+.18
export function combat(initial,plan,canvas,hud,reduced){
 const hit=openingLength(plan)
 const opening=!initial.openingResolved&&!initial.runtime.tick&&!reduced
 const approach=opening?Math.round(hit*1000):0
 const effects=new Map(),c=hud.getContext('2d')
 let state=initial,from=initial,time=opening?0:hit+1,frameAt=-1,previousFrame
 let speed=1,paused=false,hits=[],rect
 // Only the stand-up delay is staggered. The feet use the simulator from frame zero.
 const places=new Map()
 for(const side of [0,1]){
  const party=initial.units.filter(u=>u.side===side&&deployed(u))
  party.forEach((u,i)=>places.set(u.id,i))
 }
 function set(next,frame,rate,stop){
  speed=rate;paused=stop
  if(frame===previousFrame&&next===state)return
  previousFrame=frame
  from=state;state=next
  time=Math.max(hit,time)
  if(!frame){
   effects.clear();time=hit+1;from=next;return
  }
  frameAt=time
  const units=new Map(next.units.map(u=>[u.id,u]))
  for(const [id,cue] of actorFeedback(frame.moments)){
   const unit=units.get(id)
   if(!unit)continue
   const record=effects.get(id)??{}
   if(cue.attack){record.swing=time;record.target=cue.attackTarget}
   if(cue.marked||cue.effects.size||cue.values.length||cue.healing||cue.shield){
    record.buff=time;record.values=cue.values.join(' ')||(cue.healing?'+'+formatStat(cue.healing):'')
   }
   if(cue.hit||cue.death){
    const impact=cue.impacts.at(-1),source=units.get(impact?.source)
    const delay=source?attackContactMs(source.kind,impact.followUp)*.001:0
    record.impact=time+delay;record.power=cue.damage
    record.fire=cue.effects.has('fireball')
    if(cue.death){
     record.death=record.impact
     record.fly=!reduced&&impact?.lethal&&impact.power>=HEAVY_ATTACK_POWER
    }
   }
   effects.set(id,record)
  }
  if(stop)time+=Math.min(frame.duration,COMBAT_TICK_MS)*.001
 }
 function click(e){
  const hit=hits.findLast(({x,y,w,h})=>Math.abs(e.clientX-x)<=w*.5&&e.clientY>=y-h&&e.clientY<=y+5)
  if(!hit)return
  const u=hit.unit
  document.dispatchEvent(new CustomEvent('unit-info',{detail:{...u,atk:currentAttack(u),maxHp:maxHealth(u)}}))
 }
 canvas.addEventListener('click',click)
 function bars(q,height,unit,fx){
  const [x,y]=project(camNow,rect,q),[,top]=project(camNow,rect,add(q,up,height))
  const h=y-top,w=Math.max(16,h*.64)
  if(y>rect.top+rect.height*.90||top<rect.top+rect.height*.10)return
  hits.push({x,y,w:Math.max(w,h*.93),h:h+7,unit})
  const thick=Math.max(3,Math.round(h*.061))
  const l=Math.round(x-w/2),b=Math.round(top-thick-3)
  const maximum=maxHealth(unit)
  if(showHealthBar(unit.hp,maximum)){
   c.fillStyle='#130f18';c.fillRect(l-1,b-1,w+2,thick+2)
   c.fillStyle=unit.side?'#ff8070':'#89e7bd'
   c.fillRect(l,b,Math.max(1,w*unit.hp/maximum),thick)
  }
  if(unit.shield){c.fillStyle='#92d6ff';c.fillRect(l,b-3,w,2)}
  if(fx?.values&&time-fx.buff<.48)label(fx.values,x,b-8-18*(time-fx.buff),'#a2ffc4')
 }
 function label(value,x,y,color){
  c.lineWidth=3;c.font='900 '+Math.max(12,rect.height*.027)+'px sans-serif'
  c.textAlign='center';c.strokeStyle='#251725';c.fillStyle=color
  c.strokeText(value,x,y);c.fillText(value,x,y)
 }
 let camNow
 function draw({m,p,cam,t,art,portrait}){
  camNow=cam
  const width=canvas.width,height=canvas.height
  if(hud.width!==width||hud.height!==height){hud.width=width;hud.height=height}
  c.setTransform(width/rect.width,0,0,height/rect.height,-rect.left*width/rect.width,-rect.top*height/rect.height)
  c.clearRect(rect.left,rect.top,rect.width,rect.height)
  hits=[]
  const actors=state.runtime.actors
  const elapsed=(time-frameAt)*1000,progress=reduced?1:clamp(elapsed/COMBAT_TICK_MS)
  const yaw=Math.atan2(cam.basis[2][0],cam.basis[2][2])/rad
  const fighters=[]
  for(const unit of state.units){
   const id=unit.id,k=unit.kind,a=actors[id],fx=effects.get(id)
   const base=places.get(id),dir=unit.side?1:-1
   if(!deployed(unit)&&fx?.death===undefined)continue
   if(!a)continue
   const dead=fx?.death===undefined?-1:time-fx.death
   const end=(fx?.fly?KNOCKOUT_FLIGHT_MS:DEATH_MS)/1000
   if(dead>=end)continue
   const old=from.runtime.actors[id]?.position,b=art.frames[k].bounds
   const start=p.delay+p.stagger*((base??0)%4)
   if(t<start)continue
   const r=ease((t-start)/p.rise)
   const foot=field(a.position,p)
   const q=old?lerp(field(old,p),foot,progress):foot
   const axis=axes(yaw,90*(1-r))
   const moving=(old&&progress<1&&
    (old.x!==a.position.x||old.y!==a.position.y))
   const swing=(time-fx?.swing)*1000
   const hitAge=time-fx?.impact
   const attacking=swing>=0&&swing<ATTACK_MS
   const flip=a.facing===-1
   if(attacking&&!reduced&&actors[fx.target]){
    const target=field(actors[fx.target].position,p)
    const point=clamp(swing/Math.max(1,attackContactMs(k)))
    if(isRanged(k)&&point<1){
     for(let j=0;j<7;j++){
      const u=clamp(point-j*.045),pos=lerp(q,target,u)
      pos[1]+=.54+.24*Math.sin(u*Math.PI)
      m.glow(pos,.36,.31,cam.basis,sideColor[unit.side],(1-j/7)*(p.battleFX?.impact.trail??p.sparks)*2)
     }
    }else{
     const lunge=Math.min(point,(ATTACK_MS-swing)/Math.max(1,ATTACK_MS-attackContactMs(k)))
     q[0]+=Math.sign(target[0]-q[0])*lunge*.24
    }
   }
   if(dead>=0&&fx.fly){
    const u=dead/end
    q[0]+=dir*3.3*u;q[1]+=Math.sin(u*Math.PI)*1.7
   }
   const action=dead>=0?'death':attacking?'attack':moving?'walk':'idle'
   const sec=dead>=0?dead/end:attacking?swing/ATTACK_MS:r<1?0:time+fighters.length*.28
   const height=Math.min(p.cap??Infinity,fighterHeight(p,maxHealth(unit)))
   const size=height/Math.max(21,b.h)*mix(.33,1,r)
   const flash=p.battleFX?p.battleFX.flash(hitAge):hitAge>=0&&hitAge<.095?.84:0
   if(r>.01)m.contact([q[0],.031,q[2]],height*1.37,height*.96,.83*r)
   if(r>0&&r<1)m.glow(add(q,up,.08),1.38,.34,cam.basis,[1,.61,.21],Math.sin(r*Math.PI)*.84)
   if(!reduced&&time-fx?.buff<.35)m.glow(add(q,up,.42),1.7,1.65,cam.basis,[.44,1,.63],.65)
   if(p.battleFX)p.battleFX.hit(foot,unit.side,hitAge)
   else if(hitAge>=0&&hitAge<.22){
    const u=hitAge/.22,center=add(q,up,.54)
    m.glow(center,fx.fire?2.2:1.23,1.24,cam.basis,[1,.51,.12],(1-u)*2*p.sparks)
    if(!reduced)for(let j=0;j<14*p.sparks;j++){
     const pos=add(add(center,cam.basis[0],Math.cos(j*2.4)*u*.78),up,Math.sin(j*2.4)*u*.74)
     m.panel(pos,.043,.17*(1-u),spin(cam.basis,j*2.4),[1,.88,.46],8)
    }
   }
   portrait(k,q,axis,size,action,sec,flip,flash,unit.side)
   fighters.push({unit,q,height,dead,fx,hitAge})
  }
  if(t>=hit-.18)for(const {unit,q,height,dead,fx,hitAge} of fighters.sort((a,b)=>a.q[2]-b.q[2])){
   if(dead<0)bars(q,height,unit,fx)
   if(fx?.power&&hitAge>=0&&hitAge<.36){
    const [x,y]=project(cam,rect,add(q,up,height+.22+hitAge))
    label('−'+formatStat(fx.power),x,y,'#ffda9a')
   }
  }
 }
 return {approach,draw,set,
  tick(dt,bounds){rect=bounds;if(!paused)time+=dt*speed;return time},
  playback(rate,stop){speed=rate;paused=stop},
  close(){canvas.removeEventListener('click',click);hud.remove()}
 }
}
