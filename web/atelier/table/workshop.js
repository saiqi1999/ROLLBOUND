import '../style.css'
import './workshop.css'
import {nav} from '../nav.js'
import {groups,initial,encode,parse,timing,clamp} from './plan.js'
import {load,walnut,pages,price,heroes} from './surfaces.js'
import {rotate} from './board.js'
import {scene,initialShop} from './sequence.js'

const $=id=>document.getElementById(id), canvas=$('stage')
nav('table')
document.querySelector('nav [aria-current]').scrollIntoView({block:'nearest',inline:'nearest'})
const key='rollbound.table.1',undo=[]
let p={...initial}
try{const data=localStorage.getItem(key);if(data)p=parse(data)}catch{$('saved').textContent='本机草稿不可读'}
let view,clock=0,stamp=0,spinAt=-1,infoUntil=0,dirty=true
const s={...initialShop(),orbit:[0,0,1],hand:false,look:0,hover:null,pressed:null,t:0,play:false,spin:0,bump:0}
let lastPaint=0
function frame(now){
 const step=stamp?Math.min(.15,(now-stamp)*.001):0
 clock+=step;stamp=now
 const animating=s.play||s.look!==+s.hand||spinAt>=0||s.slides.size>0
 if(s.play){
  if(!s.look)s.t+=step*p.speed
  if(s.t>=timing(p).total){
   if($('loop').checked)s.t=0
   else{s.t=timing(p).total;s.play=false}
  }
 }
 if(s.look!==+s.hand)s.look=clamp(s.look+step*2.45*(s.hand?1:-1))
 if(spinAt>=0){
  const u=clamp((clock-spinAt)/.58)
  s.bump=.36*Math.sin(u*Math.PI);s.spin=ease(u)
  if(u===1){s.spin=s.bump=0;spinAt=-1}
 }
 const box=canvas.getBoundingClientRect(),scale=Math.min(window.devicePixelRatio||1,p.limit/Math.max(box.width,box.height))/p.pixel
 const w=Math.max(1,Math.round(box.width*scale)),h=Math.max(1,Math.round(box.height*scale))
 if(dirty||animating||(!s.t&&now-lastPaint>41)||canvas.width!==w||canvas.height!==h){
  lastPaint=now
  view.render(p,s,clock,w,h)
  update();dirty=false
 }
 requestAnimationFrame(frame)
}
function update(){
 const ts=timing(p)
 $('time').value=s.t
 $('readout').textContent=s.t.toFixed(2)+' / '+ts.total.toFixed(2)+' s'
 $('play').textContent=s.play?'Ⅱ 暂停':s.t&&s.t<ts.total?'▶ 继续':'▶ 开战'
 const id=s.hand?'hand':!s.t?'shop':s.t<ts.charge?'stand':'battle'
 for(const btn of $('shots').children)btn.classList.toggle('active',id===btn.id)
 $('cue').textContent=s.hand?'看牌':!s.t?'整备':s.t<ts.deploy?'起身':s.t<ts.charge?'列阵':s.t<ts.hit?'冲锋':'交战'
 if(clock>infoUntil)$('status').textContent=s.t?'拖动时间轴查看起身和对攻，点「回桌」重新整备。':s.hand?'点牌选中，再点同一张牌回桌，或直接拖到轮盘。':'拖牌到轮盘松手，滑入最近空位。也可以点牌选中后点轮盘。'
}
function seek(t,play=false){
 s.t=Math.min(timing(p).total,t);s.play=play;s.hand=false
 if(!play||s.t>0)s.look=0
 s.chosen=-1;s.hover=null;s.drag=null;s.target=-1;s.slides.clear();dirty=true;spinAt=-1;s.spin=s.bump=0
}
$('shop').onclick=$('home').onclick=()=>seek(0)
$('battle').onclick=()=>seek(timing(p).hit+.39)
$('stand').onclick=()=>seek(p.delay+p.rise*.68+p.stagger*1.5)
$('hand').onclick=()=>{seek(0);s.hand=true}
$('time').oninput=e=>seek(+e.target.value)
$('play').onclick=()=>seek(s.t>=timing(p).total?0:s.t,!s.play)
function cues(){
 const ts=timing(p)
 $('time').max=ts.total
 $('cues').innerHTML=[[p.delay,'起身'],[ts.deploy,'列阵'],[ts.charge,'冲锋'],[ts.hit,'接战']].map(([v,k])=>'<span style="left:'+Math.max(5,100*v/ts.total)+'%">'+k+'</span>').join('')
 dirty=true
}
cues()
async function start(){
 const art=await load()
 view=scene(canvas,pages(),art,walnut())
 const shot=location.hash.slice(1)
 if(['hand','stand','battle','play'].includes(shot))$(shot).click()
 $('loading').hidden=true
 requestAnimationFrame(frame)
}
function message(text){
 $('status').textContent=text;infoUntil=clock+2.8
}
function record(){
 const data=encode(p)
 if(data!==undo.at(-1))undo.push(data)
 if(undo.length>40)undo.shift()
 $('undo').disabled=false
}
function save(){
 try{localStorage.setItem(key,encode(p));$('saved').textContent='已保存至本机'}catch{$('saved').textContent='请复制备份'}
 s.orbit=[p.orbitYaw,p.orbitPitch,p.orbitZoom]
 s.t=Math.min(s.t,timing(p).total)
 cues()
}
const inputs=[]
function sync(){
 s.orbit=[p.orbitYaw,p.orbitPitch,p.orbitZoom]
 for(const fn of inputs)fn()
 $('undo').disabled=!undo.length
 cues()
}
for(const [title,fields] of Object.entries(groups)){
 const section=document.createElement('details')
 section.innerHTML='<summary>'+title+'</summary>'
 section.open=inputs.length===0
 $('controls').append(section)
 for(const [key,label,v,a,b,step,unit] of fields){
  const row=document.createElement('label')
  row.className='param'
  const el=document.createElement(Array.isArray(a)?'select':'input'),out=document.createElement('output')
  if(el.tagName==='SELECT')a.forEach((name,i)=>el.add(new Option(name,i)))
  else if(typeof v==='string')el.type='color'
  else Object.assign(el,{type:'range',min:a,max:b,step})
  el.dataset.key=key;el.setAttribute('aria-label',label)
  const show=()=>{
   el.value=p[key]
   out.textContent=el.type==='range'?p[key]+(unit||''):''
  }
  let changing=false
  el.oninput=()=>{
   if(!changing)record()
   changing=true
   p[key]=typeof v==='string'?el.value:+el.value;show();save()
  }
  el.onchange=()=>{changing=false}
  inputs.push(show)
  row.append(label,el,out);section.append(row)
 }
}
sync()
// Start a short landscape screen at the preview, keeping navigation a scroll away.
if(matchMedia('(orientation:landscape) and (max-height:600px)').matches)
 document.querySelector('main').scrollIntoView({block:'start'})
