import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {initial,decode,variation,looks,lanes,patches,songs} from '../atelier/mix/settings.js'
import {match} from '../atelier/mix/match.js'
import {camera,timing} from '../atelier/table/plan.js'
import {direction,timeline} from '../atelier/table/arrival.js'
import {newRun} from '../src/engine.ts'
import {shopSpellKinds,spellOffer,tagOffer} from '../src/data.ts'
import {cardsFor} from '../src/tabletop/model.js'
import {musicUrl} from '../src/audio/tracks.ts'
import {createMusicPlayer} from '../src/audio/music.ts'

const read=file=>readFileSync(new URL(file,import.meta.url))
test('shop scrolls and shop tags inherit paper while owned tags retain their count',()=>{
 const run=newRun(12)
 for(const key of shopSpellKinds){
  run.shop.offers=[spellOffer(key),tagOffer('lock')]
  const [scroll,tag]=cardsFor(run,{[key]:key}).handCards
  assert.ok(scroll.spell)
  assert.equal(scroll.icon,key)
  assert.equal(scroll.tint,undefined)
  assert.equal(tag.tint,undefined)
 }
})
test('the live lens stays locked after returning to the board, including the former shake window',()=>{
 const p=JSON.parse(read('../src/tabletop/plan.json')).table
 const {ready,rise}=timeline(p)
 const v=direction(p,rise).view
 const pose=t=>camera({...direction(p,ready+t).view,steady:true},t,[p.orbitYaw,p.orbitPitch,p.orbitZoom])
 const {hit}=timing(v)
 for(let i=0;i<=80;i++)assert.deepEqual(pose(hit-.6+.02*i),pose(rise-ready))
})
test('all soundbench sizes start with one stable position per fighter and all three attack classes',()=>{
 for(const n of [3,7,12,16]){
  const {first,frames}=match(n,300)
  assert.equal(new Set(Object.values(first.runtime.actors).map(a=>JSON.stringify(a.position))).size,n*2)
  assert.deepEqual(new Set(frames.flatMap(f=>f.sounds)),new Set(Object.keys(lanes)))
  assert.equal(first.runtime.tick,0)
  assert.ok(frames.every((f,i)=>!i||f.at>frames[i-1].at))
 }
})
test('mix settings round-trip presets and silence and reject invalid controls or clips',()=>{
 for(const figures of Object.values(looks)){
  const set=initial();set.figures=figures;set.audio.attackBow.pool=[]
  assert.deepEqual(decode(JSON.stringify(set)),set)
 }
 const bad=initial()
 bad.audio.attackCast.pool=['missing']
 assert.throws(()=>decode(JSON.stringify(bad)))
 bad.audio.attackCast.pool=['native'];bad.figures.sharp=2
 assert.throws(()=>decode(JSON.stringify(bad)))
 assert.equal(variation([],null),undefined)
 assert.equal(variation(['a','b'],'a',()=>0),'b')
 assert.equal(variation(['a'],'a',()=>0),'a')
})
test('every attack slice exists in the mono 24 kHz reel and all six music files ship',()=>{
 const wav=read('../public/soundbench/gestures.wav'),cuts=JSON.parse(read('../atelier/mix/cuts.json'))
 assert.equal(wav.readUInt32LE(24),24000)
 assert.equal(wav.readUInt16LE(22),1)
 for(const lane of Object.values(patches))for(const key of Object.keys(lane)){
  const [start,count]=cuts[key]
  assert.ok(start>=0&&count>0&&44+2*(start+count)<=wav.length)
 }
 for(const id of ['ember','veil','march','duel'])assert.ok(read('../public/soundbench/'+id+'.mp3').length>100000)
 for(const id of ['m2','m5'])assert.ok(readFileSync(new URL(musicUrl(id))).length>100000)
 assert.equal(Object.keys(songs).length,7)
 const cfg=initial()
 for(const shop of Object.keys(songs))for(const battle of Object.keys(songs)){
  Object.assign(cfg.audio,{shop,battle})
  assert.deepEqual(decode(JSON.stringify(cfg)).audio,cfg.audio)
 }
 cfg.audio.shop='missing'
 assert.throws(()=>decode(JSON.stringify(cfg)),/曲目未收录/)
})

test('music keeps the latest choice when files load out of order and off never fetches a file',async t=>{
 const loads=new Map(),started=[],stopped=[]
 t.mock.method(globalThis,'fetch',url=>new Promise(resolve=>{
  loads.set(url.split('/').at(-1),()=>resolve({ok:true,arrayBuffer:async()=>url.split('/').at(-1)}))
 }))
 const wait=()=>new Promise(resolve=>setImmediate(resolve))
 const player=createMusicPlayer({
  state:'running',currentTime:1,decodeAudioData:async bytes=>bytes,
  createBufferSource:()=>({connect:gain=>gain,start(){started.push(this.buffer)},stop(){stopped.push(this.buffer)}}),
  createGain:()=>({connect(){},gain:{setValueAtTime(){},linearRampToValueAtTime(){},cancelScheduledValues(){}}})
 },{})
 const play=id=>{player.select(id,.2);player.ensurePlaying()}
 const a='m2-curious-theme.mp3',b='m5-action-boss-battle.mp3'
 play('m2');play('m5');loads.get(b)();await wait();loads.get(a)();await wait()
 assert.deepEqual(started,[b])
 play('m5');play('m2');await wait();play('off');await wait()
 assert.deepEqual(started,[b,a])
 assert.deepEqual(stopped,[b,a])
 assert.equal(loads.size,2)
})

test('published lighting, camera and edited attack clips match a fresh workshop draft',async()=>{
 const {attacks}=await import('../src/audio/attacks.js')
 const {live,liveLight}=await import('../atelier/mix/settings.js')
 const mix=initial(),{table}=JSON.parse(read('../src/tabletop/plan.json'))
 assert.deepEqual(mix.lighting,liveLight)
 assert.deepEqual(mix.figures,live)
 for(const [key,value] of Object.entries(live))if(key in table)assert.equal(table[key],value)
 assert.deepEqual([live.span,live.height,live.gap,live.sharp,liveLight.mode,liveLight.strength],[10.1,1,2.15,1,1,.52])
 assert.deepEqual([mix.audio.shop,mix.audio.battle,mix.audio.volume],['duel','duel',.53])
 mix.audio.edits.bolt.curve.length=0
 assert.ok(initial().audio.edits.bolt.curve.length>1)
 const raw=new Float32Array(120000).fill(.5)
 const trigger=attacks({createBuffer:()=>({copyToChannel(pcm){this.pcm=pcm}})},
  {getChannelData:()=>raw,sampleRate:24000},()=>0)
 const swing=trigger('attackSwing',0)
 assert.equal(swing.buffer.pcm.length,11449)
 assert.ok(swing.buffer.pcm.at(-1)<.003)
 assert.equal(swing.rate,.77)
 assert.equal(swing.gain,.2*1.01)
 assert.equal(trigger('attackBow',.254),undefined)
 const blade=trigger('attackSwing',.255)
 assert.equal(blade.buffer.pcm.length,Math.round((Math.round(11790*.7005)-Math.round(11790*.108))*1.26))
 assert.equal(trigger('attackBow',1).buffer.pcm.length,11760)
 assert.equal(trigger('attackCast',2).buffer.pcm.length,14484)
})
