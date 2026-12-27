import {units,unitGrade,unitEffectText} from '../../src/data.ts'
import {scaledHealth,formatStat} from '../../src/health.ts'
import {firstHP} from './lab.js'
export const rect=i=>[(i%8*256+4)/2048,((i>>3)*336+4)/2048,(i%8*256+244)/2048,((i>>3)*336+324)/2048]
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
function face(p,kind,art,cost,hp,locked){
 const img=docCanvas(720,960),c=img.getContext('2d'),u=units[kind],ink=p.ink,trim=p.frameGold
 c.scale(3,3);c.textAlign='center';c.textBaseline='middle'
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 const text=(s,x,y,pt,col,max=220)=>{
  c.fillStyle=col;c.font='900 '+pt+'px "Noto Sans CJK SC","Microsoft Yahei",sans-serif';c.fillText(s,x,y,max)
 }
 const diamond=(x,y,r,col)=>{c.save();c.translate(x,y);c.rotate(Math.PI/4);box(-r,-r,2*r,2*r,col);c.restore()}
 box(0,0,240,320,ink);box(4,4,232,312,locked?'#88ebff':trim);box(7,7,226,306,p.paper)
 const dY=309-p.descH,stat=dY-21,top=48,bottom=stat-21
 const accent=['#446677','#703a54','#466254','#794b35'][kind.length%4]
 const grad=c.createLinearGradient(0,top,0,bottom)
 grad.addColorStop(0,accent);grad.addColorStop(1,p.paper)
 box(10,top,220,bottom-top,grad)
 c.save();c.beginPath();c.rect(10,top,220,bottom-top);c.clip()
 c.translate(120,(top+bottom)/2);c.globalAlpha=.24
 for(let j=0;j<22;j++){c.rotate(Math.PI/11);box(-2,10,4,92,'#fff3b8')}
 c.restore()
 box(10,top-3,220,3,ink);box(10,bottom,220,3,ink)
 text(u.name,cost==null?120:98,27,25,ink,cost==null?196:156)
 if(cost!=null){
  for(const [r,col] of [[19,ink],[16,'#ffc950'],[13,'#e9a63a']]){c.fillStyle=col;c.beginPath();c.arc(206,27,r,0,7);c.fill()}
  text(cost,206,27,23,ink,23)
 }
 for(let a=0;a<unitGrade(kind);a++){diamond(22,62+a*15,5,ink);diamond(22,62+a*15,3,'#ffdc77')}
 const frame=art.frames[kind],b=frame.bounds,[l,t]=frame.idle[0]
 const fit=Math.min(158/b.w,(bottom-top-11)/b.h)*p.icon
 c.save();c.beginPath();c.rect(11,top,218,bottom-top);c.clip();c.imageSmoothingEnabled=false
 c.drawImage(art.roster,Math.floor(l*2048),Math.floor(t*2048),80,64,120-b.mid*fit,bottom-6-b.bottom*fit,80*fit,64*fit);c.restore()
 text('⚔',37,stat,24,ink,33);text(u.atk,78,stat,29,ink,44)
 diamond(120,stat,6,trim);diamond(120,stat,3,ink)
 text('♥',149,stat,25,'#872b31',29);text(formatStat(hp),191,stat,27,'#872b31',55)
 const x=(240-p.descW)/2
 box(x-2,dY-2,p.descW+4,p.descH+4,trim);box(x,dY,p.descW,p.descH,p.descBg)
 const size=Math.min(p.descSize,(p.descH-5)/p.descRows-.6)
 const lines=linesFor(unitEffectText(kind),p.descRows,(p.descW-14)/size)
 const lineH=Math.min((p.descH-5)/lines.length,size*1.24)
 lines.forEach((str,i)=>text(str,120,dY+p.descH/2+(i-(lines.length-1)/2)*lineH,size,p.descColor,p.descW-13))
 for(const a of [8,232])for(const y of [8,312])diamond(a,y,4,locked?'#cbffff':trim)
 if(locked){box(176,top+4,47,29,'#18455c');text('冻结',200,top+18,17,'#ddfffd',42)}
 img.title=u.name+' · '+unitEffectText(kind)
 return img
}
// The tabletop atlas and full-size inspector share this single card drawing.
export function prefab(atlas,art,heroes,price){
 const cache=new Map(),c=atlas.getContext('2d')
 let code,tiles,images
 function build(p,state){
  const key=[p.paper,p.ink,p.frameGold,p.icon,p.descH,p.descW,p.descSize,p.descRows,p.descColor,p.descBg,p.healthDemo,state.locked,state.slots.find(Boolean)].join('/')
  if(key!==code){cache.clear();code=key}
  tiles=new Map();images=new Map()
  const pages=[...Array.from({length:16},(_,i)=>i),18,19,20,21,22,23,29,31]
  function paint(k,hand=false,boost=false){
   if(!k)return
   const id=k+(hand?':h':boost&&p.healthDemo?':b':':s')
   if(tiles.has(id))return tiles.get(id)
   const hp=scaledHealth(units[k].hp)
   if(!cache.has(id))cache.set(id,face(p,k,art,hand?price(k):null,boost?firstHP(p,hp):hp,state.locked&&hand))
   const page=pages[tiles.size],img=cache.get(id)
   const entry={img,uv:rect(page),page,kind:k}
   tiles.set(id,entry);return entry
  }
  const first=state.slots.findIndex(Boolean)
  state.slots.forEach((k,i)=>images.set('s'+i,paint(k,false,i===first)))
  state.handCards.forEach((k,i)=>images.set('h'+i,paint(k,true)))
  images.set('sample',paint(heroes[p.sample],true))
  for(const entry of tiles.values()){
   const {page,img}=entry
   if(atlas.dirty||atlas['page'+page]!==img){
    c.drawImage(img,page%8*256+4,(page>>3)*336+4,240,320)
    atlas['page'+page]=img;atlas.dirty=true
   }
  }
  return images
 }
 return {build}
}
export const marks=['摇盘','刷新牌堆','冻结','开战']
export function stamp(atlas,locked){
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
 })
}
