import test from 'node:test';
import assert from 'node:assert/strict';
import {BATTLE_RULESET} from '../src/battle/model.ts';
import {MIRROR_BATCH_ID} from '../src/shadow-selection.ts';
import {mirrorRounds} from '../src/mirror-lineups.ts';
import {newRun} from '../src/engine.ts';
import {shopKinds,tagOffer,unitOffer,unitRaces} from '../src/data.ts';
import {buy} from '../src/shop/rules.ts';
import {appendBundle,digest,validateSample} from '../scripts/mirror-sample.mjs';
import {playShop,basePriority,estimatePriority} from '../scripts/shop-policy.mjs';
import {challenge,paired,plans,planId,schedule,summarize,evaluate,unitPlans,report} from '../scripts/simulate-mirrors.mjs';

const plan=id=>plans.find(p=>planId(p)===id);
const meta={batchId:MIRROR_BATCH_ID,ruleset:BATTLE_RULESET};
const lineup=(atk=5,hp=10)=>({starters:[{id:'0-1',kind:'orc',atk,hp,armor:0}],reserves:[]});
const rounds=make=>Object.fromEntries(mirrorRounds.map(r=>[r,make(r)]));
const sample=()=>({...meta,requests:0,rounds:rounds(r=>[lineup(r),lineup(r+1)])});

test('only complete live shadow bundles are admitted, without the run identifiers',()=>{
  const pool={...meta,requests:0,rounds:rounds(()=>[])};
  const bundle={...meta,rounds:rounds(r=>lineup(r)),lineupIds:{1:'a'.repeat(32)+'-1'}};
  appendBundle(pool,bundle);
  appendBundle(pool,structuredClone(bundle));
  assert.equal(validateSample(pool).requests,2);
  assert.equal(JSON.stringify(pool).includes('a'.repeat(32)),false);
  assert.ok(mirrorRounds.every(r=>pool.rounds[r].length===1));
  delete bundle.rounds[5];
  assert.throws(()=>appendBundle(pool,bundle),/incomplete/);
  assert.throws(()=>validateSample({...pool,ruleset:0}),/ruleset/);
  assert.throws(()=>validateSample({...pool,batchId:'wrong'}),/batch/);
  pool.rounds[9].push(lineup(9));
  assert.throws(()=>validateSample(pool),/round 9/);
  pool.rounds[9]=[];
  assert.throws(()=>validateSample(pool),/round 9/);
  pool.rounds[1]=[];
  assert.throws(()=>challenge(pool,0,plans[0]),/Missing shadow/);
});

test('all strategy arms face the same schedule and finish at seven wins or three hearts spent',()=>{
  const pool=sample(),original=digest(pool),{seed,indices}=schedule(pool,8);
  assert.equal(new Set(plans.map(planId)).size,plans.length);
  for(const p of plans){
    const row=challenge(pool,8,p,{trace:true});
    assert.equal(row.seed,seed);
    assert.deepEqual(row.battles.map(b=>b.opponent),indices.slice(0,row.battles.length));
    assert.ok(row.cleared?row.trophies===7:row.battles.length-row.trophies===3);
    assert.ok(row.battles.every(b=>b.roster.length&&b.steps.every(a=>a.after>=0)));
    if(p.skip)assert.equal(row.purchases[p.skip],undefined);
    if(!p.neutrals&&p.style==='open'){
      assert.ok(shopKinds.filter(kind=>!unitRaces(kind).length).every(kind=>!row.purchases[kind]));
    }
  }
  assert.equal(digest(pool),original);
});

test('direct engine simulation agrees with the frame-by-frame game and replays deterministically',()=>{
  const pool=sample(),p=plan('orc-open');
  const fast=challenge(pool,39,p,{trace:true});
  assert.deepEqual(challenge(pool,39,p,{trace:true}),fast);
  assert.deepEqual(challenge(pool,39,p,{trace:true,animated:true}),fast);
  assert.ok(fast.actions.unit&&fast.actions.spin&&fast.actions.refresh);
  const strong={...meta,rounds:rounds(()=>[lineup(100000,100000)])};
  assert.equal(challenge(strong,39,p).battles.length,3);
});

