// Rounded silhouette plus a shallow bump from painted detail. One blank texel
// around each local height field prevents the adjacent frame leaking into it.
export function normalFrame(src,dst,stride,x,y,w=80,h=64){
 const row=w+2,len=row*(h+2)
 const dist=new Float32Array(len),height=new Float32Array(len)
 for(let j=1;j<=h;j++)for(let i=1;i<=w;i++){
  const k=j*row+i,o=((y+j-1)*stride+x+i-1)*4
  if(src[o+3]>=115){
   dist[k]=Math.min(1+Math.min(dist[k-1],dist[k-row]),1.414+Math.min(dist[k-row-1],dist[k-row+1]))
   height[k]=(.25*src[o]+.65*src[o+1]+.1*src[o+2])/255
  }
 }
 for(let j=h;j>=1;j--)for(let i=w;i>=1;i--){
  const k=j*row+i
  if(!dist[k])continue
  dist[k]=Math.min(dist[k],1+Math.min(dist[k+1],dist[k+row]),1.414+Math.min(dist[k+row-1],dist[k+row+1]))
  height[k]=3.4*(1-Math.exp(-dist[k]/3.2))+height[k]*.85
 }
 for(let j=1;j<=h;j++)for(let i=1;i<=w;i++){
  const k=j*row+i,o=((y+j-1)*stride+x+i-1)*4
  // Sobel slopes. Texture V runs down, tangent-space green runs up.
  const a=height[k-row-1]-height[k+row+1],b=height[k+row-1]-height[k-row+1]
  const dx=dist[k]?(a+b+2*(height[k-1]-height[k+1]))/8:0
  const dy=dist[k]?(b-a+2*(height[k+row]-height[k-row]))/8:0
  const z=127/Math.hypot(dx,dy,1)
  dst[o]=128+Math.round(z*dx);dst[o+1]=128+Math.round(z*dy)
  dst[o+2]=128+Math.round(z);dst[o+3]=255
 }
}
