import {newRun} from '../src/engine.ts'
import {unitOffer,spellOffer,tagOffer} from '../src/data.ts'
import {buy,recruit} from '../src/shop/rules.ts'
import {unitSlot} from '../src/shop/wheel.ts'
import {buyAndApplyMagicTag,applyMagicTag} from '../src/shop/tags.ts'
import {renderShop,paintShopBoard,paintShopControls,showShopSpend} from '../src/view/shop.ts'
import {bindShopHand} from '../src/view/shop-hand.ts'
import {mountCamp} from '../src/view/scenery.ts'
import {entryPlayer,illuminate} from '../src/view/entry.ts'

// Disposable, seeded shop. No game save, networking or simulated pointer events.
export function entranceDemo(root,p,scene){
 const q=s=>root.querySelector(s),controller=new AbortController()
 const player=entryPlayer(root,p,(...args)=>window.parent.timeline?.(...args))
 let run,clear
 function reset(){
  clear?.();player.stop()
  run=newRun(1357);run.gold=60;run.stage=scene
  const lineup=['wizard','orc','medic','soulWarden','lancer','bone','twinbladeLord','fieldDrummer']
  ;[0,2,4,7,9,10,12,15].forEach((slot,i)=>run.shop.board[slot]=unitSlot(recruit(run,lineup[i])))
  run.shop.offers=['ivoryHussar','tuskBrawler','dirgeBanshee','violetWitch','archer'].map(k=>unitOffer(k))
  run.shop.offers.push(spellOffer('fireball'),tagOffer('shield'))
  renderShop(root,run)
  mountCamp(root,scene);illuminate(root,p)
  q('#spin-event').textContent='试买 · 拖到轮盘，或点牌再点轮盘'
  q('[data-act=refresh]').onclick=reset
  q('[data-act=freeze]').onclick=()=>{
   for(const card of root.querySelectorAll('.hand-card'))card.toggleAttribute('data-frozen')
  }
  q('[data-act=spin]').onclick=()=>demo(1)
  q('[data-act=fight]').onclick=()=>demo(4)
  q('[data-act=spin]').textContent='单次'
  q('[data-act=fight]').innerHTML='连购<small>×4</small>'
 }
 function commit(card,target,preferred){
  const index=card.type==='tag'?card.offerIndex:card.index
  const ok=card.type==='tag'?
   (index===undefined?applyMagicTag(run,target.unitId,card.tag):buyAndApplyMagicTag(run,index,target.unitId)).ok:
   buy(run,index,card.kind==='spell'?target.slot:preferred)
  if(!ok)return false
  paintShopBoard(root,run);paintShopControls(root,run)
  q('[data-act=spin]').textContent='单次'
  q('[data-act=fight]').innerHTML='连购<small>×4</small>'
  if(index!==undefined)showShopSpend(root,run.shop.offers[index].price)
  q('#spin-event').textContent=run.shop.offers.every(o=>o.sold)?'点刷新补牌':'已入场 · 可继续购买'
  return true
 }
 function demo(count){
  reset()
  q('.shop').setAttribute('data-hand-collapsed','')
  const b=q('#reels').getBoundingClientRect()
  for(let i=0;i<count;i++){
   const image=q('[data-hand-offer="'+i+'"] .hand-portrait img')
   const play=player.capture({x:b.x+b.width*(.23+i*.16),y:b.y+b.height*.73,image})
   if(commit({type:'offer',kind:'unit',index:i},{},[6,8,1,11][i]))play?.(p.interval*i)
  }
 }
 reset()
 clear=bindShopHand(root,commit,face=>({
   title:face.querySelector('.hand-name').textContent,
   html:face.querySelector('.hand-portrait img').outerHTML+'<p>'+face.querySelector('.hand-effect').textContent+'</p>'
 }),player,controller.signal)
 if(p.loop)demo(1)
 return {close:()=>controller.abort(),action(name,value){
   if(name==='pause'||name==='seek')player.control(name,value)
   else if(name==='stop'||name==='reset')reset()
   else if(name==='fold')q('.shop').toggleAttribute('data-hand-collapsed')
   else demo(name==='streak'?4:1)
 }}
}
