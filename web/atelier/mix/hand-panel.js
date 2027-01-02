import {inspectDelay} from '../table/fan.js'
import {handMotion} from '../../src/tabletop/hand-frame.ts'
import {fields,defaults} from '../options.js'
import {pigments} from './marks.js'
import {handPrint} from './hand-print.js'
import {engraving,random} from '../table/surfaces.js'

const $=id=>document.getElementById(id)
const active=(el,on)=>el.setAttribute('aria-pressed',String(on))
const tableKeys=['handY','tilt','front','readHeight','dragHeight','fingerGap','lift','enlarge','foldMs','edge','hoverMs','pressMs']
const haloKeys=['dragHalo','dragHaloColor','dragHaloPower','dragHaloSpread','dragHaloWidth']
const fieldKeys=['fieldHeight','fieldGap','fieldHoverMs','fieldPressMs']
const legacyKeys=['spread','fan']
const choices=fields.fan.find(row=>row[0]==='mark')[2]
// Crop the actual print, using the same paper, ink and glyphs as the 3D hand.
function proof(p,h,fan,mark){
 const canvas=document.createElement('canvas')
 canvas.width=480;canvas.height=130;canvas.setAttribute('aria-hidden','true')
 const c=canvas.getContext('2d')
 c.scale(2,2);c.textAlign='center';c.textBaseline='middle'
 const {box,edge}=engraving(c),rand=random(41)
 box(0,0,240,65,p.paper)
 c.globalAlpha=p.fiber
 for(let i=0;i<1030;i++)box(rand()*240,rand()*65,rand()*3+1,rand()*3,rand()<.62?'#3c1b0b47':'#ffecd354')
 c.globalAlpha=1
 const print=handPrint({...h,anchor:1,priceX:-4,priceY:-4,priceAngle:0,priceDemo:0,priceTint:false,priceSize:132,priceFont:110,coinMode:0},
  {...fan,style:0,mark,inset:3},{visible:1})
 const card={name:'赏金猎人',price:3}
 edge(p.ink,print.ornament(card,p));box(10,48,220,3,p.ink)
 print.heading(c,card,p);print.finish(c,card,p)
 return canvas
}
function button(host,label,fn){
 const b=document.createElement('button')
 b.textContent=label;b.onclick=fn;host?.append(b)
 return b
}
function rows(type,keys){
 const schema=fields[type].filter(Array.isArray)
 return keys.map(key=>{
  const [id,label,value,min,max,step=1]=schema.find(row=>row[0]===key)
  return Array.isArray(value)?[id,label,min??0,value]:[id,label.replace(/ [%°]$/,''),value,min,max,step,/[°%]$/.test(label)?label.slice(-1):'']
 })
}
export function handPanel({scheme,group,controls,tableFields,desk,save,change,zoom,fold}){
 let section=0,folded=false,pinned=false
 const host=$('handFields'),counts=$('handCounts'),tools=$('handTools')
 const pin=button(null,'定格拖牌',()=>{
  const next=!pinned
  change()
  if(folded)unfold()
  pinDrag(next)
 })
 function pinDrag(on){
  const refocus=pinned!==on&&$('handZoom').textContent==='全景'
  pinned=on
  if(refocus)zoom(true)
  active(pin,on)
  pin.textContent=on?'退出定格':'定格拖牌'
 }
 function switchPage(i){
  section=i;build();$('panel').scrollTop=0
 }
 for(const [i,label] of ['展开','价签','卡面','文字与状态','收放'].entries())button(tools,label,()=>switchPage(i))
 function unfold(){
  pinDrag(false)
  folded=false;active($('foldHand'),false);$('foldHand').textContent='收起手牌';fold()
 }
 $('foldHand').onclick=()=>{
  if(folded){unfold();return}
  change();pinDrag(false);folded=true;active($('foldHand'),true);$('foldHand').textContent='展开手牌';fold()
 }
 $('handZoom').onclick=()=>zoom($('handZoom').textContent==='近看')
 function reset(){
  const preset=defaults()
  scheme.design.hand=preset.hand;scheme.design.fan=preset.fan
  const base=desk().table
  for(const key of [...tableKeys,...haloKeys,...fieldKeys,...legacyKeys])scheme.desk.table[key]=base[key]
  unfold()
 }
 function build(){
  pinDrag(false)
  const {hand:h,fan}=scheme.design
  const mark=()=>[...counts.children].forEach(b=>active(b,Number(b.value)===h.count))
  function palette(){
   const [priceBase,priceTrim,priceInk]=pigments(fan.mark,scheme.desk.table)
   Object.assign(h,{priceBase,priceTrim,priceInk})
  }
  function configure(fn){
   fn()
   change();build();save()
  }
  function refresh(key){
   change();mark()
   if((key==='narrow'||key==='wide')&&fan.narrow>fan.wide){
    const other=key==='narrow'?'wide':'narrow'
    fan[other]=fan[key]
    const input=host.querySelector('[aria-label="'+(other==='wide'?'最大占宽':'少牌占宽')+'"]')
    if(input){input.value=fan[other];input.nextElementSibling.textContent=fan[other]+'%'}
   }
   if(key==='priceTint'&&h.priceTint)palette()
   if(['flow','priceTint','style'].includes(key))build()
   if(section===2||section===3){
    if(!['style','frozen'].includes(key)){
     fan.style=1;host.querySelector('[aria-label="卡面模板"]').value='1'
    }
   }
  }
  const controlsFor=(label,type,keys)=>controls(group(host,label),rows(type,keys.split(' ')),scheme.design[type],refresh)
  const basic=(label,keys)=>controlsFor(label,'hand',keys)
  const extra=(label,keys)=>controlsFor(label,'fan',keys)
  function note(s){
   const el=document.createElement('p');el.className='note';el.textContent=s;host.append(el)
  }
  host.replaceChildren();counts.replaceChildren()
  for(const n of [4,8,12,16,20])button(counts,n+' 张',()=>configure(()=>h.count=n)).value=n
  mark()
  ;[...tools.children].forEach((el,i)=>active(el,i===section))
  if(section===0){
   basic('预览手牌','count deck hero')
   controls(host,rows('fan',['owned']),fan,refresh)
   note('开启「持有标签在左」后，保留右侧至多 4 张商品，左边用 × 标数量。')
   extra('按张数扩展',['flow narrow wide start full lower','flow wide lower','flow'][fan.flow])
   if(fan.flow===2){
    controls(group(host,'线上扇形'),legacyKeys.map(k=>tableFields[k]),scheme.desk.table,refresh)
   }else basic('扇形与间距','width spread angle rise')
  }else if(section===1){
   const looks=document.createElement('div');looks.className='badge-looks';host.append(looks)
   choices.forEach((label,index)=>{
    const b=button(looks,label,()=>configure(()=>{
     fan.mark=index;h.priceTint=false;palette()
    }))
    b.prepend(proof(scheme.desk.table,h,fan,index))
    active(b,fan.mark===index)
   })
   note('牌名固定居中。价签靠近文字时会停在两侧留白内。')
   basic('位置与试印','anchor priceDemo priceX priceY priceAngle')
   extra('防遮挡','fit inset')
   basic('价格与金币','priceSize priceFont coinMode priceCoin')
   extra('刻印','outline wear glint')
   basic('材质与配色','priceDepth shine priceGlow priceTint')
   if(h.priceTint)basic('自定墨色','priceBase priceTrim priceInk')
  }else if(section===2||section===3){
   extra('印刷','style')
   note('修改排版或文字参数会自动切换到自选排版，随时可以切回桌面纸牌。')
   if(section===2){
    basic('插画与边框','composition land sky frame border scale names info')
    basic('数据标记','stats rank tagSize attack hp')
   }else{
    basic('关键词着色','words trigger gain action font')
    basic('冻结表现','ice frozen')
   }
  }else{
   note('看牌时向上避让指尖。拖出后牌心对准指尖或鼠标，松开时以牌心所在位置放牌。')
   const halo=group(host,'拖动光环')
   halo.append(pin)
   controls(halo,haloKeys.map(k=>tableFields[k]),scheme.desk.table,refresh)
   controls(group(host,'立体手牌与查看'),tableKeys.map(k=>tableFields[k]),scheme.desk.table,refresh)
   note('悬停或按住轮盘上的牌查看详情。原牌留在格内，详情在旁边展开。')
   controls(group(host,'场上卡牌'),fieldKeys.map(k=>tableFields[k]),scheme.desk.table,refresh)
  }
 }
 return {build,reset,unfold,get folded(){return folded},get pinned(){return pinned}}
}

