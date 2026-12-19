import './style.css'
import groundURL from '../src/view/pixel/battle-ground.png'
import cavernURL from '../src/view/pixel/cavern.png'
import {openingProjection,ARENA_APPROACH_MS} from '../src/battle/presentation.ts'
const $=id=>document.getElementById(id), pad=n=>String(n+1).padStart(2,'0')
const themes=[
 ['苔绿营地','#94b954','#f5ca66',[29,0,2,23,1]],
 ['蘑菇幽林','#639864','#ee9198',[6,4,5,0,2]],
 ['溪水石岸','#399ca7','#73dcf5',[27,1,0,0,2]],
 ['霜雪冰窟','#77a9e0','#c4f7ff',[9,18,19,1,9]],
 ['琥珀驿站','#da893e','#ffdf7c',[24,23,26,25,8]],
 ['珍珠潮池','#346fa8','#55edd9',[14,16,15,17,14]],
 ['荒原商道','#cc814a','#ffd898',[13,25,24,23,1]],
 ['深晶矿坑','#5940a6','#66d6ff',[7,9,18,8,28]],
 ['熔岩裂谷','#b83325','#ff912b',[11,10,13,12,22]]
]
const defaults=[0,6,10,20,19,14,25,26,30]
const key='rollbound.scenery.1',history=[],W=960,H=504,canvas=$('land'),ctx=canvas.getContext('2d')
const image=url=>{const im=new Image();im.src=url;return im}
const ground=image(groundURL),cavern=image(cavernURL)
const army=['guard','ivoryHussar','archer','wizard','templar','woodlandArbalist','orc','armoredOrc','bone','orcRider','orc','warlock'].map(k=>['idle','walk'].map(a=>image('./art/'+k+'-'+a+'.png')))
const button=(id,label,active=false)=>`<button id="${id}" class="${active?'active':''}">${label}</button>`
const on=(id,fn)=>$(id).onclick=fn
const hit=(el,fn)=>$(el).querySelectorAll('button').forEach((b,i)=>b.onclick=()=>fn(i))
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x))
const state=()=>JSON.stringify({version:'RB1',rounds})
let scenes,props,credits,rounds,index=0,shop=false,selected=-1,filter=0,noticeTimer
let fold=true
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,last=0,pan=0,rush=-1,showUnits=true,showUI=true,phase=0
const current=()=>rounds[index], scene=()=>scenes[current().scene], object=()=>current().items[selected]
function decor(id,x=14,y=57,size=14){return {id,x,y,size,flip:false,opacity:100}}
function theme(id){
 const [name,tint,light,items]=themes[id]
 const pos=[[8,65,12],[15,76,8],[4,10,7],[88,66,8],[4,80,7]]
 return {theme:id,tint,light,mix:46,glow:36,ambient:93,sat:110,items:items.map((v,i)=>decor(v,...pos[i]))}
}
function preset(i){
 const scene=defaults[i],p=[0,1,2,4,5,3,7,8,8][i]
 return {scene,depth:65,speed:55,horizon:45,zoom:100,brightness:90,saturation:96,groundColor:themes[p][1],groundMix:40,layer:[],...theme(p)}
}
function note(t){$('toast').textContent=t;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('toast').textContent='',2600)}
function save(){
 try{localStorage.setItem(key,state());$('saved').textContent='✓ 已保存到本机'}catch{$('saved').textContent='本机保存不可用';note('请复制方案备份')}
 $('undo').disabled=!history.length
}
function before(){
 history.push([state(),index,shop]);if(history.length>70)history.shift()
}
function edit(fn){before();fn();save();render()}
function unpack(text){
 const val=JSON.parse(text.slice(text.indexOf('{'),text.lastIndexOf('}')+1))
 const test=b=>{if(!b)throw Error('无效方案')}
 test(val.version==='RB1'&&Array.isArray(val.rounds)&&val.rounds.length===9)
 test(new Set(val.rounds.map(v=>v.scene)).size===9)
 function clean(raw,model){
  return Object.fromEntries(Object.entries(model).map(([k,v])=>{
   const t=raw[k]
   if(Array.isArray(v))test(Array.isArray(t))
   else if(typeof v==='number')test(Number.isInteger(t)&&t>=0&&t<=200)
   else if(typeof v==='boolean')test(typeof t==='boolean')
   else test(typeof t==='string'&&/^#[0-9a-f]{6}$/i.test(t))
   return [k,t]
  }))
 }
 return val.rounds.map((raw,i)=>{
  const v=clean(raw,preset(i))
  test(scenes[v.scene]&&themes[v.theme]&&v.items.length<=40&&v.horizon>=20&&v.horizon<=85&&v.zoom>=100)
  v.layer=v.layer.map(n=>{test(n===null||Number.isInteger(n)&&n>=0&&n<=150);return n})
  v.items=v.items.map(o=>{const x=clean(o,decor(0));test(props[x.id]&&x.x<=100&&x.y<=100);return x})
  return v
 })
}
function tile(c,img,w,h,y,dx,repeat=1){
 const width=w/repeat,offset=Math.round(dx%(width*2))
 for(let i=-3;i<repeat+3;i++){
  const x=Math.round(i*width)+offset
  if(x+width<0||x>=w)continue
  c.save();c.translate(x+(i%2?Math.ceil(width):0),y);if(i%2)c.scale(-1,1)
  c.drawImage(img,0,0,Math.ceil(width),Math.ceil(h));c.restore()
 }
}
const rate=(i,len)=>Math.round(8+78*i/Math.max(1,len-1))
function landscape(c,id,offset=0,v){
 const {width:w,height:h}=c.canvas,imgs=scenes[id].layers
 c.imageSmoothingEnabled=false;c.fillStyle=['#abc6cc','#685385','#625955'][id===15?0:id===23?2:1];c.fillRect(0,0,w,h)
 const z=(v?.zoom||100)/100
 imgs.forEach((im,i)=>{
  const speed=v?.layer[i]??rate(i,imgs.length)
  const shift=offset*speed/100
  const n=im.width/im.height<.98&&![15,23,24].includes(id)?Math.max(2,Math.round(1.7*im.height/im.width)):1
  const hh=v?Math.round(h*(v.horizon/100+.24)*z):h
  c.save();c.translate((1-z)*w/2,0)
  const layerH=id===29&&im.height<224?Math.round(hh*im.height/224):hh
  tile(c,im,w*z,layerH,hh-layerH+Math.min(0,Math.round(hh*(1/z-1)*.51)),shift,n)
  c.restore()
 })
}
function thumb(id,label,active,badge=''){
 return `<button class="thumb ${active?'active':''}"><canvas width="240" height="112" data-bg="${id}"></canvas><strong>${label}</strong>${badge?`<i class="mark">${badge}</i>`:''}<span>${scenes[id].name}</span></button>`
}
function drawThumbs(root){
 $(root).querySelectorAll('canvas').forEach(el=>landscape(el.getContext('2d'),Number(el.dataset.bg)))
}
function route(){
 $('route').innerHTML=rounds.map((r,i)=>thumb(r.scene,'第 '+(i+1)+' 战',index===i)).join('')
 drawThumbs('route')
 hit('route',i=>{index=i;selected=-1;render();$('route').children[i].scrollIntoView({block:'nearest',inline:'nearest'})})
}
function choose(id){
 if(id===current().scene)return
 const other=rounds.findIndex(r=>r.scene===id)
 edit(()=>{
  const layers=other<0?[]:rounds[other].layer
  if(other>=0){rounds[other].scene=current().scene;rounds[other].layer=current().layer;note('已与第 '+(other+1)+' 战交换背景')}
  current().scene=id;current().layer=layers
 })
 if($('stage').getBoundingClientRect().bottom<120)$('stage').scrollIntoView({block:'center'})
}
function gallery(){
 const groups=['全部','林野','山川','海岸','荒漠','地下','城镇']
 $('catalogTitle').textContent=shop?'营地装饰 · '+props.length:'分层背景 · '+scenes.length
 $('tip').textContent=shop?'点击添加，可在画面里拖动。重复点击可放置多件。':'右上角标注已使用的场次。选择已用场景会互换两场背景。'
 $('gallery').className=shop?'props':''
 $('tabs').innerHTML=shop?'':groups.map((t,i)=>button('tab'+i,t,filter===i)).join('')
 hit('tabs',i=>{filter=i;gallery()})
 if(shop){
  $('gallery').innerHTML=props.map((p,i)=>`<button class="prop"><img src="${p.img}" alt="">D${pad(i)} ${p.name}</button>`).join('')
  hit('gallery',i=>{add(decor(i,12,57));if($('stage').getBoundingClientRect().bottom<120)$('stage').scrollIntoView({block:'center'})})
 }else{
  const ids=scenes.map((_,i)=>i).filter(i=>!filter||[10,16,22,24,28,31].findIndex(n=>i<n)+1===filter)
  $('gallery').innerHTML=ids.map(id=>{
   const u=rounds.findIndex(r=>r.scene===id)
   return thumb(id,'B'+pad(id),id===current().scene,u<0?'':'第 '+(u+1)+' 战')
  }).join('')
  drawThumbs('gallery');hit('gallery',i=>choose(ids[i]))
 }
}
function add(o){
 if(current().items.length>=40)return note('每场最多放置 40 件')
 edit(()=>{selected=current().items.push(o)-1})
}
function slider(k,label,min,max,val,suffix='%'){
 return `<label class="row">${label}<input type="range" min="${min}" max="${max}" value="${val}" data-key="${k}" data-unit="${suffix}"><output>${val}${suffix}</output></label>`
}
function color(k,name){return `<label class="row">${name}<input type="color" data-key="${k}" value="${current()[k]}"><small>自选</small></label>`}
function panel(){
 const r=current(),item=object(),s=scene(),range=(k,t,min,max)=>slider(k,t,min,max,r[k])
 $('inspector').textContent='第 '+(index+1)+' 战 · '+(shop?'营地布置':'战斗布景')
 $('panel').innerHTML=shop?`
 <p>套用整组配色和装饰，也可以单独调色。</p>
 <div class="palette" id="themes">${themes.map(([name,a,b],i)=>button('p'+i,`<i style="background:linear-gradient(90deg,${a} 65%,${b} 65%)"></i>${name}`,i===r.theme)).join('')}</div>
 <fieldset><h3>商店光色</h3>${color('tint','环境色')}${range('mix','染色',0,100)}${color('light','光源色')}${range('glow','辉光',0,100)}${range('ambient','明度',35,155)}${range('sat','饱和度',0,180)}</fieldset>
 <fieldset><h3>装饰 · ${r.items.length} 件</h3><div class="ops"><select id="pick" aria-label="选择装饰"><option value="-1">选择画面中的装饰</option>${r.items.map((o,i)=>`<option value="${i}" ${i===selected?'selected':''}>${i+1} · ${props[o.id].name}</option>`).join('')}</select><button id="clear">全部移除</button></div>
 ${item?`${slider('x','水平',0,100,item.x)}${slider('y','垂直',0,100,item.y)}${slider('size','宽度',3,55,item.size)}${slider('opacity','不透明度',10,100,item.opacity)}
 <div class="ops">${button('flip','翻转',item.flip)}<button id="copy">复制</button><button id="front">置顶</button><button id="delete">移除</button></div>`:'<p>拖动装饰调整位置。下方素材库可添加更多。</p>'}</fieldset>`:
 `<div class="ops"><select id="choice" aria-label="切换战斗背景">${scenes.map((b,i)=>`<option value="${i}" ${r.scene===i?'selected':''}>B${pad(i)}　${b.name}</option>`).join('')}</select></div>
 <p>${s.layers.length} 层 · ${credits[s.key].author} · <a href="https://opengameart.org/content/${s.key}" target="_blank" rel="noopener">${credits[s.key].license} ↗</a></p>
 <fieldset><h3>镜头与构图</h3>${range('depth','视差幅度',0,150)}${range('speed','巡览速度',0,150)}${range('horizon','地平线',28,77)}${range('zoom','背景缩放',100,160)}</fieldset>
 <fieldset><h3>战场配色</h3>${range('brightness','背景亮度',25,155)}${range('saturation','饱和度',0,180)}${color('groundColor','地面色')}${range('groundMix','地面染色',0,95)}</fieldset>
 <fieldset><h3>分层移动比例 · 从远到近</h3>${s.layers.map((_,i)=>slider('L'+i,'第 '+(i+1)+' 层',0,150,r.layer[i]??rate(i,s.layers.length))).join('')}</fieldset>`
 if(shop){
  const match=document.createElement('button')
  match.textContent='套用「'+s.name+'」推荐搭配'
  match.style.cssText='width:100%;margin-top:10px;color:var(--gold)'
  match.onclick=()=>edit(()=>{Object.assign(r,theme(s.preset));selected=-1})
  $('themes').after(match)
  hit('themes',i=>edit(()=>{Object.assign(r,theme(i));selected=-1}))
  $('pick').onchange=e=>{selected=+e.target.value;panel();objects()}
  on('clear',()=>edit(()=>{r.items=[];selected=-1}))
  if(item){
   const src=props[item.id].key
   const anchor=document.createElement('a')
   anchor.href='https://opengameart.org/content/'+src;anchor.target='_blank';anchor.rel='noopener'
   anchor.textContent=credits[src].author+' · '+credits[src].license+' ↗'
   $('panel').append(anchor)
   on('flip',()=>edit(()=>item.flip=!item.flip))
   on('copy',()=>add({...item,x:(item.x+8)%99}))
   on('front',()=>edit(()=>{r.items.splice(selected,1);selected=r.items.push(item)-1}))
   on('delete',()=>edit(()=>{r.items.splice(selected,1);selected=-1}))
  }
 }else $('choice').onchange=e=>choose(+e.target.value)
 $('panel').querySelectorAll('input').forEach(el=>{
  let started=false
  el.onchange=()=>{started=false}
  el.oninput=()=>{
   if(!started){before();started=true}
   const k=el.dataset.key,val=el.type==='color'?el.value:+el.value
   if(k[0]==='L')r.layer[+k.slice(1)]=val
   else if(['x','y','size','opacity'].includes(k)){item[k]=val;position($(objId(selected)),item)}
   else r[k]=val
   if(el.type==='range')el.nextElementSibling.textContent=val+el.dataset.unit
   save();paint()
  }
 })
}
const objId=i=>'decor'+i
function position(el,o){
 el.style.cssText=`left:${o.x}%;top:${o.y}%;width:${o.size}%;opacity:${o.opacity/100};transform:translate(-50%,-50%) scaleX(${o.flip?-1:1})`
}
function objects(){
 $('objects').replaceChildren()
 if(!shop)return
 current().items.forEach((o,i)=>{
  const el=image(props[o.id].img)
  el.id=objId(i);el.alt=props[o.id].name;el.draggable=false
  el.className='obj'+(selected===i?' selected':'')
  position(el,o);$('objects').append(el)
  el.onpointerdown=e=>{
   e.preventDefault();e.stopPropagation()
   $(objId(selected))?.classList.remove('selected');selected=i;el.classList.add('selected')
   const rect=$('stage').getBoundingClientRect(),x=o.x,y=o.y
   let moved=false
   el.setPointerCapture(e.pointerId)
   el.onpointermove=t=>{
    if(!moved){before();moved=true}
    o.x=clamp(Math.round(x+100*(t.clientX-e.clientX)/rect.width),0,100)
    o.y=clamp(Math.round(y+100*(t.clientY-e.clientY)/rect.height),0,100)
    position(el,o)
   }
   el.onlostpointercapture=()=>{el.onpointermove=null;panel();save()}
  }
 })
}
function render(){
 const r=current()
 $('name').textContent=shop?themes[r.theme][0]:'B'+pad(r.scene)+' · '+scene().name
 $('battle').classList.toggle('active',!shop);$('shop').classList.toggle('active',shop)
 $('ui').hidden=!shop||!showUI
 $('fold').hidden=!shop||!showUI
 $('fold').textContent=fold?'展开手牌':'收起手牌'
 if(shop)$('ui').contentWindow.postMessage({round:index,fold},location.origin)
 $('toggle').textContent=shop?(showUI?'隐藏界面':'显示界面'):(showUnits?'隐藏棋子':'显示棋子')
 $('scrub').hidden=$('rush').hidden=shop
 $('play').textContent=playing?'暂停':'播放'
 $('undo').disabled=!history.length
 route();panel();objects();gallery();paint()
}
const buffer=document.createElement('canvas')
buffer.width=W;buffer.height=H
const b=buffer.getContext('2d')
function company(proj){
 for(let i=0;i<12;i++){
  const side=+(i>=6),j=i%6,y=H*(current().horizon/100+(1-current().horizon/100)*(.25+.24*Math.floor(j/2)))
  const d=(j%2)*112+(j%3)*18
  let x=side?W*.63+d:W*.37-d
  if(proj)x=proj.worldX(x,side)-proj.camera+W/2
  if(x<-70||x>W+70)continue
  const im=army[i][proj?1:0],sz=i===1||i===9?2.6:2.25
  const frame=Math.floor(time/(proj?78:140)+j)%Math.round(im.width/80)
  ctx.save();ctx.translate(Math.round(x),Math.round(y));if(side)ctx.scale(-1,1)
  ctx.fillStyle='#140d2170';ctx.fillRect(-24,-5,48,7)
  ctx.drawImage(im,frame*80,0,80,64,-40*sz,-54*sz,80*sz,64*sz)
  const bar=i===1||i===9?-98:-63
  ctx.fillStyle='#191723';ctx.fillRect(-22,bar,44,9);ctx.fillStyle=side?'#ff6652':'#83e067';ctx.fillRect(-20,bar+2,38-j,5);ctx.restore()
 }
}
function paint(){
 const r=current()
 ctx.imageSmoothingEnabled=b.imageSmoothingEnabled=false
 if(shop){
  ctx.filter=`brightness(${r.ambient}%) saturate(${r.sat}%)`;ctx.drawImage(cavern,0,0,W,H);ctx.filter='none'
  ctx.globalCompositeOperation='color';ctx.globalAlpha=r.mix/100;ctx.fillStyle=r.tint;ctx.fillRect(0,0,W,H)
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=r.mix/410;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1
  ctx.globalCompositeOperation='screen'
  for(const x of [W*.12,W*.87]){
   const g=ctx.createRadialGradient(x,235,0,x,235,320);g.addColorStop(0,r.light);g.addColorStop(1,r.light+'00')
   ctx.globalAlpha=r.glow/130;ctx.fillStyle=g;ctx.fillRect(0,0,W,H)
  }
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
  return
 }
 const projection=rush>=0?openingProjection(W,W*.25,rush):null
 const dx=(projection?projection.groundOffset:pan*W*.19)*r.depth/100
 landscape(b,r.scene,dx,r)
 ctx.filter=`brightness(${r.brightness}%) saturate(${r.saturation}%)`
 ctx.drawImage(buffer,0,0);ctx.filter='none'
 const y=Math.round(H*r.horizon/100)
 b.clearRect(0,0,W,H);tile(b,ground,W,H-y,y,dx)
 b.globalCompositeOperation='source-atop';b.fillStyle=r.groundColor;b.globalAlpha=r.groundMix/140;b.fillRect(0,y,W,H-y)
 b.globalAlpha=1;b.globalCompositeOperation='source-over'
 ctx.drawImage(buffer,0,0)
 if(showUnits)company(projection)
}
function frame(ms){
 const dt=Math.min(80,ms-last)
 if(dt>=32){
  last=ms
  if(playing){
   time+=dt
   if(shop){
    current().items.forEach((o,i)=>{
     const frames=props[o.id].frames
     if(frames){const el=$(objId(i)),url=frames[Math.floor(time/(o.id===22?85:155))%frames.length];if(el.src!==url)el.src=url}
    })
   }else{
    if(rush>=0){rush+=dt/ARENA_APPROACH_MS;if(rush>=1){rush=-1;phase=0;pan=0}}
    else{phase+=dt*current().speed/105000;pan=Math.sin(phase)}
    $('scrub').value=pan*100;paint()
   }
  }
 }
 requestAnimationFrame(frame)
}
function dialog(title,body){
 $('dialogTitle').textContent=title;$('content').innerHTML=body
 document.querySelector('dialog').showModal();document.querySelector('dialog').scrollTop=0
}
function showCredits(){
 const links={'CC0':'https://creativecommons.org/publicdomain/zero/1.0/','CC-BY 3.0':'https://creativecommons.org/licenses/by/3.0/','CC-BY 4.0':'https://creativecommons.org/licenses/by/4.0/','OGA-BY 3.0':'https://opengameart.org/content/oga-by-30-faq'}
 dialog('素材与授权',`<p>来源均为 OpenGameArt。编号 B 对应战斗背景，D 对应商店装饰。预览做了缩放、裁切、WebP 转换、镜像平铺和实时调色。原作按各自许可使用。游戏界面、角色和地面沿用 ROLLBOUND。</p>`+
 Object.entries(credits).map(([k,{author,title,license}])=>{
  const ids=[...scenes.map((v,i)=>v.key===k?'B'+pad(i):''),...props.map((v,i)=>v.key===k?'D'+pad(i):'')].filter(Boolean)
  return `<div class="source"><small>${ids.join(' · ')}</small><br><a target="_blank" rel="noopener" href="https://opengameart.org/content/${k}">${title}</a><br>${author}　<a target="_blank" rel="noopener" href="${links[license]}">${license}</a></div>`
 }).join(''))
}
function wire(){
 on('shop',()=>{shop=true;rush=-1;render()});on('battle',()=>{shop=false;render()})
 on('credits',showCredits)
 on('close',()=>document.querySelector('dialog').close())
 on('play',()=>{playing=!playing;$('play').textContent=playing?'暂停':'播放'})
 on('rush',()=>{rush=0;playing=true;showUnits=true;render()})
 on('fold',()=>{fold=!fold;render()})
 $('ui').onload=()=>{if(shop)$('ui').contentWindow.postMessage({round:index,fold},location.origin)}
 on('toggle',()=>{if(shop)showUI=!showUI;else showUnits=!showUnits;render()})
 $('scrub').oninput=e=>{playing=false;rush=-1;pan=e.target.value/100;phase=Math.asin(pan);$('play').textContent='播放';paint()}
 $('stage').onpointerdown=e=>{if(shop&&e.target!==$('exit')){selected=-1;panel();objects()}}
 on('full',()=>document.body.classList.add('zoom'));on('exit',()=>document.body.classList.remove('zoom'))
 document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('zoom')})
 on('undo',()=>{
  if(!history.length)return
  const [prev,i,mode]=history.pop()
  rounds=unpack(prev);index=i;shop=mode;selected=-1;save();render()
 })
 on('reset',()=>edit(()=>{
  const orig=preset(index),other=rounds.findIndex(r=>r.scene===orig.scene)
  if(other>=0&&other!==index){rounds[other].scene=current().scene;rounds[other].layer=current().layer}
  rounds[index]=orig;selected=-1
 }))
 on('share',()=>{
  const text=state()
  dialog('九场远征方案',`<p>把下方整段配置发给我，即可按你选定的背景、调色和装饰继续制作。也可以下载文件，稍后重新导入。</p><textarea id="data" readonly></textarea><div class="ops"><button id="copyData" class="gold">复制配置</button><button id="download">下载 JSON</button><small id="status"></small></div>`)
  $('data').value=text
  on('copyData',async()=>{
   try{await navigator.clipboard.writeText(text);$('status').textContent='已复制，可以粘贴到对话'}
   catch{$('data').select();$('status').textContent=document.execCommand('copy')?'已复制':'请长按复制选中文字'}
  })
  on('download',()=>{
   const a=document.createElement('a');a.download='ROLLBOUND-route.json';a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
  })
  $('copyData').click()
 })
 on('import',()=>{
  dialog('导入九场方案','<p>粘贴之前复制的配置，或选择导出的 JSON。</p><textarea id="data" placeholder="粘贴配置"></textarea><div class="ops"><input id="file" type="file" accept=".json"><button class="gold" id="apply">载入方案</button></div><p id="error"></p>')
  $('file').onchange=async e=>{if(e.target.files[0])$('data').value=await e.target.files[0].text()}
  on('apply',()=>{
   try{const next=unpack($('data').value);edit(()=>{rounds=next;selected=-1});document.querySelector('dialog').close();note('已载入 9 场布景')}
   catch{$('error').textContent='无法读取，请检查是否为完整的九场方案。'}
  })
 })
 new ResizeObserver(()=>{$('ui').style.transform='scale('+$('stage').clientWidth/1200+')'}).observe($('stage'))
}
async function init(){
 ;[scenes,props,credits]=await Promise.all(['scenes','props','credits'].map(n=>fetch('./expedition/'+n+'.json').then(r=>r.json())))
 scenes.forEach(s=>s.layers=s.layers.map(image))
 await Promise.all([ground,cavern,...army.flat(),...scenes.flatMap(s=>s.layers)].map(im=>im.decode()))
 rounds=defaults.map((_,i)=>preset(i))
 try{const old=localStorage.getItem(key);if(old)rounds=unpack(old)}catch{note('未能恢复上次布景，已打开示例')}
 wire();render();requestAnimationFrame(frame)
}
init().catch(e=>{console.error(e);note('素材加载失败，请刷新页面')})
