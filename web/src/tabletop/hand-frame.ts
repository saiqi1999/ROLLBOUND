// Heights are fractions of the playable viewport. A reading card stays over
// its own slot, while a card in transit follows the unmodified pointer.
export type HandPoint={x:number;y:number;touch:boolean};
const bound=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));

export function handFrame(aspect:number,shape:number,anchor:number,height:number,gap:number,point?:HandPoint,drag=false){
  const inset=.015*Math.min(1,aspect);
  let h=Math.min(height/100,1-2*inset,(aspect-2*inset)/shape);
  let x=anchor,y=.96-h/2;
  if(point){
    if(drag){
      x=point.x;
      y=point.y;
    }
    if(point.touch){
      const space=gap*.01*Math.min(1,aspect);
      const above=point.y-space-inset;
      // The shrinking pickup should stay on one side of the fingertip.
      // Use the space below only when the top row leaves too little room.
      const minAbove=drag?Math.min(.14,h*.72):h*.72;
      if(above>=minAbove||point.y>=.5){
        h=Math.min(h,above);
        y=point.y-space-h/2;
      }else{
        h=Math.min(h,1-point.y-space-inset);
        y=point.y+space+h/2;
      }
    }
  }
  const w=h*shape;
  return {x:bound(x,inset+w/2,aspect-inset-w/2),y:bound(y,inset+h/2,1-inset-h/2),w,h};
}

// Work in pixels relative to the viewport, using the four projected corners
// of the original card. Put the detail next to it, even on a narrow board.
type Bounds={left:number;right:number;top:number;bottom:number};
export function fieldFrame(width:number,height:number,source:Bounds,percent:number,gap:number){
  const edge=Math.min(width,height)*.018;
  const space=Math.min(width,height)*gap/100;
  const cx=(source.left+source.right)/2,cy=(source.top+source.bottom)/2;
  const shape=.75;
  const desired=Math.min(height*percent/100,height-2*edge,(width-2*edge)/shape);
  const left=source.left-space-edge,right=width-source.right-space-edge;
  const up=source.top-space-edge,down=height-source.bottom-space-edge;
  const beside=Math.max(left,right)/shape;
  if(beside>=desired||beside>=Math.max(up,down)){
    const h=Math.max(0,Math.min(desired,beside)),w=h*shape;
    const x=left>=right?source.left-space-w:source.right+space;
    return {left:x,top:bound(cy-h/2,edge,height-h-edge),width:w,height:h};
  }
  const h=Math.max(0,Math.min(desired,Math.max(up,down))),w=h*shape;
  const y=up>=down?source.top-space-h:source.bottom+space;
  return {left:bound(cx-w/2,edge,width-edge-w),top:y,width:w,height:h};
}

// A horizontal sweep can turn into a drag without requiring another tap.
export function handMotion(dx:number,dy:number,touch:boolean,browsing:boolean){
  if(Math.max(Math.abs(dx),Math.abs(dy))<7)return 'hold';
  if(touch&&(browsing?dy>-10:Math.abs(dx)>Math.abs(dy)*1.4))return 'browse';
  return 'drag';
}
