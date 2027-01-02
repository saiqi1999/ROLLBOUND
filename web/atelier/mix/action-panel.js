import published from '../../src/tabletop/mix.json' with {type:'json'}
import {presentation,fields,styles,duration,giltFields,giltSettings} from './presentation.js'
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
export function actionPanel({scheme,controls,group,getView,seek,pause,change,save,backdrop,redrawHud}){
 let demo,slot=6,source=-1,last='draw',pane,hud=false
 const preview={screen:initialScreen,result:'win',page:0,metric:0,choice:-1,act}
 function open(screen){
  // Keep the current camera and lighting still while reading the ledger.
  // Pausing also stops looping card effects without discarding the cursor.
  if(screen==='stats'){
   pause()
   if(demo?.running){demo.running=false;update()}
  }
  if(['win','loss','draw'].includes(screen))preview.result=screen
  Object.assign(preview,{screen,page:0,choice:-1})
  hud=true
  highlight();redrawHud()
 }
 function act(name,value){
  if(name==='screen')open(value)
  else if(name==='shop'||name==='replay'){
   hud=false;highlight();backdrop(name)
  }else{
   if(name==='metric')preview.page=0
   preview[name]=value
   redrawHud()
  }
 }
 for(const [id,label] of Object.entries(screens)){
  const b=document.createElement('button')
  b.textContent=label;b.value=id
  b.onclick=()=>{
   open(id)
   if(id!=='stats')backdrop(isShop(id)?'shop':'fight')
  }
  $('windowScreens').append(b)
 }
 const settings=()=>scheme.mix.presentation
 const giltGroups=new Map()
 function buildGilt(){
  giltGroups.clear()
  const host=$('giltFields'),cfg=settings().hud.gilt
  host.replaceChildren()
  if(!cfg)return
  for(const [title,rows] of Object.entries(giltFields)){
   const section=group(host,title)
   giltGroups.set(title,section)
   controls(section,rows,cfg,()=>{
    hud=true
    if($('compare').getAttribute('aria-pressed')==='true')change(true)
    else redrawHud()
    highlight()
   })
  }
 }
 $('giltReset').onclick=()=>{
  settings().hud.gilt=giltSettings()
  hud=true;buildGilt();highlight();change(true);save()
 }
 // Direct links open the requested look in memory. The existing local
 // draft stays untouched until the user actually edits the workshop.
 if(location.hash==='#hud'&&new URLSearchParams(location.search).get('look')==='gilt'){
  const url=new URL(location.href)
  url.searchParams.delete('look')
  history.replaceState(history.state,'',url)
  settings().hud.source='gilt'
  settings().hud.gilt??=giltSettings()
 }
 function sampleButtons(){
  const roll=demo?.kind==='roll'
  pressed($('demoStill'),!roll)
  pressed($('demoSolo'),roll&&demo.solo)
  pressed($('demoRoll'),roll&&!demo.solo)
  $('demoGain').textContent=['定位峰值','定位炸开','定位换字'][settings().sample.mode]
 }
 for(const button of $('hudSource').children){
  button.onclick=()=>{
   settings().hud.source=button.value
   if(button.value==='gilt'&&!settings().hud.gilt){
    settings().hud.gilt=giltSettings();buildGilt()
   }
   hud=true
   highlight();change(true);save()
  }
 }
 function highlight(){
  const source=settings().hud.source
  for(const b of $('hudSource').children)pressed(b,b.value===source)
  $('hudLooks').hidden=$('hudFields').hidden=source!=='parchment'
  $('giltPanel').hidden=source!=='gilt'
  if(source==='gilt'){
   const screen=preview.screen,stage=['win','loss','draw'].includes(screen)
   const visible={'场景与烛光':true,'阶段胜负':stage,'底板与描金':!stage,
    '战斗统计':screen==='stats','整局结算':screen==='final'||screen==='defeat'}
   for(const [name,section] of giltGroups)section.hidden=!visible[name]
  }
  $('hudNote').textContent={
   live:'复制或导出方案会沿用线上界面。切换版本会保留之前调好的参数。',
   parchment:'复制或导出方案会使用当前卷轴。「对比线上」只临时预览。',
   gilt:'复制或导出方案会使用暗金战报。点标题下的「战斗统计」展开四页明细。「对比线上」只临时预览。'
  }[source]
  sampleButtons()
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
    const info=getView()?.rollInfo(demo.solo)
    if(info&&demo.pinned)demo.progress=info.peak
    demo.duration=info?.duration??1;demo.hasGain=info?.hasGain
   }else demo.duration=duration(demo.kind,p,settings(),demo.count)
   demo.elapsed=demo.progress*demo.duration
  }
  sampleButtons()
  $('fxTime').value=demo?.progress??0
  $('fxName').textContent=demo?(demo.solo?'单张演示':labels[demo.kind])+(demo.kind==='deploy'?' · '+slotLabel():''):'特效进度'
  $('fxSeconds').textContent=(demo?.elapsed??0).toFixed(2)+' s'
  $('fxPause').textContent=demo?.running?'暂停':'继续'
  $('fxPause').disabled=!demo||demo.progress>=1
  for(const [id,kind] of [['demoDraw','draw'],['demoBattle','battle'],['demoBurn','burn'],['demoGift','gift']])
   $(id).classList.toggle('gold',(demo?.kind??last)===kind)
  change(false)
 }
 function slotLabel(){return (slot+1)+' 格'}
 function play(kind,solo=false){
  if(kind!=='deploy'&&kind!=='roll')last=kind
  seek(0);change(true)
  demo={kind,solo,slot,source,progress:0,running:true,count:getView()?.drawCount()??4,delay:0}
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
  buildGilt()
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
      else if(id==='sample'){
       if(demo?.kind!=='roll')play('roll',true)
       else if(demo.progress>=1)play('roll',demo.solo)
       else refreshSample()
      }
      else play('deploy')
      build();save()
     }
     bar.append(b)
    }
   }
   for(const [title,rows] of Object.entries(groups)){
    let options=rows
    if(id==='sample'){
     if((title==='原位缩放'&&cfg.mode!==0)||(title==='墨印炸开'&&cfg.mode!==1))continue
     options=rows.filter(([k])=>k!=='mode'&&(cfg.mode!==2||title!=='动作节奏'||k==='delay'))
     if(cfg.mode===1)options=options.map(([key,label,...rest])=>[key,({grow:'聚墨用时',hold:'墨印停留',shrink:'炸开用时'})[key]??label,...rest])
    }
    controls(group(host,title),options,cfg,key=>{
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
  settings()[id]=presentation(published.presentation)[id]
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
 $('demoSolo').onclick=()=>play('roll',true)
 $('demoRoll').onclick=()=>play('roll')
 $('demoGain').onclick=()=>{
  if(demo?.kind!=='roll')play('roll',true)
  demo.running=false;demo.pinned=true
  update()
 }
 $('sampleSource').onchange=$('sampleValues').onchange=()=>seek(0)
 const current=()=>pane==='sample'?'roll':pane==='deploy'?'deploy':last
 const replay=()=>play(current(),pane==='sample'&&!!demo?.solo)
 $('fxReplay').onclick=replay
 $('fxLoop').onchange=()=>{if($('fxLoop').checked)replay()}
 $('fxPause').onclick=()=>{demo.pinned=false;demo.running=!demo.running;update()}
 $('fxTime').oninput=e=>{
  const progress=e.target.valueAsNumber
  if(demo?.kind!==current())play(current())
  demo.pinned=false;demo.progress=progress;demo.running=false;update()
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
