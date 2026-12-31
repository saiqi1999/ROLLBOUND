import {engraving,random} from '../table/surfaces.js'
import {rad} from '../table/plan.js'

const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
const demos=[null,1,3,9,12,99]
const anchors=[[40,42],[40,42],[200,42],[40,157],[200,157],[40,272],[200,272],[120,42]]
// 240 x 320 print. The name always owns the central 114 units of the header.
// Resolve collisions on the stamp alone, including rotated stamps in saved drafts.
export function imprint(h,fan,visible,card,p){
 const owned=!!card.count
 if(!owned&&(fan.mark===5||card.price==null))return
 const value=String(owned?card.count:demos[h.priceDemo]??card.price)
 const [u,v]=anchors[h.anchor]
 const inset=fan.inset,angle=h.priceAngle*rad
 const turn=Math.cos(angle)+Math.abs(Math.sin(angle))
 const x0=u+h.priceX*2.4,y0=v+h.priceY*3.2
 const margin=fan.fit&&u<60?clamp(visible*240,Math.max(44,2*inset+20),240):240
 const dim=Math.min(h.priceSize*.421*turn,margin-2*inset)
 const title=!(fan.style&&h.composition===1)
 const top=title&&y0-dim/2<51
 const central=top&&h.anchor===7
 const gutter=top&&!central
 const side=Math.min(dim,gutter?61-inset:dim)
 const r=side/2
 const left=u<120
 const x=clamp(x0,gutter&&!left?179+r:inset+r,gutter&&left?Math.min(margin-inset,61)-r:margin-inset-r)
 let y=clamp(y0,Math.max(inset,central?54:0)+r,320-inset-r)
 if(!title&&Math.abs(x-120)<78+r){
  const mid=255-p.descH
  const high=mid-(h.names?41:19)-r,low=mid+19+r
  if(y>high&&y<low)y=y<mid?high:low
 }
 return {x,y,r,scale:side/(56*turn),angle,owned,value}
}

// Numerals cut to one optical height and baseline, independent of browser fonts.
// Inner counters use the even-odd fill rule. The slot for two digits stays fixed.
const cuts=[
 'M2 0H9L12 3V17L9 20H3L0 17V3ZM5 2L4 4V16L6 18L8 16V4L7 2Z',
 'M0 5L7 0H9V17L12 18V20H0V18L4 17V6L0 7Z',
 'M0 3L3 0H10L12 3V8L4 16H9L12 13V20H0V16L8 7V3L5 2L4 6H0Z',
 'M0 0H12V4L8 8L12 11V17L9 20H2L0 18V14H4L5 18L8 17V12L3 10V8L8 4H3L0 6Z',
 'M7 0H11V12H13V15H11V20H7V15H0V11ZM7 5L3 12H7Z',
 'M1 0H12L10 4H4L3 8L8 7L12 10V17L9 20H2L0 18V14H4L5 18L8 17V11L5 10L0 12Z',
 'M8 0H12L6 5L4 9L8 7L12 10V17L9 20H3L0 17V8L3 4ZM4 12V16L6 18L8 16V11L6 10Z',
 'M0 0H12V4L8 14V20H3L4 14L9 4H3L0 8Z',
 'M3 0H10L12 3V7L9 9L12 12V17L9 20H2L0 17V12L3 10L0 7V3ZM4 3V6L7 8L8 6V3L6 2ZM4 12V16L6 18L8 16V14L5 11Z',
 'M3 0H9L12 3V12L9 17L4 20H0L6 15L8 11L4 13L0 10V3ZM4 4V9L6 10L8 8V4L6 2Z'
]
const blend=(a,b,t)=>'#'+[1,3,5].map(i=>{
 const v=s=>parseInt(s.slice(i,i+2),16)
 return Math.round(v(a)*(1-t)+v(b)*t).toString(16).padStart(2,'0')
}).join('')
export function pigments(mark,p){
 const dark=blend(p.ink,'#160c07',.64),paper=blend(p.paper,'#fff1c9',.55)
 return [
  [dark,p.paper,paper],
  [p.paper,p.ink,dark],
  [p.ink,paper,paper],
  ['#8e301d','#ed9257','#ffdeb0'],
  ['#b5792b','#ffe199','#2e160b']
 ][mark]??[p.paper,p.ink,dark]
}

