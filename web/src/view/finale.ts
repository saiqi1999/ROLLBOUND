import {giltTitle} from './gilt-title.ts';
import {renderExpeditionProgress} from './expedition-progress.ts';
import {finaleScenes} from './selection.ts';
import type {Run} from '../engine.ts';
import {units} from '../data.ts';
import {expeditionProgress} from '../expedition.ts';
import {formatStat} from '../health.ts';
import {art,heart,sword,tagBadge} from './common.ts';
import {finalRoster} from './battle.ts';
import {mountBackdrop} from './scenery.ts';

export function renderFinale(root:HTMLElement,run:Run){
  const {trophies,cleared}=expeditionProgress(run.results);
  const roster=finalRoster(run);
  const rounds=run.results.length;
  const draws=run.results.filter(v=>v==='平局').length;
  const score=trophies+' 胜 '+(rounds-trophies-draws)+' 负'+(draws?' '+draws+' 平':'');
  // Keep the strongest member in front, then alternate left and right.
  const group=roster.slice(0,15);
  const photo=group.map(({kind},i)=>{
    const pos=Math.floor(group.length/2)+(i%2?-1:1)*Math.ceil(i/2);
    const x=50+((pos+.5)/group.length-.5)*74;
    return '<span style="left:'+x+'%;z-index:'+(15-i)+'">'+art(kind)+'</span>';
  }).join('');
  const cards=roster.map(({kind,tag,attack,health})=>
    '<li>'+art(kind)+(tag?tagBadge(tag):'')+'<div><strong>'+units[kind].name+'</strong>'+
    '<div class="final-values"><span>'+sword+formatStat(attack)+'</span><span>'+heart+formatStat(health)+'</span></div></div></li>'
  ).join('');
  const gilt=root.hasAttribute('data-gilt');
  const title=cleared?'远征凯旋':'远征失败';
  root.innerHTML='<section class="finale" data-outcome="'+(cleared?'胜利':'落败')+'">'+
    '<header><h1 tabindex="-1"'+(gilt?' class="gilt-title"':'')+'>'+(gilt?giltTitle(title):title)+
    '</h1><b>第 '+rounds+' 战　'+score+'</b>'+
    (gilt?renderExpeditionProgress(run.results):'')+'</header><div class="final-body">'+
    '<div class="final-photo" role="img" aria-label="远征队合影"><div class="final-vista"></div>'+photo+'</div>'+
    '<ul tabindex="0" aria-label="最终阵容" class="final-list">'+(cards||'<li>无棋子</li>')+'</ul></div>'+
    '<button class="primary" data-act="reset">再来一局</button></section>';
  mountBackdrop(root.querySelector<HTMLElement>('.final-vista')!,finaleScenes[cleared?0:1]);
  root.querySelector('h1')!.focus({preventScroll:true});
}
