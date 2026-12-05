import {units} from '../data.ts';
import {playSound} from '../audio/mixer.ts';
import {earnedRemovalMarker,type Run} from '../engine.ts';
import {computeSettlement} from '../battle/settlement-client.ts';
import {rebuildBattleStatistics,type summarizeBattleStatistics,type UnitBattleStats} from '../battle/statistics.ts';
import {magicTags,tagCount,type TagId} from '../magic-tags.ts';
import {afterNextPaint,yieldToBrowser} from '../timing.ts';
import {art} from './common.ts';
import './battle-settlement.css';

const metrics=[
  {key:'damageDealt',label:'有效输出'},
  {key:'damageTaken',label:'承担伤害'},
  {key:'attacks',label:'攻击次数'},
] as const;
type Metric=typeof metrics[number]['key'];
const numberFormat=new Intl.NumberFormat('zh-CN');
const compactFormat=new Intl.NumberFormat('zh-CN',{notation:'compact',maximumSignificantDigits:2});

export function battleRewards(run:Run){
  const rewards=new Map<TagId,number>();
  for(const tag of run.battle?.tagRewards??[])rewards.set(tag,(rewards.get(tag)??0)+1);
  if(earnedRemovalMarker(run.stage,run.results.at(-1)))rewards.set('remove',(rewards.get('remove')??0)+1);
  return rewards.size?'<p class="tag-reward">获得 '+[...rewards].map(([tag,count])=>
    magicTags[tag].name+'标签 ×'+count+'（持有 '+tagCount(run.tagInventory,tag)+'）').join(' · ')+'</p>':'';
}

function teamChart(rows:UnitBattleStats[],side:number,metric:Metric,max:number,reserves:string[]){
  const counts=new Map<string,number>(),ordinals=new Map<string,number>();
  for(const {unit} of rows){
    const ordinal=(counts.get(unit.kind)??0)+1;
    counts.set(unit.kind,ordinal);
    ordinals.set(unit.id,ordinal);
  }
  const name=side===0?'我方':'敌方';
  const roster=rows.slice().sort((a,b)=>b[metric]-a[metric]).map(row=>{
    const {unit}=row;
    const value=row[metric];
    const unitName=units[unit.kind].name;
    const serial=counts.get(unit.kind)!>1?' '+ordinals.get(unit.id):'';
    const note=unit.cloneOf?'分身':unit.temporary?'召唤':reserves.includes(unit.id)?'未上阵':'';
    const fullNumber=numberFormat.format(value);
    const shownNumber=value>=10000?compactFormat.format(value):fullNumber;
    return '<li class="battle-stat-row" title="'+unitName+serial+(note?' · '+note:'')+'">'+art(unit.kind,'',false)+
      '<span class="battle-stat-name">'+unitName+serial+(note?' <small>'+note+'</small>':'')+'</span>'+
      '<b title="'+fullNumber+'" aria-label="'+fullNumber+'">'+shownNumber+'</b>'+
      '<span class="battle-stat-track" aria-hidden="true"><i style="width:'+(value/max*100)+'%"></i></span></li>';
  }).join('');
  return '<section class="battle-stat-team '+(side===0?'battle-stat-allies':'battle-stat-enemies')+'" aria-label="'+name+'">'+
    '<div class="battle-stat-team-heading"><strong>'+name+'</strong><small>'+rows.length+' 名</small></div>'+
    (roster?'<ul class="battle-stat-roster" tabindex="0" aria-label="'+name+'单位">'+roster+'</ul>':
      '<p class="battle-stat-empty">无单位</p>')+'</section>';
}

