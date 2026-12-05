import {BATTLE_RULESET,FIELD_LIMIT} from './battle/model.ts';
import {encounters} from './data.ts';
import {isLineup,type Lineup} from './lineup-log.ts';

export const mirrorRounds=[1,2,3,4,5,6,7,8,9] as const;
export const LEGACY_MIRROR_RULESET=4;
type MirrorRound=(typeof mirrorRounds)[number];
export type MirrorBundle={ruleset:number;rounds:Partial<Record<MirrorRound,Lineup>>};

export function isMirrorRound(round:number):round is MirrorRound{
  return mirrorRounds.some(candidate=>candidate===round);
}

export function isMirrorLineup(value:unknown):value is Lineup{
  return isLineup(value)&&value.starters.length<=FIELD_LIMIT&&
    [...value.starters,...value.reserves].every(unit=>!unit.cloneOf);
}

export function isMirrorBundle(value:unknown):value is MirrorBundle{
  if(!value||typeof value!=='object')return false;
  const {ruleset,rounds}=value as Partial<MirrorBundle>;
  return (ruleset===BATTLE_RULESET||ruleset===LEGACY_MIRROR_RULESET)&&rounds!=null&&typeof rounds==='object'&&!Array.isArray(rounds)&&
    Object.entries(rounds).every(([round,lineup])=>
      mirrorRounds.some(candidate=>String(candidate)===round)&&isMirrorLineup(lineup));
}

type CurrentOpponent={stage:number;mirrors?:MirrorBundle};

export function mirrorLineup(run:CurrentOpponent,stage=run.stage){
  const round=stage+1;
  const bundle=run.mirrors;
  return bundle&&(bundle.ruleset===BATTLE_RULESET||bundle.ruleset===LEGACY_MIRROR_RULESET)&&isMirrorRound(round)?
    bundle.rounds[round]:undefined;
}

export function needsMirrorLineups(run:CurrentOpponent){
  return mirrorRounds.some(round=>round>run.stage&&!mirrorLineup(run,round-1));
}

export function saveMissingMirrorLineups(run:CurrentOpponent,bundle:MirrorBundle,firstUpcomingRound:number){
  const mirrors:MirrorBundle={ruleset:BATTLE_RULESET,rounds:{...run.mirrors?.rounds}};
  let changed=false;
  for(const round of mirrorRounds){
    const lineup=bundle.rounds[round];
    if(round<firstUpcomingRound||!lineup||mirrors.rounds[round])continue;
    mirrors.rounds[round]=lineup;
    changed=true;
  }
  if(changed)run.mirrors=mirrors;
  return changed;
}

export function opponentName(run:CurrentOpponent,stage=run.stage){
  return encounters[stage].name+(mirrorLineup(run,stage)?' · 影子对手':'');
}
