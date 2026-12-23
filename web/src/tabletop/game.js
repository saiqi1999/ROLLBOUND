import './table.css'
import preset from './plan.json'
import sheet from '../../.generated/table.json'
import sheetURL from '../../.generated/table.png'
import {scene} from '../../atelier/table/sequence.js'
import {pages,walnut} from '../../atelier/table/surfaces.js'
import {parse} from '../../atelier/table/plan.js'
import {cardsFor} from './model.js'
import {bindTable} from './shop.js'
import {combat} from './combat.js'
import {spells} from '../data.ts'
import {tagIds} from '../magic-tags.ts'
import {spellArt,tagArt} from '../view/common.ts'
import {frozenShopSlots} from '../shop/rules.ts'

async function loadArt(){
 const roster=new Image(),icons={},frames={}
 roster.src=sheetURL
 const {width,height}=sheet
 for(const [kind,set] of Object.entries(sheet.frames)){
  const frame=frames[kind]={bounds:set.bounds}
  for(const move of ['idle','walk','attack','death']){
   const [start,length]=set[move]
   frame[move]=Array.from({length},(_,i)=>{
    const x=(start+i)*80%width,y=Math.floor((start+i)*80/width)*64
    return [(x+.5)/width,(y+.5)/height,(x+79.5)/width,(y+63.5)/height]
   })
  }
 }
 const template=document.createElement('div')
 template.innerHTML=tagIds.map(k=>tagArt(k)).join('')+Object.keys(spells).map(k=>spellArt(k)).join('')
 const names=[...tagIds,...Object.keys(spells)]
 await Promise.all([roster.decode(),...[...template.children].map(async (img,i)=>{
  await img.decode();icons[names[i]]=img
 })])
 return {roster,frames,icons}
}

// One WebGL context for the entire expedition, including replays and new runs.
export async function createTable(root,onError){
 const canvas=document.createElement('canvas'),hud=document.createElement('canvas')
 canvas.id='table-world';hud.id='table-hud'
 canvas.setAttribute('aria-hidden','true');hud.setAttribute('aria-hidden','true')
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false})
 if(!gl)throw Error('WebGL 2 unavailable')
 const art=await loadArt()
 const view=scene(canvas,pages(),art,walnut())
 const plan=parse(JSON.stringify(preset))
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 let s,shop,arena,raf,stamp=0,clock=0,last=0,failed=false
 const fail=error=>{
  if(failed||!canvas.isConnected)return
  failed=true;close()
  onError(error)
 }
 canvas.addEventListener('webglcontextlost',()=>fail(new Error('WebGL context lost')))
 function frame(ms){
  const dt=stamp?Math.max(0,(ms-stamp)*.001):0
  stamp=ms;clock+=dt
  const bounds=canvas.getBoundingClientRect(),{width,height}=bounds
  if(!width||!height)return
  // Keep the brass controls in reach on narrow windows and tablets.
  const widen=Math.max(1,1.92*height/width)
  const p=widen===1?plan:{...plan,fov:360/Math.PI*Math.atan(Math.tan(plan.fov*Math.PI/360)*widen)}
  const dpr=Math.min(devicePixelRatio||1,p.limit/Math.max(width,height))/p.pixel
  const w=Math.max(1,Math.round(width*dpr)),h=Math.max(1,Math.round(height*dpr))
  if(shop)shop.update(p,bounds,clock,dt)
  if(arena)s.t=arena.tick(dt,bounds)
  view.render(p,s,clock,w,h)
 }
 function loop(ms){
  try{
   if(!document.hidden&&(!shop||ms-last>=32||s.chosen>=0||s.slides.size||s.spinAt>=0)){
    frame(ms);last=ms
   }
   raf=requestAnimationFrame(loop)
  }catch(error){fail(error)}
 }
 function close(){
  cancelAnimationFrame(raf)
  shop?.close();shop=undefined
  arena?.close();arena=undefined
  canvas.remove();delete root.dataset.table
  stamp=0
 }
 function attach(run,type){
  close()
  root.dataset.table=type
  root.prepend(canvas)
  const live={lit:new Set(),revision:0,disabled:[],project:null}
  s={live,orbit:[plan.orbitYaw,plan.orbitPitch,plan.orbitZoom],money:run.gold,
   locked:false,chosen:-1,target:-1,fold:0,raised:[],spinAt:-1,t:0,spin:0,bump:0,slides:new Map()}
 }
 return {
  mountShop(run){
   attach(run,'shop')
   shop=bindTable(root,run,s,art.icons,view,reduce)
   frame(performance.now());raf=requestAnimationFrame(loop)
  },
  get hand(){return shop},
  mountBattle(run,state){
   const old=s
   attach(run,'battle')
   Object.assign(s,cardsFor(run,art.icons,frozenShopSlots(run)))
   s.live.cards=[...s.slots.filter(Boolean),...s.handCards]
   if(old){s.live.labels=old.live.labels;s.live.disabled=old.live.disabled;s.fold=old.fold}
   canvas.after(hud)
   arena=combat(state,plan,canvas,hud,reduce)
   s.live.battle=arena.draw
   frame(performance.now());raf=requestAnimationFrame(loop)
   return arena.approach
  },
  paintArena(...args){arena?.set(...args)},
  setArenaPlayback(...args){arena?.playback(...args)},
  closeArena:close
 }
}
