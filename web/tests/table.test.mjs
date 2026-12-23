import test from 'node:test'
import assert from 'node:assert/strict'
import {initial,encode,parse,fields,timing,camera,dot,add,axes} from '../atelier/table/plan.js'
import {vertexStream,flat} from '../atelier/table/geometry.js'

test('table settings round trip independently of RB2, including boundary values',()=>{
 assert.equal(Object.keys(initial).length,fields.length)
 for(const edge of [0,1]){
  const p=Object.fromEntries(fields.map(([k,,v,a,b])=>[k,typeof v==='string'?'#132157':Array.isArray(a)?edge*(a.length-1):edge?b:a]))
  assert.deepEqual(parse(encode(p)),p)
 }
 assert.throws(()=>parse('{"version":"RB2"}'))
 for(const o of [{paper:'<img>'},{wood:1.5},{power:null},{angle:100},{limit:0}]){
  assert.throws(()=>parse(encode(o)))
 }
})
test('last row finishes standing and the camera settles before the charge',()=>{
 for(const p of [initial,{...initial,delay:3,stagger:.65,rise:5},{...initial,move:8,curtain:3}]){
  const seq=timing(p)
  assert.ok(seq.deploy>seq.up&&seq.charge>p.move)
  assert.ok(seq.charge>seq.deploy&&seq.hit>seq.charge&&seq.total>seq.hit)
  for(const time of [0,seq.up,seq.deploy,seq.charge,seq.hit,seq.total]){
   const {basis,eye}=camera(p,time,0)
   assert.ok(eye[1]>0)
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)assert.ok(Math.abs(dot(basis[i],basis[j])-Number(i===j))<1e-6)
  }
 }
})
test('ray picks the closest physical surface in front of a perspective lens',()=>{
 const stream=vertexStream()
 const cam=camera(initial,0,0)
 const pos=add(cam.eye,cam.basis[2],-cam.d)
 stream.targets.push(['hand',add(cam.eye,cam.basis[2],-4),1,2,cam.basis],['card',pos,1,2,flat],['hidden',add(cam.eye,cam.basis[2],3),4,5,axes(0,0)])
 assert.equal(stream.pick(0,0,cam,1.9),'hand')
 assert.equal(stream.pick(.97,0,cam,1.9),undefined)
 stream.reset()
 assert.equal(stream.pick(0,0,cam,1.9),undefined)
})
test('a rotated and zoomed preview can be saved and recreated',()=>{
 const p={...initial,orbitYaw:-35,orbitPitch:12,orbitZoom:.83}
 const q=parse(encode(p))
 const view=a=>camera(a,2.2,0,[a.orbitYaw,a.orbitPitch,a.orbitZoom])
 assert.deepEqual(view(p),view(q))
})
