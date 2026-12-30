import type {TableView} from './tabletop/game.js';
import {entryPlayer,illuminate} from './view/entry.ts';
import {mountCamp,mountBackdrop} from './view/scenery.ts';
import './style.css';
import './view/shop-hints.css';
import {bindShopHints} from './view/shop-hints.ts';
import {renderFinale} from './view/finale.ts';
import './view/game-theme.css';
import {battleSoundCues} from './audio/battle-sounds.ts';
import {advanceShopMusic,bindGameAudio,effectVoiceLimit,playSound,stopEffects} from './audio/mixer.ts';
import {afterNextPaint,ARENA_ART_WAIT_MS,COMBAT_TICK_MS,yieldToBrowser} from './timing.ts';
import {playbackFrames,type PlaybackFrame} from './playback.ts';
import {countHumans,LAMP_CAPACITY,chargeLimit,DEMON_PACT_GAIN,DEMON_PACT_INITIAL_STRENGTH,encounters,hasRace,races,REFRESH_COST,spells,unitEffectText,unitGrade,units,WEREWOLF_RECRUIT_GAIN,WEREWOLF_RECRUIT_GOLD,type Kind,type SpellKind,type UnitEffectContext} from './data.ts';
import {advance,commitBattleWindow,newRun,simulateBattleWindow,startBattle,type Run} from './engine.ts';
import type {Battle,BattleWindow} from './battle/model.ts';
import {ARENA_APPROACH_MS} from './battle/presentation.ts';
import {replayBattleWindow} from './battle/resolve.ts';
import {computeSettlement} from './battle/settlement-client.ts';
import {summarizeBattleStatistics,tallyBattleEvents,type BattleTotals} from './battle/statistics.ts';
import {formatStat,scaledHealth,statGain} from './health.ts';
import {magicTags,tagCount,tagIds,type AppliedTag,type TagId} from './magic-tags.ts';
import {isMirrorRound,mirrorLineup,mirrorRounds,needsMirrorLineups,saveMissingMirrorLineups,type MirrorBundle} from './mirror-lineups.ts';
import {unitStats,wheelFrame} from './shop/model.ts';
import {buy,chooseSearch,canSpin,frozenShopSlots,refreshShop,resolveSpin,spinCost,toggleShopFreeze} from './shop/rules.ts';
import {applyMagicTag,buyAndApplyMagicTag} from './shop/tags.ts';
import {shopReservations} from './shop/wheel.ts';
import {loadRun,saveRun} from './save.ts';
import {unitNames} from './unit-names.ts';
import {flushLineupLogs,lineupLogging,queueLineup,startLineupLog} from './lineup-client.ts';
import {approvePlaytestBatch,downloadPlaytestArchive,loadMirrors,playtestEnabled,uploadFinishedPlaytest} from './playtest-client.ts';
import {recordPlaytestBattle} from './playtest-run.ts';
import {art,tagArt,fullscreenLabel,spellArt,unitTags,sword,heart} from './view/common.ts';
import {audioSettings,bindAudioSettings,paintAudioButtons} from './view/audio-settings.ts';
import {playShopSpin} from './view/reels.ts';
import {paintShopBoard,paintShopControls,paintShopFight,paintShopGold,paintShopOpponent,paintSpinSummary,renderShop,shopRoster,showShopSpend} from './view/shop.ts';
import {bindShopHand,type HandCard,type HandTarget} from './view/shop-hand.ts';
import {slimeRemovalBenefit,tagDetails} from './view/tags.ts';
import {paintBattle,renderBattle,renderResult} from './view/battle.ts';
import {paintBattleSettlement} from './view/battle-settlement.ts';
import {tutorialRun,prepareLesson,lessonStep} from './tutorial.ts';
import {lessonHeader,coach,lessonResult} from './view/tutorial.ts';
import {bindTooltips} from './view/tooltip.ts';
import type * as Arena from './arena.ts';

const app=document.querySelector<HTMLElement>('#app')!;
const dialog=document.querySelector<HTMLDialogElement>('#detail')!;
const portraitPhone=window.matchMedia('(orientation: portrait) and (pointer: coarse) and (max-width: 600px)');
const dismissTooltip=bindTooltips();
bindAudioSettings(dialog);
const getSeed=()=>crypto.getRandomValues(new Uint32Array(1))[0];
const loaded=loadRun();
let teaching=new URL(location.href).searchParams.get('tutorial')==='1';
let run:Run=teaching?tutorialRun():loaded??newRun(getSeed());
let spinController:AbortController|undefined;
const fightDelayMs=1250;
let fightConfirmation:AbortController|undefined;
let table:TableView|undefined;
let arena:typeof Arena|TableView|undefined,arenaReady=false,arenaToken=0,arenaWait=0;
let timer=0,startedAt=0,remaining=0,paused=false,speed=1;
let frames:PlaybackFrame[]=[],frameIndex=0,pending:BattleWindow|undefined,playbackStart:Battle|undefined;
let replayIndex:number|undefined,resumeAfterDialog=false;
let settlingBattle=false;
let battleTotals:BattleTotals|undefined=run.phase==='battle'&&!run.history.length?new Map():undefined;
const mirrorLoads=new WeakMap<Run,Promise<void>>();
const shopHints=bindShopHints(app,loaded,()=>run.phase==='shop'&&!teaching&&!spinController&&!fightConfirmation);
const entryFX=entryPlayer(app);
const clearShopHand=bindShopHand(app,playHandCard,face=>{
  const info=face.parentElement?.querySelector<HTMLButtonElement>('.hand-info');
  return info?cardDetails(info):undefined;
},entryFX,undefined,()=>table?.hand);
portraitPhone.addEventListener('change',()=>{
  clearShopHand();
  cancelFightConfirmation();
  if(run.phase!=='battle'&&replayIndex===undefined)return;
  arena?.setArenaPlayback(speed,paused||portraitPhone.matches);
  if(portraitPhone.matches){
    stopTimer();
    stopEffects('battle');
  }else schedule();
});

