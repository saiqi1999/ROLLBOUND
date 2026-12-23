import {units,unitGrade,unitOffer} from '../../src/data.ts'
import {scaledHealth} from '../../src/health.ts'
import {clamp,mix} from './plan.js'

export const heroes=['archer','templar','plumeDuelist','guard','wizard','axeman','twinKnives','soldier','medic','swordsman','lancer','fieldDrummer']
export const foes=['armoredOrc','orc','eliteOrc','werewolf','armoredSkeleton']
const cast=[...heroes,...foes]
const page=(w=2048,h=w)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
export function random(seed){
 return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
}
export async function load(){
 const roster=page(),ctx=roster.getContext('2d',{willReadFrequently:true}),frames={}
 const sizes=await fetch(import.meta.env.BASE_URL+'art/frames.json').then(r=>r.json())
 const files=cast.flatMap(k=>['idle','attack','walk','death'].map(move=>[k,move]))
 let next=0
 // Pack at natural size. Use the very same frame on the paper and during the hinge.
 await Promise.all(files.map(async ([kind,move])=>{
  const n=sizes[kind][move],start=next;next+=n
  if(next>800)throw Error('棋子纹理已满')
  const img=new Image()
  img.src=import.meta.env.BASE_URL+'art/'+kind+'-'+move+'.png'
  await img.decode()
  const set=frames[kind]??={}
  set[move]=Array.from({length:n},(_,i)=>{
   const x=(start+i)%25*80,y=Math.floor((start+i)/25)*64
   ctx.drawImage(img,i*80,0,80,64,x,y,80,64)
   // The old horizontal contact ellipse is baked into the sprite sheet.
   // It must not rotate with the figure or cast a second shadow.
   const frame=ctx.getImageData(x,y,80,64),data=frame.data
   for(let q=46*80*4;q<data.length;q+=4){
    if(data[q]===83&&data[q+1]===69&&data[q+2]===69)data[q+3]=0
   }
   ctx.putImageData(frame,x,y)
   if(i===0&&move==='idle'){
    let l=80,r=0,t=64,b=0
    for(let j=0;j<5120;j++)if(data[j*4+3]>153){
     l=Math.min(l,j%80);r=Math.max(r,j%80);t=Math.min(t,Math.floor(j/80));b=Math.max(b,Math.floor(j/80))
    }
    set.bounds={mid:(l+r+1)*.5,bottom:b+1,h:b+1-t,w:r+1-l}
   }
   return [x+.5,y+.5,x+79.5,y+63.5].map(n=>n/2048)
  })
 }))
 return {roster,frames}
}

// A seamless red-channel grain map with two derivatives for grazing light.
export function walnut(){
 const s=1024,wood=page(s),c=wood.getContext('2d'),img=c.createImageData(s,s),d=img.data
 const rand=random(17),noise=Float32Array.from({length:65536},()=>rand()-.5)
 function n(x,y,w,h){
  x*=w;y*=h
  const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j
  const u=i&(w-1),v=(i+1)&(w-1),l=(j&(h-1))*256,k=((j+1)&(h-1))*256
  return mix(mix(noise[l+u],noise[l+v],a),mix(noise[k+u],noise[k+v],a),b)
 }
 const tau=Math.PI*2
 for(let j=0;j<s;j++)for(let i=0;i<s;i++){
  const x=i/s,y=j/s
  let v=y+.062*n(x,y,4,4)+.007*n(x,y,8,16)+.0015*n(x,y,16,32)
  let ring=0
  for(const [a,b] of [[.22,.24],[.69,.71],[.88,.36]]){
   const r=(x-a)**2*48+(y-b)**2*36
   if(r<1){
    v+=(y-b)*Math.max(0,1-Math.sqrt(r))**3
    ring+=(Math.sin(Math.sqrt(r)*64)*.094-.10)*(1-r)**5
   }
  }
  const wave=Math.sin(tau*(v*43+n(x,v,4,8)*1.8))
  const f=.43+ring+.33*n(x,v,4,32)+.17*n(x,v,16,256)+.092*n(x,v,64,256)
    +.032*wave-.09*clamp(4*wave-3)**2+.11*(rand()-.5)+.08*n(x,y,128,256)
  d[(j*s+i)*4]=255*f
 }
 for(let j=0;j<1300;j++){
  const x=Math.floor(rand()*s),y=Math.floor(rand()*s),length=rand()**3*90+2,slope=(rand()-.5)*.21
  for(let i=0;i<length;i++){
   const a=((y+Math.round(i*slope))%s*s+(x+i)%s)*4
   d[a]*=.45+rand()*.48;d[(a+4*s)%d.length]+=18*rand()
  }
 }
 for(let i=0;i<d.length;i+=4){
  d[i+1]=128+(d[(i+4)%d.length]-d[i])*2
  d[i+2]=128+(d[(i+s*4)%d.length]-d[i])*2
  d[i+3]=255
 }
 c.putImageData(img,0,0)
 return wood
}