test('the policy can thaw a shelf, use stock on a visible unit, buy a tag and freeze a key recruit',()=>{
  const run=newRun(18);
  run.shop.offers=[unitOffer('guard'),unitOffer('slime'),unitOffer('templar'),tagOffer('growth')];
  buy(run,0,5);
  buy(run,1,6);
  run.tagInventory.remove=1;
  run.gold=3;
  run.stage=3;
  const actions=[];
  playShop(run,lineup(),plan('human-open'),a=>actions.push(a));
  assert.equal(actions[0].type,'inventory');
  assert.equal(actions[0].kind,'slime');
  assert.ok(actions.some(a=>a.type==='tag'&&a.tag==='growth'));
  assert.ok(actions.some(a=>a.type==='freeze'));
  assert.equal(run.shop.freeze.throughStage,4);
  run.stage++;
  run.gold=9;
  run.shop.offers[2]=unitOffer('bat');
  const frozen=run.shop.freeze;
  playShop(run,lineup(),plan('human-focus'),a=>actions.push(a));
  assert.ok(actions.some(a=>a.type==='thaw'));
  assert.notEqual(run.shop.freeze,frozen);
});

test('paired effects count gains and losses, with correct denominators for surviving rounds',()=>{
  const pool=sample(),p=plan('human-open');
  const a=challenge(pool,8,p);
  const b=challenge({...meta,rounds:rounds(()=>[lineup(100000,100000)])},9,p);
  const report=summarize([a,b]);
  assert.equal(report.n,2);
  assert.equal(report.rounds[0].n,2);
  assert.equal(report.rounds[3].n,1);
  assert.equal(report.rounds[8].winRate,null);
  assert.equal(report.meanTrophies,(a.trophies+b.trophies)/2);
  assert.equal(report.distribution.reduce((x,y)=>x+y,0),2);
  const comparison=paired([a,b],[{...a,cleared:false},b]);
  assert.equal(comparison.gained,1);
  assert.equal(comparison.lost,0);
  assert.equal(comparison.delta,.5);
  assert.throws(()=>paired([a],[b]),/Unpaired/);
});

test('new store units have a generic price and stat heuristic, and dual races get separate pairs',()=>{
  assert.ok(estimatePriority({atk:4,hp:10},2,1)>estimatePriority({atk:4,hp:10},4,1));
  assert.ok(estimatePriority({atk:6,hp:10},3,1)>estimatePriority({atk:3,hp:10},3,1));
  assert.equal(basePriority('guard','unconfigured'),estimatePriority({atk:2,hp:12},2,1));
  assert.deepEqual(unitPlans('felSquire').map(p=>p.race),['orc','orc','undead','undead']);
  assert.equal(unitPlans('slime').length,8);
  assert.deepEqual(unitPlans('evilEye').map(p=>p.race),
    ['human','human','orc','orc','undead','undead','demon','demon']);
  assert.throws(()=>unitPlans('unknown'),/Unknown shop/);
  assert.throws(()=>unitPlans('guard',{priority:NaN}),/Priority/);
});

test('new unit experiments measure exposure, enforce the skip arm and match across worker counts',async()=>{
  const pool=sample(),arms=unitPlans('guard',{priority:140});
  const rows=await evaluate(pool,6,200,arms,1);
  assert.deepEqual(await evaluate(pool,6,200,arms,2),rows);
  const {trials:[t]}=report(pool,rows,arms);
  assert.ok(t.seen>=t.affordable&&t.affordable>=t.bought&&t.bought>0);
  assert.equal(t.bought,rows.filter(r=>r.purchases.guard>0).length);
  assert.ok(rows.filter(r=>r.plan===planId(arms[1])).every(r=>!r.purchases.guard));
  assert.ok(Math.abs(t.allowed-t.skipped-t.delta)<1e-12);
  assert.equal(t.limitedCoverage,true);
  await assert.rejects(evaluate(pool,0,0,arms),/range/);
});
