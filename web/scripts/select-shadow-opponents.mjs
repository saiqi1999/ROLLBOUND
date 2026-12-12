import {readFile} from 'node:fs/promises';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
import {BATTLE_RULESET} from '../src/battle/model.ts';
import {collectShadowRounds,simulateShadowRound} from '../src/server/approved-playtests.ts';
import {isCompletedPlaytestRun} from '../src/server/playtest-archive.ts';

async function selectArchive(input){
  const archive=JSON.parse(await readFile(input,'utf8'));
  if(archive?.schemaVersion!==1||!archive.runs||Array.isArray(archive.runs))throw Error('Expected a JSON playtest archive.');
  const records=Object.values(archive.runs).filter(run=>run?.battles?.some(battle=>battle.ruleset===BATTLE_RULESET));
  if(!records.length||!records.every(isCompletedPlaytestRun))throw Error('Expected completed runs in the current ruleset.');
  const {runs,rounds}=collectShadowRounds(records);
  const all=await Promise.all([...rounds].map(([round,rows])=>new Promise((resolve,reject)=>{
    const worker=new Worker(new URL(import.meta.url),{workerData:{round,rows}});
    worker.once('message',summary=>{
      console.error(`Round ${round}: ${summary.selected.length}/${summary.eligible} eligible, ${summary.fights} bouts`);
      resolve(summary);
    });
    worker.once('error',reject);
    worker.once('exit',code=>{if(code)reject(Error('Simulation worker exited with '+code));});
  })));
  const safeRounds=all.map(({selected,...summary})=>({
    ...summary,selected:selected.length,
    averageWinRate:selected.length?selected.reduce((sum,opponent)=>sum+opponent.winRate,0)/selected.length:null,
  }));
  console.log(JSON.stringify({
    ruleset:BATTLE_RULESET,runs,fights:all.reduce((sum,round)=>sum+round.fights,0),
    selectedRuns:new Set(all.flatMap(round=>round.selected.map(opponent=>opponent.runId))).size,
    lineups:all.reduce((sum,round)=>sum+round.selected.length,0),
    rounds:safeRounds,
  },null,2));
}

if(isMainThread){
  const [input]=process.argv.slice(2);
  if(!input)throw Error('Usage: select-shadow-opponents.mjs <playtest-export.json>');
  await selectArchive(input);
}else{
  parentPort.postMessage(simulateShadowRound(workerData.round,workerData.rows));
}
