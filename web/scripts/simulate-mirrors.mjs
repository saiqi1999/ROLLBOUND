import {availableParallelism} from 'node:os';
import {Worker,workerData,isMainThread,parentPort} from 'node:worker_threads';
import {hasRace,unitRaces,shopKinds} from '../src/data.ts';
import {newRun,startBattle,simulateBattleWindow,commitBattleWindow,advance} from '../src/engine.ts';
import {COMBAT} from '../src/battle/model.ts';
import {expeditionProgress,EXPEDITION_TROPHIES} from '../src/expedition.ts';
import {mirrorLineup,mirrorRounds} from '../src/mirror-lineups.ts';
import {unitStats} from '../src/shop/model.ts';
import {digest,validateSample} from './mirror-sample.mjs';
import {factions,playShop} from './shop-policy.mjs';

// Skip just the direct purchase. Random summons and all game rules are unchanged.
export const skip={human:'wizard',orc:'eliteOrc',undead:'king',demon:'flailBearer'};
export const plans=factions.flatMap(race=>[
  {race,style:'focus',monsters:false},
  ...(race==='monster'?[]:[{race,style:'open',monsters:true},{race,style:'open',monsters:false}]),
  ...(shopKinds.includes(skip[race])?[{race,style:'open',monsters:true,skip:skip[race]}]:[]),
]);
export const planId=p=>p.race+'-'+p.style+(p.probe?'-test-'+p.probe:'')+
  (p.skip?'-skip-'+p.skip:p.style==='open'&&!p.monsters?'-no-monsters':'');

export function unitPlans(kind,{race,priority}={}){
  if(!shopKinds.includes(kind))throw Error('Unknown shop unit '+kind);
  if(race&&!factions.includes(race))throw Error('Unknown race '+race);
  if(priority!==undefined&&(!Number.isFinite(priority)||priority<=0||priority>250))throw Error('Priority must be in (0, 250]');
  // Dual-race units get both home builds. Monsters also get the four support builds.
  const targets=race?[race]:hasRace(kind,'monster')?factions:unitRaces(kind);
  return targets.flatMap(race=>{
    const allow={race,style:race==='monster'?'focus':'open',monsters:true,probe:kind,priority};
    return [allow,{...allow,skip:kind}];
  });
}

// Draws are independent of the game's RNG and of all decisions taken within a campaign.
export function schedule(sample,index){
  const entropy=Buffer.from(digest(['paired-v1',index]),'hex');
  return {
    seed:entropy.readUInt32LE(0),
    indices:mirrorRounds.map(r=>Math.floor(entropy.readUInt16LE(4+2*(r-1))*sample.rounds[r].length/65536)),
  };
}

const increment=(obj,key)=>{obj[key]=(obj[key]??0)+1;};
export function challenge(sample,index,plan,{trace=false,animated=false}={}){
  const {seed,indices}=schedule(sample,index);
  const run=newRun(seed);
  run.mirrors={batchId:sample.batchId,ruleset:sample.ruleset,rounds:{}};
  const battles=[],actions={},purchases={},tags={};
  let fallback=0,matchingBuys=0;
  const exposure={seen:false,affordable:false,firstBuy:null};
  const observe=plan.probe?(offers,gold)=>{
    const offer=offers.find(o=>!o.sold&&o.type==='unit'&&o.kinds[0]===plan.probe);
    if(!offer)return;
    exposure.seen=true;
    if(offer.price<=gold)exposure.affordable=true;
  }:undefined;
  while(run.phase==='shop'){
    const round=run.stage+1,opponent=sample.rounds[round][indices[run.stage]];
    run.mirrors.rounds[round]=opponent;
    if(!opponent||mirrorLineup(run)!==opponent)throw Error('Missing shadow at round '+round);
    const steps=[];
    playShop(run,opponent,plan,action=>{
      increment(actions,action.type);
      if(action.type==='unit'||action.type==='spell')increment(purchases,action.kind);
      if(action.type==='unit'&&hasRace(action.kind,plan.race))matchingBuys++;
      if(action.tag)increment(tags,action.tag);
      if(action.fallback)fallback++;
      if(action.type==='unit'&&action.kind===plan.probe)exposure.firstBuy??=round;
      if(trace)steps.push(action);
    },observe);
    const gold=run.gold;
    if(!startBattle(run))throw Error('Cannot start combat');
    const roster=run.roster;
    const affinity=roster.filter(u=>hasRace(u.kind,plan.race)).length/roster.length;
    const attack=roster.reduce((sum,u)=>sum+unitStats(u).attack,0);
    const unsafeStats=roster.some(u=>{
      const {attack,health}=unitStats(u);
      return !Number.isSafeInteger(attack)||!Number.isSafeInteger(health);
    });
    if(!Number.isFinite(attack))throw Error('Non-finite attack at round '+round);
    const details=trace?{steps,gold,roster:roster.map(u=>({kind:u.kind,...unitStats(u)}))}:{};
    while(run.phase==='battle'){
      const window=simulateBattleWindow(run.battle,animated?{}:{
        captureEvents:false,captureFrames:false,tickLimit:COMBAT.maxTicks,
      });
      if(!commitBattleWindow(run,window))throw Error('Battle commit failed');
    }
    if(run.phase!=='result')throw Error('Battle not resolved');
    battles.push({round,opponent:indices[run.stage],outcome:run.results.at(-1),affinity,attack,unsafeStats,...details});
    advance(run);
  }
  const {cleared,trophies,finished}=expeditionProgress(run.results);
  if(!finished)throw Error('Campaign ended prematurely');
  return {index,seed,cleared,trophies,battles,actions,purchases,tags,fallback,matchingBuys,exposure};
}

