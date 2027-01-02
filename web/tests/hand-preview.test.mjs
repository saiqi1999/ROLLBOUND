import test from 'node:test'
import assert from 'node:assert/strict'
import {handFrame,fieldFrame,handMotion} from '../src/tabletop/hand-frame.ts'
import {defaults,parse} from '../atelier/options.js'
import {samples} from '../atelier/mix/fan.js'
import {fanLayout,tableHand} from '../src/tabletop/hand.js'
import {handPrint} from '../atelier/mix/hand-print.js'
import {imprint} from '../atelier/mix/marks.js'
import {parse as readTable} from '../atelier/table/arrival.js'
import {fanPose,focusHand,readingPose,updateFan,inspectDelay} from '../atelier/table/fan.js'
import {camera} from '../atelier/table/plan.js'
import plan from '../src/tabletop/plan.json' with {type:'json'}
import {corners,project} from '../src/tabletop/model.js'
import {newRun} from '../src/engine.ts'

test('hand editor accepts legacy drafts and validates new controls',()=>{
 const draft=defaults(),roundtrip=obj=>parse(JSON.stringify(obj))
 const {fan,...old}=draft
 assert.deepEqual(roundtrip(old).fan,fan)
 Object.assign(draft.hand,{priceDemo:5,count:20,frozen:20,priceFont:142})
 Object.assign(fan,{wide:98,owned:true,glint:163,style:1})
 assert.deepEqual(roundtrip(draft).fan,fan)
 assert.deepEqual(roundtrip(draft).hand,draft.hand)
 for(const bad of [{wide:101},{wide:56,narrow:65},{full:7},{start:1.5},{owned:1},{style:2}]){
  assert.throws(()=>roundtrip({...draft,fan:{...fan,...bad}}))
 }
 for(const count of [0,1.5,21])assert.throws(()=>roundtrip({...draft,hand:{...draft.hand,count}}))
})

test('preview uses independent tag counts, store prices and unique atlas tiles, even during gifts',()=>{
 const run=newRun(43),before=structuredClone(run)
 const {hand,fan}=defaults()
 for(const deck of [0,1,2])for(const owned of [false,true])for(let count=1;count<=20;count++){
  for(const gift of [false,true]){
   const {handCards:cards}=samples(run,{},{...hand,deck,count,frozen:2},{...fan,owned},gift)
   assert.ok(cards.length<=20)
   assert.equal(new Set(cards.map(c=>c.tile)).size,cards.length)
   if(!gift)assert.equal(cards.length,count)
   const shop=cards.filter(c=>!c.count)
   assert.equal(shop.length,Math.min(owned?4:20,count,20-(cards.length-shop.length)))
   assert.ok(cards.slice(0,cards.length-shop.length).every(c=>c.count>0&&c.price===undefined))
   assert.ok(shop.every((c,i)=>Number.isFinite(c.price)&&c.frozen===(i<2)))
  }
 }
 assert.deepEqual(run,before)
})

test('hand spreads towards both edges with stable projected card size and no horizontal clipping',()=>{
 const {hand,fan}=defaults()
 for(const aspect of [390/844,1.5,1.92,844/390]){
  const p={...plan.table,fov:360/Math.PI*Math.atan(Math.tan(40*Math.PI/360)*Math.max(1,1.92/aspect))}
  const cam=camera(p,0,[p.orbitYaw,p.orbitPitch,p.orbitZoom])
  const rect={left:0,top:0,width:aspect*1000,height:1000}
  let size,span=0
  for(let n=1;n<=20;n++){
   const {pose,visible}=fanLayout(p,cam,aspect,n,hand,fan)
   assert.ok(visible>0&&visible<=1)
   const centers=[]
   for(let i=0;i<n;i++){
    const tile=pose(p,cam,aspect,n,i,0,0,0)
    const [x]=project(cam,rect,tile.center)
    centers.push(x)
    const points=corners(cam,rect,[i,tile.center,p.width*tile.size,p.length*tile.size,tile.axis])
    assert.ok(points.every(([x])=>x>=0&&x<=rect.width))
    const width=Math.hypot(...points[0].map((v,j)=>v-points[1][j]))
    size??=width
    assert.ok(Math.abs(width-size)<size*.05)
   }
   assert.ok(Math.abs(centers[0]+centers.at(-1)-rect.width)<1e-6)
   const next=centers.at(-1)-centers[0]
   assert.ok(next>=span-1e-6)
   if(n===9)assert.ok(next>span)
   span=next
  }
  const args=[p,cam,aspect,10,2,.45,0,0]
  const original=fanLayout(p,cam,aspect,10,hand,{...fan,flow:2})
  assert.deepEqual(original.pose(...args),fanPose(...args))
 }
})

