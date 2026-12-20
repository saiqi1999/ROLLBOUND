import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const catalog=name=>JSON.parse(readFileSync(new URL('../public/expedition/'+name+'.json',import.meta.url)))
test('expedition candidates contain independent layers, local decor and source credits',()=>{
  const scenes=catalog('scenes'),props=catalog('props'),credits=catalog('credits')
  assert.ok(scenes.length>=18)
  assert.equal(new Set(scenes.map(s=>s.name)).size,scenes.length)
  for(const item of [...scenes,...props]){
    const credit=credits[item.key]
    assert.ok(credit?.title&&credit.author&&credit.license)
    if(item.layers)assert.ok(new Set(item.layers).size>=2)
    for(const url of item.layers??[item.img,...item.frames??[]]){
      assert.match(url,/^data:image\/webp;base64,/)
      assert.equal(Buffer.from(url.split(',')[1],'base64').toString('ascii',8,12),'WEBP')
    }
  }
  for(const theme of ['水流','矿车','贝','菇','熔岩'])assert.ok(props.some(p=>p.name.includes(theme)))
})

test('approved RB1 route covers all nine rounds with valid layer overrides and decoration ids',()=>{
  const {version,rounds}=JSON.parse(readFileSync(new URL('../src/route.json',import.meta.url)))
  const scenes=catalog('scenes'),props=catalog('props')
  assert.equal(version,'RB1')
  assert.deepEqual(rounds.map(r=>r.scene),[10,5,19,21,25,23,18,26,27])
  assert.deepEqual(rounds.map(r=>r.horizon),[65,65,65,65,65,64,65,65,65])
  assert.deepEqual(rounds.map(r=>r.items.length),[2,0,2,2,2,2,4,0,0])
  for(const r of rounds){
    assert.ok(r.layer.length<=scenes[r.scene].layers.length)
    for(const {id} of r.items)assert.ok(props[id]?.img)
  }
})
