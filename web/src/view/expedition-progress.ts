import type {Outcome} from '../engine.ts';
import {EXPEDITION_HEARTS,EXPEDITION_TROPHIES,expeditionProgress} from '../expedition.ts';
import './expedition-progress.css';

export function renderExpeditionProgress(results:readonly Outcome[],animate=false){
  const {trophies,hearts}=expeditionProgress(results);
  const latest=results.at(-1);
  const total=EXPEDITION_TROPHIES+EXPEDITION_HEARTS;
  // Remaining hearts occupy the unlit skull slots directly after the flag.
  const firstSkull=EXPEDITION_TROPHIES+hearts;
  const newest=latest==='胜利'?trophies-1:firstSkull;
  const cells=Array.from({length:total},(_,index)=>{
    const kind=index<EXPEDITION_TROPHIES?'trophy':'skull';
    const filled=kind==='trophy'?index<trophies:index>=firstSkull;
    const entering=animate&&latest&&filled&&index===newest;
    return '<span class="expedition-slot'+(filled?' filled':'')+'" data-icon="'+kind+'"'+
      ' data-tooltip="'+(kind==='trophy'?'每赢一场获得一座奖杯。':'落败或平局会失去一颗心，心耗尽时远征结束。')+'"'+
      (entering?' data-enter':'')+'>'+
      (filled?'<i class="expedition-mark"></i>':'')+
      (index===EXPEDITION_TROPHIES-1?'<i class="expedition-finish" data-tooltip="集齐 '+EXPEDITION_TROPHIES+' 座奖杯即可通关。"></i>':'')+
      '</span>';
  }).join('');
  return '<div class="expedition-progress" id="expedition-progress" role="img" aria-label="奖杯 '+trophies+' / '+
    EXPEDITION_TROPHIES+'，剩余生命 '+hearts+' / '+EXPEDITION_HEARTS+'">'+cells+'</div>';
}
