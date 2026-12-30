import {blank} from './clip.js'
import {lanes,patches} from './settings.js'

const $=id=>document.getElementById(id)
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const cut=x=>Math.round(x*10000)/10000
const db=y=>12-72*y
const yPos=db=>(12-db)/72
export function waveform(sound,settings,save,message,monitor){
 const picker=$('clip'),canvas=$('waveform'),ctx=canvas.getContext('2d')
 const styles={gold:'#ffcd79'}
 let id='swish',edit,data,cursor,selected=1,request=0,drag,original=false
 for(const [lane,title] of Object.entries(lanes)){
  const group=document.createElement('optgroup')
  group.label=title
  for(const [key,name] of Object.entries({...patches[lane],[lane+0]:'线上原声 A',[lane+1]:'线上原声 B'})){
   group.append(new Option(title+' · '+name,key))
  }
  picker.append(group)
 }
 picker.onchange=()=>open(picker.value)
 function stop(){
  sound.stop();cursor=null;$('head').hidden=true
  for(const btn of [$('dry'),$('wet')])btn.setAttribute('aria-pressed','false')
 }
 function play(dry){
  if(!data)return
  stop()
  original=dry
  const wasOn=sound.on
  cursor=sound.audition(data,dry,$('repeat').checked,stop)
  monitor(wasOn)
  const active=cursor
  $(dry?'dry':'wet').setAttribute('aria-pressed','true')
  const frame=()=>{
   if(active!==cursor)return
   const pos=cursor()
   if(pos===null){stop();return}
   $('head').hidden=false;$('head').style.left=pos*100+'%'
   requestAnimationFrame(frame)
  }
  frame()
 }
 $('dry').onclick=()=>play(true)
 $('wet').onclick=()=>play(false)
 $('silence').onclick=stop
 $('repeat').onchange=()=>{if(cursor)play(original)}
 function open(key=id){
  stop()
  id=picker.value=key
  edit=settings().edits[id]??blank()
  selected=Math.min(1,edit.curve.length-1)
  data=null
  $('pane-wave').setAttribute('aria-busy','true')
  $('shaper').selectedIndex=edit.shape
  $('waveInfo').textContent='读取音频…'
  refresh()
 }
 $('shaper').onchange=e=>{edit.shape=e.target.selectedIndex;change()}
 const rows=[
  ['start','起点'],['end','终点'],['stretch','输出长度'],['db','振幅增益'],['drive','整形力度'],
  ['attack','淡入'],['release','淡出'],['x','节点时间'],['y','节点电平']
 ]
 const sliders={}
 for(const [key,title] of rows){
  const row=document.createElement('label')
  row.className='control'
  row.innerHTML='<span>'+title+'</span><input type="range" aria-label="'+title+'"><output></output>'
  $(['x','y'].includes(key)?'nodes':'shape').append(row)
  const field=sliders[key]=row.querySelector('input')
  field.oninput=()=>{
   const value=field.valueAsNumber
   if(key==='x'||key==='y')edit.curve[selected][key==='x'?0:1]=value
   else edit[key]=value
   change()
  }
 }
 function update(){
  const ms=data.raw.length/data.rate*1000,trim=ms*(edit.end-edit.start),len=trim*edit.stretch
  const time=v=>v.toFixed(1)+' ms'
  function range(key,min,max,step,value,text){
   const el=sliders[key]
   el.min=min;el.max=max;el.step=step;el.value=value;el.disabled=max<=min
   el.nextElementSibling.textContent=text
   el.setAttribute('aria-valuetext',text)
  }
  range('start',0,edit.end-.01,.001,edit.start,time(ms*edit.start))
  range('end',edit.start+.01,1,.001,edit.end,time(ms*edit.end))
  range('stretch',.25,4,.01,edit.stretch,time(len))
  range('db',-36,12,.1,edit.db,edit.db.toFixed(1)+' dB')
  range('drive',0,8,.1,edit.drive,edit.drive.toFixed(1))
  for(const key of ['attack','release'])range(key,0,1,.001,edit[key],time(len*edit[key]))
  const c=edit.curve,[x,y]=c[selected],fixed=selected===0||selected===c.length-1
  range('x',fixed?x:c[selected-1][0]+.01,fixed?x:c[selected+1][0]-.01,.001,x,time(x*len))
  range('y',-60,12,.1,y,y.toFixed(1)+' dB')
  $('removeNode').disabled=fixed
  $('nodeIndex').textContent='节点 '+(selected+1)+' / '+c.length
  let max=0
  for(const sample of data.pcm)max=Math.max(max,Math.abs(sample))
  $('waveInfo').textContent=time(ms)+' → '+time(len)
  $('peak').textContent='峰值 '+(max?(20*Math.log10(max)).toFixed(1):'−∞')+' dBFS'
  $('peak').classList.toggle('hot',max>1)
  draw()
 }
 function draw(){
  const W=canvas.clientWidth,H=canvas.clientHeight
  if(!W||!H||!data)return
  const ratio=Math.min(3,window.devicePixelRatio||1)
  canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio)
  ctx.scale(ratio,ratio)
  ctx.fillStyle='#14171c';ctx.fillRect(0,0,W,H)
  function line(x,y,x2,y2,color){
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.stroke()
  }
  const top=66,bot=H-10,at=d=>top+yPos(d)*(bot-top)
  function drawSamples(samples,y,h,color){
   for(let i=0;i<W;i++){
    let low=0,high=0
    for(let j=Math.floor(i*samples.length/W);j<Math.ceil((i+1)*samples.length/W);j++){
     low=Math.min(low,samples[j]);high=Math.max(high,samples[j])
    }
    ctx.fillStyle=high>1||low< -1?'#ff8576':color
    ctx.fillRect(i,y-h*clamp(high),1,Math.max(1,h*(clamp(high)-clamp(low,-1,0))))
   }
  }
  for(let i=1;i<8;i++)line(W*i/8,0,W*i/8,H,'#2d2b2b')
  drawSamples(data.raw,28,24,'#988677')
  const a=W*edit.start,b=W*edit.end
  ctx.fillStyle='#100c0fcc';ctx.fillRect(0,0,a,56);ctx.fillRect(b,0,W-b,56)
  ctx.fillStyle=styles.gold;ctx.fillRect(a,0,2,56);ctx.fillRect(b-2,0,2,56)
  ctx.fillRect(a,0,8,7);ctx.fillRect(b-8,0,8,7)
  line(0,56,W,56,'#694d34')
  for(const y of [12,0,-12,-24,-36,-48,-60]){
   line(0,at(y),W,at(y),y?'#302f31':'#67503d')
   ctx.fillStyle='#a79680';ctx.font='10px sans-serif';ctx.fillText(y+'',5,at(y)-2)
  }
  drawSamples(data.pcm,(top+bot)/2,(bot-top)*.48,'#478d95')
  ctx.beginPath()
  for(const [x,y] of edit.curve)ctx.lineTo(x*W,at(y))
  ctx.lineWidth=2;ctx.strokeStyle=styles.gold;ctx.stroke()
  edit.curve.forEach(([x,y],i)=>{
   ctx.beginPath();ctx.arc(clamp(x*W,6,W-6),at(y),i===selected?5:4,0,Math.PI*2)
   ctx.fillStyle=i===selected?'#fff':styles.gold;ctx.fill();ctx.stroke()
  })
 }
 new ResizeObserver(draw).observe(canvas)
 function location(e){
  const r=canvas.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top
  return {x:clamp(px/r.width),y:db(clamp((py-66)/(r.height-76))),px,py,w:r.width,h:r.height}
 }
 canvas.onpointerdown=e=>{
  if(!data||drag)return
  const {x,y,px,py,w,h}=location(e)
  canvas.setPointerCapture(e.pointerId)
  if(py<56){
   drag=Math.abs(x-edit.start)<Math.abs(x-edit.end)?'start':'end'
  }else{
   const c=edit.curve
   const near=c.findIndex(([u,v])=>Math.hypot(u*w-px,(v-y)/72*(h-76))<15)
   if(near>=0){selected=near;drag='node';update();return}
   const next=c.findIndex(([u])=>u>=x)
   if(c.length>=20||next<1||c[next][0]-x<.011||x-c[next-1][0]<.011)return
   selected=next;c.splice(next,0,[x,y]);drag='node'
  }
  move(e)
 }
 function move(e){
  if(!drag)return
  const {x,y}=location(e),c=edit.curve,i=selected
  if(drag==='start')edit.start=cut(Math.min(x,edit.end-.01))
  if(drag==='end')edit.end=cut(Math.max(x,edit.start+.01))
  if(drag==='node'){
   if(i>0&&i<c.length-1)c[i][0]=cut(clamp(x,c[i-1][0]+.01,c[i+1][0]-.01))
   c[i][1]=Math.round(y*10)/10
  }
  change()
 }
 canvas.onpointermove=move
 canvas.onlostpointercapture=()=>{drag=null}
 $('removeNode').onclick=()=>{edit.curve.splice(selected,1);selected--;change()}
 $('flat').onclick=()=>{edit.curve=blank().curve;selected=1;change()}
 $('previousNode').onclick=()=>{selected=Math.max(0,selected-1);update()}
 $('nextNode').onclick=()=>{selected=Math.min(edit.curve.length-1,selected+1);update()}
 function change(){
  settings().edits[id]=edit
  save();refresh()
 }
 async function refresh(){
  const ticket=++request
  try{
   const buf=await sound.clip(id)
   if(ticket!==request)return
   data=buf;$('pane-wave').setAttribute('aria-busy','false');update()
   if(cursor&&!original&&$('repeat').checked)play(false)
  }catch(e){if(ticket===request){message(e.message);$('waveInfo').textContent='读取失败'}}
 }
 return {open,stop,reset(){delete settings().edits[id];open();save()}}
}
