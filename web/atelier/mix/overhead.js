import {battlePass} from './battle-pass.js'
import {rgb} from '../table/light.js'
import {ease,rad} from '../table/plan.js'

// Match the footprint and the caster projection in table space. Columns
// rotate the displacement into the ellipse's local axes before scaling.
export function overheadFrame(cfg,elapsed){
 if(!cfg?.mode||!cfg.power||elapsed<=0)return
 const a=cfg.turn*rad,c=Math.cos(a)/cfg.radius,s=Math.sin(a)/cfg.radius
 return {...cfg,power:cfg.power*ease(elapsed/cfg.fade),matrix:[c,-s/cfg.ratio,s,c/cfg.ratio]}
}

// The ceiling lamp is a separate pass in the workshop. Its shadow never
// consumes an attack light or overwrites one of the four impact tiles.
export const workshopPass={
 ...battlePass,
 vertexUniforms:battlePass.vertexUniforms+`
 uniform bool ceilingCast;
 uniform vec3 ceilingPos;
 uniform mat2 ceilingBasis;`,
 project:battlePass.project+`
 if(casting&&ceilingCast){
  float h=ceilingPos.y-pos.y;
  gl_Position=vec4(ceilingBasis*(pos.xz-ceilingPos.xz)*ceilingPos.y,h-.10,h);
 }`,
 uniforms:battlePass.uniforms+`
 uniform sampler2DShadow ceilingMap;
 uniform vec3 ceilingPos,ceilingInk;
 uniform mat2 ceilingBasis;
 uniform vec4 ceilingResponse;`,
 illuminate:battlePass.illuminate+`
 if(ceilingResponse.x>0.&&(id==4||(P.y<.16&&P.z>-6.))){
  vec3 delta=ceilingPos-P;
  if(delta.y>.05){
   vec2 spot=ceilingBasis*(-delta.xz)*(ceilingPos.y/delta.y);
   float r=length(spot);
   if(r<1.){
    vec3 topDir=normalize(delta);
    float lightCone=1.-smoothstep(1.-ceilingResponse.x,1.,r);
    float visibility=1.;
    if(ceilingResponse.w>0.&&id!=4){
     vec3 uvz=vec3(spot*.5+.5,1.-.05/delta.y-.000045);
     vec2 texelStep=1.25/vec2(textureSize(ceilingMap,0));
     float lit=.25*(texture(ceilingMap,uvz+vec3(texelStep,0.))+
       texture(ceilingMap,uvz-vec3(texelStep,0.))+
       texture(ceilingMap,uvz+vec3(texelStep.x,-texelStep.y,0.))+
       texture(ceilingMap,uvz+vec3(-texelStep.x,texelStep.y,0.)));
     visibility=mix(1.,lit,ceilingResponse.w);
    }
    float response=ceilingResponse.y*max(0.,dot(n,topDir));
    if(id==4){
     vec3 faceN=n;
     #ifdef WORKSHOP_NORMAL
      if(lightingMode==1)faceN=workshopNormal;
     #endif
     response=ceilingResponse.z*(.24+.76*max(0.,dot(faceN,topDir)));
    }
    lights+=ceilingInk*response*lightCone*visibility*topDir.y*topDir.y;
   }
  }
 }`,
 setup(gl,tex,depth,attach){
  const base=battlePass.setup(gl,tex,depth,attach)
  const size=matchMedia('(pointer: coarse)').matches?512:768
  const target=gl.createFramebuffer()
  gl.bindFramebuffer(gl.FRAMEBUFFER,target)
  tex(9,true)
  const shadow=gl.getParameter(gl.TEXTURE_BINDING_2D)
  depth(size,size)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE)
  attach(gl.DEPTH_ATTACHMENT)
  gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)
  const ready=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE
  gl.bindFramebuffer(gl.FRAMEBUFFER,null)
  return {...base,world(u,p,mesh){
   gl.uniform1i(u.ceilingMap,9)
   gl.uniform1i(u.ceilingCast,0)
   gl.uniform4f(u.ceilingResponse,0,0,0,0)
   base.world(u,p,mesh)
   const fx=p.battleFX,light=fx?.overhead
   if(!light)return
   const {x,z,height,power,matrix,color,desk,unit,soft}=light
   const weight=ready&&desk&&fx.firstCaster!==undefined?light.shadow:0
   gl.uniform3f(u.ceilingPos,x,height,z)
   gl.uniformMatrix2fv(u.ceilingBasis,false,matrix)
   gl.uniform3fv(u.ceilingInk,rgb(color).map(k=>k*power))
   if(weight){
    gl.activeTexture(gl.TEXTURE9);gl.bindTexture(gl.TEXTURE_2D,null)
    gl.bindFramebuffer(gl.FRAMEBUFFER,target)
    gl.viewport(0,0,size,size);gl.clear(gl.DEPTH_BUFFER_BIT)
    gl.uniform1i(u.casting,1);gl.uniform1i(u.ceilingCast,1)
    gl.drawArrays(gl.TRIANGLES,fx.firstCaster,mesh.opaque/13-fx.firstCaster)
    gl.uniform1i(u.ceilingCast,0)
    gl.bindFramebuffer(gl.FRAMEBUFFER,null)
    gl.bindTexture(gl.TEXTURE_2D,shadow)
   }
   gl.uniform4f(u.ceilingResponse,soft,desk,unit,weight)
  }}
 }
}
