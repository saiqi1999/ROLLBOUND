// Regenerate this independent workshop with "node atelier/table/build-press.mjs"
// from web/. The game and its bundler never import this entry or its shaders.
import {build} from 'esbuild'
import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../../',import.meta.url))
// Bind the preview to a private copy of the desktop renderer in memory. Fail
// loudly if a future change moves one of the four extension points.
const hooks={
 'light.js':[
  ['const fragment=`','const fragment=grade=>`'],
  [' // Soft shoulder for highlights'," ${grade?.material??''}\n // Soft shoulder for highlights"],
  ['const lens=`','const lens=grade=>`'],
  ['uniform float focus,dof,glow,vignette,exposure,bars;', "uniform float focus,dof,glow,vignette,exposure,bars;\n${grade?.shader??''}"],
  [' float depth=.1202405'," ${grade?'vec2 uv=samplePoint(gl_FragCoord.xy);':''}\n float depth=.1202405"],
  [' color=vec4(c,1.);'," ${grade?'c=gradeColor(c,gl_FragCoord.xy);':''}\n color=vec4(c,1.);"],
  ['program(vertex,fragment),post=program(screen,lens)','program(vertex,fragment(atlas.grade)),post=program(screen,lens(atlas.grade))'],
  ['  gl.drawArrays(gl.TRIANGLES,0,3)','  atlas.grade?.apply(gl,post.u,w,h)\n  gl.drawArrays(gl.TRIANGLES,0,3)']
 ],
 'geometry.js':[
  ['  reset(){',`  triangles(batch){
   if(count+batch.length>data.length){
    const next=new Float32Array(Math.max(data.length*2,count+batch.length))
    next.set(data);data=next
   }
   data.set(batch,count);count+=batch.length
  },
  reset(){`]
 ],
 'sequence.js':[
  ['  const live=s.live','  s.studio?.camera(cam,p,s)\n  const live=s.live']
 ],
 'stage.js':[
  ["  const id='b'+i,r=","  if(s.studio?.tool(m,p,s,t,i,fade))continue\n  const id='b'+i,r="],
  ['  const mouth=mimic(m,p,time,jaw,roll?Math.max(0,Math.sin((u-rt.swallowed)*22))*jaw:0,ease(t/.97))',`  const kick=roll?Math.max(0,Math.sin((u-rt.swallowed)*22))*jaw:0,away=ease(t/.97)
  const mouth=s.studio?.pet(m,p,time,jaw,kick,away)??mimic(m,p,time,jaw,kick,away)`],
  ['if(!s.watch&&t<p.burnTime)','if(!s.watch&&!s.closeUp&&t<p.burnTime)'],
  ["   const fade=fx?.type==='refresh'?ease(u/p.burnTime):ease(t/p.burnTime)","   const fade=s.studio?.hand(ctx,p,s,pose,i)??(fx?.type==='refresh'?ease(u/p.burnTime):ease(t/p.burnTime))"]
 ]
}
await build({
 absWorkingDir:root,entryPoints:['atelier/table/press.js'],outfile:'public/reliquary/desk.js',
 bundle:true,format:'esm',target:'es2022',minify:true,legalComments:'inline',
 define:{'import.meta.env.BASE_URL':'"./"'},
 plugins:[{name:'table-preview',setup(ctx){
  ctx.onLoad({filter:/\/atelier\/table\/(light|sequence|geometry|stage)\.js$/},async ({path})=>{
   let contents=await readFile(path,'utf8')
   for(const [needle,insert] of hooks[path.split('/').pop()]){
    if(contents.split(needle).length!==2)throw Error('Workshop hook moved in '+path+' at '+needle)
    contents=contents.replace(needle,()=>insert)
   }
   return {contents,loader:'js'}
  })
 }}]
})
