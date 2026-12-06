import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {crc32,deflateSync} from 'node:zlib';
import path from 'node:path';
import {PNG} from 'pngjs';
const root=fileURLToPath(new URL('../../Assets/Game/Art/Characters(100x100 split)/',import.meta.url));
const dest=fileURLToPath(new URL('../public/art/',import.meta.url));
const bundled=fileURLToPath(new URL('../.generated/',import.meta.url));
await mkdir(dest,{recursive:true});
await mkdir(bundled,{recursive:true});
const names={
  guard:'Knight',archer:'Archer',medic:'Priest',king:'Necromancer',page:'Skeleton',orc:'Orc',bone:'Skeleton Archer',
  soldier:'Soldier',swordsman:'Swordsman',axeman:'Armored Axeman',lancer:'Lancer',templar:'Knight Templar',wizard:'Wizard',
  armoredOrc:'Armored Orc',slime:'Slime',orcRider:'Orc rider',armoredSkeleton:'Armored Skeleton',bat:'Bat',
  greatswordSkeleton:'Greatsword Skeleton',eliteOrc:'Elite Orc',werebear:'Werebear',werewolf:'Werewolf',
  warlock:'Warlock',felSquire:'Black Knight_A',felGuard:'Black Knight_B',felKnight:'Black Knight_C',flameGolem:'Flame Golem',
  hellbat:'Hellbat',hellhound:'Hellhound',demonArcher:'Demon_B',demonImp:'Demon_A',
  tauren:'Minotaur',
};
const felUnits=new Set(['warlock','felSquire','felGuard','felKnight']);
const warlockRobe=new Map([
  [0x321717,0x2f193c],[0x52122f,0x492060],[0x6e1d33,0x662984],
  [0x8e2b34,0x80389b],[0x972f34,0x8f47b2],[0xa6483a,0xa35bbf],
  [0x44373d,0x45364f],[0x5b4b53,0x60486e],[0x7b6a6b,0x826192],[0x8d8080,0x9b7bb0],
]);

function applyFelPalette(png,id){
  for(let index=0;index<png.data.length;index+=4){
    const [r,g,b,a]=png.data.subarray(index,index+4);
    if(!a)continue;
    const robe=id==='warlock'?warlockRobe.get(r<<16|g<<8|b):undefined;
    if(robe!==undefined){
      png.data[index]=robe>>16;
      png.data[index+1]=(robe>>8)&255;
      png.data[index+2]=robe&255;
      continue;
    }
    // Remap warm accents while retaining neutral outlines, metal, and ground shadows.
    if(r-g<16||r-b<16||g>r*.89)continue;
    png.data[index]=Math.round(r*.23+g*.58);
    png.data[index+1]=Math.min(255,Math.round(r*.94+g*.15));
    png.data[index+2]=Math.round(r*.24+g*.21+b*.18);
  }
}

function pngChunk(type,payload){
  const chunk=Buffer.alloc(payload.length+12);
  chunk.writeUInt32BE(payload.length);
  chunk.write(type,4,4,'ascii');
  payload.copy(chunk,8);
  chunk.writeUInt32BE(crc32(chunk.subarray(4,-4)),chunk.length-4);
  return chunk;
}

function animatedPortrait(frames,restMs){
  const {width,height}=frames[0];
  const header=Buffer.alloc(13);
  header.writeUInt32BE(width);
  header.writeUInt32BE(height,4);
  header[8]=8;
  header[9]=6; // RGBA
  const control=Buffer.alloc(8);
  control.writeUInt32BE(frames.length); // A zero play count loops indefinitely.
  const chunks=[Buffer.from([137,80,78,71,13,10,26,10]),pngChunk('IHDR',header),pngChunk('acTL',control)];
  const stride=width*4;
  let sequence=0;
  for(const [index,frame] of frames.entries()){
    const info=Buffer.alloc(26);
    info.writeUInt32BE(sequence++);
    info.writeUInt32BE(width,4);
    info.writeUInt32BE(height,8);
    info.writeUInt16BE(index===0?restMs:115,20);
    info.writeUInt16BE(1000,22);
    chunks.push(pngChunk('fcTL',info));

    const scanlines=Buffer.alloc((stride+1)*height);
    for(let y=0;y<height;y++)frame.data.copy(scanlines,y*(stride+1)+1,y*stride,(y+1)*stride);
    const pixels=deflateSync(scanlines);
    if(index===0)chunks.push(pngChunk('IDAT',pixels));
    else{
      const numbered=Buffer.alloc(4);
      numbered.writeUInt32BE(sequence++);
      chunks.push(pngChunk('fdAT',Buffer.concat([numbered,pixels])));
    }
  }
  return Buffer.concat([...chunks,pngChunk('IEND',Buffer.alloc(0))]);
}

const manifest={};
const battleSheets={};
const arenaHeadRows={};
async function writeBattleSheet(key,bytes){
  battleSheets[key]=bytes.toString('base64');
  await writeFile(path.join(dest,key+'.png'),bytes);
}

function headRow(sheet,frameWidth){
  const margin=Math.floor(frameWidth/3);
  for(let y=0;y<sheet.height;y++){
    for(let start=0;start<sheet.width;start+=frameWidth){
      let opaque=0;
      for(let x=start+margin;x<start+frameWidth-margin;x++){
        opaque=sheet.data[(y*sheet.width+x)*4+3]>127?opaque+1:0;
        if(opaque>=4)return y;
      }
    }
  }
  return 32;
}