test('card names keep their own fixed centre for prices, held tags and crowded hands',()=>{
 const {hand,fan}=defaults()
 for(const visible of [1,.62,.61,.49,.21])for(let mark=0;mark<=5;mark++){
  for(const anchor of [0,1,2,7])for(const card of [{price:1},{price:99},{count:3}]){
   const print=handPrint({...hand,anchor,priceSize:165,priceFont:145},{...fan,mark},{visible})
   const calls=[]
   print.heading({fillText:(...args)=>calls.push(args)},{...card,name:'麦达斯炸弹'},plan.table)
   assert.deepEqual(calls,[['麦达斯炸弹',120,30,114]])
  }
 }
})

test('price bounds stay clear of both name layouts including rotated and displaced prints',()=>{
 const p=plan.table
 const {hand,fan}=defaults()
 for(let anchor=0;anchor<8;anchor++)for(const priceX of [-45,-4,0,45]){
  for(const priceY of [-45,-4,0,28,45])for(const priceAngle of [-45,0,25]){
   for(const style of [0,1])for(const inset of [3,22])for(const visible of [.18,1]){
    const h={...hand,priceSize:165,names:true,composition:1,anchor,priceX,priceY,priceAngle}
    const {x,y,r}=imprint(h,{...fan,style,inset},visible,{price:12},p)
    assert.ok(x-r>=inset-1e-6&&x+r<=240-inset+1e-6&&y-r>=inset-1e-6&&y+r<=320-inset+1e-6)
    if(style){
     const mid=255-p.descH
     assert.ok(Math.abs(x-120)>=78+r-1e-6||y+r<=mid-41+1e-6||y-r>=mid+19-1e-6)
    }else assert.ok(y-r>=51-1e-6||x+r<=61+1e-6||x-r>=179-1e-6)
   }
  }
 }
})

test('3D drafts retire automatic portraits even with the previous manual corner switch',()=>{
 const a=defaults()
 delete a.fan.mark
 a.fan.identify=true
 a.hand.corner=true
 const {hand,fan}=parse(JSON.stringify(a))
 assert.equal(fan.mark,4)
 assert.equal(Object.hasOwn(fan,'identify'),false)
 // No thumbnail draw during the final pass, even for the narrowest exposure.
 const print=handPrint(hand,{...fan,mark:5},{visible:.2})
 print.finish({drawImage(){assert.fail('unexpected duplicate illustration')}},{price:4},plan.table)
 assert.equal(imprint(hand,{...fan,mark:5},.2,{count:3},plan.table).value,'3')
 for(let mark=0;mark<=5;mark++){
  a.fan.mark=mark
  assert.equal(parse(JSON.stringify(a)).fan.mark,mark)
 }
 for(const bad of [{mark:6},{wear:101},{mark:1.5}])assert.throws(()=>parse(JSON.stringify({...a,fan:{...fan,...bad}})))
})

test('published hand matches the workshop at real shop counts and keeps the chosen coin',()=>{
 const selection=defaults(),p=plan.table
 const run=newRun(43),before=structuredClone(run)
 const cameraOrbit=[p.orbitYaw,p.orbitPitch,p.orbitZoom]
 const lens=camera(p,0,cameraOrbit)
 for(const n of [1,4,8,10,16,20]){
  const {handCards}=samples(run,{},{...selection.hand,count:n},selection.fan)
  const state={handCards,orbit:cameraOrbit}
  const live=tableHand(p,state,2)
  const preview=tableHand(p,state,2,selection)
  for(const i of [0,n-1]){
   const args=[p,lens,2,n,i,0,0,0]
   assert.deepEqual(live.pose(...args),preview.pose(...args))
   const area=fold=>{
    const {center,size,axis}=live.pose(p,lens,2,n,i,fold,0,0)
    return corners(lens,{left:0,top:32,width:800,height:400},[i,center,p.width*size,p.length*size,axis])
   }
   const lip=area(1)
   assert.ok(lip.slice(0,2).every(([,y])=>Math.abs(y-(432-400*p.edge/100))<1))
   assert.ok(area(0).every(([x])=>x>800*.08&&x<800*.92))
  }
  assert.equal(handCards.length,n)
 }
 assert.deepEqual(run,before)
})

