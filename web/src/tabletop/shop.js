import {cardsFor,closestOpen,corners,pointer} from './model.js'
import {camera,clamp,ease} from '../../atelier/table/plan.js'
import {frameSize,boardZ,held} from '../../atelier/table/board.js'
import {flat} from '../../atelier/table/geometry.js'
import {updateFan} from '../../atelier/table/fan.js'
import {REFRESH_COST} from '../data.ts'
import {formatStat} from '../health.ts'
import {spinCost,frozenShopSlots} from '../shop/rules.ts'
import {liveWheel} from '../view/selection.ts'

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

export function bindTable(root,run,s,icons,view,reduce){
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
 let board,faces=[],tiles=[],labels='',changed=true,focus,linkAt=0,drawn,spinning=false
 let point=null,dragging=false,cam,rect,p,now=0
 function refreshCards(){
  Object.assign(s,cardsFor(run,icons,frozenShopSlots(run),board))
  live.cards=[...s.slots.filter(Boolean),...s.handCards]
  for(const [i,slide] of s.slides)if(s.slots[i]?.id!==slide.id)s.slides.delete(i)
  live.revision++;live.shown=board
  faces=all('#shop-hand .hand-card')
  tiles=[]
  for(const el of all('[data-wheel-slot]'))tiles[+el.dataset.wheelSlot]=el
  changed=false
 }
 const observer=new MutationObserver(()=>{changed=true})
 observer.observe(find('#shop-hand'),{childList:true})
 observer.observe(reels,{childList:true})
 refreshCards()
 function actions(){
  const countdown=fight.dataset.fightStage
  s.money=run.gold
  s.locked=freeze.getAttribute('aria-pressed')==='true'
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
    if(!dragging||s.chosen!==i)position(faces[i],area,s.raised[i]>0?38:8+i)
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
 root.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')s.hover=identify(e.target)},{signal})
 root.addEventListener('pointerout',e=>{s.hover=identify(e.relatedTarget)},{signal})
 root.addEventListener('pointerdown',e=>{s.pressed=identify(e.target)},{signal})
 for(const name of ['pointerup','pointercancel','blur'])window.addEventListener(name,()=>{s.pressed=null},{signal})
 document.addEventListener('pointermove',e=>{point=[e.clientX,e.clientY]},{signal})
 function update(plan,bounds,clock,dt){
  p=plan;rect=bounds;now=clock;cam=camera(p,0,s.orbit)
  if(!spinning&&changed)refreshCards()
  actions()
  live.lit.clear();live.turn=0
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
  s.spin=s.bump=0
  if(spinning&&s.spinAt>=0){
   const u=clamp((now-s.spinAt)*1000/liveWheel.roll)
   s.spin=ease(u);s.bump=.25*Math.sin(Math.PI*u)
   if(drawn&&u>=.5){board=drawn;drawn=null;refreshCards()}
  }
  if(focus){
   live.turn=clamp((now-linkAt)*1000/liveWheel.duration)
   if(live.turn>=.72&&board!==live.shown)refreshCards()
   s.slots.forEach((card,i)=>{if(card?.id&&focus.has(card.id))live.lit.add('s'+i)})
  }
  updateFan(s,p,reduce?1:dt)
 }
 return {
  update,
  release(x,y,tag){
   if(!rect)return
   const target=tag?undefined:closestOpen(p,cam,rect,run,x,y)
   const pose=root.classList.contains('hand-dragging')?held(p,cam,pointer(rect,x,y)):
    view.handPose(faces.findIndex(el=>el.querySelector('[aria-pressed="true"]')))
   const existing=new Set(run.shop.board.map(slot=>slot?.id))
   return {slot:target>=0?target:undefined,play(){
    refreshCards()
    if(pose&&!reduce&&!tag)for(const [i,k] of s.slots.entries()){
     if(k?.id&&!existing.has(k.id))s.slides.set(i,{id:k.id,pose,start:now})
    }
    s.hover=null
   }}
  },
  async fold(){
   shop.removeAttribute('data-hand-collapsed')
   s.slides.clear();s.hover=null
   if(!reduce)await new Promise(resolve=>setTimeout(resolve,p.foldMs))
   s.fold=1
  },
  roll(result){
   spinning=true
   s.spinAt=now
   drawn={board:result.drawn,stats:result.drawnStats,lockedSlots:result.drawnLocks}
   board=drawn
  },
  link(event){
   // A spell or sacrificed piece must still be there for its own activation.
   drawn=null;s.spinAt=-1
   focus=new Set([event.source,...event.focus,...(event.buffed??[])])
   linkAt=now
   refreshCards()
   board=event.after
  },
  finish(){
   spinning=false;focus=board=drawn=null;s.spinAt=-1
   refreshCards()
  },
  close(){panel.append(hint);observer.disconnect();abort.abort();live.project=null;s.slides.clear();live.lit.clear()}
 }
}