if(playtestEnabled&&!teaching){
  const tools=document.querySelector<HTMLElement>('#playtest-tools')!;
  const button=tools.querySelector<HTMLButtonElement>('#playtest-export')!;
  const status=tools.querySelector('#playtest-export-status')!;
  tools.hidden=false;
  button.addEventListener('click',async()=>{
    button.disabled=true;
    status.textContent='正在导出…';
    try{
      await downloadPlaytestArchive();
      status.textContent='已开始下载。';
    }catch{
      status.textContent='导出失败，请稍后重试。';
    }finally{
      button.disabled=false;
    }
  });

  const approve=tools.querySelector<HTMLButtonElement>('#playtest-approve')!;
  const approvalStatus=tools.querySelector('#playtest-approve-status')!;
  approve.addEventListener('click',async()=>{
    approve.disabled=true;
    approvalStatus.textContent='正在写入认可名单…';
    try{
      const {runs,lineups,rounds}=await approvePlaytestBatch();
      const counts=Object.entries(rounds).map(([round,count])=>'第 '+round+' 战 '+count+' 个').join('、');
      approvalStatus.textContent='已替换认可池 · '+runs+' 局，共 '+lineups+' 个认可阵容（'+counts+'）。';
      void prepareMirrors();
    }catch{
      approvalStatus.textContent='写入未确认，请稍后重试。';
      approve.disabled=false;
    }
  });
}

function flushPlaytestRun(){
  if(teaching)return;
  void uploadFinishedPlaytest(run,uploaded=>{if(run===uploaded)saveRun(uploaded);});
}

function save(){
  if(teaching)return;
  if(playtestEnabled)recordPlaytestBattle(run);
  const stored=saveRun(run);
  document.querySelector('#save-status')!.textContent=stored?'':'浏览器未能保存，本局进度仅在当前标签页有效。';
  if(run.battle&&(run.history.length===0||run.results[run.stage]))queueLineup(run);
  flushPlaytestRun();
}

function paintMirrorStatus(){
  if(teaching||!playtestEnabled)return;
  const status=document.querySelector('#playtest-mirror-status')!;
  const ready=mirrorRounds.filter(round=>mirrorLineup(run,round-1));
  status.textContent=mirrorLoads.has(run)?'正在获取线上影子对手…':
    ready.length?'已获取线上影子对手 · 第 '+ready.join('、')+' 战':'暂未获取到线上影子对手。';
}

function prepareMirrors(){
  if(teaching)return;
  const current=run;
  if(!playtestEnabled||current.phase!=='shop'||!needsMirrorLineups(current))return;
  const pending=mirrorLoads.get(current);
  if(pending)return pending;
  const download=loadMirrors();
  if(!download)return;
  const applyBundle=(bundle:MirrorBundle|undefined)=>{
    if(!bundle||current!==run||current.phase==='end')return;
    const nextRound=current.stage+(current.phase==='shop'?1:2);
    if(!saveMissingMirrorLineups(current,bundle,nextRound))return;
    saveRun(run);
    paintShopOpponent(app,run);
  };
  const load=download.then(applyBundle).finally(()=>{
    mirrorLoads.delete(current);
    if(current===run)paintMirrorStatus();
  });
  mirrorLoads.set(current,load);
  paintMirrorStatus();
  return load;
}

function launchBattle(){
  if(!startBattle(run))return false;
  shopHints.learn('fight');
  battleTotals=new Map();
  if(!teaching)startLineupLog(run,lineupLogging||playtestEnabled);
  paused=false;
  save();
  render();
  playSound('fight');
  return true;
}

function cancelFightConfirmation(announce=false){
  if(!fightConfirmation)return;
  fightConfirmation.abort();
  fightConfirmation=undefined;
  shopHints.restart();
  const button=app.querySelector<HTMLButtonElement>('[data-act="fight"]');
  if(!button||run.phase!=='shop')return;
  delete button.dataset.fightStage;
  button.removeAttribute('aria-describedby');
  paintShopFight(app,run,!!spinController);
  if(announce)shopNotice('已取消开战。');
}

function confirmFight(button:HTMLButtonElement){
  if(fightConfirmation){cancelFightConfirmation(true);return;}
  const current=run;
  const stage=current.stage;
  const confirmation=fightConfirmation=new AbortController();
  const download=isMirrorRound(stage+1)&&!mirrorLineup(current)?prepareMirrors():undefined;
  clearShopHand();
  button.dataset.fightStage='countdown';
  button.style.setProperty('--fight-delay',fightDelayMs+'ms');
  button.setAttribute('aria-describedby','spin-event');
  paintShopFight(app,run);
  shopNotice('即将开战，再点开战或操作商店可取消。');
  playSound('confirm');
  const timeout=window.setTimeout(async()=>{
    if(download&&!mirrorLineup(current)){
      button.dataset.fightStage='matching';
      paintShopFight(app,run);
      shopNotice('正在匹配影子对手…');
      await download.catch(()=>{});
    }
    if(confirmation.signal.aborted||run!==current||run.stage!==stage||run.phase!=='shop')return;
    cancelFightConfirmation();
    if(!spinController)launchBattle();
  },fightDelayMs);
  confirmation.signal.addEventListener('abort',()=>window.clearTimeout(timeout),{once:true});
}

