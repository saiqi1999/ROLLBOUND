import assert from 'node:assert/strict';
import test from 'node:test';
import {encounters} from '../src/data.ts';
import {advance,currentAttack,maxHealth,newRun,startBattle} from '../src/engine.ts';
import {EXPEDITION_TROPHIES} from '../src/expedition.ts';
import {BATTLE_RULESET} from '../src/lineup-log.ts';
import {isMirrorBundle,needsMirrorLineups,opponentName,saveMissingMirrorLineups} from '../src/mirror-lineups.ts';
import {finishedPlaytestRun,recordPlaytestBattle} from '../src/playtest-run.ts';
import {PlaytestArchive,receivePlaytestRun} from '../src/server/playtest-worker.ts';
import {digestOf,legacyRunKey,playtestArchiveKey,playtestRunPrefix,runKey} from '../src/server/playtest-archive.ts';
import {approvedMirrorsKey} from '../src/server/match-mirrors.ts';
import {recruit} from '../src/shop/rules.ts';
import {MIRROR_BATCH_ID} from '../src/shadow-selection.ts';

const origin='https://saiqi1999.github.io';
const endpoint='https://playtest.example/api/lineup-runs';
const timestamp=1795478400000;

function finishBattle(run,result,phase=result==='胜利'?'result':'end'){
  assert.ok(startBattle(run));
  run.lineupRunId='a'.repeat(32);
  const opening=run.battle;
  opening.lineupLog={
    id:(run.stage+1).toString(16).padStart(32,'0'),startedAt:timestamp+run.stage,ruleset:BATTLE_RULESET,
  };
  run.history=[opening];
  run.battle={...opening,runtime:{...opening.runtime,tick:100}};
  run.results[run.stage]=result;
  run.phase=phase;
  recordPlaytestBattle(run,timestamp+10);
}

function finishedRun(){
  const run=newRun(32);
  recruit(run,'soldier');
  finishBattle(run,'胜利');
  advance(run);
  finishBattle(run,'落败');
  return run;
}

function storage(limited=false){
  const rows=new Map();
  const states=new Map();
  const objects=new Map();
  const reads=[];
  let writes=0;
  let rejectedKey;
  let unlistedKey;
  const env={
    PLAYTEST_ORIGIN:origin,
    PLAYTEST_LIMITER:{async limit(){return {success:!limited};}},
    PLAYTEST_RUNS:{
      async get(key){
        reads.push(...(Array.isArray(key)?key:[key]));
        return Array.isArray(key)?new Map(key.map(name=>[name,rows.get(name)??null])):rows.get(key)??null;
      },
      async list({prefix,limit,cursor}){
        const eligible=[...rows.keys()].sort().filter(key=>key.startsWith(prefix)&&key!==unlistedKey&&(!cursor||key>cursor));
        const keys=eligible.slice(0,limit).map(name=>({name}));
        return {list_complete:eligible.length<=limit,keys,cursor:keys.at(-1)?.name};
      },
      async put(key,value){
        if(key===rejectedKey)throw Error('KV write failed.');
        writes++;rows.set(key,value);
      },
      async delete(key){rows.delete(key);},
    },
  };
  env.PLAYTEST_ARCHIVE={getByName(name){
    if(!states.has(name))states.set(name,new Map());
    const state=states.get(name);
    if(!objects.has(name))objects.set(name,new PlaytestArchive({storage:{
      async get(key){return state.get(key);},
      async put(key,value){state.set(key,value);},
    }},env));
    return objects.get(name);
  }};
  return {env,rows,reads,states,restart:()=>objects.clear(),writes:()=>writes,rejectPut:key=>{rejectedKey=key;},
    hideFromList:key=>{unlistedKey=key;}};
}

function request(value,{method='POST',source=origin}={}){
  return new Request(endpoint,{method,headers:{origin:source,'content-type':'application/json'},
    body:method==='POST'?JSON.stringify(value):undefined});
}

function mirrorRequest(ruleset=BATTLE_RULESET){
  return new Request(`https://playtest.example/api/mirrors?ruleset=${ruleset}`,{headers:{origin}});
}