test('the hand defaults to instant inspection without changing wheel tap behaviour',()=>{
 const read=overrides=>readTable(JSON.stringify({...plan,table:{...plan.table,...overrides}}))
 const {hoverMs,pressMs,enlarge}=read({})
 assert.deepEqual([hoverMs,pressMs,enlarge],[0,0,140])
 assert.deepEqual([inspectDelay(plan.table,'s1',false),inspectDelay(plan.table,'s11',true)],[230,330])
 assert.deepEqual([inspectDelay(plan.table,'h0',false),inspectDelay(plan.table,'h12',true)],[0,0])
 for(const key of ['hoverMs','pressMs']){
  for(const value of [0,230,330])assert.equal(read({[key]:value})[key],value)
  for(const value of [-1,710,null])assert.throws(()=>read({[key]:value}))
 }
})

function handState(count){
 return {handCards:Array(count).fill(1),spinAt:-1,chosen:-1,fold:0,slides:new Map(),raised:[]}
}

test('a sweep and immediate reversal animate each strip independently, even between rendered frames',()=>{
 for(const count of [4,12,20]){
  const s=handState(count),tick=dt=>updateFan(s,plan.table,dt)
  const last='h'+(count-1)
  focusHand(s,'h0')
  tick(.1)
  assert.equal(s.raised[0],1)
  focusHand(s,last)
  tick(.02)
  assert.ok(s.raised[0]<1&&s.raised[0]>0)
  assert.ok(s.raised.slice(1).every(level=>level>0))
  tick(.08)
  assert.equal(s.raised.at(-1),1)
  const before=s.raised[0]
  focusHand(s,'h0')
  tick(.02)
  assert.ok(s.raised[0]>before&&s.raised.at(-1)<1)
  tick(.1);tick(.14)
  assert.deepEqual(s.raised,[1,...Array(count-1).fill(0)])
  focusHand(s,null)
  tick(.14)
  assert.equal(tick(.02),false)
  assert.ok(s.raised.every(level=>level===0))
 }
})

test('a sub-frame visit shows a pulse but folding clears all pending hand motion',()=>{
 const s=handState(4)
 for(const id of ['h0','h1','h2',null])focusHand(s,id)
 updateFan(s,plan.table,.02)
 assert.ok(s.raised.slice(0,3).every(level=>level>0))
 assert.equal(s.raised[3],0)
 s.chosen=2
 updateFan(s,plan.table,.16)
 assert.ok(s.raised.every(level=>level===0))
 assert.equal(s.handPulses.size,0)
 assert.equal(s.handFocus,null)
})

test('legacy area drafts switch to height controls and validate field precision',()=>{
 const {readHeight,dragHeight,fingerGap,fieldHeight,fieldGap,fieldHoverMs,fieldPressMs,...old}=plan.table
 const read=table=>readTable(JSON.stringify({...plan,table}))
 assert.deepEqual([readHeight,dragHeight,fingerGap,fieldHeight,fieldGap,fieldHoverMs,fieldPressMs],[48,20,8,40,3,230,330])
 assert.deepEqual(read(old),plan.table)
 assert.deepEqual(read({...old,handArea:25,dragArea:25}),plan.table)
 const adjusted=read({...old,handArea:36,dragArea:16})
 assert.deepEqual([adjusted.readHeight,adjusted.dragHeight],[58,16])
 assert.throws(()=>read({...old,handArea:null}))
 for(const [key,min,max] of [['readHeight',35,90],['dragHeight',12,55],['fingerGap',2,16],
  ['fieldHeight',24,80],['fieldGap',1,12],['fieldHoverMs',0,900],['fieldPressMs',0,900]]){
  for(const n of [min,max])assert.equal(read({...old,[key]:n})[key],n)
  for(const n of [min-1,max+1,null,'12'])assert.throws(()=>read({...old,[key]:n}))
 }
})

test('drag halo defaults survive old drafts and its controls round trip independently',()=>{
 const {dragHalo,dragHaloColor,dragHaloPower,dragHaloSpread,dragHaloWidth,...old}=plan.table
 const read=table=>readTable(JSON.stringify({...plan,table}))
 assert.deepEqual(read(old),plan.table)
 assert.deepEqual([dragHalo,dragHaloColor,dragHaloPower,dragHaloSpread,dragHaloWidth],[1,'#33ccff',1,1,1])
 const edited={...old,dragHalo:0,dragHaloColor:'#f8a042',dragHaloPower:2.35,dragHaloSpread:1.5,dragHaloWidth:0}
 assert.deepEqual(read(edited),edited)
 for(const [key,bad] of Object.entries({dragHalo:[2,.5,false],dragHaloColor:['gold','#444'],dragHaloPower:[-1,3.1],dragHaloSpread:[-1,3.1],dragHaloWidth:[-1,4.1]})){
  for(const value of [...bad,null])assert.throws(()=>read({...edited,[key]:value}))
 }
})

