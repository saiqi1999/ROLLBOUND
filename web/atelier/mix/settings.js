import {checkEdits} from './clip.js'
import preset from '../../src/tabletop/plan.json' with {type:'json'}

const table=preset.table
export const figures={
 '棋子比例':[
  ['height','基础高度',.88,.45,2.7,.01],['growth','血量缩放',.62,0,1.5,.01],['cap','最高尺寸',1.35,.6,4,.05],
  ['span','横向间距',8.5,6,11,.1],['gap','纵深间距',1.8,.7,2.5,.05]],
 '色彩与细节':[
  ['unitColor','棋子原色',.91,0,1,.01],['unitLight','棋子补光',1.26,.5,2,.01],['unitContrast','明暗对比',1.12,.65,1.8,.01],
  ['sharp','保留清晰度',.96,0,1,.01],['preserve','减弱调色',.65,0,1,.01],['rim','金色轮廓光',.33,0,1.8,.01],
  ['teamEdge','阵营描边',.4,0,1,.01],['allyInk','我方','#7ddfff'],['enemyInk','对方','#ff8261']],
 '战场与镜头':[
  ['angle','战斗俯角',17,7,58,1,'°'],['dolly','战斗距离',10.8,5,18,.1],['aim','取景高度',1.12,-.3,2.6,.02],
  ['trace','牌面残影',.34,0,1,.01],['sparks','火花',.52,0,2,.01],['dof','景深',.92,0,2.5,.01],['glow','泛光',1.38,0,2,.02]]
}
export const soundFields=[
 ['volume','配乐音量',.52,0,1,.01],['fade','转场淡化',1.3,.1,4,.1,' s'],
 ['level','攻击音量',.64,0,1,.01],['variation','音高浮动',8,0,30,1,'%'],['distance','音量浮动',16,0,50,1,'%'],
 ['interval','出手间隔',115,0,600,5,' ms'],['layer','叠加音量',.23,0,.7,.01],['echo','短回声',.11,0,.6,.01]]
export const lanes={attackSwing:'近战',attackBow:'弓弩',attackCast:'施法'}
export const patches={
 attackSwing:{swish:'破风',metal:'拔刃',chop:'重劈'},
 attackBow:{bow:'弦振',bolt:'短弩',dart:'飞镖'},
 attackCast:{chime:'冰晶',flare:'火星',spell:'聚能'}
}
export const names=Object.assign({},...Object.values(patches))
export const songs={ember:['烛下闲谈','鲁特琴与木笛'],veil:['黑袍来客','低弦与钟琴'],march:['木偶行军','框鼓与跳弓'],duel:['烛火决斗','扬琴与手鼓'],off:['无配乐','只听音效']}
const defaults=rows=>Object.fromEntries(rows.map(([key,,v])=>[key,v]))
export const clear=defaults(Object.values(figures).flat())
export const live={...clear,...Object.fromEntries(Object.keys(clear).filter(k=>k in table).map(k=>[k,table[k]])),
 unitColor:table.saturation,unitLight:1,unitContrast:1,sharp:0,preserve:0,teamEdge:0,cap:4}
export const looks={'清晰像素':clear,'印墨暖调':{...clear,unitColor:.57,unitLight:1.18,teamEdge:.22,preserve:.31,angle:14,trace:.52},
 '密集列阵':{...clear,height:.66,cap:1.05,angle:21,teamEdge:.58,unitLight:1.32,aim:.94},'线上原版':live}
export const lightFields=[
 ['mode','显示模式',1,['原光照','法线打光','法线贴图']],
 ['strength','表面起伏',1.24,0,3,.01],['azimuth','光源方位',-56,-180,180,1,'°'],
 ['elevation','光源仰角',32,-60,90,1,'°'],['light','光源颜色','#ffd69a'],['power','侧光强度',1.32,0,3,.01],
 ['fill','暗部补光',.55,.05,1.5,.01],['spec','镜面高光',.42,0,1.6,.01],['rough','表面粗糙',.62,0,1.5,.01]]
export const candle=defaults(lightFields)
export const lightingLooks={'烛火左照':candle,'冷月右照':{...candle,light:'#9cd9ff',azimuth:62,elevation:24,spec:.61,rough:.35},
 '逆光金边':{...candle,light:'#ffb45e',azimuth:111,elevation:8,strength:2.1,spec:.82,power:2.45,fill:.62}}
export function initial(){
 const audio={edits:{},...defaults(soundFields),shop:'ember',battle:'march'}
 for(const k of Object.keys(lanes))audio[k]={pool:Object.keys(patches[k]),accent:'off',gain:1}
 return {version:'RB-MIX-1',figures:{...clear},lighting:{...candle},audio}
}
export function decode(text){
 const v=JSON.parse(text)
 if(v?.version!=='RB-MIX-1')throw Error('请使用 RB-MIX-1 方案')
 const result=initial()
 result.audio.edits=checkEdits(v.audio?.edits)
 if(v.lighting!==undefined){
  for(const [k,label,value,min,max] of lightFields){
   const x=v.lighting?.[k]
   const ok=typeof value==='string'?typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x):Array.isArray(min)?
    Number.isInteger(x)&&x>=0&&x<min.length:Number.isFinite(x)&&x>=min&&x<=max
   if(!ok)throw Error('请检查'+label)
   result.lighting[k]=x
  }
 }
 for(const [id,rows] of [['figures',Object.values(figures).flat()],['audio',soundFields]]){
  for(const [k,name,original,min,max] of rows){
   const x=v[id]?.[k]
   if(typeof original==='string'?typeof x!=='string'||!/^#[0-9a-f]{6}$/i.test(x):!Number.isFinite(x)||x<min||x>max)throw Error('请检查'+name)
   result[id][k]=x
  }
 }
 for(const k of ['shop','battle']){
  if(typeof v.audio[k]!=='string'||!Object.hasOwn(songs,v.audio[k]))throw Error('曲目未收录')
  result.audio[k]=v.audio[k]
 }
 for(const k of Object.keys(lanes)){
  const {pool,accent,gain}=v.audio[k]??{}
  if(!Array.isArray(pool)||pool.some(x=>typeof x!=='string'||(x!=='native'&&!Object.hasOwn(patches[k],x)))||
    typeof accent!=='string'||(accent!=='off'&&!Object.hasOwn(names,accent))||
    !Number.isFinite(gain)||gain<0||gain>1.5)throw Error('请检查'+lanes[k]+'音色')
  result.audio[k]={pool:[...new Set(pool)],accent,gain}
 }
 return result
}
export function variation(pool,previous,random=Math.random){
 const options=pool.length>1?pool.filter(i=>i!==previous):pool
 return options[Math.floor(random()*options.length)]
}
