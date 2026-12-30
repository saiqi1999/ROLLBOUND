import {capStat} from './health.ts';
import {grantGrowth} from './shop/model.ts';
import {countHumans} from './data.ts';
import {applyAura} from './summons.ts';
import {DEMON_IMP_ROUND_START_GOLD,encounters} from './data.ts';
import {expeditionProgress} from './expedition.ts';
import {createBattle} from './battle/resolve.ts';
import type {Battle,BattleWindow,Outcome} from './battle/model.ts';
import type {PendingRecruit,ShopState,SpellInstance,UnitInstance} from './shop/model.ts';
import {applyShopEndOrcs,createShop,joinPendingRecruits,offersForNextShop,strengthenDemonPacts} from './shop/rules.ts';
import {applyShopEndTags} from './shop/tags.ts';
import {addTag,type TagId,type TagInventory} from './magic-tags.ts';
import {COMBAT_TICK_MS} from './timing.ts';
import {mirrorLineup,type MirrorBundle} from './mirror-lineups.ts';
import type {PlaytestProgress} from './playtest-run.ts';

export type {Battle,Moment,Outcome,Unit} from './battle/model.ts';
export {currentAttack,maxHealth} from './battle/unit-state.ts';
export {simulateBattleWindow} from './battle/resolve.ts';

export const RUN_SAVE_VERSION=8;

export type Run = {
  undeadAura?:number;
  version:typeof RUN_SAVE_VERSION;seed:number;stage:number;gold:number;nextId:number;
  lineupRunId?:string;
  playtest?:PlaytestProgress;
  demonPactStrength?:number;
  mirrors?:MirrorBundle;
  roster:UnitInstance[];pendingRecruits:PendingRecruit[];spells:SpellInstance[];spellCasts:number;sacrifices:number;shop:ShopState;tagInventory:TagInventory;
  phase:'shop'|'battle'|'result'|'end';battle:Battle|null;
  results:Outcome[];log:string[];history:Battle[];
};

export function newRun(seed:number):Run{
  return {
    version:RUN_SAVE_VERSION,seed,stage:0,gold:encounters[0].gold,nextId:0,roster:[],pendingRecruits:[],spells:[],spellCasts:0,sacrifices:0,
    shop:createShop(seed,0),tagInventory:{},phase:'shop',battle:null,results:[],log:[],history:[],
  };
}

export function canStartBattle(run:Run){
  return run.phase==='shop'&&!run.shop.searches?.length&&(run.roster.length+run.pendingRecruits.length)>0;
}

export function roundRewards(stage:number):TagId[]{
  switch(stage+1){
    case 2:return ['remove'];
    case 4:return ['midasBomb'];
    case 6:return ['midas'];
    case 8:return ['midas','midas'];
    default:return [];
  }
}

export function startBattle(run:Run){
  if(!canStartBattle(run))return false;
  joinPendingRecruits(run,'roundEnd');
  applyShopEndTags(run);
  for(const unit of run.roster){
    if(unit.kind==='matchlockGunner')grantGrowth(unit,{attack:5*(1+countHumans(run.roster,unit))});
  }
  applyShopEndOrcs(run);
  // Clear unspent shop currency before battle rewards can be earned.
  run.gold=0;
  const encounter=encounters[run.stage];
  const seed=(run.seed^Math.imul(run.stage+1,2654435761))>>>0;
  run.battle=createBattle({
    stage:run.stage,id:run.seed+':'+run.stage,seed,allies:run.roster,undeadAura:run.undeadAura,
    enemies:mirrorLineup(run)??encounter.units.map(kind=>({kind,attack:encounter.attack,health:encounter.health})),
    openingSpells:run.shop.openingSpells,
  });
  run.phase='battle';
  run.history=[];
  run.log=[];
  return true;
}

export function advance(run:Run){
  if(run.phase!=='result')return;
  if(expeditionProgress(run.results).finished||run.stage===encounters.length-1){run.phase='end';return;}
  const keptOffers=offersForNextShop(run);
  run.stage++;
  const income=run.roster.filter(unit=>unit.kind==='demonImp').length*DEMON_IMP_ROUND_START_GOLD;
  run.gold=capStat(encounters[run.stage].gold+income+(run.battle?.graveGold??0));
  run.shop=createShop(run.seed,run.stage,run.roster,keptOffers,run.spells,run);
  run.battle=null;
  run.history=[];
  run.log=[];
  run.phase='shop';
}

function finishBattle(run:Run,battle:Battle,outcome:Outcome){
  run.undeadAura=battle.undeadAura[0];
  const allies=new Map(battle.units.filter(unit=>unit.side===0&&!unit.temporary).map(unit=>[unit.id,unit]));
  for(const unit of run.roster){
    const result=allies.get(unit.id);
    if(!result)continue;
    unit.gainedAttack=result.bonus;
    unit.gainedHealth=result.healthBonus;
    applyAura(unit,run.undeadAura);
  }
  run.results.push(outcome);
  const rewards=roundRewards(run.stage);
  if(rewards.length)(battle.tagRewards??=[]).push(...rewards);
  for(const tag of battle.tagRewards??[])addTag(run.tagInventory,tag);
  run.gold=capStat(run.gold+(battle.graveGold??0));
  if(battle.pactStrengthReward)strengthenDemonPacts(run,battle.pactStrengthReward);
  run.phase='result';
}

export function commitBattleWindow(run:Run,window:BattleWindow){
  const current=run.battle;
  if(run.phase!=='battle'||!current||current.id!==window.next.id||
    current.runtime.tick!==window.startTick||current.openingResolved!==window.startedAfterOpening)return false;
  run.history.push(current);
  run.battle=window.next;
  for(const event of window.events){
    if(event.phase!=='移动')run.log.push((event.tick*COMBAT_TICK_MS/1000).toFixed(1)+' 秒 · '+event.text);
  }
  if(window.outcome)finishBattle(run,window.next,window.outcome);
  return true;
}
