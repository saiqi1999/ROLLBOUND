import {encounters,races,unitRaces,type Kind,type SpellKind} from '../data.ts';
import type {Run} from '../engine.ts';
import {magicTags,type TagId} from '../magic-tags.ts';
import {lineupLogging} from '../lineup-client.ts';
import {audioSettingsButton} from './audio-settings.ts';

const base=import.meta.env.BASE_URL;
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
export const sword='<i class="stat-icon sword-icon" aria-hidden="true"></i>';
export const heart='<i class="stat-icon heart-icon" aria-hidden="true"></i>';
export const coin='<i class="coin" aria-hidden="true"></i>';
export function art(kind:Kind,cls='',animate=true){
  const portrait=animate&&!reducedMotion.matches?kind+'-portrait':kind;
  return '<img class="sprite '+cls+'" src="'+base+'art/'+portrait+'.png" alt="">';
}
const circleTints:Partial<Record<SpellKind,string>>={
  recruit:'',summonSkeletons:'spell-circle-gray',summonOrc:'spell-circle-green',
};
export function spellArt(kind:SpellKind,cls=''){
  const tint=circleTints[kind];
  const src=base+(tint!==undefined?'art/spell-recruit.png':'spells/'+kind+'.png');
  return '<img class="sprite '+cls+(tint?' '+tint:'')+'" src="'+src+'" alt="">';
}
export const tagArt=(tag:TagId,cls='')=>tag==='corner'?
  '<i class="tag-icon corner-icon '+cls+'" aria-hidden="true"></i>':
  '<img class="tag-icon '+cls+'" src="'+base+'tags/'+tag+'.png" alt="">';
export const tagBadge=(tag:TagId)=>'<span class="tag-badge" title="'+magicTags[tag].name+'">'+
  tagArt(tag)+'<span class="sr-only">'+magicTags[tag].name+'标签</span></span>';
export const lineupExport=lineupLogging?
  '<a class="lineup-export" href="./api/battle-lineups" download>导出阵容日志</a>':'';

export function unitTags(kind:Kind,temporary=false){
  return '<span class="unit-tags">'+unitRaces(kind).map(race=>races[race]).join(' + ')+
    (temporary?' · 临时':'')+'</span>';
}

export function header(run:Run,view:'route'|'shop'|'expedition'='route'){
  const brand='<span class="wordmark">幸运远征队'+
    '<span class="wordmark-en" lang="en">The Lucky Company</span></span>';
  const round='第 '+(run.stage+1)+' / '+encounters.length;
  const rules='<button type="button" class="iconbtn" data-act="rules" aria-label="玩法说明">?</button>';
  if(view==='shop'){
    return '<header class="screen-header shop-header"><button type="button" class="shop-roster-button" data-act="roster"'+
      ' aria-haspopup="dialog">阵容 <span id="roster-count">'+run.roster.length+'</span></button>'+
      '<div class="shop-title">'+brand+'<small>'+round+' 轮</small></div>'+
      '<div class="shop-hud"><span class="purse">'+coin+'<strong id="shop-gold">'+run.gold+
      '</strong><span class="sr-only">金币</span></span>'+audioSettingsButton()+rules+'</div></header>';
  }
  const record=view==='expedition'?run.results.length+' 战 '+run.results.filter(result=>result==='胜利').length+' 胜':round+' 战';
  return '<header class="screen-header'+(view==='expedition'?' expedition-header':'')+'"><span class="battle-round-index">'+record+'</span>'+brand+
    '<div class="header-actions">'+audioSettingsButton()+rules+'</div></header>';
}
