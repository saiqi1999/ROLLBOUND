import {add,ease} from '../table/plan.js'
import {random} from '../table/surfaces.js'
import {workshopPass} from './overhead.js'

// Camera-facing plaques use the table's actual sun, fill, torch positions and
// shadow map. A distinct coverage value keeps small type out of depth blur.
export const shopPass={
 ...workshopPass,
 uniforms:workshopPass.uniforms+`
 uniform sampler2D panelSheet;
 uniform vec4 uiLight;
 uniform vec2 uiReflect;`,
 sample:`if(id==16){if(casting)discard;texel=texture(panelSheet,tex);}`,
 surface:`
 if(id==16||id==12||id==10||id==3){
  float weight=id==16?uiLight.x:(id==12?uiLight.y:uiLight.z);
  if(id==16)rgb=albedo;
  if(weight>0.){
   vec3 warmth=torch(candle-P,n,v,.1)+torch(vec3(5.,2.,-4.6)-P,n,v,.1)*.78;
   vec3 lit=lights+warmth*(uiReflect.x-1.);
   float floorLight=uiLight.w;
   if(id==16){
    // Use the bevel's printed highlights for a narrow brushed-metal response.
    float gold=smoothstep(.08,.42,albedo.r-albedo.b)*smoothstep(.38,.82,albedo.r);
    vec3 h=normalize(l+v);
    float strip=pow(max(0.,1.-abs(h.x+.08*h.z)),9.);
    vec3 glint=gold*uiReflect.y*(strip*key*vis+warmth*uiReflect.x);
    vec3 face=albedo*(vec3(floorLight)+.96*lit)+glint;
    // Preserve engraved lettering even when the plaque falls into shadow.
    float ink=smoothstep(.53,.87,dot(albedo,vec3(.3,.6,.1)));
    face=max(face,albedo*(.35+.68*ink));
    rgb=mix(albedo,face,weight);
   }else{
    vec3 face=albedo*(vec3(floorLight)+lit)*fill+spec*.34;
    rgb=mix(rgb,face,weight);
   }
  }
 }`,
 coverage:'id==16?.76:'+workshopPass.coverage,
 classify:`if(abs(sampleColor.a-.76)<.01){color=vec4(min(sampleColor.rgb*1.12,vec3(1.)),1.);return;}`+workshopPass.classify,
 setup(gl,tex,depth,attach){
  const base=workshopPass.setup(gl,tex,depth,attach)
  tex(10,true)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
  let revision
  return {...base,world(u,p,mesh){
   gl.uniform1i(u.panelSheet,10)
   const cfg=p.uiPrint?.config
   if(cfg){
    const {canvas,key}=p.uiPrint
    if(key!==revision){
     gl.activeTexture(gl.TEXTURE10)
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,canvas)
     revision=key
    }
    gl.uniform4f(u.uiLight,cfg.light,cfg.paper,cfg.props,cfg.fill)
    gl.uniform2f(u.uiReflect,cfg.candle,cfg.relief)
   }else gl.uniform4f(u.uiLight,0,0,0,0)
   base.world(u,p,mesh)
  }}
 }
}

// Each strip has the same native height, so all lettering shares a pixel size.
const plates=[[0,0,438],[448,0,550],[0,112,472]]
const height=96
function engrave(canvas,q,count,battle){
 const c=canvas.getContext('2d'),rand=random(99)
 c.clearRect(0,0,canvas.width,canvas.height)
 const flat=q.mode===0,leather=q.mode===2
 function box(x,y,w,h,ink){c.fillStyle=ink;c.fillRect(x,y,w,h)}
 function edge(w,i,tone){
  const a=height-i,b=w-i,d=12
  c.beginPath()
  c.moveTo(i+d,i);c.lineTo(b-d,i);c.lineTo(b,i+d);c.lineTo(b,a-d)
  c.lineTo(b-d,a);c.lineTo(i+d,a);c.lineTo(i,a-d);c.lineTo(i,i+d)
  c.closePath();c.fillStyle=tone;c.fill()
 }
 function glyph(pattern,x,y,color){
  const r=5
  for(const [row,line] of pattern.entries())for(const [col,bit] of [...line].entries()){
   if(bit==='0')continue
   box(x+col*r,y+row*r,r,r,bit==='1'?color:'#fff1bb')
  }
 }
 for(const [i,[x,y,w]] of plates.entries()){
  c.save();c.translate(x,y)
  if(flat){box(0,0,w,height,'#262329');box(0,92,w,3,'#77644b')}
  else{
   edge(w,0,'#140e10');edge(w,4,q.trim);edge(w,8,'#311718');edge(w,11,q.base)
   for(let j=0;j<280;j++){
    c.globalAlpha=.025+rand()*.095
    box(14+rand()*(w-70),13+rand()*68,leather?rand()*5:rand()*44,1+rand()*3,rand()>.5?'#ffce82':'black')
   }
   c.globalAlpha=1
   box(18,4,w-36,2,'#fff1b5')
   for(const k of [20,w-29]){
    box(k,44,10,10,'#1a110f');box(k,41,10,10,q.trim);box(k,41,6,4,'#ffedb0')
   }
   if(leather)for(let t=28;t<w-30;t+=15)for(const v of [15,79])box(t,v,8,2,q.trim)
  }
  const text=(s,u,size=38,color=flat?'#f4ddae':q.ink)=>{
   c.font='bold '+size+'px "Noto Sans CJK SC",sans-serif'
   c.textAlign='center';c.textBaseline='middle'
   c.fillStyle='#10090b';c.fillText(s,u+2,51)
   c.fillStyle=color;c.fillText(s,u,48)
  }
  if(i===0){
   text('阵容 '+count,107);text(battle?'交战中':'下战对手',303)
   box(185,29,3,38,q.trim)
  }else if(i===1){
   glyph(['001111100','112222211','101111101','111111111','001111100','000111000','000010000','001111100'],39,28,'#f4af38')
   text('2/7',129,41)
   text('第 4 轮',275,41)
   glyph(['011101110','121111111','111111111','111111111','011111110','001111100','000111000','000010000'],385,28,'#fc6355')
   text('2/3',473,41)
   for(const k of [186,362])box(k,32,3,32,q.trim)
  }else{
   text('音效',100);text('全屏',236);text(battle?'暂停':'教学',372)
   for(const k of [168,304])box(k,32,3,32,q.trim)
  }
  c.restore()
 }
}
export function interfaceStudy(){
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=224
 let key
 return {
  prepare(p,config,count,battle){
   const id=[config.mode,config.base,config.trim,config.ink,count,battle].join('/')
   if(id!==key){engrave(canvas,config,count,battle);key=id}
   p.uiPrint={key,canvas,config}
  },
  place({m,cam,t},p,aspect){
   const {config}=p.uiPrint
   if(config.mode===3)return
   const [right,up,back]=cam.basis,d=cam.d*.56,half=d/cam.f
   const h=Math.min(half*.16,half*aspect*.115)*config.size
   const center=add(add(cam.eye,back,-d),up,half*(.964-2*p.bars/100*ease(t/p.curtain))-h*.5)
   for(const [i,[x,y,width]] of plates.entries()){
    const w=h*width/height
    const pos=add(center,right,(i-1)*(aspect*half*.97-w*.5))
    m.panel(pos,w,h,cam.basis,[1,1,1],16,[x/canvas.width,y/canvas.height,(x+width)/canvas.width,(y+height)/canvas.height])
   }
  }
 }
}
