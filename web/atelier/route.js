export function unpack(text,sceneCount,themeCount,propCount){
 const val=JSON.parse(text.slice(text.indexOf('{'),text.lastIndexOf('}')+1))
 const test=b=>{if(!b)throw Error('无效方案')}
 test(val.version==='RB1'&&Array.isArray(val.rounds)&&val.rounds.length===9)
 test(new Set(val.rounds.map(v=>v.scene)).size===9)
 function clean(raw,model){
  return Object.fromEntries(Object.entries(model).map(([k,v])=>{
   const t=raw[k]
   if(Array.isArray(v))test(Array.isArray(t))
   else if(typeof v==='number')test(Number.isInteger(t)&&t>=0&&t<=200)
   else if(typeof v==='boolean')test(typeof t==='boolean')
   else test(typeof t==='string'&&/^#[0-9a-f]{6}$/i.test(t))
   return [k,t]
  }))
 }
 const shape={scene:0,depth:0,speed:0,horizon:0,zoom:0,brightness:0,saturation:0,groundColor:'',groundMix:0,layer:[],
  theme:0,tint:'',light:'',mix:0,glow:0,ambient:0,sat:0,items:[]}
 return val.rounds.map(raw=>{
  const v=clean(raw,shape)
  test(v.scene<sceneCount&&v.theme<themeCount&&v.items.length<=40&&v.horizon>=20&&v.horizon<=85&&v.zoom>=100)
  v.layer=v.layer.map(n=>{test(n===null||Number.isInteger(n)&&n>=0&&n<=150);return n})
  v.items=v.items.map(o=>{const x=clean(o,{id:0,x:0,y:0,size:0,flip:false,opacity:0});test(x.id<propCount&&x.x<=100&&x.y<=100);return x})
  return v
 })
}
