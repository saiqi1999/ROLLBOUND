import {encounters,races,unitRaces,type Kind,type SpellKind} from '../data.ts';
import type {Run} from '../engine.ts';
import {magicTags,type TagId} from '../magic-tags.ts';
import {lineupLogging} from '../lineup-client.ts';
import {audioSettingsButton} from './audio-settings.ts';
import {tooltip} from './tooltip.ts';
import {EXPEDITION_HEARTS,EXPEDITION_TROPHIES,expeditionProgress} from '../expedition.ts';

const base=import.meta.env.BASE_URL;
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
export const sword='<i class="stat-icon sword-icon" aria-hidden="true"></i>';
export const heart='<i class="stat-icon heart-icon" aria-hidden="true"></i>';
export const coin='<i class="coin" aria-hidden="true"></i>';
export function art(kind:Kind,cls='',animate=true){
  const portrait=animate&&!reducedMotion.matches?kind+'-portrait':kind;
  return '<img class="sprite '+cls+'" src="'+base+'art/'+portrait+'.png" alt="">';
}
export function spellArt(kind:SpellKind,cls=''){
  return '<img class="sprite '+cls+'" src="'+base+'spells/'+kind+(kind==='search'?'.svg':'.png')+'" alt="">';
}
export const tagArt=(tag:TagId,cls='')=>tag==='corner'?
  '<i class="tag-icon corner-icon '+cls+'" aria-hidden="true"></i>':
  '<img class="tag-icon '+cls+'" src="'+base+'tags/'+tag+(tag==='sacrifice'||tag==='mutate'||tag==='midasBomb'?'.svg':'.png')+'" alt="">';
export const tagBadge=(tag:TagId)=>'<span class="tag-badge"'+tooltip(magicTags[tag].name+'标签。'+magicTags[tag].text)+'>'+
  tagArt(tag)+'<span class="sr-only">'+magicTags[tag].name+'标签</span></span>';
export const lineupExport=lineupLogging?
  '<a class="lineup-export" href="./api/battle-lineups" download data-tooltip="下载已记录的战斗阵容。">导出阵容日志</a>':'';

export function unitTags(kind:Kind,temporary=false){
  const raceLabel=unitRaces(kind).map(race=>races[race]).join(' + ');
  const label=[raceLabel,temporary?'临时':''].filter(Boolean).join(' · ');
  return label?'<span class="unit-tags">'+label+'</span>':'';
}

export function fullscreenLabel(){
  return document.fullscreenElement?'退出全屏':'全屏';
}

function shopProgress(run:Run,round:string){
  const {trophies,hearts}=expeditionProgress(run.results);
  function meter(kind:string,label:string,value:number,total:number,help:string){
    const description=label+' '+value+' / '+total;
    return '<span class="shop-meter '+kind+'" role="img" tabindex="0" aria-label="'+description+'"'+tooltip(help)+'>'+
      Array.from({length:total},(_,i)=>'<i'+(i<value?' class="lit"':'')+'></i>').join('')+
      '<b>'+value+'/'+total+'</b></span>';
  }
  return '<div class="shop-progress">'+meter('trophies','奖杯',trophies,EXPEDITION_TROPHIES,
    '每赢一场获得一座奖杯。集齐 '+EXPEDITION_TROPHIES+' 座即可通关。')+
    '<span class="battle-round-index" data-tooltip="本次远征当前的回合进度。">'+round+' 轮</span>'+
    meter('hearts','剩余生命',hearts,EXPEDITION_HEARTS,'每次落败或平局失去一颗心。心耗尽时远征结束。')+'</div>';
}

export function header(run:Run,view:'route'|'shop'|'expedition'='route'){
  const round='第 '+(run.stage+1)+' / '+encounters.length;
  const actions='<div class="header-actions">'+audioSettingsButton()+
    '<button type="button" class="iconbtn" data-act="fullscreen"'+tooltip(document.fullscreenElement?
      '退出全屏，返回普通网页。':'全屏显示游戏，腾出更多画面空间。')+'>'+fullscreenLabel()+'</button>'+
    '<button type="button" class="iconbtn" data-act="tutorial" data-tooltip="用两场实战学习招募、转动和开战。原进度会保留。">教学</button></div>';
  if(view==='shop'){
    return '<header class="screen-header shop-header"><button type="button" class="shop-roster-button" data-act="roster"'+
      ' aria-haspopup="dialog" data-tooltip="查看队伍里的全部棋子和待用法术。">阵容 <span id="roster-count">'+run.roster.length+'</span></button>'+
      shopProgress(run,round)+actions+'</header>';
  }
  const record=view==='expedition'?run.results.length+' 战 '+run.results.filter(result=>result==='胜利').length+' 胜':round+' 战';
  return '<header class="screen-header'+(view==='expedition'?' expedition-header':'')+'"><span class="battle-round-index"'+
    tooltip(view==='expedition'?'这次远征的战斗场数与胜场。':'本次远征当前的战斗进度。')+'>'+record+'</span>'+actions+'</header>';
}
