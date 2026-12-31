import {add,mul,dot,axes} from './plan.js'

export const white=[1,1,1],X=[1,0,0],Y=[0,1,0],Z=[0,0,1]
export const flat=axes(0,90)
const plain=[0,0,1,1]
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
export function plane(x,y){return [x,y,cross(x,y)]}
export function spin([x,y,z],t){
 const c=Math.cos(t),s=Math.sin(t)
 return [add(mul(x,c),y,s),add(mul(y,c),x,-s),z]
}
export function tilt([x,y,z],t){
 const c=Math.cos(t),s=Math.sin(t)
 return [x,add(mul(y,c),z,-s),add(mul(z,c),y,s)]
}
export function vertexStream(record=false){
 const faces=[]
 let data=new Float32Array(13*65536),count=0
 const dark=[],lights=[],targets=[]
 function vertex(p,n,u,v,col,kind,value){
  if(count+13>data.length){
   const large=new Float32Array(data.length*2)
   large.set(data);data=large
  }
  data[count++]=p[0];data[count++]=p[1];data[count++]=p[2]
  data[count++]=n[0];data[count++]=n[1];data[count++]=n[2]
  data[count++]=u;data[count++]=v
  data[count++]=col[0];data[count++]=col[1];data[count++]=col[2]
  data[count++]=kind;data[count++]=value
 }
 function quad(a,b,c,d,n,col,id,uv,value){
  const [l,t,r,s]=uv
  vertex(a,n,l,t,col,id,value);vertex(b,n,r,t,col,id,value);vertex(c,n,r,s,col,id,value)
  vertex(a,n,l,t,col,id,value);vertex(c,n,r,s,col,id,value);vertex(d,n,l,s,col,id,value)
 }
 function panel(p,w,h,axis,col=white,id=0,uv=plain,value=1){
  const x=axis[0],y=axis[1],a=add(add(p,x,-w/2),y,h/2),b=add(a,x,w),d=add(a,y,-h)
  if(record)faces.push({pos:p,w,a,b,d,col,id,uv,value})
  quad(a,b,add(b,y,-h),d,axis[2],col,id,uv,value)
 }
 function box(p,w,h,depth,axis,col,id=0){
  for(let k=0;k<3;k++){
   const x=axis[k],y=axis[(k+1)%3],z=axis[(k+2)%3]
   const [a,b,c]=[[w,h,depth],[h,depth,w],[depth,w,h]][k]
   panel(add(p,z,c*.5),a,b,[x,y,z],col,id)
   panel(add(p,z,-c*.5),a,b,[x,y,mul(z,-1)],col,id)
  }
 }
 // Turn a profile on the lathe for brass bases, coin edges and candle wax.
 function turn([x,y,z],profile,col,id=2,n=24){
  for(let k=1;k<profile.length;k++){
   const [r0,y0]=profile[k-1],[r1,y1]=profile[k]
   const norm=Math.hypot(y1-y0,r0-r1)
   if(!norm)continue
   for(let i=0;i<n;i++){
    const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n,f=(a+b)/2
    const point=(ang,r,h)=>[x+r*Math.cos(ang),y+h,z+r*Math.sin(ang)]
    const normal=pointNormal(f,(y1-y0)/norm,(r0-r1)/norm)
    quad(point(a,r0,y0),point(b,r0,y0),point(b,r1,y1),point(a,r1,y1),normal,col,id,plain,1)
   }
  }
 }
 function pointNormal(f,r,y){return [Math.cos(f)*r,y,Math.sin(f)*r]}
 function pick(cx,cy,cam,aspect){
  const [x,y,z]=cam.basis
  const dir=add(add(mul(z,-1),x,cx*aspect/cam.f),y,cy/cam.f)
  let dist=Infinity,hit
  for(const [id,p,w,h,[u,v,n]] of targets){
   const depth=dot(add(p,cam.eye,-1),n)/dot(dir,n)
   if(depth<=0||depth>=dist)continue
   const rel=add(add(cam.eye,dir,depth),p,-1)
   if(Math.abs(dot(rel,u))<=w/2&&Math.abs(dot(rel,v))<=h/2){
    hit=id;dist=depth
   }
  }
  return hit
 }
 return {panel,box,turn,targets,pick,
  get vertexCount(){return count/13},
  triangles(batch){
   if(count+batch.length>data.length){
    const next=new Float32Array(Math.max(data.length*2,count+batch.length))
    next.set(data);data=next
   }
   data.set(batch,count);count+=batch.length
  },
  reset(){faces.length=count=dark.length=lights.length=targets.length=0},
  contact(p,w,h,a=.65,axis=flat){dark.push([p,w,h,axis,[.018,.008,0],7,plain,a])},
  glow(p,w,h,axis,col,a){lights.push([p,w,h,axis,col,6,plain,a])},
  finish(){
   const opaque=count
   for(const f of dark)panel(...f)
   const shaded=count
   for(const f of lights)panel(...f)
   return {data,count,opaque,shaded,faces}
  }}
}
