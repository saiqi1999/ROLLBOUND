import {fields,defaults} from '../options.js'
import {badge} from '../price.js'
import {prices,priceNames} from '../looks.js'

const $=id=>document.getElementById(id)
const active=(el,on)=>el.setAttribute('aria-pressed',String(on))
const tableKeys=['handY','tilt','front','lift','enlarge','foldMs','edge','hoverMs','pressMs','magnify']
const legacyKeys=['spread','fan']
const choices={
 '左上金字':{price:7,anchor:1,priceX:0,priceY:0,priceSize:140,priceFont:135,priceAngle:0,coinMode:2},
 '红旗金币':{price:6,anchor:1,priceX:2,priceY:1,priceSize:128,priceFont:126,priceAngle:0,coinMode:1},
 '琥珀圆牌':{price:0,anchor:1,priceX:-2,priceY:0,priceSize:130,priceFont:140,priceAngle:0,coinMode:2,priceTint:true,priceBase:'#e8a338',priceTrim:'#ffed85',priceInk:'#311b16'},
 '右上':{price:7,anchor:2,priceX:0,priceY:0,priceAngle:0,priceSize:120,coinMode:0}
}
function button(host,label,fn){
 const b=document.createElement('button')
 b.textContent=label;b.onclick=fn;host.append(b)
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
 let section=0,folded=false
 const host=$('handFields'),counts=$('handCounts'),tools=$('handTools')
 function switchPage(i){
  section=i;build();$('panel').scrollTop=0
 }
 for(const [i,label] of ['展开','价签','卡面','文字与状态','收放'].entries())button(tools,label,()=>switchPage(i))
 function unfold(){
  folded=false;active($('foldHand'),false);$('foldHand').textContent='收起手牌';fold()
 }
 $('foldHand').onclick=()=>{
  if(folded){unfold();return}
  change();folded=true;active($('foldHand'),true);$('foldHand').textContent='展开手牌';fold()
 }
 $('handZoom').onclick=()=>zoom($('handZoom').textContent==='近看')
 function reset(){
  const preset=defaults()
  scheme.design.hand=preset.hand;scheme.design.fan=preset.fan
  const base=desk().table
  for(const key of [...tableKeys,...legacyKeys])scheme.desk.table[key]=base[key]
  unfold()
 }
 function build(){
  const {hand:h,fan}=scheme.design
  const mark=()=>[...counts.children].forEach(b=>active(b,Number(b.value)===h.count))
  function palette(){
   if(h.priceTint)return
   const [priceBase,priceTrim,priceInk]=prices[h.price<5?[0,0,1,2,0][h.price]:h.price-5]
   Object.assign(h,{priceBase,priceTrim,priceInk})
  }
  function configure(fn){
   fn();if(section===1)palette()
   change();build();save()
  }
  function refresh(key){
   change();mark()
   if(['priceInk','priceTrim','priceBase'].includes(key)){
    h.priceTint=true;host.querySelector('[aria-label="自定配色"]').checked=true
   }
   if((key==='narrow'||key==='wide')&&fan.narrow>fan.wide){
    const other=key==='narrow'?'wide':'narrow'
    fan[other]=fan[key]
    const input=host.querySelector('[aria-label="'+(other==='wide'?'最大占宽':'少牌占宽')+'"]')
    if(input){input.value=fan[other];input.nextElementSibling.textContent=fan[other]+'%'}
   }
   if(key==='price'||key==='priceTint')palette()
   if(['flow','price','priceTint','style'].includes(key))build()
   if(section===2||section===3){
    if(!['style','frozen','corner'].includes(key)){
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
   extra('按张数扩展',['flow narrow wide start full lower identify','flow wide lower identify','flow identify'][fan.flow])
   if(fan.flow===2){
    controls(group(host,'线上扇形'),legacyKeys.map(k=>tableFields[k]),scheme.desk.table,refresh)
    basic('识别','corner')
   }else basic('扇形与间距','width spread angle rise corner')
  }else if(section===1){
   const looks=document.createElement('div');looks.className='badge-looks';host.append(looks)
   for(const [label,style] of Object.entries(choices))button(looks,label,()=>configure(()=>{
    Object.assign(h,{priceTint:false},style)
    fan.outline=h.price?2:0
   }))
   const strip=document.createElement('div');strip.className='badge-strip';host.append(strip)
   prices.forEach(([priceBase,priceTrim,priceInk],i)=>{
    const b=button(strip,'',()=>configure(()=>Object.assign(h,{price:i+5,priceTint:false,priceBase,priceTrim,priceInk})))
    b.title=b.ariaLabel=priceNames[i+5]
    b.append(badge({...h,price:i+5,priceTint:false,priceFont:115,priceCoin:90,coinMode:2,priceDepth:2,priceGlow:0},'3',true))
    active(b,h.price===i+5)
   })
   basic('款式与位置','price anchor priceDemo priceX priceY priceAngle')
   extra('防遮挡','fit inset')
   note('适应露边会限制左侧价签尺寸。希望自由放大时可以关闭。')
   basic('价格与金币','priceSize priceFont coinMode priceCoin')
   extra('数字与亮度','outline glint')
   basic('材质与配色','priceDepth shine priceGlow priceTint priceBase priceTrim priceInk')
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
   controls(group(host,'立体手牌与查看'),tableKeys.map(k=>tableFields[k]),scheme.desk.table,refresh)
  }
 }
 return {build,reset,unfold,get folded(){return folded}}
}

export function handInteraction(el,model,enabled,base){
 let target,timer,pointer
 function clear(){
  clearTimeout(timer);target=null;pointer=null;model()?.inspect()
 }
 function move(e){
  if(!model()||!enabled()||!e.isPrimary)return
  const touch=e.pointerType!=='mouse'
  if(touch&&pointer!==e.pointerId)return
  const id=model().pick(e.clientX,e.clientY)
  if(id===target)return
  clearTimeout(timer);target=id;model().inspect()
  const x=e.clientX-el.getBoundingClientRect().left
  if(id)timer=setTimeout(()=>{
   if(enabled()&&id===target)model().inspect(id,x)
  },touch?base().pressMs:base().hoverMs)
 }
 el.addEventListener('pointerdown',e=>{
  if(!enabled()||!e.isPrimary)return
  pointer=e.pointerId
  if(e.pointerType!=='mouse')el.setPointerCapture(pointer)
  move(e)
 })
 el.addEventListener('pointermove',move)
 el.addEventListener('pointerleave',clear)
 el.addEventListener('pointercancel',clear)
 el.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')clear()})
 el.addEventListener('contextmenu',e=>{if(enabled())e.preventDefault()})
 return {clear}
}