function modal(title:string,html:string){
  dismissTooltip();
  if(!dialog.open){
    resumeAfterDialog=(replayIndex!==undefined||run.phase==='battle')&&!paused;
    if(resumeAfterDialog)togglePause();
  }
  const inner=dialog.querySelector<HTMLElement>('#dialog-inner')!;
  inner.innerHTML='<h2 id="detail-title">'+title+'</h2>'+html;
  dialog.setAttribute('aria-labelledby','detail-title');
  if(!dialog.open)dialog.showModal();
  inner.scrollTop=0;
  playSound('confirm');
}

async function toggleFullscreen(button:HTMLButtonElement){
  const page=document.documentElement;
  if(!document.fullscreenElement&&(!document.fullscreenEnabled||typeof page.requestFullscreen!=='function')){
    modal('全屏游玩','<p>当前浏览器无法将网页切到全屏。可以在系统浏览器打开游戏，或在 iPhone 的 Safari 分享菜单中选择「添加到主屏幕」，开启「作为网页 App 打开」。</p>');
    return;
  }
  button.disabled=true;
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await page.requestFullscreen({navigationUI:'hide'});
  }catch{
    modal('全屏游玩','<p>浏览器未能切换全屏。请再点一次，或在系统浏览器打开游戏后重试。</p>');
  }finally{
    button.disabled=false;
  }
}

document.addEventListener('fullscreenchange',()=>{
  const button=app.querySelector<HTMLElement>('[data-act="fullscreen"]');
  if(button){
    button.textContent=fullscreenLabel();
    button.dataset.tooltip=document.fullscreenElement?'退出全屏，返回普通网页。':'全屏显示游戏，腾出更多画面空间。';
  }
});

dialog.querySelector('#close')!.addEventListener('click',()=>{
  dialog.close();
  playSound('confirm');
});
dialog.addEventListener('close',()=>{
  if(resumeAfterDialog&&paused&&(replayIndex!==undefined||run.phase==='battle'))togglePause();
  resumeAfterDialog=false;
});

function unitEffectMarkup(kind:Kind,context?:UnitEffectContext){
  const text=unitEffectText(kind,context);
  return text?'<p class="unit-effect">'+text+'</p>':'';
}

function auraDetails(total?:number){
  return total?'<p>受尖啸幽魂光环影响　攻击力 +'+formatStat(total)+'</p>':'';
}

function unitDetails(button:HTMLButtonElement,kind:Kind){
  const unit=run.roster.find(piece=>piece.id===button.dataset.unitId);
  const offer=button.dataset.detailOffer===undefined?undefined:run.shop.offers[Number(button.dataset.detailOffer)];
  const preview=offer?.type==='unit'?offer.identity:undefined;
  const personalName=unit?.personalName??preview?.personalName??button.dataset.personalName;
  const stats=unit?unitStats(unit):undefined;
  const attack=stats?.attack??Number(button.dataset.attack??units[kind].atk);
  const health=stats?scaledHealth(stats.health):Number(button.dataset.health??scaledHealth(units[kind].hp));
  return {title:unitNames({kind,personalName}).label,html:art(kind)+unitTags(kind)+'<p>'+unitGrade(kind)+' 级　攻击 '+formatStat(attack)+'　生命 '+formatStat(health)+'</p>'+
    unitEffectMarkup(kind,{
      otherHumans:countHumans(run.roster,unit),spellCasts:run.spellCasts,sacrifices:run.sacrifices,necromancerSacrifices:unit?.necromancerSacrifices,spellbladeActivations:unit?.spellbladeActivations,
      fleshImpTagCopied:unit?.fleshImpTagCopyStage===run.stage,
    })+
    auraDetails(unit?.undeadAura??Number(button.dataset.undeadAura))+
    (kind==='soulWarden'&&unit?'<p>灯中 '+(unit.lamp?.length??0)+'/'+LAMP_CAPACITY+'　'+(unit.lamp??[]).map(s=>unitNames(s).label).join('、')+'</p>':'')+
    (chargeLimit(kind)?'<p>当前充能 '+(unit?.charge??0)+'/'+chargeLimit(kind)+'，充满后的下一次激活释放并归零。</p>':'')+
    (unit?.startingArmor?'<p>初始护甲 '+unit.startingArmor+'</p>':'')+
    (unit?.tag?'<h3>'+magicTags[unit.tag].name+'标签</h3>'+tagDetails(unit.tag):'')};
}

function cardDetails(button:HTMLButtonElement){
  if(button.dataset.kind)return unitDetails(button,button.dataset.kind as Kind);
  if(button.dataset.spell){
    const kind=button.dataset.spell as SpellKind;
    const spell=spells[kind];
    if(kind==='demonPact'){
      const strength=Number(button.dataset.spellStrength??DEMON_PACT_INITIAL_STRENGTH);
      const gain=strength*DEMON_PACT_GAIN;
      return {title:spell.name,html:spellArt(kind)+'<p>强度 '+formatStat(strength)+'　攻击 +'+formatStat(gain)+'　生命 +'+
        formatStat(scaledHealth(gain))+'</p><p>'+spell.text+'</p>'};
    }
    return {title:spell.name,html:spellArt(kind)+'<p>'+spell.grade+' 级法术。'+spell.text+'</p><p>转动轮盘抽到此法术时释放并消耗。</p>'};
  }
  if(button.dataset.tagInfo){
    const tag=button.dataset.tagInfo as TagId;
    return {title:magicTags[tag].name+'标签',html:tagDetails(tag)+'<p>拖到轮盘上的棋子使用。商店标签在松手时扣费。</p>'};
  }
}

