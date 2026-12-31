import {ranks} from './diagonal.js'
import {ease} from '../table/plan.js'
import published from '../../src/tabletop/mix.json' with {type:'json'}
export {arrange} from '../../src/battle/formation.ts'
export {cameraMix,lightingFrame} from '../../src/tabletop/staging.js'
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
  ['mode','队形',2,['原始散阵','方阵','错列','弧阵','斜拉交错']],
  ['lanes','纵深排数',4,3,5,1,' 排'],['width','横向展开',286,210,320,1],
  ['depth','纵深展开',512,340,570,2],['front','前线位置',370,360,430,1],
  ['offset','错列幅度',.48,0,.9,.02],['bend','弧阵弯度',42,0,70,1]],
 '斜拉交错':[
  ['axis','分排方向',0,['远排 → 中排 → 近排','前锋 → 中排 → 后卫']],
  ['rankA','第一排',5,1,8,1,' 人'],['rankB','第二排',5,1,8,1,' 人'],['rankC','第三排',6,1,8,1,' 人'],
  ['slant','斜拉幅度',26,-55,55,1,'%']]},
 overhead:{'战场顶光':[
  ['mode','顶光开关',0,['关闭','开启']],
  ['color','顶光颜色','#ffdb9c'],['power','顶光强度',1.35,0,4,.05],
  ['desk','桌面受光',1,0,2,.05],['unit','人物受光',.55,0,2,.05],
  ['shadow','棋子投影',.72,0,1,.01],['fade','渐入时长',.85,.1,3,.05,' s']],
 '光斑范围':[
  ['x','中心左右',0,-5,5,.05],['z','中心前后',0,-4,4,.05],['height','灯高',8,4,16,.1],
  ['radius','光斑半径',6.4,1,11,.1],['ratio','纵横比',.74,.3,1.6,.01],
  ['turn','光斑旋转',0,-90,90,1,'°'],['soft','边缘柔和度',.68,.05,1,.01]]},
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
  '斜阵俯拍':{mode:1,angle:31,dolly:11.7,aim:.94,fov:39,duration:1.85,curve:0},
  '随战局收近':{mode:2,angle:26,dolly:12.2,aim:.82,fov:38,duration:2.1,lag:2.8,curve:0}},
 formation:{
  '斜拉 5·5·6':{mode:4,rankA:5,rankB:5,rankC:6},
  '斜拉 6·6·4':{mode:4,rankA:6,rankB:6,rankC:4},
  '斜拉 6·5·5':{mode:4,rankA:6,rankB:5,rankC:5},
  '原始散阵':{mode:0},'整齐四排':{mode:1,lanes:4},'交错四排':{mode:2,lanes:4,offset:.48},'五排弧阵':{mode:3,lanes:5,bend:45}},
 overhead:{
  '关闭':{mode:0},
  '暖金大顶光':{mode:1,color:'#ffdb9c',power:1.35,radius:6.4,ratio:.74,turn:0,soft:.68},
  '斜照长光斑':{mode:1,color:'#ffdfa8',power:1.7,radius:7.2,ratio:.41,turn:-28,soft:.58},
  '冷月聚光':{mode:1,color:'#aacdff',power:1.6,radius:4.9,ratio:.9,turn:0,soft:.8}},
 impact:{'仅闪白':{power:0,white:.64},'烛光':{power:2.5,color:'#ffb966',white:.48,shadow:.84},'冷光':{power:2.2,color:'#9bdcff',white:.36,shadow:.76}},
 layers:{'统一倍率':Object.fromEntries(Object.keys(defaults('layers')).map(k=>[k,1])),
  '轮廓清晰':Object.fromEntries(Object.values(sections.layers).flat().map(([k,,v])=>[k,v])),'暗背景':{backExposure:.72,backGlow:.64,deskExposure:.86,unitExposure:1.06}}
}
export function defaults(id){
 const rows=Object.values(sections[id]).flat()
 return Object.fromEntries(rows.map(([k,,v])=>[k,published.staging[id]?.[k]??v]))
}
export function stageSettings(raw){
 if(raw!==undefined&&(!raw||typeof raw!=='object'||Array.isArray(raw)))throw Error('请检查战场方案')
 const result={}
 for(const [id,groups] of Object.entries(sections)){
  const values=result[id]=defaults(id)
  if(raw?.[id]===undefined)continue
  const legacy=id==='formation'&&raw[id]?.mode<4&&groups['斜拉交错'].every(([k])=>raw[id][k]===undefined)
  for(const [key,label,v,min,max,step] of (legacy?groups['开战前排布']:Object.values(groups).flat())){
   const n=raw[id]?.[key]
   const valid=typeof v==='string'?typeof n==='string'&&/^#[0-9a-f]{6}$/i.test(n):
    Array.isArray(min)?Number.isInteger(n)&&n>=0&&n<min.length:
    Number.isFinite(n)&&n>=min&&n<=max&&(step<1||Number.isInteger(n))
   if(!valid)throw Error('请检查'+label)
   values[key]=n
  }
  if(id==='formation'&&ranks.reduce((n,k)=>n+values[k],0)!==16)throw Error('斜拉交错的三排人数之和应为 16')
 }
 return result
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
