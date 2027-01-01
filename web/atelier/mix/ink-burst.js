import {ease} from '../table/plan.js'
import {rgb} from '../table/light.js'
import {random} from '../table/surfaces.js'

// The old ink collapses first. Nothing travels in screen space. The entire
// field is evaluated in original print units and follows the moving card.
export function inkPhase(q,age){
 const t=age-q.delay
 const gather=ease(t/q.grow)
 const burst=Math.max(0,Math.min(1,(t-q.grow-q.hold)/q.shrink))
 return {gather,burst,active:t>=0&&burst<1}
}

export const burstShader=`
 uniform vec4 inkCentres[16];
 uniform vec4 inkTiming,inkProfile;
 uniform vec3 inkPigment;
 float smoke(vec2 p);
 float coal(vec2 p);

 float inkMark(vec2 pos,vec2 origin,float seed){
  if(origin.x<0.)return 0.;
  float gather=inkTiming.x,t=inkTiming.y;
  vec2 pt=(pos-origin)/inkProfile.x;
  float r=length(pt);
  float reach=inkProfile.w;
  if(r>2.+reach)return 0.;
  vec2 grain=pt*inkProfile.z+vec2(seed,-seed*.4);
  float n=smoke(grain)*.64+smoke(grain*2.7)*.26+smoke(grain*6.1)*.10;
  float rough=(n-.5)*inkProfile.y;
  float theta=atan(pt.y,pt.x+.0001)/6.2831853+.5;
  float ray=theta*32.;
  float sector=mod(floor(ray+.5),32.);
  vec2 dotSeed=vec2(sector+seed,seed);
  float len=coal(dotSeed);
  float side=abs(fract(ray+.5)-.5)*.19635*r;
  float wave=1.-pow(1.-t,3.);
  // Irregular edge darkens as it pools. Radial threads tear into
  // separate droplets, then a hole opens to reveal the new glyph.
  float radius=gather*(1.08+rough*.92);
  float jet=pow(max(0.,1.-side*7.),2.)*len*len;
  float outer=radius+wave*reach*(.34+jet*1.55);
  float inner=t*(3.25+reach*.84)+rough*.7*t;
  float edge=1.-smoothstep(outer-.055,outer+.045,r);
  float centre=smoothstep(inner-.06,inner+.05,r);
  float stain=edge*mix(1.,centre,smoothstep(0.,.08,t));
  float offset=1.02+wave*reach*(.36+len*1.68);
  float size=(.036+.122*coal(dotSeed+13.))*(1.-t*t);
  float dr=length(vec2((r-offset)*(.54+t*.49),side*1.29));
  float speck=1.-smoothstep(size*.63,size+.024,dr);
  speck*=step(coal(dotSeed+6.),inkTiming.z)*smoothstep(.0,.09,t);
  return max(stain,speck)*smoothstep(.0,.14,gather)*(1.-smoothstep(.66,1.,t));
 }`

export function setInk(gl,u,study){
 const effect=study?.ink
 if(!effect){gl.uniform4f(u.inkTiming,0,0,0,0);return}
 const {centres,gather,burst,q}=effect
 gl.uniform4fv(u['inkCentres[0]'],centres)
 gl.uniform4f(u.inkTiming,gather,burst,q.drops,1)
 gl.uniform4f(u.inkProfile,q.radius,q.noise,q.detail,q.spread)
 gl.uniform3fv(u.inkPigment,rgb(q.ink))
}

// A stable, seeded silhouette for the canvas fallback. Scrubbing backwards
// always reconstructs the same rivulets and the same droplets.
export function portableInk(c,origin,phase,q,seed){
 const {gather,burst:t}=phase,rand=random(seed+123)
 const wave=1-(1-t)**3,reach=q.spread,steps=Math.round(10*q.detail)
 c.save()
 c.translate(...origin)
 c.scale(q.radius,q.radius);c.fillStyle=q.ink
 c.globalAlpha=ease(gather/.14)*(1-ease((t-.66)/.34))
 c.beginPath()
 for(let i=0;i<steps;i++){
  const a=i*2*Math.PI/steps
  const r=gather*(1.08+(rand()-.5)*q.noise*.67)+wave*reach*(.34+rand()**4*1.4)
  c.lineTo(r*Math.cos(a),r*Math.sin(a))
 }
 c.closePath()
 c.clip();c.beginPath();c.rect(-6,-6,12,12)
 c.arc(0,0,t*(3.25+.84*reach),0,Math.PI*2)
 c.fill('evenodd')
 c.restore()
 if(!t)return
 c.save();c.translate(...origin);c.scale(q.radius,q.radius)
 c.fillStyle=q.ink;c.globalAlpha=ease(t/.09)*(1-ease((t-.66)/.34))
 for(let i=0;i<32;i++){
  const a=i*Math.PI/16,r=1.02+wave*reach*(.36+rand()*1.68),size=(.036+.122*rand())*(1-t*t)
  if(rand()>q.drops)continue
  c.beginPath();c.ellipse(Math.cos(a)*r,Math.sin(a)*r,size*1.28,size*.83,a,0,Math.PI*2);c.fill()
 }
 c.restore()
}
