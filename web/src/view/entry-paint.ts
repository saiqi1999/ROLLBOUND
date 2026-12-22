import {clamp01,flightPose,timing,type EntryPlan} from './entry-plan.ts';

type Point={x:number;y:number};
export type Arrival=Point & {
  start:number;source:Point;feet:number;unit:number;w:number;h:number;
  image:HTMLImageElement;slot:number;symbol?:string;
};
const tau=Math.PI*2;
const roll=(i:number)=>Math.abs(Math.sin(i*13.739+4.28)*1733)%1;

// Draw in a small, unsmoothed buffer. The particles use the same seed for every seek.
export function drawArrival(c:CanvasRenderingContext2D,p:EntryPlan,s:Arrival,elapsed:number){
  const t=elapsed-s.start;
  const {hit,end}=timing(p);
  if(t<0||t>=end)return;
  const {unit,x,y,feet,source}=s;
  function line(ax:number,ay:number,bx:number,by:number,width:number,color:string){
    c.beginPath();c.strokeStyle=color;c.lineWidth=width;c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke();
  }
  function ring(cx:number,cy:number,r:number,ratio:number,width:number,color:string,diamond=false){
    c.beginPath();
    if(diamond){
      c.moveTo(cx-r,cy);c.lineTo(cx,cy-r*ratio);c.lineTo(cx+r,cy);c.lineTo(cx,cy+r*ratio);c.closePath();
    }else c.ellipse(cx,cy,r,r*ratio,0,0,tau);
    c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function halo(cx:number,cy:number,r:number,color:string,power:number){
    const g=c.createRadialGradient(cx,cy,0,cx,cy,r);
    g.addColorStop(0,'#fffde5');g.addColorStop(.33,color);g.addColorStop(1,color+'00');
    c.fillStyle=g;c.globalAlpha=clamp01(power);c.fillRect(cx-r,cy-r,2*r,2*r);
  }
  const spark=(cx:number,cy:number,r:number,color:string)=>{
    c.fillStyle=color;
    c.fillRect(cx-r,cy-r*.23,r*2,r*.46);c.fillRect(cx-r*.23,cy-r,r*.46,r*2);
    c.fillStyle='#fffae0';c.fillRect(cx-r*.23,cy-r*.23,r*.46,r*.46);
  };
  const u=clamp01(t/p.burst),strength=p.burstPower/100;
  if(p.release&&u<1&&strength){
    const r=unit*p.burstSize/100;
    const span=1-(1-u)**3;
    const a=(1-u)*strength;
    halo(source.x,source.y,r*(.45+span),p.releaseColor,a);
    c.globalAlpha=clamp01(a*1.4);
    ring(source.x,source.y,r*span,p.release===3?.58:1,unit*.052*(1-u),p.releaseColor,p.release===2);
    for(let i=0;i<p.rays;i++){
      const angle=tau*i/p.rays;
      const dx=r*Math.cos(angle)*(.65+roll(i)*.58),dy=r*Math.sin(angle)*(.65+roll(i)*.58);
      const ex=source.x+dx*span,ey=source.y+dy*span;
      if(p.release===1)line(source.x+dx*span*u,source.y+dy*span*u,ex,ey,unit*(i%2?.025:.05),i%2?'#fffadd':p.releaseColor);
      if(p.release===2)ring(ex,ey,unit*.08*(1-u),1.65,unit*.04,p.releaseColor,true);
      if(i%2===0)spark(ex,ey,unit*.09*(1-u),p.releaseColor);
    }
  }
  const age=t-hit;
  const pose=(ms:number)=>{
    const pos=flightPose(p,ms,source.x,source.y,x,y,unit);
    // Leave headroom for a large sprite landing on the top row.
    pos.y=Math.max(pos.y,s.h*pos.size*.52);
    return pos;
  };
  if(age<0){
    const pos=pose(t);
    const q=clamp01((t-p.lead)/p.flight);
    for(let i=p.trail;i>0&&q>0;i--){
      const prev=pose(t-p.flight*i*.025),fade=1-i/(p.trail+1);
      c.globalAlpha=fade*.75;
      line(prev.x,prev.y,pos.x,pos.y,unit*.095*fade,p.trailColor);
      spark(prev.x+Math.cos(i*5)*unit*.115,prev.y+Math.sin(i*5)*unit*.105,unit*.05*fade,p.trailColor);
    }
    halo(pos.x,pos.y,s.h*.86*pos.size,p.trailColor,.36);
    c.globalAlpha=.13+q*.35;
    c.fillStyle='#331d26';c.beginPath();c.ellipse(x,feet,s.w*(.16+.15*q),unit*.05,0,0,tau);c.fill();
    if(s.image.naturalWidth){
      c.save();c.globalAlpha=1;c.translate(pos.x,pos.y);c.rotate(pos.angle*Math.PI/180);
      c.scale(pos.size,pos.size);c.drawImage(s.image,-s.w/2,-s.h/2,s.w,s.h);c.restore();
    }else spark(pos.x,pos.y,unit*.31,p.trailColor);
    return;
  }
  if(!p.impact||!p.hitPower)return;
  const v=clamp01(age/p.ring),light=p.hitPower/100,color=p.hitColor;
  const dist=unit*p.radius/100;
  if(age<p.flash){
    const f=(1-age/p.flash)**2;
    halo(x,feet-unit*.09,dist*.77,color,f*light);
    c.globalAlpha=clamp01(f*light);
    spark(x,feet,dist*.36,color);
  }
  if(v===1)return;
  const expand=1-(1-v)**3;
  c.globalAlpha=clamp01((1-v)*light*1.25);
  if(p.impact!==3){
    const r=dist*(.1+expand*.9);
    ring(x,feet+unit*.026,r,.32,unit*.078*(1-v),'#6b3a3988',p.impact===2);
    ring(x,feet,r,.32,unit*.064*(1-v),color,p.impact===2);
    ring(x,feet,r*(.63+v*.27),.32,unit*.023,'#fff8d7',p.impact===2);
  }else for(let i=0;i<12;i++){
    const a=i*tau/12,dx=dist*Math.cos(a),dy=dist*Math.sin(a)*.5;
    line(x+dx*v,feet+dy*v,x+dx*expand,feet+dy*expand,unit*.062*(1-v),i%2?color:'#fff5ce');
  }
  for(let i=0;i<p.dust;i++){
    const seed=roll(i),f=clamp01(v*(1+.55*roll(i+8)));
    const dx=(.23+seed*.83)*(i%2?1:-1)*dist;
    const sx=x+dx*(1-(1-f)**2),sy=feet+dist*((roll(i+4)-.56)*.27*f-2.85*f*(1-f)*roll(i+7));
    const z=unit*(.032+.055*roll(i+2))*(1-f*.65);
    c.globalAlpha=clamp01((1-f)*light*1.3);
    if(i%3===0)spark(sx,sy,z*1.9,color);
    else{
      c.fillStyle='#5d3539aa';c.fillRect(sx-z/2,sy,z,z);
      c.fillStyle=i%3===1?color:'#fff6c9';c.fillRect(sx-z/2,sy-z/2,z,z);
    }
  }
}
