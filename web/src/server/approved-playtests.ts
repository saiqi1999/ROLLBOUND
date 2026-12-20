import {BATTLE_RULESET,COMBAT} from '../battle/model.ts';
import {createBattle,simulateBattleWindow} from '../battle/resolve.ts';
import {hasRace,units} from '../data.ts';
import type {Lineup} from '../lineup-log.ts';
import {normalizeAppliedTag} from '../magic-tags.ts';
import {isMirrorLineup,isMirrorRound,mirrorRounds,type MirrorRound} from '../mirror-lineups.ts';
import type {PlaytestRun} from '../playtest-run.ts';
import {composition,lineupDistance,selectShadowOpponents,shadowSelection} from '../shadow-selection.ts';
import type {MirrorPool} from './match-mirrors.ts';
import {readArchive,type PlaytestKV} from './playtest-archive.ts';

type ShadowRecord={runId:string;seed:number;lineup:Lineup};
export type ShadowTask={round:MirrorRound;rows:readonly ShadowRecord[];start:number;end:number};
type ShadowScores={winRates:number[];fights:number;draws:number};
const SEED=12121527;
const boutsPerTask=700;

function repeatCount(round:MirrorRound){
  return round>=8?8:1;
}

function seedFor(...values:number[]){
  let seed=0x811c9dc5;
  for(const value of values)seed=Math.imul(seed^value,0x01000193);
  return (seed^(seed>>>16))>>>0;
}

function opponentRoster({starters,reserves,undeadAura=0}:Lineup){
  return [...starters,...reserves].map(({id,kind,atk,hp,armor,tag,lamp})=>({
    id,kind,lamp,gainedAttack:atk-units[kind].atk-(hasRace(kind,'undead')?undeadAura:0),gainedHealth:hp-units[kind].hp,startingArmor:armor,
    tag:normalizeAppliedTag(tag),
  }));
}

function identity(lineup:Lineup){
  return (lineup.undeadAura??0)+':'+JSON.stringify([lineup.starters,lineup.reserves].map(group=>group.map(
    ({kind,atk,hp,armor,tag,lamp})=>JSON.stringify([kind,atk,hp,armor,normalizeAppliedTag(tag)??'',lamp]),
  ).sort()));
}

export function collectShadowRounds(runs:readonly PlaytestRun[]){
  const records=runs.filter(run=>run.battles.some(battle=>battle.ruleset===BATTLE_RULESET))
    .sort((a,b)=>a.finishedAt-b.finishedAt||a.runId.localeCompare(b.runId));
  const rounds=new Map<MirrorRound,ShadowRecord[]>(mirrorRounds.map(round=>[round,[]]));
  for(const run of records){
    for(const battle of run.battles){
      if(battle.ruleset!==BATTLE_RULESET||!isMirrorRound(battle.round))continue;
      const lineup={...battle.lineup,starters:battle.lineup.starters.filter(unit=>!unit.cloneOf),reserves:battle.lineup.reserves};
      if(isMirrorLineup(lineup))rounds.get(battle.round)!.push({runId:run.runId,seed:battle.seed,lineup});
    }
  }
  return {runs:records.length,rounds};
}

export function simulateShadowScores({round,rows,start,end}:ShadowTask):ShadowScores{
  const repeats=repeatCount(round);
  const options={captureEvents:false,captureFrames:false,tickLimit:COMBAT.maxTicks};
  const rosters=rows.map(({lineup})=>opponentRoster(lineup));
  let fights=0,draws=0;
  const winRates=rows.slice(start,end).map((candidate,offset)=>{
    let wins=0,count=0;
    for(const [i,opponent] of rows.entries()){
      if(i===start+offset)continue;
      for(let attempt=0;attempt<repeats;attempt++){
        const battle=createBattle({
          stage:round-1,id:'shadow-selection',seed:seedFor(round,opponent.seed,candidate.seed,attempt,681293),
          allies:rosters[i],undeadAura:opponent.lineup.undeadAura,recordedAllies:!!opponent.lineup.undeadAura,enemies:candidate.lineup,openingSpells:[],
        });
        const {outcome}=simulateBattleWindow(battle,options);
        if(outcome===undefined)throw Error('Simulation did not finish.');
        if(outcome==='落败')wins++;
        if(outcome==='平局')draws++;
        count++;
      }
    }
    fights+=count;
    return count?wins/count:0;
  });
  return {winRates,fights,draws};
}

export function simulateShadowRound(round:MirrorRound,rows:readonly ShadowRecord[]){
  const {winRates,fights,draws}=simulateShadowScores({round,rows,start:0,end:rows.length});
  const {eligible,selected}=rankShadowRound(round,rows,winRates);
  const nearest=selected.length<2?null:selected.reduce((sum,candidate)=>
    sum+Math.min(...selected.filter(other=>candidate!==other).map(other=>lineupDistance(candidate.vector,other.vector))),0)/selected.length;
  return {
    round,records:rows.length,eligible,fights,draws,nearest,
    selected:selected.map(({runId,winRate})=>({runId,winRate})),
  };
}

function rankShadowRound(round:MirrorRound,rows:readonly ShadowRecord[],winRates:readonly number[]){
  if(rows.length!==winRates.length)throw Error('Missing shadow simulation results.');
  const candidates=rows.map((candidate,index)=>({
    ...candidate,winRate:winRates[index],identity:identity(candidate.lineup),vector:composition(candidate.lineup),
  }));
  const eligible=candidates.filter(({winRate})=>
    winRate>=shadowSelection.minWinRate&&winRate<=shadowSelection.maxWinRate);
  return {
    eligible:new Set(eligible.map(candidate=>candidate.identity)).size,
    selected:selectShadowOpponents(candidates,seedFor(round,SEED)),
  };
}

export async function buildApprovedPool(
  kv:PlaytestKV,batchId:string,simulate:(task:ShadowTask)=>Promise<number[]>,
):Promise<MirrorPool>{
  const archive=await readArchive(kv,true);
  const {rounds}=collectShadowRounds(Object.values(archive.runs));
  const results=await Promise.all([...rounds].filter(([,rows])=>rows.length>1).map(async ([round,rows])=>{
    // Each Durable Object request only evaluates a slice of the matchups.
    const candidatesPerTask=Math.max(1,Math.floor(boutsPerTask/((rows.length-1)*repeatCount(round))));
    const pending=[];
    for(let start=0;start<rows.length;start+=candidatesPerTask){
      const end=Math.min(start+candidatesPerTask,rows.length);
      pending.push(simulate({round,rows,start,end}));
    }
    const winRates=(await Promise.all(pending)).flat();
    const {selected}=rankShadowRound(round,rows,winRates);
    return [round,selected.map(({runId,lineup})=>({runId,lineup}))] as const;
  }));
  const roundsWithMirrors=Object.fromEntries(results.filter(([,opponents])=>opponents.length));
  if(!Object.keys(roundsWithMirrors).length)throw Error('No lineup meets the current mirror criteria.');
  return {schemaVersion:2,batchId,ruleset:BATTLE_RULESET,rounds:roundsWithMirrors};
}
