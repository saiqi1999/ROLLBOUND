// All times are in milliseconds at 100% playback speed.
// Lengths use the height of one reel cell, so mobile and desktop share a cue sheet.
export const liveEntry={
  edge:1,edgeColor:'#00ffff',edgeWidth:1,edgeGlow:11,edgePower:70,pulse:1060,zoneColor:'#ffdb77',
  release:3,releaseColor:'#ffdb84',burst:155,burstSize:58,burstPower:90,rays:10,
  path:1,lead:88,flight:825,lift:161,apex:43,curve:1,enlarge:154,tilt:6,trail:7,trailColor:'#fff1a9',
  impact:1,hitColor:'#ffffff',flash:190,hitPower:45,radius:77,ring:410,dust:6,squash:27,rebound:360,
  shake:3,force:16,wave:42,range:2,decay:225,kicks:2,board:6,
  speed:100,interval:175,loop:false,hold:560,
};
export type EntryPlan=typeof liveEntry;
export const clamp01=(v:number)=>Math.min(1,Math.max(0,v));
export function timing(p:EntryPlan){
  const hit=p.lead+p.flight;
  const ripple=p.shake===2?p.decay:p.shake?p.wave*p.range+p.decay:0;
  return {hit,end:Math.max(p.release?p.burst:0,hit+Math.max(p.impact?Math.max(p.ring,p.flash):0,p.rebound,ripple))};
}
// Different ascent/descent times give a held apex and a definite contact frame.
export function flightPose(p:EntryPlan,t:number,x:number,y:number,dx:number,dy:number,size:number){
  const u=clamp01((t-p.lead)/p.flight),a=p.apex/100;
  const height=u<a?1-(1-u/a)**2:1-((u-a)/(1-a))**2;
  const k=p.curve===0?u:p.curve===1?u*(2-u):u*u*(3-2*u);
  const lift=size*p.lift/100;
  const start=p.path===2?dx:x;
  return {
    x:start+(dx-start)*k+(p.path===3?Math.sin(u*Math.PI)*lift*.6:0),
    y:p.path===2?dy-lift*(1-u*u):y+(dy-y)*k-(p.path===0?0:height*lift),
    size:1+(p.enlarge/100-1)*height,
    angle:p.tilt*Math.sin(u*Math.PI*2),
  };
}
export function waveAt(p:EntryPlan,t:number,distance:number){
  if(!p.shake||distance>p.range)return 0;
  const v=(t-distance*p.wave)/p.decay;
  return v<0||v>=1?0:Math.sin(v*Math.PI*2*p.kicks)*(1-v)**2/Math.max(1,distance);
}