export function handInteraction(el,model,enabled){
 let target,timer,pointer
 function clear(){
  clearTimeout(timer);target=null;pointer=null;model()?.inspect()
 }
 function move(e){
  const view=model()
  if(!view||!enabled()||!e.isPrimary)return
  const touch=e.pointerType!=='mouse',x=e.clientX,y=e.clientY
  if(touch&&pointer?.id!==e.pointerId)return
  if(pointer?.card.startsWith('s')){
   if(Math.hypot(x-pointer.x,y-pointer.y)>8){clear();return}
   if(pointer.card===target)return
  }else if(pointer&&pointer.id===e.pointerId){
   const motion=pointer.drag?'drag':handMotion(x-pointer.x,y-pointer.y,touch,pointer.browsing)
   if(motion==='drag'){
    clearTimeout(timer);pointer.drag=true
    view.dragHand(pointer.card,x,y,touch)
    return
   }
   if(motion==='hold'&&target===pointer.card)return
  }
  const hit=view.pick(x,y)
  const id=pointer?.card.startsWith('h')&&hit?.startsWith('s')?undefined:hit
  if(pointer&&id&&id!==pointer.card){
   pointer.browsing=true;pointer.card=id;pointer.x=x;pointer.y=y
  }
  const finger=touch?[x,y]:undefined
  if(id===target){
   if(touch&&id&&!timer)view.inspect(id,finger)
   return
  }
  clearTimeout(timer);timer=null;target=id
  const delay=inspectDelay(view.handPlan,id,touch)
  if(!id||!delay){view.inspect(id,finger);return}
  view.inspect()
  timer=setTimeout(()=>{
   timer=null
   if(enabled()&&id===target)view.inspect(id,finger)
  },delay)
 }
 el.addEventListener('pointerdown',e=>{
  if(!enabled()||!e.isPrimary||e.button!==0)return
  const x=e.clientX,y=e.clientY,card=model()?.pick(x,y)
  if(!card||card.startsWith('s')&&e.pointerType==='mouse')return
  pointer={id:e.pointerId,card,x,y}
  el.setPointerCapture(e.pointerId)
  move(e)
 })
 el.addEventListener('pointermove',move)
 el.addEventListener('pointerleave',()=>{if(!pointer)clear()})
 for(const name of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(name,e=>{
  if(e.pointerId===pointer?.id)clear()
 })
 window.addEventListener('blur',clear)
 el.addEventListener('contextmenu',e=>{if(enabled())e.preventDefault()})
 return {clear}
}
