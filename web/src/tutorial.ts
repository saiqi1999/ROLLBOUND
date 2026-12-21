import {newRun, type Run} from './engine.ts';
import {unitOffer,units} from './data.ts';
import {BATTLE_RULESET,type Lineup} from './lineup-log.ts';
import {spinCost} from './shop/rules.ts';

function skeletons(count:number):Lineup{
  return {starters:Array.from({length:count},(_,index)=>({
    id:'0-'+index,kind:'page',atk:units.page.atk,hp:units.page.hp,armor:0,
  })),reserves:[]};
}

export function prepareLesson(run:Run){
  const offer=unitOffer(run.stage===0?'archer':'lancer');
  run.shop.offers=[offer];
  run.gold=offer.price+(run.stage===0?0:spinCost(0));
}

export function tutorialRun(){
  // Seed 2 places the two recruits in the same column on the first paid spin.
  const run=newRun(2);
  run.mirrors={ruleset:BATTLE_RULESET,batchId:'tutorial',rounds:{1:skeletons(1),2:skeletons(2)}};
  prepareLesson(run);
  return run;
}

export function lessonStep(run:Run){
  if(!run.shop.offers[0].sold)return run.stage===0?'archer':'lancer';
  if(run.stage===0)return 'stats';
  return run.shop.paidSpins?'linked':'spin';
}
