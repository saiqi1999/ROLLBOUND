import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {defaults,decodeKit,sets} from '../atelier/table/kits.js'
import {catalog} from '../atelier/table/collectibles.js'
import {initial,parse} from '../atelier/table/arrival.js'
import {studioTools} from '../atelier/table/implements.js'
import {vertexStream} from '../atelier/table/geometry.js'
import {inks,swatches} from '../atelier/table/grading.js'

test('workshop kits round-trip without changing the playable tabletop schema',()=>{
 for(const [,kit] of sets){
  const data=JSON.stringify({version:'RB3D-1',table:initial,kit})
  assert.deepEqual(parse(data),initial)
  assert.deepEqual(decodeKit(JSON.parse(data).kit),kit)
 }
 assert.deepEqual(decodeKit(),defaults)
 assert.throws(()=>decodeKit({pet:4}))
 assert.throws(()=>decodeKit({mix:Infinity}))
 assert.throws(()=>decodeKit({pixel:1.5}))
 assert.throws(()=>decodeKit({swatches:['#123456']}))
 const colors=inks[2].slice(1)
 const kt=decodeKit({swatches:colors})
 colors[0]=''
 assert.deepEqual(swatches(kt),inks[2].slice(1))
})
test('all six studio models are local, textured, self-contained GLB 2.0 meshes',()=>{
 const entries=Object.values(catalog).flatMap(list=>list.slice(1))
 assert.equal(new Set(entries.map(row=>row[1])).size,6)
 for(const [,key,,source] of entries){
  const bytes=readFileSync(new URL('../public/reliquary/'+key+'.glb',import.meta.url))
  assert.equal(bytes.readUInt32LE(0),0x46546c67)
  assert.equal(bytes.readUInt32LE(4),2)
  assert.equal(bytes.readUInt32LE(8),bytes.length)
  const json=JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)))
  assert.ok(json.meshes.length>0)
  assert.equal(json.images.length,1)
  assert.ok([...json.images,...json.buffers].every(item=>!item.uri))
  assert.ok(bytes.length<400000)
  assert.ok(readFileSync(new URL('../public/reliquary/SOURCES.md',import.meta.url),'utf8').includes(source))
 }
})
test('tools have individually pickable surfaces and finite geometry while moving',()=>{
 const Original=globalThis.Path2D
 globalThis.Path2D=class {}
 try{
  const stub={width:2048,height:2048,getContext:()=>({save(){},restore(){},translate(){},scale(){},fill(){}})}
  const s={kit:{...defaults}},tools=studioTools(stub,s),stream=vertexStream()
  for(const variant of [1,2,3])for(const type of ['roll','ice','fight','refresh']){
   stream.reset()
   s.fx={type,elapsed:.27}
   for(const [i,key] of ['roll','deck','ice','fight'].entries()){
    s.kit[key]=variant
    assert.equal(tools.tool(stream,initial,s,0,i,1),true)
   }
   assert.deepEqual(stream.targets.map(([id])=>id),['b0','b1','b2','b3'])
   const {data,count}=stream.finish()
   assert.ok(count>0&&count%39===0)
   assert.ok(data.subarray(0,count).every(Number.isFinite))
  }
 }finally{globalThis.Path2D=Original}
})
test('live controls keep prices and prompts separate from card textures and frost only shop cards',()=>{
 const {kit,table}=JSON.parse(readFileSync(new URL('../src/tabletop/plan.json',import.meta.url),'utf8'))
 const labels=[],c=new Proxy({fillText:text=>labels.push(text)},{get:(o,k)=>o[k]??(()=>{})})
 const props={width:1024,height:512,getContext:()=>c}
 const original=globalThis.Path2D
 globalThis.Path2D=class {}
 try{
  const tools=studioTools({props}),m=vertexStream()
  const live={disabled:[],labels:['转动 2','刷新 1','冻结','开战']}
  const s={kit,live,handCards:[{price:null},{price:3}],chosen:-1}
  function render(){
   m.reset()
   for(let i=0;i<4;i++)assert.ok(tools.tool(m,table,s,0,i,1))
   assert.deepEqual(m.targets.map(([id])=>id),['b0','b1','b2','b3'])
   const {data,count}=m.finish()
   let vertices=0
   for(let j=0;j<count;j+=13){
    if(data[j+11]!==15)continue
    vertices++
    assert.ok(data[j+6]>.5&&data[j+6]<1&&data[j+7]>0&&data[j+7]<1)
   }
   assert.ok(vertices>=24)
  }
  render()
  assert.deepEqual(labels,['2','1'])
  assert.ok(props.dirty)
  props.dirty=false
  render()
  assert.equal(props.dirty,false)
  live.labels=['跳过','刷新 1','解冻','取消']
  render()
  assert.deepEqual(labels,['2','1','跳过','解冻','取消'])
  live.motion={type:'ice',locked:false,elapsed:.49}
  const axis=[[1,0,0],[0,1,0],[0,0,1]]
  const hand=i=>tools.hand({m,cam:{basis:axis}},table,s,{axis,center:[0,0,0],size:1},i)
  m.reset();hand(0)
  assert.equal(m.finish().count,0)
  hand(1)
  assert.ok(m.finish().count>0)
  s.chosen=1
  m.reset();hand(1)
  assert.equal(m.finish().count,0)
 }finally{globalThis.Path2D=original}
})
