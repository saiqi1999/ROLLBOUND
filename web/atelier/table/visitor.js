import {add,dot,mul,rad,mix,ease} from './plan.js?visitor'
import {rgb} from './light.js?visitor'

const up=[0,1,0],forward=[0,0,1],right=[1,0,0],tau=2*Math.PI
const lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
const cross=([x,y,z],[i,j,k])=>[y*k-z*j,z*i-x*k,x*j-y*i]
const unit=v=>mul(v,1/(Math.hypot(...v)||1))
const toward=(a,b)=>unit(add(b,a,-1))
const black=[.008,.006,.014]

// Three half-edge parallelograms exactly cover a triangle. This uses the
// table's existing panel primitive and participates in both depth passes.
function tailor(m,cam,p){
 const robe=rgb(p.robe),gold=rgb(p.trim),gem=rgb(p.gem)
 const torch=rgb(p.flame),sky=rgb(p.key)
 const key=unit([-.78,.33,.38]),back=unit([.7,.48,-.56])
 function triangle(a,b,c,cloth=robe,mat=8){
  const v=[a,b,c],u=add(b,a,-1),w=add(c,a,-1)
  let n=unit(cross(u,w))
  const eye=toward(a,cam.eye)
  if(dot(n,eye)<0)n=mul(n,-1)
  let tint=cloth
  if(mat===8&&cloth!==black){
   const lit=.45+.74*Math.max(0,dot(n,key))
   const rim=(.8*Math.max(0,dot(n,back))**3+.14*(1-Math.abs(dot(eye,n)))**3)*p.edgeLight
   const warm=Math.max(0,-n[0]*.62-n[1]*.3+n[2]*.08)*Math.min(1,p.fire)*.081
   tint=cloth.map((k,i)=>k*lit+(sky[i]*rim+torch[i]*warm)*Math.min(1,k*7))
  }
  for(let i=0;i<3;i++){
   const a=v[i],x=add(v[(i+1)%3],a,-1),y=add(v[(i+2)%3],a,-1)
   m.panel(add(add(a,x,.25),y,.25),.5,.5,[x,y,n],tint,mat)
  }
 }
 function band(a,b,cloth=robe,mat=8){
  for(let i=0;i<a.length;i++){
   const j=(i+1)%a.length
   triangle(a[i],b[i],a[j],cloth,mat)
   triangle(b[i],b[j],a[j],cloth,mat)
  }
 }
 function cord(a,b,r,color=gold,mat=2){
  const axis=toward(a,b),v=unit(cross(axis,Math.abs(axis[1])<.94?up:right))
  m.box(lerp(a,b,.5),r,Math.hypot(...add(b,a,-1))+r*.25,r,[v,axis,cross(v,axis)],color,mat)
 }
 function hem(ring,r,color=gold,mat=2){
  ring.forEach((a,i)=>cord(a,ring[(i+1)%ring.length],r,color,mat))
 }
 function tube(a,b,rows,color,mat=8,n=12){
  const z=toward(a,b),x=unit(cross(z,Math.abs(z[2])<.91?forward:up)),y=cross(z,x)
  let prev
  for(const [t,r,fold=0,shade=1] of rows){
   const center=lerp(a,b,t)
   const ring=Array.from({length:n},(_,i)=>{
    const angle=tau*i/n,s=r*(i%2?1:1-fold)
    return add(add(center,x,Math.cos(angle)*s),y,Math.sin(angle)*s)
   })
   if(prev)band(prev,ring,mul(color,shade),mat)
   prev=ring
  }
 }
 return {triangle,hem,band,tube,cord,gold,robe,gem}
}

