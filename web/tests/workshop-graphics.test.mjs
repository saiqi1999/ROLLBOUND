import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('vertex inputs and the optional normal lighting uniforms never share a link name',()=>{
 const read=file=>readFileSync(new URL('../atelier/'+file,import.meta.url),'utf8');
 const vertex=read('table/light.js').split('const fragment=')[0];
 const light=read('mix/relight.js');
 const attributes=[...vertex.matchAll(/\bin\s+\w+\s+(\w+);/g)].map(m=>m[1]);
 const uniforms=[...light.matchAll(/\buniform\s+\w+\s+([^;]+);/g)].flatMap(m=>m[1].split(',').map(name=>name.trim()));
 assert.ok(attributes.length>=5&&uniforms.length>=5);
 for(const name of attributes)assert.ok(!uniforms.includes(name),name);
});

test('a second tap on the overlapping edge of the report cannot close statistics or skip a page',async()=>{
 const {paperActions}=await import('../atelier/mix/hud.js')
 const dispatch=paperActions(),calls=[]
 const state={screen:'loss',act(cmd,value){
  calls.push([cmd,value])
  if(cmd==='screen')this.screen=value
 }}
 const tap=(ms,x=283,detail=1)=>({timeStamp:ms,clientX:x,clientY:412,detail})
 dispatch(tap(100),state,'loss','screen','stats')
 dispatch(tap(110),state,'loss','screen','stats')
 dispatch(tap(220,285),state,'stats','screen','loss')
 dispatch(tap(240,273),state,'stats','page',1)
 assert.equal(state.screen,'stats')
 assert.deepEqual(calls,[['screen','stats']])
 dispatch(tap(250,227),state,'stats','page',1)
 dispatch(tap(285,227),state,'stats','page',2)
 assert.deepEqual(calls.slice(1),[['page',1],['page',2]])
 dispatch(tap(290),state,'stats','screen','loss')
 dispatch(tap(300,283,0),state,'loss','screen','stats')
 assert.equal(state.screen,'stats')
 dispatch(tap(400),state,'stats','screen','loss')
 dispatch(tap(810),state,'loss','screen','stats')
 assert.equal(state.screen,'stats')
})

test('the workshop switches renderer in place if WebGL is lost during loading or during a preview',async()=>{
 const before=globalThis.location
 try{
  let reloads=0
  globalThis.location={search:'',href:'https://example.org/mix.html#hud',replace(){reloads++}}
  const {graphics}=await import('../atelier/mix/portable.js')
  for(const early of [false,true]){
   const canvas=new EventTarget()
   canvas.getContext=()=>({})
   let recoveries=0,updates=0
   const mode=graphics(canvas,()=>updates++)
   const lose=()=>canvas.dispatchEvent(new Event('webglcontextlost',{cancelable:true}))
   if(early)assert.equal(lose(),false)
   mode.onContextLoss(()=>recoveries++)
   if(!early)assert.equal(lose(),false)
   lose()
   assert.equal(recoveries,1)
   assert.equal(updates,1)
   assert.equal(reloads,0)
  }
 }finally{
  if(before===undefined)delete globalThis.location
  else globalThis.location=before
 }
})
