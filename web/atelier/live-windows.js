// The existing flat preview frame isolates game CSS without starting a game,
// creating another WebGL context or reading any playtest state.
import '../src/tabletop/table.css'
import '../src/view/gilt.css'
import {newRun} from '../src/engine.ts'
import {paintBattleSettlement} from '../src/view/battle-settlement.ts'
import {renderFinale} from '../src/view/finale.ts'
import {searchPicker} from '../src/view/shop.ts'

const result={win:'胜利',loss:'落败',draw:'平局'}

function example(clip,state){
 const run=newRun(43)
 run.roster=clip.first.units.filter(u=>!u.side).map(u=>({
  id:u.id,kind:u.kind,personalName:u.personalName,tag:u.tag,
  gainedAttack:u.bonus,gainedHealth:u.healthBonus,startingArmor:u.shield
 }))
 run.stage=3
 run.results=['胜利','落败','胜利',result[state.result]]
 run.battle={...clip.first,roundRemovalReward:true}
 run.tagInventory.remove=1
 run.history=[clip.first]
 return run
}

function settlement(root,run,teams,state){
 root.innerHTML='<section id="battle-settlement" class="battle-settlement" aria-labelledby="battle-settlement-title"></section>'+
  '<div id="battle-feed" hidden></div><div id="battle-controls" hidden></div>'
 paintBattleSettlement(root,run,teams)
 const toggle=root.querySelector('.battle-stat-toggle')
 const tabs=[...root.querySelectorAll('.battle-stat-tabs button')]
 let syncing=false
 toggle.addEventListener('click',()=>{
  if(!syncing)state.act('screen',toggle.getAttribute('aria-expanded')==='true'?'stats':state.result)
 })
 const update=()=>{
  if(syncing)return
  const index=tabs.findIndex(b=>b.getAttribute('aria-selected')==='true')
  if(index>=0&&index!==state.metric)state.act('metric',index)
 }
 const list=root.querySelector('.battle-stat-tabs')
 list.addEventListener('click',update)
 list.addEventListener('keydown',update)
 root.querySelector('[data-act="replay"]').onclick=()=>state.act('replay')
 root.querySelector('[data-act="advance"]').onclick=()=>state.act('shop')
 return ()=>{
  syncing=true
  const stats=state.screen==='stats'
  if(stats!==(toggle.getAttribute('aria-expanded')==='true'))toggle.click()
  if(stats&&tabs[state.metric].getAttribute('aria-selected')!=='true')tabs[state.metric].click()
  syncing=false
 }
}

export function liveWindows(root){
 let lastClip,key,sync
 return (state,clip,choices,gilt=false)=>{
  const {screen}=state
  const view=screen==='stats'?state.result:screen
  if(lastClip!==clip||view!==key||gilt!==root.hasAttribute('data-gilt')){
   document.body.toggleAttribute('data-game',!gilt)
   root.toggleAttribute('data-gilt',gilt)
   root.replaceChildren()
   const run=example(clip,state)
   const end=view==='final'||view==='defeat'
   document.body.toggleAttribute('data-overlay',!end)
   root.toggleAttribute('data-table',!end)
   sync=null
   if(end){
    run.stage=8
    run.results=['胜利','落败','胜利','胜利','落败','胜利','胜利','胜利',view==='final'?'胜利':'落败']
    renderFinale(root,run)
    root.querySelector('[data-act="reset"]').onclick=()=>state.act('shop')
   }else if(choices){
    const dialog=searchPicker(run,{race:view==='tags'?'tag':'human',choices},gilt)
    root.append(dialog)
    const cards=[...dialog.querySelectorAll('[data-choice]')]
    cards.forEach((b,i)=>b.onclick=()=>state.act('choice',state.choice===i?-1:i))
    dialog.showModal()
    sync=()=>cards.forEach((b,i)=>b.setAttribute('aria-pressed',String(state.choice===i)))
   }else sync=settlement(root,run,clip.teams,state)
   lastClip=clip;key=view
  }
  sync?.()
 }
}
