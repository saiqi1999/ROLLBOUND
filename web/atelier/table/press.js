import {handMotion} from '../../src/tabletop/hand-frame.ts'
import {battlePass} from '../mix/battle-pass.js'
import {battleView} from '../../src/tabletop/staging.js'
import {workshopFrame,failed} from '../mix/portable.js'
import {graphics,lightingPass,optional} from '../mix/portable.js'
import {loadArt} from '../../src/tabletop/game.js'
import {loadScheme,importScheme,align} from '../scheme.js'
import {writeParts} from '../draft.js'
import {normalPass} from '../mix/relight.js'
import '../style.css'
import preset from '../../src/tabletop/plan.json'
import './press.css'
import {nav} from '../nav.js'
import {casts,groups,initial,parse,timeline,moon,cue} from './arrival.js'
import {walnut,pages,price,heroes} from './surfaces.js'
import {effectDuration,rollTiming} from './lab.js'
import {clamp} from './plan.js?visitor'
import {marks} from './prefab.js'
import {focusHand,updateFan,wheelDelay} from './fan.js'
import {rotate} from './board.js'
import {initialShop,scene} from './sequence.js'
import {audience} from './audience.js'
import {createKeeper,parseModel} from './keeper.js'

import {sections,decodeKit,sets,sources,paletteStrip} from './kits.js'
import {studioTools,toolDuration} from './implements.js'
import {collection} from './collectibles.js'
import {grading,swatches} from './grading.js'

