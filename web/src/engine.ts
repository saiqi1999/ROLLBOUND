import {encounters} from './data.ts';
import {createBattle} from './battle/resolve.ts';
import type {Battle,BattleWindow,Outcome} from './battle/model.ts';
import {rng} from './battle/random.ts';
import type {PendingRecruit,ShopState,SpellInstance,UnitInstance} from './shop/model.ts';
import {createShop,joinPendingRecruits} from './shop/rules.ts';
import {applyShopEndTags} from './shop/tags.ts';
import {addTag,type TagInventory} from './magic-tags.ts';
import {COMBAT_TICK_MS} from './timing.ts';
import {mirrorLineup,type MirrorBundle} from './mirror-lineups.ts';
import type {PlaytestProgress} from './playtest-run.ts';

export type {Battle,Moment,Outcome,Unit} from './battle/model.ts';
export {currentAttack,maxHealth} from './battle/unit-state.ts';
export {simulateBattleWindow} from './battle/resolve.ts';

export const VERDICT_SLOTS=4;
export const VERDICT_BULLET_SLOT=VERDICT_SLOTS-1;
export const RUN_SAVE_VERSION=7;

export type Run = {
  version:typeof RUN_SAVE_VERSION;seed:number;stage:number;gold:number;nextId:number;
  lineupRunId?:string;
  playtest?:PlaytestProgress;
  mirrors?:MirrorBundle;
  roster:UnitInstance[];pendingRecruits:PendingRecruit[];spells:SpellInstance[];spellCasts:number;shop:ShopState;tagInventory:TagInventory;
  phase:'shop'|'battle'|'verdict'|'result'|'end';battle:Battle|null;
  verdictSlot?:number;
  results:Outcome[];log:string[];history:Battle[];
};

export function newRun(seed:number):Run{
  return {
    version:RUN_SAVE_VERSION,seed,stage:0,gold:encounters[0].gold,nextId:0,roster:[],pendingRecruits:[],spells:[],spellCasts:0,
    shop:createShop(seed,0),tagInventory:{},phase:'shop',battle:null,results:[],log:[],history:[],
  };
}

export function canStartBattle(run:Run){
  return run.phase==='shop'&&(run.roster.length+run.pendingRecruits.length)>0;
}

export function earnedRemovalMarker(stage:number,result:Outcome|undefined){
  return (stage+1)%2===0&&result==='胜利';
}

export function startBattle(run:Run){
  if(!canStartBattle(run))return false;
  joinPendingRecruits(run,'roundEnd');
  applyShopEndTags(run);
  const encounter=encounters[run.stage];
  const seed=(run.seed^Math.imul(run.stage+1,2654435761))>>>0;
  run.battle=createBattle({
    id:run.seed+':'+run.stage,seed,allies:run.roster,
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
  if(run.stage===encounters.length-1){run.phase='end';return;}
  delete run.verdictSlot;
  run.stage++;
  run.gold+=encounters[run.stage].gold;
  run.shop=createShop(run.seed,run.stage,run.roster);
  run.battle=null;
  run.history=[];
  run.log=[];
  run.phase='shop';
}

export function isVerdictSlot(value:unknown):value is number{
  return typeof value==='number'&&Number.isInteger(value)&&value>=0&&value<VERDICT_SLOTS;
}

export function beginVerdict(run:Run){
  if(run.phase!=='verdict'||run.verdictSlot!==undefined)return;
  const random={rng:(run.seed^Math.imul(run.stage+1,0xa5b35705))>>>0};
  // The last entry is the current battle's result.
  const firstVerdict=run.results.slice(0,-1).every(outcome=>outcome==='胜利');
  const slotCount=firstVerdict?VERDICT_BULLET_SLOT:VERDICT_SLOTS;
  run.verdictSlot=Math.floor(rng(random)*slotCount);
  return run.verdictSlot;
}

export function settleVerdict(run:Run){
  if(run.phase!=='verdict'||!isVerdictSlot(run.verdictSlot))return false;
  run.phase=run.verdictSlot===VERDICT_BULLET_SLOT?'end':'result';
  return true;
}

function finishBattle(run:Run,battle:Battle,outcome:Outcome){
  const allies=new Map(battle.units.filter(unit=>unit.side===0&&!unit.temporary).map(unit=>[unit.id,unit]));
  for(const unit of run.roster){
    const result=allies.get(unit.id);
    if(!result)continue;
    unit.gainedAttack=result.bonus;
    unit.gainedHealth=result.healthBonus;
  }
  run.results.push(outcome);
  for(const tag of battle.tagRewards??[])addTag(run.tagInventory,tag);
  if(earnedRemovalMarker(run.stage,outcome))addTag(run.tagInventory,'remove');
  run.phase=outcome==='胜利'?'result':'verdict';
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
