import {panel} from '../price.js'
import {prices} from '../looks.js'
import {engraving} from '../table/surfaces.js'
import {unitRaces} from '../../src/data.ts'
import {rad} from '../table/plan.js'
import coinURL from '../../src/view/pixel/coin.png'

const coin=new Image()
coin.src=coinURL
export const coinReady=coin.decode().catch(()=>{})
const palette=['#ad926b','#8eac73','#73b7c6','#b094cd','#ebbb59']
const accent={human:'#365a6c',orc:'#586331',undead:'#514265',demon:'#833929',neutral:'#78502c'}
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
const anchor=[[84,10],[16,12],[84,12],[18,49],[82,49],[16,85],[84,85],[50,12]]
const demos=[null,1,3,9,12,99]

function iconAt(c,art,card,image,x,y,w,h){
 image??=card.icon
 if(!image)return
 c.save();c.imageSmoothingEnabled=false
 if(card.kind){
  const b=art.frames[card.kind].bounds,s=Math.min(w/b.w,h/b.h)
  c.drawImage(image,x-b.mid*s,y+(b.h*.5-b.bottom)*s,80*s,64*s)
 }else c.drawImage(image,x-w/2,y-h/2,w,h)
 c.restore()
}

// Rasterize the old pixel price frames into the actual 240 × 320 card tile.
// A price and an inventory multiplier must remain distinguishable when stacked.
function cost(h,fan,visible,card){
 const owned=!!card.count
 if(!owned&&h.price===4)return
 const value=owned?'×'+card.count:String(demos[h.priceDemo]??card.price)
 const index=h.price<5?[0,0,1,2,0][h.price]:h.price-5
 const colors=owned?['#153e3e','#78b8a7','#e1fff0']:h.priceTint?[h.priceBase,h.priceTrim,h.priceInk]:prices[index]
 const id=h.anchor||[0,4,2,3][h.price]||0
 const [u,v]=anchor[id]
 const left=u<30
 const compact=fan.fit&&left&&visible<.5
 const symbol=!owned&&(h.coinMode===1||!h.coinMode&&!compact)
 const cw=symbol?28*h.priceCoin/100:0
 const number=h.priceFont*.34
 const width=18+cw+Math.max(22,number*.61*value.length),height=Math.max(number+12,cw+12,42)
 const w=width*h.priceSize/100,H=(height+h.priceDepth*2)*h.priceSize/100
 const angle=h.priceAngle*rad,cos=Math.cos(angle),sin=Math.abs(Math.sin(angle))
 const rw=w*cos+H*sin,rh=H*cos+w*sin
 const pad=fan.inset
 const max=compact?clamp(visible*240-2*pad,38,236):240-2*pad
 const scale=Math.min(1,max/rw,(320-2*pad)/rh)
 // Keep two-digit labels tall on a narrow strip without rotating them into the next card.
 const vertical=compact&&!angle?Math.max(scale,Math.min(.88,(320-2*pad)/H)):scale
 const x=clamp((u+h.priceX)*2.4,pad+rw*scale/2,Math.max(pad+rw*scale/2,max+pad-rw*scale/2))
 const y=clamp((v+h.priceY)*3.2,pad+rh*vertical/2,320-pad-rh*vertical/2)
 return {value,index,colors,owned,symbol,cw,number,width,height,w:w*scale,H:H*vertical,x,y,angle,
  left:x-rw*scale/2,right:x+rw*scale/2,top:y-rh*vertical/2,bottom:y+rh*vertical/2}
}
function stamp(c,h,fan,cost){
 if(!cost)return
 const {value,index,colors,owned,symbol,cw,number,width,height,w,H,x,y,angle}=cost
 const [base,trim,ink]=colors
 c.save();c.translate(x,y);c.rotate(angle)
 c.scale(w/width,H/(height+h.priceDepth*2))
 c.imageSmoothingEnabled=false
 const frame=document.createElement('canvas')
 frame.width=Math.round(width/2);frame.height=Math.round(height/2)+h.priceDepth
 const g=frame.getContext('2d')
 if(h.price===0&&!owned){
  const r=frame.height-h.priceDepth
  g.fillStyle='#24140d';g.beginPath();g.roundRect(0,0,frame.width,r,r/2);g.fill()
  g.fillStyle=trim;g.beginPath();g.roundRect(1,1,frame.width-2,r-2,r/2);g.fill()
  g.fillStyle=base;g.beginPath();g.roundRect(2,2,frame.width-4,r-4,r/2);g.fill()
 }else panel(g,index,frame.width,frame.height-h.priceDepth,base,trim,ink,h.priceDepth,h.shine)
 c.filter='brightness('+fan.glint+'%)'
 c.shadowColor=trim;c.shadowBlur=h.priceGlow*1.65
 c.drawImage(frame,-width/2,-height/2-h.priceDepth,width,height+h.priceDepth*2)
 c.shadowBlur=0
 const mid=-h.priceDepth-([1,5].includes(index)?2:0)
 if(symbol&&coin.naturalWidth)c.drawImage(coin,8-width/2,mid-cw/2,cw,cw)
 c.lineJoin='round';c.font='1000 '+number+'px Arial,sans-serif'
 c.textAlign='center';c.textBaseline='middle'
 const max=width-cw-13
 if(fan.outline){
  c.strokeStyle='#170c10';c.lineWidth=fan.outline*2;c.strokeText(value,cw/2,mid+1,max)
 }
 c.fillStyle=ink;c.fillText(value,cw/2,mid+1,max)
 c.restore()
}
function description(c,lines,h,p,top){
 const {text,box}=engraving(c)
 const x=(240-p.descW)/2
 box(x-1,top-1,p.descW+2,p.descH+2,p.frameGold)
 box(x,top,p.descW,p.descH,p.descBg)
 const size=Math.min(h.font*1.85,(p.descH-4)/lines.length-.5)
 const dy=Math.min(size*1.24,(p.descH-4)/lines.length)
 lines.forEach((str,i)=>{
  const y=top+p.descH/2+(i-(lines.length-1)/2)*dy
  if(!h.words||h.words===4){text(str,120,y,size,p.descColor,p.descW-12);return}
  const parts=str.split(/(激活时|招募时|攻击时|死亡时|每当|充能|召唤|随机|获得|提升|永久|献祭|搜寻|相邻|所有|标签|进化|法术|[+0-9][0-9+/%]*)/g)
  c.save();c.font='900 '+size+'px serif'
  const total=c.measureText(str).width
  c.translate(120,y);c.scale(Math.min(1,(p.descW-12)/Math.max(total,1)),1)
  let dx=-total/2
  parts.forEach((word,j)=>{
   const w=c.measureText(word).width
   const color=/时$|^充能|每当/.test(word)?h.trigger:/[+0-9]/.test(word)?h.gain:h.action
   c.fillStyle=p.descColor
   if(j%2){
    if(h.words===3||h.words===1&&color==='#000000'){
     box(dx,-size/2,w,size,h.words===3?color:'#efcf93')
     c.fillStyle=h.words===3?'white':color
    }else c.fillStyle=h.words===2?'#ffcb55':color
   }
   c.fillText(word,dx+w/2,0);dx+=w
  })
  c.restore()
 })
}