const $=id=>document.getElementById(id), canvas=$('stage')
nav('table')
const undo=[],scheme=loadScheme()
const published=parse(JSON.stringify(preset))
// Give the longer nozzle a clear lane between the bell and the deck.
const nozzleSlot={markX2:.75,markZ2:.58}
let p=scheme.desk.table,kit=scheme.desk.kit,models
const encode=p=>JSON.stringify({version:'RB3D-1',table:p,kit:s.kit})
const restore=json=>[parse(json),decodeKit(JSON.parse(json).kit)]
function pack(){
 scheme.desk={version:'RB3D-1',table:p,kit:s.kit}
 align(scheme,'desk')
 return JSON.stringify(scheme)
}
let view,clock=0,stamp=0,infoUntil=0,dirty=true
const s={...initialShop(),kit,compare:'ink',orbit:[0,0,1],fold:0,raised:[],spinAt:-1,hover:null,pressed:null,cursor:0,t:0,play:true,entry:true,spin:0,bump:0}
let inspectTimer,inspectId,holding=false
function closeCard(){
 clearTimeout(inspectTimer);inspectId=null;s.inspect=null;focusHand(s,null);dirty=true
}
function prepareCard(id,x,touch,y){
 if(s.inspect==='sample'&&!touch)return
 if(inspectId===id){
  if(touch&&id&&s.handFocus===id)focusHand(s,id,pointer(x,y))
  return
 }
 if(id?.startsWith('h')&&!s.fx&&!s.t&&s.chosen<0){
  const delay=touch?p.pressMs:p.hoverMs
  clearTimeout(inspectTimer);s.inspect=null;inspectId=id;dirty=true
  if(!delay)focusHand(s,id,touch?pointer(x,y):undefined)
  else{
   focusHand(s,null)
   inspectTimer=setTimeout(()=>{if(inspectId===id)focusHand(s,id,touch?pointer(x,y):undefined)},delay)
  }
  return
 }
 closeCard()
 if(!/^[hs]\d+$/.test(id)||s.fx||s.t||s.chosen>=0)return
 if(id[0]==='s'&&!s.slots[+id.slice(1)])return
 inspectId=id
 inspectTimer=setTimeout(()=>{
  if(inspectId!==id||s.t||s.fx||s.drag||s.watch)return
  s.inspect=id;s.inspectX=x-canvas.getBoundingClientRect().left;holding=touch;dirty=true
 },touch?wheelDelay.touch:wheelDelay.mouse)
}
function clearEffect(){
 if(s.fx?.type==='roll'){
  if(s.fx.commit&&!s.fx.rotated)s.slots=rotate(s.fx.slots)
  if(!s.fx.commit)s.slots=s.fx.slots
 }
 if(s.fx?.type==='refresh'){
  s.handCards=s.fx.next;s.cycles++
 }
 if(s.fx?.type==='ice')s.locked=!s.fx.locked
 s.fx=null;s.spinAt=-1
}
function durationFor(f){
 const basic=f.type==='refresh'&&s.kit.deck<2
 return (!basic&&toolDuration(s.kit,f.type))||effectDuration(p,f.type,f.slots.filter(Boolean).length)
}
function startEffect(type,commit=false){
 const closeUp=s.closeUp
 if(!commit)seek(timeline(p).ready)
 else if(s.entry){s.cursor=timeline(p).ready;s.entry=s.play=false}
 s.closeUp=type==='roll'?closeUp:null
 closeCard();infoUntil=0
 s.fx={type,elapsed:0,paused:false,slots:[...s.slots],commit,locked:s.locked}
 if(type==='refresh'){
  s.fx.hand=s.handCards
  s.fx.next=Array.from({length:4},(_,i)=>heroes[(9+4*s.cycles+i)%heroes.length])
 }
 s.spinAt=type==='roll'?1:-1
 s.chosen=-1;s.slides.clear();s.hover=null;dirty=true
}
function playEffect(dt){
 const f=s.fx
 if(!f)return
 const n=f.slots.filter(Boolean).length,duration=durationFor(f)
 if(!f.paused)f.elapsed+=dt*p.speed
 else if(f.fraction!=null)f.elapsed=duration*f.fraction
 if(f.type==='refresh'&&s.kit.deck>=2)s.handCards=f.elapsed>=duration*.32?f.next:f.hand
 if(f.type==='ice')s.locked=f.elapsed>=duration*.82?!f.locked:f.locked
 if(f.type==='roll'){
  f.rotated=f.elapsed>=rollTiming(p,n).landed
  s.slots=f.rotated?rotate(f.slots):f.slots
  s.fold=Math.min(1,f.elapsed*1000/p.foldMs)
 }
 if(f.elapsed>=duration&&!f.paused){
  if(f.type==='roll')f.commit=true
  clearEffect()
  if(f.type==='fight'){seek(timeline(p).ready,true);return}
  message(f.type==='ice'?(s.locked?'已冻结手牌':'已解除冻结'):f.type==='refresh'?'已刷新手牌':f.type==='roll'?'吐牌落位，联动完成':'效果预览结束')
 }
 $('fxclock').value=clamp(f.elapsed/duration)
 dirty=true
}
$('sample').onclick=()=>{
 const open=s.inspect==='sample';seek(timeline(p).ready)
 if(!open)s.inspect='sample'
}
for(const id of ['link','burn','roll'])$(id).onclick=()=>startEffect(id)
$('fxpause').onclick=()=>{if(s.fx){s.fx.paused=!s.fx.paused;s.fx.fraction=+$('fxclock').value;dirty=true}}
$('fxclock').oninput=e=>{
 const pos=+e.target.value
 if(!s.fx)startEffect(lastEffect)
 s.fx.paused=true;s.fx.fraction=pos;s.fx.elapsed=pos*durationFor(s.fx)
 playEffect(0)
}
let lastEffect='roll'
function updateEffects(){
 if(s.fx)lastEffect=s.fx.type
 $('sample').classList.toggle('active',s.inspect==='sample')
 for(const id of ['link','burn','roll'])$(id).classList.toggle('active',s.fx?.type===id)
 $('pet-lens').classList.toggle('active',s.closeUp==='pet')
 $('tool-lens').classList.toggle('active',s.closeUp==='tools')
 $('frost-test').textContent=s.locked?'解冻':'冻结'
 $('bell-test').textContent=['开战','按印开战','敲铃开战','双剑开战'][s.kit.fight]
 $('fxpause').disabled=!s.fx
 $('fxpause').textContent=s.fx?.paused?'继续':'暂停'
}

