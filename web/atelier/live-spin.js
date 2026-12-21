import {newRun} from '../src/engine.ts'
import {recruit,resolveSpin} from '../src/shop/rules.ts'
import {wheelFrame} from '../src/shop/model.ts'
import {unitSlot} from '../src/shop/wheel.ts'
import {playShopSpin,renderReels} from '../src/view/reels.ts'

// A repeatable shop transaction. Real events carry source, targets and every stat snapshot.
export function liveTeam(count){
 const run=newRun(801)
 const team=['spellblade','archer','wizard','lancer','fieldDrummer','archer','lancer']
 for(let i=0;i<count;i++){
  const u=recruit(run,team[i%team.length])
  if(u.kind==='wizard'||u.kind==='fieldDrummer')u.charge=1
  run.shop.board[i]=unitSlot(u)
 }
 return run
}
export function liveSpin(host,w,run){
 const previous=wheelFrame(run.shop.board,run.roster)
 const result=resolveSpin(run)
 const summary=document.querySelector('#spin-summary')
 summary.hidden=false
 summary.querySelector('ol').replaceChildren(...result.events.map(event=>{
  const li=document.createElement('li')
  li.textContent=event.text
  return li
 }))
 const drawn={board:result.drawn,stats:result.drawnStats}
 const message=document.querySelector('#spin-event')
 let initial=drawn
 let controller,raf,timer,paused=false,current=[],start=0,end=0,spin=false,events=result.events
 function cancel(){
  controller?.abort()
  clearTimeout(timer);cancelAnimationFrame(raf)
  current=[]
 }
 function stop(){
  cancel()
  renderReels(host,drawn)
  message.textContent='正式版联动 · 点击棋子单看一次激活'
  parent.timeline?.(0,0,true)
 }
 function clock(){
  const t=start+Math.max(0,...current.map(a=>a.currentTime||0))
  parent.timeline?.(Math.min(t,end),end,paused)
  if(!paused)raf=requestAnimationFrame(clock)
 }
 function runFrom(time=0,freeze=false){
  cancel()
  paused=freeze
  controller=new AbortController()
  const {signal}=controller
  const roll=spin?w.roll+3*w.stagger:0
  end=roll+events.length*w.duration
  const withSpin=time<roll
  const index=withSpin?0:Math.max(0,Math.min(events.length-1,Math.floor((time-roll)/w.duration)))
  start=withSpin?0:roll+index*w.duration
  const before=index?events[index-1].after:initial
  const last=events.at(-1).after
  const sample={...result,drawn:before.board,drawnStats:before.stats,events:events.slice(index),settled:last.board,settledStats:last.stats}
  let next=start,offset=time-start
  const phase=animations=>{
   current=animations
   start=next
   next+=Math.max(0,...animations.map(a=>a.effect.getTiming().duration))
   for(const a of animations){
    if(paused)a.pause()
    if(w.speed!==100)a.playbackRate=w.speed/100
    if(offset)a.currentTime=Math.min(offset,a.effect.getTiming().duration)
   }
   offset=0
  }
  if(withSpin)message.textContent='转动中…'
  playShopSpin(host,previous,sample,signal,e=>{message.textContent=e.text},{...w,skipReels:!withSpin,phase}).then(()=>{
   if(signal.aborted)return
   cancelAnimationFrame(raf)
   current=[]
   paused=true
   parent.timeline?.(end,end,true)
   if(w.loop)timer=setTimeout(()=>runFrom(),w.hold)
  })
  clock()
 }
 function play(rolling,source){
  spin=rolling
  const first=source?result.events.findIndex(e=>e.source===source):0
  initial=first>0?result.events[first-1].after:drawn
  events=source?result.events.filter(e=>e.source===source):result.events
  if(!events.length){
   stop()
   message.textContent='这次转动未触发此棋子的效果，请选择其他棋子。'
   return
  }
  runFrom()
 }
 host.onclick=e=>{
  const source=e.target.closest('[data-symbol]')?.dataset.symbol
  if(source)play(false,source)
 }
 stop()
 return {play,stop,close:cancel,control(name,value){
  if(name==='seek')return runFrom(value*end,true)
  if(!current.length)return runFrom()
  paused=!paused
  for(const animation of current)paused?animation.pause():animation.play()
  cancelAnimationFrame(raf);clock()
 }}
}