function approveRequest(batchId=MIRROR_BATCH_ID,source=origin){
  return new Request('https://playtest.example/api/approve-playtests',{
    method:'POST',body:batchId,headers:{origin:source},
  });
}

function withRunId(report,runId){
  return {...report,runId,battles:report.battles.map(battle=>({...battle,runId}))};
}

function seedMirrorCandidates(storage,report){
  const extremes=[[1,'b'],[999,'c']].map(([stat,code])=>withRunId({
    ...report,battles:report.battles.map(battle=>({
      ...battle,lineup:{starters:[{id:'0-0',kind:'soldier',atk:stat,hp:stat,armor:0}],reserves:[]},
    })),
  },code.repeat(32)));
  for(const record of [report,...extremes])storage.set(runKey(record),JSON.stringify(record));
}

test('playtest capture survives an in-progress save and prepares one report at the end',()=>{
  let run=newRun(32);
  recruit(run,'soldier');
  finishBattle(run,'胜利');
  assert.equal(finishedPlaytestRun(run),undefined);
  run=JSON.parse(JSON.stringify(run));
  advance(run);
  finishBattle(run,'落败');
  const report=finishedPlaytestRun(run);
  assert.deepEqual(report.battles.map(battle=>[battle.round,battle.result]),[[1,'win'],[2,'loss']]);
  recordPlaytestBattle(run,timestamp+99);
  assert.deepEqual(finishedPlaytestRun(run),report);
  run.playtest={uploaded:true};
  recordPlaytestBattle(run);
  assert.equal(finishedPlaytestRun(run),undefined);
});

test('the seventh trophy records completion on every possible final round',async()=>{
  const {env}=storage();
  for(let round=EXPEDITION_TROPHIES;round<=encounters.length;round++){
    const run=newRun(12);
    run.stage=round-1;
    run.results=[...Array(EXPEDITION_TROPHIES-1).fill('胜利'),...Array(round-EXPEDITION_TROPHIES).fill('落败')];
    recruit(run,'soldier');
    finishBattle(run,'胜利');
    assert.equal(run.phase,'result');
    const report=finishedPlaytestRun(run);
    assert.equal(report.battles[0].round,round);
    assert.equal((await receivePlaytestRun(request(withRunId(report,String(round).repeat(32))),env)).status,201);
  }
});

test('all defeats and draws are preserved when the final heart is spent',async()=>{
  const {env,rows}=storage();
  const run=newRun(32);
  recruit(run,'soldier');
  finishBattle(run,'落败','result');
  assert.equal(finishedPlaytestRun(run),undefined);
  advance(run);
  finishBattle(run,'平局','result');
  assert.equal(finishedPlaytestRun(run),undefined);
  advance(run);
  finishBattle(run,'落败','result');
  const report=finishedPlaytestRun(run);
  assert.deepEqual(report.battles.map(battle=>[battle.round,battle.result]),[[1,'loss'],[2,'draw'],[3,'loss']]);
  assert.equal((await receivePlaytestRun(request(report),env)).status,201);
  assert.deepEqual(JSON.parse(rows.get(runKey(report))),report);
});

test('a ninth-round defeat is complete as soon as the result is recorded',()=>{
  const run=newRun(32);
  run.stage=encounters.length-1;
  run.results=[...Array(EXPEDITION_TROPHIES-1).fill('胜利'),'落败','落败'];
  recruit(run,'soldier');
  finishBattle(run,'落败','result');
  assert.equal(finishedPlaytestRun(run).battles[0].result,'loss');
  advance(run);
  assert.equal(run.phase,'end');
});

test('a replay uses its original timestamped archive key even after a writer restart',async()=>{
  const {env,rows,restart,writes}=storage();
  const report=finishedPlaytestRun(finishedRun());
  const preflight=await receivePlaytestRun(request(null,{method:'OPTIONS'}),env);
  assert.equal(preflight.status,204);
  assert.equal(preflight.headers.get('access-control-allow-origin'),origin);
  assert.equal((await receivePlaytestRun(request(report),env)).status,201);
  restart();
  const key=runKey(report);
  assert.deepEqual([...rows.keys()],[key]);
  assert.deepEqual(JSON.parse(rows.get(key)),report);
  rows.delete(key); // Simulate reading KV from a cold location.
  assert.equal((await receivePlaytestRun(request(report),env)).status,204);
  assert.equal((await receivePlaytestRun(request({...report,finishedAt:report.finishedAt+1}),env)).status,409);
  assert.equal(rows.size,0);
  assert.equal(writes(),1);
});