function showCardDetails(button:HTMLButtonElement){
  const details=cardDetails(button);
  if(!details)return false;
  const back=dialog.contains(button)?'<button type="button" data-act="roster" data-tooltip="返回完整队伍和待用法术列表。">返回阵容</button>':'';
  modal(details.title,details.html+back);
  return true;
}

dialog.addEventListener('click',event=>{
  const button=(event.target as Element).closest<HTMLButtonElement>('button');
  if(button?.dataset.act==='roster')modal('我的阵容',shopRoster(run));
  else if(button)showCardDetails(button);
});

document.addEventListener('unit-info',((event:CustomEvent)=>{
  const unit=event.detail as {
    kind:Kind;side:0|1;hp:number;maxHp:number;atk:number;shield:number;
    temporary?:true;tag?:AppliedTag;cloneOf?:string;personalName?:string;necromancerSacrifices?:number;undeadAura?:number;spellbladeActivations?:number;
  };
  const effectContext=unit.side===0?
    {otherHumans:Math.max(0,countHumans(run.roster)-1),spellCasts:run.spellCasts,sacrifices:run.sacrifices,necromancerSacrifices:unit.necromancerSacrifices,spellbladeActivations:unit.spellbladeActivations,inBattle:true}:{inBattle:true,otherHumans:Math.max(0,countHumans(run.battle?.units.filter(u=>u.side===1&&!u.temporary)??[])-1)};
  modal(unitNames(unit).label+(unit.cloneOf?'（分身）':''),art(unit.kind)+unitTags(unit.kind,unit.temporary)+
    '<p>攻击 '+formatStat(unit.atk)+'　生命 '+formatStat(unit.hp)+'/'+formatStat(unit.maxHp)+'　护甲 '+formatStat(unit.shield)+'</p>'+
    unitEffectMarkup(unit.kind,effectContext)+auraDetails(unit.undeadAura)+(unit.tag?'<h3>'+magicTags[unit.tag].name+'标签</h3>'+tagDetails(unit.tag):''));
}) as EventListener);

function showSearch(){
  const search=run.shop.searches?.[0];
  if(!search||run.phase!=='shop')return;
  clearShopHand();
  dismissTooltip();
  const picker=document.createElement('dialog');
  picker.className='search-picker';
  picker.setAttribute('aria-labelledby','search-title');
  picker.innerHTML='<h2 id="search-title">搜寻 · '+(search.race==='tag'?'标签':races[search.race])+'</h2>'+
    '<p>'+(search.race==='tag'?'选择一枚标签加入手牌':'选择一名棋子免费加入队伍')+'</p><div class="search-cards">'+
    (search.race==='tag'?search.choices.map((tag,index)=>{
      const item=magicTags[tag];
      return '<button type="button" data-choice="'+index+'"><span>'+item.grade+' 级</span>'+
        tagArt(tag)+'<strong>'+item.name+'</strong><span class="unit-effect">'+item.text+'</span></button>';
    }):search.choices.map((kind,index)=>{
      const unit=units[kind];
      return '<button type="button" data-choice="'+index+'"><span>'+unitGrade(kind)+' 级</span>'+
        art(kind)+ '<strong>'+unit.name+'</strong><b>'+sword+unit.atk+'　'+heart+scaledHealth(unit.hp)+'</b>'+
        '<span class="unit-effect">'+unitEffectText(kind,{otherHumans:countHumans(run.roster),spellCasts:run.spellCasts,sacrifices:run.sacrifices})+'</span></button>';
    })).join('')+'</div>';
  picker.addEventListener('cancel',event=>event.preventDefault());
  picker.addEventListener('click',event=>{
    const button=(event.target as Element).closest<HTMLButtonElement>('[data-choice]');
    if(!button||search!==run.shop.searches?.[0])return;
    const unit=chooseSearch(run,Number(button.dataset.choice));
    if(!unit)return;
    save();
    picker.close();
    picker.remove();
    paintShopBoard(app,run);
    paintShopControls(app,run);
    shopNotice('搜寻 · '+('tagId' in unit?magicTags[unit.tagId].name+'标签已加入手牌。':unitNames(unit).label+'已加入队伍。'));
    playSound('recruit');
    showSearch();
  });
  document.body.append(picker);
  picker.showModal();
}

async function spinShop(){
  if(!canSpin(run))return;
  const cost=spinCost(run.shop.paidSpins);
  const controller=spinController=new AbortController();
  const host=app.querySelector<HTMLElement>('#reels')!;
  const message=app.querySelector('#spin-event')!;
  clearShopHand();
  entryFX.stop();
  host.setAttribute('aria-busy','true');
  paintShopControls(app,run,'spinning');
  if(teaching)coach(app,run,true);
  paintShopGold(app,run.gold-cost);
  message.textContent='转动中…';
  try{
    if(table?.hand)await table.hand.fold();else await afterNextPaint();
    const previous=wheelFrame(run.shop.board,run.roster,[...shopReservations(run).keys()]);
    const result=resolveSpin(run);
    if(!result)return;
    shopHints.learn('spin');
    save();
    shopSpend(cost,.76);
    if(table?.hand){
      await table.hand.play(result,controller.signal,event=>{message.textContent=event.text;});
      paintShopBoard(app,run);
    }else{
      await playShopSpin(host,previous,result,controller.signal,event=>{message.textContent=event.text;});
    }
  }catch(error){
    console.error('Unable to play the shop reels',error);
    paintShopBoard(app,run);
  }finally{
    spinController=undefined;
    if(host.isConnected){
      host.removeAttribute('aria-busy');
      paintShopControls(app,run);
      if(teaching)coach(app,run);
      paintSpinSummary(app,run);
      table?.hand?.finish();
      shopHints.restart();
      showSearch();
      const spin=app.querySelector<HTMLElement>('[data-act="spin"]:enabled');
      if(document.activeElement===document.body)spin?.focus({preventScroll:true});
    }
  }
}