function batch(sample,indices,arms){
  const rows=[];
  for(const index of indices){
    for(const plan of arms){
      try{rows.push({plan:planId(plan),...challenge(sample,index,plan)});}
      catch(error){throw Error(planId(plan)+' index '+index+': '+error.stack);}
    }
  }
  return rows;
}

export async function evaluate(sample,count,start,arms=plans,jobs=Math.min(6,availableParallelism())){
  validateSample(sample);
  if(!Number.isSafeInteger(count)||count<1||!Number.isSafeInteger(start)||start<0||!Number.isSafeInteger(start+count))throw Error('Invalid sample range');
  if(!Number.isInteger(jobs)||jobs<1||jobs>32)throw Error('Invalid worker count');
  if(!arms.length||new Set(arms.map(planId)).size!==arms.length)throw Error('Expected unique strategy arms');
  jobs=Math.min(count,jobs);
  const indices=Array.from({length:count},(_,i)=>start+i);
  if(jobs===1)return batch(sample,indices,arms);
  const chunks=await Promise.all(Array.from({length:jobs},(_,id)=>new Promise((resolve,reject)=>{
    const worker=new Worker(new URL(import.meta.url),{workerData:{sample,arms,indices:indices.filter((_,i)=>i%jobs===id)}});
    worker.once('message',resolve);
    worker.once('error',reject);
    worker.once('exit',code=>{if(code)reject(Error('Worker exited with code '+code));});
  })));
  return chunks.flat().sort((a,b)=>a.index-b.index);
}

const sum=values=>values.reduce((a,b)=>a+b,0);
const mean=values=>values.length?sum(values)/values.length:null;
const median=values=>values.length?values.sort((a,b)=>a-b)[Math.floor(values.length/2)]:null;
function totals(rows,field){
  const out={};
  for(const row of rows)for(const [key,value] of Object.entries(row[field]))out[key]=(out[key]??0)+value;
  return out;
}