function apply(obj){
 record();p={...p,...obj};save();sync()
}
$('reset').onclick=()=>apply(initial)
$('undo').onclick=()=>{if(undo.length){p=parse(undo.pop());save();sync()}}
const looks=[
 {},
 {wood:2,stain:'#a5bace',paper:'#dad0b5',key:'#98d7ff',ambient:.41,sky:'#929dec',fire:2.1,flame:'#ff9944',gold:'#adbaac',power:.88,vignette:.73},
 {wood:1,stain:'#da8748',paper:'#ffc16a',key:'#ffc277',ambient:.21,sky:'#b192b7',fire:2,flame:'#ff9a44',gold:'#ffca67',power:1.35,vignette:.85,saturation:.47,glow:.74}
]
for(const btn of $('looks').children)btn.onclick=()=>{
 const keys=new Set(looks.flatMap(obj=>Object.keys(obj)))
 apply(Object.fromEntries([...keys].map(k=>[k,looks[+btn.dataset.look][k]??initial[k]])))
}
function transfer(){
 $('json').value=encode(p);$('error').textContent=''
 if(!$('transfer').open)$('transfer').showModal()
}
async function copy(){
 try{await navigator.clipboard.writeText(encode(p));message('已复制桌面方案');$('error').textContent='已复制桌面方案'}
 catch{transfer();$('json').select();$('error').textContent='请复制已选中的文本'}
}
$('file').onclick=transfer
$('close').onclick=()=>$('transfer').close()
$('copy').onclick=$('copy2').onclick=copy
$('import').onclick=()=>{
 try{apply(parse($('json').value));$('transfer').close();message('已载入桌面方案')}
 catch(e){$('error').textContent=e.message}
}
$('download').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([encode(p)],{type:'application/json'}))
 a.download='ROLLBOUND-table.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