test('read above the finger, then centre the projected print on the pointer during drag',()=>{
 const {hand,fan}=defaults(),p=plan.table
 for(const aspect of [390/844,4/3,16/9,844/358]){
  const lens=camera(p,0,[p.orbitYaw,p.orbitPitch,p.orbitZoom])
  const layout=fanLayout(p,lens,aspect,12,hand,fan)
  for(const i of [0,5,11]){
   const base=layout.pose(p,lens,aspect,12,i,0,1,0)
   assert.equal(readingPose(p,lens,aspect,base),base)
   for(const drag of [false,true])for(const touch of [false,true]){
    const finger=[(i/11-.5)*aspect*.52,-.6]
    const read={level:1,finger:touch?finger:undefined}
    const pose=readingPose(p,lens,aspect,base,read,drag?finger:null,touch)
    const {center,axis,size}=pose
    const front=center.map((v,i)=>v+axis[2][i]*(p.thick*size/2+.003))
    const rect={left:0,top:0,width:aspect,height:1}
    const [[x,y],,[r,b]]=corners(lens,rect,[i,front,p.width*size,p.length*size,axis])
    assert.ok(x>0&&y>0&&r<aspect&&b<1)
    assert.ok(Math.abs((b-y)-(drag?.20:.48))<1e-6)
    if(drag)assert.ok(Math.abs((x+r)/2-(aspect+finger[0])/2)<1e-6)
    if(drag)assert.ok(Math.abs((y+b)/2-.8)<1e-6)
    else if(touch)assert.ok(Math.abs(.8-b-.08*Math.min(1,aspect))<1e-6)
    else assert.ok(Math.abs(b-.96)<1e-6)
   }
  }
 }
})

test('floating board print clears the exact original card and screen edges in each row and column',()=>{
 for(const [w,h] of [[390,844],[450,450],[844,358],[1440,810]]){
  for(const y of [.1,.35,.6,.9])for(const x of [.07,.4,.5,.79,.9]){
   const source={left:(x-.05)*w,right:(x+.05)*w,top:(y-.08)*h,bottom:(y+.08)*h}
   for(const gap of [3,8]){
    const rect=fieldFrame(w,h,source,40,gap)
    assert.ok(rect.left>0&&rect.top>0&&rect.left+rect.width<w&&rect.top+rect.height<h)
    assert.ok(rect.height>=h*.27&&rect.height<=h*.4+.001)
    const margin=Math.max(source.left-rect.left-rect.width,rect.left-source.right,
      source.top-rect.top-rect.height,rect.top-source.bottom)
    assert.ok(margin>=Math.min(w,h)*gap/100-.001)
   }
  }
 }
})

test('an interrupted pickup tucks into the hand and clears all transient state',()=>{
 const s=handState(4),p=plan.table
 focusHand(s,'h1')
 updateFan(s,p,.12)
 s.chosen=1;s.drag=[-.2,-.1];s.dragTouch=true
 updateFan(s,p,.02)
 assert.ok(s.readings[1].pickup>0)
 updateFan(s,p,.18)
 assert.equal(s.readings[1].pickup,0)
 assert.ok(s.fold<1&&s.fold>.5)
 s.chosen=-1;s.drag=null
 updateFan(s,p,.04)
 assert.ok(s.readings[1].level<1)
 updateFan(s,p,.2)
 assert.equal(s.readings[1],null)
 assert.equal(s.fold,0)
})

test('drag keeps an exact drop point near every edge regardless of reading clearance',()=>{
 const shape=plan.table.width/plan.table.length
 for(const aspect of [.46,1,1.4,1.92,2.5])for(const u of [.01,.32,.5,.92,.99])for(const y of [.02,.51,.97]){
  const x=u*aspect
  for(const touch of [false,true])for(const gap of [2,8,16]){
   const box=handFrame(aspect,shape,1,20,gap,{x,y,touch},true)
   assert.deepEqual(box,{x,y,w:.2*shape,h:.2})
  }
 }
 assert.equal(handMotion(5,-5,true,false),'hold')
 assert.equal(handMotion(40,2,true,false),'browse')
 assert.equal(handMotion(40,2,false,false),'drag')
 assert.equal(handMotion(35,-6,true,true),'browse')
 assert.equal(handMotion(4,-20,true,true),'drag')
})

test('the first frame of a shrinking pickup clears the offset, while a tall flat hand still reads above touch',()=>{
 const finger={x:.8,y:.35,touch:true}
 for(const height of [48,42,30,20]){
  const box=handFrame(2,.8,.8,height,8,finger,true)
  assert.equal(box.y,finger.y)
  assert.equal(box.x,finger.x)
 }
 const flat=handFrame(2,.8,.8,84,8,{...finger,y:.62})
 assert.ok(flat.h>.5&&flat.y+flat.h/2<=.541)
})
