import {advanceGifts,shopTime} from '../../atelier/table/rewards.js'
import {drawn,flightFX,landingTime,deploymentFold} from '../../atelier/mix/flight.js'
import {statChanges} from '../../atelier/mix/card-study.js'
import published from './mix.json' with {type:'json'}
import {tagIds} from '../magic-tags.ts'
import {cardsFor,cardPages,closestOpen,corners,pointer} from './model.js'
import {camera} from '../../atelier/table/plan.js'
import {frameSize,boardZ,resting} from '../../atelier/table/board.js'
import {flat} from '../../atelier/table/geometry.js'
import {focusHand,updateFan,inspectDelay} from '../../atelier/table/fan.js'
import {REFRESH_COST} from '../data.ts'
import {formatStat} from '../health.ts'
import {spinCost,frozenShopSlots} from '../shop/rules.ts'
import {linkLength,rollTiming} from '../../atelier/table/lab.js'
import {toolDuration} from '../../atelier/table/implements.js'
import {playSound} from '../audio/mixer.ts'

const {draw,deploy,sample}=published.presentation
const landing=landingTime(deploy)

function position(node,points,z){
 if(!node)return
 const xs=points.map(q=>q[0]),ys=points.map(q=>q[1])
 const l=Math.min(...xs),t=Math.min(...ys),w=Math.max(...xs)-l,h=Math.max(...ys)-t
 const polygon=points.map(([x,y])=>((x-l)*100/w).toFixed(2)+'% '+((y-t)*100/h).toFixed(2)+'%').join(',')
 const css='--tx:'+l.toFixed(2)+'px;--ty:'+t.toFixed(2)+'px;--tw:'+w.toFixed(2)+'px;--th:'+h.toFixed(2)+'px;--tz:'+z+';--shape:polygon('+polygon+')'
 if(node.dataset.plane===css)return
 node.dataset.plane=css
 node.style.cssText=css
}

