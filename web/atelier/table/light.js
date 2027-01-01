// World space geometry, a directional shadow pass, then depth-aware lens effects.
// Packed into one stream so each pass only needs one draw call for solid objects.
const vertex=fx=>`#version 300 es
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 uv;
layout(location=3) in vec3 vertexTint;
layout(location=4) in vec2 mat;
uniform mat3 basis,sun;
${fx?.vertexUniforms??''}
uniform vec3 eye;
uniform vec2 proj;
uniform bool casting;
out vec3 P,N,C,L;
out vec2 tex;
flat out vec2 type;
void main(){
 P=pos;N=normal;C=vertexTint;tex=uv;type=mat;
 L=(pos*sun)/vec3(11.,11.,-22.);
 vec3 q=(pos-eye)*basis;
 gl_Position=casting?vec4(L,1.):vec4(q.xy*proj,-q.z*1.004008-.240481,-q.z);
 ${fx?.project??''}
}`
const fragment=(grade,pass,fx)=>`#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 P,N,C,L;
in vec2 tex;
flat in vec2 type;
out vec4 outColor;
uniform sampler2D paper,grain,sprites,props;
uniform sampler2DShadow shade;
uniform bool casting;
uniform vec3 eye,source,key,ambient,candle,flame,burnColor;
uniform vec4 burn;
uniform vec4 figure;
${pass?.uniforms??''}
${fx?.uniforms??''}
uniform vec3 allyInk,enemyInk;
uniform float fill,battle,metal,rough,frequency,relief,contrast,shadow,rim,chroma;
// Smooth value noise in card space. The same advancing front clips
// both the visible pass and the shadow, even while the camera moves.
float coal(vec2 p){
 vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
float smoke(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(coal(i),coal(i+vec2(1.,0.)),f.x),
  mix(coal(i+vec2(0.,1.)),coal(i+1.),f.x),f.y);
}
vec3 torch(vec3 D,vec3 n,vec3 v,float gloss){
 vec3 l=normalize(D);
 float s=pow(max(dot(n,normalize(v+l)),0.),24.);
 return flame*(.1+max(dot(n,l),0.)+s*gloss*2.)/(.72+dot(D,D)*.42);
}
void main(){
 ${pass?.derivatives??''}
 int id=int(type.x+.5);
 vec4 texel=vec4(1.);
 if(id==3||id==5||id==10||id==11||id==12)texel=texture(paper,tex,-.91);
 if(id==15){texel=texture(props,tex,-.91);id=10;}
 ${fx?.sample??''}
 if(id==11){
  vec2 uv=(mod(tex*2048.,vec2(256.,336.))-4.)/vec2(240.,320.);
  vec2 grid=vec2(burn.x,burn.x*1.333)*4.;
  uv=(floor(uv*grid)+.5)/grid;
  float t=type.y;
  vec2 seed=floor(tex*2048./vec2(256.,336.))*18.7;
  vec2 q=uv*vec2(.26,.21)*burn.x+seed;
  float wind=smoke(q*1.37+vec2(0.,3.*t))-.5;
  q+=vec2(.67*wind,t*1.48);
  float noise=.56*smoke(q)+.29*smoke(q*2.13)+.15*smoke(q*4.37);
  vec2 edge=min(uv,1.-uv);
  float border=min(edge.x,edge.y)*2.;
  float flow=burn.w<.5?uv.y:burn.w<1.5?1.-uv.y:burn.w<2.5?length(uv-.5)*1.414:border;
  float field=flow+(noise-.5)*burn.y*(.37+1.2*sqrt(t*(1.-t)));
  float width=burn.z*(.75+.68*noise);
  float k=field-mix(-.24,1.25,t);
  if(k<0.)discard;
  if(k<width*1.68&&!casting){
   float a=k/width;
   vec3 charred=texel.rgb*vec3(.17,.068,.028);
   vec3 ember=mix(burnColor*1.65,vec3(1.,.18,.016),smoothstep(.0,.53,a));
   vec3 flameEdge=mix(ember,charred,smoothstep(.32,1.04,a));
   vec3 paperEdge=mix(flameEdge,texel.rgb*fill,smoothstep(.98,1.68,a));
   outColor=vec4(paperEdge,1.);return;
  }
  id=12;
 }
 if(id==4||id==9)texel=texture(sprites,tex);
 if(texel.a<.45)discard;
 if(casting){if(id==5||id==7)discard;outColor=vec4(1.);return;}
 if(id==6||id==7){
   float r=length(tex*2.-1.);
   float a=id==7?max(0.,1.-r*r):max(0.,1.-r);
   outColor=vec4(C,type.y*a*a);return;
 }
 if(id==8){outColor=vec4(C,1.);return;}
 vec3 n=normalize(N),v=normalize(eye-P),albedo=texel.rgb*C;
 float gloss=id==2?.2+metal*1.5:.065;
 float exponent=32.;
 if(id==1){
  vec2 coord=(P.xz+vec2(P.y*.08,P.y*.44))*vec2(.093,.295)*frequency;
  vec3 w=texture(grain,coord).rgb;
  albedo*=clamp(.72+(w.r-.5)*contrast*1.65,.16,1.26);
  n=normalize(n+vec3(w.g-.5,0.,w.b-.5)*relief);
  gloss=.058+.33*(1.-rough);
  exponent=8.+pow(1.-rough,2.)*156.;
 }
 vec3 l=normalize(source);
 vec3 uv=L*.5+.5;
 uv.z-=.00068+.0014*(1.-abs(dot(n,l)));
 float vis=1.;
 if(max(abs(L.x),abs(L.y))<.995){
   vec2 s=vec2(.00063,.00063);
   vis=.25*(texture(shade,uv+vec3(s,0))+texture(shade,uv+vec3(-s,0))
    +texture(shade,uv+vec3(s.x,-s.y,0))+texture(shade,uv+vec3(-s.x,s.y,0)));
 }
 float d=length(P.xz-source.xz*.15);
 float att=(1.-shadow*(1.-vis))/(1.+d*d*.032);
 float shine=pow(max(0.,dot(normalize(l+v),n)),exponent)*gloss;
 vec3 lights=ambient*(.68+.32*max(n.y,0.))+key*att*max(0.,dot(l,n));
 lights+=torch(candle-P,n,v,gloss)+torch(vec3(5.,2.,-4.6)-P,n,v,gloss)*.78;
 vec3 spec=key*att*shine;
 if(id==2){
  float edge=pow(1.-abs(dot(n,v)),3.);
  lights+=vec3(.55,.43,.32)*metal*(edge+.7*pow(max(0.,n.y),8.));
  spec*=C;
 }
 if(id==4||id==9){
  vec3 mono=vec3(.99,.71,.4)*dot(albedo,vec3(.28,.57,.15));
  albedo=mix(mono,albedo,id==4?figure.x:chroma);
  if(id==4)albedo=max(vec3(0.),(albedo-.38)*figure.y+.38);
  lights=mix(lights,max(lights,vec3(.99,.86,.78)),id==4?.86:.52);
  if(id==4){
   ${pass?.shade??''}
   float a=texture(sprites,tex+vec2(-1.,-1.)/vec2(textureSize(sprites,0))).a;
   vec3 accent=type.y>1.5?enemyInk:allyInk;
   spec+=mix(vec3(1.,.72,.27),accent,figure.w)*(1.-a)*rim;
   if(figure.w>0.){
    vec2 px=1./vec2(textureSize(sprites,0));
    vec2 dx=vec2(px.x,0.),dy=vec2(0.,px.y);
    float edge=1.-min(min(texture(sprites,tex+dx).a,texture(sprites,tex-dx).a),min(texture(sprites,tex+dy).a,texture(sprites,tex-dy).a));
    spec+=accent*edge*figure.w*.78;
   }
  }
 }
 if(id==9)lights=max(lights,vec3(.99,.84,.65));
 ${fx?.illuminate??''}
 float pool=.53+.47*(1.-smoothstep(1.2,7.8,length(P.xz)));
 vec3 rgb=(albedo*lights+spec)*(id==4?1.:pool);
 if(id==5)rgb+=albedo*.24;
 // Diffuse paper bounce keeps the printed sprite colours legible even
 // under monochromatic keys. The inspector shows the unlit print.
 if(id==12)rgb=albedo*(vec3(.44,.40,.34)+ambient*.48+key*.71)*fill;
 if(id==9||id==10){
   float lit=id==10?1.:smoothstep(.16,.43,P.y);
   rgb=mix(rgb,albedo*(ambient*.48+key*.71+vec3(.14,.11,.1))*fill,lit);
 }
 if(id==1||id==2||id==3)rgb*=1.-battle*.43*smoothstep(3.,5.,abs(P.x));
 if(id==1)rgb+=albedo*battle*vec3(.41,.31,.19)*max(0.,1.-.071*dot(P.xz,P.xz));
 if(id==4)rgb=rgb*figure.z+vec3(.78,.58,.22)*mod(type.y,2.);
 ${grade?.material??''}
 ${fx?.surface??''}
 // Soft shoulder for highlights on pale paper and brass.
 outColor=vec4(min(rgb,vec3(.76))+.24*(1.-exp(-max(rgb-.76,vec3(0.))*4.)),${fx?.coverage??'id==4?0.:1.'});
}`
const screen=`#version 300 es
out vec2 uv;
void main(){
 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(uv*2.-1.,0.,1.);
}`
const lens=(grade,pass,fx)=>`#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D frame,z;
uniform vec2 clarity;
${fx?.screen??''}
${pass?'uniform bool normalDebug;':''}
uniform float focus,dof,glow,vignette,exposure,bars;
${grade?.shader??''}
void main(){
 if(min(uv.y,1.-uv.y)<bars){color=vec4(.007,.006,.009,1.);return;}
 vec2 coord=${grade?'samplePoint(gl_FragCoord.xy)':'uv'};
 float depth=.1202405/(1.002004-texture(z,coord).r);
 // Opaque fighters set zero alpha as a coverage mask in the offscreen frame.
 vec4 sampleColor=texture(frame,coord);
 float unit=1.-sampleColor.a;
 ${fx?.classify??''}
 ${pass?'if(normalDebug&&unit>.5){color=vec4(sampleColor.rgb,1.);return;}':''}
 float blur=smoothstep(.11,.68,abs(focus-depth)/max(depth,1.))*dof${fx?'*gainFX.x':'*(1.-unit*clarity.x)'};
 vec2 px=vec2(1./float(textureSize(frame,0).x),1./float(textureSize(frame,0).y));
 vec2 size=px/px.y;
 vec3 source=sampleColor.rgb;
 vec3 c=source,bloom=vec3(0.);
 vec2 rot=vec2(.86,.51);
 for(int i=0;i<12;i++){
  vec2 delta=rot*size*sqrt(float(i)+.5);
  if(blur>.012)c+=texture(frame,coord+delta*blur*.0047).rgb;
  bloom+=max(texture(frame,coord+delta*.006).rgb-.71,vec3(0.));
  rot=mat2(-.737,.676,-.676,-.737)*rot;
 }
 if(blur>.012)c/=13.;
 c=(c+glow*bloom*.18${fx?'*gainFX.y':''})*exposure${fx?'*gainFX.w':''};
 vec2 edge=(coord-.5)*vec2(1.6,1.36);
 c*=max(.05,1.-vignette${fx?"*gainFX.z":""}*smoothstep(.08,1.17,dot(edge,edge)));
 c+=vec3(.013,.006,.01);
 ${grade?(fx?'c=mix(c,gradeColor(c,gl_FragCoord.xy),separateLayers?layerGrade[layerId]:1.-unit*clarity.y);':'c=mix(gradeColor(c,gl_FragCoord.xy),c,unit*clarity.y);'):''}
 color=vec4(c,1.);
}`
export const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255)
export function renderer(canvas,atlas,roster,wood){
 if(atlas.lite)return atlas.fallback(canvas,atlas,roster,atlas.reason)
 try{return webGL(canvas,atlas,roster,wood)}
 catch(e){
  if(!atlas.fallback)throw e
  return atlas.fallback(canvas,atlas,roster,e)
 }
}
function webGL(canvas,atlas,roster,wood){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:false})
 if(!gl)throw Error('浏览器未提供 WebGL 2')
 if(atlas.fallback&&gl.getParameter(gl.MAX_TEXTURE_SIZE)<Math.max(roster.width,roster.height,atlas.width,atlas.height))
  throw Error('设备纹理尺寸不足')
 function program(v,f){
  const id=gl.createProgram()
  for(const [src,kind] of [[v,gl.VERTEX_SHADER],[f,gl.FRAGMENT_SHADER]]){
   const sh=gl.createShader(kind)
   gl.shaderSource(sh,src);gl.compileShader(sh)
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){
    const log=gl.getShaderInfoLog(sh)
    gl.deleteShader(sh);gl.deleteProgram(id)
    throw Error(log||'着色器编译失败')
   }
   gl.attachShader(id,sh);gl.deleteShader(sh)
  }
  gl.linkProgram(id)
  if(!gl.getProgramParameter(id,gl.LINK_STATUS)){
   const log=gl.getProgramInfoLog(id)
   gl.deleteProgram(id)
   throw Error(log||'着色器链接失败')
  }
  const uniforms={}
  for(let i=0;i<gl.getProgramParameter(id,gl.ACTIVE_UNIFORMS);i++){
   const {name}=gl.getActiveUniform(id,i)
   uniforms[name]=gl.getUniformLocation(id,name)
  }
  return {use:()=>gl.useProgram(id),dispose:()=>gl.deleteProgram(id),u:uniforms}
 }
 // Some mobile linkers reject an optional shader extension. Compile both
 // programs before allocating textures, and keep the same canvas and models.
 let pass=atlas.normalPass,fx=atlas.battlePass,world,post
 function compile(){
  const v=vertex(fx)
  world=program(v,fragment(atlas.grade,pass,fx))
  try{post=program(screen,lens(atlas.grade,pass,fx))}
  catch(e){world.dispose();throw e}
 }
 try{compile()}catch(error){
  // Keep the full 3D models even on a driver rejecting an optional pass.
  if(!pass&&!fx)throw error
  // Diagnose each optional pass separately before falling back to basic light.
  const original=pass
  if(pass){
   pass=null
   try{compile();atlas.normalPass=null;atlas.standardLighting?.(error)}
   catch(e){if(!fx)throw e;pass=original;world=null}
  }
  if(!world||!original){
   fx=null
   try{compile()}catch(e){
    if(!pass)throw e
    pass=atlas.normalPass=null;compile()
   }
   atlas.battleUnavailable?.(error)
  }
 }
 const tex=(unit,linear=false,repeat=false)=>{
  const t=gl.createTexture()
  gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t)
  for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,linear?gl.LINEAR:gl.NEAREST)
  for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,repeat?gl.REPEAT:gl.CLAMP_TO_EDGE)
 }
 const upload=(unit,img,mips=false)=>{
  gl.activeTexture(gl.TEXTURE0+unit)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
  if(mips){
   gl.generateMipmap(gl.TEXTURE_2D)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
  }
 }
 if(atlas.props)tex(6,true)
 tex(0,true);tex(1);upload(1,roster);tex(2,true,true);upload(2,wood,true)
 const depth=(w,h)=>gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,w,h,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null)
 const attach=slot=>gl.framebufferTexture2D(gl.FRAMEBUFFER,slot,gl.TEXTURE_2D,gl.getParameter(gl.TEXTURE_BINDING_2D),0)
 const shadow=gl.createFramebuffer(),view=gl.createFramebuffer()
 gl.bindFramebuffer(gl.FRAMEBUFFER,shadow)
 const res=matchMedia('(pointer: coarse)').matches?768:1024
 tex(3,true);const map=gl.getParameter(gl.TEXTURE_BINDING_2D);depth(res,res);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE)
 attach(gl.DEPTH_ATTACHMENT);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)
 const effects=fx?.setup(gl,tex,depth,attach)
 gl.bindFramebuffer(gl.FRAMEBUFFER,view)
 tex(4,true);attach(gl.COLOR_ATTACHMENT0)
 tex(5);attach(gl.DEPTH_ATTACHMENT)
 const buf=gl.createBuffer()
 gl.bindBuffer(gl.ARRAY_BUFFER,buf)
 for(const [i,n,off] of [[0,3,0],[1,3,3],[2,2,6],[3,3,8],[4,2,11]]){
  gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,52,off*4)
 }
 world.use()
 const u=world.u
 if(pass){tex(7);upload(7,pass.image);gl.uniform1i(u.reliefMap,7)}
 gl.uniform1i(u.props,atlas.props?6:0)
 for(const [i,k] of ['paper','sprites','grain','shade'].entries())gl.uniform1i(u[k],i)
 post.use();gl.uniform1i(post.u.frame,4);gl.uniform1i(post.u.z,5)
 let width=0,height=0
 return (mesh,cam,light,p,w,h)=>{
  if(w!==width||h!==height){
   width=canvas.width=w;height=canvas.height=h
   gl.activeTexture(gl.TEXTURE4);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
   gl.activeTexture(gl.TEXTURE5);depth(w,h)
  }
  if(atlas.props?.dirty){upload(6,atlas.props,true);atlas.props.dirty=false}
  if(atlas.dirty){upload(0,atlas,true);atlas.dirty=false}
  gl.bufferData(gl.ARRAY_BUFFER,mesh.data.subarray(0,mesh.count),gl.DYNAMIC_DRAW)
  world.use()
  pass?.apply(gl,u)
  gl.uniformMatrix3fv(u.basis,false,cam.basis.flat())
  gl.uniform4f(u.figure,p.unitColor??p.saturation,p.unitContrast??1,p.unitLight??1,p.teamEdge??0)
  gl.uniform3fv(u.allyInk,rgb(p.allyInk??'#74edff'))
  gl.uniform3fv(u.enemyInk,rgb(p.enemyInk??'#ff7950'))
  gl.uniform4f(u.burn,p.burnSize,p.burnNoise,p.burnEdge,p.burnFlow)
  gl.uniform3fv(u.burnColor,rgb(p.burnColor))
  gl.uniformMatrix3fv(u.sun,false,light.axes.flat())
  gl.uniform2f(u.proj,cam.f*h/w,cam.f)
  for(const [key,value] of Object.entries({eye:cam.eye,...light.colors}))gl.uniform3fv(u[key],value)
  for(const [key,v] of Object.entries({fill:p.fill,battle:light.battle,frequency:p.freq,contrast:p.grain,relief:p.relief,metal:p.metal,rough:p.rough,shadow:p.shadow,rim:p.rim,chroma:p.saturation}))gl.uniform1f(u[key],v)
  gl.enable(gl.DEPTH_TEST)
  effects?.world(u,p,mesh)
  // Do not sample the depth texture while it is attached to the shadow FBO.
  gl.activeTexture(gl.TEXTURE3)
  gl.bindTexture(gl.TEXTURE_2D,null)
  gl.bindFramebuffer(gl.FRAMEBUFFER,shadow);gl.viewport(0,0,res,res)
  gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1i(u.casting,1)
  gl.drawArrays(gl.TRIANGLES,0,mesh.opaque/13)
  gl.bindFramebuffer(gl.FRAMEBUFFER,view);gl.bindTexture(gl.TEXTURE_2D,map)
  gl.viewport(0,0,w,h);gl.clearColor(.026,.017,.027,1)
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1i(u.casting,0)
  gl.drawArrays(gl.TRIANGLES,0,mesh.opaque/13)
  gl.enable(gl.BLEND);gl.depthMask(false);gl.colorMask(true,true,true,false)
  for(const [start,end,mode] of [[mesh.opaque,mesh.shaded,gl.ONE_MINUS_SRC_ALPHA],[mesh.shaded,mesh.count,gl.ONE]]){
   gl.blendFunc(gl.SRC_ALPHA,mode);gl.drawArrays(gl.TRIANGLES,start/13,(end-start)/13)
  }
  gl.colorMask(true,true,true,true);gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST)
  gl.bindFramebuffer(gl.FRAMEBUFFER,null)
  post.use()
  effects?.lens(post.u,p)
  for(const k of ['dof','glow','vignette','exposure','bars','focus'])gl.uniform1f(post.u[k],light[k]??p[k])
  if(pass)gl.uniform1i(post.u.normalDebug,pass.debug()?1:0)
  gl.uniform2f(post.u.clarity,p.sharp??0,p.preserve??0)
  atlas.grade?.apply(gl,post.u,w,h)
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
}
