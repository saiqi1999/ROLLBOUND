import publishedMix from '../../src/tabletop/mix.json' with {type:'json'}
import {giltFinish} from '../../src/view/gilt-style.js'
import {units,unitGrade,unitEffectText} from '../../src/data.ts'
import {magicTags} from '../../src/magic-tags.ts'
import {formatStat,scaledHealth} from '../../src/health.ts'
import {currentAttack,maxHealth} from '../../src/battle/unit-state.ts'
import {expeditionProgress} from '../../src/expedition.ts'
import {height,parchment,line,polygon,ellipse,illuminate} from './parchment.js'
import {star,mark,crest,margins,wilderness} from './engraving.js'

const outcomes={win:'胜利',loss:'失败',draw:'平局'}
const searchChoices={search:['lancer','archer','medic'],tags:['double','lifesteal','shield']}
const metrics=[['对手阵容',null],['有效输出','damageDealt'],['承担伤害','damageTaken'],['攻击次数','attacks']]
const percent=value=>value*100+'%'
const face='"Kaiti SC","STKaiti","KaiTi","Songti SC","Noto Serif CJK SC",serif'

function print(page,art,clip,state,q){
 const c=page.getContext('2d'),w=page.width,mid=w/2,actions=[]
 const {ink,base,trim}=q,{screen}=state
 const roster=clip.first.units.filter(u=>!u.side)
 c.textBaseline='middle'
 c.imageSmoothingEnabled=false
 function text(str,x,y,size,color=ink,align='center',limit=w){
  c.font='bold '+size+'px '+face
  c.textAlign=align;c.fillStyle=color;c.fillText(str,x,y,limit)
 }
 function lineAt(y,left=89,right=w-89){
  line(c,left,y,right,y,ink,2)
  for(const x of [left,right])star(c,x,y,10,ink)
 }
 function heading(str,sub){
  const span=str.length*29
  text(str,mid,145,59)
  lineAt(145,104,mid-span-25);lineAt(145,mid+span+25,w-104)
  if(sub)text(sub,mid,208,30,trim)
 }
 function action(label,x,y,width,h,cmd,value){
  actions.push({label,cmd,value,style:{left:percent((x-width/2)/w),top:percent((y-h/2)/height),width:percent(width/w),height:percent(h/height)}})
 }
 function button(label,x,y,width,cmd,value,primary=false){
  const edge=width/2
  const outline=(i,color)=>{
   const a=edge-i,b=32-i
   polygon(c,[x-a,y,x-a+13,y-b,x+a-13,y-b,x+a,y,x+a-13,y+b,x-a+13,y+b],color)
  }
  outline(0,primary?trim:ink)
  outline(3,base)
  outline(6,primary?trim:base+'cc')
  for(const d of [-1,1])star(c,x+d*(edge-24),y,7,primary?base:ink)
  text(label,x,y,31,primary?'#ffedc4':ink,'center',width-60)
  action(label,x,y,width,68,cmd,value)
 }
 function portrait(kind,x,y,d,flip=false){
  const frame=art.frames[kind],{mid,bottom,w,h}=frame.bounds
  const [u,v]=frame.idle[0],r=art.roster
  const l=Math.max(0,Math.floor(mid-w/2)-2),t=Math.max(0,bottom-h-2)
  const sw=Math.min(80-l,w+5),sh=Math.min(64-t,h+4),scale=d/Math.max(sw,sh)
  c.save();c.translate(x,y);if(flip)c.scale(-1,1)
  c.drawImage(r,Math.round(u*r.width-.5)+l,Math.round(v*r.height-.5)+t,sw,sh,-sw*scale/2,-sh*scale/2,sw*scale,sh*scale)
  c.restore()
 }
 function stats(u,x,y){
  text('攻 '+formatStat(currentAttack(u)),x,y,26,ink,'left',95)
  text('血 '+formatStat(maxHealth(u)),x+110,y,26,trim,'left',110)
 }
 function paginate(total,n){
  const pages=Math.max(1,Math.ceil(total/n)),current=Math.min(state.page,pages-1)
  if(pages>1){
   button('上页',mid-135,616,132,'page',(current+pages-1)%pages)
   text((current+1)+' / '+pages,mid,616,29)
   button('下页',mid+135,616,132,'page',(current+1)%pages)
  }
  return current*n
 }
 function report(){
  const label=outcomes[screen]
  const {trophies,hearts}=expeditionProgress(['胜利','失败','胜利',label])
  margins(c,q,w)
  crest(c,q,mid,186,screen)
  text(label[0],mid-66,330,118,screen==='loss'?trim:ink)
  text(label[1],mid+66,330,118,screen==='loss'?trim:ink)
  for(const d of [-1,1]){
   const x=mid+d*236
   lineAt(332,x-69,x+69)
   star(c,x,332,17,ink)
  }
  text('第 四 战',mid,411,30,trim)
  for(let i=0;i<10;i++){
   const x=mid+(i-4.5)*56+(i<7?-8:8),filled=i<7?i<trophies:i>=7+hearts
   mark(c,i<7?'win':'loss',x,470,48,filled?(i<7?ink:trim):ink+'43',base)
  }
  line(c,mid+112,449,mid+112,490,ink,2)
  text('获得移除标签 × 1',mid,537,31,trim)
  button('回看对局',mid-229,617,218,'replay')
  button('继续',mid,617,220,'shop',null,true)
  button('战斗统计',mid+229,617,218,'screen','stats')
  return label+'，奖杯 '+trophies+'，剩余生命 '+hearts
 }
 function ledger(){
  heading('战斗统计')
  const key=metrics[state.metric][1]
  metrics.forEach(([label],i)=>button(label,mid+(i-1.5)*235,225,218,'metric',i,i===state.metric))
  const sides=key?clip.teams.map(rows=>rows.slice().sort((a,b)=>b[key]-a[key])):
   [0,1].map(side=>clip.first.units.filter(u=>u.side===side).map(unit=>({unit})))
  const max=Math.max(1,...sides.flat().map(o=>o[key]??0))
  const offset=paginate(Math.max(...sides.map(t=>t.length)),4)
  line(c,mid,282,mid,554,ink+'88')
  for(const [i,rows] of sides.entries()){
   const x=i?mid+38:106
   text(i?'对手':'我方',x+231,297,32,i?trim:ink)
   lineAt(324,x,x+458)
   rows.slice(offset,offset+4).forEach((item,j)=>{
    const y=355+j*57,u=item.unit
    portrait(u.kind,x+23,y,51,!!i)
    text(units[u.kind].name,x+61,y,28,ink,'left',171)
    if(key){
     const length=item[key]/max
     c.fillStyle=ink+'26';c.fillRect(x+236,y-7,139,14)
     c.fillStyle=i?trim:ink;c.fillRect(x+236,y-7,139*length,14)
     text(formatStat(item[key]),x+456,y,26,ink,'right',78)
    }else stats(u,x+238,y)
   })
  }
  lineAt(561,109,w-109)
  button('返回战报',w-227,616,220,'screen',state.result,true)
  return '战斗统计 · '+metrics[state.metric][0]
 }
 function search(){
  const tags=screen==='tags',title=tags?'搜寻标签':'搜寻人类'
  const options=searchChoices[screen]
  heading(title)
  options.forEach((id,i)=>{
   const {name,atk,hp}=tags?magicTags[id]:units[id]
   const grade=tags?magicTags[id].grade:unitGrade(id)
   const desc=tags?magicTags[id].text:unitEffectText(id)
   const picked=state.choice===i,x=mid+(i-1)*336,y=400+(i===1?-7:4)-(picked?15:0)
   c.save();c.translate(x,y);c.rotate((i-1)*.038)
   c.shadowColor='#1c0c08b0';c.shadowBlur=12;c.shadowOffsetX=5;c.shadowOffsetY=10
   c.fillStyle=base;c.fillRect(-154,-188,308,376)
   c.shadowColor='transparent'
   const g=c.createLinearGradient(-154,-110,154,174)
   g.addColorStop(0,'#fff6d34f');g.addColorStop(.47,'#d5781a12');g.addColorStop(1,'#6731054b')
   c.fillStyle=g;c.fillRect(-154,-188,308,376)
   c.strokeStyle=picked?trim:ink;c.lineWidth=picked?9:4;c.strokeRect(-153,-187,306,374)
   c.lineWidth=2;c.strokeRect(-144,-178,288,356)
   text(name,0,-146,36,picked?trim:ink)
   lineAt(-117,-133,133)
   for(let j=0;j<grade;j++)star(c,-116,-91+j*27,14,trim)
   ellipse(c,0,-49,64,60,ink+'21')
   if(tags)c.drawImage(art.icons[id],-56,-104,112,112)
   else portrait(id,0,-51,122)
   lineAt(20,-132,132)
   if(!tags)text('攻 '+atk+'　血 '+scaledHealth(hp),0,48,29,trim)
   const rows=[]
   let row=''
   c.font='bold 24px '+face
   for(const ch of desc){
    if(c.measureText(row+ch).width>257&&!'，。、）'.includes(ch)){rows.push(row);row=''}
    row+=ch
   }
   rows.push(row)
   rows.forEach((s,n)=>text(s,0,(tags?87:115)+(n-(rows.length-1)/2)*30,24,ink,'center',259))
   c.restore()
   action(name,x,y,304,378,'choice',picked?-1:i)
  })
  const selected=options[state.choice]
  const note=selected?'已选 · '+(tags?magicTags:units)[selected].name:'选 取 一 张'
  text(note,mid,635,31,trim)
  return title+'，'+note
 }
 function finale(){
  const cleared=screen==='final',title=cleared?'远征凯旋':'远征失败'
  heading(title,cleared?'第九战　七胜　二负':'第九战　六胜　三负')
  wilderness(c,q,103,244,w-206,160)
  const dx=(w-306)/roster.length
  roster.forEach((u,i)=>{
   const x=153+(i+.5)*dx,s=Math.min(111,dx*1.24)
   const {w,h}=art.frames[u.kind].bounds
   ellipse(c,x,389,s*.37,7,ink+'ac')
   portrait(u.kind,x,390-s*.46*(h+4)/Math.max(w+5,h+4),s,x>mid)
  })
  const offset=paginate(roster.length,4)
  roster.slice(offset,offset+4).forEach((u,i)=>{
   const x=i%2?mid+39:105,y=450+Math.floor(i/2)*66
   portrait(u.kind,x+25,y,61)
   text(units[u.kind].name,x+67,y,29,ink,'left',178)
   stats(u,x+247,y)
  })
  lineAt(561,109,w-109)
  button('再来一局',w-227,616,220,'shop',null,true)
  return title+'，远征队共 '+roster.length+' 人'
 }
 const label=outcomes[screen]?report():screen==='stats'?ledger():['search','tags'].includes(screen)?search():finale()
 return {label,actions}
}

