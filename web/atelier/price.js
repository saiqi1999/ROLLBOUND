import './badge.css'
import {prices} from './looks.js'
import coin from '../src/view/pixel/coin.png'

// Digit rows are five bits wide. The coin uses the exact in-game sprite.
const digits=[
 [14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,6,8,16,31],
 [30,1,1,14,1,1,30],[2,6,10,18,31,2,2],[31,16,16,30,1,1,30],
 [14,16,16,30,17,17,14],[31,1,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,1,14]
]
const dark='#211e28'
export function panel(ctx,i,w,h,base,trim,ink,depth,shine){
 const rect=(x,y,a,b,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,a,b)}
 const cuts=[2,0,3,1,2,1,1,3]
 const inset=(x,y)=>{
  const edge=Math.min(x,w-1-x),row=Math.min(y,h-1-y)
  if(i===1&&y>=h-3&&edge>2&&Math.abs(x-w/2)<(y-h+4)*2)return true
  if(i===3&&edge<2&&Math.abs(y-h/2)<2-edge)return true
  if(i===5&&y>h-5&&edge<2*(y-h+5))return true
  if(i===6&&((x===0&&y===5)||(x===w-1&&y===10)))return true
  return row+edge<cuts[i]
 }
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  if(inset(x,y))continue
  const rim=(d)=>x<d||x>=w-d||y<d||y>=h-d||inset(x-d,y)||inset(x+d,y)||inset(x,y-d)||inset(x,y+d)
  const edge=rim(1)
  let color=edge?dark:rim(2)?trim:base
  if(i===1&&!edge)color=x===2||x===w-3?trim:base
  if(i===4&&!rim(2)&&y<5)color='#255045'
  if(i===6&&!rim(2)&&[4,9,12].includes(y)&&x%9<5)color='#573635'
  if(i===7&&!rim(2)&&Math.abs(x-w/2)+Math.abs(y-h/2)<6)color='#553b60'
  if(depth&&edge)rect(x,y+depth,1,1,dark)
  rect(x,y,1,1,color)
  if(!edge&&y>=h-4&&i!==1)rect(x,y,1,1,'#21162255')
 }
 ctx.globalAlpha=shine/100
 rect(3,1,Math.ceil(w*.32),1,'#fff2b3')
 rect(w-5,1,2,1,'#fff2b3')
 ctx.globalAlpha=1
 if(i===2||i===3||i===6)for(const x of [2,w-3])rect(x,Math.floor(h/2),1,1,ink)
 if(i===7||i===4)for(const x of [3,w-4]){
  rect(x-1,4,3,1,trim);rect(x,3,1,3,trim);rect(x,4,1,1,'#fff2b3')
 }
}
export function badge(h,value,gallery=false){
 const i=h.price-5
 const [base,trim,ink]=h.priceTint?[h.priceBase,h.priceTrim,h.priceInk]:prices[i]
 const icon=h.coinMode!==2
 const cw=icon?Math.max(6,Math.round(11*h.priceCoin/100)):0
 const dh=Math.round(8*h.priceFont/100),dw=Math.round(dh*(value.length*6-1)/7)
 const width=Math.max(17,cw+dw+(icon?2:0)+8)
 const height=Math.max(cw,dh,10)+(i===1||i===5?9:6)
 const el=document.createElement('span')
 el.className='rb-cost'
 el.dataset.cost=value
 el.style.cssText='--unit:'+(gallery?'1px':'clamp(1px,1.04cqw,2px)')+';width:calc(var(--unit)*'+width+');height:calc(var(--unit)*'+(height+h.priceDepth)+')'
 el.setAttribute('aria-label',value+' 金币')
 const layer=(x,y,w,layerHeight,image)=>{
  const child=document.createElement(image?'img':'canvas')
  if(image){child.src=image;child.alt=''}
  Object.assign(child.style,{left:x/width*100+'%',top:y/(height+h.priceDepth)*100+'%',width:w/width*100+'%',height:layerHeight/(height+h.priceDepth)*100+'%'})
  el.append(child)
  return child
 }
 const frame=layer(0,0,width,height+h.priceDepth)
 frame.width=width;frame.height=height+h.priceDepth
 panel(frame.getContext('2d'),i,width,height,base,trim,ink,h.priceDepth,h.shine)
 const cy=Math.floor((height-(i===1||i===5?3:0))/2)
 if(icon)layer(4,cy-Math.floor(cw/2),cw,cw,coin)
 const text=layer(icon?width-dw-4:Math.floor((width-dw)/2),cy-Math.floor(dh/2),dw,dh)
 text.width=value.length*6-1;text.height=7
 const ctx=text.getContext('2d')
 ctx.fillStyle=ink
 for(const [j,n] of [...value].entries())digits[n]?.forEach((row,y)=>{
  for(let x=0;x<5;x++)if(row&(16>>x))ctx.fillRect(j*6+x,y,1,1)
 })
 if(h.priceGlow)el.style.filter='drop-shadow(0 0 '+h.priceGlow+'px '+trim+')'
 return el
}
export function price(card,h){
 const old=card.querySelector('.hand-price')
 if(!old||h.price===4)return
 const value=['',1,3,9,12,99][h.priceDemo]?.toString()||old.textContent.trim()
 const custom=h.price!==0
 let el=old
 if(custom){
  old.remove()
  el=badge(h.price>=5?h:{...h,price:[0,5,6,7][h.price]},value)
  if(!h.anchor&&h.price>=5){
   const heading=card.querySelector('.hand-heading')
   heading.classList.add('priced')
   heading.prepend(el)
  }else card.append(el)
 }else{
  old.lastChild.textContent=value
  if(h.priceFont!==100||h.price)old.style.fontSize=h.priceFont/100*h.tagSize+'px'
  const img=old.querySelector('.coin')
  if(img)img.style.width=img.style.height=h.coinMode===2?'0':h.priceCoin/100+'em'
  if(h.priceTint)Object.assign(old.style,{background:h.priceBase,borderColor:h.priceTrim,color:h.priceInk})
 }
 const anchor=h.anchor||[0,4,2,3][h.price]
 if(anchor){
  const [x,y]=[[0,0],[16,12],[84,12],[18,49],[82,49],[16,85],[84,85],[50,12]][anchor]
  Object.assign(el.style,{position:'absolute',zIndex:'6',left:x+h.priceX+'%',top:y+h.priceY+'%',right:'auto',margin:0,translate:'-50% -50%'})
 }else el.style.translate=h.priceX+'cqw '+h.priceY*1.4+'cqw'
 el.style.scale=String(h.priceSize/100)
 el.style.rotate=h.priceAngle+'deg'
}