let lastPaint=0
const renderFrame=workshopFrame(frame)
function frame(now){
 const step=stamp?Math.min(.15,(now-stamp)*.001):0
 clock+=step;stamp=now
 const animating=updateFan(s,p,step)||s.play||s.spinAt>=0||s.slides.size>0
 if(s.play){
  const a=timeline(p)
  s.cursor+=step*p.speed
  if(s.entry&&s.cursor>=a.ready){s.cursor=a.ready;s.play=s.entry=false}
  if(s.cursor>=a.total){
   if($('loop').checked)s.cursor=0
   else{s.cursor=a.total;s.play=false}
  }
  s.t=Math.max(0,s.cursor-a.ready)
 }
 playEffect(step)
 const box=canvas.getBoundingClientRect(),scale=Math.min(window.devicePixelRatio||1,p.limit/Math.max(box.width,box.height))/p.pixel
 const w=Math.max(1,Math.round(box.width*scale)),h=Math.max(1,Math.round(box.height*scale))
 if(dirty||animating||(!s.t&&now-lastPaint>41)||canvas.width!==w||canvas.height!==h){
  lastPaint=now
  const cfg=scheme.mix.staging,delay=timeline(p).delay
  const pose=battleView({...scheme.mix.figures,...p},cfg,
   s.slots.filter(Boolean).length+casts[p.cast].length,s.t,delay)
  view.render(pose,s,clock,w,h)
  update();dirty=false
 }
 requestAnimationFrame(renderFrame)
}
function update(){
 updateEffects()
 const a=timeline(p),t=s.cursor
 $('time').value=t
 $('readout').textContent=t.toFixed(2)+' / '+a.total.toFixed(2)+' s'
 $('play').textContent=s.play?'Ⅱ 暂停':t===a.ready?'▶ 开战':t<a.total?'▶ 继续':'▶ 重播'
 $('walk').textContent=s.watch?'退出旁观':'旁观走位'
 $('walk').classList.toggle('active',s.watch)
 const id=t<a.seat?'shop':t<=a.ready?'seat':t<a.name?'portrait':t<a.returnAt?'identity':t<a.rise?'':t<a.charge?'stand':'battle'
 for(const btn of $('shots').children)btn.classList.toggle('active',id===btn.id)
 $('cue').textContent=s.fx?({roll:'宝箱摇盘',link:'联动',burn:'溶解',refresh:'抽牌',ice:'冰霜',fight:'开战'})[s.fx.type]:s.chosen>=0?'放牌':cue(p,t)
 if(clock>infoUntil)$('status').textContent=s.fx?'拖动效果进度可逐帧预览。':s.inspect==='sample'?'调节右侧样牌及描述参数，点「样牌」收起。':s.hover?.[0]==='b'?(marks[+s.hover[1]]||'金币'):s.watch?'旁观机位仅供调动作，点「商店」回到玩家视角。':s.t?'拖动时间轴查看各段，点「商店」返回整备。':
  s.drag?'在轮盘上松手，放入最近空位。':s.chosen>=0?'选中后点轮盘放牌，点空白处取消。':
  t<a.seat?'留意桌沿的影子与双手。':'点「开战」看对手，点「全段」从入座开始。'
}
function seek(t,play=false,entry=false,watch=false){
 const a=timeline(p)
 s.closeUp=null;s.cursor=Math.max(0,Math.min(a.total,t));s.play=play;s.entry=entry
 s.watch=watch&&s.cursor<=a.ready
 s.t=Math.max(0,s.cursor-a.ready)
 closeCard();clearEffect()
 s.fold=0;s.raised=[];s.spinAt=-1;s.spin=s.bump=0
 s.chosen=-1;s.hover=null;s.drag=null;s.target=-1;s.slides.clear();dirty=true;infoUntil=0
}
$('shop').onclick=()=>seek(0,true,true)
$('walk').onclick=()=>s.watch?$('seat').click():seek(0,true,true,true)
$('seat').onclick=()=>seek(timeline(p).ready)
$('home').onclick=()=>seek(0,true)
$('portrait').onclick=()=>seek(timeline(p).portrait)
$('identity').onclick=()=>seek(timeline(p).shown+p.read*.33)
$('battle').onclick=()=>seek(timeline(p).hit+.39)
$('stand').onclick=()=>seek(timeline(p).rise+p.rise*.68+p.stagger*1.5)
$('time').oninput=e=>seek(+e.target.value,false,s.watch&&+e.target.value<timeline(p).ready,s.watch)
$('play').onclick=()=>seek(s.cursor>=timeline(p).total?0:s.cursor,!s.play,s.entry,s.watch&&s.entry)
function cues(){
 const a=timeline(p)
 $('time').max=a.total
 const stops=[[p.walk,'落座'],[a.ready,'抬镜'],[a.name,'浮字'],[a.rise,'起身'],[a.hit,'交战']]
 $('cues').innerHTML=stops.map(([v,k])=>'<span style="left:'+Math.max(5,100*v/a.total)+'%">'+k+'</span>').join('')
 dirty=true
}
cues()
async function start(){
 const image=new Image()
 image.src=import.meta.env.BASE_URL+'keeper-study.png'
 const mode=graphics(canvas)
 const [art,pass]=await Promise.all([loadArt(),lightingPass(mode,()=>normalPass(()=>scheme.mix.lighting)),optional(image.decode())])
 const atlas=pages(),rig=image.naturalWidth?createKeeper(atlas,image):null
 Object.assign(atlas,mode,{normalPass:pass,battlePass})
 atlas.grade=grading(s)
 models=collection(atlas,rig,s,status=>{sources(s,status);dirty=true})
 s.studio={...studioTools(atlas,s),pet:models.pet}
 models.update()
 const state=$('modelstate')
 if(!rig)state.textContent='原图加载失败，使用原始黑袍'
 $('modelinput').onchange=async e=>{
  const file=e.target.files[0]
  if(!file||!rig)return
  e.target.value=''
  state.textContent='加载并绑定骨骼…'
  try{
   const mesh=await parseModel(await file.arrayBuffer())
   record();s.kit.rival=0;models.setCustom(mesh);save();sync();state.textContent='本次预览 · '+file.name;$('identity').click()
  }catch(error){state.textContent='导入失败 · '+error.message}
 }
 $('builtin').onclick=()=>{record();s.kit.rival=0;models.setCustom();save();sync();$('identity').click()}
 view=audience(scene(canvas,atlas,art,walnut()),$('visitor-name'),heroes,price,atlas,art,$('viewport'),models.rig)
 const shot=location.hash.slice(1)
 if(!shot||shot==='props')$('seat').click()
 else if(shot==='play')$('home').click()
 else if(['sample','link','roll','burn','walk','seat','portrait','identity','stand','battle'].includes(shot))$(shot).click()
 $('loading').hidden=true
 requestAnimationFrame(renderFrame)
}
function message(text,duration=1.4){
 $('status').textContent=text;infoUntil=clock+duration
}
function record(){
 const data=encode(p)
 if(data!==undo.at(-1))undo.push(data)
 if(undo.length>40)undo.shift()
 $('undo').disabled=false
}
// Keep the same beat in frame while a duration slider moves.
let prior={...p}
function retime(){
 const marks=q=>{
  const {seat,ready,portrait,name,shown,returnAt,rise,deploy,charge,hit,total}=timeline(q)
  return [0,q.walk,seat,ready,portrait,name,shown,returnAt,rise,deploy,charge,hit,total]
 }
 const old=marks(prior),next=marks(p)
 let i=old.findLastIndex(t=>t<=s.cursor)
 const u=i===old.length-1?0:(s.cursor-old[i])/(old[i+1]-old[i])
 s.cursor=next[i]+u*((next[i+1]??next[i])-next[i])
 s.t=Math.max(0,s.cursor-next[3]);prior={...p}
}
function showKit(){
 models?.update()
 paletteStrip(s.kit)
 for(const btn of $('sets').children){
  const preset=sets[+btn.dataset.suite][1]
  btn.classList.toggle('active',!s.kit.swatches&&Object.keys(preset).every(k=>s.kit[k]===preset[k]))
 }
}
function save(){
 showKit()
 try{pack();writeParts({desk:scheme.desk,mix:scheme.mix});$('saved').textContent='已保存至本机'}catch{$('saved').textContent='请复制备份'}
 s.orbit=[p.orbitYaw,p.orbitPitch,p.orbitZoom]
 retime()
 cues()
}
const inputs=[]
function sync(){
 s.orbit=[p.orbitYaw,p.orbitPitch,p.orbitZoom]
 for(const fn of inputs)fn()
 $('undo').disabled=!undo.length
 cues()
}
for(const [title,fields] of Object.entries({...sections,...groups})){
 const isKit=Object.hasOwn(sections,title)
 const section=document.createElement('details')
 section.innerHTML='<summary>'+title+'</summary>'
 if(isKit)section.className='kit'
 section.open=isKit&&title!=='道具细节与节奏'
 $('controls').append(section)
 if(title==='对手模型与姿势'){
  const panel=document.createElement('div')
  panel.className='model'
  panel.innerHTML='<img src="./keeper-study.png" alt="黑袍建模原图"><div><a href="./keeper-study.png" download>下载原图</a><a target="_blank" rel="noopener" href="https://studio.tripo3d.ai/">前往 Tripo ↗</a><label>导入 GLB<input id="modelinput" type="file" accept=".glb"></label><button id="builtin">还原</button></div><small id="modelstate">内置原画模型 · 九骨骼</small><small>导入正面 A 姿势的全身模型，使用内嵌贴图、未压缩 GLB。按肩肘位置自动绑定，局部可能需修正。外部模型仅在本页预览。</small>'
  section.append(panel)
 }
 for(const [key,label,v,a,b,step,unit] of fields){
  if(key==="sparks")continue
  const row=document.createElement('label')
  row.className='param'
  const el=document.createElement(Array.isArray(a)?'select':'input'),out=document.createElement('output')
  if(el.tagName==='SELECT')a.forEach((name,i)=>el.add(new Option(name,i)))
  else if(a==='text'){el.type='text';el.maxLength=24;el.autocomplete='off'}
  else if(typeof v==='string')el.type='color'
  else Object.assign(el,{type:'range',min:a,max:b,step})
  el.dataset.key=key;el.setAttribute('aria-label',label)
  const show=()=>{
   const values=isKit?s.kit:p
   el.value=values[key]
   out.textContent=el.type==='range'?values[key]+(unit||''):''
  }
  let changing=false
  el.oninput=()=>{
   if(!changing)record()
   changing=true
   const values=isKit?s.kit:p
   if(key==='palette')delete s.kit.swatches
   values[key]=typeof v==='string'?el.value:+el.value;show();save()
   if(isKit){
    if(key==='rival')$('identity').click()
    else if(key==='divider')$('compare').querySelector('[data-mode=split]').click()
    else if((title==='模型与桌游道具'||key==='petLight')&&s.t)$('seat').click()
    else if((key==='rivalLight'||key==='veil')&&!s.t)$('identity').click()
   }
   if(title==='卡牌预制件'&&!s.inspect)$('sample').click()
   if(title==='对手模型与姿势'&&!s.t)$('identity').click()
   if(title==='战斗与体型'&&!s.t)$('stand').click()
  }
  el.onchange=()=>{changing=false}
  if(a==='text')el.onfocus=()=>{if(!s.t)$('identity').click()}
  inputs.push(show)
  row.append(label,el,out);section.append(row)
  if(key==='pet'||key==='rival'){
   const credit=document.createElement('div')
   credit.className='source';credit.id=key+'-source';section.append(credit)
  }
 }
}
for(let i=0;i<6;i++){
 const color=document.createElement('input')
 color.type='color';color.title='调整第 '+(i+1)+' 档 · 从暗到亮'
 color.setAttribute('aria-label',color.title)
 let editing=false
 color.oninput=()=>{
  if(!editing)record()
  editing=true
  const next=[...swatches(s.kit)]
  next[i]=color.value;s.kit.swatches=next
  if(s.compare==='raw')$('compare').querySelector('[data-mode=ink]').click()
  save()
 }
 color.onchange=()=>{editing=false}
 $('inks').append(color)
}
$('reset-inks').onclick=()=>{record();delete s.kit.swatches;save()}
for(const [i,[title,values]] of sets.entries()){
 const el=document.createElement('button')
 el.textContent=title;el.dataset.suite=i
 el.onclick=()=>{
  record();clearEffect()
  const from=s.kit.ice===0?published:nozzleSlot,to=values.ice===0?published:nozzleSlot
  if(p.markX2===from.markX2&&p.markZ2===from.markZ2){p.markX2=to.markX2;p.markZ2=to.markZ2}
  s.kit={...values}
  if(models?.custom)models.setCustom()
  save();sync()
 }
 $('sets').append(el)
}
for(const el of $('compare').children)el.onclick=()=>{
 s.compare=el.dataset.mode
 for(const b of $('compare').children)b.classList.toggle('active',b===el)
 dirty=true
}
for(const [id,key] of [['pet-lens','pet'],['tool-lens','tools']])$(id).onclick=()=>{
 const next=s.closeUp===key?null:key
 seek(timeline(p).ready);s.closeUp=next
}
$('deal-test').onclick=()=>{if(s.locked)message('请先解冻');else startEffect('refresh')}
$('frost-test').onclick=()=>startEffect('ice')
$('bell-test').onclick=()=>startEffect('fight')
showKit();sync()
// Start a short landscape screen at the preview, keeping navigation a scroll away.
if(matchMedia('(orientation:landscape) and (max-height:600px)').matches)
 document.querySelector('main').scrollIntoView({block:'start'})
