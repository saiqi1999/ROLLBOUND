// Six hand-picked inks. Bands sample along the ramp, independently of resolution.
import {rgb} from './light.js'
export const inks=[
 ['焦糖木刻','#090609','#26131a','#58271b','#a24c22','#e89948','#ffe7a7'],
 ['孔雀铜绿','#06090c','#101e23','#1e403d','#60756a','#c2995e','#ffedb9'],
 ['冷月银盐','#07060f','#1b192e','#3c3b58','#5e7990','#b4c5c1','#fff1db'],
 ['赤蜡封印','#080507','#291118','#622026','#a54432','#ee9054','#ffe8ba']
]
// Workshop-only material IDs. Simulated soft boxes make bevels and curved
// edges readable even when the table's key light is behind the props.
const material=`
 if(id==13||id==14){
  vec3 r=reflect(-v,n);
  float sky=max(0.,n.y*.5+.5);
  float slope=dot(n,normalize(vec3(-.5,.83,.33)));
  float strip=pow(max(0.,1.-abs(r.x+.32*r.z+.1)),11.);
  float stripe=pow(max(0.,1.-abs(r.x-.42*r.z-.51)),18.);
  float edge=pow(1.-abs(dot(n,v)),3.);
  float patina=.92+.08*sin(dot(P,vec3(321.,121.,273.)));
  vec3 bounce=vec3(1.,.87,.76)*(.19+.26*sky+.37*max(0.,slope));
  float reflection=metal*(.58*strip+.34*stripe+edge*.6);
  if(id==13)rgb=albedo*patina*(bounce+reflection)+vec3(.87,.71,.45)*reflection*.32+spec*.39;
  else rgb=albedo*(bounce+.1)+spec*.3;
 }
`
const shader=`
uniform vec3 inks[6];
uniform vec4 grade,finish;
uniform vec2 layoutSize;
vec2 samplePoint(vec2 frag){
 if(frag.x<finish.w*layoutSize.x||grade.x==0.)return frag/layoutSize;
 return (floor(frag/grade.y)+.5)*grade.y/layoutSize;
}
float luma(vec3 c){return dot(c,vec3(.25,.63,.12));}
vec3 gradeColor(vec3 src,vec2 frag){
 if(grade.x==0.||frag.x<finish.w*layoutSize.x)return src;
 if(finish.w>0.&&frag.x-finish.w*layoutSize.x<1.)return vec3(.96,.72,.33);
 vec3 c=max(src*grade.z,vec3(0.));
 float y=luma(c);
 // A stationary 4x4 ordered screen, evaluated on the same grid as the image.
 const int b[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);
 ivec2 q=ivec2(mod(floor(frag/grade.y),4.));
 float d=(float(b[q.x+q.y*4])+.5)/16.-.5;
 float level=clamp(pow(y,.88),0.,1.)*grade.w;
 float band=clamp(floor(level+.5+finish.x*d)/grade.w,0.,1.)*5.;
 int k=min(4,int(band));
 vec3 ink=mix(inks[k],inks[k+1],band-float(k));
 float frost=smoothstep(.08,.45,src.b-src.r)*smoothstep(.22,.66,src.b);
 vec3 toned=mix(ink,c,mix(finish.y,1.,frost*.85));
 // Recover the continuous high end from pre-posterization light, including
 // colored flame tips and metal glints. Leave the dark ink floor intact.
 float peak=max(c.r,max(c.g,c.b));
 float mask=smoothstep(.57,1.09,peak)*finish.z;
 vec3 shoulder=min(c,.82)+.18*(1.-exp(-max(c-.82,vec3(0.))*5.5));
 vec3 restored=mix(toned,max(toned,shoulder),mask);
 return mix(src,restored,grade.x);
}`
export const swatches=k=>k.swatches??inks[k.palette].slice(1)
export function grading(state){
 return {material,shader,apply(gl,u,w,h){
  const {kit:k,compare}=state
  gl.uniform2f(u.layoutSize,w,h)
  gl.uniform4f(u.grade,compare==='raw'?0:k.mix,k.pixel,k.gain,k.bands-1)
  gl.uniform4f(u.finish,k.dither,k.color,k.glints,compare==='split'?k.divider/100:0)
  gl.uniform3fv(u['inks[0]'],swatches(k).flatMap(rgb))
 }}
}
