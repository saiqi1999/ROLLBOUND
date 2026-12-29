import {catalog} from './collectibles.js'
import {styles} from './implements.js'
import {inks,swatches} from './grading.js'
const choices=group=>group.map(a=>a[0])
export const sections={
 '模型与桌游道具':[
  ['pet','宝箱怪',1,choices(catalog.pet)],['rival','对手',1,choices(catalog.rival)],
  ['roll','摇盘',2,styles.roll],['fight','开战',2,styles.fight],
  ['deck','抽牌',2,styles.deck],['ice','冻结',2,styles.ice]],
 '色盘与高光':[
  ['palette','印刷色盘',0,choices(inks)],['mix','色盘强度',.88,0,1,.01],
  ['gain','入色曝光',1.43,.45,3,.01],['bands','明度色阶',16,4,48,1],
  ['pixel','像素尺寸',1,1,5,1,'px'],['dither','抗色带抖动',.74,0,1,.01],
  ['glints','高光复原',.9,0,1,.01],['color','原色保留',.18,0,1,.01],
  ['divider','分屏位置',50,1,99,1,'%']],
 '道具细节与节奏':[
  ['trim','金属包边','#daa353'],['petLight','宝箱补光',1.18,.2,3,.02],
  ['rivalLight','对手补光',1.38,.2,4,.02],['veil','游盗遮面',.98,0,1,.01],
  ['stack','堆叠张数',11,4,19,1],['drawTime','抽牌时长',1,.45,2.5,.05,'s'],
  ['sprayTime','喷射时长',1.15,.4,3,.05,'s'],['mist','冰雾粒子',60,4,120,1],
  ['ringTime','开战前奏',.55,.25,1.5,.05,'s']]
}
const fields=Object.values(sections).flat()
export const defaults=Object.fromEntries(fields.map(([k,,v])=>[k,v]))
export const sets=[
 ['烛影',{...defaults}],
 ['铜绿',{...defaults,pet:2,rival:2,roll:1,fight:1,deck:3,ice:3,palette:1,trim:'#bf9a62',bands:14,color:.11,gain:1.51}],
 ['冷银',{...defaults,pet:3,rival:3,roll:3,fight:3,deck:2,ice:2,palette:2,trim:'#abc5d7',bands:22,color:.29,gain:1.37}],
 ['六角印',{...defaults,pet:2,rival:1,roll:1,fight:1,deck:1,ice:1,palette:3,trim:'#cb8752',bands:12}],
 ['原版',{...defaults,pet:0,rival:0,roll:0,fight:0,deck:0,ice:0,mix:0}]
]
export function decodeKit(value){
 if(value===undefined)return {...defaults}
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('道具配置无效')
 const k={...defaults}
 for(const [key,label,v,a,b,step] of fields){
  if(!Object.hasOwn(value,key))continue
  const x=value[key]
  const ok=typeof v==='string'?typeof x==='string'&&/^#[a-f\d]{6}$/i.test(x):
   Array.isArray(a)?Number.isInteger(x)&&x>=0&&x<a.length:
   Number.isFinite(x)&&x>=a&&x<=b&&(step!==1||Number.isInteger(x))
  if(!ok)throw Error(label+' 超出范围')
  k[key]=x
 }
 if(Object.hasOwn(value,'swatches')){
  const colors=value.swatches
  if(!Array.isArray(colors)||colors.length!==6||!colors.every(c=>typeof c==='string'&&/^#[a-f\d]{6}$/i.test(c)))throw Error('请提供六个有效色值')
  k.swatches=[...colors]
 }
 return k
}
export function sources(s,status){
 for(const key of ['pet','rival']){
  const el=document.getElementById(key+'-source')
  const [,file,credit,url]=catalog[key][s.kit[key]]
  el.replaceChildren()
  if(file){
   const a=document.createElement('a')
   a.href=url;a.rel='noopener';a.target='_blank'
   a.textContent=credit+' · CC0 ↗';el.append(a)
  }
  el.append(status[key])
 }
 document.getElementById('modelstate').textContent=s.kit.rival?
  catalog.rival[s.kit.rival][0]+' · '+status.rival:'内置原画模型 · 九骨骼'
}
export function paletteStrip(k){
 const colors=swatches(k)
 const el=document.getElementById('inks')
 Array.from(el.children).forEach((item,i)=>{
  if(item.value!==colors[i])item.value=colors[i]
  item.style.backgroundColor=colors[i]
 })
 document.getElementById('reset-inks').disabled=!k.swatches
}
