import {prices} from './looks.js'
import coin from '../src/view/pixel/coin.png'

// Pixel silhouettes, drawn on a 32-unit grid. The cost remains live text.
const outlines=[
 'M10 1H22V3H26V6H29V10H31V22H29V26H26V29H22V31H10V29H6V26H3V22H1V10H3V6H6V3H10Z',
 'M4 1H28V30L16 24L4 30Z',
 'M4 5H28V8H31V24H28V27H4V24H1V8H4Z',
 'M1 4H31V12H28V14H26V18H28V20H31V28H1V20H4V18H6V14H4V12H1Z',
 'M10 1H22L31 10V21L16 31L1 21V10Z',
 'M16 1L30 5V17L27 23L16 31L5 23L2 17V5Z',
 'M1 7H5V4H29V8H31V15L29 17L31 19V27H1V20L4 18L1 16Z',
 'M16 0L21 6L29 4L27 12L32 16L27 20L29 28L21 26L16 32L11 26L3 28L5 20L0 16L5 12L3 4L11 6Z'
]
const detail=[
 'M10 5H22M5 11V19M27 11V19M10 27H22',
 'M7 3V25M25 3V25M8 5H24',
 'M7 8H25M7 24H25M4 15V17M28 15V17',
 'M7 7H25M7 25H25',
 'M10 2L7 10L16 29L25 10L22 2M2 10H30',
 'M6 8L16 5L26 8M9 21L16 26L23 21',
 'M4 10H12M23 11H28M6 23H17M20 21H26',
 'M16 5L27 16L16 27L5 16Z'
]
export function badge(h,value,gallery=false){
 const i=h.price-5
 const [base,trim,ink]=h.priceTint?[h.priceBase,h.priceTrim,h.priceInk]:prices[i]
 const icon=h.coinMode===1||!h.coinMode&&[2,3,6].includes(i)
 const width=icon?1.42:[1,.84,1.32,1.28,1,1,1.3,1][i]
 const size=gallery?'39px':'clamp(26px,23cqw,52px)'
 const el=document.createElement('span')
 el.className='rb-cost'
 el.style.cssText='position:relative;display:inline-grid;place-items:center;flex:none;vertical-align:middle;isolation:isolate;line-height:1;pointer-events:none;--sz:'+size+';width:calc(var(--sz)*'+width+');height:var(--sz);filter:drop-shadow(0 '+h.priceDepth+'px #200f19) drop-shadow(0 0 '+h.priceGlow+'px '+trim+')'
 const shape=outlines[i]
 el.innerHTML='<svg viewBox="-2 -2 36 36" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" stroke-linejoin="round">'+
 '<path d="'+shape+'" stroke="#271821" stroke-width="4"/><path d="'+shape+'" fill="'+base+'" stroke="'+trim+'" stroke-width="1.7"/>'+
 '<path d="'+shape+'" transform="translate(3.2 3.2) scale(.8)" stroke="#240e19" stroke-opacity=".42" stroke-width="1.3" fill="none"/>'+
 '<path d="'+detail[i]+'" stroke="'+trim+'" stroke-width="1.4" fill="none" opacity=".7"/>'+
 '<path d="M7 10L11 5H19L12 10Z" fill="white" opacity="'+h.shine/100+'"/></svg>'
 const label=document.createElement('span')
 label.style.cssText='position:relative;display:flex;align-items:center;gap:.08em;color:'+ink+';font:900 calc(var(--sz)*'+((value.length>1 ? .34 : .45)*h.priceFont/100)+')/1 monospace;text-shadow:0 1px #280a1738;top:'+(i===1?'-9%':i===5?'-4%':'0')
 if(icon){
  const img=new Image()
  img.src=coin;img.alt=''
  img.style.cssText='width:'+h.priceCoin/100+'em;height:auto;image-rendering:pixelated'
  label.append(img)
 }
 label.append(value)
 el.append(label)
 return el
}
export function price(card,h){
 const old=card.querySelector('.hand-price')
 if(!old||h.price===4)return
 const value=['',1,3,9,12,99][h.priceDemo]?.toString()||old.textContent.trim()
 const custom=h.price>=5
 let el=old
 if(custom){
  old.remove()
  el=badge(h,value)
  card.append(el)
 }else{
  old.lastChild.textContent=value
  if(h.priceFont!==100||h.price)old.style.fontSize=h.priceFont/100*h.tagSize+'px'
  const img=old.querySelector('.coin')
  if(img)img.style.width=img.style.height=h.coinMode===2?'0':h.priceCoin/100+'em'
  if(h.priceTint)Object.assign(old.style,{background:h.priceBase,borderColor:h.priceTrim,color:h.priceInk})
 }
 const anchor=h.anchor||(custom?3:0)
 if(anchor){
  const [x,y]=[[0,0],[16,12],[84,12],[18,49],[82,49],[16,85],[84,85],[50,12]][anchor]
  Object.assign(el.style,{position:'absolute',zIndex:'6',left:x+h.priceX+'%',top:y+h.priceY+'%',right:'auto',margin:0,translate:'-50% -50%'})
 }else el.style.translate='calc('+h.priceX+'cqw) calc('+h.priceY*1.4+'cqw)'
 el.style.scale=String(h.priceSize/100)
 el.style.rotate=h.priceAngle+'deg'
}