export function pose(p,d){
 const {step,sit,t}=d,side=p.entrySide?1:-1
 const walk=ease(step),sitDown=ease(sit)
 const beat=step*p.steps*Math.PI
 const bob=Math.sin(beat)**2*p.bob
 const lean=Math.sin(sit*Math.PI)
 const shift=side*p.stride*(1-walk)+.095*Math.sin(beat)
 const sway=Math.sin(t*1.91)*p.breath
 const bounce=Math.sin((sit-.69)*Math.PI*3)*Math.sin(sit*Math.PI)*.095
 return {x:p.seat+shift,z:-p.tableD/2-p.distanceBack-3.45*(1-walk)+lean*.53,
  y:p.drop*(1-sitDown)+bob+sway-bounce,lean,beat,walk,sitDown,sway,
  tilt:rad*(p.nod+lean*14-4*ease((t-d.a.ready)/p.move)+sway*13)}
}

export function visitor({m,cam},p,d,rig){
 const {x,y,z,lean,beat,walk,sitDown,sway,tilt}=pose(p,d)
 const {triangle,hem,band,tube,cord,gold,robe,gem}=tailor(m,cam,p)
 const S=p.bodyScale,mid=[x,y,z]
 // The shoulders counter-swing and square up to the table before sitting.
 const yaw=(p.entrySide?-1:1)*.56*(1-walk)+.079*Math.sin(beat)*(1-sitDown)
 const poseAmount=rig?.start(p,d,mid,yaw,tilt)||0
 const sn=Math.sin(yaw),cs=Math.cos(yaw)
 const pt=(a,b,c)=>add(mid,[a*cs+c*sn,b,c*cs-a*sn+Math.max(0,b)*(.12*lean+.041)],S)
 const day=d.t
 const ink=mul(robe,.41),lining=mul(robe,1.7)
 const warmGold=mul(gold,.75)
 const background=pt(0,3.35,-1.48)
 m.glow(background,12*S,9*S,cam.basis,rgb(p.key),p.haze*.51)
 m.glow(pt(-1.65,2.3,-1.25),7*S,7*S,cam.basis,rgb(p.flame),p.haze*.31)
 // Existing candle shadow is softened at the far edge. An approaching
 // silhouette travels across the light before the hands reach the table.
 const shadow=ease(d.step*2.1)*(.92-.72*sitDown)*p.shadowPass
 const drift=.16*Math.sin(beat),castZ=-4.47+walk*1.83-.25*Math.cos(2*beat)-sitDown*1.74
 const plane=p.thick*.75+.044
 m.contact([x,plane,castZ-1.21],8.86*S,6.8,shadow)
 m.contact([x+drift,plane,castZ+.62],4*S,4.5,shadow*.79)
 for(const side of [-1,1]){
  const swing=Math.sin(beat)*side*(1-sitDown)
  const shoulder=pt(side*1.52,2.06,.17)
  const elbowEnd=[p.seat+side*p.spreadHands*.67,.52*S,-p.tableD/2+1.23]
  const elbow=lerp(pt(side*2.02,.27,.43+swing*.51),elbowEnd,ease((d.step-.51)/.49)*.63+.37*sitDown)
  const reach=ease((d.step-.49)/.51)*.35+.65*ease((d.sit-(side>0?.085:0))/.82)
  const wristTarget=[p.seat+side*p.spreadHands*.5,.24*S,-3.94-1.02*S-side*.06]
  const wrist=lerp(pt(side*1.89,-1.2,.42+swing*.9),wristTarget,reach)
  wrist[1]+=1.04*Math.sin(reach*Math.PI)
  const gesture=side===-1&&(p.gesture===1||p.gesture===2)?poseAmount:0
  const goal=p.gesture===1?pt(-.69,1.77,1.95):pt(-2.59,2.45,2.23)
  const aim=p.gesture===1?[.94,.27,.02]:[-.26,.95,.13]
  for(let j=0;j<3;j++){
   wrist[j]=mix(wrist[j],goal[j],gesture)
   elbow[j]=mix(elbow[j],pt(-2.37,.83,1.74)[j],gesture)
  }
  const distal=unit(lerp([-.23*side,-(1-reach),.21+.79*reach],aim,gesture))
  rig?.arm(side,shoulder,elbow,wrist,distal)
  if(rig?.external)continue
  const rows=[[0,.42*S],[.25,.64*S,.13],[.61,.59*S,.14],[.9,.65*S,.17],[1.08,.51*S,.11]]
  tube(shoulder,elbow,rows,robe,8,16)
  tube(elbow,wrist,[[-.13,.32*S],[.02,.63*S,.14],[.41,.52*S,.18],[.8,.45*S,.11],[1,.411*S,.08],[1.02,.25*S]],robe,8,16)
  for(const a of [.8,.94])tube(elbow,wrist,[[a,.452*S],[a+.023,.45*S]],warmGold,2)
  const shadowAt=[wrist[0],.022,wrist[2]+.12]
  m.contact(shadowAt,2.05*S,3.15*S,reach*.93*(1-Math.min(1,gesture)))
  // Fitted gloves with four independently bent fingers and an opposed thumb.
  const palm=add(wrist,distal,.34*S)
  const across=unit(cross(up,distal))
  const raised=unit(cross(distal,across))
  m.box(palm,.58*S,.288*S,.67*S,[across,raised,distal],mul(robe,1.46),8)
  for(let j=0;j<4;j++){
   const start=add(add(palm,across,(j-1.5)*.147*S),distal,.24*S)
   const joint=add(add(start,distal,(.27-Math.abs(j-1.5)*.036)*S),raised,-.052*S)
   const tip=add(add(joint,distal,(.25-.041*Math.abs(j-1.4))*S),raised,-.117*S)
   cord(start,joint,.132*S,lining,8)
   cord(joint,tip,.125*S,lining,8)
   if(j===1)cord(lerp(start,joint,.36),lerp(start,joint,.59),.148*S,gold,8)
  }
  const thumb=add(add(palm,across,-side*.39*S),distal,.15*S)
  cord(palm,thumb,.181*S,lining,0);cord(thumb,add(thumb,distal,.28*S),.155*S,lining,0)
 }
 // In the normal shop the entire upper body is past the top clip plane.
 // Keep the hands and moving shadow, skip rebuilding thousands of hidden folds.
 const above=add(cam.basis[2],cam.basis[1],cam.f)
 const edge=[x-Math.sign(above[0])*3*S,0,z+3.1*S]
 if(!rig?.external&&!d.watch&&!d.local&&above[2]<0&&above[1]>0&&dot(add(edge,cam.eye,-1),above)>0)return
 // Chair stays still while the visitor shifts weight into the seat.
 const chairZ=-p.tableD/2-p.distanceBack-.97*S
 for(const side of [-1,1]){
  const post=[p.seat+side*1.53*S,-1.9,chairZ]
  m.box(post,.22,4.5*S,.26,[right,up,forward],[.14,.066,.046],1)
  m.turn([post[0],.34*S,chairZ],[[.135,0],[.15,.11],[.07,.19],[.15,.34],[0,.56]],gold,2,8)
 }
 m.box([p.seat,-1.64,chairZ],3*S,3.78*S,.22,[right,up,forward],[.14,.06,.04],1)
 if(rig){
  rig.draw(m)
  if(!rig.external)m.glow(pt(0,2.13,1.47),.78,.78,cam.basis,gem,.17+.15*poseAmount)
  return
 }
 // A layered mantle. The centre front of each ring dips into a V.
 function cloak(width,height,depth,dip,fold=.11){
  return Array.from({length:32},(_,i)=>{
   const a=tau*i/32,f=Math.cos(a),r=1-fold*(i%2)
   return pt(Math.sin(a)*width*r,height-dip*Math.max(0,f)**5,depth*r*f+.16)
  })
 }
 let prev
 for(const [w,h,depth,v] of [[1.7,-3,1.03,.05],[1.49,-.18,.92,.2],[1.42,1.11,.88,.28],[1.9,2.21,.96,.66],[1.56,2.56,.82,.6],[.82,2.9,.6,.23]]){
  const ring=cloak(w,h,depth,v,.14)
  if(prev)band(prev,ring,robe)
  prev=ring
 }
 // Shoulder cape and rows of bias binding, in front of the sleeves.
 for(const [n,r] of [[0,1],[1,.865],[2,.735]]){
  const line=cloak(2.48*r,1.72+n*.34,1.24-n*.049,.75-n*.126,.058)
  band(line,cloak(2.1*r,2.42+n*.18,1.12,.47),mul(robe,.76+.14*n))
  band(cloak(2.1*r,2.42+n*.18,1.12,.47),cloak(.81,2.96,.74,.25),mul(robe,1.19))
  hem(line,n===1?.017*S:.032*S,n===1?lining:warmGold,8)
 }
 // Cowl: a sculpted shell, two turned lips and a recessed unlit opening.
 // The lower cut meets in a point over the clasp. There are no facial features.
 const head=(a,b,c)=>pt(a*p.hood,3.77+b*Math.cos(tilt)-c*Math.sin(tilt),.32+b*Math.sin(tilt)+c*Math.cos(tilt))
 function hood(w,h,f,peak,fold=0){
  return Array.from({length:32},(_,i)=>{
   const a=tau*i/32,c=Math.cos(a),u=Math.sin(a),r=1-(i%2)*fold
   return head(u*w*r*(1-.27*c),h*c+peak*Math.max(0,c)**15-.17*Math.max(0,-c)**6,
    f+.29*c-.09*Math.cos(a*2)-.05*(i%2))
  })
 }
 const rings=[[.01,.01,-1.06,.06],[.86,1.03,-.78,.29],[1.07,1.34,-.25,.36,.041],
  [1.185,1.37,.43,.39,.064],[1.05,1.28,.96,.32,.024],[.918,1.145,1.1,.29],
  [.849,1.097,1.088,.27],[.788,1.02,.974,.22],[.68,.9,.65,.16]]
 const rim=rings.map(r=>hood(...r))
 for(let i=1;i<rim.length;i++)band(rim[i-1],rim[i],[ink,robe,lining,robe,lining,robe,warmGold,ink,black][i],i===6?2:8)
 hem(rim[5],.035*S,warmGold,8)
 hem(rim[7],.018*S,mul(gold,.66),8)
 for(let i=0;i<32;i++){
  const a=rim[8][i],b=rim[8][(i+1)%32]
  triangle(a,b,head(0,0,.31),black)
  if(i%2===0)cord(rim[4][i],lerp(rim[4][i],rim[5][i],.36),.036*S,gold,8)
 }
 // Two fine chains and the nested diamond clasp.
 for(const side of [-1,1])for(const rail of [0,1]){
  let last
  for(let i=0;i<=12;i++){
   const u=i/12
   const q=pt(side*(.09+1.45*u),1.79+.49*u-.33*Math.sin(Math.PI*u)-rail*.14,1.448-.43*u*u)
   if(last)cord(last,q,S*(i%2?.028:.048),warmGold,8)
   last=q
  }
 }
 const jewel=pt(0,1.77,1.535)
 for(const [r,h,color,mat] of [[.39,0,warmGold,8],[.303,.065,ink,8],[.197,.112,gem,8]]){
  const ring=[up,right,mul(up,-1),mul(right,-1)].map(u=>add(add(jewel,forward,S*h),u,r*S*(u[0]?.82:1)))
  for(let i=0;i<4;i++)triangle(ring[i],ring[(i+1)%4],add(jewel,forward,(h+.155)*S),mul(color,[1.25,.72,.59,1][i]),mat)
 }
 m.glow(add(jewel,forward,.29*S),.85*S,.97*S,cam.basis,gem,.28+.13*Math.sin(day*2))
}
