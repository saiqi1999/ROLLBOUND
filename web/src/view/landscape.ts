type Surface=CanvasRenderingContext2D;
type Scene={scene:number;zoom:number;layer:(number|null)[];horizon:number;brightness:number;saturation:number;groundMix:number;groundColor:string};
type Camp={tint:string;light:string;mix:number;glow:number;ambient:number;sat:number};

// Alternate mirrored copies so no empty strip is exposed during the charge.
function tile(c:Surface,img:HTMLImageElement,w:number,h:number,y:number,dx:number,repeat=1){
  const width=w/repeat,offset=Math.round(dx%(width*2));
  for(let i=-3;i<repeat+3;i++){
    const x=Math.round(i*width)+offset;
    if(x+width<0||x>=w)continue;
    c.save();
    c.translate(x+(i%2?Math.ceil(width):0),y);
    if(i%2)c.scale(-1,1);
    c.drawImage(img,0,0,Math.ceil(width),Math.ceil(h));
    c.restore();
  }
}

export const rate=(i:number,len:number)=>Math.round(8+78*i/Math.max(1,len-1));

export function drawLayers(c:Surface,imgs:HTMLImageElement[],id:number,offset=0,v?:Scene){
  const {width:w,height:h}=c.canvas;
  c.imageSmoothingEnabled=false;
  c.fillStyle=id===15?'#abc6cc':id===23?'#625955':'#685385';
  c.fillRect(0,0,w,h);
  const z=(v?.zoom||100)/100;
  imgs.forEach((im,i)=>{
    const speed=v?.layer[i]??rate(i,imgs.length);
    const n=im.width/im.height<.98&&![15,23,24].includes(id)?Math.max(2,Math.round(1.7*im.height/im.width)):1;
    const hh=v?Math.round(h*(v.horizon/100+.24)*z):h;
    c.save();
    c.translate((1-z)*w/2,0);
    const layerH=id===29&&im.height<224?Math.round(hh*im.height/224):hh;
    tile(c,im,w*z,layerH,hh-layerH+Math.min(0,Math.round(hh*(1/z-1)*.51)),offset*speed/100,n);
    c.restore();
  });
}

export function drawLandscape(ctx:Surface,b:Surface,r:Scene,imgs:HTMLImageElement[],ground:HTMLImageElement,dx:number){
  const {width:w,height:h}=ctx.canvas;
  ctx.imageSmoothingEnabled=false;
  drawLayers(b,imgs,r.scene,dx,r);
  ctx.filter='brightness('+r.brightness+'%) saturate('+r.saturation+'%)';
  ctx.drawImage(b.canvas,0,0);
  ctx.filter='none';
  const y=Math.round(h*r.horizon/100);
  b.clearRect(0,0,w,h);
  tile(b,ground,w,h-y,y,dx);
  b.globalCompositeOperation='source-atop';
  b.fillStyle=r.groundColor;
  b.globalAlpha=r.groundMix/140;
  b.fillRect(0,y,w,h-y);
  b.globalAlpha=1;
  b.globalCompositeOperation='source-over';
  ctx.drawImage(b.canvas,0,0);
}

export function drawCamp(ctx:Surface,r:Camp,cavern:HTMLImageElement){
  const {width:w,height:h}=ctx.canvas;
  ctx.imageSmoothingEnabled=false;
  ctx.filter='brightness('+r.ambient+'%) saturate('+r.sat+'%)';
  ctx.drawImage(cavern,0,0,w,h);
  ctx.filter='none';
  ctx.globalCompositeOperation='color';
  ctx.globalAlpha=r.mix/100;
  ctx.fillStyle=r.tint;
  ctx.fillRect(0,0,w,h);
  ctx.globalCompositeOperation='source-over';
  ctx.globalAlpha=r.mix/410;
  ctx.fillRect(0,0,w,h);
  ctx.globalCompositeOperation='screen';
  for(const x of [w*.12,w*.87]){
    const g=ctx.createRadialGradient(x,235,0,x,235,320);
    g.addColorStop(0,r.light);
    g.addColorStop(1,r.light+'00');
    ctx.globalAlpha=r.glow/130;
    ctx.fillStyle=g;
    ctx.fillRect(0,0,w,h);
  }
  ctx.globalAlpha=1;
  ctx.globalCompositeOperation='source-over';
}