export function handPrint(h,fan,layout){
 const visible=layout.visible
 const custom=!!fan.style
 const key=JSON.stringify([h,fan,Math.round(visible*240),!!coin.naturalWidth])
 function heading(c,card,p){
  const badge=cost(h,fan,visible,card)
  let left=18,right=222
  if(badge&&badge.top<51){
   if(badge.x<120)left=badge.right+4
   else right=badge.left-4
  }
  const mid=(left+right)/2
  const {text}=engraving(c)
  const name=custom&&h.names&&card.personalName
  text(card.name,mid,name?23:31,name?23:28,p.ink,Math.max(58,right-left))
  if(name)text(name,mid,41,14,p.ink,100)
 }
 function finish(c,card,icon,art,p){
  const badge=cost(h,fan,visible,card)
  if(h.corner||fan.identify&&visible<.62){
   const side=clamp(visible*240-14,32,58)
   const x=8+side/2,y=Math.max(64,badge&&badge.left<side+8&&badge.top<92?badge.bottom+5:0)+side/2
   const {box}=engraving(c)
   box(6,y-side/2-2,side+4,side+4,p.ink)
   box(9,y-side/2+1,side-2,side-2,p.paper)
   iconAt(c,art,card,icon,x,y,side-4,side-4)
  }
  stamp(c,h,fan,badge)
 }
 function face(c,card,icon,art,p,linesFor){
  const {box,text,disk,edge}=engraving(c)
  const trim=[p.ink,'#986220','#4b2415','#426379',palette[card.grade],'#241c24'][h.frame]
  edge(trim);c.lineWidth=h.border;c.strokeStyle=trim;c.strokeRect(10,10,220,300)
  if(h.frame===1)for(const x of [17,223])for(const y of [17,303])disk(x,y,5,'#ffe08c')
  const foot=309-p.descH,stat=foot-23,mid=h.composition===1
  const top=mid?15:51,bottom=mid?stat-48:stat-23
  const color=accent[card.kind?unitRaces(card.kind)[0]:'neutral']||accent.neutral
  c.save();c.beginPath();c.rect(13,top,214,bottom-top);c.clip()
  c.globalAlpha=.46;box(12,top,216,bottom-top,h.land?color:'#6a4227')
  c.globalAlpha=.42
  if(h.land===2){
   for(let x=-180;x<260;x+=22){c.save();c.translate(x,0);c.rotate(-.42);box(0,-60,9,400,'#efd094');c.restore()}
  }else for(let x=0;x<240;x+=7){
   const height=(1+Math.sin(x*.05))*(h.land?15:7)+Math.sin(x*.4)*4+10
   box(x,bottom-height,7,height,'#2d1b22')
   if(!h.land)box(x,top,7,height*.7,'#41261b')
  }
  c.globalAlpha=Math.min(1,Math.abs(h.sky-100)/100)
  box(10,top,220,bottom-top,h.sky>100?'#ffefbf':'#11080b');c.globalAlpha=1
  const k=h.scale/100
  iconAt(c,art,card,icon,120,(top+bottom)/2,133*k,(bottom-top)*.79*k)
  c.restore()
  box(11,bottom,218,3,trim)
  if(mid){
   box(12,bottom+2,216,30,trim)
   text(card.name+(h.names&&card.personalName?' · '+card.personalName:''),120,bottom+17,23,'#fff1c8',151)
  }else heading(c,card,p)
  if(h.info){disk(206,top+21,13,p.ink);text('i',206,top+22,19,p.paper,18)}
  if(h.rank){
   const grade=card.grade
   const rank=['','★'.repeat(grade),['','I','II','III','IV'][grade],grade+' 级','◆'.repeat(grade)][h.rank]
   const x=h.corner||visible<.62?172:42
   box(x-26,top+7,52,25,trim)
   text(rank,x,top+20,h.tagSize*1.6,'#fff0be',48)
  }
  if(card.kind&&h.stats!==4){
   const side=h.composition!==0||h.stats===3
   const y=side?stat-2:stat
   const r=Math.min(24,h.tagSize*1.78)
   for(const [x,label,col] of [[side?40:64,card.attack,h.attack],[side?200:176,card.hp,h.hp]]){
    if(h.stats===1){disk(x,y,r,trim);disk(x,y,r-3,col)}
    else if(h.stats===2)box(x<120?13:120,y-17,107,34,col)
    else if(h.stats===3)box(x-26,y-19,52,38,col)
    text(label,x,y+1,h.tagSize*2.1,h.stats?'#fff2ce':col,53)
   }
  }else if(!card.kind)text(card.caption,120,stat,24,p.ink,165)
  description(c,linesFor(card.description||'无特殊效果',p.descRows,(p.descW-14)/(h.font*1.85)),h,p,foot)
  if(card.frozen&&h.ice!==5){
   c.strokeStyle=h.ice===2?'#697486':'#8eeaff';c.lineWidth=8
   if(h.ice===2)c.setLineDash([11,5])
   if(h.ice!==4)c.strokeRect(5,5,230,310)
   c.setLineDash([])
   if(h.ice===1)box(10,10,220,300,'#b8ecff44')
   if(h.ice!==3){box(169,123,57,30,'#174960');text(h.ice===2?'锁定':'冻结',197,139,21,'#dbffff',52)}
  }
  finish(c,card,icon,art,p)
 }
 return {pose:layout.pose,key,heading,finish,custom,face}
}
