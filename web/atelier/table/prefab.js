import {random,engraving,tile} from './surfaces.js'
import {units,unitGrade,unitEffectText} from '../../src/data.ts'
import {scaledHealth,formatStat} from '../../src/health.ts'
import {cardPages} from '../../src/tabletop/model.js'
import {firstHP} from './lab.js'
export {tile as rect}
export function linesFor(text,n,width){
 const chars=[...text.replace(/\s/g,'')],rows=[]
 const size=c=>c.charCodeAt(0)<128?.64:1
 const length=a=>a.reduce((t,c)=>t+size(c),0)
 while(chars.length&&rows.length<n){
  if(rows.length===n-1){rows.push(chars.join(''));break}
  const target=Math.max(width,length(chars)/(n-rows.length))
  let end=1
  while(end<chars.length&&length(chars.slice(0,end+1))<=target+.3)end++
  if(/^[，。！？、）%]/.test(chars[end]||''))end++
  if(end<chars.length&&/[\d+/%]/.test(chars[end])){
   let i=end
   while(i>0&&/[\d+/%]/.test(chars[i-1]))i--
   if(i>0&&end-i<5)end=i
  }
  rows.push(chars.splice(0,end).join(''))
 }
 return rows
}
const docCanvas=(w,h)=>{const el=document.createElement('canvas');el.width=w;el.height=h;return el}
// Tint the native pixels before printing, using the same sepia curve as the
// sprite shader. The live atlas has different dimensions from the study sheet.
function portrait(art,kind,saturation){
 const img=docCanvas(80,64),c=img.getContext('2d'),[l,t]=art.frames[kind].idle[0]
 c.drawImage(art.roster,Math.floor(l*art.roster.width),Math.floor(t*art.roster.height),80,64,0,0,80,64)
 return printInk(img,saturation)
}
function printInk(img,saturation){
 if(saturation===1)return img
 const c=img.getContext('2d')
 const frame=c.getImageData(0,0,img.width,img.height),d=frame.data
 for(let i=0;i<d.length;i+=4){
  const y=(d[i]*.28+d[i+1]*.57+d[i+2]*.15)*(1-saturation)
  d[i]=d[i]*saturation+.99*y
  d[i+1]=d[i+1]*saturation+.71*y
  d[i+2]=d[i+2]*saturation+.4*y
 }
 c.putImageData(frame,0,0)
 return img
}
function paperTexture(){
 const img=docCanvas(240,320),c=img.getContext('2d'),rand=random(41)
 for(let j=0;j<4900;j++){
  const x=rand()*240,y=rand()*320,w=rand()*3+1,h=rand()*3
  c.fillStyle=rand()<.62?'#3c1b0b47':'#ffecd354';c.fillRect(x,y,w,h)
 }
 return img
}
function face(p,card,art,grain,icon,scale=1,study){
 const img=docCanvas(240*scale,320*scale),c=img.getContext('2d')
 const ink=p.ink,trim=p.frameGold
 c.scale(scale,scale);c.textAlign='center';c.textBaseline='middle'
 const {box,text,path,disk,edge,crest}=engraving(c)
 const dY=309-p.descH,stat=dY-22,top=51,bottom=stat-22,cy=(top+bottom)/2
 box(0,0,240,320,p.paper)
 if(card.count)box(0,0,240,320,'#4b241a50')
 const shade=c.createRadialGradient(113,133,32,113,133,201)
 shade.addColorStop(0,'#fff1bc2b');shade.addColorStop(1,'#61200467')
 box(0,0,240,320,shade)
 c.globalAlpha=p.fiber;c.drawImage(grain,0,0);c.globalAlpha=1
 // The workshop may print an entire proof on the same textured stock.
 if(p.statStudy){
  p.statStudy.face(c,card,art,icon,p,study,linesFor)
  img.title=card.name+' · '+card.description
  return img
 }
 const custom=study?.custom
 if(custom){
  study.face(c,card,icon,art,p,linesFor)
  img.title=card.name+' · '+card.description
  return img
 }
 edge(ink,study?.ornament(card,p))
 box(10,top-3,220,3,ink);box(10,bottom,220,3,ink)
 const cost=study?null:card.count?'×'+card.count:card.price
 if(study)study.heading(c,card,p)
 else text(card.name,cost==null?120:100,31,28,ink,cost==null?165:137)
 if(cost!=null){
  disk(201,31,22,ink);disk(201,31,18,'#edb756');disk(201,31,14,'#d78d37')
  text(cost,201,32,27,ink,34)
 }
 c.globalAlpha=.17;crest(120,cy,(bottom-top)*.5,ink)
 c.globalAlpha=1
 if(card.kind){
  const b=art.frames[card.kind].bounds,fit=Math.min(157/b.w,(bottom-top-10)/b.h)*p.icon
  c.save();c.beginPath();c.rect(12,top,216,bottom-top);c.clip();c.imageSmoothingEnabled=false
  c.drawImage(icon,120-b.mid*fit,bottom-5-b.bottom*fit,80*fit,64*fit);c.restore()
  c.save();c.translate(4,stat-271)
  path('M25 286L43 260L55 255L52 267L30 291Z M25 271L42 285L38 289L21 275Z',ink,0,true)
  path('M148 287Q123 270 131 258Q137 250 148 261Q159 249 166 259Q173 269 148 287Z','#831e20',0,true)
  c.restore()
  text(card.attack,87,stat+2,35,card.aura?'#155548':ink,58)
  text(card.hp,199,stat+2,34,'#831e20',54)
  if(card.charge!=null){
   box(15,bottom-38,47,34,card.full?'#854226':'#443045')
   c.save();c.translate(19,bottom-33)
   path('M0 0H17V4H15V7L10 12L15 17V20H17V24H0V20H2V17L7 12L2 7V4H0Z','#ffdb80',1,true)
   c.restore();text(card.charge,48,bottom-20,25,'#ffdb80',23)
  }
  if(card.aura)text('+'+card.aura,193,top+17,22,'#13463a',65)
  if(card.badge)c.drawImage(card.badge,173,bottom-57,54,54)
 }else{
  const w=Math.min(130,bottom-top-8)
  if(card.icon){c.imageSmoothingEnabled=false;c.drawImage(icon??card.icon,120-w*.5,cy-w*.5,w,w)}
  text(card.caption,120,stat+1,26,ink,195)
 }
 for(let i=0;i<card.grade;i++)disk(25,top+13+i*13,4.5,ink)
 const x=(240-p.descW)/2
 box(x-1,dY-1,p.descW+2,p.descH+2,trim);box(x,dY,p.descW,p.descH,p.descBg)
 const size=Math.min(p.descSize,(p.descH-5)/p.descRows-.6)
 const lines=linesFor(card.description||'无特殊效果',p.descRows,(p.descW-14)/size)
 const lineH=Math.min((p.descH-5)/lines.length,size*1.24)
 lines.forEach((str,i)=>text(str,120,dY+p.descH/2+(i-(lines.length-1)/2)*lineH,size,p.descColor,p.descW-13))
 if(card.frozen){
  c.strokeStyle='#92edff';c.lineWidth=9;c.strokeRect(5,5,230,310)
  box(169,top+4,53,28,'#18455c');text('冻结',195,top+18,19,'#ddfffd',46)
 }
 study?.finish(c,card,p)
 img.title=card.name+' · '+card.description
 return img
}