function currentFrame(){return frames[frameIndex-1];}
function currentState(){return currentFrame()?.state??playbackStart??run.battle!;}
function paintControls(){
  arena?.setArenaPlayback(speed,paused||portraitPhone.matches);
  const pause=app.querySelector<HTMLElement>('#pause')!;
  pause.textContent=paused?'继续':'暂停';
  pause.dataset.tooltip=paused?'继续播放当前战斗画面。':'暂停播放，方便查看当前战况。';
  const speedButton=app.querySelector<HTMLElement>('#speed')!;
  speedButton.textContent=speed+'×';
  speedButton.dataset.tooltip='调整战斗播放速度，在 1×、2× 和 4× 之间切换。';
}
function paint(){
  paintBattle(app,currentState(),currentFrame(),replayIndex!==undefined);
  paintControls();
  arena?.paintArena(currentState(),currentFrame(),speed,paused||portraitPhone.matches);
}
function stopTimer(){
  if(!timer)return;
  window.clearTimeout(timer);
  timer=0;
  remaining=Math.max(0,remaining-(performance.now()-startedAt)*speed);
}
function schedule(reset=false){
  if(reset){
    stopTimer();
    remaining=currentFrame()?.duration??0;
  }
  if(!arenaReady||paused||portraitPhone.matches||timer)return;
  startedAt=performance.now();
  timer=window.setTimeout(()=>{
    timer=0;
    remaining=0;
    tick();
  },remaining/speed);
}

function prepareWindow(){
  if(replayIndex!==undefined){
    const start=run.history[replayIndex];
    const end=run.history[replayIndex+1]??run.battle!;
    playbackStart=start;
    pending=replayBattleWindow(start,end);
  }else{
    playbackStart=run.battle!;
    pending=simulateBattleWindow(playbackStart);
  }
  frames=playbackFrames(pending);
  frameIndex=0;
}

function commitWindow(window:BattleWindow){
  if(!commitBattleWindow(run,window))return false;
  if(battleTotals)tallyBattleEvents(battleTotals,window.events);
  return true;
}

function tick(){
  const replaying=replayIndex!==undefined;
  while(replayIndex!==undefined||run.phase==='battle'){
    if(!pending)prepareWindow();
    if(frameIndex<frames.length){
      const before=currentState();
      frameIndex++;
      paint();
      for(const {sound,delayMs=0,...options} of battleSoundCues(before,currentFrame()!,effectVoiceLimit)){
        playSound(sound,{...options,delayMs:delayMs/speed});
      }
      schedule(true);
      return;
    }
    const finished=pending!;
    pending=undefined;
    playbackStart=undefined;
    frames=[];
    frameIndex=0;
    if(replayIndex!==undefined){
      replayIndex++;
      if(replayIndex<run.history.length)continue;
      break;
    }
    commitWindow(finished);
    save();
  }
  finishPlayback(false,!replaying);
}

function togglePause(){
  paused=!paused;
  if(paused){
    stopTimer();
    stopEffects('battle');
  }else schedule();
  paintControls();
}

function clearPlayback(){
  stopTimer();
  replayIndex=undefined;
  pending=undefined;
  playbackStart=undefined;
  frames=[];
  frameIndex=0;
  remaining=0;
}

function leaveBattle(){
  stopEffects('battle');
  clearPlayback();
  window.clearTimeout(arenaWait);
  arenaWait=0;
  arenaReady=false;
  arenaToken++;
  arena?.closeArena();
  arena=undefined;
}

function hasBattleSettlement(run:Run){
  return run.battle!==null&&run.phase==='result';
}

function finishPlayback(snap=false,announce=false){
  if(!hasBattleSettlement(run)){
    leaveBattle();
    render();
    return;
  }
  clearPlayback();
  paused=true;
  const battle=run.battle!;
  paintBattle(app,battle,undefined,false);
  if(snap)arena?.paintArena(battle,undefined,speed,true);
  else arena?.setArenaPlayback(speed,true);
  if(teaching)lessonResult(app,run.stage===1,!!loaded);
  else paintBattleSettlement(app,run,battleTotals?summarizeBattleStatistics(battle,battleTotals):undefined,announce);
  if(snap||announce)stopEffects('battle');
  if(announce){
    const result=run.results.at(-1);
    if(result==='胜利')playSound('win');
    else if(result==='落败'||result==='平局')playSound('loss',{gain:result==='平局' ? .62 : 1});
  }
}

async function fastFinish(){
  if(replayIndex!==undefined){finishPlayback(true);return;}
  if(settlingBattle||run.phase!=='battle')return;
  settlingBattle=true;
  stopEffects('battle');
  paused=true;
  stopTimer();
  paintControls();
  const buttons=app.querySelectorAll<HTMLButtonElement>('#battle-controls button');
  for(const button of buttons)button.disabled=true;
  app.querySelector('#phase')!.textContent='快速结算';
  app.querySelector('#message')!.textContent='正在结算剩余战斗…';
  try{
    await afterNextPaint();
    let deadline=performance.now()+12;
    let canUseWorker=true;
    while(run.phase==='battle'){
      const window=pending??simulateBattleWindow(run.battle!,{captureFrames:false});
      if(!commitWindow(window))break;
      pending=undefined;
      if(run.phase==='battle'&&performance.now()>=deadline){
        if(canUseWorker){
          canUseWorker=false;
          const result=await computeSettlement({type:'finish',battle:run.battle!}).catch(()=>undefined);
          if(result?.type==='finish'){
            for(const completed of result.windows)if(!commitWindow(completed))break;
            break;
          }
        }
        await yieldToBrowser();
        deadline=performance.now()+12;
      }
    }
    save();
    finishPlayback(true,true);
  }finally{
    settlingBattle=false;
    for(const button of buttons)button.disabled=false;
  }
}

