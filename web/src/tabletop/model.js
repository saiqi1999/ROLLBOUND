import {chargeLimit,unitGrade,units,spells,countHumans,unitEffectText} from '../data.ts'
import {formatStat,scaledHealth} from '../health.ts'
import {magicTags,tagCount,tagIds} from '../magic-tags.ts'
import {shopReservations} from '../shop/wheel.ts'
import {wheelFrame} from '../shop/model.ts'
import {add,dot} from '../../atelier/table/plan.js'
import {nearest,tablePoint} from '../../atelier/table/board.js'

// The lower-left 512×690 rectangle holds the keeper. Leave it intact even
// when the player owns every tag and the 4×4 board is completely occupied.
const reserved=new Set([16,17,24,25,26,27,28,30,32,33,40,41])
export const cardPages=Array.from({length:48},(_,i)=>i).filter(i=>!reserved.has(i))
const handPages=cardPages.slice(16)
export function cardsFor(run,icons,frozen=[],frame){
 const {board,stats,lockedSlots=[]}=frame??wheelFrame(run.shop.board,run.roster,[...shopReservations(run).keys()])
 const unit=(kind,v,id)=>{
  const piece=id?run.roster.find(u=>u.id===id):undefined
  const description=unitEffectText(kind,{otherHumans:countHumans(run.roster,piece),
   spellCasts:run.spellCasts,sacrifices:run.sacrifices,necromancerSacrifices:piece?.necromancerSacrifices,
   spellbladeActivations:piece?.spellbladeActivations,fleshImpTagCopied:piece?.fleshImpTagCopyStage===run.stage})
  return {description,kind,name:units[kind].name,grade:unitGrade(kind),
   attack:formatStat(v?.attack??units[kind].atk),hp:formatStat(scaledHealth(v?.health??units[kind].hp)),
   aura:v?.undeadAura?formatStat(v.undeadAura):null,badge:icons[v?.tag],charge:v?.charge,full:v?.charge===chargeLimit(kind)
  }
 }
 const spell=(kind,strength)=>({description:spells[kind].text,name:spells[kind].name,grade:spells[kind].grade,icon:icons[kind],tint:'#b9ccce',
  caption:strength?'强度 '+formatStat(strength):'法术'})
 const tag=(id,count)=>({description:magicTags[id].text,name:magicTags[id].name,grade:magicTags[id].grade,icon:icons[id],count,
  tint:count?'#c5b0cc':'#e1b894',caption:count?'持有标签':'标签'})
 const slots=board.map((slot,tile)=>{
  if(!slot)return lockedSlots.includes(tile)?{tile,description:magicTags.lock.text,name:'预留格',icon:icons.lock,caption:'锁定',tint:'#8b8982'}:null
  return {tile,id:slot.id,...(slot.type==='unit'?unit(slot.kind,stats[slot.id],slot.id):spell(slot.kind,slot.strength))}
 })
 const handCards=tagIds.filter(id=>tagCount(run.tagInventory,id)).map(id=>tag(id,tagCount(run.tagInventory,id)))
 run.shop.offers.forEach((offer,i)=>{
  if(offer.sold)return
  const face=offer.type==='unit'?unit(offer.kinds[0]):offer.type==='spell'?spell(offer.spell):tag(offer.tag)
  handCards.push({...face,price:offer.price,frozen:frozen.includes(i),disabled:offer.price>run.gold})
 })
 handCards.forEach((card,i)=>card.tile=handPages[i])
 return {slots,handCards}
}

export function project(cam,rect,point){
 const [u,v,n]=cam.basis,rel=add(point,cam.eye,-1)
 const k=-cam.f*rect.height/(2*dot(n,rel))
 return [rect.left+rect.width/2+dot(u,rel)*k,rect.top+rect.height/2-dot(v,rel)*k]
}
export function pointer(rect,x,y){
 return [(2*(x-rect.left)-rect.width)/rect.height,1-2*(y-rect.top)/rect.height]
}
export function closestOpen(p,cam,rect,run,x,y){
 const reserved=shopReservations(run)
 const occupied=run.shop.board.map((v,i)=>v||reserved.has(i))
 return nearest(p,occupied,tablePoint(cam,pointer(rect,x,y)))
}

// The same projected corners position the native controls and their touch zones.
export function corners(cam,rect,[id,pos,w,h,[u,v]]){
 return [[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,y])=>
  project(cam,rect,add(add(pos,u,x*w/2),v,y*h/2)))
}
