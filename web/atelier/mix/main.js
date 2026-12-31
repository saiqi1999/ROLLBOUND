import {ranks,balance,rankGuide} from './diagonal.js'
import {sections as stageGroups,defaults as stageDefaults,presets} from './staging.js'
import {workshopFrame,failed} from './portable.js'
import './style.css'
import {figures,soundFields,looks,lanes,patches,names,songs,initial,live,liveLight,lightFields,lightingLooks} from './settings.js'
import {stage,shots,opening,rise,retime} from './stage.js'
import {player} from './player.js'

import {nav,panels,tabs,currentPanel} from '../nav.js'
import {writeParts} from '../draft.js'
import {desk,align,importScheme,loadScheme} from '../scheme.js'
import {groups} from '../table/arrival.js'
import {sections} from '../table/kits.js'
import {handPanel,handInteraction} from './hand-panel.js'
import {waveform} from './wave.js'

const $=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)]
nav('mix')
const scheme=loadScheme()
retime(scheme.desk.table)
const start=currentPanel(),startShop=['table','hand','props','wallet','cards'].includes(start)
for(let n=1;n<=16;n++)$('count').add(new Option(n+' 对 '+n,n,n===7,n===7))
if(start==='lighting')$('count').value='3'
if(stageGroups[start])$('count').value='16'
let sweep=false,phase=0
let cfg=scheme.mix,notice,view,at=startShop?0:['lighting','formation','camera','overhead'].includes(start)?shots.stand:shots.fight,end=opening+8,boost=32
let comparing=false,playing=false,track=null,dirty=true,pane='units',previous=0

