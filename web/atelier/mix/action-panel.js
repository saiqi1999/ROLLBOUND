import {presentation,fields,styles,duration} from './presentation.js'
import {nearest} from '../table/board.js'
import {WHEEL_SIZE} from '../../src/shop/wheel.ts'

const $=id=>document.getElementById(id)
const labels={draw:'刷新抽牌',battle:'开战退场',burn:'单张烧牌',gift:'赠牌入手',deploy:'部署',roll:'摇盘成长'}
const pressed=(el,on)=>el.setAttribute('aria-pressed',String(on))
const screens={win:'战斗胜利',loss:'战斗失败',draw:'平局',stats:'战斗统计',search:'棋子搜寻',tags:'标签搜寻',final:'远征凯旋',defeat:'远征失败'}
const requested=new URLSearchParams(location.search).get('panel')
const initialScreen=Object.hasOwn(screens,requested)?requested:'win'
const isShop=id=>id==='search'||id==='tags'
export const startsInSearch=isShop(initialScreen)
export function actionPanel({scheme,controls,group,getView,seek,change,save,backdrop}){
 let demo,slot=6,source=-1,last='draw',pane,hud=false
 const preview={screen:initialScreen,result:'win',page:0,metric:1,choice:-1,act}
 function open(screen){
  if(['win','loss','draw'].includes(screen))preview.result=screen
  Object.assign(preview,{screen,page:0,choice:-1})
  hud=true
  highlight();change(true)
 }
 function act(name,value){
  if(name==='screen')open(value)
  else if(name==='shop'||name==='replay'){
   hud=false;highlight();backdrop(name)
  }else{
   if(name==='metric')preview.page=0
   preview[name]=value
   change(true)
  }
 }
 for(const [id,label] of Object.entries(screens)){
  const b=document.createElement('button')
  b.textContent=label;b.value=id
  b.onclick=()=>{open(id);backdrop(isShop(id)?'shop':'fight')}
  $('windowScreens').append(b)
 }
 const settings=()=>scheme.mix.presentation
 function highlight(){
  for(const id of Object.keys(styles)){
   const values=settings()[id]
   for(const b of $(id+'Looks').children)pressed(b,values.mode===styles[id][b.textContent].mode)
  }
  for(const b of $('windowScreens').children)pressed(b,hud&&b.value===preview.screen)
  $('toggleHud').textContent=hud?'隐藏预览':'显示预览'
  for(const b of $('targets').children)pressed(b,Number(b.value)===slot)
 }
 function show(next){
  pane=next
  if(next==='hud')hud=true
  else if(next!=='table')hud=false
  change(false)
  if(['sample','deploy','cards'].includes(next)){
   $(next==='cards'?'cardPlayer':next+'Player').append($('effectPlayer'))
   if(next!=='cards')sources()
  }
  highlight()
 }
 function sources(){
  const pick=$('sampleSource'),opts=getView()?.sampleOptions()??[]
  const selected=pick.value
  pick.replaceChildren(...opts.map(({label,id})=>new Option(label,id,false,id===selected)))
  const cards=getView()?.offers()??[]
  if(!cards.some(c=>c.i===source))source=cards[0]?.i??-1
  $('deploySource').replaceChildren(...cards.map(({name,i})=>new Option((i+1)+' · '+name,i,false,i===source)))
 }
 function update(){
  const p=scheme.desk.table
  if(demo){
   if(demo.kind==='roll'){
    const info=getView()?.rollInfo()
    demo.duration=info?.duration??1;demo.hasGain=info?.hasGain
   }else demo.duration=duration(demo.kind,p,settings(),demo.count)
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
  if(kind!=='deploy'&&kind!=='roll')last=kind
  seek(0);change(true)
  demo={kind,slot,source,progress:0,running:true,count:getView()?.drawCount()??4,delay:0}
  update()
 }
 function edit(kind){
  change(true)
  if(!demo||demo.kind!==kind||demo.progress>=1)play(kind)
  else update()
 }
 function refreshSample(){
  if(demo?.kind!=='roll')seek(0)
  else update()
  change(true)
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
      else if(id==='sample')refreshSample()
      else play('deploy')
      build();save()
     }
     bar.append(b)
    }
   }
   for(const [title,rows] of Object.entries(groups)){
    controls(group(host,title),rows,cfg,key=>{
     if(id==='hud'||id==='sample'){
      if(key==='mode'){
       Object.assign(cfg,Object.values(styles[id])[cfg.mode])
       build()
      }
      if(id==='sample')refreshSample()
      else {hud=true;change(true)}
     }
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
 $('demoStill').onclick=()=>{seek(0);change(true)}
 $('demoRoll').onclick=()=>play('roll')
 $('demoGain').onclick=()=>{
  play('roll')
  demo.running=false;demo.progress=getView()?.rollInfo()?.peak??0
  update()
 }
 $('sampleSource').onchange=$('sampleValues').onchange=()=>seek(0)
 const current=()=>pane==='sample'?'roll':pane==='deploy'?'deploy':last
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
  get sample(){
   if(pane!=='sample')return
   return {id:$('sampleSource').value,digits:$('sampleValues').selectedIndex,hasGain:demo?.hasGain}
  },
  get demo(){return demo},get hud(){return hud?preview:null}}
}
