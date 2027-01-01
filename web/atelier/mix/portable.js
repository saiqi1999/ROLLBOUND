// A low-memory preview for browsers without WebGL 2. Keep the production
// camera, input targets, card atlas, animation clock and combat simulation.
import {add,dot,clamp} from '../table/plan.js'
import {project} from '../../src/tabletop/model.js'
import {dissolve} from '../table/lab.js'

const params=new URLSearchParams(location.search)
const forced=params.get('lite')==='1',standard=params.get('standard')==='1'
function retry(lite=false,basic=false){
 const url=new URL(location.href)
 if(basic)url.searchParams.set('standard','1')
 else url.searchParams.delete('standard')
 if(lite)url.searchParams.set('lite','1')
 else url.searchParams.delete('lite')
 url.searchParams.set('reload',Date.now())
 return url
}
function notice(text,href){
 const info=document.getElementById('render-status')||document.createElement('a')
 info.id='render-status';info.href=href;info.textContent=text
 info.style.cssText='display:block;padding:5px 12px;background:#352520;color:#ffdb95;font-size:12px;text-align:center'
 document.querySelector('header').after(info)
}
export function failed(error){
 const loading=document.getElementById('loading')
 loading.hidden=false
 loading.textContent='预览中断 · '+(error?.message||'资源未能载入')
 notice(forced?'重新加载预览':'点击切换到兼容预览',retry(!forced))
 console.warn(error)
}
export function workshopFrame(frame){
 return now=>{try{frame(now)}catch(e){failed(e)}}
}
export function graphics(canvas,invalidate){
 let gl
 if(!forced){
  try{
   gl=canvas.getContext('webgl2',{alpha:false,antialias:false})
  }catch{gl=null}
 }
 // Keep the current page, controls and playhead alive if the GPU drops the
 // context. Loss may also arrive before the scene has finished loading.
 let recover,lost=false
 if(gl)canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault()
  if(!invalidate){location.replace(standard?retry(true):retry(false,true));return}
  lost=true
  recover?.()
  invalidate()
 },{once:true})
 const mode={lite:!gl,reason:!forced&&!gl?Error('浏览器未提供 WebGL 2'):null,standardLighting,
  onContextLoss(callback){
   recover=callback
   if(lost)callback()
  },
  fallback(...args){
   mode.lite=true
   return portable(...args)
  },
  battleUnavailable(error){
   console.warn('战斗光影不可用',error)
   notice('设备未能编译攻击光影和分层后期 · 重新载入',retry())
  }}
 return mode
}
function standardLighting(error){
 if(error)console.warn('法线光照不可用',error)
 notice('已使用游戏原版 3D 光照 · 点击重试法线光照',retry())
}
export async function optional(promise,ms=8000){
 let alarm
 try{
  return await Promise.race([promise,new Promise(resolve=>{alarm=setTimeout(()=>resolve(null),ms)})])
 }catch{return null}finally{clearTimeout(alarm)}
}
export async function lightingPass(settings,pass){
 if(settings.lite)return null
 if(standard){standardLighting();return null}
 const result=await optional(pass())
 if(!result)standardLighting()
 return result
}
const css=(col,k=1)=>'rgb('+col.map(v=>Math.round(clamp(v*k)*255)).join(',')+')'
function portable(canvas,atlas,roster,error){
 if(error)console.warn('切换到兼容预览',error)
 const reason=error?' · '+String(error.message||error).replace(/\s+/g,' ').slice(0,90):''
 notice('兼容预览'+reason+' · 已简化模型和光照，点击重试游戏原版 3D',retry(false,true))
 let ctx=canvas.getContext('2d')
 if(!ctx){
  // A context which failed shader compilation cannot switch API.
  const layer=document.createElement('canvas')
  layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
  canvas.before(layer);canvas.style.opacity='0'
  ctx=layer.getContext('2d')
 }
 const ash=document.createElement('canvas')
 ash.width=72;ash.height=96
 const c=ash.getContext('2d',{willReadFrequently:true})
 function scorch(source,p,t){
  c.clearRect(0,0,72,96);c.drawImage(...source,0,0,72,96)
  const im=c.getImageData(0,0,72,96),pixels=im.data
  const hot=p.burnColor.match(/\w\w/g).map(v=>parseInt(v,16))
  for(let i=0;i<pixels.length;i+=4){
   const n=i/4
   const edge=(dissolve(p,n%72/72,Math.floor(n/72)/96,t)-t)/p.burnEdge
   if(edge<0)pixels[i+3]=0
   else if(edge<1.35){
    const tint=edge<.28?hot:edge<.7?[255,78,9]:[48,18,6]
    for(let j=0;j<3;j++)pixels[i+j]=tint[j]
   }
  }
  c.putImageData(im,0,0)
  return ash
 }
 function draw({faces},cam,light,p,w,h){
  for(const target of new Set([canvas,ctx.canvas])){
   if(target.width!==w)target.width=w
   if(target.height!==h)target.height=h
  }
  ctx.imageSmoothingEnabled=false
  const background=ctx.createRadialGradient(w/2,h*.57,0,w/2,h*.57,w*.56)
  background.addColorStop(0,p.stain);background.addColorStop(.7,'#432418');background.addColorStop(1,'#160f13')
  ctx.fillStyle=background;ctx.fillRect(0,0,w,h)
  const rect={left:0,top:0,width:w,height:h}
  const depth=q=>dot(add(cam.eye,q,-1),cam.basis[2])
  const projectPoint=q=>project(cam,rect,q)
  const queue=[]
  for(const face of faces){
   const {pos,id,a,b,d}=face
   if(id<3&&face.w>7||id===7||id===6&&face.w<.17)continue
   if(Math.min(depth(a),depth(b),depth(d))<.15)continue
   face.z=depth(pos);queue.push(face)
  }
  queue.sort((a,b)=>b.z-a.z)
  for(const {a,b,d,col,id,uv,value} of queue){
   const [x,y]=projectPoint(a),[r,s]=projectPoint(b),[u,v]=projectPoint(d)
   ctx.save()
   ctx.setTransform(r-x,s-y,u-x,v-y,x,y)
   if(id===6){
    const g=ctx.createRadialGradient(.5,.5,0,.5,.5,.5)
    g.addColorStop(0,css(col));g.addColorStop(1,'transparent')
    ctx.globalAlpha=clamp(value*.42);ctx.globalCompositeOperation='lighter'
    ctx.fillStyle=g;ctx.fillRect(0,0,1,1)
   }else if(id<3||id===8||id===13||id===14){
    ctx.fillStyle=css(col,id===1?.6:1);ctx.fillRect(0,0,1,1)
   }else{
    const im=id===15?atlas.props:(id===4||id===9)?roster:atlas
    const [l,t,right,bottom]=uv
    const source=[im,l*im.width,t*im.height,(right-l)*im.width,(bottom-t)*im.height]
    const slot=Math.floor(l*8)+8*Math.floor(t*2048/336)
    const proof=id===12&&p.statStudy?.prints.get(slot)
    if(proof)ctx.drawImage(proof,0,0,1,1)
    else if(id===11)ctx.drawImage(scorch(source,p,value),0,0,1,1)
    else ctx.drawImage(...source,0,0,1,1)
   }
   ctx.restore()
  }
  ctx.fillStyle='#100b0d'
  ctx.fillRect(0,0,w,h*light.bars);ctx.fillRect(0,h*(1-light.bars),w,h*light.bars)
 }
 atlas.lite=true;draw.portable=true
 return draw
}