function mountBattle(){
  const token=++arenaToken;
  arenaReady=false;
  const host=renderBattle(app,run,replayIndex!==undefined);
  if(teaching)lessonHeader(app,run);

  window.scrollTo(0,0);
  const notice=app.querySelector<HTMLElement>('#arena-notice')!;
  const ready=(message?:string)=>{
    if(token!==arenaToken)return;
    window.clearTimeout(arenaWait);
    arenaWait=0;
    notice.hidden=message===undefined;
    if(message)notice.textContent=message;
    if(arenaReady)return;
    arenaReady=true;
    if(!message&&!currentState().openingResolved&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      remaining=ARENA_APPROACH_MS;
    }
    schedule();
  };
  if(table){
    try{
      const approach=table.mountBattle(run,currentState());
      arena=table;
      notice.hidden=true;
      remaining=approach;
      arenaReady=true;
      paint();
      schedule();
      return;
    }catch(error){
      table.closeArena();table=undefined;arena=undefined;
      console.warn('Table unavailable',error);
    }
  }
  const backdrop=mountBackdrop(app.querySelector<HTMLElement>('.arena-backdrop')!,run.stage);
  arenaWait=window.setTimeout(()=>ready('画面仍在加载，战斗继续进行。'),ARENA_ART_WAIT_MS);
  void import('./arena.ts').then(module=>{
    if(token!==arenaToken)return;
    arena=module;
    module.mountArena(host,currentState(),ready,backdrop);
    module.paintArena(currentState(),currentFrame(),speed,paused||portraitPhone.matches);
  }).catch(error=>{
    if(token!==arenaToken)return;
    console.error('Unable to load the battle arena',error);
    arena?.closeArena();
    arena=undefined;
    ready('战斗画面暂不可用，仍可查看战报。');
  });
  paint();
}

function render(gifts:TagId[]=[]){
  shopHints.restart();
  dismissTooltip();
  cancelFightConfirmation();
  clearShopHand();
  entryFX.stop();
  if(run.phase==='shop'){
    renderShop(app,run);
    if(teaching){lessonHeader(app,run);coach(app,run);}
    if(table){
      try{table.mountShop(run,gifts);}
      catch(error){table.closeArena();table=undefined;console.warn('Table unavailable',error);}
    }
    if(!table){
      illuminate(app);mountCamp(app,run.stage);
      if(gifts.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        requestAnimationFrame(()=>gifts.forEach((tag,i)=>{
          const node=app.querySelector<HTMLElement>('.hand-card[data-card-type="held-tag"] [data-hand-tag="'+tag+'"]');
          if(!node)return;
          const r=node.getBoundingClientRect();
          const x=innerWidth/2-r.left-r.width/2,y=innerHeight/2-r.top-r.height/2;
          const center='translate('+x+'px,'+y+'px) ';
          node.animate([{transform:center+'scale(.2)',opacity:0},{transform:center+'scale(1.5)',offset:.18,opacity:1},
            {transform:center+'scale(1.4)',offset:.52},{transform:'translate(0,0) scale(1)'}],
            {duration:1000,delay:i*340,easing:'ease-in-out'});
        }));
      }
    }
    showSearch();
  }else if(run.phase==='battle'){
    mountBattle();
  }else if(hasBattleSettlement(run)){
    paused=true;
    mountBattle();
    finishPlayback();
  }else if(run.phase==='end')renderFinale(app,run);
  else renderResult(app,run);
  paintMirrorStatus();
}

function shopNotice(message:string){
  app.querySelector('#spin-event')!.textContent=message;
}

function shopSpend(amount:number,gain=1){
  if(amount<=0)return;
  showShopSpend(app,amount);
  playSound('spend',{gain});
}

function playHandCard(card:HandCard,target:HandTarget){
  if(run.phase!=='shop'||spinController)return;
  cancelFightConfirmation();
  const focused=app.contains(document.activeElement);
  const applied=card.type==='offer'?buyFromHand(card.index,table||card.kind==='spell'?target.slot:undefined):markFromHand(card,target.unitId);
  if(focused&&document.activeElement===document.body){
    const next=app.querySelector<HTMLElement>('.hand-face:enabled')??
      app.querySelector<HTMLElement>('[data-act="refresh"]:enabled')??app.querySelector<HTMLElement>('[data-act="roster"]');
    next?.focus({preventScroll:true});
  }
  return applied;
}

