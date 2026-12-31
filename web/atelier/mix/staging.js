import {clamp,ease,mix} from '../table/plan.js'
import {COMBAT} from '../../src/battle/model.ts'
import {deployed} from '../../src/battle/unit-state.ts'

// The published lens in figures is the small-party endpoint. Only these
// overrides are stored here; preview time, selected roster and poses are not.
export const sections={
 camera:{'人数响应':[
  ['mode','镜头跟随',1,['固定机位','开场人数','场上人数']],
  ['start','起调人数',6,2,16,1,' 人'],['full','满编人数',32,18,40,1,' 人'],
  ['curve','过渡曲线',0,['平滑','早抬升','晚抬升']],
  ['duration','起身运镜',1.85,.4,4,.05,' s'],['lag','人数缓动',2.4,.5,5,.1,' s']],
 '满编机位':[
  ['angle','满编俯角',23,8,45,1,'°'],['dolly','满编距离',11.7,7,17,.1],
  ['aim','满编取景高度',.94,0,2,.02],['fov','满编视野',39,28,55,1,'°']]},
 formation:{'开战前排布':[
  ['mode','队形',2,['线上原阵','方阵','错列','弧阵']],
  ['lanes','纵深排数',4,3,5,1,' 排'],['width','横向展开',286,210,320,1],
  ['depth','纵深展开',512,340,570,2],['front','前线位置',370,360,430,1],
  ['offset','错列幅度',.48,0,.9,.02],['bend','弧阵弯度',42,0,70,1]]},
 impact:{'受击反馈':[
  ['white','闪白强度',.48,0,1,.01],['flash','闪白时长',95,20,250,5,' ms'],
  ['trail','远程弹道',.48,0,1.2,.02]],
 '命中光源':[
  ['color','光源颜色','#ffb966'],['power','光源强度',2.5,0,6,.05],['radius','照明半径',2.4,.6,5,.05],
  ['height','离地高度',1.65,.7,3.6,.05],['reach','来光偏移',.66,0,1.5,.02],
  ['life','亮起时长',260,60,600,10,' ms'],['bounce','棋子受光',.36,0,1.5,.02],
  ['shadow','投影强度',.84,0,1,.01],['limit','同时光源',3,1,4,1,' 盏']]},
 layers:Object.fromEntries(['棋子','桌面','远景'].map((name,i)=>[name+' · 强度倍率',
  ['景深','泛光','暗角','曝光','调色'].map((text,j)=>[
   ['unit','desk','back'][i]+['Blur','Glow','Shade','Exposure','Grade'][j],
   name+text,[[0,.24,.25,1,.44],[.24,.74,.8,1,1],[1,1,1,1,1]][i][j],j===3?.5:0,j===4?1:1.5,.01,'×'
  ])]))
}
export const presets={
 camera:{'固定':{mode:0},'缓慢抬升':{mode:1,angle:23,dolly:11.7,aim:.94,fov:39,duration:1.85,curve:0},
  '随战局收近':{mode:2,angle:26,dolly:12.2,aim:.82,fov:38,duration:2.1,lag:2.8,curve:0}},
 formation:{'线上原阵':{mode:0},'整齐四排':{mode:1,lanes:4},'交错四排':{mode:2,lanes:4,offset:.48},'五排弧阵':{mode:3,lanes:5,bend:45}},
 impact:{'仅闪白':{power:0,white:.64},'烛光':{power:2.5,color:'#ffb966',white:.48,shadow:.84},'冷光':{power:2.2,color:'#9bdcff',white:.36,shadow:.76}},
 layers:{'统一倍率':Object.fromEntries(Object.keys(defaults('layers')).map(k=>[k,1])),
  '轮廓清晰':defaults('layers'),'暗背景':{backExposure:.72,backGlow:.64,deskExposure:.86,unitExposure:1.06}}
}
export function defaults(id){
 const rows=Object.values(sections[id]).flat()
 return Object.fromEntries(rows.map(([k,,v])=>[k,v]))
}
export function stageSettings(raw){
 if(raw!==undefined&&(!raw||typeof raw!=='object'||Array.isArray(raw)))throw Error('请检查战场方案')
 const result={}
 for(const [id,groups] of Object.entries(sections)){
  const values=result[id]=defaults(id)
  if(raw?.[id]===undefined)continue
  for(const [key,label,v,min,max,step] of Object.values(groups).flat()){
   const n=raw[id]?.[key]
   const valid=typeof v==='string'?typeof n==='string'&&/^#[0-9a-f]{6}$/i.test(n):
    Array.isArray(min)?Number.isInteger(n)&&n>=0&&n<min.length:
    Number.isFinite(n)&&n>=min&&n<=max&&(step<1||Number.isInteger(n))
   if(!valid)throw Error('请检查'+label)
   values[key]=n
  }
 }
 return result
}

// Position the actual preview actors once, before resolving tick zero. All
// subsequent targets, paths, casualties and summons come from the simulator.
export function arrange(first,cfg){
 if(!cfg?.mode)return
 for(const side of [0,1]){
  const team=first.units.filter(u=>u.side===side&&deployed(u))
  const lanes=Math.min(cfg.lanes,team.length)
  const files=Math.ceil(team.length/lanes)
  const shift=cfg.mode===2&&files>1?cfg.offset:0
  const bend=cfg.mode===3?Math.min(cfg.bend,cfg.front-COMBAT.fieldMargin-cfg.width):0
  const dx=cfg.width/Math.max(1,files-1+shift)
  team.forEach((u,i)=>{
   const row=i%lanes,col=Math.floor(i/lanes),n=Math.ceil((team.length-row)/lanes)
   const offset=lanes===1?0:row/(lanes-1)-.5
   const y=COMBAT.height/2+offset*cfg.depth*(lanes-1)/(cfg.lanes-1)
   const x=cfg.front-dx*(col+(files-n)/2+(row%2)*shift)-bend*4*offset*offset
   first.runtime.actors[u.id].position={x:side?COMBAT.width-x:x,y}
  })
 }
}
export function headcounts(first,frames){
 const size=b=>b.units.filter(deployed).length
 const changes=[{at:0,n:size(first)}]
 for(const {at,frame} of frames){
  const n=size(frame.state)
  if(n!==changes.at(-1).n)changes.push({at,n})
 }
 return changes
}
// Integrate changes as smooth steps on the replay clock, so seeking, pausing
// and playing at different speeds produce the same lens at the same instant.
export function crowd(cfg,changes,time){
 let n=changes[0].n
 if(cfg.mode===2)for(let i=1;i<changes.length&&changes[i].at<=time;i++)
  n+=(changes[i].n-changes[i-1].n)*ease((time-changes[i].at)/cfg.lag)
 return n
}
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
 return {impact,layers,lights,
  flash(age){return age>=0&&age*1000<impact.flash?impact.white:0},
  hit(q,side,age){
   if(!impact.power||!(age>=0&&age*1000<impact.life))return
   const strength=impact.power*(1-ease(age*1000/impact.life))
   lights.push([q[0]+(side?-1:1)*impact.reach,impact.height,q[2]+impact.reach*.78,strength])
  }}
}
