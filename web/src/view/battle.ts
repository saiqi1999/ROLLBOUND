import {encounters} from '../data.ts';
import type {Run} from '../engine.ts';
import {expeditionProgress} from '../expedition.ts';
import {HEALTH_MULTIPLIER,scaledHealth} from '../health.ts';
import {opponentName} from '../mirror-lineups.ts';
import {deployed} from '../battle/unit-state.ts';
import type {Battle} from '../battle/model.ts';
import {frameMessage,type PlaybackFrame} from '../playback.ts';
import {unitStats} from '../shop/model.ts';
import {COMBAT_TICK_MS} from '../timing.ts';
import {header,lineupExport} from './common.ts';
import {battleRewards,lineupGrid} from './battle-settlement.ts';
import {tooltip} from './tooltip.ts';
import './battle.css';
import './expedition-clear.css';

function seconds(battle:Battle){
  return (battle.runtime.tick*COMBAT_TICK_MS/1000).toFixed(1)+' 秒';
}

export function renderBattle(root:HTMLElement,run:Run,replay:boolean){
  root.innerHTML=header(run)+'<section class="battle"><div class="battle-title"><h1>'+opponentName(run)+'</h1>'+
    '<span class="round" id="battle-time"></span></div>'+
    '<div class="commanders"><span id="team0" data-tooltip="我方在场棋子与尚未登场的候补。"></span><b>VS</b>'+
    '<span id="team1" data-tooltip="敌方在场棋子与尚未登场的候补。"></span></div>'+
    '<div class="theatre"><div class="arena-wrap"><div class="arena-scene">'+
    '<div class="arena-backdrop" aria-hidden="true"><div class="arena-depth arena-far"></div>'+
    '<div class="arena-depth arena-mid"></div><div class="arena-depth arena-ground"></div></div>'+
    '<div id="arena" aria-label="自动战斗场面"></div></div>'+
    '<p id="arena-notice" role="status">正在载入战斗画面…</p></div>'+
    '<section id="battle-settlement" class="battle-settlement" aria-labelledby="battle-settlement-title" hidden></section></div>'+
    '<aside class="feed" id="battle-feed" aria-live="polite"><b id="phase"></b><span id="message"></span></aside>'+
    '<div class="controls" id="battle-controls"><button class="primary" data-act="pause" id="pause"></button>'+
    '<button data-act="step" data-tooltip="暂停播放，并向前查看一个战斗片段。">单步</button>'+
    '<button data-act="speed" id="speed"></button><button data-act="log" data-tooltip="查看已发生的战斗事件。">战报</button>'+
    '<button data-act="skip"'+tooltip(replay?'结束回看，返回战斗结算。':'跳过剩下的战斗动画，直接显示结果。')+'>'+
    (replay?'结束回看':'快速结算')+'</button></div></section>';
  return root.querySelector<HTMLElement>('#arena')!;
}

export function paintBattle(root:HTMLElement,battle:Battle,frame:PlaybackFrame|undefined,replay:boolean){
  for(const side of [0,1] as const){
    const active=battle.units.filter(unit=>unit.side===side&&deployed(unit)).length;
    root.querySelector('#team'+side)!.textContent=(side?'敌方':'我方')+'在场 '+active+' · 候补 '+battle.reserves[side].length;
  }
  root.querySelector('#battle-time')!.textContent=(replay?'回看 · ':'')+seconds(battle);
  const status=frameMessage(frame),phase=root.querySelector('#phase')!,message=root.querySelector('#message')!;
  if(phase.textContent!==status.phase)phase.textContent=status.phase;
  if(message.textContent!==status.text)message.textContent=status.text;
}

export function finalRoster(run:Run){
  return run.roster.map(unit=>{
    const {attack,health:baseHealth,tag}=unitStats(unit);
    const health=scaledHealth(baseHealth);
    return {kind:unit.kind,attack,health,tag,personalName:unit.personalName,size:attack*HEALTH_MULTIPLIER+health};
  }).sort((a,b)=>b.size-a.size||b.attack-a.attack);
}

