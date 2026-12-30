import {normalFrame} from "./table-normals.mjs";
import {PNG} from 'pngjs';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';

// A single, versioned sprite sheet for the table. Pack at build time so that
// phones need neither hundreds of requests nor per-frame canvas readbacks.
export async function writeTableAtlas(dir,manifest,sheets){
  const entries=Object.entries(manifest).filter(([name])=>name!=='fx');
  const count=entries.reduce((n,[,moves])=>n+Object.values(moves).reduce((a,b)=>a+b),0);
  const cols=Math.ceil(Math.sqrt(count*64/80)),width=cols*80,height=Math.ceil(count/cols)*64;
  if(Math.max(width,height)>4096)throw Error('Split the tabletop atlas before adding more sprites');
  const atlas=new PNG({width,height}),frames={};
  const normals=new PNG({width,height});
  let next=0;
  for(const [name,moves] of entries){
    const set=frames[name]={};
    for(const [move,n] of Object.entries(moves)){
      const sheet=PNG.sync.read(Buffer.from(sheets[name+'-'+move],'base64'));
      set[move]=[next,n];
      for(let i=0;i<n;i++,next++){
        const x=next%cols*80,y=Math.floor(next/cols)*64;
        PNG.bitblt(sheet,atlas,i*80,0,80,64,x,y);
        let left=80,right=0,top=64,bottom=0;
        for(let j=0;j<64;j++)for(let k=0;k<80;k++){
          const o=((y+j)*width+x+k)*4,d=atlas.data;
          // Drop the old baked floor shadow, as in the workshop.
          if(j>=46&&d[o]===83&&d[o+1]===69&&d[o+2]===69)d[o+3]=0;
          if(move==='idle'&&!i&&d[o+3]>153){
            left=Math.min(left,k);right=Math.max(right,k);top=Math.min(top,j);bottom=Math.max(bottom,j);
          }
        }
        normalFrame(atlas.data,normals.data,width,x,y);
        if(move==='idle'&&!i)set.bounds={mid:(left+right+1)/2,bottom:bottom+1,w:right+1-left,h:bottom+1-top};
      }
    }
  }
  await writeFile(path.join(dir,'table.png'),PNG.sync.write(atlas));
  await writeFile(path.join(dir,'table-normals.png'),PNG.sync.write(normals));
  await writeFile(path.join(dir,'table.json'),JSON.stringify({width,height,frames}));
}