export function bindTable(root,run,s,icons,view,reduce,gifts=[]){
 const live=s.live,find=q=>root.querySelector(q),all=q=>[...root.querySelectorAll(q)]
 const shop=find('.shop'),panel=find('#wheel-panel'),reels=find('#reels')
 // The prompt belongs to the screen, outside the projected board clip.
 const hint=find('#hand-pick-hint')
 shop.append(hint)
 const act=name=>find('[data-act="'+name+'"]')
 const spin=act('spin'),fight=act('fight'),freeze=act('freeze'),refresh=act('refresh')
 const tools=find('.shelf-actions')
 const inputs=[[spin,act('skip-spin')],[refresh],[freeze],[fight,act('reset')],[find('.shop-purse')]]
 const abort=new AbortController(),signal=abort.signal
 let board,faces=[],tiles=[],labels='',changed=true,spinning=false,exitId=0
 let point=null,dragging=false,cam,rect,p,now=0
 let stock={...run.tagInventory}
 const pending=gifts.slice()
 live.reduced=reduce
 live.gifts=[]
 let drawStart,firstOffer
 live.handFX=({cam},pose,i)=>{
  if(drawStart==null||s.handCards[i].price==null||s.chosen===i)return
  const next=drawn(pose,cam,rect.width/rect.height,draw,i-firstOffer,now-drawStart)
  if(!next)return 1
  Object.assign(pose,next)
  return 0
 }
 live.deploy=(ctx,entry,card,i,slide)=>{
  const age=now-slide.start
  if(age>=landing+deploy.settle){s.slides.delete(i);return false}
  flightFX(ctx,p,deploy,slide.pose,i,age,pose=>card(ctx.m,p,entry,pose,null,0,false))
  return age<landing
 }
 live.present=({p},images)=>{
  const fx=s.fx
  if(!fx?.changes?.length)return
  // If a slow frame crossed the whole crest, show it once. The activation
  // and the rest of the roll still end on their original clock.
  const peak=sample.delay+sample.grow
  const age=sample.mode===0&&!fx.peaked?Math.min(peak,fx.elapsed):fx.elapsed
  if(age>=peak)fx.peaked=true
  p.statStudy.animate(images,{slots:s.slots,changes:fx.changes,age},p,false)
 }
 function refreshCards(){
  for(const tag of tagIds){
   const gained=(run.tagInventory[tag]??0)-(stock[tag]??0)
   for(let j=0;j<gained;j++)pending.push(tag)
  }
  stock={...run.tagInventory}
  Object.assign(s,cardsFor(run,icons,frozenShopSlots(run),board))
  firstOffer=s.handCards.findIndex(k=>k.price!=null)
  const occupied=new Set([...s.slots,...s.handCards].flatMap(k=>k?[k.tile]:[]))
  const free=cardPages.filter(i=>!occupied.has(i))
  // Outgoing faces are transient and never displace a real card or the keeper.
  const exits=new Map()
  for(const [id,exit] of [...live.exits].reverse()){
   if(!free.length)break
   exits.set(id,{...exit,page:free.pop()})
  }
  live.exits=exits
  for(const [i,slide] of s.slides)if(s.slots[i]?.id!==slide.id)s.slides.delete(i)
  live.revision++
  const nextFaces=all('#shop-hand .hand-card')
  if(nextFaces.length!==faces.length||nextFaces.some((face,i)=>face!==faces[i])){
   focusHand(s,null);s.handPulses?.clear();s.raised=[];s.readings=[]
  }
  faces=nextFaces
  tiles=[]
  for(const el of all('[data-wheel-slot]'))tiles[+el.dataset.wheelSlot]=el
  changed=false
 }
 const observer=new MutationObserver(()=>{changed=true;hide()})
 observer.observe(find('#shop-hand'),{childList:true})
 observer.observe(reels,{childList:true})
 refreshCards()
 // Short physical responses are independent of card movement and never
 // gate a paid action. A cancelled countdown stops the bell immediately.
 function respond(type){
  if(!reduce)live.motion={type,start:now,elapsed:0,locked:s.locked}
 }
 function actions(){
  const countdown=fight.dataset.fightStage
  s.money=run.gold
  const locked=freeze.getAttribute('aria-pressed')==='true'
  if(labels&&locked!==s.locked)respond('ice')
  if(countdown&&!live.countdown)respond('fight')
  if(!countdown&&live.motion?.type==='fight')live.motion=null
  live.countdown=countdown
  s.locked=locked
  live.cue=fight.classList.contains('fight-cued')||!!countdown||fight.classList.contains('lesson-focus')
  live.labels=[spin.hidden?'跳过':('转动 '+spinCost(run.shop.paidSpins)),'刷新 '+REFRESH_COST,s.locked?'解冻':'冻结',
   fight.hidden?'重开':countdown==='matching'?'匹配中':countdown?'取消':'开战',formatStat(s.money)+' 金']
  live.disabled=[!spin.hidden&&spin.disabled,tools.hidden||refresh.disabled,tools.hidden||freeze.disabled,!fight.hidden&&fight.disabled,false]
  const key=live.labels.join()+live.disabled.join()
  if(key!==labels){labels=key;live.revision++}
 }
 actions()
 live.project=(targets,lens)=>{
  const {w,h}=frameSize(p)
  const plane=['wheel',[0,.015,boardZ],w,h,flat]
  position(panel,corners(lens,rect,plane),2)
  for(const target of targets){
   const id=target[0],i=Number(id.slice(1))
   const area=corners(lens,rect,target)
   if(id[0]==='h'){
    if(!dragging||s.chosen!==i)position(faces[i],area,8+i)
   }else if(id[0]==='s')position(tiles[i],area,3)
   else if(id[0]==='b')for(const el of inputs[i])position(el,area,5)
  }
 }
 function identify(el){
  if(!el?.closest)return null
  const face=el.closest('.hand-card')
  if(face)return 'h'+faces.indexOf(face)
  const slot=el.closest('[data-wheel-slot]')
  if(slot)return 's'+slot.dataset.wheelSlot
  const i=inputs.findIndex(group=>group.some(button=>button.contains(el)))
  return i<0?null:'b'+i
 }
 let timer,hold,block
 function hide(){
  clearTimeout(timer);s.inspect=null;focusHand(s,null)
 }
 function inspect(node,finger){
  const id=identify(node)
  if(!id||spinning||s.chosen>=0||root.hasAttribute('data-hand-aiming'))return false
  if(!node.isConnected)return false
  if(id[0]==='h'){
   if(shop.hasAttribute('data-hand-collapsed')||!s.handCards[+id.slice(1)])return false
   clearTimeout(timer);s.inspect=null
   focusHand(s,id,finger&&rect?pointer(rect,...finger):undefined)
   return true
  }
  if(id[0]!=='s'||!s.slots[+id.slice(1)]?.id||s.fx||s.spinAt>=0)return false
  s.inspectTouch=!!finger
  s.inspect=id
  return true
 }
 root.addEventListener('pointerover',e=>{
  if(e.pointerType!=='mouse'||e.buttons)return
  s.hover=identify(e.target)
  const slot=e.target.closest('[data-wheel-slot]')
  if(p&&slot&&!slot.contains(e.relatedTarget)){
   hide();timer=setTimeout(()=>inspect(slot),inspectDelay(p,s.hover,false))
  }
 },{signal})
 root.addEventListener('pointerout',e=>{
  s.hover=identify(e.relatedTarget)
  if(e.pointerType==='mouse'&&e.target.closest('[data-wheel-slot]')&&s.hover!==identify(e.target))hide()
 },{signal})
 root.addEventListener('pointerdown',e=>{
  if(!e.isPrimary)return
  block=hold=null;s.pressed=identify(e.target)
  const slot=e.target.closest('[data-wheel-slot]')
  if(!p||!slot||e.pointerType==='mouse')return
  hide()
  hold={x:e.clientX,y:e.clientY}
  timer=setTimeout(()=>{if(hold&&inspect(slot,[hold.x,hold.y]))block=slot},inspectDelay(p,s.pressed,true))
 },{signal})
 // Intercept the synthetic tap before the shop's capture handler folds the hand.
 document.addEventListener('click',e=>{
  if(block&&block.contains(e.target)&&e.detail!==0){
   block=null;e.preventDefault();e.stopImmediatePropagation()
  }
 },{signal,capture:true})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()},{signal})
 root.addEventListener('contextmenu',e=>{if(hold||block)e.preventDefault()},{signal})
 for(const name of ['pointerup','pointercancel','blur'])window.addEventListener(name,()=>{
  s.pressed=null
  if(hold||name!=='pointerup')hide()
  hold=null
 },{signal})
 document.addEventListener('pointermove',e=>{
  if(!e.isPrimary)return
  point=[e.clientX,e.clientY]
  s.dragTouch=e.pointerType!=='mouse'
  if(hold&&Math.hypot(hold.x-e.clientX,hold.y-e.clientY)>8){hide();hold=null}
 },{signal})
 function leave(card,pose){
  if(!card||!pose||reduce)return
  live.exits.set('e'+exitId++,{card,pose,start:now})
 }
 function wait(seconds,stop){
  return new Promise(resolve=>{
   const end=()=>{clearTimeout(id);stop.removeEventListener('abort',end);resolve()}
   const id=setTimeout(end,seconds*1000)
   if(stop.aborted)end()
   else stop.addEventListener('abort',end,{once:true})
  })
 }
 function update(plan,bounds,dt){
  p=plan;rect=bounds;cam=camera(p,0,s.orbit)
  now=live.shopTime=shopTime(now,dt)
  if(!spinning&&changed)refreshCards()
  actions()
  if(drawStart!=null&&now-drawStart>=draw.flight+(faces.length-firstOffer-1)*draw.beat)drawStart=null
  if(live.motion){
   live.motion.elapsed=now-live.motion.start
   if(live.motion.elapsed>=toolDuration(s.kit,live.motion.type))live.motion=null
  }
  live.lit.clear()
  s.chosen=faces.findIndex(el=>el.querySelector('[aria-pressed=true]'))
  dragging=s.chosen>=0&&root.classList.contains('hand-dragging')
  s.collapsed=shop.hasAttribute('data-hand-collapsed')||reels.getAttribute('aria-busy')==='true'
  s.drag=dragging&&point?pointer(rect,...point):null
  s.target=-1
  if(s.chosen>=0&&point){
   const tag=root.dataset.handAiming==='tag'
   s.target=tag?Number(document.elementFromPoint(...point)?.closest('[data-wheel-slot]')?.dataset.wheelSlot??-1):
    closestOpen(p,cam,rect,run,...point)
   for(const el of all('.blast-target'))live.lit.add('s'+el.closest('[data-wheel-slot]').dataset.wheelSlot)
   if(s.target>=0)live.lit.add('s'+s.target)
  }
  if(s.fx)s.fx.elapsed=Math.max(0,(performance.now()-s.fx.start)/1000)
  updateFan(s,p,reduce?1:dt)
  if(s.slides.size&&!s.collapsed&&s.chosen<0){
   s.fold=0
   for(const slide of s.slides.values())s.fold=Math.max(s.fold,deploymentFold(deploy,now-slide.start))
  }
  const ready=!spinning&&!s.collapsed&&s.chosen<0&&s.fold<.12
  live.gifts=advanceGifts(live.gifts,pending,stock,now,p,ready,s.handCards[s.chosen]?.tagId)
 }
 return {
  update,inspect,hide,
  get hoverMs(){return p.hoverMs},
  get pressMs(){return p.pressMs},
  refresh(){
   respond('refresh')
   hide()
   live.exits.clear()
   if(draw.exit)s.handCards.forEach((k,i)=>{
    if(k.price!=null)leave(k,view.handPose(i))
   })
   if(!reduce)drawStart=now+(draw.exit?p.burnTime:0)
   refreshCards()
  },
  release(x,y,tag){
   if(!rect)return
   const target=tag?undefined:closestOpen(p,cam,rect,run,x,y)
   const index=faces.findIndex(el=>el.querySelector('[aria-pressed="true"]'))
   // Fly from the visible card. Only the destination follows the raw pointer.
   const pose=view.handPose(index)
   const existing=new Set(run.shop.board.map(slot=>slot?.id))
   return {slot:target>=0?target:undefined,play(){
    drawStart=undefined
    if(tag){
     const used=s.handCards[index]
     // A copied tag can be consumed and regained in the same operation.
     if(used?.count&&stock[used.tagId])stock[used.tagId]--
     leave(s.handCards[index],pose)
     s.slots.forEach((k,i)=>{
      const next=run.shop.board[i]
      if(k?.id&&(next?.id!==k.id||next?.kind!==k.kind))leave(k,resting(p,i))
     })
    }else if(target<0)leave(s.handCards[index],pose)
    refreshCards()
    if(pose&&!reduce&&!tag)for(const [i,k] of s.slots.entries()){
     if(k?.id&&!existing.has(k.id))s.slides.set(i,{id:k.id,pose,start:now})
    }
    s.hover=null
   }}
  },
  async fold(){
   drawStart=undefined
   shop.removeAttribute('data-hand-collapsed')
   hide();s.slides.clear();live.exits.clear();s.hover=null
   if(!reduce){
    // Wind up the die and open the mimic while the hand folds. Resolve
    // the real roll only after folding, as before.
    s.spinAt=now;live.motion=null
    s.fx={type:'roll',start:performance.now(),elapsed:0}
    await new Promise(resolve=>setTimeout(resolve,p.foldMs))
   }
   s.fold=1
  },
  async play(result,stop,onEvent){
   spinning=true;live.motion=null
   if(stop.aborted)return
   if(reduce){playSound('stop',{signal:stop});return}
   const indices=result.drawn.flatMap((k,i)=>k?[i]:[])
   const timing=rollTiming(p,indices.length)
   // The hand is folded. Keep the old lineup until it is inside the mouth.
   s.fx={type:'roll',timing,start:performance.now()-timing.open*1000,elapsed:timing.open,
    rank:new Map(indices.map((i,n)=>[i,n]))}
   playSound('roll',{signal:stop})
   await wait(p.inhale,stop)
   if(stop.aborted)return
   board={board:result.drawn,stats:result.drawnStats,lockedSlots:result.drawnLocks}
   refreshCards()
   await wait(timing.landed-timing.swallowed,stop)
   if(stop.aborted)return
   playSound('stop',{signal:stop})
   let chain=0
   for(const event of result.events){
    if(stop.aborted)return
    onEvent(event)
    const targets=new Set([...event.focus,...(event.buffed??[])])
    const anchor=event.source?board.board.findIndex(k=>k?.id===event.source):-1
    const related=board.board.flatMap((k,i)=>k&&i!==anchor&&targets.has(k.id)?[i]:[])
    const after=new Map(event.after.board.flatMap(k=>k?[[k.id,k.kind]]:[]))
    const leaving=new Set(board.board.flatMap((k,i)=>k&&after.get(k.id)!==k.kind?[i]:[]))
    const changes=statChanges(board.stats,event.after,board.board)
    if(changes.length){
     // Keep departing pieces on the board until their dissolve finishes.
     // Only update the printed numbers for the current event.
     const stats={...board.stats}
     for(const {i} of changes){
      const id=board.board[i].id
      stats[id]=event.after.stats[id]
     }
     s.slots=cardsFor(run,icons,[],{...board,stats}).slots
    }
    s.fx={type:'link',chosen:{anchor,related},leaving,changes,start:performance.now(),elapsed:0}
    if(event.buffed?.length)playSound('link',{signal:stop,rate:2**(Math.min(chain++,3)/12)})
    await wait(Math.max(linkLength(p),leaving.size?p.burnTime:0),stop)
    if(stop.aborted)return
    board=event.after
    refreshCards()
   }
  },
  finish(){
   spinning=false;board=s.fx=null;s.spinAt=-1
   refreshCards()
  },
  close(){hide();panel.append(hint);observer.disconnect();abort.abort();live.project=null;s.slides.clear();live.lit.clear()}
 }
}