function numeral(c,value,color,edge,outline){
 const width=value.length*14-2
 c.save();c.translate(-width/2,-10)
 for(const digit of value){
  const shape=new Path2D(cuts[digit])
  if(outline){
   c.lineJoin='bevel';c.strokeStyle=edge;c.lineWidth=outline*.32;c.stroke(shape)
  }
  c.fillStyle=color;c.fill(shape,'evenodd');c.translate(14,0)
 }
 c.restore()
}
function press(c,h,fan,mark,colors,{value,owned}){
 const {disk,path,box}=engraving(c)
 const [base,trim,ink]=colors
 const dark=blend(base,'#180900',.76),light=blend(base,trim,h.shine/100)
 const glyph=(d,color)=>path(d,color,0,true)
 const depth=h.priceDepth*.65
 const dot=(x,y,s,col)=>glyph('M'+x+' '+(y-s)+'l'+s+' '+s+' -'+s+' '+s+' -'+s+' -'+s+'Z',col)
 function strokes(n,r1,r2,col,width=1.5){
  c.save()
  for(let i=0;i<n;i++){
   box(-width/2,r1,width,r2-r1,col)
   c.rotate(Math.PI*2/n)
  }
  c.restore()
 }
 if(mark===0){
  // Ink from the top rule runs down into a notched woodcut pennant.
  const flag='M-26 -26H26L23 -19V16L15 18L0 27L-15 18L-23 16V-19Z'
  glyph(flag,base)
  path('M-19 -22V13L-11 15L0 21L11 15L19 13V-22',light,1.45)
  box(-26,-26,52,2,dark)
  dot(0,20,2.9,trim)
 }else if(mark===1){
  // The blank area is the actual textured paper, without another backing plate.
  path('M-22 13V-21H12',trim,2.5)
  glyph('M-24 -22H-8L-16 -16L-24 -8Z',ink)
  dot(0,20,3.5,ink)
 }else if(mark===2){
  disk(0,0,26,dark);disk(0,0,24,base)
  strokes(24,21,24,light,1.8)
  disk(0,0,20.7,trim);disk(0,0,19.2,dark)
  for(const x of [-22,22])dot(x,0,3,trim)
 }else if(mark===3){
  const seal='M-25 -8L-22 -15L-16 -18L-9 -25L1 -24L9 -26L15 -21L23 -17L23 -9L27 -2L25 6L20 11L19 19L10 21L4 26L-6 24L-10 20L-18 21L-23 13L-22 6L-27 -1Z'
  c.save();c.translate(0,depth*.65);glyph(seal,dark);c.restore()
  glyph(seal,base)
  path('M-24 1L-21 -11L-12 -18L-7 -22L0 -21M8 -23L14 -19',light,2)
  disk(0,0,21,dark);disk(0,1.4,20,light);disk(0,0,18.7,base)
  path('M-15 2L-14 -6L-9 -12M10 12L14 8',blend(base,dark,.32),1.6)
 }else{
  disk(0,depth*.5,26,dark);disk(0,0,25,base)
  disk(0,-1,23.5,light);disk(0,0,22.2,base)
  strokes(32,20,23,dark,1.3)
  disk(0,0,20,dark);disk(0,.8,18.8,trim)
  disk(0,0,17.6,blend(light,base,.28))
  for(const x of [-21.5,21.5])dot(x,0,2.2,trim)
 }
 // Small breaks in the printed surface stay put on hover and across frames.
 const rand=random(79+mark)
 c.save()
 for(let i=0;i<fan.wear;i++){
  const a=rand()*Math.PI*2,r=9+rand()*14
  c.globalAlpha=rand()*.42
  box(Math.round(Math.cos(a)*r),Math.round(Math.sin(a)*r),1+rand()*1.6,1,i%3?dark:trim)
 }
 c.restore()
 const coin=!owned&&h.coinMode===1
 const prefix=owned||coin
 const span=(mark===1?32:mark===0?34:26)-(prefix?10:0)
 const numH=Math.min(mark<2?36:30,(mark===1?32:mark===0?31:26)*h.priceFont/110)
  *(value.length>1&&mark>1?.88:1)
 const numW=Math.min(span,numH*(value.length===1?.63:1.13))
 c.save();c.translate(prefix?5:0,mark===0?-3:mark===1?-1:0)
 if(owned){
  path('M-21 -4L-14 4M-14 -4L-21 4',ink,3)
 }else if(coin){
  c.save();c.translate(-17,0);c.scale(h.priceCoin/100,h.priceCoin/100)
  disk(0,0,5.6,ink);dot(0,0,2.8,mark===1?base:dark)
  c.restore()
 }
 c.scale(numW/(value.length*14-2),numH/20)
 if(depth&&mark>1){
  c.save();c.translate(.35,depth*.5);numeral(c,value,mark===4?trim:dark,dark,0);c.restore()
 }
 numeral(c,value,ink,mark===4||mark===1?base:dark,fan.outline)
 c.restore()
}

export function printCost(c,p,h,fan,stamp){
 if(!stamp)return
 const {x,y,scale,angle,owned}=stamp
 const mark=owned&&fan.mark===5?1:fan.mark
 let colors=h.priceTint&&fan.mark!==5?[h.priceBase,h.priceTrim,h.priceInk]:pigments(mark,p)
 if(fan.glint!==100)colors=colors.map(color=>'#'+[1,3,5].map(i=>
  Math.min(255,Math.round(parseInt(color.slice(i,i+2),16)*fan.glint/100)).toString(16).padStart(2,'0')).join(''))
 c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale)
 if(h.priceGlow>5){c.shadowBlur=(h.priceGlow-5)*.8;c.shadowColor=colors[1]}
 press(c,h,fan,mark,colors,stamp)
 c.restore()
}
