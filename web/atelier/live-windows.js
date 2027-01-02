// The existing flat preview frame isolates game CSS without starting a game,
// creating another WebGL context or reading any playtest state.
import '../src/tabletop/table.css'
import './gilt.css'
import {newRun} from '../src/engine.ts'
import {paintBattleSettlement} from '../src/view/battle-settlement.ts'
import {renderExpeditionProgress} from '../src/view/expedition-progress.ts'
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
   root.dataset.outcome=state.result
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
    if(gilt){
     root.dataset.outcome=view==='final'?'win':'loss'
     root.querySelector('.finale header').insertAdjacentHTML('beforeend',renderExpeditionProgress(run.results))
    }
    root.querySelector('[data-act="reset"]').onclick=()=>state.act('shop')
   }else if(choices){
    const dialog=searchPicker(run,{race:view==='tags'?'tag':'human',choices})
    root.append(dialog)
    const cards=[...dialog.querySelectorAll('[data-choice]')]
    cards.forEach((b,i)=>b.onclick=()=>state.act('choice',state.choice===i?-1:i))
    dialog.showModal()
    sync=()=>cards.forEach((b,i)=>b.setAttribute('aria-pressed',String(state.choice===i)))
   }else sync=settlement(root,run,clip.teams,state)
   if(gilt)decorate(root)
   lastClip=clip;key=view
  }
  sync?.()
 }
}

// Original engraved rules. The title stays selectable, with the game's
// semantic heading and accessible names preserved in every language.
function decorate(root){
 const title=root.querySelector('.battle-settlement-title,.finale h1,.search-picker h2')
 if(!title)return
 const rule=`<svg aria-hidden="true" viewBox="0 0 164 36" fill="currentColor">
  <path d="M0 18 101 16 120 18 101 20Z M38 13 90 11 113 14 89 13Z M45 23 95 22 77 25Z"/>
  <path fill="none" stroke="currentColor" d="M99 18 130 8 143 18 130 28Z M120 18 130 12 139 18 130 24Z"/>
  <path d="m130 3 2 12 9 3-9 3-2 12-2-12-9-3 9-3Z m21 11 8 4-8 4-6-4Z M88 5l4 2-4 2-5-2Z"/>
 </svg>`
 const text=document.createElement('span')
 text.textContent=title.textContent
 title.replaceChildren(text)
 title.classList.add('gilt-title')
 title.insertAdjacentHTML('afterbegin',rule)
 title.insertAdjacentHTML('beforeend',rule)
 const report=root.querySelector('.battle-result-card')
 if(!report)return
 report.insertAdjacentHTML('afterbegin','<div class="gilt-round">第 四 战</div>')
 const stats=root.querySelector('.battle-statistics')
 stats.insertAdjacentHTML('afterbegin','<div class="gilt-heading">战斗统计</div>')
}
