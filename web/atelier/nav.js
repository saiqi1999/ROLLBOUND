import './nav.css'
// All workshop destinations live here. Scene tabs are not document links:
// navigating between them never recreates the canvas, mixer or clock.
export const pages={wheel:'轮盘',hand:'手牌',entry:'入场特效',tags:'标签',ui:'界面',end:'远征结算'}
export const panels={table:'桌面',hand:'手牌',sample:'卡牌样张',props:'道具色盘',wallet:'金币陈设',cards:'卡牌特效',deploy:'部署特效',hud:'界面受光',camera:'人数镜头',formation:'起始阵型',overhead:'战场顶光',impact:'攻击光影',layers:'分层后期',units:'棋子画面',lighting:'法线光照',effects:'攻击音效',wave:'波形编辑'}
export const destinations={
 mix:['联合预览','./mix.html'],table:['动作演练','./table.html'],studio:['平面设计','./studio.html#wheel'],route:['九场布景','./expedition.html']
}
export function nav(page){
 const host=document.querySelector('.studionav')
 const header=document.querySelector('header')
 header.classList.add('workshop-bar')
 if(host.parentElement!==header)header.querySelector('.brand').after(host)
 const classic=Object.hasOwn(pages,page)
 const links=(items,active)=>Object.entries(items).map(([id,[title,url]])=>
  '<a '+(active===id?'aria-current="page" ':'')+'href="'+url+'">'+title+'</a>').join('')
 const group=classic?'studio':page
 if(host.dataset.group!==group){
  host.dataset.group=group
  host.innerHTML=links(destinations,group)
 }
 if(classic){
  let bar=document.getElementById('design-pages')
  if(!bar){
   bar=document.createElement('nav');bar.id='design-pages';bar.className='studionav'
   bar.setAttribute('aria-label','平面设计页面');header.after(bar)
  }
  if(bar.dataset.page===page)return
  bar.dataset.page=page
  bar.innerHTML=links(Object.fromEntries(Object.entries(pages).map(([id,label])=>[id,[label,'./studio.html#'+id]])),page)
  bar.scrollLeft=Math.max(0,bar.querySelector('[aria-current]').offsetLeft-bar.clientWidth/2)
 }
}
export const currentPanel=()=>Object.hasOwn(panels,location.hash.slice(1))?location.hash.slice(1):'units'
export function tabs(host,changed){
 const entries=Object.entries(panels)
 host.setAttribute('role','tablist')
 const elements=entries.map(([id,title])=>{
  const b=document.createElement('button'),body=document.getElementById('pane-'+id)
  b.id='tab-'+id;b.dataset.pane=id;b.textContent=title
  b.setAttribute('role','tab');b.setAttribute('aria-controls',body.id)
  body.setAttribute('role','tabpanel');body.setAttribute('aria-labelledby',b.id)
  b.onclick=()=>select(id)
  host.append(b)
  return {b,body,id}
 })
 function sync(){
  const id=currentPanel()
  for(const tab of elements){
   const active=tab.id===id
   tab.b.setAttribute('aria-selected',String(active))
   tab.b.setAttribute('aria-pressed',String(active))
   tab.b.tabIndex=active?0:-1;tab.body.hidden=!active
  }
  changed(id)
 }
 function select(id){
  if(!Object.hasOwn(panels,id))return
  if(location.hash!=='#'+id)history.pushState(null,'','#'+id)
  sync()
 }
 host.onkeydown=e=>{
  const n=elements.length,i=elements.findIndex(t=>t.b===e.target)
  const next={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:n-1}[e.key]
  if(next===undefined)return
  e.preventDefault()
  const tab=elements[(next+n)%n]
  select(tab.id);tab.b.focus()
 }
 window.addEventListener('hashchange',sync)
 sync()
 return select
}
