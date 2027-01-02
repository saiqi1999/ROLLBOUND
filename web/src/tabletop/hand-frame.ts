// Coordinates are in viewport heights, measured from the top left. Only the
// print moves. Picking and deployment always use the unmodified pointer.
export type HandPoint={x:number;y:number;touch:boolean;side?:number};
export function handFrame(aspect:number,shape:number,anchor:number,area:number,gap:number,point?:HandPoint){
  const inset=.02*Math.min(1,aspect);
  let h=Math.min(Math.sqrt(aspect*area/100/shape),1-2*inset,(aspect-2*inset)/shape);
  let x=anchor,y=1-.045-h/2,side=0;
  if(point){
    const space=(point.touch?gap:3)*.01*Math.min(1,aspect);
    const left=point.x-space-inset,right=aspect-point.x-space-inset;
    const above=point.y-space-inset,below=1-point.y-space-inset;
    const room=Math.max(left,right)/shape;
    // Keep the current side through the middle of the board. Do not flip
    // back and forth as the finger crosses the centre of the screen.
    if(room>=h||room>=Math.max(above,below)){
      h=Math.min(h,room);
      side=point.side&&((point.side>0?right:left)>=h*shape)?point.side:right>=left?1:-1;
      x=point.x+side*(space+h*shape/2);
      y=point.y-(point.touch?.19:.08)*h;
    }else{
      h=Math.min(h,Math.max(above,below));
      x=point.x;
      y=point.y+(above>=below?-1:1)*(space+h/2);
    }
  }
  const w=h*shape;
  return {x:Math.max(inset+w/2,Math.min(aspect-inset-w/2,x)),
          y:Math.max(inset+h/2,Math.min(1-inset-h/2,y)),w,h,side};
}

// Once a horizontal touch sweep starts, lifting the finger vertically from
// the latest card switches to dragging it without requiring another tap.
export function handMotion(dx:number,dy:number,touch:boolean,browsing:boolean){
  if(Math.max(Math.abs(dx),Math.abs(dy))<7)return 'hold';
  if(touch&&(browsing?dy>-10:Math.abs(dx)>Math.abs(dy)*1.4))return 'browse';
  return 'drag';
}
