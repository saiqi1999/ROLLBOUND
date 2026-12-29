import {Vector3} from 'three'
import {parseModel,gesture} from './keeper.js'
import {ease,axes,add,rad,clamp} from './plan.js'
import {flat} from './geometry.js'
import {rgb} from './light.js'

export const catalog={
 pet:[
  ['原版 · 木箱'],
  ['铜箍兽 · 橡木獠牙','iron','Grab3D','https://grab3d.com/models/creatures/treasure-chest-mimic/'],
  ['长舌匣 · 骷髅锁','fang','Mint','https://mint.gg/free-3d-models/fantasy-mimic-chest'],
  ['独眼匣 · 窃金者','coffer','Quaternius','https://poly.pizza/m/B8HrWzkuNp']],
 rival:[
  ['原版 · 黑袍旅人'],
  ['无面持镰者','shade','Mint','https://mint.gg/free-3d-models/grim-reaper-character'],
  ['荆冠巫妖','crown','Mint','https://mint.gg/free-3d-models/lich-undead-sorcerer'],
  ['蒙面游盗','thief','Grab3D','https://grab3d.com/models/characters/hooded-rogue/']]
}
// The importer normalizes GLBs to 10 units tall. A full live fan needs
// pages 22–23 for cards, so its mimic uses a separate prop texture.
function prepare({points,indices,maps},key){
 const a=new Vector3(),b=new Vector3()
 for(const pt of points){pt.n=new Vector3();pt.out=new Vector3()}
 for(let i=0;i<indices.length;i+=3){
  const u=points[indices[i]],v=points[indices[i+1]],w=points[indices[i+2]]
  const n=a.subVectors(v.pos,u.pos).cross(b.subVectors(w.pos,u.pos)).normalize()
  u.n.add(n);v.n.add(n);w.n.add(n)
 }
 for(const pt of points)pt.n.normalize()
 const batch=new Float32Array(indices.length*13)
 let dirty=true
 return {key,paint(m,atlas,pet,warp){
  const separate=pet&&atlas.props, sheet=separate||atlas
  const [l,t,w,h]=separate?[3,3,506,506]:pet?[1538,676,506,324]:[2,1352,508,686]
  if(dirty||(separate?sheet.petKey!==key:atlas.dirty)){
   sheet.getContext('2d').drawImage(maps[0],l,t,w,h)
   if(separate)sheet.petKey=key
   dirty=false;sheet.dirty=true
  }
  for(const v of points)warp(v)
  let ptr=0
  for(const i of indices){
   const pt=points[i],{uv,n,out,k}=pt
   batch[ptr++]=out.x;batch[ptr++]=out.y;batch[ptr++]=out.z
   batch[ptr++]=n.x;batch[ptr++]=n.y;batch[ptr++]=n.z
   batch[ptr++]=(l+clamp(uv[0])*w)/sheet.width;batch[ptr++]=(t+clamp(uv[1])*h)/sheet.height
   batch[ptr++]=k;batch[ptr++]=k;batch[ptr++]=k
   batch[ptr++]=separate?15:10;batch[ptr++]=1
  }
  m.triangles(batch)
 }}
}
const cache=new Map()
async function fetchPiece(key){
 if(!cache.has(key)){
  const promise=fetch(import.meta.env.BASE_URL+'reliquary/'+key+'.glb')
   .then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.arrayBuffer()})
   .then(parseModel).then(mesh=>prepare(mesh,key))
  cache.set(key,promise)
  promise.catch(()=>cache.delete(key))
 }
 return cache.get(key)
}
export function collection(atlas,original,s,notify){
 let costume,beast,actor,custom=false
 const status={},request={}
 function update(){
  for(const type of ['pet','rival']){
   const index=s.kit[type],key=catalog[type][index][1]||''
   if(request[type]===key)continue
   request[type]=key
   if(type==='pet')beast=null
   else{custom=false;costume=null;original?.set()}
   status[type]=key?'读取中':'原版'
   if(!key)continue
   fetchPiece(key).then(obj=>{
    if(request[type]!==key)return
    if(type==='pet')beast=obj
    else costume=obj
    atlas.dirty=true;status[type]='已就绪';notify(status)
   }).catch(()=>{
    if(request[type]!==key)return
    status[type]='载入失败，已回退原版';delete request[type];notify(status)
   })
  }
  notify(status)
 }
 const rig={
  get external(){return !!costume||!!original?.external},
  start(p,d,mid,yaw,tilt){
   if(!costume)return original?.start(p,d,mid,yaw,tilt)
   const g=gesture(p,d)
   actor={p,d,mid,yaw,tilt,g}
   return g
  },
  arm(...args){if(!costume)original?.arm(...args)},
  draw(m){
   if(!costume)return original?.draw(m)
   const {p,mid,yaw,tilt,g,d}=actor
   const thief=costume.key==='thief',crown=costume.key==='crown'
   const angle=yaw+rad*p.modelYaw,scale=p.modelSize*p.bodyScale
   const lean=g*(p.gesture===3?.22:.042)+d.sit*(1-d.sit)*.33
   // Preserve built-in grip and staff alignment on the two robed meshes.
   const sn=Math.sin(angle),cs=Math.cos(angle)
   const yawHead=rad*p.headTurn*g,c=Math.cos(yawHead),h=Math.sin(yawHead)
   const pitch=tilt*.65+.04*g,ct=Math.cos(pitch),st=Math.sin(pitch)
   costume.paint(m,atlas,false,pt=>{
    const v=pt.pos,n=pt.n
    let x=v.x+(crown?.21:0),y=v.y-.52,z=v.z
    const head=ease((y-2.68)/.84)*(1-ease((Math.abs(x)-.82)/.65))
    const u=x*p.hood,w=(y-3)*st+z*ct
    x+=(c*u+h*w-x)*head
    y+=((y-3)*ct-z*st+3-y)*head
    z+=(w*c-u*h-z)*head
    const arm=ease((Math.abs(v.x)-.99)/.6)*(1-ease((y-1.8)/1.3))
    if(thief){
     z+=arm*(1.8*d.sit+.32*Math.sin(d.step*12)*Math.sign(x))
     y+=arm*(.34*d.sit+g*(x<0?.51:.02))
     x-=Math.sign(x)*arm*.35*d.sit
    }else if(p.gesture===2)y+=arm*g*.21
    z+=lean*y
    pt.out.set(mid[0]+scale*(x*cs+z*sn),mid[1]+scale*y,mid[2]+scale*(z*cs-x*sn))
    const edge=Math.pow(1-Math.abs(n.z),3)
    const veil=thief?1-s.kit.veil*head*ease((y-3.02)/.59):1
    pt.k=veil*s.kit.rivalLight*(.55+.68*Math.max(0,-.67*n.x+.38*n.y+.44*n.z)+edge*p.edgeLight*.94)
   })
  }
 }
 function pet(m,p,time,jaw,kick,away){
  if(!beast)return
  const S=p.petScale*(1-.17*away),[X,,Z]=axes(p.petTurn,0)
  const base=[p.petX-3.6*away,.025,p.petZ-1.84*away]
  const eye=beast.key==='coffer',tongue=beast.key==='fang'
  const lift=eye?7.14:tongue?6.64:5.96,unit=S*(eye?.217:.179)
  const bob=Math.sin(time*2.4)*.019+.093*jaw-.084*kick
  const rot=(jaw-.42)*p.gape*rad*.5+.029*Math.sin(time*2.1)
  const c=Math.cos(rot),b=Math.sin(rot),hinge=eye?1.7:3.1
  const mouth=add(add(base,[0,1,0],(lift+bob*4)*unit),Z,(eye?1.85:3.07)*unit)
  m.contact([base[0],.03,base[2]],2.93*S,2.52*S,.94)
  beast.paint(m,atlas,true,pt=>{
   const v=pt.pos,n=pt.n
   let x=v.x,y=v.y+4.5,z=v.z
   const lid=ease((y-lift+1.1)/2.2)*(eye?1-ease((Math.abs(x)-2.14)/.73):1)
   const depth=z+hinge
   y+=((y-lift)*(c-1)+depth*b)*lid
   z+=(depth*(c-1)-(v.y+4.5-lift)*b)*lid
   y*=1+bob
   pt.out.set(base[0]+unit*(X[0]*x+Z[0]*z),base[1]+unit*y,base[2]+unit*(X[2]*x+Z[2]*z))
   pt.k=s.kit.petLight*(.63+.65*Math.max(0,-.51*n.x+.68*n.y+.54*n.z)+.3*jaw)
  })
  m.glow(mouth,S*1.72,S*1.4,flat,rgb(p.petEye),.63*jaw)
  return mouth
 }
 return {update,rig,pet,setKeeper(value){original=value},get custom(){return custom},setCustom(mesh){
  request.rival='';custom=!!mesh;costume=null;original.set(mesh);atlas.dirty=true
  status.rival=custom?'本地模型':'原版';notify(status)
 }}
}
