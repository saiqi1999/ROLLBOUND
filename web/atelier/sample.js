import {entranceDemo} from './entrance.js'
import '../src/style.css'
import '../src/view/game-theme.css'
import {liveWindows} from './live-windows.js'
import {liveSpin,liveTeam} from './live-spin.js'
import {newRun,startBattle} from '../src/engine.ts'
import {renderShop,shopRoster} from '../src/view/shop.ts'
import {recruit} from '../src/shop/rules.ts'
import {unitSlot} from '../src/shop/wheel.ts'
import {unitGrade,units,unitEffectText,spells} from '../src/data.ts'
import {magicTags} from '../src/magic-tags.ts'
import {art,tagArt,spellArt,sword,heart,tagBadge} from '../src/view/common.ts'
import {mountCamp,mountBackdrop} from '../src/view/scenery.ts'
import {renderBattle,paintBattle,renderResult} from '../src/view/battle.ts'
import {paintBattleSettlement} from '../src/view/battle-settlement.ts'
import {audioSettings} from '../src/view/audio-settings.ts'
import {rulesGuide} from '../src/view/rules-guide.ts'
import {formatStat} from '../src/health.ts'
import {team,defs,screens} from './options.js'
import {transport} from './motion.js'
import {offers,board,cards,stop,play,tagReview,emblem} from './pieces.js'
import {styleUI} from './windows.js'
import './pieces.css'
import './sample.css'

