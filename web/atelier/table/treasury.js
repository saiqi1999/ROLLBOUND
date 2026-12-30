import {add,mul,rad,ease} from './plan.js'
import {flat,spin,white} from './geometry.js'
import {tile,random} from './surfaces.js'
import {rgb} from './light.js'

export const purseFields=[
 ['purseStyle','金币造型',0,['黄铜铭牌','王室金币','旅行钱袋','银秤托盘']],
 ['purseX','左右位置',-4.52,-8,8,.01],['purseZ','前后位置',2.33,-5,5,.01],
 ['purseScale','整体大小',1,.45,1.65,.01],['purseTurn','朝向',0,-90,90,1,'°'],
 ['purseMetal','金属色','#ecb554'],['purseInk','数字颜色','#fff0b9'],['purseBase','底色','#492519'],
 ['purseStacks','散币数量',1,0,2,.05],['purseLight','金币补光',1,.4,2,.01]
]

export function treasury(m,p,s,time){
 const style=p.purseStyle,metal=rgb(p.purseMetal),face=rgb(p.purseBase)
 const axis=spin(flat,p.purseTurn*rad),r=p.purseScale,pos=[p.purseX,.02,p.purseZ]
 const at=(x,y,z)=>add(add(add(pos,axis[0],x*r),axis[1],-z*r),axis[2],y*r)
 const turn=(base,profile,c=metal,n=16)=>m.turn(base,profile.map(([x,y])=>[x*r,y*r]),c,2,n)
 const block=(x,y,z,w,h,d,col,id=2)=>m.box(at(x,y,z),r*w,r*h,r*d,axis,col,id)
 const light=p.purseLight*(1-.69*ease(time/.85)),ink=mul(white,2.2*light)
 const rand=random(734)
 function stack(x,y,z,n,size){
  const anchor=at(x,y,z)
  m.contact(anchor,.91*r*size,.91*r*size,.65)
  for(let i=0;i<n;i++){
   const q=at(x+(rand()-.5)*.085*size,y+i*.072*size,z+(rand()-.5)*.09*size)
   turn(q,[[.28*size,0],[.30*size,.032*size],[.28*size,.071*size]],metal,12)
   if(i===n-1)m.panel(add(q,axis[2],.073*r*size),.56*r*size,.56*r*size,axis,mul(white,light*1.32),3,tile(30))
  }
 }
 const coins=Math.min(20,Math.ceil(s.money*p.purseStacks)),shine=mul(metal,1.45)
 if(style!==3&&coins){
  const z=style===2?-1.58:-1.24
  stack(-.28,0,z,Math.ceil(coins*.5),.93)
  stack(.31,0,z-.08,Math.floor(coins*.3),.84)
  stack(.68,0,z+.34,Math.floor(coins*.2),.72)
 }
 let w=2.44,h=1.07,top=.31
 if(style===0){
  block(0,.07,0,w+.14,h+.14,.13,metal)
  block(0,.19,0,w,h,.18,face,1)
  block(0,.28,0,w+.035,h+.035,.05,shine)
 }else if(style===1){
  w=h=1.72;top=.235
  turn(pos,[[.87,0],[.96,.05],[.95,.15],[.87,.23],[0,.23]],shine,24)
  for(let i=0;i<24;i++){
   const u=i*Math.PI/12
   m.box(at(.92*Math.sin(u),.11,.92*Math.cos(u)),.075*r,.082*r,.14*r,spin(axis,u),i%2?metal:shine,2)
  }
 }else if(style===2){
  w=1.42;h=.7;top=.84
  m.turn(pos,[[.56,0],[.87,.17],[.89,.49],[.69,.75],[.34,.89],[.49,1.09],[.14,1.02]].map(([x,y])=>[x*r,y*r]),face,1,12)
  turn(pos,[[.39,.83],[.432,.88],[.38,.94]])
  for(const side of [-1,1])block(.52*side,.7,0,.075,.9,.22,metal)
  block(0,.765,0,w+.11,h+.1,.13,metal)
  stack(0,1.035,0,coins?2:0,.66)
 }else{
  w=1.78;h=.72;top=.34
  turn(at(0,0,-.55),[[.76,0],[.87,.07],[1.06,.25],[1.02,.31],[.95,.3],[.78,.1],[0,.1]],metal,20)
  for(const [i,x] of [-.48,0,.48].entries())stack(x,.12,-.65-(i%2)*.29,Math.floor((coins+2-i)/3),.79)
  block(0,.225,0,w+.14,h+.12,.2,metal)
 }
 const q=at(0,top,0)
 m.contact(pos,(w+.95)*r,(h+.85)*r,.92,axis)
 m.panel(q,w*r,h*r,axis,ink,3,tile(28))
 if(!time&&s.live)m.targets.push(['b4',q,w*r,h*r,axis])
}
