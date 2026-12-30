import {readPart,writeParts} from './draft.js'
import {timing,liveEntry} from '../src/view/entry-plan.ts'
import {presets} from './entrance-options.js'
import {liveWheel,livePrice,liveFace} from '../src/view/selection.ts'
import {priceNames,prices,links} from './looks.js'
import {badge} from './price.js'
import './style.css'
import './studio.css'
import {pages,nav} from './nav.js'
import {skins,screens,fields,defs,defaults,parse,variants,outcomes} from './options.js'
import {magicTags,tagIds} from '../src/magic-tags.ts'
import {tagArt} from '../src/view/common.ts'
import {units,unitKinds} from '../src/data.ts'
const $=id=>document.getElementById(id)
const frame=$('frame'),controls=$('controls'),quick=$('quick'),gallery=$('gallery2')
const history=[]
let plan=defaults(),page,tag='sacrifice',screen='shop',part='',outcome=0,scene=0,model='guard',base=false,outline=false
let regions=[],timer,last,stamp,queued
function notice(text){
 clearTimeout(timer);$('status').textContent=text
 timer=setTimeout(()=>$('status').textContent='',2500)
}
try{const value=readPart('design');if(value)plan=parse(value)}catch{notice('本机草稿不可用，请导入备份')}
const pack=()=>JSON.stringify(plan)
function save(){
 try{writeParts({design:plan});$('saved').textContent='已保存至本机'}catch{$('saved').textContent='请导出备份';notice('本机存储不可用，请复制方案')}
 $('back').disabled=!history.length
}
function record(id){
 const t=Date.now()
 if(!id||last!==id||t-stamp>800){
  history.push(pack())
  if(history.length>50)history.shift()
 }
 last=id;stamp=t
}
function btn(root,title,run,on=false){
 const b=document.createElement('button');b.textContent=title
 b.classList.toggle('active',on);b.onclick=run;root.append(b);return b
}
function options(el,items,index){
 el.replaceChildren(...items.map((name,i)=>new Option(name,i,false,i===index)))
}
function list(root,items,index,fn,label){
 const el=document.createElement('select');options(el,items,index);el.ariaLabel=label
 el.onchange=()=>fn(el.selectedIndex);root.append(el);return el
}
const sceneNames=['山涧飞瀑','幻光之森','月光海峡','海底遗迹','幽紫晶穴','赤岩荒漠','落日潮汐','灼石拱门','腐蚀废土']
const deviceSizes=[[844,390],[1440,810],[915,412]]
function resize(){
 const [w,h]=deviceSizes[$('device').selectedIndex],box=$('glass')
 box.style.aspectRatio=w+'/'+h
 const scale=Math.min(box.clientWidth/w,box.clientHeight/h)
 Object.assign(frame.style,{width:w+'px',height:h+'px',transform:'scale('+scale+')',left:(box.clientWidth-w*scale)/2+'px',top:(box.clientHeight-h*scale)/2+'px'})
}
new ResizeObserver(resize).observe($('glass'))
$('device').onchange=()=>{resize();paint()}
$('expand').onclick=()=>{$('expand').textContent=document.body.classList.toggle('large')?'还原':'放大';resize()}
const state=()=>({page,screen,tag,model,part,outcome,outline:!base&&outline&&page==='ui',scene:page==='end'?plan.end[outcome].scene:scene,base})
function paint(){
 cancelAnimationFrame(queued)
 queued=requestAnimationFrame(()=>{
  const preview=frame.contentWindow.preview
  if(!preview)return
  regions=preview.draw(base?defaults():plan,state())
  if(page==='ui'&&!base){
   if(!regions.includes(part))part=regions[0]
   if($('parts')?.options.length!==regions.length||$('parts')?.value!==String(regions.indexOf(part)))panel()
  }
 })
}
let replayTimer
const act=(name,value)=>{clearTimeout(replayTimer);frame.contentWindow.preview?.action(name,value)}
let entryMode='single'
function replay(spin=false){
 clearTimeout(replayTimer)
 replayTimer=setTimeout(()=>{if(page==='entry'&&!base)act(entryMode);else if(page==='wheel'&&!base)act(spin?'spin':'link')},140)
}
function edited(){clearTimeout(replayTimer);base=false;$('compare').textContent='看原版';save();paint()}
function refresh(){edited();render()}
const liveKeys=['native','duration','orbit','turns','reverse','zoom','density','speed','hold','loop','roll','stagger']
function group(type,obj){
 for(const field of fields[type]){
  if(type==='wheel'&&obj.native){
   if(typeof field==='string'?field!=='棋子激活':!liveKeys.includes(field[0]))continue
  }
  if(typeof field==='string'){const h=document.createElement('h3');h.textContent=field;controls.append(h);continue}
  const [k,label,v,min,max,step]=field
  const row=document.createElement('label'),caption=document.createElement('span')
  caption.textContent=type==='wheel'&&obj.native?({orbit:'绕圈半径 px',zoom:'数字峰值 %',density:'上阵数量'}[k]||label):label;row.append(caption)
  const choice=Array.isArray(v),range=typeof v==='number',check=typeof v==='boolean'
  const el=document.createElement(choice?'select':k==='note'?'textarea':'input')
  if(choice)options(el,v,obj[k])
  else if(check){el.type='checkbox';el.checked=obj[k]}
  else if(range){el.type='range';el.min=min;el.max=max;el.step=step||1;el.value=obj[k]}
  else if(v){el.type='color';el.value=obj[k]}
  else{row.className='wide';el.value=obj[k];el.maxLength=3000;el.placeholder=k==='note'?'轮廓、材质、颜色、希望保留的符号…':'输入标题'}
  el.dataset.key=type+'.'+k
  const out=document.createElement('output')
  if(range)out.value=obj[k]
  el.oninput=()=>{
   record(el)
   obj[k]=choice?el.selectedIndex:check?el.checked:range?+el.value:el.value
   if(range)out.value=obj[k]
   if(type==='region')(plan.layout[screen]??={})[part]=obj
   if(type==='ui'&&['paper','ink','trim','primary'].includes(k)||type==='region'&&k==='ink'){
    obj.custom=true;controls.querySelector('[data-key="'+type+'.custom"]').checked=true
   }
   if(type==='hand'&&['priceBase','priceTrim','priceInk'].includes(k)){
    obj.priceTint=true;controls.querySelector('[data-key="hand.priceTint"]').checked=true
   }
   if(type==='hand'&&k==='price')syncPalette()
   if(type==='ui'&&k==='skin')$('skins').selectedIndex=obj.skin
   edited()
   if(type==='tag'&&k!=='note')tagList()
   if(type==='hand')markChoice()
   if(type==='entry'){
    gallery.querySelectorAll('.entry-looks button').forEach(el=>el.classList.remove('active'))
    if(k==='interval')entryMode='streak'
    cues()
    if(!['edge','edgeColor','edgeWidth','edgePower','pulse','edgeGlow','zoneColor','loop'].includes(k))replay()
   }
   if(type==='wheel'){
    if(k==='native'){render();replay();return}
    markChoice()
    if(k!=='loop'&&(!obj.loop||k==='roll'||k==='stagger'))replay(k==='roll'||k==='stagger')
   }
  }
  row.append(el);if(range)row.append(out);controls.append(row)
 }
}
function panel(){
 controls.replaceChildren()
 if(page==='ui'){
  const h=document.createElement('h3');h.textContent='本窗口 · 元素位置';controls.append(h)
  if(regions.length){
   list(controls,regions,regions.indexOf(part),i=>{part=regions[i];outline=true;render()},'选择界面元素').id='parts'
   btn(controls,'归位',()=>{record();if(plan.layout[screen])delete plan.layout[screen][part];refresh()})
   group('region',plan.layout[screen]?.[part]??defs('region'))
  }
  group('ui',plan.ui)
 }else if(page==='tags'){
  group('tag',plan.tags[tag])
  btn(controls,'将造型、颜色和位置应用到全部标签',()=>{
   record()
   const {note,redraw,...look}=plan.tags[tag]
   for(const t of tagIds)Object.assign(plan.tags[t],look)
   refresh()
  })
 }else{
  group(page,page==='end'?plan.end[outcome]:plan[page])
  if(page==='entry'){
   const links=document.createElement('div')
   links.className='phase-links'
   controls.querySelectorAll('h3').forEach((heading,i)=>{
    btn(links,['高亮','松手','飞行','落地','波及','节奏'][i],()=>{
     const aside=document.querySelector('aside')
     if(aside.scrollHeight>aside.clientHeight)
      aside.scrollTop+=heading.getBoundingClientRect().top-links.getBoundingClientRect().bottom-10
     else window.scrollBy(0,heading.getBoundingClientRect().top-document.querySelector('.monitor').getBoundingClientRect().height-48)
    })
   })
   controls.prepend(links)
  }
 }
}
function tagList(){
 gallery.replaceChildren()
 const h=document.createElement('h3');h.textContent='全部 '+tagIds.length+' 枚 · 待重画 '+tagIds.filter(t=>plan.tags[t].redraw).length;gallery.append(h)
 const grid=document.createElement('div');grid.className='picklist';gallery.append(grid)
 for(const id of tagIds){
  const b=btn(grid,magicTags[id].name,()=>{tag=id;render()},tag===id)
  b.classList.toggle('redraw',plan.tags[id].redraw)
  b.insertAdjacentHTML('afterbegin',tagArt(id))
  b.firstElementChild.style.filter='hue-rotate('+plan.tags[id].hue+'deg)'
 }
}
function syncPalette(){
 const h=plan.hand
 if(h.priceTint||h.price<5)return
 ;[h.priceBase,h.priceTrim,h.priceInk]=prices[h.price-5]
 for(const key of ['priceBase','priceTrim','priceInk']){
  const el=controls.querySelector('[data-key="hand.'+key+'"]')
  if(el)el.value=h[key]
 }
}
function markChoice(){
 gallery.querySelectorAll('[data-preset]').forEach(el=>{
  const i=+el.dataset.preset
  const picked=page==='hand'?plan.hand.price===i:!plan.wheel.native&&Object.entries(links[i]).every(([key,v])=>key==='name'||plan.wheel[key]===v)
  el.classList.toggle('active',picked)
  el.setAttribute('aria-pressed',String(picked))
 })
}
function restoreLive(){
 record()
 const d={...defs('wheel'),...liveWheel}
 for(const key of liveKeys)if(key!=='density')plan.wheel[key]=d[key]
 refresh();replay()
}
function choices(){
 if(page==='wheel'){
  const restore=btn(gallery,'正式版 · '+liveWheel.duration+' ms / '+liveWheel.orbit+' px / 1 圈',restoreLive,plan.wheel.native)
  restore.classList.add('live-reset')
  restore.ariaLabel='恢复正式版联动参数并播放'
 }
 const grid=document.createElement('div');grid.className='swatches';gallery.append(grid)
 const hand=page==='hand'
 const items=hand?prices:links
 items.forEach((item,i)=>{
  const id=hand?i+5:i
  const button=btn(grid,hand?priceNames[id]:item.name,()=>{
   record()
   if(hand){
    plan.hand.price=id;plan.hand.priceTint=false;syncPalette()
    controls.querySelector('[data-key="hand.price"]').selectedIndex=id
    controls.querySelector('[data-key="hand.priceTint"]').checked=false
   }else{
    const {name,...patch}=item
    Object.assign(plan.wheel,patch,{native:false})
    render();replay();return
   }
   edited();markChoice()
  })
  button.dataset.preset=id
  if(hand){
   const strip=document.createElement('span')
   strip.className='price-strip'
   strip.innerHTML='<span>弓箭手<small><span>3</span><span>21</span></small></span>'
   strip.prepend(badge({...defs('hand'),price:id},'3',true))
   button.prepend(strip)
  }
  else{
   const strip=document.createElement('span')
   strip.className='streak'
   strip.style.cssText='--a:'+item.light+';--b:'+item.target
   button.prepend(strip)
  }
 })
 markChoice()
}
window.timeline=(t,end,paused)=>{
 const seek=$('seek')
 if(!seek)return
 const strip=$('cues')
 if(strip)strip.style.setProperty('--cursor',end?(t/end*100)+'%':'-1px')
 seek.disabled=!end;seek.value=end?Math.round(1000*t/end):0
 $('elapsed').textContent=(t/1000).toFixed(2)+' / '+(end/1000).toFixed(2)+' s'
 $('pauseFX').textContent=paused?'播放':'暂停'
}
function timeline(){
 const bar=document.createElement('div');bar.className='playbar'
 const pause=btn(bar,'播放',()=>act($('seek').disabled?(page==='entry'?entryMode:'link'):'pause'));pause.id='pauseFX'
 const seek=document.createElement('input')
 seek.id='seek';seek.type='range';seek.min=0;seek.max=1000;seek.value=0;seek.disabled=true
 seek.ariaLabel=page==='entry'?'入场时间轴':'联动时间轴';seek.oninput=()=>act('seek',+seek.value/1000)
 const out=document.createElement('output');out.id='elapsed';out.textContent='0.00 / 0.00 s'
 bar.append(seek,out);quick.append(bar)
}
const shortScreen=matchMedia('(max-height:600px) and (orientation:landscape)')
function placeChoices(){
 if(shortScreen.matches&&['hand','wheel','entry'].includes(page))controls.before(gallery)
 else $('guide').before(gallery)
}
shortScreen.onchange=placeChoices
function cues(){
 const p=base?liveEntry:plan.entry,{hit,end}=timing(p)
 const strip=$('cues')
 if(!strip)return
 strip.replaceChildren()
 const total=end+(entryMode==='streak'?3*p.interval:0)
 for(const [title,start,len,color] of [
  ['松手',0,p.release?p.burst:0,p.releaseColor],
  ['飞行',p.lead,p.flight,p.trailColor],
  ['落地',hit,Math.max(p.impact?Math.max(p.ring,p.flash):0,p.rebound),p.hitColor],
  ['波及',hit,p.shake?p.decay+(p.shake===2?0:p.range*p.wave):0,p.edgeColor]
 ]){
  const line=btn(strip,title,()=>{
   act(entryMode)
   act('seek',(start+len*(title==='飞行'?p.apex/100:.16))/total)
  })
  line.disabled=!len
  line.title='定位到'+title
  const track=document.createElement('span')
  for(let i=0;i<(entryMode==='streak'?4:1);i++){
   const bar=document.createElement('i')
   Object.assign(bar.style,{background:color,left:(start+i*p.interval)*100/total+'%',width:len*100/total+'%',top:i*3+'px'})
   track.append(bar)
  }
  const stamp=document.createElement('small')
  stamp.textContent=len?start+' – '+(start+len)+' ms':'关闭'
  line.append(track,stamp)
 }
}
function entryPanel(){
 const run=mode=>{entryMode=mode;cues();act(mode)}
 btn(quick,'单次入场',()=>run('single')).className='gold'
 btn(quick,'连续购买 ×4',()=>run('streak'))
 btn(quick,'重置试买',()=>act('reset'))
 btn(quick,'收起 / 展开',()=>act('fold'))
 timeline()
 const row=document.createElement('div')
 row.className='entry-looks'
 gallery.append(row)
 for(const [name,patch] of presets)btn(row,name,()=>{
  record();plan.entry={...liveEntry,...patch};refresh();replay()
 },Object.entries({...liveEntry,...patch}).every(([key,value])=>plan.entry[key]===value))
 const strip=document.createElement('div')
 strip.id='cues';gallery.append(strip)
 cues()
}
function render(){
 page=Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'wheel'
 placeChoices();nav(page);quick.replaceChildren();gallery.replaceChildren()
 $('title').textContent=pages[page]
 $('name2').textContent=page==='tags'?magicTags[tag].name:page==='end'?'远征'+outcomes[outcome]:page==='ui'?screens[screen]:pages[page]+'样式'
 options($('scene'),sceneNames.map((n,i)=>i+1+' · '+n),state().scene)

 if(page==='wheel'){
  btn(quick,'还原正式版',restoreLive,plan.wheel.native)
  btn(quick,'转动并激活',()=>act('spin')).className='gold'
  btn(quick,'只看联动',()=>act('link'));btn(quick,'停止',()=>act('stop'))
  choices()
  for(const n of [4,9,16])btn(quick,n+' 枚',()=>{record();plan.wheel.density=n;refresh()},plan.wheel.density===n)
  timeline()
 }
 if(page==='entry')entryPanel()
 if(page==='hand'){
  choices()
  for(const n of [1,4,7,9,12])btn(quick,n+' 张',()=>{record();plan.hand.count=n;refresh()},plan.hand.count===n)
  btn(quick,'底角攻血',()=>{record();Object.assign(plan.hand,{composition:1,anchor:1,priceX:-4,priceY:-4});refresh()},plan.hand.composition===1)
  btn(quick,'原版牌头',()=>{record();Object.assign(plan.hand,{composition:0,anchor:4,priceX:9,priceY:-44});refresh()},plan.hand.composition===0)
  btn(quick,'价签归位',()=>{record();Object.assign(plan.hand,{anchor:0,priceX:0,priceY:0,priceAngle:0,priceSize:100,priceCoin:100,priceFont:100});refresh()})
  btn(quick,'套用试玩牌面',()=>{
   record()
   Object.assign(plan.hand,liveFace,livePrice)
   refresh();notice('已套用试玩手牌和价签')
  })
  btn(quick,'收起 / 展开',()=>act('fold'))
  btn(quick,'冻结切换',()=>{record();plan.hand.frozen=plan.hand.frozen?0:plan.hand.count;refresh()},!!plan.hand.frozen)
 }
 if(page==='tags'){
  list(quick,unitKinds.map(k=>units[k].name),unitKinds.indexOf(model),i=>{model=unitKinds[i];paint()},'佩戴棋子')
  btn(quick,'上一枚',()=>{tag=tagIds[(tagIds.indexOf(tag)+tagIds.length-1)%tagIds.length];render()})
  btn(quick,'下一枚',()=>{tag=tagIds[(tagIds.indexOf(tag)+1)%tagIds.length];render()})
  btn(quick,'重置此枚',()=>{record();plan.tags[tag]=defs('tag');refresh()})
  tagList()
 }
 if(page==='ui'){
  list(quick,skins,plan.ui.skin,i=>{record();plan.ui.skin=i;plan.ui.custom=false;refresh()},'切换全局画风').id='skins'
  list(quick,Object.values(screens),Object.keys(screens).indexOf(screen),i=>{screen=Object.keys(screens)[i];part='';regions=[];render()},'选择窗口').id='screens'
  btn(quick,outline?'结束排版':'拖动排版',()=>{outline=!outline;render()},outline)
  btn(quick,'还原此窗口布局',()=>{record();delete plan.layout[screen];refresh()})
  btn(quick,'应用到其他窗口的同名元素',()=>{
   const obj=plan.layout[screen]?.[part];if(!obj)return notice('先调整一个元素')
   record();for(const s of Object.keys(screens))(plan.layout[s]??={})[part]={...obj}
   edited();notice('已同步同名元素')
  })
 }
 if(page==='end'){
  outcomes.forEach((n,i)=>btn(quick,'远征'+n,()=>{outcome=i;render()},outcome===i))
  btn(quick,'复制版式到另一结果',()=>{record();const other=plan.end[1-outcome];plan.end[1-outcome]={...plan.end[outcome],title:other.title,scene:other.scene};edited();notice('已复制，保留对方标题与场景')})
 }
 $('guide').textContent={
 wheel:plan.wheel.native?'正式版 · 使用游戏真实结算与动画。点击棋子单独播放，选彩色预设切换到实验效果。':'点棋子指定起点，选联动预设预览节奏。拖动时间轴可逐帧看传播。含起点格数设为 1 可单看激活。',
 entry:'拖牌到轮盘，或点牌再点轮盘。点色条定格第一张的各个阶段，拖时间轴反复查看。刷新补牌，试买不会写入存档。',
 hand:'点样图切换价格造型和原配色。点卡牌置顶，再点还原。可模拟两位数价格或冻结检查遮挡。',
 tags:magicTags[tag].text+' 点击预览中的造型可换款。一次性标签仅作尺寸对照，实际不会留在棋子上。',
 ui:'先从下拉框选择窗口。开启拖动排版后拖动虚线框，或从元素列表精调、隐藏和恢复。全局画风在元素参数下方。预览按钮仅作展示。',
 end:'成功和失败分别保存。切换场次更换合影背景，选原版看已有结算界面，其余布局可自定主角与名册。'
 }[page]
 panel();paint();$('back').disabled=!history.length
}
window.moveRegion=(id,x,y,phase)=>{
 if(phase==='start'){record();part=id;panel();return}
 const obj=(plan.layout[screen]??={})[id]??=defs('region')
 Object.assign(obj,{x,y});panel()
 if(phase==='end')save()
}
window.variant=i=>{record();plan.tags[tag].variant=i;refresh()}
$('scene').onchange=e=>{if(page==='end'){record();plan.end[outcome].scene=e.target.selectedIndex;edited()}else{scene=e.target.selectedIndex;paint()}}
$('compare').onclick=()=>{base=!base;$('compare').textContent=base?'回到方案':'看原版';if(page==='entry')cues();paint()}
$('clear').onclick=()=>{if(confirm('重置本页全部参数？可以撤销。')){record();plan[page]=defaults()[page];if(page==='ui')plan.layout=defaults().layout;refresh()}}
$('back').onclick=()=>{if(history.length){plan=JSON.parse(history.pop());last=null;refresh()}}
function transfer(){$('code').value=pack();$('error').textContent='';$('transfer').showModal();$('code').select()}
async function copy(){
 try{await navigator.clipboard.writeText(pack());notice('已复制六页方案');$('transfer').close()}
 catch{if(!$('transfer').open)transfer();$('code').select();$('error').textContent='请长按全选并复制'}
}
$('copy').onclick=$('copy2').onclick=copy
$('data').onclick=transfer;$('dismiss').onclick=()=>$('transfer').close()
$('download').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([pack()],{type:'application/json'}));a.download='ROLLBOUND-RB2.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
$('paste').onclick=()=>{try{const next=parse($('code').value);record();plan=next;$('transfer').close();refresh();notice('六页方案已导入')}catch{$('error').textContent='无法导入，请检查 RB2 六页方案是否完整。'}}
window.onhashchange=()=>{document.querySelector('aside').scrollTop=0;base=false;$('compare').textContent='看原版';render();window.scrollTo(0,0)}
frame.onload=paint
resize();render()
