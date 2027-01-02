import './table.css'
import preset from './plan.json'
import published from './mix.json'
import {overheadPass} from '../../atelier/mix/overhead.js'
import {proofPass,statStudy} from '../../atelier/mix/card-study.js'
import {battleView} from './staging.js'
import {deployed} from '../battle/unit-state.ts'
import {normalPass} from '../../atelier/mix/relight.js'
import sheet from '../../.generated/table.json'
import sheetURL from '../../.generated/table.png'
import {scene} from '../../atelier/table/sequence.js'
import {pages,walnut} from '../../atelier/table/surfaces.js'
import {parse,timeline,direction} from '../../atelier/table/arrival.js'
import {audience} from '../../atelier/table/audience.js'
import {createKeeper} from '../../atelier/table/keeper.js'
import {studioTools} from '../../atelier/table/implements.js'
import {grading} from '../../atelier/table/grading.js'
import {collection} from '../../atelier/table/collectibles.js'
import {opponentName} from '../mirror-lineups.ts'
import {cardsFor} from './model.js'
import {bindTable} from './shop.js'
import {tableHand} from './hand.js'
import {combat} from './combat.js'
import {spells} from '../data.ts'
import {tagIds} from '../magic-tags.ts'
import {spellArt,tagArt} from '../view/common.ts'
import {frozenShopSlots} from '../shop/rules.ts'

export async function loadArt(){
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
  try{await img.decode();icons[names[i]]=img}
  catch{console.warn('图标未能加载',names[i]);icons[names[i]]=document.createElement('canvas')}
 })])
 return {roster,frames,icons}
}

// Never block the shop on optional actor lighting. If the atlas or shader
// is unsupported the same 3D renderer keeps drawing the original models.
async function battleLight(){
 if(!published.lighting.mode||new URLSearchParams(location.search).get('standard')==='1')return null
 let timer
 try{
  return await Promise.race([
   normalPass(()=>published.lighting),
   new Promise(resolve=>{timer=setTimeout(()=>resolve(null),4000)})
  ])
 }catch{return null}finally{clearTimeout(timer)}
}

// The sound workshop uses the production atlas, lights, props and card printer.
export async function tableScene(canvas,viewport,invalidate=()=>{},workshop){
 const image=new Image()
 image.src=import.meta.env.BASE_URL+'keeper-study.png'
 // A slow portrait download must not keep the shop from opening.
 const atlas=pages(),kit=workshop?.kit??preset.kit
 if(workshop)Object.assign(atlas,workshop.graphics)
 else atlas.battlePass=proofPass(overheadPass)
 // Page 31 and the two pages beside the hand are occupied in full shops.
 // Isolate the pet, action glyphs and prices from the live card cache.
 atlas.props=Object.assign(document.createElement('canvas'),{width:1024,height:512,dirty:true})
 atlas.grade=grading({kit})
 const models=collection(atlas,null,{kit},invalidate)
 const studio={...studioTools(atlas),pet:models.pet}
 models.update()
 const keeper=image.decode().then(()=>createKeeper(atlas,image)).catch(()=>null)
 const [art,pass]=await Promise.all([loadArt(),workshop?workshop.normalPass:battleLight()])
 atlas.normalPass=pass
 const view=audience(scene(canvas,atlas,art,walnut()),viewport.querySelector('#visitor-name'),null,null,atlas,art,viewport)
 let original
 function refreshModels(){
  models.update()
  view.setKeeper(kit.rival?models.rig:original)
  invalidate()
 }
 if(kit.rival)view.setKeeper(models.rig)
 void keeper.then(value=>{
  original=value;models.setKeeper(value)
  if(!kit.rival)view.setKeeper(value)
  invalidate()
 })
 return {art,view,studio,kit,refreshModels}
}

export function fitCamera(plan,alias,width,height){
 const widen=Math.max(1,1.92*height/width)
 const expand=fov=>360/Math.PI*Math.atan(Math.tan(fov*Math.PI/360)*widen)
 return {...plan,alias:alias??plan.alias,fov:expand(plan.fov),portraitLens:expand(plan.portraitLens)}
}

