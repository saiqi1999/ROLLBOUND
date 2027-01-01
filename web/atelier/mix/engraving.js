import {ellipse,line,polygon} from './parchment.js'
import {random} from '../table/surfaces.js'

export function star(c,x,y,d,color){
 polygon(c,[x,y-d,x+d*.24,y-d*.23,x+d*.76,y,x+d*.24,y+d*.23,x,y+d,x-d*.24,y+d*.23,x-d*.76,y,x-d*.24,y-d*.23],color)
}

// Small, single-ink woodcuts. The same marks repeat on the expedition track.
export function mark(c,id,x,y,s,ink,paper){
 c.save();c.translate(x,y);c.scale(s/100,s/100)
 const path=(d,fill=ink)=>{c.fillStyle=fill;c.fill(new Path2D(d))}
 if(id==='win'){
  for(const sign of [-1,1]){
   c.save();c.scale(sign,1)
   path('M21 -33 H48 Q51 2 15 7 L16 -1 Q39 -3 40 -26 H23 Z')
   c.restore()
  }
  path('M-32 -42 H32 C29 2 16 9 6 12 L5 25 15 30 17 34 H25 L29 43 H-29 L-25 34 H-17 L-15 30 -5 25 -6 12 Q-31 1 -32 -42')
  path('M-34 -48 H34 V-44 H-34Z M-10 15 H10 V19 H-10Z')
  path('M-26 -36 L-20 -36 Q-21 -10 -10 0 Q-23 -6 -26 -36 M-24 38 H17 V40 H-24Z',paper)
  star(c,2,-16,17,paper)
 }else if(id==='loss'){
  path('M-31 21 L-39 20 -43 7 -38 -1 C-59 -66 58 -62 38 -1 L43 7 40 20 29 20 23 43 13 45 13 30 9 30 8 46 -4 46 -4 31 -8 31 -9 45 -22 44 Z')
  path('M-32 -2 Q-33 -14 -7 -3 Q-4 13 -19 13 Q-32 13 -32 -2 M32 -2 Q33 -14 7 -3 Q4 13 19 13 Q32 13 32 -2 M0 7 L7 23 -7 23Z M-31 -17 Q-25 -40 0 -39 Q-20 -32 -31 -17',paper)
 }else{
  for(const dir of [-1,1]){
   c.save();c.scale(dir,1)
   path('M-46 -48 L-23 -39 25 17 36 7 42 13 30 25 44 38 38 45 23 32 12 43 6 36 16 25 -38 -25Z')
   line(c,-38,-39,15,20,paper,2)
   c.restore()
  }
 }
 c.restore()
}

export function crest(c,q,x,y,id){
 const rand=random(854)
 c.save();c.translate(x,y)
 for(let i=0;i<72;i++){
  const a=i*Math.PI/36,r=67+rand()*16+(i%3?0:15)
  line(c,Math.cos(a)*54,Math.sin(a)*54,Math.cos(a)*r,Math.sin(a)*r*.88,q.ink+'99',i%3?1.4:3)
 }
 for(const dir of [-1,1]){
  c.save();c.scale(dir,1)
  // Tapered pinions, with the barbs cut back into the negative space.
  for(let i=6;i>=0;i--){
   const xx=238-22*i,yy=-58+i*19,s=56+i*2,t=-22+i*10
   c.beginPath();c.moveTo(s,t);c.quadraticCurveTo(xx-60,t+6,xx,yy)
   c.quadraticCurveTo(xx-13,yy+30,s+15,t+17);c.lineTo(s,t);c.fillStyle=q.ink;c.fill()
   line(c,s+16,t+10,xx-18,yy+11,q.base+'af',1.7)
  }
  star(c,251,-14,14,q.trim);star(c,278,-25,6,q.ink)
  c.restore()
 }
 mark(c,id,0,0,100,id==='loss'?q.trim:q.ink,q.base)
 c.restore()
}

function fir(c,x,y,h,ink,r){
 c.save();c.translate(x,y);c.scale(h/100,h/100)
 polygon(c,[-2,0,0,-100,2,0],ink)
 for(let i=0;i<13;i++){
  const t=-100+i*6
  for(const side of [1,-1]){
   const w=(5+i*1.48)*side*(.78+.4*r())
   polygon(c,[0,t,w*.56,t+9,w,t+14+i*.35,w*.52,t+13,w*.6,t+16,0,t+11],ink)
  }
 }
 c.restore()
}

export function wilderness(c,q,x,y,w,h){
 const r=random(242)
 c.save();c.translate(x,y);c.scale(w/1000,h/200)
 c.beginPath();c.rect(0,0,1000,200);c.clip()
 const ink=q.ink
 ellipse(c,510,83,57,57,q.trim+'8f')
 for(let i=0;i<27;i++){
  const start=150+r()*640
  line(c,start,10+i*4,start+20+r()*110,10+i*4,q.base+'a9',2+r()*3)
 }
 for(let i=0;i<3;i++){
  const pts=[0,200]
  for(let j=0;j<=100;j++){
   const altitude=72+i*42+Math.sin(j/7+i*8)*25+Math.sin(j*.37+2*i)*11+Math.sin(j/2)*6+r()*9
   pts.push(j*10,altitude)
   if(i===0)line(c,j*10,altitude,j*10-28,altitude+42,ink+'49',1.7)
  }
  pts.push(1000,200)
  polygon(c,pts,ink+['35','52','82'][i])
 }
 for(let i=0;i<82;i++){
  const xx=r()*1000
  fir(c,xx,195,23+r()*44+Math.abs(500-xx)*.11,ink+'ab',r)
 }
 for(const dir of [-1,1]){
  c.save();if(dir<0){c.translate(1000,0);c.scale(-1,1)}
  for(let i=0;i<12;i++)fir(c,i*13,209,(194-i*8)*(.7+r()*.3),ink,r)
  c.restore()
 }
 for(let i=0;i<5;i++){
  const xx=584+i*22,yy=39+r()*25
  line(c,xx-7,yy-4,xx,yy,ink,2);line(c,xx,yy,xx+8,yy-6,ink,2)
 }
 c.fillStyle=ink;c.fillRect(0,188,1000,12)
 c.restore()
}

export function margins(c,q,w){
 for(const dir of [-1,1]){
  c.save()
  if(dir<0){c.translate(w,0);c.scale(-1,1)}
  c.beginPath();c.rect(66,110,170,551);c.clip()
  const r=random(dir*12)
  for(let i=0;i<2;i++){
   const points=[65,659,65,155+i*104]
   for(let x=67;x<217;x+=5){
    const y=199+i*100+(x-67)*1.2+Math.sin(x/9)*9+r()*17
    points.push(x,y)
    if(i===0)line(c,x,y,x-19,y+46,q.ink+'4f',2)
   }
   points.push(217,659)
   polygon(c,points,q.ink+'26')
  }
  for(let i=0;i<30;i++)fir(c,69+r()*145,660,125+r()*235,q.ink+'55',r)
  for(let i=0;i<7;i++)fir(c,88+i*17,661,405-i*45-r()*82,q.ink,r)
  c.restore()
 }
}
