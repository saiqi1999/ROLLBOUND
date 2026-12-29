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
  const stub={getContext:()=>({save(){},restore(){},translate(){},scale(){},fill(){}})}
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
