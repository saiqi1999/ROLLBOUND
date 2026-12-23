import {boardZ,frameSize} from './board.js'
import {axes,add,mul,rad,ease,mix} from './plan.js'
import {flat,spin,white} from './geometry.js'
import {tile,random} from './surfaces.js'
import {rgb} from './light.js'

const planks=[[.89,.77,.68],[.94,.57,.44],[.53,.61,.68],[1,1.08,1.22]]
const leather=[.24,.082,.047],wax=[.94,.72,.39]
export const lamp=p=>[-p.candleX,p.candleH,p.candleZ]
export function desk(m,p,s,cam,time,clock){
 const {panel,box,turn,contact,glow}=m
 const gold=rgb(p.gold),rand=random(736),wood=rgb(p.stain).map((v,i)=>v*planks[p.wood][i])
 const {tableW:w,tableD:d,slab,boards}=p
 const n=Math.ceil(d/boards),len=d/n
 // Planks share a world-space grain. Each board has a recessed seam.
 box([0,-slab*.61,0],w,d,slab*.78,flat,mul(wood,.28),1)
 for(let i=0;i<n;i++){
  const z=(i-(n-1)/2)*len
  box([0,-slab*.25,z],w,len-.024,slab*.5,flat,mul(wood,.87+rand()*.19),1)
  for(const side of [-1,1]){
   box([0,-.003,z+side*(len/2-.022)],w,.016,.008,flat,mul(wood,side<0?1.27:.55),1)
   turn([side*(w*.5-.68),0,z],[[.062,0],[.05,.012],[0,.014]],mul(gold,.55),2,8)
  }
 }
 for(const side of [-1,1]){
  box([side*(w/2-.22),.02,0],.29,d,.08,flat,leather,1)
  box([side*(w/2-.44),.014,0],.033,d,.023,flat,gold,2)
 }
 // Brass-inlaid frame stays on the desk during the shot.
 const {w:W,h:H}=frameSize(p)
 for(const side of [-1,1]){
  for(const k of [0,.082]){
   box([0,.009,boardZ+side*(H*.5+k)],W+k*2,.022,.01,flat,gold,2)
   box([side*(W*.5+k),.009,boardZ],.022,H+k*2,.01,flat,gold,2)
  }
  for(const end of [-1,1]){
   const corner=[side*W/2,.024,boardZ+end*H/2]
   box(corner,.25,.25,.018,spin(flat,Math.PI/4),gold,2)
   box(add(corner,[0,.015,0]),.125,.125,.02,spin(flat,Math.PI/4),[.18,.44,.38],2)
  }
 }
 function candle([x,h,z],r){
  contact([x,.016,z],2*r,1.84*r,.96)
  const a=.63*r
  turn([x,0,z],[[.56,0],[.62,.06],[.59,.13],[.46,.17],[.38,.24],[.24,.28],[.16,.43],[.22,.5],[.44,.55],[.49,.67],[.44,.69],[.4,.6],[0,.6]].map(([w,y])=>[w*r,y*r]),gold)
  for(const y of [.084,.46])turn([x,0,z],[[.025*r,y*r],[.31*r,(y+.033)*r],[.025*r,(y+.056)*r]],mul(gold,.52))
  const height=Math.max(h-.2*r,a+.12)
  turn([x,0,z],[[.28*r,a],[.25*r,height-.05],[.23*r,height],[0,height-.026]],wax,0)
  for(let i=0;i<6;i++){
   const angle=i*2.4,b=(height-a)*(.18+.56*rand())
   turn([x+Math.cos(angle)*.232*r,height,z+Math.sin(angle)*.232*r],[[0,-b],[.046*r,-b+.03],[.049*r,-.05],[0,-.02]],wax,0,7)
  }
  const flame=[x,height+.19*r,z],wave=Math.sin(clock*6+z)*.05*r
  box([x,height+.05,z],.025,.14,.025,axes(0,0),[.1,.04,.02])
  turn(flame,[[0,-.12*r],[.103*r,-.05*r],[.083*r,.064*r],[0,(.29+wave)*r]],[1,.83,.34],8,9)
  const c=rgb(p.flame)
  glow(add(flame,cam.basis[2],.11),1.6*r,1.9*r,cam.basis,c,.54*p.fire)
  glow(add(flame,cam.basis[2],.12),.43*r,.61*r,cam.basis,[1,1,.8],p.fire)
 }
 const k=p.props
 candle(lamp(p),Math.min(k,p.candleH*.78))
 candle([5,2,-4.6],.87*k);candle([5.76,1.2,-4.12],.63*k)
 function stack(x,z,c){
  contact([x,.01,z],.95*k,.95*k,.8)
  for(let i=0;i<c;i++){
   const pos=[x+(rand()-.5)*.081*k,.071*k*i,z+(rand()-.5)*.08*k]
   turn(pos,[[.275*k,0],[.293*k,.033*k],[.272*k,.071*k]],gold,2,12)
   if(i===c-1)panel(add(pos,[0,.073*k,0]),.56*k,.56*k,flat,white,3,tile(30))
  }
 }
 stack(-4.29,.61,Math.min(12,Math.max(1,Math.ceil(s.money/3))));stack(-5.05,.49,4);stack(-4,1.24,2);stack(-5.22,1.27,1)
 // A brass-stoppered ink bottle and scattered mineral counters.
 function bottle(x,z,size,c){
  const p=[x,0,z]
  contact([x,.017,z],1.39*size,1.23*size,.8)
  const profile=points=>points.map(([r,h])=>[r*size,h*size])
  turn(p,profile([[.27,.02],[.37,.09],[.4,.48],[.35,.64],[.16,.77],[.16,.98],[0,1.02]]),c,2,8)
  for(const v of [.105,.54,.91])
   turn(p,profile([[(v>.8?.18:.4),v],[v>.8?.2:.414,v+.024],[v>.8?.18:.4,v+.068]]),gold,2,8)
  turn(p,profile([[.14,.98],[.16,1.15],[0,1.15]]),leather,1,8)
 }
 bottle(-6.18,-1.26,.97*k,[.068,.32,.32])
 bottle(-6.78,-.72,.68*k,[.36,.092,.134])
 bottle(6.76,-3.23,1.12*k,[.13,.37,.36])
 for(let i=0;i<10;i++){
  const x=(i<6?1:-1)*(5.87+rand()*1.3),z=i<6?1.12+rand():-.14+rand()*.78
  const size=(.11+rand()*.15)*k
  turn([x,.02,z],[[size*.53,0],[size,size*.55],[.33*size,size],[0,size]],i%3?[.08,.56,.49]:[.74,.17,.13],2,6)
 }
 // Leatherbound ledger and a face-down deck.
 for(const [x,z,angle,b] of [[-6,-3.42,-.3,.05],[-6.15,-3.47,.12,.43],[-6.98,2.83,-.3,.05]]){
  const axis=spin(flat,angle)
  for(const h of [0,.34])box([x,b+h,z],2.04*k,2.71*k,.073,axis,leather,1)
  box([x,b+.16,z],1.96*k,2.57*k,.32,axis,[.72,.51,.31])
  for(const u of [-.78,.78])box(add([x,b+.388,z],axis[0],u*k),.044,2.6*k,.024,axis,gold,2)
  for(const end of [-1,1]){
   const clasp=add([x,b+.389,z],axis[0],.85*k)
   box(add(clasp,axis[1],end*.85*k),.39*k,.18*k,.032,axis,gold,2)
   for(let j=0;j<3;j++)box(add(add([x,b+.18,z],axis[1],end*(1.297*k)),[0,1,0],j*.042),1.83*k,.01,.012,axis,leather)
  }
  panel([x,b+.392,z],.92*k,1.24*k,axis,gold,5,tile(16))
 }
 for(let i=0;i<11;i++){
  const pos=[7.19,i*.059+.04,-.47],axis=spin(flat,-.23+rand()*.035)
  box(pos,1.51*k,2.05*k,.056,axis,[.62,.36,.17])
  if(i===10)panel(add(pos,[0,.033,0]),1.51*k,2.05*k,axis,white,3,tile(17))
 }
 const away=ease(time/.85)
 function button(i,x,z,base,r){
  const selected=s.hover==='b'+i||s.pressed==='b'+i
  const cue=i===3&&s.live?.cue
  const height=p.buttonY*(s.pressed==='b'+i?.37:selected?1.19:1)
  const center=[x,.044,z],w=2.11*r,h=.94*r
  contact([x,.016,z],w*1.56,h*1.78,.85)
  if(cue&&!time)box(center,w+.19,h+.19,.079,flat,[.44,.96,.63],8)
  box(center,w+.13,h+.13,.086,flat,mul(gold,.78),2)
  box([x,.085+height*.5,z],w,h,height,flat,base,1)
  box([x,.092+height,z],w,h,.038,flat,gold,2)
  const top=[x,.115+height,z]
  panel(top,w-.068,h-.063,flat,mul(white,(s.live?(s.live.disabled[i]?1.05:selected?2.55:2.02):selected?1.72:1.35)*(1-away*.65)),3,tile(24+i))
  if((i<4||s.live)&&!time)m.targets.push(['b'+i,top,w,h,flat])
 }
 for(let i=0;i<4;i++)button(i,p.buttonX,(i-1.5)*1.41,leather,p.buttons)
 button(4,-4.52,.02+2.31,leather,.87*p.buttons)
}
