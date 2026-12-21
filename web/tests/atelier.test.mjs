import test from 'node:test'
import assert from 'node:assert/strict'
import {defaults,parse,defs} from '../atelier/options.js'
import {rune} from '../atelier/runes.js'
import {tagIds} from '../src/magic-tags.ts'

test('RB2 keeps all five drafts, tag requests, panel positions and separate endings',()=>{
 const a=defaults()
 a.end[1].title='归途'
 a.tags.sacrifice.note='暗红 / 封印（双层）'
 a.tags.sacrifice.redraw=true
 a.hand.count=12
 a.wheel.duration=490
 a.layout.shop={金币:{...defs('region'),x:-13.5,visible:false}}
 a.ui.skin=3
 assert.notEqual(a.end[0].title,a.end[1].title)
 assert.deepEqual(parse(JSON.stringify(a)),a)
 assert.deepEqual(Object.keys(a.tags),tagIds)
 for(const id of tagIds)assert.doesNotMatch(rune(id,a.tags[id]),/undefined/)
})
test('RB2 rejects scene-only data and unsafe or out-of-range settings',()=>{
 for(const mutate of [p=>p.version='RB1',p=>p.hand.count=100,p=>p.tags.lock.color='unsafe',p=>p.end.pop(),p=>p.end[0].scene=-1]){
  const p=defaults()
  mutate(p)
  assert.throws(()=>parse(JSON.stringify(p)))
 }
})
