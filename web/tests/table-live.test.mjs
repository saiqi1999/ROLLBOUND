import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {newRun,startBattle,simulateBattleWindow} from '../src/engine.ts'
import {unitOffer,spellOffer,units} from '../src/data.ts'
import {tagIds} from '../src/magic-tags.ts'
import {scaledHealth} from '../src/health.ts'
import {buy,resolveSpin} from '../src/shop/rules.ts'
import {playbackFrames} from '../src/playback.ts'
import {camera,timing} from '../atelier/table/plan.js'
import {parse,groups,timeline,direction} from '../atelier/table/arrival.js'
import {fighterHeight} from '../atelier/table/lab.js'
import {maxHealth} from '../src/battle/unit-state.ts'
import {slot} from '../atelier/table/board.js'
import {fanPose} from '../atelier/table/fan.js'
import {cardsFor,closestOpen,project,corners} from '../src/tabletop/model.js'
import {combat,field,openingLength} from '../src/tabletop/combat.js'

const source=readFileSync(new URL('../src/tabletop/plan.json',import.meta.url),'utf8')
const p=parse(source)
const lens=camera(direction(p,0).view,0,[p.orbitYaw,p.orbitPitch,p.orbitZoom])
const rect={width:926,height:398,left:0,top:32}
test('live table uses the complete approved workshop preset',()=>{
 assert.deepEqual(JSON.parse(source).table,p)
 assert.equal(Object.keys(p).length,213)
 assert.deepEqual([p.fiber,p.saturation,p.descRows,p.descH,p.descW,p.descSize],[.6,.31,4,84,218,17])
 assert.deepEqual([p.move,p.rise,p.circleTime,p.circleCount,p.burnTime],[.55,1.95,.81,2,1.39])
 assert.equal(Object.keys(p).length,Object.values(groups).flat().length)
 assert.deepEqual([p.foldMs,p.edge,p.slide,p.center,p.fire,p.key,p.stain,p.paper],[155,5,190,.5,.9,'#dba670','#c39169','#eeb670'])
 assert.deepEqual([p.purseStyle,p.purseX,p.purseZ,p.purseScale,p.purseTurn],[1,4.16,-.03,.91,1])
 assert.deepEqual([p.giftHold,p.giftFlight,p.giftSize,p.giftBeat],[.2,.18,.31,.32])
 assert.deepEqual([p.purseStacks,p.purseLight,p.growth,p.rim],[1.4,1.61,1.14,.04])
 const {kit}=JSON.parse(source)
 assert.deepEqual([kit.pet,kit.rival,kit.roll,kit.fight,kit.deck,kit.ice],[1,0,2,2,1,1])
 assert.deepEqual([kit.palette,kit.mix,kit.gain,kit.bands,kit.dither,kit.glints,kit.color],[0,.38,1.43,16,.87,.92,.64])
 assert.deepEqual([p.bars,p.curtain,p.height,p.gap,p.sparks,p.trace,p.petScale,p.beat],[11,1.4,1,2.15,.79,1,1.35,.034])
})
test('projected touch targets round-trip across the whole 4×4 wheel and skip occupied and reserved slots',()=>{
 const run=newRun(1)
 for(let i=0;i<16;i++)assert.equal(closestOpen(p,lens,rect,run,...project(lens,rect,slot(p,i))),i)
 const bottom=project(lens,rect,slot(p,15))
 run.shop.offers=[unitOffer('archer'),spellOffer('surge')]
 assert.ok(buy(run,0,closestOpen(p,lens,rect,run,...bottom)))
 assert.equal(run.shop.board[15].kind,'archer')
 assert.equal(closestOpen(p,lens,rect,run,...bottom),14)
 run.roster[0].tag='lock';run.roster[0].lockedSlot=14
 assert.equal(closestOpen(p,lens,rect,run,...bottom),11)
 assert.ok(buy(run,1,11))
 assert.equal(run.shop.board[11].kind,'surge')
 assert.equal(closestOpen(p,lens,rect,run,1,1),-1)
 run.shop.board.fill(run.shop.board[11])
 assert.equal(closestOpen(p,lens,rect,run,...bottom),-1)
})
test('live cards retain prices, stacks, spell art and distinct per-unit stats without changing a run',()=>{
 const run=newRun(43)
 run.shop.offers=[unitOffer('wizard'),unitOffer('wizard'),spellOffer('surge'),unitOffer('archer')]
 buy(run,0,1);buy(run,1,5);buy(run,2,9)
 Object.assign(run.roster[0],{gainedAttack:6,gainedHealth:3,charge:1,tag:'shield'})
 const copy=structuredClone(run)
 const {slots,handCards}=cardsFor(run,{shield:'blue',surge:'spell'},[3])
 assert.equal(slots[1].attack,String(units.wizard.atk+6))
 assert.equal(slots[1].hp,String(scaledHealth(units.wizard.hp+3)))
 assert.equal(slots[1].charge,1);assert.equal(slots[1].badge,'blue')
 assert.equal(slots[5].attack,String(units.wizard.atk))
 assert.ok(slots[1].description.includes('充能'))
 assert.ok(slots[9].description.length)
 assert.ok(handCards.every(c=>c.description.length))
 assert.equal(slots[9].icon,'spell')
 assert.equal(slots[9].spell,true)
 assert.equal(slots[9].tint,undefined)
 assert.equal(handCards.at(-1).frozen,true)
 assert.deepEqual(run,copy)
 run.tagInventory=Object.fromEntries(tagIds.map(t=>[t,2]))
 run.shop.offers=newRun(43).shop.offers
 const packed=cardsFor(run,{}).handCards
 assert.equal(packed.length,tagIds.length+4)
 assert.equal(packed[0].count,2)
 const pages=new Set([16,17,24,25,26,27,28,30,32,33,40,41])
 for(const card of packed){
  assert.ok(card.tile>=18&&card.tile<48&&!pages.has(card.tile))
  pages.add(card.tile)
 }
})
test('table combat presents actual fighters, handles pause, speed, fresh summons and deaths without editing battle snapshots',()=>{
 const run=newRun(2)
 run.gold=100
 run.shop.offers=['headlessKnight','archer','guard','wizard'].map(unitOffer)
 run.shop.offers.forEach((_,i)=>buy(run,i,i))
 resolveSpin(run)
 startBattle(run)
 const mock=new Proxy({},{get:()=>()=>{}})
 const hud={getContext:()=>mock,remove(){}}
 const plan={...p,delay:timeline(p).delay}
 const viewer=combat(run.battle,plan,{addEventListener(){},removeEventListener(){},width:926,height:398},hud,false)
 assert.equal(viewer.approach,6990)
 viewer.playback(2,false)
 assert.equal(viewer.tick(.5,rect),1)
 viewer.playback(2,true)
 assert.equal(viewer.tick(.5,rect),1)
 viewer.playback(1,false)
 viewer.tick(3,rect)
 const seen=[],visible=new Set(),draw=t=>viewer.draw({m:mock,p:plan,t,cam:camera(plan,t),art:{frames:new Proxy({},{get:()=>({bounds:{h:30}})})},
  portrait(kind,point,basis,size,action,sec){assert.ok([...point,...basis.flat(),size,sec].every(Number.isFinite));visible.add(kind);seen.push({point,size})}})
 draw(4)
 assert.equal(visible.size,0)
 draw(timing(plan).deploy)
 const standing=run.battle.units.filter(u=>u.field)

 for(const [i,u] of standing.entries()){
  assert.deepEqual(seen[i].point,field(run.battle.runtime.actors[u.id].position,plan))
  assert.ok(Math.abs(seen[i].size*30-fighterHeight(p,maxHealth(u)))<1e-8)
 }
 const formed=seen.map(v=>v.point)
 for(const t of [plan.delay+plan.stagger*3+.01,openingLength(plan),timing(plan).hit+.03]){
  seen.length=0;draw(t)
  assert.deepEqual(seen.map(v=>v.point),formed)
 }
 assert.deepEqual(visible,new Set(run.battle.units.filter(u=>u.field).map(u=>u.kind)))
 const window=simulateBattleWindow(run.battle),prev=structuredClone(window)
 for(const frame of playbackFrames(window)){
  viewer.set(frame.state,frame,1,false)
  draw(viewer.tick(frame.duration/1000,rect))
 }
 assert.deepEqual(window,prev)
 viewer.close()
})

