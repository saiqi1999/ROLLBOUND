import {BATTLE_RULESET,FIELD_LIMIT} from './battle/model.ts';
import {isLineup,type Lineup} from './lineup-log.ts';

export const mirrorRounds=[1,2,3,4,5,6,7,8,9] as const;
export type MirrorRound=(typeof mirrorRounds)[number];
export type MirrorBundle={
  ruleset:number;
  batchId:string;
  rounds:Partial<Record<MirrorRound,Lineup>>;
  lineupIds?:Partial<Record<MirrorRound,string>>;
};
const lineupIdPattern=/^[0-9a-f]{32}-[1-9]$/;

export function isMirrorRound(round:number):round is MirrorRound{
  return mirrorRounds.some(candidate=>candidate===round);
}

export function isMirrorLineup(value:unknown):value is Lineup{
  return isLineup(value)&&value.starters.length<=FIELD_LIMIT&&
    [...value.starters,...value.reserves].every(unit=>!unit.cloneOf);
}

export function isMirrorBundle(value:unknown):value is MirrorBundle{
  if(!value||typeof value!=='object')return false;
  const {ruleset,batchId,rounds,lineupIds}=value as Partial<MirrorBundle>;
  return ruleset===BATTLE_RULESET&&typeof batchId==='string'&&rounds!=null&&typeof rounds==='object'&&!Array.isArray(rounds)&&
    (batchId.length>0||Object.keys(rounds).length===0)&&
    Object.entries(rounds).every(([round,lineup])=>
      mirrorRounds.some(candidate=>String(candidate)===round)&&isMirrorLineup(lineup))&&
    (lineupIds===undefined||(lineupIds!==null&&typeof lineupIds==='object'&&!Array.isArray(lineupIds)&&
      Object.entries(lineupIds).every(([round,id])=>
        Object.hasOwn(rounds,round)&&typeof id==='string'&&lineupIdPattern.test(id)&&id.endsWith('-'+round))));
}

type CurrentOpponent={stage:number;mirrors?:MirrorBundle};

export function mirrorLineup(run:CurrentOpponent,stage=run.stage){
  const round=stage+1;
  const bundle=run.mirrors;
  return bundle?.ruleset===BATTLE_RULESET&&isMirrorRound(round)?
    bundle.rounds[round]:undefined;
}

export function needsMirrorLineups(run:CurrentOpponent){
  return mirrorRounds.some(round=>round>run.stage&&!mirrorLineup(run,round-1));
}

export function saveMissingMirrorLineups(run:CurrentOpponent,bundle:MirrorBundle,firstUpcomingRound:number){
  if(bundle.ruleset!==BATTLE_RULESET||!bundle.batchId)return false;
  const current=run.mirrors?.batchId===bundle.batchId?run.mirrors:undefined;
  const mirrors:MirrorBundle={ruleset:BATTLE_RULESET,batchId:bundle.batchId,rounds:{...current?.rounds}};
  const ids={...current?.lineupIds};
  let changed=false;
  for(const round of mirrorRounds){
    const lineup=bundle.rounds[round];
    if(round<firstUpcomingRound||!lineup||mirrors.rounds[round])continue;
    mirrors.rounds[round]=lineup;
    const id=bundle.lineupIds?.[round];
    if(id)ids[round]=id;
    changed=true;
  }
  if(changed)run.mirrors=Object.keys(ids).length?{...mirrors,lineupIds:ids}:mirrors;
  return changed;
}

function savedLineupCode(lineup:Lineup){
  const key=JSON.stringify([lineup.starters,lineup.reserves].map(group=>group.map(unit=>
    [unit.kind,unit.atk,unit.hp,unit.armor,unit.tag??'',unit.lamp,unit.dirgeSummons])));
  let hash=0x811c9dc5;
  for(let index=0;index<key.length;index++)hash=Math.imul(hash^key.charCodeAt(index),0x01000193);
  return (hash>>>0).toString(16).padStart(8,'0');
}

export function opponentName(run:CurrentOpponent,stage=run.stage){
  const round=stage+1;
  const lineup=mirrorLineup(run,stage);
  if(!lineup)return 'player-npc-'+round;
  const id=isMirrorRound(round)?run.mirrors?.lineupIds?.[round]:undefined;
  const code=id?id.slice(0,8):savedLineupCode(lineup);
  return 'player-'+code+'-'+round;
}