test('the Pages export downloads complete runs without including the approved mirror pack',async()=>{
  const {env,rows,writes}=storage();
  const run=finishedPlaytestRun(finishedRun());
  const url='https://playtest.example/api/playtest-export';
  const download=()=>receivePlaytestRun(new Request(url,{headers:{origin}}),env);
  rows.set(runKey(run),JSON.stringify(run));
  rows.set(approvedMirrorsKey,JSON.stringify({schemaVersion:1,opponents:[{runId:run.runId,rounds:[4]}]}));
  assert.deepEqual((await (await download()).json()).runs,{[run.runId]:run});

  const response=await download();
  assert.equal(response.status,200);
  assert.equal(response.headers.get('access-control-allow-origin'),origin);
  assert.equal(response.headers.get('content-disposition'),'attachment; filename="rollbound-playtest-all.json"');
  assert.deepEqual(await response.json(),{schemaVersion:1,revision:0,runs:{[run.runId]:run},migrationComplete:true});
  assert.equal((await receivePlaytestRun(new Request(url,{headers:{origin:'https://elsewhere.test'}}),env)).status,403);
  assert.equal(writes(),0);
});

test('concurrent same-timestamp uploads and both legacy formats converge on complete timestamped records',async()=>{
  const {env,rows,hideFromList,rejectPut,restart}=storage();
  const legacy=finishedPlaytestRun(finishedRun());
  const first=withRunId(legacy,'b'.repeat(32));
  const second=withRunId(legacy,'c'.repeat(32));
  const individual=withRunId(legacy,'d'.repeat(32));
  const original=JSON.stringify({schemaVersion:1,revision:5,runs:{[legacy.runId]:legacy,[individual.runId]:individual}});
  rows.set(playtestArchiveKey,original);
  rows.set(legacyRunKey(individual.runId),JSON.stringify(individual));
  rows.set(runKey(individual),JSON.stringify({runId:individual.runId}));
  assert.deepEqual((await Promise.all([first,second].map(report=>receivePlaytestRun(request(report),env))))
    .map(response=>response.status),[201,201]);
  assert.notEqual(runKey(first),runKey(second));
  const download=async()=>(await receivePlaytestRun(new Request('https://playtest.example/api/playtest-export',{headers:{origin}}),env)).json();
  const expected=Object.fromEntries([legacy,individual,first,second].map(run=>[run.runId,run]));
  rejectPut(runKey(individual));
  assert.deepEqual((await download()).runs,expected);
  assert.equal(rows.has(legacyRunKey(individual.runId)),true);
  rejectPut(undefined);
  const staged=await download();
  assert.deepEqual(staged.runs,expected);
  assert.equal(staged.migrationComplete,false);
  assert.equal(rows.has(legacyRunKey(individual.runId)),true);
  hideFromList(runKey(individual));
  await download();
  assert.equal(rows.has(legacyRunKey(individual.runId)),true);
  hideFromList(undefined);
  restart();
  await download();
  assert.equal(rows.has(legacyRunKey(individual.runId)),false);
  await download();
  assert.equal(rows.get(playtestArchiveKey),original);
  assert.deepEqual(JSON.parse(rows.get(runKey(legacy))),legacy);
  await download();
  const final=await download();
  assert.deepEqual(final,{schemaVersion:1,revision:0,runs:expected,migrationComplete:true});
  assert.equal(rows.size,4);
  assert.equal([...rows.keys()].every(key=>key.startsWith(playtestRunPrefix)),true);
  assert.equal((await receivePlaytestRun(request(legacy),env)).status,204);
  assert.equal((await receivePlaytestRun(request({...legacy,finishedAt:legacy.finishedAt+1}),env)).status,409);
});

