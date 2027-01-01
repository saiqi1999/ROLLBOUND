import {offers} from '../hand.js'
import {cardsFor} from '../../src/tabletop/model.js'
import {tagIds} from '../../src/magic-tags.ts'

export function samples(run,icons,h,fan,gift=false,refresh=false){
 const stored=fan.owned?Math.max(0,h.count-4):0
 const tags=Object.fromEntries(tagIds.slice(0,stored).map((k,i)=>[k,i%3+1]))
 if(gift)Object.assign(tags,{midas:2,midasBomb:1})
 const count=Math.min(h.count-stored,20-Object.keys(tags).length)
 const cards=offers({...h,count:count+(refresh?2:0)})
 const shop={...run.shop,offers:refresh?cards.slice(2):cards}
 const hand=cardsFor({...run,shop,tagInventory:tags},icons,Array.from({length:h.frozen},(_,i)=>i))
 const offset=hand.handCards.length-count
 hand.handCards.forEach((c,i)=>{c.personalName=shop.offers[i-offset]?.identity?.personalName})
 return hand
}
