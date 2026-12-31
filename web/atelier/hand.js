import {unitKinds,unitOffer,spellOffer,tagOffer} from '../src/data.ts'
import {tagIds} from '../src/magic-tags.ts'
import {team} from './options.js'

export function offers(h){
 const first=unitKinds[h.hero]
 return Array.from({length:h.count},(_,i)=>{
  if(h.deck===2||!h.deck&&i%5>=3)return i%2?spellOffer(['fireball','search','recruit'][i%3]):tagOffer(tagIds[(i+tagIds.indexOf('sacrifice')-4+tagIds.length)%tagIds.length])
  const offer=unitOffer(i?team[(i-1)%team.length]:first)
  offer.identity={personalName:['阿尔文','艾薇','奥格','维拉'][i%4]}
  return offer
 })
}