// On narrow screens the right side of 战斗统计 overlaps 返回战报 in the
// next view. Ignore the follow-up tap there, not keyboard input or taps
// elsewhere. Capture the source screen so a stale button cannot fire twice.
export function paperActions(){
 let transition
 return (event,state,screen,cmd,value)=>{
  if(state.screen!==screen)return
  const {detail,clientX:x,clientY:y,timeStamp:at}=event
  if(detail&&transition?.to===screen&&at-transition.at<360&&
     Math.hypot(x-transition.x,y-transition.y)<20)return
  transition=detail&&cmd==='screen'?{x,y,at,to:value}:null
  state.act(cmd,value)
 }
}

// Load the game's window components only on first use. The same frame
// handles all eight screens, including later comparisons and resizes.
function publishedPreview(layer){
 const frame=document.getElementById('liveWindows'),status=document.getElementById('liveStatus')
 let current,paint,previous,applied={}
 // Changing the finish never remounts the tabs, clears a scroll position
 // or advances the underlying battle. Only the frame's CSS variables change.
 function finish(gilt){
  const style=frame.contentDocument.documentElement.style
  for(const [key,value] of Object.entries(gilt)){
   if(applied[key]===value)continue
   style.setProperty('--g-'+key,value)
   applied[key]=value
  }
 }
 const draw=()=>{
  if(!paint||!current)return
  const {state,clip,gilt}=current
  if(gilt)finish(gilt)
  const key=[state.screen,state.result,state.metric,state.choice,!!gilt].join('/')
  if(previous?.clip===clip&&previous.key===key)return
  paint(state,clip,searchChoices[state.screen],!!gilt)
  previous={key,clip}
 }
 frame.onload=()=>{
  if(!frame.hasAttribute('src'))return
  paint=frame.contentWindow.preview?.windows
  status.hidden=!current||!!paint
  if(!paint)status.textContent='线上界面未载入，请刷新重试。已选版本仍可复制。'
  previous=null;applied={}
  draw()
  frame.style.visibility=paint?'visible':'hidden'
 }
 return (state,clip,gilt)=>{
  if(!state&&!current)return
  frame.hidden=!state
  status.hidden=!state||!!paint
  if(!state){current=null;return}
  const w=layer.clientWidth,h=layer.clientHeight
  if(!w||!h)return
  const scale=gilt?Math.min(1,w/430,h/282):Math.min(1,w/620,h/350)
  frame.style.width=Math.round(w/scale)+'px'
  frame.style.height=Math.round(h/scale)+'px'
  frame.style.transform='scale('+scale+')'
  current={state,clip,gilt}
  if(!frame.hasAttribute('src')){
   status.textContent='正在载入线上界面…'
   frame.style.visibility='hidden'
   frame.src='./sample.html?hud=1&theme=gilt2'
  }
  draw()
 }
}

