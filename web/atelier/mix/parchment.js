import {random} from '../table/surfaces.js'

const tau=2*Math.PI
export const height=760
export function line(c,x,y,u,v,color,width=2){
 c.beginPath();c.moveTo(x,y);c.lineTo(u,v)
 c.lineWidth=width;c.strokeStyle=color;c.stroke()
}
export function ellipse(c,x,y,w,h,color,angle=0){
 c.beginPath();c.ellipse(x,y,w,h,angle,0,tau)
 c.fillStyle=color;c.fill()
}
export function polygon(c,points,color){
 c.beginPath()
 for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
 c.closePath();c.fillStyle=color;c.fill()
}
function wash(c,x,y,u,v,colors){
 const g=c.createLinearGradient(x,y,u,v)
 for(const [pos,color] of colors)g.addColorStop(pos,color)
 return g
}

// A fixed seed keeps the deckle and fibres stationary during torch flicker.
function distress(c,w,h,q,r){
 c.save()
 c.globalAlpha=.16*q.grain
 const spots=()=>r()>.45?'#57250c':'#fff6c8'
 for(let i=0;i<135;i++){
  const x=r()*w,y=r()*h,d=r()*112+9
  const g=c.createRadialGradient(x,y,0,x,y,d)
  g.addColorStop(0,spots()+'a0');g.addColorStop(1,'#60230700')
  c.fillStyle=g;c.fillRect(x-d,y-d,d*2,d*2)
 }
 for(let i=0;i<17500;i++){
  c.fillStyle=spots()
  c.fillRect(r()*w,r()*h,r()**4*11+1,1+r()*1.6)
 }
 for(let i=0;i<570;i++){
  const x=r()*w,y=r()*h
  line(c,x,y,x+r()*19,y+9-r()*18,spots(),r()+.5)
 }
 for(const dir of [-1,1]){
  c.save()
  if(dir<0){c.translate(w,0);c.scale(-1,1)}
  c.globalAlpha=Math.min(1,q.edge)
  c.fillStyle=wash(c,39,0,150,0,[[0,'#290d02'],[.17,'#5b2007cd'],[.45,'#85391242'],[1,'#7c341100']])
  c.fillRect(0,0,155,h)
  for(let i=0;i<420;i++){
   const x=46+r()**3*82,y=r()*h
   ellipse(c,x,y,r()*3+.5,r()*2+.5,'#4a1a0860')
  }
  for(let i=0;i<10;i++){
   const x=44+r()*24,y=r()*h
   line(c,x,y,x+r()*35,y+r()*9-5,'#4a230795')
  }
  c.restore()
 }
 c.restore()
}

