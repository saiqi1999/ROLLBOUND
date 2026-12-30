import cuts from './cuts.json' with {type:'json'}
import {effectSlices,effectSampleRate} from '../../src/audio/effect-slices.ts'

export const clips=Object.fromEntries(Object.entries(cuts).map(([id,range])=>[id,{file:'hits',range}]))
for(const lane of ['attackSwing','attackBow','attackCast']){
 effectSlices[lane].forEach((range,i)=>clips[lane+i]={file:'native',range})
}
export const blank=()=>({start:0,end:1,stretch:1,db:0,attack:0,release:0,drive:0,shape:0,curve:[[0,0],[.5,0],[1,0]]})
export const bounds={start:[0,1],end:[0,1],stretch:[.25,4],db:[-36,12],attack:[0,1],release:[0,1],drive:[0,8]}
export function checkEdits(edits={}){
 const valid=ok=>{if(!ok)throw Error('波形参数、剪辑范围或曲线无效')}
 valid(edits&&typeof edits==='object'&&!Array.isArray(edits))
 const result={}
 for(const [id,edit] of Object.entries(edits)){
  valid(Object.hasOwn(clips,id)&&edit)
  const out=result[id]=blank()
  for(const [k,[min,max]] of Object.entries(bounds)){
   valid(Number.isFinite(edit[k])&&edit[k]>=min&&edit[k]<=max)
   out[k]=edit[k]
  }
  if(edit.shape!==undefined){
   valid(Number.isInteger(edit.shape)&&edit.shape>=0&&edit.shape<=2)
   out.shape=edit.shape
  }
  valid(out.end-out.start>=.00999)
  const c=edit.curve
  valid(Array.isArray(c)&&c.length>=2&&c.length<=20)
  out.curve=c.map((point,i)=>{
   valid(Array.isArray(point)&&point.length===2&&point.every(Number.isFinite))
   const [x,y]=point
   valid((i?x-c[i-1][0]>=.00999:x===0)&&y>=-60&&y<=12)
   return [x,y]
  })
  valid(c.at(-1)[0]===1)
 }
 return result
}
export function slicePCM(buffer,id){
 const [start,n]=clips[id].range,rate=buffer.sampleRate/effectSampleRate
 return buffer.getChannelData(0).slice(Math.round(start*rate),Math.round((start+n)*rate))
}
export function gainAt(edit,t,i){
 const [x,y]=edit.curve[i],[u,v]=edit.curve[i+1]
 const db=y+(v-y)*(t-x)/(u-x)+edit.db
 const a=edit.attack?Math.min(1,t/edit.attack):1
 const b=edit.release?Math.min(1,(1-t)/edit.release):1
 return (db<=-60?0:10**(db/20))*a*b
}
// The plot, isolated audition, accents and live triggers all use this sampler.
// Stretch is tape speed, deliberately changing both pitch and duration.
export function shapeSample(x,drive,shape,norm){
 if(!drive)return x
 if(shape===0)return Math.tanh(x*drive)/norm
 const a=x*(1+drive)
 if(shape===1)return Math.min(1,Math.max(-1,a))
 // Triangle transfer, continuous across each fold.
 return 1-Math.abs(((a+1)%4+4)%4-2)
}
export function processPCM(raw,edit){
 if(!edit)return raw
 const first=Math.round(edit.start*raw.length),last=Math.round(edit.end*raw.length)-1
 const size=Math.max(2,Math.round((last-first+1)*edit.stretch))
 const out=new Float32Array(size),drive=edit.drive,norm=Math.tanh(drive)
 for(let k=0,i=0;k<size;k++){
  const t=k/(size-1),pos=first+t*(last-first),j=Math.floor(pos)
  while(t>edit.curve[i+1][0])i++
  const x=raw[j]+(raw[Math.min(last,j+1)]-raw[j])*(pos-j)
  out[k]=shapeSample(x,drive,edit.shape,norm)*gainAt(edit,t,i)
 }
 return out
}
