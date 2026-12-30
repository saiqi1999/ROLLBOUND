import {Bone,Skeleton,Vector3,Matrix4,Quaternion,LoadingManager} from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {ease,mix,rad,add} from './plan.js?visitor'
const vec=(x,y,z)=>new Vector3(x,y,z)
const blend=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t))
const down=vec(0,-1,0)
const zero=vec(0,0,0),one=vec(1,1,1)
function bone(parent,name){
 const b=new Bone();b.name=name;parent?.add(b);return b
}
function place(b,pos,rotation=new Quaternion(),scale=one){
 const m=new Matrix4().compose(pos,rotation,scale)
 if(b.parent)m.premultiply(b.parent.matrixWorld.clone().invert())
 m.decompose(b.position,b.quaternion,b.scale)
 b.updateMatrixWorld(true)
}
export function gesture(p,d){
 const start=d.a.ready+p.move*p.poseStart
 return p.gesture?ease((d.t-start)/p.poseReach)*(1-ease(d.leaving*1.6))*p.posePower:0
}
// The reference is projected onto closed, faceted sections. The cowl, bent tip,
// collar and cape are separate volumes that rotate around their bind joints.
function study(){
 const points=[],indices=[],n=32
 function loft(rows,joint){
  const start=points.length
  rows.forEach(([cy,cx,half,depth,front=0,dip=0],j)=>{
   for(let i=0;i<n;i++){
    const a=i*2*Math.PI/n,z=Math.cos(a),x=Math.sin(a)
    const X=cx+half*x,Y=cy+dip*Math.max(0,z)**3
    const pos=vec((X-512)/114,(650-Y)/116,depth*z+front)
    // Inset UVs at the hem and hooked hood tip to avoid sampling the backdrop.
    let u=cx+half*x*.94
    if(joint===2&&cx<580){
     if(cy===172)u=501+x*91
     if(cy===116)u=493+x*60
     if(cy===79)u=507+x*44
     if(cy===51)u=518+x*36
     if(cy===32)u=552+x*40
     if(cy<=13)u=569+x*7
    }
    if(cy===706)u=512+x*102
    if(cy===565)u=512+x*103
    points.push({pos,uv:[u/1024,Math.max(14,Y)/1536],weights:[[joint,1]]})
    if(j){
     const k=start+n*j+i,l=start+n*j+(i+1)%n
     indices.push(k-n,k,l,l,l-n,k-n)
    }
   }
  })
 }
 loft([[1000,512,160,.94],[706,512,143,.84],[565,512,116,.86],[465,512,142,.75],[365,512,115,.74]],1)
 loft([[485,512,255,1.17,.08,52],[466,512,232,1.12,.06,44],[405,512,183,1.05,.08,33],[344,512,143,.78,.09,20],[288,512,121,.72]],1)
 loft([[415,512,218,1.21,.09,46],[388,512,187,1.17,.09,28],[341,512,158,1.09,.12,23],[311,512,143,.96,.11,18],[277,512,126,.8]],1)
 loft([[324,512,128,1,.25,34],[292,512,149,1.14,.21,26],[268,512,160,1.23,.2],[225,512,127,1.11,.19],
  [172,516,107,1.02,.15],[116,527,84,.91,.13],[79,537,70,.68,.12],[51,546,55,.51,.12],
  [32,565,55,.36,.12],[13,574,27,.21,.12],[7,573,1,.012,.12]],2)
 loft([[31,568,30,.32,.1],[33,606,17,.24,.1],[47,633,10,.19,.11],[66,642,7,.12,.11],[90,650,2,.032,.12]],2)
 return {points,indices,study:true}
}
export async function parseModel(bytes){
 if(bytes.byteLength>48e6)throw Error('请导入 48 MB 以内的 GLB')
 const data=new DataView(bytes)
 if(data.getUint32(0,true)!==0x46546c67||data.getUint32(4,true)!==2)throw Error('请选择 GLB 2.0 文件')
 const json=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,data.getUint32(12,true))))
 if([...json.buffers||[],...json.images||[]].some(x=>x.uri))throw Error('请把贴图和网格嵌入 GLB 文件')
 const manager=new LoadingManager()
 manager.setURLModifier(url=>{if(!url.startsWith('blob:'))throw Error('仅接受内嵌资源');return url})
 const model=await new GLTFLoader(manager).parseAsync(bytes,'')
 const root=model.scene
 root.updateMatrixWorld(true)
 const points=[],indices=[],maps=[]
 let lo=Infinity,hi=-Infinity,left=Infinity,right=-Infinity,back=Infinity,front=-Infinity
 root.traverse(o=>{
  if(!o.isMesh)return
  const g=o.geometry,attr=g.attributes.position,uv=g.attributes.uv
  const material=Array.isArray(o.material)?o.material[0]:o.material,tex=material?.map?.image
  if(tex&&!maps.includes(tex))maps.push(tex)
  if(maps.length>4)throw Error('请将贴图合并至四张以内')
  const start=points.length
  if(indices.length+(g.index?.count??attr.count)>300000)throw Error('请将模型简化到十万三角面以内')
  for(let i=0;i<attr.count;i++){
   const pos=vec().fromBufferAttribute(attr,i).applyMatrix4(o.matrixWorld)
   lo=Math.min(lo,pos.y);hi=Math.max(hi,pos.y);left=Math.min(left,pos.x);right=Math.max(right,pos.x);back=Math.min(back,pos.z);front=Math.max(front,pos.z)
   points.push({pos,uv:tex&&uv?[uv.getX(i),uv.getY(i)]:null,map:maps.indexOf(tex),color:material?.color?.toArray()||[.4,.4,.5]})
  }
  for(let i=0;i<(g.index?.count??attr.count);i++)indices.push(start+(g.index?g.index.getX(i):i))
 })
 if(!(hi>lo&&right>left)||!indices.length||indices.length%3)throw Error('模型没有有效的人形网格')
 const scale=10/(hi-lo)
 for(const point of points){
  const v=point.pos.sub(vec((left+right)/2,lo,(front+back)/2)).multiplyScalar(scale)
  v.y-=4.5
  const x=Math.abs(v.x),arm=v.x<0?3:6
  const head=ease((v.y-2.59)/.54)
  const side=ease((x-.93)/.46)*ease((v.y+.87)/.78)*(1-ease((v.y-1.87)/.62))
  const u=ease((x-1.58)/.52),w=ease((x-2.31)/.52)
  point.weights=[[1,(1-side)*(1-head)],[2,head],[arm,side*(1-u)],[arm+1,side*u*(1-w)],[arm+2,side*w]].filter(a=>a[1]>0)
 }
 return {points,indices,maps}
}
function identityRig(){
 const root=bone(null,'Root'),chest=bone(root,'Spine'),head=bone(chest,'Head'),list=[root,chest,head]
 head.position.y=2.66
 for(const sign of [-1,1]){
  const side=sign<0?'L':'R'
  const upper=bone(chest,'UpperArm.'+side),fore=bone(upper,'Forearm.'+side),hand=bone(fore,'Hand.'+side)
  upper.position.set(sign*1.16,1.94,0);fore.position.set(sign*.73,-1.02,0);hand.position.set(sign*.69,-1.06,0)
  list.push(upper,fore,hand)
 }
 root.updateMatrixWorld(true)
 return new Skeleton(list)
}
// Insert indexed, skinned triangles ahead of the translucent pass. They share
// the actual desk's depth, shadows, focus, grading and letterboxing.
function submit(m,vertices){
 const finish=m.finish
 m.finish=()=>{
  m.finish=finish
  const batch=finish(),size=vertices.length
  const data=new Float32Array(batch.count+size)
  data.set(vertices);data.set(batch.data.subarray(0,batch.count),size)
  return {...batch,data,opaque:batch.opaque+size,shaded:batch.shaded+size,count:batch.count+size}
 }
}
export function createKeeper(atlas,image){
 const rig=identityRig(),bones=rig.bones,model=study()
 let current=model,buffer,needMap=true
 function set(mesh){
  current=mesh||model;needMap=true
  buffer=new Float32Array(current.indices.length*13)
  for(const pt of current.points){pt.out=vec();pt.normal=vec()}
 }
 set()
 function texture(){
  if(!needMap&&!atlas.dirty)return
  needMap=false
  const c=atlas.getContext('2d'),maps=current.study?[image]:current.maps
  for(let i=0;i<maps.length;i++)c.drawImage(maps[i],i*512,1352,510,690)
  atlas.dirty=true
 }
 function start(p,d,where,yaw,tilt){
  if(atlas.dirty)needMap=true
  const s=p.modelSize*p.bodyScale
  const g=gesture(p,d)
  const rot=new Quaternion().setFromAxisAngle(vec(0,1,0),yaw+p.modelYaw*rad)
  place(bones[0],vec(...where),rot,vec(s,s,s))
  bones[1].rotation.x=(p.gesture===3?.26:.04)*g
  bones[2].rotation.set(tilt+.055*g,p.headTurn*rad*g,-.051*g)
  bones[2].scale.x=p.hood
  bones[0].updateMatrixWorld(true)
  return g
 }
 function arm(sign,a,b,c,v){
  const idx=sign<0?3:6
  const joints=[a,b,c,add(c,v,1)]
  for(let j=0;j<3;j++){
   const axis=vec(...joints[j+1]).sub(vec(...joints[j]))
   const rot=new Quaternion().setFromUnitVectors(j===2?down:vec(sign*.56,-.83,0).normalize(),axis.normalize())
   place(bones[idx+j],vec(...joints[j]),rot)
  }
 }
 const transforms=bones.map(()=>new Matrix4())
 const tmp=vec(),ab=vec(),ac=vec()
 function draw(m){
  texture()
  const {points,indices}=current
  transforms.forEach((mat,i)=>mat.multiplyMatrices(bones[i].matrixWorld,rig.boneInverses[i]))
  for(const pt of points){
   pt.out.copy(zero);pt.normal.copy(zero)
   for(const [joint,w] of pt.weights)pt.out.addScaledVector(tmp.copy(pt.pos).applyMatrix4(transforms[joint]),w)
  }
  for(let i=0;i<indices.length;i+=3){
   const a=points[indices[i]],b=points[indices[i+1]],c=points[indices[i+2]]
   const n=ab.subVectors(c.out,a.out).cross(ac.subVectors(b.out,a.out)).normalize()
   if(!current.study)n.negate()
   a.normal.add(n);b.normal.add(n);c.normal.add(n)
  }
  let cursor=0
  for(const idx of indices){
   const pt=points[idx],{out,uv,normal}=pt
   out.toArray(buffer,cursor);normal.normalize().toArray(buffer,cursor+3)
   cursor+=6
   buffer[cursor++]=uv?((pt.map||0)*512+uv[0]*510)/2048:0
   buffer[cursor++]=uv?(1352+uv[1]*690)/2048:0
   const light=.85+.28*Math.max(0,normal.x*.43+normal.y*.4+normal.z*.7)
   for(let j=0;j<3;j++)buffer[cursor++]=uv?light:(pt.color?.[j]??.4)
   buffer[cursor++]=uv?10:0;buffer[cursor++]=1
  }
  submit(m,buffer)
 }
 return {set,start,arm,draw,get external(){return !current.study}}
}
