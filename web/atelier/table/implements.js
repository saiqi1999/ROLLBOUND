import {add,axes,clamp,ease,mix,mul,rad} from './plan.js'
import {flat,spin,tilt,Y} from './geometry.js'
import {tile} from './surfaces.js'
import {rgb} from './light.js'

export const styles={
 roll:['方印','六角骰印','骨骰','双骰'],
 deck:['方印','六角牌印','古董牌堆','错叠牌堆'],
 ice:['方印','六角冰印','黄铜喷枪','寒晶法杖'],
 fight:['方印','六角剑印','开战铜铃','双剑底座']
}
const keys=Object.keys(styles),tau=2*Math.PI
const ink=[.076,.045,.045],brass=[.84,.51,.19],ivory=[.91,.81,.56],wax=[.39,.047,.038],blue=[.36,.87,1]
const lerp=(a,b,f)=>a.map((x,i)=>mix(x,b[i],f))
const unit=v=>mul(v,1/(Math.hypot(...v)||1))
function at(p,i){return [p.buttonX+p['markX'+i],0,p['markZ'+i]]}
function scale(p,i){return p.buttons*p['markSize'+i]}
function atlasIcons(atlas){
 // The live game has a dedicated atlas. The standalone preview can still
 // pack these four transparent inlays into one unused page of its own.
 const sheet=atlas.props||atlas,c=sheet.getContext('2d')
 const paths=[
  'M5 4H19V19H5ZM8 7H10V9H8ZM14 7H16V9H14ZM11 10H13V13H11ZM8 14H10V16H8ZM14 14H16V16H14Z',
  'M3 6H5V20H15V22H3ZM6 4H8V17H18V19H6ZM9 2H21V16H9ZM11 4V14H19V4ZM15 5L18 9L15 13L12 9Z',
  'M11 1H13V5L16 2L17 4L13 8V11H16L20 7L22 9L19 11H23V13H19L22 15L20 17L16 13H13V16L17 20L15 22L13 19V23H11V19L9 22L7 20L11 16V13H8L4 17L2 15L5 13H1V11H5L2 9L4 7L8 11H11V8L7 4L9 2L11 5Z',
  'M2 2L7 3L18 15L20 13L22 15L19 18L22 21L20 23L17 20L14 23L12 21L15 18L3 7ZM22 2L21 7L15 13L12 10L17 3ZM3 14L5 16L9 12L12 15L8 19L10 21L8 23L5 20L3 23L1 21Z']
 return paths.map((path,i)=>{
  const x=atlas.props?518+i*126:1800+(i%2)*120,y=atlas.props?6:1016+(i>>1)*154
  c.save();c.translate(x,y);c.scale(4.8,4.8)
  c.fillStyle=i===2?'#c6ffff':'#ffe39b';c.fill(new Path2D(path),'evenodd');c.restore()
  return [x/sheet.width,y/sheet.height,(x+115)/sheet.width,(y+115)/sheet.height]
 })
}
function die(m,center,r,rotation,color){
 // A die is a chamfered solid with contrasting recessed pips.
 const width=.85*r
 m.box(center,width,width,width,rotation,color,14)
 for(let k=0;k<3;k++)for(const side of [-1,1]){
  const x=rotation[k],y=rotation[(k+1)%3],z=mul(rotation[(k+2)%3],side)
  const pos=add(center,z,r*.5),n=side>0?[5,4,2][k]:[2,3,5][k]
  m.panel(pos,width,width,[x,y,z],color,14)
  for(const sign of [-1,1]){
   const tangent=unit(add(y,z,-sign)),normal=unit(add(z,y,sign))
   const edge=add(add(center,z,r*.4625),y,r*.4625*sign)
   m.panel(edge,width,.107*r,[x,tangent,normal],color,13)
   m.box(add(edge,x,sign*r*.42),.086*r,.109*r,.072*r,[x,tangent,normal],brass,13)
  }
  const dots=n===2?[-4,4]:n===3?[-4,0,4]:n===4?[-4,-2,2,4]:[-4,-2,2,4,0]
  for(const j of dots){
   const v=Math.round(j/3),u=j-v*3
   const at=add(add(pos,x,r*u*.251),y,r*v*.251)
   m.panel(add(at,z,.002*r),.144*r,.144*r,[x,y,z],brass,13)
   m.panel(add(at,z,.004*r),.113*r,.113*r,[x,y,z],ink,8)
   m.panel(add(at,z,.006*r),.113*r,.113*r,spin([x,y,z],Math.PI/4),ink,8)
  }
 }
}
export const toolDuration=(k,type)=>({refresh:k.drawTime,ice:k.sprayTime,fight:k.ringTime})[type]
// Keep the real roll price, cancellation and skip states legible on physical
// controls. Four label tiles occupy the lower right of the prop texture.
function livePlaques(sheet){
 const cache=[]
 return (m,live,i,spot,fade)=>{
  const label=live.labels[i],cost=label.match(/\d+$/)?.[0]
  const special=['跳过','重开','取消','匹配中','解冻'].includes(label)
  if(!special&&!cost)return
  const x=516+i%2*254,y=136+(i>>1)*176,w=246,h=160
  if(cache[i]!==label){
   const c=sheet.getContext('2d')
   c.clearRect(x,y,w,h);c.save();c.translate(x+w/2,y+h/2)
   c.fillStyle='#291719';c.strokeStyle='#ffc77a';c.lineWidth=8
   c.beginPath()
   if(cost)c.arc(0,0,73,0,tau)
   else c.roundRect(-119,-61,238,122,17)
   c.fill();c.stroke()
   c.fillStyle='#ffe19b';c.textAlign='center';c.textBaseline='middle'
   c.font='900 '+(cost?114:79)+'px sans-serif'
   c.fillText(cost||label,0,4,cost?124:221)
   c.restore();sheet.dirty=true;cache[i]=label
  }
  const uv=[x/sheet.width,y/sheet.height,(x+w)/sheet.width,(y+h)/sheet.height]
  const pos=cost?spot(.34,.36,.36):spot(0,i===0?.43:.37,.39)
  const size=(cost?.46:.58)*fade
  m.panel(pos,size*w/h,size,flat,[2,2,2],15,uv)
 }
}
export function studioTools(atlas){
 const uv=atlasIcons(atlas),plaque=atlas.props&&livePlaques(atlas.props)
 let nozzle
 function camera(cam,p,state){
  if(!state.closeUp||state.t)return
  const pet=state.closeUp==='pet'
  const focus=pet?[p.petX,.87*p.petScale,p.petZ]:[p.buttonX,.35,0]
  cam.d=(pet?6.15:10.2)*state.orbit[2]
  cam.basis=axes((pet?p.petTurn:0)+state.orbit[0],Math.min(88,Math.max(7,(pet?24:54)+state.orbit[1])))
  cam.eye=add(focus,cam.basis[2],cam.d)
 }
 function tool(m,p,s,t,i,fade){
  const k=s.kit,style=k[keys[i]],id='b'+i
  const disabled=s.live?.disabled[i],hot=!disabled&&(s.hover===id||s.pressed===id)
  const fx=s.fx??s.live?.motion,elapsed=fx?.elapsed??0
  const active=fx?.type===['roll','refresh','ice','fight'][i]
  const u=active?clamp(elapsed/(toolDuration(k,fx.type)??.58)):0
  const pulse=Math.sin(Math.PI*u),r=scale(p,i)*fade
  const base=at(p,i),h=(p.buttonY*(hot?1.27:1)+.065)*fade
  const spot=(x,y,z)=>add(base,[x,y,z],r)
  const metal=rgb(k.trim),shine=mul(metal,disabled?.42:hot?1.65:1)
  const disk=(profile,col,mat=2,n=24,center=base)=>m.turn(center,profile.map(([w,y])=>[w*r,y*r]),col,mat===2?13:mat,n)
  const crest=(pos,size,axis=flat)=>m.panel(pos,r*size,r*size,axis,mul([1,1,1],disabled?.52:hot?1.48:1.06),atlas.props?15:10,uv[i])
  const top=add(base,Y,h)
  if(i===2)nozzle=top
  if(!style)return false
  const hue=i===2?(s.locked?blue:[.1,.26,.36]):i===3?wax:i===1?[.13,.27,.21]:[.36,.19,.085]
  const reach=i===1&&style>1?1.37:1.15
  if(s.live?.labels&&plaque)plaque(m,s.live,i,spot,fade)
  if(s.live?.cue&&i===3){
   const light=s.live.countdown?[1,.76,.17]:[.39,1,.61]
   disk([[.55,.04],[.61,.075],[.58,.111],[.53,.113]],light,8,24)
   m.glow(spot(0,.14,0),r*2.4,r*2.4,flat,light,.8)
  }
  m.contact(add(base,Y,.021),r*1.87,r*1.69,.93)
  if(!t)m.targets.push([id,add(top,Y,r*(style===1?.02:.24)),r*1.19,r*reach,flat])
  if(hot||pulse)m.glow(spot(0,.075,0),r*2.35,r*2.35,flat,i===2?blue:metal,.42+.61*pulse)
  if(style===1){
   const y=h/r*(s.pressed===id?.48:1-.51*pulse)
   disk([[.61,0],[.65,.054],[.61,.085],[.48,.09],[0,.09]],shine,2,6)
   disk([[.57,.078],[.57,y+.026],[.53,y+.062],[0,y+.062]],ink,0,6)
   disk([[.55,y+.027],[.54,y+.066],[.45,y+.087],[0,y+.087]],shine,2,6)
   disk([[.45,y+.088],[0,y+.088]],hue,s.locked&&i===2?8:0,6)
   crest(spot(0,y+.096,0),.59,spin(flat,i===0?tau*ease(u):.11*Math.sin(u*tau)))
   return true
  }
  if(i===1){
   const n=k.stack
   for(let j=0;j<n;j++){
    const rot=.09+(style===3?.29:.038)*Math.sin(j*28.51)+.17*pulse*j/n
    const center=spot(.017*Math.cos(j*4),.043+j*.034,0),axis=spin(flat,rot)
    m.box(center,.925*r,1.25*r,.035*r,axis,j%3===0?[.55,.33,.17]:ivory,14)
    if(j===n-1||style===3){
     m.panel(add(center,Y,.019*r),.935*r,1.265*r,axis,mul([1,1,1],hot?2.1:1.55),10,tile(17))
    }
   }
   return true
  }
  disk([[.47,0],[.57,.04],[.54,.098],[.48,.12],[0,.12]],shine,2,12)
  disk([[.47,.12],[.43,.151],[0,.151]],ink,0,12)
  disk([[.415,.149],[.402,.166],[0,.166]],hue,0,12)
  if(i===0){
   const roll=tau*ease(u)
   if(style===2)die(m,spot(0,.488+.54*pulse,0),.61*r,spin(tilt(flat,roll),.22+roll),ivory)
   else for(const sign of [-1,1])
    die(m,spot(sign*.216,.38+(.44+.17*sign)*pulse,sign*.114),.387*r,spin(tilt(flat,roll*sign),sign*.23+roll),sign===1?ivory:brass)
  }else if(i===2){
   const axis=spin(flat,.44-.41*pulse),[x,y,z]=axis
   const root=spot(.08*pulse,.34+.35*pulse,.03)
   function piece(a,b,c,w,l,d,col,mat=2){
    m.box(add(add(add(root,x,a*r),y,b*r),z,c*r),w*r,l*r,d*r,axis,col,mat===2?13:mat)
   }
   if(style===2){
    piece(.28,-.2,0,.19,.43,.16,[.34,.18,.085],14)
    for(let j=0;j<4;j++)piece(.28,-.195-j*.055,.087,.16,.022,.025,metal)
    piece(.28,-.412,0,.2,.05,.175,metal)
    piece(.1,-.172,0,.052,.135,.068,metal)
    piece(.093,.05,0,.75,.224,.246,shine)
    piece(.405,.05,.01,.104,.26,.256,ink,0)
    piece(.068,.106,.145,.368,.14,.108,s.locked?blue:[.13,.65,.93],8)
    piece(.06,.141,.205,.292,.032,.013,[.78,1,1],8)
    for(const [radius,height] of [[.137,.13],[.112,.18],[.094,.22],[.081,.255],[.059,.275]])
     m.turn(add(add(root,x,.28*r),z,height*r),[[radius*r,0],[radius*r,.046*r],[0,.051*r]],height<.16?shine:blue,height<.16?13:8,10)
    piece(-.007,.248,0,.184,.046,.071,metal)
    for(const b of [-.14,.27])piece(b,.079,.14,.047,.238,.145,shine)
    for(const [x,w,b] of [[-.31,.19,.124],[-.43,.083,.196],[-.503,.09,.253]])piece(x,.05,0,w,b,b,brass)
    piece(-.55,.05,0,.025,.19,.17,blue,8)
   }else{
    piece(.15,0,0,.83,.1,.11,brass)
    for(let j=0;j<3;j++)piece(.47-j*.09,0,0,.036,.155,.15,shine)
    m.box(add(root,x,-.32*r),.317*r,.317*r,.281*r,spin(axis,Math.PI/4),blue,8)
    crest(add(add(root,x,-.32*r),z,.146*r),.34,axis)
   }
   nozzle=add(add(root,x,-.54*r),y,.046*r)
   m.glow(nozzle,r*.67,r*.67,flat,blue,s.locked?.86:.38)
  }else if(style===2){
   // Stepped turned brass shoulder, inset collar and spring-loaded striker.
   const y=-.092*Math.sin(u*4*Math.PI)*pulse
   const cap=spot(0,y,0)
   disk([[.415,.161],[.459,.224],[.4,.27],[.334,.29],[.326,.46],[.297,.56],[.26,.618],[.181,.67],[.089,.69],[0,.69]],shine,2,32,cap)
   disk([[.339,.338],[.337,.375],[.326,.389]],ink,0,32,cap)
   disk([[.119,.681],[.123,.713],[.055,.737],[.055,.831],[.154,.842],[.171,.9],[.121,.938],[0,.94]],brass,2,16,cap)
   if(pulse)m.glow(spot(0,.33,0),3*r,3*r,flat,brass,pulse)
  }else{
   for(const sign of [-1,1]){
    const axis=spin(flat,sign*(.685-.44*pulse)),center=spot(0,.29+sign*.056+.33*pulse,0)
    const rod=(v,w,l,col)=>m.box(add(center,axis[1],v*r),w*r,l*r,.084*r,axis,col,13)
    rod(.124,.127,.727,ivory);rod(.489,.071,.098,ivory);rod(-.29,.38,.07,shine)
    rod(-.413,.069,.181,[.29,.12,.081]);rod(-.536,.126,.095,shine)
   }
  }
  return true
 }
 function hand({m,cam},p,s,pose,i){
  const f=s.fx??s.live?.motion,k=s.kit
  if(!f)return
  // The live shop already resolved refresh and owns the outgoing cards.
  // Never freeze owned tags, reposition a dragged card, or delay a purchase.
  if(s.live&&(f.type!=='ice'||s.chosen>=0||s.handCards[i]?.price==null))return
  if(f.type==='refresh'&&k.deck>=2){
   const u=f.elapsed/k.drawTime
   if(u<.32)return ease(u/.32)
   const q=clamp((u-.32-.1*i)/.38),v=ease(q)
   if(!q)return 1
   const r=scale(p,1),a=add(at(p,1),Y,(.12+k.stack*.034)*r)
   pose.center=add(lerp(a,pose.center,v),Y,Math.sin(Math.PI*q)*.8)
   pose.size=mix(.58*r,pose.size,v)
   const dest=pose.axis,unfold=tilt(spin(flat,.09),Math.PI*(1-v))
   const rot=tilt(dest,Math.PI*(1-v))
   pose.axis=unfold.map((x,j)=>unit(lerp(x,rot[j],v)))
   if(q<.49){
    const back=[pose.axis[0],mul(pose.axis[1],-1),mul(pose.axis[2],-1)]
    m.panel(add(pose.center,back[2],p.thick*pose.size*.52),p.width*pose.size,p.length*pose.size,back,ivory,10,tile(17))
   }
   return 0
  }
  if(f.type!=='ice'||!nozzle)return
  const u=clamp(f.elapsed/k.sprayTime),target=(s.handCards.length-i-1)*.13
  const time=(u-target)/.58
  if(time<=0||time>=1)return
  const ice=f.locked?[1,.69,.27]:blue
  const front=add(pose.center,pose.axis[2],.126)
  for(let j=0;j<k.mist;j++){
   const progress=(time*1.45-j/k.mist*.47)
   if(progress<0||progress>1)continue
   const angle=j*2.4+u*.79,spread=progress*(.09+j%12*.076)
   const point=add(add(lerp(nozzle,front,progress),cam.basis[0],spread*Math.cos(angle)),cam.basis[1],spread*Math.sin(angle))
   const strength=(1-.62*progress)*Math.sin(time*Math.PI)
   m.glow(point,.21+progress*.24,.21,cam.basis,ice,strength*.63)
   if(j%6===0){
    const a=spin(cam.basis,angle)
    m.panel(point,.118,.026,a,ice,8)
    m.panel(point,.026,.118,a,ice,8)
   }
   if(j%4===0)m.panel(point,.069,.043,spin(cam.basis,angle),ice,8)
  }
  const arrival=ease((time-.48)*3.5)*(1-ease((time-.84)/.16))
  if(arrival){
   m.glow(front,2.2,2.76,pose.axis,ice,arrival*.38)
   const [x,y]=pose.axis,w=p.width*pose.size,h=p.length*pose.size
   for(const sign of [-1,1]){
    m.panel(add(front,x,sign*w*.496),.046*arrival,h,pose.axis,ice,8)
    m.panel(add(front,y,sign*h*.496),w,.046*arrival,pose.axis,ice,8)
   }
  }
 }
 return {hand,camera,tool}
}