function buyFromHand(index:number,slot?:number){
  const offer=run.shop.offers[index];
  if(!offer||offer.type==='tag')return;
  const kind=offer.type==='unit'?offer.kinds[0]:undefined;
  const priorCount=run.roster.length;
  const priorTags={...run.tagInventory};
  const priorSpells=run.spells.length;
  const priorGold=run.gold;
  if(!buy(run,index,slot))return;
  if(kind)shopHints.learn('buy');
  save();
  paintShopBoard(app,run);
  paintShopControls(app,run);
  if(teaching)coach(app,run);
  if(kind)playSound('recruit');
  shopSpend(offer.price);
  const newSpells=run.spells.slice(priorSpells);
  if(offer.type==='spell'){
    const visible=run.shop.board.some(symbol=>symbol?.id===newSpells[0].id);
    shopNotice(offer.title+(visible?'已上盘，转动轮盘抽到时释放。':'已加入待抽取法术，暂无可用格。'));
    return true;
  }
  const bonusSpells=hasRace(offer.kinds[0],'human')?newSpells.filter(spell=>spell.kind==='surge').length:0;
  const pacts=newSpells.filter(spell=>spell.kind==='demonPact').length;
  const recruits=run.roster.slice(priorCount);
  const onWheel=recruits.filter(unit=>run.shop.board.some(slot=>slot?.id===unit.id)).length;
  const placement=onWheel===recruits.length?'已上盘':onWheel===0?'暂无可用格，已加入阵容':
    onWheel+' 名上盘，'+(recruits.length-onWheel)+' 名加入阵容';
  const rewardGold=run.gold-priorGold+offer.price;
  const growth=rewardGold?' · 狼人触发 '+rewardGold/WEREWOLF_RECRUIT_GOLD+' 次，永久 '+
    statGain(WEREWOLF_RECRUIT_GAIN,WEREWOLF_RECRUIT_GAIN)+'，共获得 '+rewardGold+' 金':'';
  const rewardTags=tagIds.flatMap(tag=>{
    const count=tagCount(run.tagInventory,tag)-tagCount(priorTags,tag);
    return count>0?[magicTags[tag].name+'标签'+(count>1?' ×'+count:'')]:[];
  });
  const extras=(kind==='bat'?'，获得'+spells[run.spells.at(-1)!.kind].name:'')+
    (pacts?'，获得'+spells.demonPact.name+' ×'+pacts:'')+
    (bonusSpells?'，获得'+spells.surge.name+' ×'+bonusSpells:'')+
    (rewardTags.length?'，获得'+rewardTags.join('、'):'');
  shopNotice('已招募 '+recruits.map(unit=>unitNames(unit).label).join('、')+extras+' · '+placement+growth+'。');
  return true;
}

function markFromHand(card:Extract<HandCard,{type:'tag'}>,id?:string){
  const {tag,offerIndex}=card;
  if(!run.shop.board.some(slot=>slot?.type==='unit'&&slot.id===id))return;
  const unit=run.roster.find(unit=>unit.id===id);
  if(!unit)return;
  const previousSpells=run.spells.length;
  const previousStrength=run.demonPactStrength??DEMON_PACT_INITIAL_STRENGTH;
  const name=unitNames(unit).label;
  const result=offerIndex===undefined?applyMagicTag(run,unit.id,tag):buyAndApplyMagicTag(run,offerIndex,unit.id);
  if(!result.ok){
    if(result.reason==='alreadyApplied')shopNotice(unitNames(unit).label+'已经贴有这枚标签。');
    return;
  }
  save();
  paintShopBoard(app,run);
  paintShopControls(app,run);
  playSound('tag');
  if(offerIndex!==undefined)shopSpend(run.shop.offers[offerIndex].price);
  const message=result.mutated?name+'异变为 '+unitNames(unit).label+'。':
    tag==='sacrifice'?'已献祭 '+name+'。'+(result.transfer?
      unitNames(result.transfer.receiver).label+' 获得 '+statGain(result.transfer.attack,result.transfer.health)+'。':'没有相邻兽人，未转移属性。')+
      (unit.kind==='firePot'?'获得 1 枚麦达斯炸弹标签。':'')+(unit.kind==='slime'&&run.roster.length?slimeRemovalBenefit:''):
    result.removedCount?'麦达斯炸弹移除 '+result.removedCount+' 名棋子，获得 '+result.goldGained+' 金。':
    result.removed?'已移除 '+name+(result.goldGained?'，获得 '+result.goldGained+' 金。':'。')+
    (unit.kind==='slime'&&run.roster.length?slimeRemovalBenefit:''):
    name+'已贴上'+magicTags[tag].name+'标签。'+(tag==='lock'?'已预留所在格。':'')+
    (result.previous?'原有'+magicTags[result.previous].name+'标签已覆盖。':'');
  const pacts=run.spells.length-previousSpells;
  const strength=(run.demonPactStrength??DEMON_PACT_INITIAL_STRENGTH)-previousStrength;
  const reward=(pacts?'获得 '+pacts+' 张恶魔契约。':'')+(strength?'恶魔契约强度 +'+strength+'。':'')+
    (result.rangerReward?(result.removed?'森林游侠额外获得 2 金。':'森林游侠获得 +3 攻击力和 2 金。'):'')+
    (result.copiedTag?'获得 1 枚'+magicTags[result.copiedTag].name+'标签。':'');
  shopNotice((offerIndex===undefined?'':'已扣 '+run.shop.offers[offerIndex].price+' 金。')+message+reward);
  return true;
}

function cancelFightForOtherAction(event:Event){
  if(fightConfirmation&&event.target instanceof Element&&!event.target.closest('[data-act="fight"]')){
    cancelFightConfirmation(true);
  }
}
document.addEventListener('pointerdown',cancelFightForOtherAction,true);
document.addEventListener('click',cancelFightForOtherAction,true);

