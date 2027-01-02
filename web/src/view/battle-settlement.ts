import {giltTitle} from './gilt-title.ts';
import {formatStat as shownStat} from '../health.ts';
import {unitRaces,type Kind} from '../data.ts';
import {unitNames} from '../unit-names.ts';
import {playSound} from '../audio/mixer.ts';
import type {Run} from '../engine.ts';
import {expeditionProgress} from '../expedition.ts';
import {HEALTH_MULTIPLIER} from '../health.ts';
import {computeSettlement} from '../battle/settlement-client.ts';
import type {Battle} from '../battle/model.ts';
import {rebuildBattleStatistics,type summarizeBattleStatistics,type UnitBattleStats} from '../battle/statistics.ts';
import {currentAttack,maxHealth} from '../battle/unit-state.ts';
import {magicTags,tagCount,type AppliedTag,type TagId} from '../magic-tags.ts';
import {afterNextPaint,yieldToBrowser} from '../timing.ts';
import {art,heart,sword,tagBadge} from './common.ts';
import {renderExpeditionProgress} from './expedition-progress.ts';
import {tooltip} from './tooltip.ts';
import './battle-settlement.css';

const views=[
  {key:'opponents',label:'对手阵容',help:'查看双方开战时的棋子与候补。'},
  {key:'damageDealt',label:'有效输出',help:'对比双方每名棋子实际造成的伤害。'},
  {key:'damageTaken',label:'承担伤害',help:'对比双方每名棋子实际承受的伤害。'},
  {key:'attacks',label:'攻击次数',help:'对比双方每名棋子发动攻击的次数。'},
] as const;
type Metric=Exclude<typeof views[number]['key'],'opponents'>;


// The report and next hand use the same receipt, including older saved battles.
// The engine already credited these tags at the end of the fight.
export function awardedTags(battle:Run['battle']):TagId[]{
  const tags=battle?.tagRewards?.slice()??[];
  if(battle?.roundRemovalReward)tags.push('remove');
  return tags;
}

export function battleRewards(run:Run){
  const rewards=new Map<TagId,number>();
  for(const tag of awardedTags(run.battle))rewards.set(tag,(rewards.get(tag)??0)+1);
  const prizes=[...rewards].map(([tag,count])=>
    '获得 '+magicTags[tag].name+'标签 ×'+count+'（持有 '+tagCount(run.tagInventory,tag)+'）');
  if(run.battle?.graveGold)prizes.push('掘墓骷髅 · 金币 +'+run.battle.graveGold);
  if(run.battle?.pactStrengthReward)prizes.push('恶魔契约强度 +'+run.battle.pactStrengthReward);
  return prizes.length?'<p class="tag-reward">'+prizes.join(' · ')+'</p>':'';
}

type LineupPiece={kind:Kind;attack:number;health:number;tag?:AppliedTag;personalName?:string;note?:string};

export function lineupGrid(roster:LineupPiece[],label:string,empty:string){
  if(!roster.length)return '<p class="battle-stat-empty">'+empty+'</p>';
  return '<ul class="battle-lineup-grid" aria-label="'+label+'">'+roster.map(({kind,attack,health,tag,personalName,note})=>{
    const {label:unitLabel}=unitNames({kind,personalName});
    const [race]=unitRaces(kind);
    return '<li class="battle-lineup-unit"'+(race?' data-race="'+race+'"':'')+tooltip(unitLabel+(note??''))+'>'+
      '<div class="battle-lineup-portrait">'+art(kind,'',false)+(tag?tagBadge(tag):'')+'</div>'+
      '<span class="battle-lineup-name">'+unitLabel+(note??'')+'</span>'+
      '<div class="battle-lineup-stats"><span'+tooltip('攻击 '+shownStat(attack)+'。决定普通攻击造成的基础伤害。')+'>'+sword+
      '<b aria-label="攻击 '+shownStat(attack)+'">'+shownStat(attack)+'</b></span><span'+tooltip('生命 '+shownStat(health)+'。战斗中降至 0 时阵亡。')+'>'+heart+
      '<b aria-label="生命 '+shownStat(health)+'">'+shownStat(health)+'</b></span></div></li>';
  }).join('')+'</ul>';
}

