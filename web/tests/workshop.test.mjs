import {test} from 'node:test'
import assert from 'node:assert/strict'
import {normalFrame} from '../scripts/table-normals.mjs'
import {blank,clips,processPCM,slicePCM} from '../atelier/mix/clip.js'
import {initial,decode,lightingLooks} from '../atelier/mix/settings.js'
import {readDraft,writeParts,version} from '../atelier/draft.js'
import {unpack} from '../atelier/route.js'
import route from '../src/route.json' with {type:'json'}

test('animated normal tiles have a flat centre, correct up axis and no neighbouring-frame contribution',()=>{
 const size=11,w=size*2
 const src=new Uint8Array(w*size*4).fill(255),dst=new Uint8Array(src.length)
 const at=(x,y)=>Array.from(dst.subarray(4*(x+y*w),4*(x+y*w)+4))
 normalFrame(src,dst,w,0,0,size,size)
 assert.deepEqual(at(5,5),[128,128,255,255])
 assert.ok(at(0,5)[0]<128&&at(10,5)[0]>128)
 assert.ok(at(5,0)[1]>128&&at(5,10)[1]<128)
 const a=dst.slice()
 for(let y=0;y<size;y++)src.fill(0,4*(y*w+size),4*(y+1)*w)
 normalFrame(src,dst,w,0,0,size,size)
 assert.deepEqual(dst,a)
 src[3]=0;normalFrame(src,dst,w,0,0,size,size)
 assert.deepEqual(at(0,0),[128,128,255,255])
})
test('all 15 cues use exact clock boundaries and do not include a neighbouring sample',()=>{
 assert.equal(Object.keys(clips).length,15)
 for(const [key,{range:[a,n]}] of Object.entries(clips)){
  const values=new Float32Array(a+n+1).fill(1,a,a+n)
  const pcm=slicePCM({sampleRate:24000,getChannelData:()=>values},key)
  assert.equal(pcm.length,n)
  assert.ok(pcm.every(x=>x===1))
  assert.deepEqual(processPCM(pcm,blank()),pcm)
 }
})
test('rendered audio honours trim, speed, dB interpolation, edge fades and shaping without changing source',()=>{
 const x=Float32Array.of(0,.2,.4,.6,.8,.9,1,.6,.4,.2)
 const original=x.slice()
 const y=processPCM(x,{...blank(),start:.2,end:.8,stretch:2,db:-6})
 assert.equal(y.length,12)
 assert.ok(Math.abs(y[0]-.4*10**(-6/20))<1e-6)
 assert.ok(Math.abs(y.at(-1)-.6*10**(-6/20))<1e-6)
 const z=processPCM(new Float32Array(5).fill(1),{...blank(),curve:[[0,0],[.5,-20],[1,0]],attack:.1,release:.1})
 assert.equal(z[0],0);assert.equal(z[4],0)
 assert.ok(Math.abs(z[1]-10**(-10/20))<1e-6&&Math.abs(z[2]-.1)<1e-6)
 const shapes=[0,1,2].map(shape=>processPCM(x,{...blank(),drive:3,shape})[3])
 assert.equal(new Set(shapes).size,3)
 assert.deepEqual(x,original)
})
test('workshop migrates previous battle presets and rejects invalid lamps, wave shapes and unordered nodes',()=>{
 const old=initial()
 delete old.lighting;delete old.audio.edits
 const migrated=initial()
 migrated.audio.edits={}
 assert.deepEqual(decode(JSON.stringify(old)),migrated)
 for(const lighting of Object.values(lightingLooks)){
  const cfg=initial()
  cfg.lighting=lighting;cfg.audio.edits.attackCast1=blank()
  assert.deepEqual(decode(JSON.stringify(cfg)),cfg)
 }
 for(const change of [{curve:[[0,0],[0,12],[1,0]]},{curve:[[0,1],[1,14]]},{start:.8,end:.7},{db:-80},{shape:3}]){
  const cfg=initial()
  cfg.audio.edits.swish={...blank(),...change}
  assert.throws(()=>decode(JSON.stringify(cfg)))
 }
 const bad=initial();bad.lighting.mode=3
 assert.throws(()=>decode(JSON.stringify(bad)))
})
test('section writes keep other workshop sections and never touch the game save',()=>{
 const memory=new Map([['rollbound.battle-mix.1',JSON.stringify(initial())],['rollbound.table.laboratory.1','{"table":{"a":8}}'],['game','kept']])
 const descriptor=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)}})
 try{
  writeParts({route});writeParts({design:{version:'RB2'}})
  const joined=readDraft()
  assert.equal(joined.version,version)
  assert.equal(joined.desk.table.a,8);assert.deepEqual(joined.mix,initial())
  assert.equal(joined.design.version,'RB2')
  assert.deepEqual(unpack(JSON.stringify(joined.route),31,9,31),route.rounds)
  assert.equal(memory.get('game'),'kept')
 }finally{
  if(descriptor)Object.defineProperty(globalThis,'localStorage',descriptor)
  else delete globalThis.localStorage
 }
})