function roll(c,w,q,dir,r){
 const d=52*q.curl,y=49-d/2
 c.save()
 if(dir<0){c.translate(0,height);c.scale(1,-1)}
 c.translate(0,y)
 c.fillStyle=wash(c,0,d-3,0,d+58,[[0,'#210800de'],[.21,'#491a07a8'],[.61,'#54210927'],[1,'#44190600']])
 c.fillRect(55,d-4,w-110,63)
 const shape=new Path2D()
 shape.moveTo(28,0)
 for(let x=34;x<w-28;x+=7)shape.lineTo(x,1.3*Math.sin(x/58)+r()*2)
 shape.lineTo(w-28,0);shape.lineTo(w-28,d)
 for(let x=w-30;x>27;x-=7)shape.lineTo(x,d+Math.sin(x/53)*1.4+r()*2)
 shape.closePath()
 c.fillStyle=q.base;c.fill(shape)
 c.fillStyle=wash(c,0,0,0,d,[[0,'#371507'],[.09,'#67290ca0'],[.32,'#ffda8957'],[.45,'#fff5b8af'],[.55,'#f7c37377'],[.81,'#8c400ccd'],[1,'#391601']])
 c.fill(shape);c.lineWidth=3;c.strokeStyle=q.ink;c.stroke(shape)
 c.save();c.clip(shape)
 for(let i=0;i<1100;i++){
  c.fillStyle=r()<.5?'#45160029':'#ffefbf24'
  c.fillRect(22+r()*w,r()*d,1+r()**5*52,r()*2+1)
 }
 for(const x of [36,w-36]){
  const s=x<w/2?1:-1
  for(const i of [12,19,22,32,35])line(c,x+s*i,0,x+s*(i+2),d,q.ink+'ab',i===19?5:2)
  for(let i=0;i<5;i++)line(c,x+s*12,d*i/5,x+s*32,d*(i+1)/5,q.ink+'99',2)
 }
 c.restore()
 for(const x of [28,w-28]){
  ellipse(c,x,d*.51,d*.28,d*.56,q.ink)
  ellipse(c,x,d*.48,d*.22,d*.46,'#b87232')
  ellipse(c,x,d*.52,d*.17,d*.39,q.ink)
  ellipse(c,x,d*.56,d*.12,d*.25,'#d99a52')
  ellipse(c,x,d*.59,d*.09,d*.18,q.ink)
 }
 c.restore()
}
export function parchment(w,q,page=document.createElement('canvas')){
 if(page.width!==w)page.width=w
 if(page.height!==height)page.height=height
 const c=page.getContext('2d',{willReadFrequently:true}),r=random(67)
 c.clearRect(0,0,w,height)
 const body=new Path2D()
 for(const dir of [1,-1]){
  const x=dir>0?48:w-48
  for(let i=48;i<=height-48;i+=4){
   const y=dir>0?i:height-i
   const tear=(r()>.975?8+r()*15:r()*5)*(q.mode===1?1.5:1)
   body.lineTo(x+dir*(Math.sin(y/32)*2+tear),y)
  }
 }
 body.closePath()
 c.fillStyle=q.base;c.fill(body);c.lineWidth=5;c.strokeStyle=q.ink;c.stroke(body)
 c.save();c.clip(body)
 c.fillStyle=wash(c,0,0,w,0,[[0,'#60210044'],[.26,'#fff0c32e'],[.53,'#ffeba023'],[.8,'#ad571022'],[1,'#47150044']])
 c.fillRect(0,0,w,height)
 distress(c,w,height,q,r)
 c.restore()
 roll(c,w,q,1,r);roll(c,w,q,-1,r)
 return page
}

// A matte sheet suspended just in front of the camera. Sample irradiance
// across its face, using exactly the colours and flicker of the table pass.
export function paperLight(q,{key,ambient,source,flame,candle},x,y){
 const [sx,sy,sz]=source
 const length=Math.hypot(sx,sy,sz)||1
 const side=(sx*x-sz*y)/length
 const diffuse=Math.max(0,sy/length*.74+side*.56)
 const falloff=1/(1+((x*5-candle[0])**2+(y*3-candle[2])**2+candle[1]**2)*.085)
 return key.map((k,i)=>{
  const flux=q.fill+ambient[i]*.66+k*diffuse+flame[i]*q.candle*falloff*.79
  return Math.round(255*(1-q.light+q.light*Math.min(1.19,Math.max(.49,flux))))
 })
}
export function illuminate(c,page,q,colors){
 const w=page.width,h=page.height
 c.clearRect(0,0,w,h)
 c.drawImage(page,0,0)
 if(!q.light)return
 // Interpolate a low resolution light field, leaving the type at print resolution.
 const map=lightMap(),ctx=map.getContext('2d')
 for(let y=0;y<map.height;y++)for(let x=0;x<map.width;x++){
  const light=paperLight(q,colors,x*2/(map.width-1)-1,y*2/(map.height-1)-1)
  ctx.fillStyle='rgb('+light.join(',')+')';ctx.fillRect(x,y,1,1)
 }
 c.globalCompositeOperation='multiply';c.drawImage(map,0,0,w,h)
 c.globalCompositeOperation='destination-in';c.drawImage(page,0,0)
 c.globalCompositeOperation='source-over'
}
let map
function lightMap(){
 if(!map){map=document.createElement('canvas');map.width=17;map.height=11}
 return map
}