$('expand').onclick=()=>{$('player').classList.add('big');dirty=true}
$('leave').onclick=()=>{$('player').classList.remove('big');dirty=true}
window.addEventListener('keydown',e=>{
 if($('transfer').open)return
 if(e.key==='Escape')$('leave').click()
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();$('play').click()}
})
function rememberView(){
 const [orbitYaw,orbitPitch,orbitZoom]=s.orbit
 if(p.orbitYaw===orbitYaw&&p.orbitPitch===orbitPitch&&p.orbitZoom===orbitZoom)return
 apply({orbitYaw,orbitPitch,orbitZoom})
}
function resetView(){s.orbit=[initial.orbitYaw,initial.orbitPitch,initial.orbitZoom];rememberView();dirty=true}
$('resetview').onclick=resetView
$('restart').onclick=()=>{Object.assign(s,initialShop());seek(0);message('演示阵容已还原')}
function buy(i,pointer,dragged){
 const kind=s.handCards[i]
 if(!kind||s.play||s.t)return
 const {target,pose}=view.dropInfo(p,s,pointer)
 if(target<0){
  if(!s.slots.includes(null))message('轮盘已满，未购买')
  if(dragged)s.chosen=-1
  return
 }
 if(s.money<price(kind)){message('金币不足');return}
 // Reserve immediately, so the next card cannot pick the same destination.
 const from=dragged?pose:view.handPose(i)
 s.money-=price(kind);s.slots[target]=kind;s.handCards.splice(i,1)
 if(from)s.slides.set(target,{pose:from,start:clock})
 s.chosen=-1;s.hand=false;message('棋子已放到桌上')
}
function activate(id,pointer){
 if(s.t||s.play)return
 if(id?.[0]==='b'){
  if(id==='b3'){seek(0,true);return}
  if(id==='b2'){s.locked=!s.locked;message(s.locked?'已冻结当前手牌':'已解除冻结');return}
  if(id==='b1'&&s.locked){message('请先解除冻结');return}
  if(s.money<1){message('金币不足');return}
  s.money--;s.chosen=-1
  if(id==='b0'){
   s.slides.clear()
   s.slots=rotate(s.slots)
   spinAt=clock;message('演示轮盘转动')
  }else{
   s.cycles++;s.handCards=Array.from({length:4},(_,i)=>heroes[(5+4*s.cycles+i)%heroes.length])
   message('已刷新手牌')
  }
 }else if(id?.[0]==='h'){
  const index=+id[1]
  if(s.hand&&s.chosen===index){s.hand=false;message('点轮盘，牌会滑入最近空位');return}
  s.hand=true;s.chosen=index;s.hover=null
  message('再点这张牌回到桌面，也可以直接拖放')
 }else if(s.hand){
  s.hand=false
  if(s.chosen>=0)message('点击轮盘放下手牌')
 }else if(s.chosen>=0)buy(s.chosen,pointer,false)
 else s.chosen=-1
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
canvas.onwheel=e=>{e.preventDefault();zoom(s.orbit[2]*Math.exp(e.deltaY*.001));clearTimeout(zoomEnd);zoomEnd=setTimeout(rememberView,180)}
canvas.onpointerdown=e=>{
 if(!view||e.button!==0)return
 canvas.setPointerCapture(e.pointerId)
 const x=e.clientX,y=e.clientY
 pointers.set(e.pointerId,{x,y})
 if(pointers.size>1){s.target=-1;drag=null;s.drag=s.pressed=null;pinch=gap();return}
 const id=hit(x,y)
 drag={x,y,id,orbit:[...s.orbit]};s.pressed=id;dirty=true
}
canvas.onpointermove=e=>{
 const x=e.clientX,y=e.clientY
 if(pointers.has(e.pointerId))pointers.set(e.pointerId,{x,y})
 if(pointers.size>=2){zoom(s.orbit[2]*pinch/gap());pinch=gap();return}
 if(drag&&pointers.has(e.pointerId)){
  const dx=x-drag.x,dy=y-drag.y
  if(Math.hypot(dx,dy)>6)drag.moved=true
  if(!drag.moved)return
  if(drag.id?.[0]==='h'){
   s.hand=false;s.look=0;s.chosen=+drag.id[1]
   s.drag=pointer(x,y)
  }else{
   s.orbit[0]=Math.round(((drag.orbit[0]-dx*.27)%360+540)%360-180)
   s.orbit[1]=Math.round(Math.max(-65,Math.min(75,drag.orbit[1]+dy*.21)));dirty=true
  }
 }
 s.target=s.chosen>=0&&!s.hand&&view?view.dropInfo(p,s,pointer(x,y)).target:-1
 s.hover=hit(x,y)
 canvas.style.cursor=s.hover?'pointer':drag?'grabbing':'grab'
}
function release(e){
 pointers.delete(e.pointerId)
 if(drag&&e.type==='pointerup'){
  const pos=pointer(e.clientX,e.clientY)
  if(!drag.moved)activate(drag.id,pos)
  else if(s.drag)buy(s.chosen,pos,true)
 }
 if(!pointers.size)rememberView()
 s.target=-1;drag=null;s.pressed=s.drag=s.hover=null;dirty=true
}
canvas.onpointerup=canvas.onpointercancel=release
canvas.onpointerleave=()=>{s.hover=null;s.target=-1}
canvas.addEventListener('webglcontextlost',e=>{
 e.preventDefault();$('loading').hidden=false;$('loading').textContent='图形设备正在恢复…'
})
canvas.addEventListener('webglcontextrestored',()=>location.reload())
start().catch(e=>{$('loading').textContent=e.message;console.error(e)})