test('published current mirrors cover all nine rounds with the recorded stats, tags and reserves',async t=>{
  const {env,rows}=storage();
  const base=finishedPlaytestRun(finishedRun());
  const veteran=round=>({id:'0-0',kind:'flameGolem',atk:25+round,hp:47,armor:9,tag:'clone'});
  const reserve={id:'0-1',kind:'soldier',atk:8,hp:17,armor:3,tag:'poisonBurst'};
  const rounds=[1,2,3,4,5,6,7,8,9];
  const report={...base,battles:rounds.map(round=>({
    ...base.battles[0],round,battleId:String(round).padStart(32,'0'),
    lineup:{starters:[veteran(round),{...veteran(round),id:'0-0-clone',tag:undefined,cloneOf:'0-0'}],
      reserves:[reserve]},result:'win',
  }))};
  seedMirrorCandidates(rows,report);
  const none=await receivePlaytestRun(mirrorRequest(),env);
  assert.deepEqual((await none.json()).rounds,{});
  const published=await receivePlaytestRun(approveRequest(),env);
  assert.equal(published.status,200);
  const pool=JSON.parse(rows.get(approvedMirrorsKey)).rounds;
  assert.deepEqual((await published.json()).rounds,Object.fromEntries(rounds.map(round=>[round,pool[round].length])));
  const draws=rounds.map(round=>{
    const index=pool[round].findIndex(opponent=>opponent.runId===report.runId);
    assert.ok(index>=0);
    return (index+.5)/pool[round].length;
  });
  const random=t.mock.method(Math,'random',()=>draws.shift());
  const mirrors=await (await receivePlaytestRun(mirrorRequest(),env)).json();
  random.mock.restore();
  assert.ok(isMirrorBundle(mirrors));
  assert.equal(mirrors.batchId,MIRROR_BATCH_ID);
  assert.deepEqual(mirrors.rounds,Object.fromEntries(rounds.map(round=>[round,{starters:[veteran(round)],reserves:[reserve]}])));
  assert.deepEqual(mirrors.lineupIds,Object.fromEntries(rounds.map(round=>[round,report.runId+'-'+round])));
  assert.equal(isMirrorBundle({...mirrors,lineupIds:{8:report.runId+'-7'}}),false);
  assert.deepEqual(JSON.parse(rows.get(runKey(report))),JSON.parse(JSON.stringify(report)));
  assert.equal((await receivePlaytestRun(mirrorRequest(BATTLE_RULESET-1),env)).status,400);
  assert.equal((await receivePlaytestRun(request(report),env)).status,204);
  assert.equal(JSON.parse(rows.get(approvedMirrorsKey)).batchId,MIRROR_BATCH_ID);

  for(const round of rounds){
    const run=newRun(90);
    run.mirrors=JSON.parse(JSON.stringify(mirrors));
    run.stage=round-1;
    assert.equal(opponentName(run),'player-'+report.runId.slice(0,8)+'-'+round);
    recruit(run,'soldier');
    assert.ok(startBattle(run));
    const enemies=run.battle.units.filter(unit=>unit.side===1);
    const [starter,backup,clone]=enemies;
    assert.deepEqual([currentAttack(starter),maxHealth(starter),starter.shield,starter.tag,starter.field],[25+round,141,9,'clone',true]);
    assert.deepEqual([currentAttack(backup),maxHealth(backup),backup.shield,backup.tag,backup.field],[8,51,3,'poisonBurst',false]);
    assert.deepEqual(run.battle.reserves[1],[backup.id]);
    assert.equal(enemies.length,3);
    assert.equal(clone.cloneOf,starter.id);
  }
});

test('legacy corner tags are accepted in mirrored lineups and converted when entering battle',()=>{
  const run=newRun(19);
  run.stage=3;
  recruit(run,'guard');
  const legacy={id:'0-0',kind:'archer',atk:3,hp:7,armor:0,tag:'topLeft'};
  const bundle={ruleset:BATTLE_RULESET,batchId:'current',rounds:{4:{starters:[legacy],reserves:[]}}};
  assert.ok(isMirrorBundle(bundle));
  assert.ok(saveMissingMirrorLineups(run,bundle,4));
  assert.ok(startBattle(run));
  assert.equal(run.battle.units.find(unit=>unit.side===1).tag,'corner');
  assert.equal(legacy.tag,'topLeft');
});

