import {imprint,printCost} from './marks.js'
import {engraving} from '../table/surfaces.js'
import {unitRaces} from '../../src/data.ts'
const palette=['#ad926b','#8eac73','#73b7c6','#b094cd','#ebbb59']
const accent={human:'#365a6c',orc:'#586331',undead:'#514265',demon:'#833929',neutral:'#78502c'}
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
 const key=JSON.stringify([h,fan,fan.fit?Math.round(visible*240):0])
 function heading(c,card,p){
  const {text}=engraving(c)
  const name=custom&&h.names&&card.personalName
  // Reserve matching gutters on both sides, even when the price is hidden.
  text(card.name,120,name?22:30,name?23:28,p.ink,114)
  if(name)text(name,120,40,14,p.ink,108)
 }
 function ornament(card,p){
  const b=imprint(h,fan,visible,card,p)
  if(!b)return
  const col=b.x-b.r<39?0:b.x+b.r>201?1:-1
  if(col<0)return
  if(b.y-b.r<39)return col
  if(b.y+b.r>281)return col+2
 }
 function finish(c,card,p){
  printCost(c,p,h,fan,imprint(h,fan,visible,card,p))
 }
 function face(c,card,icon,art,p,linesFor){
  const {box,text,disk,edge}=engraving(c)
  const trim=[p.ink,'#986220','#4b2415','#426379',palette[card.grade],'#241c24'][h.frame]
  const omit=ornament(card,p)
  edge(trim,omit);c.lineWidth=h.border;c.strokeStyle=trim;c.strokeRect(10,10,220,300)
  if(h.frame===1)for(let j=0;j<4;j++)if(j!==omit)disk(j%2?223:17,j>1?303:17,5,'#ffe08c')
  const foot=309-p.descH,stat=foot-23,mid=h.composition===1
  const panel=card.kind&&p.statStudy,stack=panel?.stacked?.(card)
  const top=mid?15:51,bottom=panel?foot-(stack?0:panel.band)-(mid?32:0):mid?stat-48:stat-23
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
  const artEnd=stack?bottom-2*panel.row(bottom):bottom
  iconAt(c,art,card,icon,stack?94:120,(top+artEnd)/2,133*k,(artEnd-top)*.79*k)
  c.restore()
  box(11,bottom,218,3,trim)
  if(mid){
   box(12,bottom+2,216,30,trim)
   text(card.name,120,bottom+17,23,'#fff1c8',150)
   if(h.names&&card.personalName){
    box(73,bottom-21,94,21,trim)
    text(card.personalName,120,bottom-10,16,'#fff1c8',88)
   }
  }else heading(c,card,p)
  if(h.info){disk(206,top+21,13,p.ink);text('i',206,top+22,19,p.paper,18)}
  if(h.rank){
   const grade=card.grade
   const rank=['','★'.repeat(grade),['','I','II','III','IV'][grade],grade+' 级','◆'.repeat(grade)][h.rank]
   const x=h.info?158:183
   box(x-26,top+7,52,25,trim)
   text(rank,x,top+20,h.tagSize*1.6,'#fff0be',48)
  }
  if(panel)panel.draw(c,card,foot-(stack&&mid?32:0))
  else if(card.kind&&h.stats!==4){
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
  finish(c,card,p)
 }
 return {pose:layout.pose,visible,middle:custom&&h.composition===1,key,heading,ornament,finish,custom,face}
}