function apply(obj,items){
 record()
 if(items){
  clearEffect()
  if(models?.custom)models.setCustom()
  s.kit=items
 }
 p={...p,...obj};save();sync()
}
$('reset').onclick=()=>apply(published,{...sets.at(-1)[1]})
$('undo').onclick=()=>{if(undo.length){clearEffect();[p,s.kit]=restore(undo.pop());save();sync()}}
const looks=[
 {wood:2,stain:'#c39169',paper:'#eeb670',key:'#dba670',ambient:.32,sky:'#ffff00',fire:.9,flame:'#ff9d43',gold:'#d99b45',power:.52,vignette:.92},
 moon,
 {wood:1,stain:'#da8748',paper:'#ffc16a',key:'#ffc277',ambient:.21,sky:'#b192b7',fire:2,flame:'#ff9a44',gold:'#ffca67',power:1.35,vignette:.85,saturation:.47,glow:.74}
]
for(const btn of $('looks').children)btn.onclick=()=>{
 const keys=new Set(looks.flatMap(obj=>Object.keys(obj)))
 apply(Object.fromEntries([...keys].map(k=>[k,looks[+btn.dataset.look][k]??initial[k]])))
}
function transfer(){
 $('json').value=pack();$('error').textContent=''
 if(!$('transfer').open)$('transfer').showModal()
}
async function copy(){
 try{await navigator.clipboard.writeText(pack());message('已复制工坊方案');$('error').textContent='已复制工坊方案'}
 catch{transfer();$('json').select();$('error').textContent='请复制已选中的文本'}
}
$('file').onclick=transfer
$('close').onclick=()=>$('transfer').close()
$('copy').onclick=$('copy2').onclick=copy
$('import').onclick=()=>{
 try{
  const patch=importScheme($('json').value)
  if(!patch.desk&&!patch.mix)throw Error('请在联合预览导入平面或布景方案')
  const next={...scheme,...patch}
  align(next,patch.mix?'mix':'desk')
  writeParts(next)
  Object.assign(scheme,next)
  apply(next.desk.table,next.desk.kit);$('transfer').close();message('已载入工坊方案')
 }
 catch(e){$('error').textContent=e.message}
}
$('download').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([pack()],{type:'application/json'}))
 a.download='ROLLBOUND-table.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