export function interfaceStudy(art){
 const layer=document.getElementById('windowLayer'),paper=document.getElementById('windowPaper')
 const canvas=paper.querySelector('canvas'),buttons=document.getElementById('windowActions')
 // Keep the print buffer CPU-backed. Rendering a tiny portrait should not
 // upload another copy of the entire 2960 × 2880 combat sheet to the GPU.
 const dispatch=paperActions(),published=publishedPreview(layer),optics=document.getElementById('optics')
 const page=document.createElement('canvas'),ctx=canvas.getContext('2d')
 const c=page.getContext('2d',{willReadFrequently:true})
 let material,previousPrint,previousClip,previousLight,sheet
 function bind({actions,label},state){
  const {screen}=state
  buttons.ariaLabel=label
  const focus=buttons.contains(document.activeElement)?document.activeElement.ariaLabel:null
  buttons.replaceChildren(...actions.map(({label,cmd,value,style})=>{
   const b=document.createElement('button')
   b.ariaLabel=label;Object.assign(b.style,style)
   b.onclick=event=>dispatch(event,state,screen,cmd,value)
   if(cmd==='choice'||cmd==='metric')b.setAttribute('aria-pressed',String(cmd==='choice'?value===-1:state.metric===value))
   return b
  }))
  if(focus)([...buttons.children].find(b=>b.ariaLabel===focus)??buttons.firstChild)?.focus({preventScroll:true})
 }
 return (state,q,clip,colors,compare=false)=>{
  layer.hidden=!state
  if(compare||q.source==='live')q=publishedMix.presentation.hud
  const native=q.source!=='parchment'
  const gilt=state&&q.source==='gilt'?q.gilt:null
  paper.hidden=native
  layer.toggleAttribute('data-gilt',!!gilt)
  optics.style.filter=gilt?.blur?'blur('+gilt.blur+'px)':''
  let finish
  if(gilt){
   layer.style.setProperty('--dim-bg',gilt.dim)
   layer.style.setProperty('--shade',gilt.shade)
   finish=giltFinish(gilt,colors)
  }
  published(native&&state,clip,finish)
  if(!state||native){layer.style.background='';return}
  const width=outcomes[state.screen]?1140:1240
  const scale=Math.min(layer.clientWidth/width,layer.clientHeight/height)*q.size/1.08
  const [x,y,z]=colors.source,d=Math.hypot(x,y,z)||1
  layer.style.background='rgba(10,5,4,'+q.dim+')'
  paper.style.width=width*scale+'px';paper.style.height=height*scale+'px'
  paper.style.filter='drop-shadow('+(-x/d*35*scale)+'px '+((21+z/d*13)*scale)+'px '+19*scale+'px rgba(8,3,2,'+q.shadow+'))'
  // Reports and statistics use the same stock, even at different widths.
  const stock=[q.mode,q.ink,q.base,q.curl,q.grain,q.edge].join('/')
  if(material!==stock){
   sheet=parchment(1240,q,sheet);material=stock
  }
  const content=[stock,q.trim,state.screen,state.result,state.page,state.metric,state.choice].join('/')
  if(content!==previousPrint||clip!==previousClip){
   if(page.width!==width)canvas.width=page.width=width
   if(page.height!==height)canvas.height=page.height=height
   c.clearRect(0,0,width,height);c.drawImage(sheet,0,0,width,height)
   bind(print(page,art,clip,state,q),state)
   previousPrint=content;previousClip=clip;previousLight=null
  }
  const light=[q.light,q.candle,q.fill,colors.key,colors.source,colors.ambient,colors.candle,colors.flame].join('/')
  if(light!==previousLight){illuminate(ctx,page,q,colors);previousLight=light}
 }
}