export function paintBattleSettlement(root:HTMLElement,run:Run,prepared?:ReturnType<typeof summarizeBattleStatistics>){
  const battle=run.battle!;
  const history=run.history;
  const settlement=root.querySelector<HTMLElement>('#battle-settlement')!;
  const title=run.results.at(-1)!;
  const action=run.phase==='verdict'?'battle-verdict':'advance';
  settlement.innerHTML='<div class="battle-result-card">'+
    '<h2 class="battle-settlement-title" id="battle-settlement-title" tabindex="-1">'+title+'</h2>'+
    '<div class="battle-settlement-actions"><button type="button" data-act="replay"'+(run.history.length?'':' disabled')+'>回看对局</button>'+
    '<button type="button" class="gold" data-act="'+action+'">继续</button></div>'+
    '<button type="button" class="battle-stat-toggle" aria-expanded="false" aria-controls="battle-statistics">'+
    '<span>战斗统计</span><i aria-hidden="true"></i></button>'+battleRewards(run)+'</div>'+
    '<section class="battle-statistics" id="battle-statistics" aria-label="战斗统计" hidden>'+
    '<div class="battle-stat-tabs" role="tablist" aria-label="统计指标">'+metrics.map(({key,label},index)=>
      '<button type="button" role="tab" id="battle-stat-'+key+'" aria-controls="battle-stat-comparison"'+
      ' aria-selected="'+(index===0)+'" tabindex="'+(index===0?0:-1)+'">'+label+'</button>').join('')+'</div>'+
    '<div class="battle-stat-comparison" id="battle-stat-comparison" role="tabpanel" aria-labelledby="battle-stat-damageDealt"></div></section>';
  settlement.hidden=false;
  root.querySelector<HTMLElement>('#battle-feed')!.hidden=true;
  root.querySelector<HTMLElement>('#battle-controls')!.hidden=true;
  if(!document.querySelector('dialog[open]'))settlement.querySelector<HTMLElement>('h2')!.focus({preventScroll:true});

  const statistics=settlement.querySelector<HTMLElement>('#battle-statistics')!;
  const toggle=settlement.querySelector<HTMLButtonElement>('.battle-stat-toggle')!;
  const tablist=statistics.querySelector<HTMLElement>('[role="tablist"]')!;
  const tabs=[...tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const comparison=statistics.querySelector<HTMLElement>('#battle-stat-comparison')!;
  let teams=prepared;
  let selected=0;
  let calculating=false;

  function paintMetric(){
    if(!teams)return;
    const {key}=metrics[selected];
    const max=teams.reduce((maximum,rows)=>rows.reduce((value,row)=>Math.max(value,row[key]),maximum),1);
    comparison.innerHTML=teams.map((rows,side)=>teamChart(rows,side,key,max,battle.reserves[side])).join('');
  }

  function select(index:number){
    tabs[selected].setAttribute('aria-selected','false');
    tabs[selected].tabIndex=-1;
    selected=index;
    const tab=tabs[selected];
    tab.setAttribute('aria-selected','true');
    tab.tabIndex=0;
    comparison.setAttribute('aria-labelledby',tab.id);
    playSound('confirm');
    paintMetric();
  }

  async function calculateStatistics(){
    calculating=true;
    comparison.textContent='正在计算战斗统计…';
    await afterNextPaint();
    if(!comparison.isConnected)return;
    const result=await computeSettlement({type:'statistics',history,battle}).catch(()=>undefined);
    if(!comparison.isConnected)return;
    if(result?.type==='statistics')teams=result.teams;
    else{
      const steps=rebuildBattleStatistics(history,battle);
      let deadline=performance.now()+12;
      let step=steps.next();
      while(!step.done){
        if(!comparison.isConnected)return;
        if(performance.now()>=deadline){
          await yieldToBrowser();
          deadline=performance.now()+12;
        }
        step=steps.next();
      }
      teams=step.value;
    }
    calculating=false;
    paintMetric();
  }

  toggle.addEventListener('click',()=>{
    const open=statistics.hidden;
    statistics.hidden=!open;
    toggle.setAttribute('aria-expanded',String(open));
    toggle.querySelector('span')!.textContent=open?'收起统计':'战斗统计';
    playSound('confirm');
    if(!open||comparison.querySelector('.battle-stat-team'))return;
    if(teams)paintMetric();
    else if(!calculating)void calculateStatistics();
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