test('empty and partial saved mirror lookups leave missing rounds eligible for a retry',()=>{
  const empty={ruleset:BATTLE_RULESET,batchId:'current',rounds:{}};
  const third={starters:[{id:'0-0',kind:'guard',atk:4,hp:12,armor:0}],reserves:[]};
  const fourth={starters:[{id:'0-0',kind:'soldier',atk:11,hp:21,armor:0}],reserves:[]};
  const fifth={starters:[{id:'0-0',kind:'axeman',atk:16,hp:29,armor:3}],reserves:[]};
  const sixth={starters:[{id:'0-0',kind:'warlock',atk:28,hp:45,armor:0}],reserves:[]};
  const seventh={starters:[{id:'0-0',kind:'orcRider',atk:51,hp:81,armor:0}],reserves:[]};
  const fresh={stage:0};
  assert.equal(saveMissingMirrorLineups(fresh,empty,1),false);
  assert.equal(fresh.mirrors,undefined);

  const resumed={stage:2,mirrors:structuredClone(empty)};
  assert.equal(needsMirrorLineups(resumed),true);
  assert.equal(saveMissingMirrorLineups(resumed,{...empty,rounds:{4:fourth}},3),true);
  assert.equal(needsMirrorLineups(resumed),true);
  assert.equal(saveMissingMirrorLineups(resumed,{...empty,rounds:{4:seventh,7:seventh}},4),true);
  assert.deepEqual(resumed.mirrors.rounds,{4:fourth,7:seventh});
  assert.equal(needsMirrorLineups(resumed),true);
  assert.equal(saveMissingMirrorLineups(resumed,{...empty,rounds:{5:fifth,6:sixth}},4),true);
  assert.deepEqual(resumed.mirrors.rounds,{4:fourth,5:fifth,6:sixth,7:seventh});
  assert.equal(needsMirrorLineups(resumed),true);
  assert.equal(saveMissingMirrorLineups(resumed,{...empty,rounds:{2:third,3:third}},3),true);
  assert.deepEqual(resumed.mirrors.rounds,{3:third,4:fourth,5:fifth,6:sixth,7:seventh});
  assert.equal(needsMirrorLineups(resumed),true);
  assert.equal(saveMissingMirrorLineups(resumed,{...empty,rounds:{8:sixth,9:seventh}},8),true);
  assert.equal(needsMirrorLineups(resumed),false);

  const pastFourth={stage:4,mirrors:structuredClone(empty)};
  saveMissingMirrorLineups(pastFourth,resumed.mirrors,5);
  assert.deepEqual(pastFourth.mirrors.rounds,{5:fifth,6:sixth,7:seventh,8:sixth,9:seventh});
});

test('saved mirrors require the current rules and switch to a new batch',()=>{
  const run=newRun(91);
  const lineup={starters:[{id:'0-0',kind:'guard',atk:11,hp:19,armor:2}],reserves:[]};
  const legacy={ruleset:BATTLE_RULESET-1,batchId:'previous-rules',rounds:{4:lineup}};
  assert.equal(isMirrorBundle(legacy),false);
  assert.equal(isMirrorBundle({ruleset:BATTLE_RULESET,rounds:{4:lineup}}),false);
  assert.equal(saveMissingMirrorLineups(run,legacy,4),false);
  run.mirrors={ruleset:BATTLE_RULESET,batchId:'previous-batch',rounds:{4:lineup,7:lineup}};
  assert.ok(saveMissingMirrorLineups(run,{
    ruleset:BATTLE_RULESET,batchId:'current',rounds:{4:lineup,5:lineup},
    lineupIds:{4:'b'.repeat(32)+'-4',5:'c'.repeat(32)+'-5'},
  },4));
  assert.equal(run.mirrors.batchId,'current');
  assert.equal(opponentName(run,3),'player-bbbbbbbb-4');
  assert.equal(opponentName(run,6),'player-npc-7');
  run.stage=3;
  recruit(run,'guard');
  assert.ok(startBattle(run));
  const enemy=run.battle.units.find(unit=>unit.side===1);
  assert.deepEqual([currentAttack(enemy),maxHealth(enemy),enemy.shield],[11,57,2]);
});