for(const [order,[id,name]] of Object.entries(names).entries()){
  manifest[id]={};
  const flying=id==='bat'||id==='hellbat';
  const idle=flying?'Flying':'Idle';
  const walk=flying?'Flying':['lancer','templar'].includes(id)?'Walk01':'Walk';
  const attack=id==='warlock'?'Attack02':['medic','bone'].includes(id)?'Attack':'Attack01';
  for(const [move,suffix] of Object.entries({idle,walk,attack,death:id==='king'?'DEATH':'Death'})){
    const src=PNG.sync.read(await readFile(path.join(root,name,name+' with shadows',name+'_'+suffix+'.png')));
    if(src.height!==100||src.width%100)throw Error('Invalid sheet: '+name+' '+move);
    if(felUnits.has(id))applyFelPalette(src,id);
    const count=src.width/100, frame=80;
    const sheet=new PNG({width:frame*count,height:64});
    for(let i=0;i<count;i++)PNG.bitblt(src,sheet,100*i+10,6,80,64,i*frame,0);
    await writeBattleSheet(id+'-'+move,PNG.sync.write(sheet));
    manifest[id][move]=count;
    // Use one head position across the idle and walking frames.
    if(move==='idle'||move==='walk')arenaHeadRows[id]=Math.min(arenaHeadRows[id]??sheet.height,headRow(sheet,frame));
    if(move==='idle'){
      const height=id==='lancer'||id==='felSquire'?44:36;
      const left=id==='felKnight'||id==='tauren'?35:id==='greatswordSkeleton'?24:30;
      const badges=Array.from({length:count},(_,index)=>{
        const badge=new PNG({width:40,height});
        PNG.bitblt(src,badge,index*100+left,62-height,40,height,0,0);
        return badge;
      });
      await writeFile(path.join(dest,id+'.png'),PNG.sync.write(badges[0]));
      const restMs=3800+order*431%3100;
      await writeFile(path.join(dest,id+'-portrait.png'),animatedPortrait(badges,restMs));
    }
  }
}
const healFxPath=new URL('../../Assets/Game/Art/Magic(Projectile)/Priest_Heal_effect.png',import.meta.url);
const healFx=PNG.sync.read(await readFile(healFxPath));
if(healFx.height!==100||healFx.width%100)throw Error('Invalid heal effects sheet');
manifest.fx={empower:healFx.width/100};

// Shift the original greens to warm red while retaining each pixel's alpha.
for(let i=0;i<healFx.data.length;i+=4){
  const red=healFx.data[i],green=healFx.data[i+1],blue=healFx.data[i+2];
  healFx.data[i]=Math.max(red,green,blue);
  healFx.data[i+1]=Math.round(red*.48);
  healFx.data[i+2]=Math.round(blue*.49);
}
await writeBattleSheet('fx-empower',PNG.sync.write(healFx));
const fireball=await readFile(new URL('../../Assets/Game/Art/Magic(Projectile)/Wizard_Attack02_Effect.png',import.meta.url));
const fireballSheet=PNG.sync.read(fireball);
const {width,height}=fireballSheet;
if(height!==100||width%100)throw Error('Invalid fireball effects sheet');
manifest.fx.fireball=width/100;
await writeBattleSheet('fx-fireball',fireball);

const recruitFx=PNG.sync.read(await readFile(new URL('../../Assets/Game/Art/Magic(Projectile)/Necromancer_Sumon_Effect.png',import.meta.url)));
if(recruitFx.height!==100||recruitFx.width%100)throw Error('Invalid summoning effect sheet');
for(let i=0;i<recruitFx.data.length;i+=4){
  if(!recruitFx.data[i+3])continue;
  const green=recruitFx.data[i+1];
  recruitFx.data[i]=Math.min(255,Math.round(green*1.08+10));
  recruitFx.data[i+1]=Math.round(green*.91);
  recruitFx.data[i+2]=Math.round(recruitFx.data[i+2]*.54);
}

// Match the other spell badges with a 20×20 backdrop and an original frame.
const recruitBadge=new PNG({width:40,height:36});
for(let y=14;y<34;y++){
  for(let x=10;x<30;x++)recruitBadge.data.set([74,60,34,255],(y*40+x)*4);
}
const circle={x:336,y:50,width:32,height:13};
for(let y=0;y<7;y++){
  for(let x=0;x<18;x++){
    const sourceX=circle.x+Math.floor((x+.5)*circle.width/18);
    const sourceY=circle.y+Math.floor((y+.5)*circle.height/7);
    const start=(sourceY*recruitFx.width+sourceX)*4;
    if(recruitFx.data[start+3])recruitBadge.data.set(recruitFx.data.subarray(start,start+4),((y+20)*40+x+11)*4);
  }
}
await writeFile(path.join(dest,'spell-recruit.png'),PNG.sync.write(recruitBadge));
await writeFile(path.join(dest,'frames.json'),JSON.stringify(manifest));
await writeFile(path.join(bundled,'arena-sprites.ts'),
  'export const arenaSprites: Record<string,string> = '+JSON.stringify(battleSheets)+';\n'+
  'export const arenaHeadRows: Record<string,number> = '+JSON.stringify(arenaHeadRows)+';\n');