const q=s=>document.querySelector(s),root=q('#app')
let current,live,entry
const sampleTags=['shield','growth','double','lifesteal','team','lock']
function mock(scene,count,h){
 const r=newRun(801)
 r.stage=scene
 r.results=['胜利','失败','胜利','胜利','落败','胜利','胜利','胜利'].slice(0,scene)
 r.shop.offers=offers(h)
 for(let i=0;i<count;i++){
  const u=recruit(r,team[i%team.length],i===0?1732:i*3,i===0?828:i*4)
  if(i%3===0)u.tag=sampleTags[i/3%6]
  if(u.kind==='wizard')u.charge=1
  if(i===3)u.undeadAura=14
  if(i<16)r.shop.board[i]=unitSlot(u)
 }
 return r
}
function modal(id,r,p){
 const bodies={
  roster:()=>shopRoster(r),audio:()=>audioSettings(),rules:()=>rulesGuide(),
  unit:()=>art('wizard')+'<h3>法师 · 阿尔文</h3><p>人类　3 级　'+sword+' 12　'+heart+' 51</p><p class="unit-effect">'+unitEffectText('wizard',{spellCasts:4})+'</p><p>充能　1 / 1</p>',
  spell:()=>spellArt('fireball')+'<h3>火球术</h3><p>3 级法术 · 2 金</p><p>'+spells.fireball.text+'</p>',
  tag:()=>tagArt('sacrifice')+'<h3>血祭</h3><p>2 级标签 · 2 金</p><p>'+magicTags.sacrifice.text+'</p>',
  log:()=>'<ol><li>0.3 秒　无头骑士召唤 3 名亡灵。</li><li>1.2 秒　部落猎手命中敌方骷髅兵。</li><li>2.4 秒　圣殿骑士击败重甲兽人。</li></ol>'
 }
 if(id==='hover'||id==='tip'||id==='portrait'){
  root.insertAdjacentHTML('beforeend','<div class="floating '+id+'">'+(id==='hover'?bodies.unit():id==='tip'?'<b>连锁 · 法师</b><p>使相邻单位 +5/+15。</p>':'<strong>请横屏游玩</strong><p>将手机横过来继续远征</p>')+'</div>')
  return
 }
 const picker=id==='search'||id==='searchTag'
 if(!bodies[id]&&!picker)return
 const dialog=document.createElement('dialog')
 if(picker){
  const tags=id==='searchTag'
  dialog.className='search-picker'
  dialog.innerHTML='<h2>搜寻 · '+(tags?'标签':'兽人')+'</h2><p>选择一张加入队伍</p><div class="search-cards">'+(tags?['sacrifice','shield','growth']:['tuskBrawler','orc','firePot']).map((k,i)=>{
   const u=tags?magicTags[k]:units[k]
   return '<button data-choice="'+i+'"><span>'+(tags?u.grade:unitGrade(k))+' 级</span>'+(tags?tagArt(k):art(k))+'<strong>'+u.name+'</strong>'+(tags?'':'<b>'+sword+u.atk+'　'+heart+u.hp*3+'</b>')+'<span class="unit-effect">'+(tags?u.text:unitEffectText(k))+'</span></button>'
  }).join('')+'</div>'
  if(tags)dialog.querySelectorAll('.tag-icon').forEach((el,i)=>emblem(el,p.tags[['sacrifice','shield','growth'][i]]))
 }else{
  dialog.id='detail'
  dialog.innerHTML='<div id="dialog-inner"><h2>'+screens[id]+'</h2><div class="demo-body">'+bodies[id]()+'</div></div><button id="close">关闭</button>'
  if(id==='tag')emblem(dialog.querySelector('.tag-icon'),p.tags.sacrifice)
 }
 root.append(dialog)
 dialog.oncancel=e=>e.preventDefault()
 dialog.showModal()
 dialog.scrollTop=0
}
function battle(id,r){
 startBattle(r)
 renderBattle(root,r,false);paintBattle(root,r.battle)
 mountBackdrop(q('.arena-backdrop'),r.stage)
 q('#pause').textContent='暂停';q('#speed').textContent='1×'
 q('#message').textContent='无头骑士召唤了三名亡灵。'
 q('#arena-notice').hidden=true
 q('#arena').innerHTML=team.slice(0,12).map((k,i)=>'<div class="mini" style="left:'+(i<6?14+i*5:86-(i-6)*5)+'%;bottom:'+(4+i%3*8)+'%;--side:'+(i<6?1:-1)+';--health:'+(i<6?'#83ec71':'#f37278')+'">'+art(k)+'</div>').join('')
 if(!['stats','victory','defeat'].includes(id))return
 r.results.push(id==='defeat'?'落败':'胜利')
 r.history=[r.battle]
 paintBattleSettlement(root,r,[0,1].map(side=>r.battle.units.filter(u=>u.side===side).map((unit,i)=>({unit,damageDealt:3210-i*125,damageTaken:140+i*113,attacks:8+i}))))
 if(id==='stats'){q('.battle-stat-toggle').click();q('#battle-stat-damageDealt').click()}
}
function finale(r,e,loss){
 r.results=['胜利','落败','胜利','胜利','落败','胜利','胜利','胜利',loss?'落败':'胜利']
 r.stage=8;r.phase='end'
 if(!e.layout){renderResult(root,r);return}
 const members=Array.from({length:e.count},(_,i)=>({k:team[i%team.length],a:Math.round(4800/(i+1)),h:Math.round(11960/(i+1)),rank:i+1}))
 if(e.leader){
  const index=members.findIndex(m=>m.k===team[e.leader-1])
  if(index>=0)members[index].k=members[0].k
  members[0].k=team[e.leader-1]
 }
 const fmt=n=>e.compact?formatStat(n):n
 function figure(m,i){
  const row=i%e.rows,n=Math.ceil((members.length-row)/e.rows),j=Math.floor(i/e.rows)
  const pos=e.order===1?j:Math.floor(n/2)+(j%2?-1:1)*Math.ceil(j/2)
  const left=50+((pos+.5+(e.rows>1?(row%2?.21:-.21):0))/n-.5)*e.spacing
  const y=e.lift+row*48/e.rows
  const label=['',units[m.k].name,fmt(m.a)+' / '+fmt(m.h),'#'+m.rank][e.labels]
  return '<div class="member" style="left:'+left+'%;bottom:'+y+'%;z-index:'+(10-row)+';--factor:'+(e.size/100*(1-row*.09)*(i?1:1.25))+';--side:'+(left>50&&e.mirror?-1:1)+'">'+art(m.k)+(label?'<span>'+label+'</span>':'')+'</div>'
 }
 function tile(m,i){
  const a=fmt(m.a),h=fmt(m.h)
  const value=[sword+a+'　'+heart+h,a+' / '+h,'<b>'+a+'</b> <b>'+h+'</b>','攻击 '+a+'<br>生命 '+h,''][e.values]
  return '<div class="member-card">'+art(m.k)+(e.tags&&i%3===0?tagBadge(sampleTags[i/3%6]):'')+'<div>'+(e.names?'<strong>'+units[m.k].name+'</strong>':'')+'<div>'+value+'</div></div></div>'
 }
 const ordered=[...members]
 if(e.order===2){
  let j=0
  for(let row=0;row<e.rows;row++)for(let i=row;i<ordered.length;i+=e.rows)ordered[i]=members[j++]
 }
 root.innerHTML='<section class="ending" data-mode="'+e.layout+'" style="--split:'+e.height+'%;--cols:'+e.cols+';--numbers:'+e.font+'px"><div class="endhead"><h1></h1>'+
 (e.showScore?'<b>第 9 战　'+(loss?'6 胜 3 负':'7 胜 2 负')+'</b>':'')+'</div><div class="endbody">'+
 (e.layout===3?'':'<div class="photo"><div class="vista"></div>'+ordered.map(figure).join('')+'</div>')+
 (e.layout===4?'':'<div class="members">'+members.map(tile).join('')+'</div>')+'</div>'+
 '<div class="endfoot">'+(e.showReport?'<div class="track">'+r.results.map(v=>'<i class="'+(v==='胜利'?'won':'lost')+'">'+v[0]+'</i>').join('')+'</div>':'')+(e.showAgain?'<button class="primary">再来一局</button>':'')+'</div></section>'
 const title=q('.endhead h1');title.textContent=e.title
 title.style.cssText='color:'+e.color+';font-size:'+e.head+'px'
 if(q('.vista')){
  mountBackdrop(q('.vista'),e.scene)
  q('.vista').style.filter='brightness('+e.sky+'%)'
 }
}
function draw(p,s){
 live?.close();live=null
 entry?.close();entry=null
 const native=s.page==='wheel'&&(s.base||p.wheel.native)
 document.body.toggleAttribute('data-game',native||s.page==='entry'||s.page==='hand'&&s.base)
 stop();current=p;root.replaceChildren();root.removeAttribute("style");delete root.dataset.skin
 if(s.page==='entry'){entry=entranceDemo(root,p.entry,s.scene);return []}
 const id=s.page==='ui'?s.screen:''
 const r=native?liveTeam(p.wheel.density):mock(s.scene,s.page==='end'?p.end[s.outcome].count:p.wheel.density,p.hand)
 if(s.page==='end'&&s.base)r.roster.length=Math.min(12,r.roster.length)
 if(s.page==='tags'){tagReview(root,p,s);return []}
 if(s.page==='end'||['clear','loss'].includes(id)){
  const loss=s.page==='end'?s.outcome:id==='loss'?1:0
  finale(r,{...p.end[loss],...((s.base||id)?{layout:0}:{})},loss)
 }else if(['fight','log','victory','defeat','stats'].includes(id)){
  battle(id,r);modal(id,r,p)
 }else{
  renderShop(root,r);mountCamp(root,s.scene)
  q('.shop').toggleAttribute('data-hand-collapsed',s.page==='wheel'||!!id&&id!=='shop')
  q('#spin-event').textContent='连锁 · 法师使相邻棋子 +5/+15。'
  q('#spin-summary').hidden=false
  q('#spin-summary ol').innerHTML='<li>军鼓手 · 充能 1/1。</li><li>法师 · 相邻单位 +5/+15。</li><li>占星学家 · 搜寻标签。</li>'
  if(id==='enemy')q('.shop-details details').open=true
  if(id==='spin')q('#spin-summary').open=true
  if(native)live=liveSpin(q('#reels'),p.wheel,r)
  else if(!s.base){cards(r,p);board(p,r)}
  modal(id,r,p)
 }
 if(!native&&!s.base)for(const el of document.querySelectorAll('.tag-badge .tag-icon:not([data-variant])')){
  const k=Object.keys(magicTags).find(k=>magicTags[k].name===el.parentElement.textContent.trim())
  if(k)emblem(el,p.tags[k])
 }
 if(s.page==='wheel'&&p.wheel.loop&&!s.base)live?live.play(false):play(p.wheel,false)
 if(!s.base&&(s.page==='ui'||s.page==='end'))return styleUI(p,s)
 return []
}
window.preview={draw,action(name,value){
 if(entry)return entry.action(name,value)
 if(live){
  if(name==='pause'||name==='seek')return live.control(name,value)
  if(name==='stop')return live.stop()
  return live.play(name==='spin')
 }
 if(name==="pause" ||name==="seek")return transport(name,value)
 if(name==='fold')q('.shop')?.toggleAttribute('data-hand-collapsed')
 else if(name==='stop')stop()
 else play(current.wheel,name==='spin')
}}

// Shared by the live-interface option and the temporary online comparison.
if(new URLSearchParams(location.search).has('hud'))window.preview.windows=liveWindows(root)
