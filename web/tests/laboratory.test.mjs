import test from 'node:test'
import assert from 'node:assert/strict'
import {initial as p,parse,encode,timeline,direction} from '../atelier/table/arrival.js'
import {dissolve,links,rotateIndex,rollTiming,orbit,linkLength,formation,fighterHeight} from '../atelier/table/lab.js'
import {linesFor} from '../atelier/table/prefab.js'
import {parseModel,gesture,createKeeper} from '../atelier/table/keeper.js'
import {rotate} from '../atelier/table/board.js'
import {battleUnitScale} from '../src/battle/presentation.ts'
import {heroes,foes} from '../atelier/table/surfaces.js'
import {unitEffectText} from '../src/data.ts'
import {vertexStream} from '../atelier/table/geometry.js'
import {camera} from '../atelier/table/plan.js'
import {visitor} from '../atelier/table/visitor.js'

test('lab controls round trip and every description fits without dropping text',()=>{
 assert.deepEqual(parse(encode(p)),p)
 for(const kind of [...heroes,...foes])for(const n of [3,4]){
  const txt=unitEffectText(kind)
  const rows=linesFor(txt,n,10)
  assert.ok(rows.length<=n)
  assert.equal(rows.join(''),txt.replace(/\s/g,''))
 }
 for(const fields of [{burnSize:7},{source:0},{markSize1:9},{descRows:5},{gesture:4}]){
  assert.throws(()=>parse(encode(fields)))
 }
})
test('each card lands once in the rotated slot, then its neighbors can orbit',()=>{
 const slots=Array.from({length:16},(_,i)=>i+1),dest=rotate(slots)
 const time=rollTiming(p,slots.length)
 assert.ok(time.swallowed<time.out)
 for(let i=0;i<16;i++){
  assert.equal(dest[rotateIndex(i)],slots[i])
  assert.ok(time.out+i*p.beat+p.deal<=time.landed+1e-9)
 }
 const {anchor,related}=links(dest,p)
 assert.equal(anchor,5)
 assert.deepEqual(related,[0,1,2,4,6,8,9,10])
 assert.equal(orbit(p,p.liftTime*.5,false).light,0)
 assert.ok(orbit(p,p.liftTime*.5,true).light>0)
 for(const t of [0,linkLength(p)])for(const x of orbit(p,t,true).offset)assert.ok(Math.abs(x)<1e-8)
 for(const dir of [0,1,2,3])for(let i=0;i<30;i++){
  const d=dissolve({...p,burnFlow:dir},i/30,(i*5%30)/30)
  assert.ok(d>=0&&d<=1)
 }
})
test('the two formations mirror each other and scale only after leaving the card',()=>{
 for(let i=0;i<16;i++){
  const a=formation(p,i,16,false),b=formation(p,i,16,true)
  assert.ok(a[0]<0&&b[0]>0&&a[0]===-b[0]&&a[2]===b[2])
 }
 for(const hp of [10,100,1000,1e5,2e9])assert.equal(fighterHeight(p,hp),p.height*battleUnitScale(hp))
})
test('the rig follows the name beat and contributes a finite opaque mesh to the tabletop',async()=>{
 const a=timeline(p),d=direction(p,a.shown+.05)
 assert.equal(gesture(p,direction(p,a.ready)),0)
 assert.ok(gesture(p,d)>.95)
 assert.equal(gesture(p,direction(p,a.rise)),0)
 const rig=createKeeper({getContext:()=>({drawImage(){}})},{}),m=vertexStream()
 for(const gesture of [0,1,2,3]){
  m.reset()
  visitor({m,cam:camera(d.view,d.local)},{...p,gesture},d,rig)
  const {count,opaque,data}=m.finish()
  assert.ok(count>opaque&&opaque>0&&data.subarray(0,count).every(Number.isFinite))
 }
 await assert.rejects(parseModel(new ArrayBuffer(40)))
})
test('the GLB loader binds embedded mesh vertices without fetching remote resources',async()=>{
 const positions=new Float32Array([-.4,0,0,.4,0,0,0,2,.08])
 const data={asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],
  meshes:[{primitives:[{attributes:{POSITION:0}}]}],accessors:[{bufferView:0,componentType:5126,type:'VEC3',count:3,min:[-.4,0,0],max:[.4,2,.08]}],
  bufferViews:[{buffer:0,byteLength:positions.byteLength}],buffers:[{byteLength:positions.byteLength}]}
 function pack(){
  const s=JSON.stringify(data),json=Buffer.from(s.padEnd(Math.ceil(s.length/4)*4))
  const bytes=Buffer.alloc(28+json.length+positions.byteLength)
  for(const [at,num] of [[0,0x46546c67],[4,2],[8,bytes.length],[12,json.length],[16,0x4e4f534a],[20+json.length,positions.byteLength],[24+json.length,0x004e4942]])bytes.writeUInt32LE(num,at)
  json.copy(bytes,20);Buffer.from(positions.buffer).copy(bytes,28+json.length)
  return bytes.buffer
 }
 const mesh=await parseModel(pack())
 assert.equal(mesh.indices.length,3)
 assert.ok(mesh.points.every(v=>Math.abs(v.weights.reduce((sum,[,w])=>sum+w,0)-1)<1e-6))
 data.buffers[0].uri='bad.bin'
 await assert.rejects(parseModel(pack()),/嵌入/)
})
