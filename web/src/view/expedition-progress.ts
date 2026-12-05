import type {Outcome} from '../engine.ts';
import {EXPEDITION_HEARTS,EXPEDITION_TROPHIES,expeditionProgress} from '../expedition.ts';
import './expedition-progress.css';

function track(kind:'trophies'|'hearts',label:string,count:number,total:number,change?:'gain'|'loss'){
  const changed=change==='gain'?count-1:change==='loss'?count:-1;
  const slots=Array.from({length:total},(_,index)=>'<i class="expedition-slot'+(index<count?' filled':'')+'"'+
    (index===changed?' data-change="'+change+'"':'')+'></i>').join('');
  return '<div class="expedition-track expedition-'+kind+'">'+
    '<div class="expedition-track-label"><span>'+label+'</span><b>'+count+'<span> / '+total+'</span></b></div>'+
    '<div class="expedition-slots" aria-hidden="true">'+slots+'</div></div>';
}

export function renderExpeditionProgress(results:readonly Outcome[]){
  const {trophies,hearts}=expeditionProgress(results);
  const latest=results.at(-1);
  return '<div class="expedition-progress" id="expedition-progress">'+
    track('trophies','奖杯',trophies,EXPEDITION_TROPHIES,latest==='胜利'?'gain':undefined)+
    track('hearts','生命',hearts,EXPEDITION_HEARTS,latest&&latest!=='胜利'?'loss':undefined)+'</div>';
}