// Keep low-resolution atlas tiles resident. Only the inspected card needs
// a full-resolution print. Slot identity and stats can change independently.
export function prefab(atlas,art,heroes,price){
 const c=atlas.getContext('2d'),grain=paperTexture(),sprites=new Map(),pages=new Map()
 let code,handCode,images,slots,hand,exits,previous,lastGifts
 function build(p,state){
  const gifts=state.live?.gifts?.map(g=>g.tag).join()??''
  const key=[p.statStudy?.key,p.paper,p.ink,p.fiber,p.saturation,p.frameGold,p.icon,p.descH,p.descW,p.descSize,p.descRows,p.descColor,p.descBg,p.healthDemo,p.sample,state.locked,state.live?'':state.slots.join(),state.live?'':state.handCards.join()].join('/')
  if(code!==key){sprites.clear();pages.clear();code=key}
  else if(handCode===p.handStudy?.key&&slots===state.slots&&hand===state.handCards&&exits===state.live?.exits&&previous===state&&lastGifts===gifts)return images
  handCode=p.handStudy?.key
  lastGifts=gifts
  slots=state.slots;hand=state.handCards;previous=state;exits=state.live?.exits
  images=new Map()
  function paint(id,card,page){
   if(!card)return
   // Keep the same print on a gifted or dissolving hand card after its ID changes.
   const study=card.price!=null||card.count?p.handStudy:null
   const key=JSON.stringify(card,(k,v)=>v?.src??v)+(study?.key??'')
   let entry=pages.get(page)
   if(!entry||key!==entry.key){
    const kind=card.kind
    if(kind&&!sprites.has(kind))sprites.set(kind,portrait(art,kind,p.saturation))
    if(card.spell&&!sprites.has(card.icon)){
     const img=docCanvas(card.icon.naturalWidth||card.icon.width,card.icon.naturalHeight||card.icon.height)
     img.getContext('2d').drawImage(card.icon,0,0)
     sprites.set(card.icon,printInk(img,p.saturation))
    }
    const print=(scale,overrides)=>face(p,overrides?{...card,...overrides}:card,art,grain,sprites.get(card.spell?card.icon:kind),scale,study)
    c.drawImage(print(1),page%8*256+4,(page>>3)*336+4)
    entry={uv:tile(page),key,print,disabled:card.disabled}
    pages.set(page,entry);atlas.dirty=true
   }
   images.set(id,entry)
  }
  if(state.live){
   slots.forEach((card,i)=>paint('s'+i,card,i))
   hand.forEach((card,i)=>{
    // Each copy joins the displayed stack on landing, never the paid offer.
    const incoming=card.count&&gifts&&!state.live.reduced?state.live.gifts.filter(g=>g.tag===card.tagId).length:0
    paint('h'+i,incoming?{...card,count:Math.max(1,card.count-incoming)}:card,card.tile)
   })
   for(const [id,exit] of exits??[])paint(id,exit.card,exit.page)
   if(gifts){
    const used=new Set([...slots,...hand].filter(Boolean).map(k=>k.tile))
    for(const exit of exits.values())used.add(exit.page)
    const free=cardPages.filter(i=>!used.has(i))
    hand.forEach((card,i)=>{
     if(free.length&&card.count>1&&state.live.gifts.some(g=>g.tag===card.tagId))
      paint('gift'+i,{...card,count:1},free.pop())
    })
   }
  }else{
   const first=slots.findIndex(Boolean)
   function sample(kind,inHand=false,boost=false){
    if(!kind)return
    const u=units[kind],hp=scaledHealth(u.hp)
    return {kind,name:u.name,grade:unitGrade(kind),attack:formatStat(u.atk),
     hp:formatStat(boost?firstHP(p,hp):hp),description:unitEffectText(kind),
     price:inHand?price(kind):undefined,frozen:inHand&&state.locked}
   }
   slots.forEach((k,i)=>paint('s'+i,sample(k,false,i===first),i))
   hand.forEach((k,i)=>paint('h'+i,sample(k,true),18+i))
   paint('sample',sample(heroes[p.sample],true),29)
  }
  return images
 }
 return {build}
}
export const marks=['摇盘','刷新牌堆','冻结','开战']
export function stamp(atlas,locked,live){
 const c=atlas.getContext('2d')
 const paths=[
  'M5 6H19V20H5ZM8 9H10V11H8ZM14 9H16V11H14ZM8 15H10V17H8ZM14 15H16V17H14ZM11 12H13V14H11Z',
  'M3 6H5V20H15V22H3ZM6 4H8V17H18V19H6ZM9 2H21V16H9ZM11 4V14H19V4ZM15 5L18 9L15 13L12 9Z',
  'M11 1H13V5L16 2L17 4L13 8V11H16L20 7L22 9L19 11H23V13H19L22 15L20 17L16 13H13V16L17 20L15 22L13 19V23H11V19L9 22L7 20L11 16V13H8L4 17L2 15L5 13H1V11H5L2 9L4 7L8 11H11V8L7 4L9 2L11 5Z',
  'M2 2L7 3L18 15L20 13L22 15L19 18L22 21L20 23L17 20L14 23L12 21L15 18L3 7ZM22 2L21 7L15 13L12 10L17 3ZM3 14L5 16L9 12L12 15L8 19L10 21L8 23L5 20L3 23L1 21L3 18L1 16Z']
 paths.forEach((d,i)=>{
  c.save();c.translate(i*256+4,3*336+4);c.scale(10,320/24)
  c.fillStyle=['#725326','#165050',locked?'#2198c6':'#244670','#922a24'][i];c.fillRect(0,0,24,24)
  c.strokeStyle='#e8bd6a';c.lineWidth=.65;c.strokeRect(.6,.6,22.8,22.8)
  c.translate(2,2);c.scale(.83,.83)
  c.fillStyle=i===2?'#c1f7ff':'#ffe6a6';c.fill(new Path2D(d),'evenodd')
  if(i===0){c.fillRect(5,3,13,1.4);c.fillRect(17,2,2,4);c.fillRect(6,21,12,1.4)}
  c.restore()
  const label=live?.labels?.[i]
  if(!label)return
  const special=['跳过','重开','取消','匹配中','解冻'].includes(label)
  const cost=label.match(/\d+$/)?.[0]
  if(!special&&!cost)return
  c.save()
  c.translate(i*256+4,1012);c.scale(1,4/3)
  c.fillStyle='#24191c'
  c.fillRect(special?10:147,special?82:147,special?220:86,special?80:86)
  c.font='900 '+(special?52:68)+'px sans-serif'
  c.fillStyle='#ffda67';c.textAlign='center';c.textBaseline='middle'
  c.fillText(special?label:cost,special?120:190,special?122:190,200)
  c.restore()
 })
}