function settlementLineup(opening:Battle,side:0|1){
  const reserves=new Set(opening.reserves[side]);
  const roster=opening.units.filter(unit=>unit.side===side).map(unit=>{
    const attack=currentAttack(unit),health=maxHealth(unit);
    return {
      kind:unit.kind,attack,health,tag:unit.tag,personalName:unit.personalName,size:attack*HEALTH_MULTIPLIER+health,
      note:reserves.has(unit.id)?' · 候补':unit.cloneOf?' · 分身':'',
    };
  }).sort((a,b)=>b.size-a.size||b.health-a.health);
  const label=side===0?'我方阵容':'对手阵容';
  return '<section class="battle-lineup-side '+(side===0?'lineup-allies':'lineup-opponents')+'" aria-label="'+label+'">'+
    '<div class="battle-lineup-heading"><strong>'+label+'</strong><small>'+roster.length+' 枚</small></div>'+
    lineupGrid(roster,'开战时的'+label,'无棋子')+'</section>';
}

function teamChart(rows:UnitBattleStats[],side:number,metric:Metric,max:number,reserves:string[]){
  const name=side===0?'我方':'敌方';
  const roster=rows.slice().sort((a,b)=>b[metric]-a[metric]).map(row=>{
    const {unit}=row;
    const value=row[metric];
    const {label}=unitNames(unit);
    const note=unit.cloneOf?'分身':unit.temporary?'召唤':reserves.includes(unit.id)?'未上阵':'';
    const formatted=shownStat(value);
    return '<li class="battle-stat-row"'+tooltip(label+(note?' · '+note:''))+'>'+art(unit.kind,'',false)+
      '<span class="battle-stat-name">'+label+(note?' <small>'+note+'</small>':'')+'</span>'+
      '<b'+tooltip(views.find(view=>view.key===metric)!.label+' '+formatted)+' aria-label="'+formatted+'">'+formatted+'</b>'+
      '<span class="battle-stat-track" aria-hidden="true"><i style="width:'+(value/max*100)+'%"></i></span></li>';
  }).join('');
  return '<section class="battle-stat-team '+(side===0?'battle-stat-allies':'battle-stat-enemies')+'" aria-label="'+name+'">'+
    '<div class="battle-stat-team-heading"><strong>'+name+'</strong><small>'+rows.length+' 名</small></div>'+
    (roster?'<ul class="battle-stat-roster" tabindex="0" aria-label="'+name+'单位">'+roster+'</ul>':
      '<p class="battle-stat-empty">无单位</p>')+'</section>';
}

