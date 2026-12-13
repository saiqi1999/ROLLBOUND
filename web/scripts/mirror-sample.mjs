import {createHash} from 'node:crypto';
import {mkdir,readFile,rename,writeFile} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {setTimeout as sleep} from 'node:timers/promises';
import {BATTLE_RULESET} from '../src/battle/model.ts';
import {isMirrorBundle,isMirrorLineup,mirrorRounds} from '../src/mirror-lineups.ts';
import {MIRROR_BATCH_ID,shadowSelection} from '../src/shadow-selection.ts';

export const defaultSample='.generated/shadows.json';
const url=new URL('https://rollbound.cardinal-99.workers.dev/api/mirrors');
url.searchParams.set('ruleset',String(BATTLE_RULESET));
export const digest=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');

export function validateSample(sample){
  if(sample?.ruleset!==BATTLE_RULESET||sample.batchId!==MIRROR_BATCH_ID)throw Error('Wrong mirror ruleset or batch');
  for(const round of mirrorRounds){
    const rows=sample.rounds?.[round];
    if(!Array.isArray(rows)||!rows.length||!rows.every(isMirrorLineup)||new Set(rows.map(digest)).size!==rows.length){
      throw Error('Invalid, empty or duplicated shadow sample at round '+round);
    }
  }
  return sample;
}

export function appendBundle(sample,bundle){
  if(!isMirrorBundle(bundle)||bundle.batchId!==MIRROR_BATCH_ID||!mirrorRounds.every(round=>bundle.rounds[round])){
    throw Error('Live mirrors incomplete or stale. Refusing NPC substitution.');
  }
  // The public match endpoint samples each round independently. Never store player run IDs.
  for(const round of mirrorRounds){
    const rows=sample.rounds[round],lineup=bundle.rounds[round];
    const hash=digest(lineup);
    if(!rows.some(row=>digest(row)===hash))rows.push(lineup);
  }
  sample.requests++;
}

async function collect(path,limit){
  if(!Number.isSafeInteger(limit)||limit<1||limit>200)throw Error('Expected 1–200 total draws');
  await mkdir(dirname(path),{recursive:true});
  let sample;
  try{sample=validateSample(JSON.parse(await readFile(path,'utf8')));}
  catch(error){
    if(error.code!=='ENOENT')throw error;
    sample={source:url.href,ruleset:BATTLE_RULESET,batchId:MIRROR_BATCH_ID,requests:0,
      rounds:Object.fromEntries(mirrorRounds.map(round=>[round,[]]))};
  }
  const counts=()=>mirrorRounds.map(round=>sample.rounds[round].length);
  let retries=0;
  while(sample.requests<limit&&Math.min(...counts())<shadowSelection.target){
    if(sample.requests||retries)await sleep(5500);
    let response;
    try{
      response=await fetch(url,{headers:{Origin:'https://saiqi1999.github.io'},cache:'no-store',
        signal:AbortSignal.timeout(15000),redirect:'error'});
    }catch(error){
      if(++retries>3)throw error;
      continue;
    }
    if(!response.ok){
      if(++retries>3||response.status!==429&&response.status<500)throw Error('Mirror lookup HTTP '+response.status);
      await sleep(response.status===429?60_000:10_000);
      continue;
    }
    retries=0;
    appendBundle(sample,await response.json());
    sample.capturedAt=new Date().toISOString();
    await writeFile(path+'.tmp',JSON.stringify(sample));
    await rename(path+'.tmp',path);
    console.log(sample.requests,counts().join('/'));
  }
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  await collect(process.argv[2]??defaultSample,Number(process.argv[3]??80));
}
