import normalURL from '../../.generated/table-normals.png'
import {rgb} from '../table/light.js'

// Optional shader sections. Shared by the workshop and the live table.
// Differentiate before the alpha test so a silhouette pixel has a complete
// derivative quad. UV handedness flips for the opposing side of the board.
export async function normalPass(state,retainNormal=false){
 const image=new Image()
 image.src=normalURL
 await image.decode()
 return {image,
 uniforms:`
 ${retainNormal?'#define WORKSHOP_NORMAL\n vec3 workshopNormal;':''}
 uniform sampler2D reliefMap;
 uniform vec4 sculpt;
 uniform vec3 lamp,normalLightColor;
 uniform int lightingMode;`,
 derivatives:`
 vec3 dxP=dFdx(P),dyP=dFdy(P);
 vec2 duv=dFdx(tex),dvv=dFdy(tex);`,
 shade:`
 if(lightingMode>0){
  vec3 data=texelFetch(reliefMap,ivec2(tex*vec2(textureSize(reliefMap,0))),0).rgb;
  if(lightingMode==2){outColor=vec4(data,0.);return;}
  vec3 map=(data*255.-128.)/127.;
  float hand=sign(duv.x*dvv.y-duv.y*dvv.x);
  vec3 T=normalize((dxP*dvv.y-dyP*duv.y)*hand);
  vec3 B=normalize((dxP*dvv.x-dyP*duv.x)*hand);
  vec3 face=normalize(n*map.z+sculpt.x*(T*map.x+B*map.y));
  ${retainNormal?'workshopNormal=face;':''}
  float diffuse=max(dot(face,lamp),0.);
  float edge=pow(1.-max(0.,dot(face,v)),2.);
  vec3 specDir=normalize(v+lamp);
  float glossSpot=pow(max(0.,dot(face,specDir)),mix(68.,5.,sculpt.z));
  vec3 bounce=torch(candle-P,face,v,.06)+torch(vec3(5.,2.,-4.6)-P,face,v,.05)*.78;
  lights=lights*sculpt.y+(diffuse*normalLightColor+.4*bounce+key*.35*max(0.,dot(l,face)))*att;
  spec+=normalLightColor*(glossSpot*sculpt.w+edge*.35*diffuse)*att;
 }`,
 apply(gl,u){
  const p=state()
  gl.uniform1i(u.lightingMode,p?.mode??0)
  if(!p?.mode)return
  const a=p.azimuth*Math.PI/180,b=p.elevation*Math.PI/180
  gl.uniform3f(u.lamp,Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b))
  gl.uniform3fv(u.normalLightColor,rgb(p.light).map(x=>x*p.power))
  gl.uniform4f(u.sculpt,p.strength,p.fill,p.rough,p.spec)
 },
 debug:()=>state()?.mode===2}
}