export function paintBattleSettlement(
  root:HTMLElement,run:Run,prepared?:ReturnType<typeof summarizeBattleStatistics>,animateProgress=false,
){
  const battle=run.battle!;
  const history=run.history;
  const settlement=root.querySelector<HTMLElement>('#battle-settlement')!;
  const title=run.results.at(-1)!;
  const {finished,cleared}=expeditionProgress(run.results);
  const ending=finished?(cleared?'远征通关':'生命耗尽 · 远征结束'):'';
  const gilt=root.hasAttribute('data-gilt');
  settlement.innerHTML='<div class="battle-result-card" data-outcome="'+title+'">'+
    (gilt?'<div class="gilt-round">第 '+(run.stage+1)+' 战</div>':'')+
    '<h2 class="battle-settlement-title'+(gilt?' gilt-title':'')+'" id="battle-settlement-title" tabindex="-1" aria-describedby="expedition-progress'+
    (ending?' expedition-outcome':'')+'">'+(gilt?giltTitle(title):title)+'</h2>'+renderExpeditionProgress(run.results,animateProgress)+
    (ending?'<p class="expedition-outcome" id="expedition-outcome">'+ending+'</p>':'')+
    '<div class="battle-settlement-actions"><button type="button" data-act="replay" data-tooltip="重新播放刚刚结束的战斗。"'+
    (run.history.length?'':' disabled')+'>回看对局</button>'+
    '<button type="button" class="gold" data-act="advance"'+tooltip(finished?'查看本次远征的结果和最终阵容。':'进入下一回合的商店。')+'>'+
    (finished?(cleared?'查看通关阵容':'查看总结'):'继续')+'</button></div>'+
    '<button type="button" class="battle-stat-toggle" aria-expanded="false" aria-controls="battle-statistics"'+
    ' data-tooltip="查看双方阵容，以及每名棋子的输出、承伤和攻击次数。">'+
    '<span>战斗统计</span><i aria-hidden="true"></i></button>'+battleRewards(run)+'</div>'+
    '<section class="battle-statistics" id="battle-statistics" aria-label="战斗统计" hidden>'+
    (gilt?'<div class="gilt-heading" aria-hidden="true">战斗统计</div>':'')+
    '<div class="battle-stat-tabs" role="tablist" aria-label="结算页签">'+views.map(({key,label,help},index)=>
      '<button type="button" role="tab" id="battle-stat-'+key+'" aria-controls="battle-stat-panel"'+
      ' aria-selected="'+(index===0)+'" tabindex="'+(index===0?0:-1)+'"'+tooltip(help)+'>'+label+'</button>').join('')+'</div>'+
    '<div class="battle-stat-panel" id="battle-stat-panel" role="tabpanel" aria-labelledby="battle-stat-opponents"></div></section>';
  settlement.hidden=false;
  root.querySelector<HTMLElement>('#battle-feed')!.hidden=true;
  root.querySelector<HTMLElement>('#battle-controls')!.hidden=true;
  if(!document.querySelector('dialog[open]'))settlement.querySelector<HTMLElement>('h2')!.focus({preventScroll:true});

  const statistics=settlement.querySelector<HTMLElement>('#battle-statistics')!;
  const toggle=settlement.querySelector<HTMLButtonElement>('.battle-stat-toggle')!;
  const tablist=statistics.querySelector<HTMLElement>('[role="tablist"]')!;
  const tabs=[...tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panel=statistics.querySelector<HTMLElement>('#battle-stat-panel')!;
  let teams=prepared;
  let selected=0;
  let calculating=false;

  function paintView(){
    const {key}=views[selected];
    panel.classList.toggle('battle-stat-lineup',key==='opponents');
    panel.classList.toggle('battle-stat-comparison',key!=='opponents'&&teams!==undefined);
    panel.tabIndex=key==='opponents'?0:-1;
    if(key==='opponents'){
      const opening=history[0]??battle;
      panel.innerHTML=settlementLineup(opening,1)+settlementLineup(opening,0);
      return;
    }
    if(!teams){
      panel.textContent='正在计算战斗统计…';
      if(!calculating)void calculateStatistics();
      return;
    }
    const max=teams.reduce((maximum,rows)=>rows.reduce((value,row)=>Math.max(value,row[key]),maximum),1);
    panel.innerHTML=teams.map((rows,side)=>teamChart(rows,side,key,max,battle.reserves[side])).join('');
  }

  function select(index:number){
    tabs[selected].setAttribute('aria-selected','false');
    tabs[selected].tabIndex=-1;
    selected=index;
    const tab=tabs[selected];
    tab.setAttribute('aria-selected','true');
    tab.tabIndex=0;
    panel.setAttribute('aria-labelledby',tab.id);
    playSound('confirm');
    paintView();
    panel.scrollTop=0;
  }

  async function calculateStatistics(){
    calculating=true;
    await afterNextPaint();
    if(!panel.isConnected)return;
    const result=await computeSettlement({type:'statistics',history,battle}).catch(()=>undefined);
    if(!panel.isConnected)return;
    if(result?.type==='statistics')teams=result.teams;
    else{
      const steps=rebuildBattleStatistics(history,battle);
      let deadline=performance.now()+12;
      let step=steps.next();
      while(!step.done){
        if(!panel.isConnected)return;
        if(performance.now()>=deadline){
          await yieldToBrowser();
          deadline=performance.now()+12;
        }
        step=steps.next();
      }
      teams=step.value;
    }
    calculating=false;
    if(views[selected].key!=='opponents')paintView();
  }

  toggle.addEventListener('click',()=>{
    const open=statistics.hidden;
    statistics.hidden=!open;
    toggle.setAttribute('aria-expanded',String(open));
    toggle.querySelector('span')!.textContent=open?'收起统计':'战斗统计';
    playSound('confirm');
    if(open&&!panel.hasChildNodes())paintView();
  });
  tablist.addEventListener('click',event=>{
    const tab=(event.target as Element).closest<HTMLButtonElement>('[role="tab"]');
    const index=tab?tabs.indexOf(tab):-1;
    if(index>=0&&index!==selected)select(index);
  });
  tablist.addEventListener('keydown',event=>{
    const {key}=event;
    if(!['ArrowRight','ArrowLeft','Home','End'].includes(key))return;
    event.preventDefault();
    const last=tabs.length-1;
    const next=key==='Home'?0:key==='End'?last:(selected+(key==='ArrowRight'?1:last))%tabs.length;
    if(next!==selected)select(next);
    tabs[next].focus();
  });
}