export const tile=i=>[(i%8*256+4)/2048,(Math.floor(i/8)*336+4)/2048,(i%8*256+244)/2048,(Math.floor(i/8)*336+324)/2048]
export const face=k=>tile(heroes.indexOf(k))
export const price=k=>unitOffer(k).price
export function paint(atlas,p,money,locked,live){
 const c=atlas.getContext('2d'),rand=random(41)
 c.clearRect(0,0,2048,2048);c.textAlign='center';c.textBaseline='middle'
 function cell(i,paint){
  c.save();c.translate(i%8*256+4,Math.floor(i/8)*336+4)
  c.beginPath();c.rect(0,0,240,320);c.clip();paint();c.restore()
 }
 const box=(x,y,w,h,a)=>{c.fillStyle=a;c.fillRect(x,y,w,h)}
 function text(s,x,y,size,color,max=228){
  c.fillStyle=color;c.font='900 '+size+'px "Noto Serif CJK SC","Songti SC",serif'
  c.fillText(s,x,y,max)
 }
 function path(d,ink,width=4,fill=false){
  c.strokeStyle=c.fillStyle=ink;c.lineWidth=width
  const shape=new Path2D(d)
  if(fill)c.fill(shape);else c.stroke(shape)
 }
 function disk(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 function edge(col){
  c.strokeStyle=col;c.lineWidth=4;c.strokeRect(9,9,222,302)
  for(let j=0;j<4;j++){
   c.save();c.translate(j%2?240:0,j>1?320:0);c.scale(j%2?-1:1,j>1?-1:1)
   path('M6 6H38L27 16H16V27L6 38Z M28 18L36 26L28 34L20 26Z',col,2,true)
   c.restore()
  }
 }
 function crest(x,y,r,col){
  c.save();c.translate(x,y);c.scale(r/48,r/48)
  path('M0 -44L10 -11L37 0L10 10L0 44L-10 10L-37 0L-10 -11Z',col,5)
  for(let j=0;j<4;j++){c.rotate(Math.PI/2);path('M19 8L32 31L9 19',col,5)}
  disk(0,0,5,col);c.restore()
 }
 const ink=p.ink,paper=p.paper,gold='#edb756'
 const cards=live?.cards??heroes.map((kind,tile)=>({kind,tile,name:units[kind].name,grade:unitGrade(kind),
  price:price(kind),attack:units[kind].atk,hp:scaledHealth(units[kind].hp)}))
 cards.forEach(card=>cell(card.tile,()=>{
  box(0,0,240,320,card.tint??paper)
  const shade=c.createRadialGradient(113,133,32,113,133,201)
  shade.addColorStop(0,'#fff1bc2b');shade.addColorStop(1,'#61200467')
  box(0,0,240,320,shade)
  edge(ink)
  box(10,61,220,4,ink);box(10,241,220,4,ink)
  const cost=card.count?'×'+card.count:card.price
  text(card.name,cost==null?120:98,39,34,ink,cost==null?202:146)
  if(cost!=null){
  disk(200,38,26,ink);disk(200,38,21,gold);disk(200,38,17,'#d78d37')
  text(cost,200,39,33,ink,42)
  }
  c.globalAlpha=.17;crest(120,151,87,ink)
  for(let r=0;r<36;r++){
   c.save();c.translate(120,151);c.rotate(r*Math.PI/18)
   box(-1,65,2,18+rand()*9,ink);c.restore()
  }
  c.globalAlpha=1
  const grade=card.grade
  for(let a=0;a<grade;a++)disk(24,79+a*12,4,ink)
  if(card.kind){
  path('M25 289L43 263L55 258L52 270L30 294Z M25 274L42 288L38 292L21 278Z',ink,0,true)
  path('M164 294Q139 277 147 265Q153 257 164 268Q175 256 182 266Q189 276 164 294Z','#831e20',0,true)
  const wide=String(card.attack).length+String(card.hp).length>5
  if(wide)box(16,249,208,54,paper)
  text(card.attack,wide?62:72,280,43,card.aura?'#226457':ink,wide?91:56)
  text(card.hp,wide?177:202,279,41,'#831e20',wide?91:46)
  if(!wide)crest(122,278,27,ink)
  if(card.charge!=null){
   box(14,178,58,57,card.full?'#854226':'#443045')
   text('⌛'+card.charge,43,207,31,'#ffdb80',52)
  }
  if(card.aura)text('+'+card.aura,49,147,30,'#11615e',62)
  if(card.badge)c.drawImage(card.badge,162,171,65,65)
  }else{
   if(card.icon)c.drawImage(card.icon,47,76,146,146)
   text(card.caption,120,278,36,ink,197)
  }
  if(card.frozen){
   c.strokeStyle='#92edff';c.lineWidth=11;c.strokeRect(6,6,228,308)
   text('❄',199,97,55,'#155287',58)
  }
  c.globalAlpha=p.fiber
  if(live&&atlas.grain)c.drawImage(atlas.grain,0,0)
  else{
   const dest=live?(atlas.grain=page(240,320)).getContext('2d'):c
   for(let j=0;j<4900;j++){
    const x=rand()*240,y=rand()*320,w=rand()*3+1,h=rand()*3
    dest.fillStyle=rand()<.62?'#3c1b0b47':'#ffecd354';dest.fillRect(x,y,w,h)
   }
   if(live)c.drawImage(atlas.grain,0,0)
  }
 }))
 cell(16,()=>{edge('#cd9851');crest(120,158,71,'#c18b43')
  for(const y of [41,276]){box(49,y,142,3,gold);disk(120,y,8,gold)}
 })
 cell(17,()=>{box(0,0,240,320,'#3e2521');edge(gold);crest(120,161,86,gold)
  path('M120 28L219 161L120 294L21 161Z',gold)
  c.strokeStyle=gold;c.lineWidth=2;c.strokeRect(16,16,208,288)
 })
 ;(live?.labels??['转动','刷新',locked?'解冻':'冻结','开战',money+' 金']).forEach((s,i)=>cell(24+i,()=>{
  box(0,0,240,320,['#58402a','#294842',locked?'#2472a2':'#2c4254','#852f23','#41251a'][i])
  c.scale(1,3)
  c.strokeStyle=gold;c.lineWidth=3;c.strokeRect(5,5,230,96)
  for(const x of [17,223]){disk(x,54,6,gold);disk(x,54,3,ink)}
  text(s,120,56,live?56:60,live?.disabled[i]?'#ab9f99':'#ffe4a2',187)
 }))
 cell(30,()=>{disk(120,160,118,'#b07228');disk(120,160,106,'#ffd971');disk(120,160,94,'#dd9831');crest(120,160,85,'#975220')})
 atlas.dirty=true
}
export const pages=()=>page()