test('the legacy spacing preset leaves gold and refresh controls exposed on phones and tablets',()=>{
 for(const aspect of [1.33,1.78,2.33]){
  const rect={width:aspect*400,height:400,top:0,left:0}
  const widen=Math.max(1,1.92/aspect)
  const lens=camera({...direction(p,0).view,fov:360/Math.PI*Math.atan(Math.tan(p.fov*Math.PI/360)*widen)},0,[p.orbitYaw,p.orbitPitch,p.orbitZoom])
  const [goldX,goldY]=project(lens,rect,[p.purseX,.26,p.purseZ])
  const right=project(lens,rect,[p.buttonX+p.markX1,.26,p.markZ1])[0]
  for(const count of [4,5,8,20])for(let i=0;i<count;i++){
   const {center,axis,size}=fanPose(p,lens,aspect,count,i,0,0,0)
   const area=corners(lens,rect,['hand',center,p.width*size,p.length*size,axis])
   assert.ok(area.every(([x,y])=>x>16&&x<right-16&&(x<goldX-16||y>goldY+16)))
  }
 }
})

test('both sides hide full health, retain shields and redraw damage and healing on seek',async()=>{
 const {match}=await import('../atelier/mix/match.js')
 const {first}=match(3,32),plan={...p,delay:timeline(p).delay}
 const colors=[],c={fillRect(){colors.push(this.fillStyle)},setTransform(){},clearRect(){}}
 const viewer=combat(first,plan,{addEventListener(){},removeEventListener(){},width:926,height:398},
  {getContext:()=>c,remove(){}},true)
 const t=viewer.tick(1,rect)
 function draw(state){
  colors.length=0
  viewer.set(state,null,1,true)
  viewer.draw({m:new Proxy({},{get:()=>()=>{}}),p:plan,t,cam:camera(plan,t),
   art:{frames:new Proxy({},{get:()=>({bounds:{h:30}})})},portrait(){}})
 }
 draw(first)
 assert.deepEqual(colors,[])
 const wounded=structuredClone(first)
 for(const u of wounded.units)u.hp--
 draw(wounded)
 for(const color of ['#89e7bd','#ff8070'])assert.equal(colors.filter(c=>c===color).length,3)
 const healed=structuredClone(first)
 for(const u of healed.units)u.shield=5
 draw(healed)
 assert.deepEqual(colors,Array(6).fill('#92d6ff'))
 draw(first)
 assert.deepEqual(colors,[])
 viewer.close()
})
