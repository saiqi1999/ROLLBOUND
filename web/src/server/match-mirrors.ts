import {BATTLE_RULESET} from '../battle/model.ts';
import type {Lineup} from '../lineup-log.ts';
import {mirrorRounds,type MirrorBundle,type MirrorRound} from '../mirror-lineups.ts';
import type {PlaytestKV} from './playtest-archive.ts';

export const approvedMirrorsKey='mirror:approved';
type ApprovedMirror={runId:string;lineup:Lineup};
export type MirrorPool={
  schemaVersion:2;
  batchId:string;
  ruleset:number;
  rounds:Partial<Record<MirrorRound,ApprovedMirror[]>>;
};

export async function readApprovedMirrors(kv:PlaytestKV){
  const pool=JSON.parse(await kv.get(approvedMirrorsKey)??'null') as MirrorPool|null;
  return pool?.schemaVersion===2&&pool.ruleset===BATTLE_RULESET?pool:undefined;
}

export function mirrorReceipt(pool:MirrorPool){
  const counts:Partial<Record<MirrorRound,number>>={};
  const runs=new Set<string>();
  let lineups=0;
  for(const round of mirrorRounds){
    const opponents=pool.rounds[round];
    if(!opponents?.length)continue;
    counts[round]=opponents.length;
    lineups+=opponents.length;
    for(const {runId} of opponents)runs.add(runId);
  }
  return {batchId:pool.batchId,ruleset:pool.ruleset,runs:runs.size,lineups,rounds:counts};
}

export function matchMirrors(pool:MirrorPool|undefined):MirrorBundle{
  if(pool?.schemaVersion!==2||pool.ruleset!==BATTLE_RULESET)pool=undefined;
  const rounds:MirrorBundle['rounds']={};
  const lineupIds:NonNullable<MirrorBundle['lineupIds']>={};
  for(const round of mirrorRounds){
    const states=pool?.rounds[round];
    if(!states?.length)continue;
    const {runId,lineup}=states[Math.floor(Math.random()*states.length)];
    rounds[round]=lineup;
    lineupIds[round]=runId+'-'+round;
  }
  return {ruleset:BATTLE_RULESET,batchId:pool?.batchId??'',rounds,lineupIds};
}
