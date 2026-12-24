import {initial as table,groups as controls,parse as parseTable,timing,encode} from './plan.js'
// Keep preview-only math in the workshop bundle, outside the game renderer’s export surface.
import {clamp,ease,mix} from './plan.js?visitor'
import {unitRaces,races} from '../../src/data.ts'

export const moon={wood:2,stain:'#a5bace',paper:'#dad0b5',key:'#98d7ff',ambient:.41,sky:'#929dec',fire:2.1,flame:'#ff9944',gold:'#adbaac',power:.88,vignette:.73}
export const casts=[
 ['armoredOrc','orc','eliteOrc','werewolf','armoredSkeleton'],
 ['templar','fieldDrummer','medic','swordsman','archer'],
 ['armoredSkeleton','armoredSkeleton','armoredSkeleton','orc','wizard','archer'],
 ['werewolf','lancer','armoredSkeleton','archer','eliteOrc','armoredSkeleton','wizard','medic'],
]
export function composition(cast){
 const counts=new Map()
 for(const k of cast)for(const id of unitRaces(k))counts.set(id,(counts.get(id)??0)+1)
 return [...counts].sort((a,b)=>b[1]-a[1]).map(([id,n])=>[races[id],n])
}
const extra={
 '入场节奏':[
  ['walk','走近',1.65,.4,5,.05,'s'],['sit','落座',.85,.2,3,.05,'s'],['settle','落座停留',.45,0,3,.05,'s'],
  ['move','抬镜',1.45,.5,8,.05,'s'],['wait','半身停留',.2,0,2,.05,'s'],
  ['write','信息浮现',.65,.15,2,.05,'s'],['read','完整展示',1.55,.2,5,.05,'s'],
  ['withdraw','回到棋盘',1.05,.4,3,.05,'s'],['delay','起身前等待',.1,0,3,.05,'s'],
  ['rise','起身用时',1.2,.35,5,.05,'s'],['stagger','逐排间隔',.22,0,.65,.01,'s'],
  ['speed','播放速度',1,.2,2,.05,'×']],
 '对手与浮字':[
  ['alias','玩家名称','灰烬旅人','text'],['cast','演示阵容',0,['兽人先锋','人类远征队','亡灵斥候','混编战团']],
  ['inscription','浮字颜色','#ffe3a9'],['seal','纹饰颜色','#cf9652'],
  ['textScale','字号倍率',1,.65,1.5,.01,'×'],['textX','左右偏移',0,-30,30,1,'%'],
  ['textY','上下偏移',0,-27,27,1,'%'],['ascend','上浮距离',6,0,18,.5,'%'],
  ['side','显示位置',0,['右侧','左侧']]],
 '黑袍与落座':[
  ['peek','商店露出',.55,0,1.25,.01],['entrySide','从哪边走来',0,['从左侧','从右侧']],
  ['stride','起步横距',5.5,0,10,.1],['steps','脚步数',4,2,9,1],
  ['bob','步伐起伏',.13,0,.4,.01],['shadowPass','投影浓度',.78,0,1,.01],
  ['drop','坐下高度差',1.7,.5,3,.05],['spreadHands','双手间距',3.95,2.8,6,.05],
  ['seat','座位横移',0,-2,2,.05],['distanceBack','座位后撤',.46,.15,2,.05],
  ['bodyScale','人物大小',1,.7,1.35,.01,'×'],['hood','兜帽宽度',1,.8,1.35,.01,'×'],
  ['nod','低头幅度',9,0,25,1,'°'],['breath','呼吸幅度',.036,0,.12,.002],
  ['robe','黑袍底色','#191b2b'],['trim','绣边颜色','#c99a56'],['gem','胸针颜色','#66e0d0'],
  ['edgeLight','轮廓光',1.02,0,2,.02],['haze','背光雾',.77,0,1.5,.02]],
 '对手机位':[
  ['portraitPitch','俯角',6,2,19,.5,'°'],['portraitAim','取景高度',3.08,.3,4,.02],
  ['portraitLens','半身视野',32,18,46,.5,'°'],['portraitDolly','镜头距离',10.1,6,15,.1],
  ['portraitBias','构图偏移',2.24,0,3.5,.02],['portraitFocus','焦点偏移',0,-4,4,.05],
  ['linger','跟焦延迟',.17,0,.65,.01]],
}
const fields=Object.values(extra).flat(),names=new Set(fields.map(f=>f[0]))
export const groups={...extra,...Object.fromEntries(Object.entries(controls).map(([k,list])=>[k,list.filter(([id])=>!names.has(id))]))}
export const initial={...table,...moon,center:.6,...Object.fromEntries(fields.map(([k,,v])=>[k,v]))}
export {encode}
export function parse(text){
 const obj=JSON.parse(text),raw=obj?.table
 if(obj?.version!=='RB3D-1'||!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('请导入 RB3D-1 方案')
 const base={...raw}
 for(const id of names)delete base[id]
 const p={...parseTable(encode(base))}
 for(const [k,label,v,a,b,step] of fields){
  const x=raw[k]===undefined?v:raw[k]
  const ok=a==='text'?typeof x==='string'&&[...x].length<=24&&!/[\x00-\x1f]/.test(x):
   typeof v==='string'?typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x):
   Array.isArray(a)?Number.isInteger(x)&&x>=0&&x<a.length:
   Number.isFinite(x)&&x>=a&&x<=b&&(step!==1||Number.isInteger(x))
  if(!ok)throw Error(label+' 超出范围')
  p[k]=x
 }
 return p
}

