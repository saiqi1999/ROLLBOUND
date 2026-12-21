import {defs} from './options.js'
const palette=[
 [],['#302331','#fff0cf','#d4a356','#785125'],['#e8d3a9','#432a28','#92613c','#78472c'],
 ['#182940','#e0f7ff','#92c7db','#2e6083'],['#361d25','#ffe1c3','#d57347','#913f34'],['#22272e','#e7edf2','#657684','#3a536a']
]
const hud={阵容入口:'.shop-roster-button',奖杯:'.shop-meter.trophies',生命:'.shop-meter.hearts',轮数:'.battle-round-index',声音:'[data-act=audio]',全屏:'[data-act=fullscreen]',玩法:'[data-act=rules]'}
const shop={轮盘:'#wheel-panel',遗物:'.wall-stock section',对手与记录:'.shop-details',金币:'.shop-purse',转动:'[data-act=spin]',开战:'[data-act=fight]',联动提示:'#spin-event',手牌:'#shop-hand',牌托:'.hand-dock',刷新:'.refresh',冻结:'.freeze',...hud}
const fight={战场:'.theatre',对手名称:'.battle-title h1',计时:'#battle-time',双方人数:'.commanders',事件:'#battle-feed',暂停:'#pause',单步:'[data-act=step]',速度:'#speed',战报:'[data-act=log]',快速结算:'[data-act=skip]',...hud}
const result={结果框:'.battle-result-card',胜负:'.battle-settlement-title',进度:'#expedition-progress',回看:'[data-act=replay]',继续:'[data-act=advance]',统计按钮:'.battle-stat-toggle',统计面板:'.battle-statistics',页签:'.battle-stat-tabs',统计内容:'.battle-stat-panel'}
const end={标题:'.expedition-clear h1,.results-summary h1,.endhead h1',名册:'.expedition-roster,.results-lineup,.members',合影:'.photo',历程:'.results-report,.track,.expedition-report',再来一局:'[data-act=reset],.endfoot button',...hud}
const modal={窗口:'dialog,.floating',标题:'dialog h2,.floating h3',内容:'.demo-body,.search-cards',说明:'dialog>p',关闭:'#close',图标:'.demo-body>.sprite,.demo-body>.tag-icon',操作项:'.search-cards button,.roster-unit,.audio-setting'}
function skin(el,i,u){
 if(!i)return
 const [paper,ink,trim,primary]=u.custom?[u.paper,u.ink,u.trim,u.primary]:palette[i]
 for(const [k,v] of Object.entries({paper,ink,trim,primary}))el.style.setProperty('--design-'+k,v)
 el.dataset.skin=i
}
function place(el,o){
 el.style.translate=o.x+'vw '+o.y+'vh'
 el.style.scale=o.scale/100
}
function draggable(el,id,o,active){
 el.classList.add('layout-handle')
 if(active)el.dataset.selected=''
 el.onpointerdown=e=>{
  e.preventDefault();e.stopPropagation()
  const x=e.clientX,y=e.clientY,dx=o.x,dy=o.y
  el.setPointerCapture(e.pointerId)
  document.querySelectorAll('[data-selected]').forEach(x=>delete x.dataset.selected)
  el.dataset.selected=''
  parent.moveRegion?.(id,dx,dy,'start')
  const limit=n=>Math.max(-95,Math.min(95,Math.round(n*2)/2))
  el.onpointermove=m=>{
   o.x=limit(dx+100*(m.clientX-x)/innerWidth);o.y=limit(dy+100*(m.clientY-y)/innerHeight)
   place(el,o)
  }
  el.onlostpointercapture=()=>{el.onpointermove=null;parent.moveRegion?.(id,o.x,o.y,'end')}
 }
}
export function styleUI(p,s){
 const u=p.ui,app=document.querySelector('#app'),id=s.page==='end'?(s.outcome?'loss':'clear'):s.screen
 app.removeAttribute('style');delete app.dataset.skin
 skin(app,u.skin,u)
 app.toggleAttribute('data-keep',u.keep)
 for(const [k,v] of Object.entries({radius:u.radius+'px',line:u.line+'px',depth:u.shadow+'px',shade:u.dim/100}))app.style.setProperty('--design-'+k,v)
 const font=['','"Rollbound UI Pixel", sans-serif','system-ui, sans-serif','"Noto Serif CJK SC", serif','monospace'][u.type]
 const root=document.querySelector('dialog,.floating')||app
 const parts=root!==app?modal:id==='fight'?fight:['clear','loss'].includes(id)?end:['victory','defeat','stats'].includes(id)?result:id==='enemy'||id==='spin'?{窗口:'.shop-details details[open] .shop-detail-body',内容:'.shop-details details[open] :is(.roster,ol)',...shop}:shop
 const configs=p.layout[id]||{}
 const exists=[]
 const text=[...app.querySelectorAll('*')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&!e.classList.contains('sr-only'))
 const sizes=text.map(e=>parseFloat(getComputedStyle(e).fontSize))
 text.forEach((e,i)=>{
  if(font)e.style.fontFamily=font
  e.style.fontSize=sizes[i]*u.font/100+'px'
  e.style.fontWeight=u.weight
  e.style.letterSpacing=u.space+'px'
 })
 for(const [key,sel] of Object.entries(parts)){
  const elements=[...app.querySelectorAll(sel)].filter(e=>!e.hidden)
  if(!elements.length)continue
  exists.push(key)
  const o={...defs('region'),...configs[key]}
  for(const el of elements){
   if(!o.visible){el.style.visibility='hidden';el.style.pointerEvents='none';continue}
   if(o.style){skin(el,o.style,{custom:false});el.classList.add('local-surface')}
   if(o.x||o.y||o.scale!==100)place(el,o)
   if(o.custom||o.align||o.font!==100)for(const node of text){
    if(!el.contains(node))continue
    if(o.custom)node.style.setProperty('color',o.ink,'important')
    if(o.align)node.style.textAlign=['','left','center','right'][o.align]
    if(o.font!==100)node.style.fontSize=parseFloat(node.style.fontSize)*o.font/100+'px'
   }
   if(s.outline)draggable(el,key,o,key===(s.part||exists[0]))
  }
 }
 return exists
}
