import {tagArt,art,tagBadge} from '../src/view/common.ts'
import {magicTags,tagIds} from '../src/magic-tags.ts'
import {units,unitGrade,unitKinds,unitOffer,spellOffer,tagOffer} from '../src/data.ts'
import {rune} from './runes.js'
import {variants,team} from './options.js'
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
export function offers(h){
 const first=unitKinds[h.hero]
 return Array.from({length:h.count},(_,i)=>{
  if(h.deck===2||!h.deck&&i%5>=3)return i%2?spellOffer(['fireball','search','recruit'][i%3]):tagOffer(tagIds[(i+tagIds.indexOf('sacrifice')-4+tagIds.length)%tagIds.length])
  const offer=unitOffer(i?team[(i-1)%team.length]:first)
  offer.identity={personalName:['阿尔文','艾薇','奥格','维拉'][i%4]}
  return offer
 })
}
export function emblem(el,t,id){
 if(!el)return
 if(t.motif){
  const key=id||el.getAttribute('src')?.split('/').at(-1).split('.')[0]||'corner'
  const url=rune(key,t)
  if(el.tagName==='IMG')el.src=url
  else el.style.background='center/contain no-repeat url("'+url+'")'
 }
 el.dataset.variant=t.variant
 el.style.setProperty('--enamel',t.color)
 el.style.setProperty('--hue',t.hue+'deg')
}
export function tagReview(root,p,s){
 const id=s.tag,t=p.tags[id]
 root.innerHTML='<div class="tag-review"><div class="tagline">'+tagArt(id)+'<div><strong>'+magicTags[id].name+'</strong>　'+magicTags[id].grade+' 级 · '+magicTags[id].price+' 金<p>'+magicTags[id].text+'</p></div></div><div class="samples">'+
 variants.map((v,i)=>'<button data-option="'+i+'" class="'+(i===t.variant?'chosen':'')+'">'+tagArt(id)+'<div class="mock">'+art(s.model)+tagBadge(id)+'<b>⚔ 136　♥ 408</b></div>'+v+'</button>').join('')+'</div></div>'
 emblem(q('.tagline .tag-icon'),t)
 all('.samples button').forEach((b,i)=>{
  b.querySelectorAll('.tag-icon').forEach(el=>emblem(el,{...t,variant:i}))
  position(b.querySelector('.tag-badge'),t)
  b.onclick=()=>parent.variant?.(i)
 })
}
function position(el,t){
 Object.assign(el.style,{width:t.size+'px',height:t.size+'px',left:t.place%2?'4px':'auto',right:t.place%2?'auto':'4px',top:t.place<2?'4px':'auto',bottom:t.place<2?'auto':'20px'})
}
function keywords(el,h){
 const text=el.textContent
 if(!h.words)return
 el.textContent=''
 for(const word of text.split(/(激活时|死亡时|招募时|被献祭时|充能 ?\d+|每当|回合结束时|[+]?\d+[/%+\d]*|召唤|随机|获得|提升|永久|献祭|搜寻|相邻|所有|标签|进化|法术)/g)){
  const span=document.createElement('span')
  span.textContent=word;el.append(span)
  if(!word||h.words===4||!/^(激活时|死亡时|招募时|被献祭时|充能 ?\d+|每当|回合结束时|[+]?\d+[/%+\d]*|召唤|随机|获得|提升|永久|献祭|搜寻|相邻|所有|标签|进化|法术)$/.test(word))continue
  const color=/时$|^充能|每当/.test(word)?h.trigger:/[+0-9]/.test(word)?h.gain:h.action
  span.style.cssText='font-weight:900;'+(h.words===3?'color:#fff;background:'+color+';': 'color:'+(h.words===2?'#895100':color))
 }
}
export function cards(r,p){
 const h=p.hand,hand=q('#shop-hand'),list=all('#shop-hand .hand-card')
 hand.style.setProperty('--card-width','calc(min(210px,39dvh,24vw) * '+h.width/100+')')
 hand.style.setProperty('--fan-overlap','calc(var(--card-width) * '+h.spread/100+')')
 hand.style.setProperty('--fan-slots',Math.max(2,list.length))
 list.forEach((c,i)=>{
  const face=c.querySelector('.hand-face'),get=sel=>c.querySelector(sel)
  const o=r.shop.offers[+face.dataset.handOffer],k=o?.kinds?.[0],id=face.dataset.handTag
  const rank=k?unitGrade(k):0,mid=(list.length-1)/2,f=(i-mid)/Math.max(1,mid)
  const ice=h.ice!==5&&i<h.frozen
  c.toggleAttribute('data-frozen',ice&&!h.ice)
  Object.assign(c.dataset,{frame:h.frame,stats:h.stats,price:h.price,ice:ice?h.ice:-1})
  for(const [name,value] of Object.entries({'card-tilt':f*h.angle+'deg','card-rise':h.rise*(1-f*f)+'dvh','edging':h.border+'px',rarity:['#9baeb0','#99c48a','#65b9ec','#d3a2f5','#ffbf4c'][rank],at:h.attack,hp:h.hp,ts:h.tagSize+'px'}))c.style.setProperty('--'+name,value)
  if(!h.info)get('.hand-info').hidden=true
  if(!h.names)get('.hand-name small')?.remove()
  const portrait=get('.hand-portrait')
  portrait.firstElementChild.style.scale=h.scale/100*(id?2.5:1.5)
  if(id)emblem(get('.tag-icon'),p.tags[id])
  if(h.corner)portrait.insertAdjacentHTML('beforeend','<i class="corner-art">'+portrait.firstElementChild.outerHTML+'</i>')
  if(k&&h.rank)portrait.insertAdjacentHTML('beforeend','<b class="rank">'+['','★'.repeat(rank),['','I','II','III','IV'][rank],rank+' 级','◆'.repeat(rank)][h.rank]+'</b>')
  if(ice&&h.ice>0)portrait.insertAdjacentHTML('beforeend','<b class="ice">'+(h.ice===2?'⛓':'❄')+'</b>')
  const text=get('.hand-effect-text')
  text.style.fontSize=h.font+'px'
  keywords(text,h)
  face.onclick=()=>{
   list.forEach(x=>{if(x!==c)x.classList.remove('lifted')})
   c.classList.toggle('lifted')
  }
 })
}
export function board(p,r){
 const w=p.wheel,grid=q('#reels')
 Object.assign(grid.dataset,{edge:w.edge,inner:w.inside,strip:w.strip})
 const tint=w.floor+Math.round(w.alpha*2.55).toString(16).padStart(2,'0')
 for(const [key,value] of Object.entries({rim:w.rim+'px',met:w.metal,bed:tint,gr:w.grid+'px',rd:w.radius+'px',pieces:w.size/100,space:w.gap+'px'}))grid.style.setProperty('--'+key,value)
 grid.style.setProperty('--wheel-stat-font-size','calc(clamp(.72rem,1.28vw,1.12rem) * '+w.numbers/100+')')
 all('.reel-slot').forEach(slot=>{
  const i=+slot.dataset.wheelSlot,unit=r.roster[i],badge=slot.querySelector('.tag-badge')
  if(badge&&unit?.tag){
   const t=p.tags[unit.tag];position(badge,t);emblem(badge.querySelector('.tag-icon'),t)
  }
  if(!w.badges)slot.querySelectorAll('.wheel-charge,.wheel-aura,.tag-badge').forEach(el=>el.remove())
  if(!w.showStats)slot.querySelector('.wheel-stats')?.remove()
  slot.onclick=()=>{stop();pulse(slot,w,0)}
 })
}
let animations=[],timer
export function stop(){
 clearTimeout(timer);animations.forEach(a=>a.cancel());animations=[]
}
function animate(e,keys,duration,delay){
 if(e)animations.push(e.animate(keys,{duration,delay,easing:'ease-out'}))
}
function pulse(slot,w,delay){
 const tile=slot.querySelector('.cell'),c=w.light,glow='inset 0 0 '+w.strength/3+'px '+c
 const peak=[{backgroundColor:c,boxShadow:glow},{boxShadow:glow+',inset 0 0 0 4px '+c},{filter:'brightness(1.45)',boxShadow:glow},{boxShadow:'inset 0 0 0 12px '+c,backgroundColor:c+'55'},{filter:'brightness(3)',backgroundColor:c}][w.effect]
 animate(tile,[{}, {...peak,offset:.35},{}],w.duration,delay)
 animate(tile.querySelector('.wheel-portrait'),[{transform:'translateY(0)'},{transform:'translateY(-'+w.orbit+'px) scale('+(w.effect===2?1.35:1.12)+')'},{transform:'translateY(0)'}],w.duration,delay)
}
export function play(w,spin){
 stop()
 let delay=0
 if(spin)all('.reel').forEach((col,i)=>{
  delay=w.roll+w.stagger*i
  for(const cell of col.querySelectorAll('.cell'))animate(cell,Array.from({length:14},(_,n)=>({transform:'translateY('+(n===13?0:n%2?70:-70)+'%)',filter:n===13?'none':'blur(2px)'})),delay,0)
 })
 const slots=all('.reel-slot:has(.unit)').sort((a,b)=>a.dataset.wheelSlot-b.dataset.wheelSlot)
 for(const slot of slots.slice(0,6)){pulse(slot,w,delay);delay+=w.duration+w.pause}
 if(w.loop)timer=setTimeout(()=>play(w,spin),delay+w.hold)
}