// One WebGL context for the entire expedition, including replays and new runs.
export async function createTable(root,onError){
 const canvas=document.createElement('canvas'),hud=document.createElement('canvas')
 canvas.id='table-world';hud.id='table-hud'
 canvas.setAttribute('aria-hidden','true');hud.setAttribute('aria-hidden','true')
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false})
 if(!gl)throw Error('WebGL 2 unavailable')
 const viewport=document.createElement('div')
 viewport.id='table-overlay'
 viewport.innerHTML='<div id="inspect" role="tooltip" hidden></div><div id="visitor-name" hidden><i></i><strong></strong><div class="traits"></div></div>'
 const {art,view,studio,kit}=await tableScene(canvas,viewport)
 const plan=parse(JSON.stringify(preset))
 const {ready,delay}=timeline(plan)
 const battlePlan={...plan,...published.figures}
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
  let pose=plan
  if(arena){
   s.t=arena.tick(dt,bounds)
   s.cursor=ready+s.t
   viewport.classList.toggle('introducing',s.t<delay)
   pose=battleView(battlePlan,published.staging,s.openingCount,s.t,delay)
  }
  const p=fitCamera(pose,s.live.alias,width,height)
  const dpr=Math.min(devicePixelRatio||1,p.limit/Math.max(width,height))/p.pixel
  const w=Math.max(1,Math.round(width*dpr)),h=Math.max(1,Math.round(height*dpr))
  if(shop){
   s.cursor=reduce?ready:Math.min(ready,s.cursor+dt)
   shop.update(direction(p,s.cursor).view,bounds,dt)
  }
  if(s.t<p.burnTime)p.handStudy=tableHand(p,s,width/height)
  if(s.t<p.burnTime+p.move)p.statStudy=statStudy(published.presentation.sample,p.handStudy?.visible)
  view.render(p,s,clock,w,h)
 }
 function loop(ms){
  try{
   if(!document.hidden&&(!shop||ms-last>=32||s.fanMoving||s.handPulses?.size||s.chosen>=0||s.slides.size||s.spinAt>=0)){
    frame(ms);last=ms
   }
   raf=requestAnimationFrame(loop)
  }catch(error){fail(error)}
 }
 function close(){
  cancelAnimationFrame(raf)
  shop?.close();shop=undefined
  arena?.close();arena=undefined
  canvas.remove();viewport.remove();delete root.dataset.table
  stamp=0
 }
 function attach(run,type){
  close()
  root.dataset.table=type
  root.prepend(canvas,viewport)
  viewport.classList.remove('introducing')
  const live={exits:new Map(),lit:new Set(),revision:0,disabled:[],project:null}
  s={live,studio,kit,cursor:0,orbit:[plan.orbitYaw,plan.orbitPitch,plan.orbitZoom],money:run.gold,
   locked:false,chosen:-1,target:-1,fold:0,raised:[],spinAt:-1,t:0,spin:0,bump:0,slides:new Map()}
 }
 return {
  mountShop(run,gifts=[]){
   attach(run,'shop')
   root.querySelector('.hand-reopen').style.setProperty('--table-lip',plan.edge+'dvh')
   shop=bindTable(root,run,s,art.icons,view,reduce,gifts)
   frame(performance.now());raf=requestAnimationFrame(loop)
  },
  get hand(){return shop},
  mountBattle(run,state){
   const old=s
   attach(run,'battle')
   Object.assign(s,cardsFor(run,art.icons,frozenShopSlots(run)))
   // Keep the opening lens on resume and replay even after casualties.
   s.openingCount=(run.history[0]??state).units.filter(deployed).length
   s.live.alias=opponentName(run)
   s.live.party=state.units.filter(u=>u.side===1&&!u.temporary).map(u=>u.kind)
   s.money=0
   if(old){s.live.labels=old.live.labels.slice();s.live.labels[4]='0 金';s.live.disabled=old.live.disabled;s.fold=old.fold}
   canvas.after(hud)
   arena=combat(state,{...battlePlan,delay},canvas,hud,reduce)
   if(!published.presentation.draw.battle)s.live.handFX=()=>1
   s.live.battle=arena.draw
   frame(performance.now());raf=requestAnimationFrame(loop)
   return arena.approach
  },
  paintArena(...args){arena?.set(...args)},
  setArenaPlayback(...args){arena?.playback(...args)},
  closeArena:close
 }
}