$('expand').onclick=()=>{$('player').classList.add('big');dirty=true}
$('leave').onclick=()=>{$('player').classList.remove('big');dirty=true}
window.addEventListener('keydown',e=>{
 if($('transfer').open)return
 if(e.key==='Escape'){
  if(s.inspect){closeCard();return}
  if(s.chosen>=0){s.chosen=s.target=-1;s.drag=null;drag=null;infoUntil=0;dirty=true}
  else $('leave').click()
 }
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();$('play').click()}
})
function rememberView(){
 const [orbitYaw,orbitPitch,orbitZoom]=s.orbit
 if(p.orbitYaw===orbitYaw&&p.orbitPitch===orbitPitch&&p.orbitZoom===orbitZoom)return
 apply({orbitYaw,orbitPitch,orbitZoom})
}
function resetView(){if(s.watch||s.closeUp)$('seat').click();s.orbit=[published.orbitYaw,published.orbitPitch,published.orbitZoom];rememberView();dirty=true}
$('resetview').onclick=resetView
$('restart').onclick=()=>{seek(0,true,true);Object.assign(s,initialShop());message('演示阵容已还原')}
function buy(i,pointer){
 const kind=s.handCards[i]
 if(!kind||s.play&&!s.entry||s.t)return
 const {target,pose}=view.dropInfo(p,s,pointer)
 if(target<0){
  s.chosen=-1;infoUntil=0
  if(!s.slots.includes(null))message('轮盘已满，未购买')
  return
 }
 if(s.money<price(kind)){s.chosen=-1;message('金币不足');return}
 // Reserve immediately, so the next card cannot pick the same destination.
 const from=view.handPose(i)??pose
 s.money-=price(kind);s.slots[target]=kind;s.handCards.splice(i,1);s.readings=[]
 if(from)s.slides.set(target,{pose:from,start:clock})
 s.chosen=-1;message('棋子已放到桌上')
}
function activate(id,pointer){
 if(s.t||s.play&&!s.entry||s.fx)return
 if(id?.[0]==='b'){
  if(id==='b4')return
  if(id==='b3'){startEffect('fight',true);return}
  if(id==='b2'){startEffect('ice',true);return}
  if(id==='b1'&&s.locked){message('请先解除冻结');return}
  if(s.money<1){message('金币不足');return}
  s.money--;s.chosen=-1
  if(id==='b0'){
   s.slides.clear()
   startEffect('roll',true)
  }else{
   startEffect('refresh',true)
  }
 }else if(id?.[0]==='h'){
  const index=Number(id.slice(1))
  s.chosen=s.chosen===index?-1:index
  s.hover=null;infoUntil=0
 }else if(s.chosen>=0)buy(s.chosen,pointer)
 else if(id?.[0]==='s'&&s.slots[+id.slice(1)]){
  apply({source:+id.slice(1)+1});startEffect('link')
 }else s.chosen=-1
}
const pointers=new Map()
let drag,pinch
function pointer(x,y){
 const r=canvas.getBoundingClientRect()
 return [(2*(x-r.left)-r.width)/r.height,1-2*(y-r.top)/r.height]
}
function hit(x,y){
 const r=canvas.getBoundingClientRect()
 return view?.pick(2*(x-r.left)/r.width-1,1-2*(y-r.top)/r.height)
}
function gap(){
 const [a,b]=pointers.values()
 return Math.max(2,Math.hypot(a.x-b.x,a.y-b.y))
}
function zoom(size){s.orbit[2]=Math.round(100*Math.min(1.65,Math.max(.62,size)))/100;dirty=true}
let zoomEnd
canvas.onwheel=e=>{e.preventDefault();if(s.watch)return;zoom(s.orbit[2]*Math.exp(e.deltaY*.001));clearTimeout(zoomEnd);zoomEnd=setTimeout(rememberView,180)}
canvas.onpointerdown=e=>{
 if(s.watch||!view||e.button!==0||s.fx)return
 holding=false;closeCard()
 canvas.setPointerCapture(e.pointerId)
 const x=e.clientX,y=e.clientY
 pointers.set(e.pointerId,{x,y})
 if(pointers.size>1){closeCard();s.target=s.chosen=-1;drag=null;s.drag=s.pressed=null;pinch=gap();return}
 const id=hit(x,y)
 s.dragTouch=e.pointerType!=='mouse'
 if(s.dragTouch||id?.startsWith('h'))prepareCard(id,x,s.dragTouch,y)
 drag={x,y,id,started:e.timeStamp,orbit:[...s.orbit]};s.pressed=id;dirty=true
}
canvas.onpointermove=e=>{
 if(s.watch)return
 const x=e.clientX,y=e.clientY
 if(pointers.has(e.pointerId))pointers.set(e.pointerId,{x,y})
 if(pointers.size>=2){zoom(s.orbit[2]*pinch/gap());pinch=gap();return}
 if(drag&&pointers.has(e.pointerId)){
  const dx=x-drag.x,dy=y-drag.y
  if(!s.drag&&drag.id?.startsWith('h')){
   const motion=handMotion(dx,dy,s.dragTouch,drag.browsing)
   if(motion==='hold')return
   if(motion==='browse'){
    const next=hit(x,y)
    if(next?.startsWith('h')){
     if(next!==drag.id){drag.browsing=true;drag.id=next;drag.x=x;drag.y=y}
     prepareCard(next,x,true,y)
     return
    }
    if(dy>-10){drag.browsing=true;closeCard();return}
   }
  }
  if(Math.hypot(dx,dy)>6){drag.moved=true;closeCard()}
  if(!drag.moved)return
  if(drag.id?.[0]==='h'){
   s.chosen=Number(drag.id.slice(1));infoUntil=0
   s.drag=pointer(x,y);dirty=true
  }else{
   s.orbit[0]=Math.round(((drag.orbit[0]-dx*.27)%360+540)%360-180)
   s.orbit[1]=Math.round(Math.max(-65,Math.min(75,drag.orbit[1]+dy*.21)));dirty=true
  }
 }
 s.target=s.chosen>=0&&view?view.dropInfo(p,s,pointer(x,y)).target:-1
 s.hover=hit(x,y)
 if(!drag&&e.pointerType==='mouse')prepareCard(s.hover,x,false)
 canvas.style.cursor=s.hover?'pointer':drag?'grabbing':'grab'
}
function release(e){
 pointers.delete(e.pointerId)
 if(holding||e.pointerType!=='mouse'||drag?.id?.startsWith('h'))closeCard()
 if(!holding&&drag&&e.type==='pointerup'){
  const pos=pointer(e.clientX,e.clientY)
  const held=e.pointerType!=='mouse'&&drag.id?.startsWith('h')&&e.timeStamp-drag.started>=330
  if(!drag.moved&&!drag.browsing&&!held)activate(drag.id,pos)
  else if(s.drag)buy(s.chosen,pos)
 }
 if(e.type==='pointercancel')s.chosen=-1
 if(!pointers.size)rememberView()
 s.target=-1;drag=null;s.pressed=s.drag=s.hover=null;dirty=true
}
canvas.onpointerup=canvas.onpointercancel=release
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onpointerleave=()=>{if(s.inspect!=='sample')closeCard();s.hover=null;s.target=-1}
start().catch(failed)
