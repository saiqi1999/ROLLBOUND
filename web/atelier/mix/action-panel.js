import {presentation,fields,styles,duration} from './presentation.js'
import {nearest} from '../table/board.js'
import {WHEEL_SIZE} from '../../src/shop/wheel.ts'

const $=id=>document.getElementById(id)
const labels={draw:'刷新抽牌',battle:'开战退场',burn:'单张烧牌',gift:'赠牌入手',deploy:'部署'}
const pressed=(el,on)=>el.setAttribute('aria-pressed',String(on))
export function actionPanel({scheme,controls,group,getView,seek,change,save}){
 let demo,slot=6,source=-1,last='draw',pane,hud=false
 const settings=()=>scheme.mix.presentation
 function highlight(){
  for(const id of Object.keys(styles)){
   const values=settings()[id]
   for(const b of $(id+'Looks').children)pressed(b,values.mode===styles[id][b.textContent].mode)
  }
  $('toggleHud').textContent=hud?'隐藏预览':'显示预览'
  for(const b of $('targets').children)pressed(b,Number(b.value)===slot)
 }
 function show(next){
  pane=next
  if(next==='hud'){hud=true;change(false)}
  if(next==='deploy'||next==='cards'){
   $(next==='deploy'?'deployPlayer':'cardPlayer').append($('effectPlayer'))
   if(next==='deploy')sources()
  }
  highlight()
 }
 function sources(){
  const cards=getView()?.offers()??[]
  if(!cards.some(c=>c.i===source))source=cards[0]?.i??-1
  $('deploySource').replaceChildren(...cards.map(({name,i})=>new Option((i+1)+' · '+name,i,false,i===source)))
 }
 function update(){
  const p=scheme.desk.table
  if(demo){
   demo.duration=duration(demo.kind,p,settings(),demo.count)
   demo.elapsed=demo.progress*demo.duration
  }
  $('fxTime').value=demo?.progress??0
  $('fxName').textContent=demo?labels[demo.kind]+(demo.kind==='deploy'?' · '+slotLabel():''):'特效进度'
  $('fxSeconds').textContent=(demo?.elapsed??0).toFixed(2)+' s'
  $('fxPause').textContent=demo?.running?'暂停':'继续'
  $('fxPause').disabled=!demo||demo.progress>=1
  for(const [id,kind] of [['demoDraw','draw'],['demoBattle','battle'],['demoBurn','burn'],['demoGift','gift']])
   $(id).classList.toggle('gold',(demo?.kind??last)===kind)
  change(false)
 }
 function slotLabel(){return (slot+1)+' 格'}
 function play(kind){
  if(kind!=='deploy')last=kind
  seek(0);change(true)
  demo={kind,slot,source,progress:0,running:true,count:getView()?.drawCount()??4,delay:0}
  update()
 }
 function edit(kind){
  change(true)
  if(!demo||demo.kind!==kind||demo.progress>=1)play(kind)
  else update()
 }
 function build(){
  for(const [id,groups] of Object.entries(fields)){
   const cfg=settings()[id],host=$(id+'Fields')
   host.replaceChildren()
   if(styles[id]){
    const bar=$(id+'Looks')
    bar.replaceChildren()
    for(const [name,values] of Object.entries(styles[id])){
     const b=document.createElement('button')
     b.textContent=name
     b.onclick=()=>{
      Object.assign(cfg,values)
      if(id==='hud'){hud=true;change(true)}
      else play('deploy')
      build();save()
     }
     bar.append(b)
    }
   }
   for(const [title,rows] of Object.entries(groups)){
    controls(group(host,title),rows,cfg,key=>{
     if(id==='hud'){hud=true;change(true)}
     else edit(id==='draw'&&key==='battle'?'battle':id)
     highlight()
    })
   }
  }
  highlight()
 }
 function reset(id){
  if(id==='cards')id='draw'
  if(!Object.hasOwn(fields,id))return
  settings()[id]=presentation()[id]
  if(id==='hud')hud=true
  update()
 }
 function tick(step){
  if(!demo?.running)return
  if(demo.progress===1){
   demo.delay+=step
   if(demo.delay<.38)return
   demo.delay=demo.progress=0
  }else demo.progress=Math.min(1,demo.progress+step/demo.duration)
  if(demo.progress===1&&!$('fxLoop').checked)demo.running=false
  update()
 }
 function target(i){
  if(i<0)return
  slot=i;highlight();play('deploy')
 }
 for(let i=0;i<WHEEL_SIZE;i++){
  const b=document.createElement('button')
  b.value=i;b.textContent=i+1;b.ariaLabel='部署到第 '+(i+1)+' 格'
  b.onclick=()=>target(i)
  $('targets').append(b)
 }
 $('optics').addEventListener('click',e=>{
  if(pane!=='deploy'||$('optics').classList.contains('close'))return
  const point=getView()?.point(e.clientX,e.clientY,.015)
  if(point)target(nearest(scheme.desk.table,Array(WHEEL_SIZE).fill(null),point))
 })
 $('deploySource').onchange=e=>{source=Number(e.target.value);play('deploy')}
 $('toggleHud').onclick=()=>{hud=!hud;highlight();change(true)}
 for(const kind of ['draw','battle','burn','gift']){
  $('demo'+kind[0].toUpperCase()+kind.slice(1)).onclick=()=>play(kind)
 }
 const current=()=>pane==='deploy'?'deploy':last
 $('fxReplay').onclick=()=>play(current())
 $('fxLoop').onchange=()=>{if($('fxLoop').checked)play(current())}
 $('fxPause').onclick=()=>{demo.running=!demo.running;update()}
 $('fxTime').oninput=e=>{
  const progress=e.target.valueAsNumber
  if(demo?.kind!==current())play(current())
  demo.progress=progress;demo.running=false;update()
 }
 return {show,build,reset,edit,tick,sources,
  ready(){
   sources()
   if(pane==='deploy'&&!demo&&!matchMedia('(prefers-reduced-motion: reduce)').matches)play('deploy')
  },
  clear(){if(demo){demo=null;update()}},
  get demo(){return demo},get hud(){return hud}}
}