test('Cloudflare computes and publishes the full pool once and rejects stale release IDs',async()=>{
  const {env,rows,states,restart,rejectPut,writes}=storage();
  const base=finishedPlaytestRun(finishedRun());
  const lineup={starters:[{id:'0-0',kind:'soldier',atk:20,hp:50,armor:0}],reserves:[]};
  const report={...base,battles:[5,6,7].map(round=>({
    ...base.battles[0],round,lineup,battleId:String(round).padStart(32,'0'),result:'win',
  }))};
  seedMirrorCandidates(rows,report);
  const previous=JSON.stringify({schemaVersion:2,batchId:'initial',ruleset:BATTLE_RULESET,
    rounds:{4:[{runId:report.runId,lineup}],7:[{runId:report.runId,lineup}]}});
  rows.set(approvedMirrorsKey,previous);
  const approve=()=>receivePlaytestRun(approveRequest(),env);
  const match=async()=> (await receivePlaytestRun(mirrorRequest(),env)).json();

  assert.deepEqual(Object.keys((await match()).rounds),['4','7']);
  assert.equal((await receivePlaytestRun(approveRequest('initial'),env)).status,409);
  assert.equal((await receivePlaytestRun(approveRequest(MIRROR_BATCH_ID,'https://elsewhere.test'),env)).status,403);

  rejectPut(approvedMirrorsKey);
  assert.equal((await approve()).status,503);
  assert.equal(rows.get(approvedMirrorsKey),previous);
  assert.deepEqual(Object.keys((await match()).rounds),['4','7']);
  rejectPut(undefined);

  const response=await approve();
  assert.equal(response.status,200);
  const result=await response.json();
  assert.deepEqual(result,{batchId:MIRROR_BATCH_ID,ruleset:BATTLE_RULESET,runs:1,lineups:3,rounds:{5:1,6:1,7:1}});
  assert.equal(states.get('approved-mirrors').get('mirror-pool-backup:'+MIRROR_BATCH_ID),previous);
  assert.equal(JSON.parse(rows.get(approvedMirrorsKey)).batchId,MIRROR_BATCH_ID);
  const changes=writes();
  restart();
  assert.deepEqual(await (await approve()).json(),result);
  assert.equal(writes(),changes);
  assert.deepEqual(Object.keys((await match()).rounds),['5','6','7']);
  assert.deepEqual(JSON.parse(rows.get(runKey(report))),report);
});

test('an archive without eligible current-ruleset lineups cannot replace the active pool',async()=>{
  const {env,rows,writes}=storage();
  const report=finishedPlaytestRun(finishedRun());
  const legacy=withRunId({...report,battles:report.battles.map(battle=>({
    ...battle,ruleset:BATTLE_RULESET-1,
  }))},'c'.repeat(32));
  rows.set(runKey(legacy),JSON.stringify(legacy));
  assert.equal((await receivePlaytestRun(approveRequest(),env)).status,503);
  rows.set(runKey(report),JSON.stringify(report));
  assert.equal((await receivePlaytestRun(approveRequest(),env)).status,503);
  assert.equal(rows.get(approvedMirrorsKey),undefined);
  assert.equal(writes(),0);
});

test('the Worker rejects foreign origins, read requests, and payloads with unrelated fields',async()=>{
  const {env,rows}=storage();
  const report=finishedPlaytestRun(finishedRun());
  assert.equal((await receivePlaytestRun(request(report,{source:'https://elsewhere.test'}),env)).status,403);
  assert.equal((await receivePlaytestRun(request(null,{method:'GET'}),env)).status,405);
  assert.equal((await receivePlaytestRun(request({...report,extra:'unknown'}),env)).status,400);
  assert.equal((await receivePlaytestRun(request({...report,battles:[report.battles[0]]}),env)).status,400);
  assert.equal((await receivePlaytestRun(request(report),storage(true).env)).status,429);
  assert.equal(rows.size,0);
});