// One absolute edit clock. Local tabletop time starts only after the seat
// settles, so dealing, dragging and spinning still work during the visit.
export function timeline(p){
 const seat=p.walk+p.sit,ready=seat+p.settle,portrait=ready+p.move
 const name=portrait+p.wait,shown=name+p.write,returnAt=shown+p.read
 const rise=returnAt+p.withdraw+p.delay
 const delay=rise-ready
 const {deploy,charge,hit,total}=timing({...p,delay})
 return {seat,ready,portrait,name,shown,returnAt,rise,delay,
  deploy:ready+deploy,charge:ready+charge,hit:ready+hit,total:ready+total}
}
export function cue(p,t){
 const a=timeline(p)
 return t<p.walk?'走近':t<a.seat?'落座':t<=a.ready?'整备':t<a.portrait?'抬镜':
  t<a.name?'对视':t<a.shown?'浮现':t<a.returnAt?'对手':t<a.rise?'回桌':
  t<a.deploy?'起身':t<a.charge?'列阵':t<a.hit?'冲锋':'交战'
}
export function direction(p,t){
 const a=timeline(p),local=Math.max(0,t-a.ready)
 const step=clamp(t/p.walk),sit=clamp((t-p.walk)/p.sit)
 const entering=clamp(local/p.move),leaving=clamp((t-a.returnAt)/p.withdraw)
 const portrait=ease(entering)*(1-ease(leaving))
 const focus=ease((entering-p.linger)/(1-p.linger))*(1-ease((leaving-p.linger*.65)/(1-p.linger*.65)))
 const text=ease((t-a.name)/p.write)*(1-ease(leaving*1.95))
 const view={...p,delay:a.delay,center:p.center-p.peek,
  angle:mix(p.portraitPitch,p.angle,ease(leaving)),aim:mix(p.portraitAim,p.aim,ease(leaving)),
  dolly:mix(p.portraitDolly,p.dolly,ease(leaving)),fov:mix(p.fov,p.portraitLens,portrait),
  focus:mix(p.focus,p.tableD*.5+p.distanceBack-1.02+p.portraitFocus,focus)}
 return {a,t,local,step,sit,view,text,portrait,leaving}
}