function message(text){
 clearTimeout(notice)
 $('toast').textContent=text;$('toast').hidden=false
 notice=setTimeout(()=>$('toast').hidden=true,2600)
}
const sound=player(()=>cfg.audio,message)
const wave=waveform(sound,()=>cfg.audio,save,message,wasOn=>{
 if(!wasOn)$('solo').checked=true
 syncSong()
})
function save(){
 align(scheme)
 try{writeParts({desk:scheme.desk,mix:cfg,...(pane==='hand'?{design:scheme.design}:{})});$('saved').textContent='已保存至本机'}catch{$('saved').textContent='本机未保存，请复制方案'}
}
const attr=(node,on)=>node.setAttribute('aria-pressed',String(on))
const opts=(items,chosen)=>Object.entries(items).map(([id,name])=>'<option value="'+id+'" '+(id===chosen?'selected':'')+'>'+name+'</option>').join('')
const isBattle=()=>at>=rise-1.05
function syncSong(){
 const solo=$('solo').checked
 const slot=track??(isBattle()?'battle':'shop')
 if(sound.on)sound.song(solo?'off':cfg.audio[slot])
 $('sound').textContent=sound.on?'关闭声音':'开启声音'
 $('now').textContent=sound.on?solo?'只听出手音':(track?'试听 · ':slot==='shop'?'商店 · ':'战斗 · ')+songs[cfg.audio[slot]][0]:'未开启声音'
 for(const el of all('.track'))el.classList.toggle('active',el.dataset.slot===slot&&sound.on&&!solo)
 for(const el of all('[data-listen]'))el.textContent=el.dataset.listen===track&&sound.on?'随画面':'试听'
}
function enable(){$('solo').checked=false;sound.enable();syncSong()}
$('solo').onchange=()=>{track=null;if($('solo').checked)sound.enable();syncSong()}
$('sound').onclick=()=>{track=null;if(sound.on)sound.silence();else sound.enable();syncSong()}
function buildScore(){
 const list=Object.fromEntries(Object.entries(songs).map(([id,v])=>[id,v[0]]))
 $('tracks').innerHTML=['shop','battle'].map(id=>'<div class="track" data-slot="'+id+'"><div class="name">'+(id==='shop'?'商店':'战斗')+'<small>'+songs[cfg.audio[id]][1]+'</small></div><select aria-label="'+(id==='shop'?'商店配乐':'战斗配乐')+'">'+opts(list,cfg.audio[id])+'</select><button data-listen="'+id+'">试听</button></div>').join('')
 for(const el of all('.track')){
  const slot=el.dataset.slot
  el.querySelector('select').onchange=e=>{
   cfg.audio[slot]=e.target.value;el.querySelector('small').textContent=songs[e.target.value][1]
   track=slot;enable();save()
  }
  el.querySelector('button').onclick=()=>{track=track===slot?null:slot;enable()}
 }
 controls($('musicParams'),soundFields.slice(0,2),cfg.audio)
 syncSong()
}
function chooseOnline(on){
 if(comparing!==on)view?.configure(on)
 comparing=on;dirty=true
 $('stamp').hidden=!on
 attr($('compare'),on);$('compare').textContent=on?'返回草稿':'对比线上'
}
function selectLook(){
 for(const b of $('looks').children)attr(b,Object.keys(cfg.figures).every(k=>cfg.figures[k]===looks[b.textContent][k]))
}
function controls(container,rows,obj,change){
 for(const [id,label,value,min,max,step,unit=''] of rows){
  const line=document.createElement('label');line.className='control'
  if(Array.isArray(min)){
   line.innerHTML='<span>'+label+'</span><select aria-label="'+label+'">'+opts(min,String(obj[id]))+'</select>'
   line.querySelector('select').onchange=e=>{obj[id]=Number(e.target.value);change(id);save()}
   container.append(line);continue
  }
  if(typeof value==='boolean'){
   line.innerHTML='<span>'+label+'</span><input type="checkbox" aria-label="'+label+'">'
   const input=line.querySelector('input')
   input.checked=obj[id]
   input.onchange=()=>{obj[id]=input.checked;change(id);save()}
   container.append(line);continue
  }
  const color=typeof value==='string'
  line.innerHTML='<span>'+label+'</span><input aria-label="'+label+'" type="'+(color?'color':'range')+'"><output></output>'
  const input=line.querySelector('input'),out=line.querySelector('output')
  if(!color)Object.assign(input,{min,max,step})
  input.value=obj[id]
  const refresh=()=>out.textContent=(color?input.value:Number(input.value).toFixed(step===1?0:step===.1?1:2))+unit
  refresh()
  input.oninput=()=>{
   obj[id]=color?input.value:input.valueAsNumber;refresh()
   if(change)change(id)
   else if(obj===cfg.figures){chooseOnline(false);selectLook()}
   else sound.levels()
   save()
  }
  container.append(line)
 }
}
function group(host,label){
 const g=document.createElement('div');g.className='group'
 if(label)g.innerHTML='<h3>'+label+'</h3>'
 host.append(g);return g
}
function buildVisual(){
 $('looks').replaceChildren();$('visual').replaceChildren()
 for(const [name,preset] of Object.entries(looks)){
  const btn=document.createElement('button');btn.textContent=name
  btn.onclick=()=>{cfg.figures={...preset};chooseOnline(false);buildVisual();save()}
  $('looks').append(btn)
 }
 selectLook()
 for(const [name,rows] of Object.entries(figures)){
  const host=group($('visual'),name);controls(host,rows.filter(([k])=>!['sparks','sharp','preserve'].includes(k)),cfg.figures)
  if(name==='棋子比例'){
   const row=document.createElement('label');row.className='layer'
   row.innerHTML='首位加血<select aria-label="预览首位加血">'+opts({'0':'无加成','32':'+32','300':'+300','3000':'+3K','1000000':'+1M'},String(boost))+'</select>'
   row.querySelector('select').onchange=e=>{boost=Number(e.target.value);prepare()}
   host.append(row)
  }
 }
}
function updateGuide(){
 const cfg=scheme.mix.staging.formation
 if(cfg.mode===4&&$('rankGuide'))rankGuide($('rankGuide'),cfg,Number($('count').value))
}
let moveLamp
function buildStaging(){
 for(const [id,groups] of Object.entries(stageGroups)){
  const host=$(id+'Fields'),options=document.createElement('div')
  options.className='row stage-options'
  host.replaceChildren(options)
  const state=cfg.staging[id]
  const fields={},diagonal=id==='formation'?document.createElement('div'):null
  function update(key){
   chooseOnline(false)
   if(id==='overhead'&&key&&key!=='mode'){
    state.mode=1;fields.mode.value='1'
   }
   if(diagonal){
    const enabled=state.mode===4
    diagonal.hidden=!enabled
    fields.lanes.parentNode.hidden=enabled
    fields.bend.parentNode.hidden=state.mode!==3
    fields.offset.parentNode.hidden=!(enabled||state.mode===2)
    if(enabled){
     if(ranks.includes(key))balance(state,key)
     for(const k of ranks){
      fields[k].value=state[k]
      fields[k].nextElementSibling.textContent=state[k]+' 人'
     }
     updateGuide()
    }
   }
   for(const b of options.children)
    attr(b,Object.entries(presets[id][b.textContent]).every(([k,v])=>state[k]===v))
  }
  for(const [name,values] of Object.entries(presets[id])){
   const b=document.createElement('button')
   b.textContent=name
   b.onclick=()=>{Object.assign(state,values);buildStaging();save()}
   options.append(b)
  }
  if(id==='overhead')moveLamp=(x,z)=>{
   for(const [k,value] of [['x',x],['z',z]]){
    const input=fields[k]
    input.value=String(value)
    state[k]=input.valueAsNumber
    input.nextElementSibling.textContent=state[k].toFixed(2)
   }
   update('x')
  }
  if(diagonal){
   diagonal.innerHTML='<div id="rankGuide" aria-live="polite"></div>'
   host.append(diagonal)
  }
  for(const [name,rows] of Object.entries(groups)){
   const box=group(name==='斜拉交错'?diagonal:host,name)
   controls(box,rows,state,update)
   for(const [key,label] of rows)fields[key]=box.querySelector('[aria-label="'+label+'"]')
  }
  update()
 }
}
function buildEffects(){
 $('banks').replaceChildren();$('fxParams').replaceChildren()
 for(const [id,title] of Object.entries(lanes)){
  const channel=cfg.audio[id],g=group($('banks'))
  const options={...patches[id],native:'线上原声'}
  g.innerHTML='<div class="bankhead"><h3>'+title+'</h3><span class="dim"></span><button class="preview">试听组合</button></div><div class="options"></div>'+
   '<label class="layer">叠加音色<select aria-label="'+title+'叠加音色">'+opts({off:'不叠加',...names},channel.accent)+'</select></label>'
  const update=()=>g.querySelector('.dim').textContent=channel.pool.length?channel.pool.length+' 种轮换':'已静音'
  const audition=choice=>{
   if(!choice&&!channel.pool.length){message('请先勾选一种音色');return}
   sound.enable();syncSong();sound.hit(id,choice,true)
  }
  update()
  g.querySelector('.preview').onclick=()=>audition()
  for(const [code,label] of Object.entries(options)){
   const row=document.createElement('div');row.className='source'
   row.innerHTML='<label><input type="checkbox" '+(channel.pool.includes(code)?'checked':'')+'>'+label+'</label><button class="preview" aria-label="试听'+title+label+'">▶</button>'
   row.querySelector('button').onclick=()=>audition(code)
   const edit=document.createElement('button')
   edit.className='edit-wave';edit.textContent='波形';edit.ariaLabel='编辑'+title+label+'波形'
   edit.onclick=()=>{select('wave');wave.open(code==='native'?id+'0':code)}
   row.insertBefore(edit,row.querySelector('button'))
   row.querySelector('input').onchange=e=>{
    if(e.target.checked)channel.pool.push(code)
    else channel.pool=channel.pool.filter(k=>k!==code)
    update();save()
   }
   g.querySelector('.options').append(row)
  }
  g.querySelector('select').onchange=e=>{channel.accent=e.target.value;save();audition()}
  controls(g,[['gain',title+'音量',1,0,1.5,.01]],channel)
 }
 controls(group($('fxParams'),'出手变化与混音'),soundFields.slice(2),cfg.audio)
}
const tableGroups={
 '卡面与手牌':['paper','ink','fiber','saturation','fill','icon','size'],
 '桌面材质':['wood','stain','grain','freq','relief','rough','gold','metal'],
 '烛火与打光':['key','power','kx','ky','kz','sky','ambient','fire','flame','candleX','candleH','shadow'],
 '镜头与氛围':['top','distance','center','fov','vignette','exposure','motes']
}
const tableFields=Object.fromEntries(Object.values(groups).flat().map(row=>[row[0],row]))
const kitGroups=Object.fromEntries(Object.entries(sections).map(([title,rows])=>[title,rows.filter(([key])=>!['divider','drawTime','sprayTime','mist','ringTime'].includes(key))]))
const extraGroups={wallet:['金币陈设'],cards:['统一溶解','赠牌入手']}
function extras(key){
 const host=$(key==='wallet'?'walletControls':'fxControls')
 host.replaceChildren()
 for(const title of extraGroups[key]){
  controls(group(host,title),groups[title],scheme.desk.table,id=>{
   chooseOnline(false)
   if(key==='cards'){
    const kind=id.startsWith('burn')?'burn':'gift'
    if(!demo||demo.kind!==kind||demo.progress>=1)startEffect(kind)
    else updateEffect()
   }
  })
 }
}
function buildDesk(){
 extras('wallet');extras('cards')
 const {table,kit}=scheme.desk
 $('tableControls').replaceChildren();$('propControls').replaceChildren()
 const change=()=>{chooseOnline(false);view?.configure()}
 for(const [title,ids] of Object.entries(tableGroups)){
  controls(group($('tableControls'),title),ids.map(id=>tableFields[id]),table,change)
 }
 for(const [title,rows] of Object.entries(kitGroups)){
  controls(group($('propControls'),title),rows,kit,id=>{
   if(id==='palette')delete kit.swatches
   change()
  })
 }
}
const optics=$('optics')
let centerX,centerY,drag
function locate(x,y){
 centerX=Math.min(1,Math.max(0,x));centerY=Math.min(1,Math.max(0,y))
 optics.style.transformOrigin=(centerX*100)+'% '+(centerY*100)+'%'
 dirty=true
}
$('unzoom').onclick=()=>focus(0)
function focus(id){
 $('handZoom').textContent=id===3?'全景':'近看'
 $('unzoom').hidden=!id
 optics.classList.toggle('close',id!==0)
 locate([.5,.19,.81,.5][id],.59)
 for(const b of all('[data-focus]'))attr(b,Number(b.dataset.focus)===id)
}
for(const b of all('[data-focus]'))b.onclick=()=>{
 if(b.dataset.focus!=='0'&&at<rise)seek(shots.stand)
 focus(Number(b.dataset.focus))
}
function setPurse(x,z){
 const p=scheme.desk.table
 p.purseX=+Math.max(-8,Math.min(8,x)).toFixed(2)
 p.purseZ=+Math.max(-5,Math.min(5,z)).toFixed(2)
 chooseOnline(false)
 for(const key of ['purseX','purseZ']){
  const input=$('walletControls').querySelector('input[aria-label="'+tableFields[key][1]+'"]')
  input.value=p[key];input.nextElementSibling.textContent=p[key].toFixed(2)
 }
}
function place(e){
 const point=view?.point(e.clientX,e.clientY)
 if(point)setPurse(point[0],point[2])
}
$('centerPurse').onclick=()=>{
 const p=desk().table
 seek(0);setPurse(p.purseX,p.purseZ);save()
}
$('walletFunds').oninput=e=>{dirty=true;$('amount').textContent=e.target.value+' 金'}
function placeLamp(e){
 const p=view?.point(e.clientX,e.clientY,0)
 if(p)moveLamp(p[0],p[2])
}
$('centerLamp').onclick=()=>{moveLamp(0,0);save()}
optics.onpointerdown=e=>{
 if(pane==='overhead'&&at>=rise&&!playing&&!comparing&&e.isPrimary&&!optics.classList.contains('close')){
  optics.setPointerCapture(e.pointerId);drag={lamp:true};placeLamp(e);return
 }
 if(pane==='wallet'&&!at&&!playing&&e.isPrimary){
  optics.setPointerCapture(e.pointerId);drag={wallet:true};place(e);return
 }
 if(!optics.classList.contains('close'))return
 optics.setPointerCapture(e.pointerId)
 drag={x:e.clientX,y:e.clientY,u:centerX,v:centerY}
}
optics.onpointermove=e=>{
 if(drag?.lamp){placeLamp(e);return}
 if(drag?.wallet){place(e);return}
 if(drag)locate(drag.u-(e.clientX-drag.x)/optics.clientWidth/1.8,drag.v-(e.clientY-drag.y)/optics.clientHeight/1.8)
}
optics.onlostpointercapture=()=>{if(drag?.wallet||drag?.lamp)save();drag=null}
function sweepLight(on){
 sweep=on;phase=0;dirty=true
 attr($('sweep'),on);$('sweep').textContent=on?'停止扫光':'扫光预览'
}
function lighting(){
 if(comparing)return liveLight
 const light=cfg.lighting
 return sweep?{...light,azimuth:light.azimuth+Math.sin(phase)*95}:light
}
function buildLighting(){
 $('lightLooks').replaceChildren();$('lightControls').replaceChildren()
 for(const [name,values] of Object.entries(lightingLooks)){
  const b=document.createElement('button')
  b.textContent=name
  b.onclick=()=>{cfg.lighting={...values};chooseOnline(false);buildLighting();save()}
  $('lightLooks').append(b)
 }
 controls($('lightControls'),lightFields,cfg.lighting,id=>{
  if(id==='mode')sweepLight(false)
  chooseOnline(false)
 })
}
$('sweep').onclick=()=>{
 chooseOnline(false)
 if(!sweep){
  if(at<rise)seek(shots.stand)
  cfg.lighting.mode=1;buildLighting();save()
 }
 sweepLight(!sweep)
}
const hand=handPanel({scheme,group,controls,tableFields,desk,save,change(){
 chooseOnline(false)
 if(at||playing||demo)seek(0)
 dirty=true
},fold(){
 if(hand.folded){gestures.clear();focus(0)}
 dirty=true
},zoom(on){
 if(at||demo)seek(0)
 focus(on?3:0)
 if(on)locate(.5,.89)
}})
// A folded hand has only a narrow visible lip, so extend its touch area upward.
optics.addEventListener('click',event=>{
 if(pane!=='hand'||!hand.folded||at||demo||playing)return
 const r=optics.getBoundingClientRect()
 if(r.bottom-event.clientY<=Math.max(44,r.height*scheme.desk.table.edge/100))hand.unfold()
})
const gestures=handInteraction(optics,()=>view,()=>pane==='hand'&&!at&&!demo&&!playing&&!hand.folded&&!optics.classList.contains('close'),()=>scheme.desk.table)
function rebuild(){
 $('musicParams').replaceChildren();buildScore();buildEffects();buildVisual();buildDesk();hand.build();buildLighting();buildStaging();sound.levels();chooseOnline(false)
}
const select=tabs(document.querySelector('.tabs'),next=>{
 if(pane==='hand'&&next!=='hand'){
  gestures.clear();hand.unfold()
  if(optics.classList.contains('close'))focus(0)
 }
 if(pane==='wave')wave.stop()
 if(pane==='lighting')sweepLight(false)
 $('lensReadout').hidden=!stageGroups[next]
 pane=next;position();$('panel').scrollTop=0
 if(next==='wave')wave.open()
 if(matchMedia('(max-width:739px), (max-width:1020px) and (orientation:portrait)').matches){
  const top=document.querySelector('.tabs').getBoundingClientRect().top
  const height=$('monitor').offsetHeight
  if(top<height)window.scrollBy(0,top-height-8)
 }
 $('reset').textContent=pane==='wave'?'还原此音效':'还原当前页'
})
$('reset').onclick=()=>{
 if(pane==='wave'){wave.reset();message('已还原此音效');return}
 if(extraGroups[pane]){
  const original=desk().table
  for(const group of extraGroups[pane])for(const [key] of groups[group])scheme.desk.table[key]=original[key]
  if(demo)updateEffect()
 }
 if(pane==='hand')hand.reset()
 if(stageGroups[pane])cfg.staging[pane]=stageDefaults(pane)
 if(pane==='units')cfg.figures=initial().figures
 if(pane==='lighting'){cfg.lighting=initial().lighting;sweepLight(false);focus(0)}
 if(pane==='table'){
  const original=desk().table
  for(const key of Object.values(tableGroups).flat())scheme.desk.table[key]=original[key]
 }
 if(pane==='props'){
  const original=desk().kit
  for(const [key] of Object.values(kitGroups).flat())scheme.desk.kit[key]=original[key]
  delete scheme.desk.kit.swatches
 }
 if(pane==='effects'){
  const {shop,battle,volume,fade,edits}=cfg.audio
  cfg.audio={...initial().audio,shop,battle,volume,fade,edits}
 }
 rebuild();save();view?.configure();message('已还原'+panels[pane])
}
for(const b of all('[data-go]'))b.onclick=()=>seek(b.dataset.go==='rise'?rise-.45:shots[b.dataset.go],b.dataset.go==='rise')
$('contact').onclick=()=>{if(view)seek(view.contact())}
$('replayHit').onclick=()=>{if(view)seek(view.contact()-.38,true)}
$('melee').onclick=()=>seek(opening+2.13)
$('compare').onclick=()=>chooseOnline(!comparing)
function pause(next=false){
 playing=next;previous=0
 $('play').textContent=playing?'Ⅱ 暂停':'▶ 播放'
}
let demo
function updateEffect(){
 const p=scheme.desk.table
 if(demo){
  demo.duration=demo.kind==='burn'?p.burnTime:p.giftHold+p.giftFlight+p.giftBeat*2
  demo.elapsed=demo.progress*demo.duration
 }
 $('fxTime').value=demo?.progress??0
 $('fxName').textContent=!demo?'特效进度':demo.kind==='burn'?'烧牌':'赠牌'
 $('fxSeconds').textContent=(demo?.elapsed??0).toFixed(2)+' s'
 $('fxPause').textContent=demo?.running?'暂停':'继续'
 $('fxPause').disabled=!demo||demo.progress>=1
 dirty=true
}
function startEffect(kind){
 seek(0);chooseOnline(false)
 demo={kind,progress:0,running:true}
 updateEffect()
}
$('demoBurn').onclick=()=>startEffect('burn')
$('demoGift').onclick=()=>startEffect('gift')
$('fxPause').onclick=()=>{demo.running=!demo.running;updateEffect()}
$('fxTime').oninput=e=>{
 const progress=e.target.valueAsNumber
 if(!demo)startEffect('burn')
 demo.progress=progress;demo.running=false;updateEffect()
}
function position(){
 optics.classList.toggle('move-wallet',pane==='wallet'&&!at)
 optics.classList.toggle('move-light',pane==='overhead'&&at>=rise)
 const slot=at===0?'shop':at<rise?'reveal':at<opening-.25?'rise':at<opening?'stand':'fight'
 for(const el of all('[data-shot]'))el.classList.toggle('selected',el.dataset.shot===slot)
 $('clock').value=at;$('clockText').textContent=at.toFixed(1)+' s'
}
function seek(t,play=false){
 if(demo){demo=null;updateEffect()}
 gestures.clear();hand.unfold()
 if(t<rise||pane==='hand')focus(0)
 at=Math.max(0,Math.min(t,end));dirty=true;track=null
 pause(play);position();syncSong()
}
$('clock').oninput=e=>seek(e.target.valueAsNumber)
$('restart').onclick=()=>seek(0,true)
$('play').onclick=()=>{if(playing)pause();else seek(at>=end?0:at,true)}
for(const btn of all('[data-shot]'))btn.onclick=()=>seek(shots[btn.dataset.shot])
$('expand').onclick=()=>{
 const big=$('monitor').classList.toggle('big')
 $('expand').textContent=big?'退出':'放大'
 dirty=true
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('dialog').open){
  if(optics.classList.contains('close'))focus(0)
  else if($('monitor').classList.contains('big'))$('expand').click()
 }
 if(e.code==='Space'&&!$('dialog').open&&!e.target.closest('input,button,select,textarea')){e.preventDefault();$('play').click()}
})
function prepare(){
 updateGuide()
 if(!view)return
 end=view.prepare(Number($('count').value),boost)
 $('clock').max=end;seek(Math.min(at,end))
}
$('count').onchange=prepare
function showConfig(){
 $('problem').textContent='';$('json').value=JSON.stringify(scheme)
 $('dialog').showModal();$('json').select()
}
$('file').onclick=showConfig
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(JSON.stringify(scheme));message('已复制完整工坊方案')}catch{showConfig()}
}
$('download').onclick=()=>{
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([JSON.stringify(scheme,null,2)],{type:'application/json'}));link.download='ROLLBOUND-Workshop.json';link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
$('import').onclick=()=>{
 try{
  const patch=importScheme($('json').value)
  Object.assign(scheme,patch)
  align(scheme,patch.desk&&!patch.mix?'desk':'mix')
  cfg=scheme.mix
  wave.stop();sweepLight(false);retime(scheme.desk.table)
  rebuild();view?.configure();prepare()
  if(pane==='wave')wave.open()
  try{writeParts(scheme)}catch{message('已载入，未能保存到本机');$('dialog').close();return}
  $('dialog').close();message('已载入方案')
 }
 catch(e){$('problem').textContent=e instanceof SyntaxError?'JSON 格式有误':e.message}
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){pause();sound.silence();track=null;syncSong()}
 previous=0
})
new ResizeObserver(()=>{dirty=true}).observe($('scene'))
const renderFrame=workshopFrame(frame)
function frame(ms){
 const dt=previous?Math.max(0,Math.min(.12,(ms-previous)/1000)):0
 previous=ms
 if(playing){
  const old=isBattle()
  at+=dt*Number($('speed').value)
  if(at>=end){
   if($('loop').checked)at=opening-.16
   else{at=end;pause()}
  }
  if(isBattle()!==old){track=null;syncSong()}
  position()
 }
 if(demo?.running){
  demo.progress=Math.min(1,demo.progress+dt*Number($('speed').value)/demo.duration)
  if(demo.progress>=1)demo.running=false
  updateEffect()
 }
 if(view.fanStep(dt,hand.folded))dirty=true
 if(sweep){phase+=dt*1.35;dirty=true}
 if(playing||dirty){
  dirty=false
  const info=view.render(at,comparing?live:cfg.figures,playing,demo,$('walletFunds').valueAsNumber)
  if(info){
   end=info.end;$('clock').max=end
   if(at>end)seek(end)
   const line=at<rise?'起身时开始调整战斗镜头':[
    (comparing?'线上':'预览')+' · 在场 '+info.count+' 人','设定俯角 '+info.angle.toFixed(1)+'°',
    '距离 '+info.dolly.toFixed(1),'命中光源 '+info.lights
   ].join('　')
   if($('lensReadout').textContent!==line)$('lensReadout').textContent=line
  }
 }
 requestAnimationFrame(renderFrame)
}
rebuild();position()
stage($('table-world'),$('table-hud'),$('table-overlay'),id=>sound.hit(id),()=>{dirty=true},scheme,lighting).then(model=>{
 view=model;view.configure(comparing);prepare()
 if(start==='impact')seek(view.contact())
 $('loading').hidden=true
 requestAnimationFrame(renderFrame)
}).catch(failed)
