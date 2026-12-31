import {rgb} from '../table/light.js'

// Workshop only. Each impact lights a downward cone with a perspective
// shadow map. The four tiles share one texture and the live sprite UVs.
export const battlePass={
 vertexUniforms:'uniform vec4 hitProject;',
 project:`
 if(casting&&hitProject.w>0.){
  float dist=hitProject.y-pos.y;
  gl_Position=vec4((pos.xz-hitProject.xz)*hitProject.y/hitProject.w,dist-.10,dist);
 }`,
 uniforms:`
 uniform sampler2DShadow hitDepth;
 uniform vec4 impactLamp[4];
 uniform vec3 impactInk;
 uniform vec3 lightShape;
 uniform int lampCount;
 uniform bool splitScene;`,
 illuminate:`
 if(lampCount>0){
  vec3 spill=vec3(0.);
  for(int j=0;j<4;j++){
   if(j>=lampCount)break;
   vec4 src=impactLamp[j];
   vec3 delta=src.xyz-P;
   float radius=lightShape.x;
   if(delta.y<.06)continue;
   vec2 cone=-delta.xz*src.y/(delta.y*radius);
   float falloff=1.-smoothstep(.12,1.,length(cone));
   if(falloff<=0.)continue;
   vec2 tile=vec2(float(j%2),float(j/2));
   float shadowMask=1.;
   if(lightShape.y>0.){
    vec2 st=(tile+.5+.5*cone)*.5;
    shadowMask=mix(1.,texture(hitDepth,vec3(st,1.-.05/delta.y-.00055)),lightShape.y);
   }
   float diffuse=id==4?lightShape.z*(.4+.6*abs(dot(n,normalize(delta)))):max(0.,dot(n,normalize(delta)));
   spill+=impactInk*src.w*falloff*shadowMask*diffuse/(.65+.24*dot(delta,delta));
  }
  lights+=min(spill,vec3(4.));
 }`,
 coverage:'(id==4?0.:(splitScene&&P.y<.16&&P.z>-6.0?.5:1.))',
 screen:`
 uniform vec4 layerGain[3];
 uniform vec3 layerGrade;
 uniform bool separateLayers;`,
 classify:`
 int layerId=sampleColor.a<.25?0:(sampleColor.a<.75?1:2);
 vec4 gainFX=separateLayers?layerGain[layerId]:vec4(1.-unit*clarity.x,1.,1.,1.);
 if(separateLayers)unit=layerId==0?1.:0.;`,
 setup(gl,tex,depth,attach){
  const size=matchMedia('(pointer: coarse)').matches?256:384
  const target=gl.createFramebuffer()
  gl.bindFramebuffer(gl.FRAMEBUFFER,target)
  tex(8,true)
  const texture=gl.getParameter(gl.TEXTURE_BINDING_2D)
  depth(size*2,size*2)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE)
  attach(gl.DEPTH_ATTACHMENT)
  gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)
  const ready=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE
  gl.bindFramebuffer(gl.FRAMEBUFFER,null)
  return {world(u,p,mesh){
   const fx=p.battleFX
   gl.uniform1i(u.splitScene,!!fx)
   gl.uniform1i(u.hitDepth,8)
   gl.uniform1i(u.lampCount,0)
   gl.uniform4f(u.hitProject,0,0,0,0)
   if(!fx?.lights.length)return
   const {impact,lights}=fx
   const lamps=lights.sort((a,b)=>b[3]-a[3]).slice(0,impact.limit)
   const shadow=ready&&fx.firstCaster!==undefined?impact.shadow:0
   gl.uniform3f(u.lightShape,impact.radius,shadow,impact.bounce)
   gl.uniform3fv(u.impactInk,rgb(impact.color))
   gl.uniform4fv(u['impactLamp[0]'],lamps.flat())
   if(shadow){
    gl.activeTexture(gl.TEXTURE8);gl.bindTexture(gl.TEXTURE_2D,null)
    gl.bindFramebuffer(gl.FRAMEBUFFER,target)
    gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1i(u.casting,1)
    lamps.forEach(([x,y,z],i)=>{
     gl.viewport(i%2*size,Math.floor(i/2)*size,size,size)
     gl.uniform4f(u.hitProject,x,y,z,impact.radius)
     // Fighters are emitted after all props. Reuse just their opaque
     // vertices for the flash shadows, leaving glows and decals out.
     gl.drawArrays(gl.TRIANGLES,fx.firstCaster,mesh.opaque/13-fx.firstCaster)
    })
    gl.bindFramebuffer(gl.FRAMEBUFFER,null)
    gl.bindTexture(gl.TEXTURE_2D,texture)
    gl.uniform4f(u.hitProject,0,0,0,0)
   }
   gl.uniform1i(u.lampCount,lamps.length)
  },lens(u,p){
   const gains=p.battleFX?.layers
   gl.uniform1i(u.separateLayers,!!gains)
   if(!gains)return
   const layers=['unit','desk','back']
   gl.uniform4fv(u['layerGain[0]'],layers.flatMap(k=>['Blur','Glow','Shade','Exposure'].map(f=>gains[k+f])))
   gl.uniform3fv(u.layerGrade,layers.map(k=>gains[k+'Grade']))
  }}
 }
}