export function summarize(rows){
  const n=rows.length,clears=rows.filter(row=>row.cleared).length;
  const z=1.96,p=clears/n,denom=1+z*z/n;
  const center=(p+z*z/(2*n))/denom,margin=z*Math.sqrt((p*(1-p)+z*z/(4*n))/n)/denom;
  const battles=rows.flatMap(row=>row.battles);
  const wins=battles.filter(b=>b.outcome==='胜利').length;
  return {n,clears,clearRate:p,interval95:[Math.max(0,center-margin),Math.min(1,center+margin)],
    battles:battles.length,wins,winRate:wins/battles.length,meanTrophies:wins/n,
    unsafeCases:rows.flatMap(row=>row.battles.filter(b=>b.unsafeStats||!Number.isSafeInteger(b.attack))
      .map(b=>({index:row.index,round:b.round,unsafeUnits:b.unsafeStats}))).slice(0,10),
    distribution:Array.from({length:EXPEDITION_TROPHIES+1},(_,wins)=>rows.filter(r=>r.trophies===wins).length),
    buyAffinity:sum(rows.map(r=>r.matchingBuys))/sum(rows.map(r=>r.actions.unit)),
    meanAffinity:mean(rows.map(row=>row.battles.at(-1).affinity)),
    usedMonster:rows.filter(r=>Object.keys(r.purchases).some(k=>shopKinds.includes(k)&&hasRace(k,'monster'))).length,
    fallback:sum(rows.map(r=>r.fallback)),actions:totals(rows,'actions'),purchases:totals(rows,'purchases'),tags:totals(rows,'tags'),
    rounds:mirrorRounds.map(round=>{
      const played=battles.filter(b=>b.round===round);
      const wins=played.filter(b=>b.outcome==='胜利').length;
      return {round,n:played.length,wins,draws:played.filter(b=>b.outcome==='平局').length,
        winRate:played.length?wins/played.length:null,opponents:new Set(played.map(b=>b.opponent)).size,
        unsafeAttack:played.filter(b=>!Number.isSafeInteger(b.attack)).length,
        unsafeUnits:played.filter(b=>b.unsafeStats).length,
        medianAttack:median(played.map(b=>b.attack)),affinity:mean(played.map(b=>b.affinity))};
    })};
}

export function paired(left,right){
  if(!left.length||left.length!==right.length||left.some((r,i)=>r.index!==right[i].index))throw Error('Unpaired campaigns');
  const n=left.length;
  const gained=left.filter((r,i)=>r.cleared&&!right[i].cleared).length;
  const lost=left.filter((r,i)=>!r.cleared&&right[i].cleared).length;
  const delta=(gained-lost)/n;
  const margin=1.96*Math.sqrt(Math.max(0,(gained+lost)/n-delta*delta)/(n-1));
  const meanTrophyDelta=mean(left.map((r,i)=>r.trophies-right[i].trophies));
  return {gained,lost,delta,meanTrophyDelta,interval95:n>1&&gained+lost>0?[Math.max(-1,delta-margin),Math.min(1,delta+margin)]:null};
}

export function report(sample,rows,arms){
  const groups=new Map(arms.map(p=>[planId(p),[]]));
  for(const row of rows)groups.get(row.plan).push(row);
  const summaries={},contrasts={},trials=[];
  for(const [id,group] of groups)summaries[id]=summarize(group);
  for(const p of arms){
    if(p.skip)continue;
    const id=planId(p),left=groups.get(id);
    if(p.probe){
      const right=groups.get(planId({...p,skip:p.probe}));
      const effect=paired(left,right);
      const bought=left.filter(r=>r.exposure.firstBuy!==null);
      const affordable=left.filter(r=>r.exposure.affordable).length;
      if(right.some(r=>r.purchases[p.probe]))throw Error('Control bought the excluded unit');
      trials.push({unit:p.probe,race:p.race,priority:p.priority??null,
        seen:left.filter(r=>r.exposure.seen).length,affordable,bought:bought.length,
        copies:sum(bought.map(r=>r.purchases[p.probe])),medianFirstBuy:median(bought.map(r=>r.exposure.firstBuy)),
        allowed:summaries[id].clearRate,skipped:summaries[planId({...p,skip:p.probe})].clearRate,
        ...effect,limitedCoverage:bought.length<30||effect.gained+effect.lost<10});
    }else if(p.style==='open'&&p.monsters){
      const race=p.race;
      contrasts[race+'-support']=paired(left,groups.get(race+'-open-no-monsters'));
      contrasts[race+'-flexibility']=paired(left,groups.get(race+'-focus'));
      if(skip[race]&&groups.has(id+'-skip-'+skip[race])){
        contrasts[race+'-buy-'+skip[race]]=paired(left,groups.get(id+'-skip-'+skip[race]));
      }
    }
  }
  const first=groups.values().next().value;
  const meta={source:sample.source,capturedAt:sample.capturedAt,requests:sample.requests,batchId:sample.batchId,
    ruleset:sample.ruleset,counts:mirrorRounds.map(r=>sample.rounds[r].length),hash:digest(sample.rounds),
    start:first[0].index,count:first.length,schedule:'paired-v1'};
  return {meta,summaries,contrasts,trials};
}

if(!isMainThread&&workerData?.arms)parentPort.postMessage(batch(workerData.sample,workerData.indices,workerData.arms));