app.addEventListener('click',event=>{
  const button=(event.target as HTMLElement).closest<HTMLButtonElement>('button');
  if(!button||button.disabled)return;
  const action=button.dataset.act;
  if(action==='fullscreen'){
    void toggleFullscreen(button);
    return;
  }
  if(action==='audio'){
    modal('声音设置',audioSettings());
    return;
  }
  if(teaching&&run.phase==='shop'){
    if(action==='refresh'||action==='freeze'||action==='reset')return;
    if(action==='fight'&&!['stats','linked'].includes(lessonStep(run)))return;
    if(action==='spin'&&lessonStep(run)!=='spin')return;
  }
  if(spinController){
    if(action==='skip-spin'){
      spinController.abort();
      stopEffects('reels');
    }
    return;
  }
  if(settlingBattle)return;
  if(showCardDetails(button))return;

  switch(action){
    case 'tutorial':
    case 'leave-lesson':{
      const url=new URL(location.href);
      if(teaching)url.searchParams.delete('tutorial');
      else url.searchParams.set('tutorial','1');
      location.replace(url.href);
      break;
    }
    case 'graduate':{
      if(!teaching||run.phase!=='result'||run.stage!==1)break;
      leaveBattle();
      const url=new URL(location.href);
      url.searchParams.delete('tutorial');
      history.replaceState(null,'',url);
      teaching=false;
      speed=1;
      run=newRun(getSeed());
      save();
      render();
      void prepareMirrors();
      break;
    }
    case 'roster':modal('我的阵容',shopRoster(run));break;
    case 'spin':void spinShop();break;
    case 'freeze':
      if(toggleShopFreeze(run)){
        const frozen=frozenShopSlots(run).length>0;
        save();
        clearShopHand();
        paintShopControls(app,run,frozen?'freeze':'normal');
        playSound(frozen?'freeze':'confirm');
        shopNotice(frozen?'商品已冻结，将保留到下回合首次刷新。':'商品已解冻。');
      }
      break;
    case 'refresh':
      if(refreshShop(run)){
        const keepFocus=document.activeElement===button;
        save();
        clearShopHand();
        paintShopControls(app,run,'refresh');
        table?.hand?.refresh();
        paintSpinSummary(app,run);
        playSound('refresh',{gain:.62});
        shopSpend(REFRESH_COST);
        if(keepFocus&&button.disabled)app.querySelector<HTMLElement>('[data-act="freeze"]')?.focus({preventScroll:true});
      }
      break;
    case 'fight':confirmFight(button);break;
    case 'pause':togglePause();break;
    case 'step':paused=true;stopTimer();stopEffects('battle');tick();break;
    case 'speed':stopTimer();speed=speed===1?2:speed===2?4:1;paintControls();schedule();break;
    case 'skip':void fastFinish();break;
    case 'advance':{
      const gifts=run.battle?.tagRewards?.slice()??[];
      leaveBattle();
      advance(run);
      if(teaching)prepareLesson(run);
      if(run.phase==='shop')advanceShopMusic();
      save();
      render(gifts);
      void prepareMirrors();
      break;
    }
    case 'reset':run=newRun(getSeed());save();render();void prepareMirrors();break;
    case 'log':{
      const current=pending&&replayIndex===undefined?
        pending.events.slice(0,currentFrame()?.until??0).filter(entry=>entry.phase!=='移动').map(entry=>
          (entry.tick*COMBAT_TICK_MS/1000).toFixed(1)+' 秒 · '+entry.text):[];
      const lines=[...run.log,...current];
      modal('战报',lines.length?'<ol>'+lines.map(line=>'<li>'+line+'</li>').join('')+'</ol>':'<p>双方正在列阵。</p>');
      break;
    }
    case 'replay':{
      if(!run.history.length)break;
      const start=Number(app.querySelector<HTMLSelectElement>('#review-window')?.value??0);
      leaveBattle();
      replayIndex=start;
      prepareWindow();
      paused=false;
      mountBattle();
      break;
    }
  }
});

document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&fightConfirmation)cancelFightConfirmation(true);
  if(settlingBattle||dialog.open||(replayIndex===undefined&&run.phase!=='battle')||['BUTTON','SELECT'].includes((event.target as HTMLElement).tagName))return;
  if(event.code==='Space'){event.preventDefault();togglePause();}
  if(event.code==='ArrowRight'&&paused){event.preventDefault();stopEffects('battle');tick();}
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)cancelFightConfirmation();
  if(document.hidden&&(run.phase==='battle'||replayIndex!==undefined)&&!paused)togglePause();
  if(!document.hidden){
    void flushLineupLogs();
    flushPlaytestRun();
  }
});

window.addEventListener('online',()=>{
  void flushLineupLogs();
  flushPlaytestRun();
  void prepareMirrors();
});
function recoverTable(error:unknown){
  console.warn('Switching to the flat view',error);
  if(arena===table){stopTimer();arena=undefined;arenaReady=false;}
  table=undefined;
  if(spinController){
    spinController.abort();
    illuminate(app);
    mountCamp(app,run.stage);
  }else if(replayIndex!==undefined)mountBattle();
  else render();
}

async function boot(){
  app.innerHTML='<p role="status" class="table-loading">正在布置远征桌…</p>';
  let timeout=0;
  try{
    const setup=import('./tabletop/game.js').then(module=>module.createTable(app,recoverTable));
    table=await Promise.race([setup,new Promise<undefined>(resolve=>{
      timeout=window.setTimeout(()=>resolve(undefined),8000);
    })]);
  }catch(error){console.warn('Table unavailable',error);}
  finally{window.clearTimeout(timeout);}
  render();
  bindGameAudio(()=>paintAudioButtons(app));
  void prepareMirrors();
  if(!table&&run.phase==='shop')void import('./arena.ts').catch(()=>{/* Battle startup can still use its fallback. */});
}
void boot();
if(!loaded)save();
else if(!teaching){
  queueLineup(run);
  flushPlaytestRun();
}
void flushLineupLogs();