function expeditionClear(run:Run,report:string){
  const roster=finalRoster(run);
  return '<section class="expedition-clear">'+header(run,'expedition')+'<h1 tabindex="-1">远征通关</h1>'+
    '<section class="expedition-roster" aria-labelledby="expedition-roster-title"><header class="expedition-roster-heading">'+
    '<div><h2 id="expedition-roster-title">最终阵容</h2><small>'+roster.length+' 枚</small></div>'+
    '<small class="expedition-sort" data-tooltip="按攻击 × '+HEALTH_MULTIPLIER+' ＋ 生命从高到低排列。">身材从大到小</small></header>'+
    '<div class="expedition-roster-list" tabindex="0" aria-labelledby="expedition-roster-title">'+
    lineupGrid(roster,'最终阵容','无棋子')+'</div></section>'+
    '<footer class="expedition-actions"><details class="expedition-report">'+
    '<summary data-tooltip="查看各场战斗的结果和回放。">战报</summary><div class="expedition-report-body" tabindex="0">'+
    report+'</div></details><button type="button" class="primary" data-act="reset" data-tooltip="开始一趟新的远征。">再来一局</button></footer></section>';
}

export function renderResult(root:HTMLElement,run:Run){
  const end=run.phase==='end';
  const {trophies,cleared,finished}=expeditionProgress(run.results);
  const lastStage=run.results.length-1,result=run.results.at(-1);
  const nextShop=!end&&!finished&&run.stage<encounters.length-1;
  const battle=run.battle;
  const review=battle&&run.history.length?
    '<p>本场阵亡 '+battle.units.filter(unit=>unit.side===0&&unit.hp<=0).length+' 名</p>'+
    '<div class="review"><button data-act="log" data-tooltip="查看已发生的战斗事件。">查看战报</button>'+
    '<label>从 <select id="review-window" data-tooltip="选择战斗回放的起点。">'+run.history.map((frame,index)=>
      '<option value="'+index+'">'+seconds(frame)+'</option>').join('')+'</select> 回看</label>'+
    '<button data-act="replay" data-tooltip="从选中的时间开始回看战斗。">播放</button></div>':'';
  const score=run.results.map((value,index)=>'<div><small>'+opponentName(run,index)+'</small><b>'+value+'</b></div>').join('');
  const report='<div class="score">'+score+'</div>'+battleRewards(run)+review+lineupExport;
  if(end&&cleared){
    root.innerHTML=expeditionClear(run,report);
    root.querySelector('h1')!.focus({preventScroll:true});
    return;
  }
  const title=end?'远征结束':result;
  const summary=end?run.results.length+' 战 '+trophies+' 胜':seconds(battle!)+'结束 · 我方剩余 '+
    battle!.units.filter(unit=>unit.side===0&&deployed(unit)).length+' 名在场单位';
  const roster=lineupGrid(finalRoster(run),'最终阵容','无棋子');
  root.innerHTML=header(run)+'<section class="results"><div class="results-summary"><div class="kicker">第 '+(lastStage+1)+' 战 · '+opponentName(run,lastStage)+
    '</div><h1>'+title+'</h1><p>'+summary+'</p><div class="results-lineup" tabindex="0" aria-label="最终阵容">'+roster+'</div></div>'+
    '<div class="results-report">'+report+'</div>'+
    '<button class="primary" data-act="'+(end?'reset':'advance')+'"'+tooltip(end?'开始一趟新的远征。':nextShop?
      '前往下一间商店，领取本回合金币。':'查看远征结果和最终阵容。')+'>'+
    (end?'再来一局':nextShop?'进入下一间商店 · +'+encounters[run.stage+1].gold+' 金币':'查看本局总结')+'</button></section>';
}
