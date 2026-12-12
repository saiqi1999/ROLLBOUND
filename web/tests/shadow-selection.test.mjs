import assert from 'node:assert/strict';
import test from 'node:test';
import {composition,lineupDistance,selectionScore,selectShadowOpponents} from '../src/shadow-selection.ts';

test('a crowded cluster loses a tie on nearest distance',()=>{
  const crowded=[.2,.22,.23,.25,1];
  const sparse=[.2,.8,.9,.88,1];
  assert.equal(Math.min(...crowded),Math.min(...sparse));
  assert(selectionScore(sparse)>selectionScore(crowded));
});

test('the distance uses both races and kinds and discounts reserves',()=>{
  const make=(starters,reserves=[])=>composition({
    starters:starters.map(kind=>({kind})),reserves:reserves.map(kind=>({kind})),
  });
  assert.equal(lineupDistance(make(['soldier']),make(['swordsman'])),.6);
  assert.equal(lineupDistance(make(['soldier']),make(['demonImp'])),1);
  const distance=lineupDistance(make(['soldier']),make(['soldier'],['demonImp']));
  assert(Math.abs(distance-1/3)<1e-9);
});

test('selection keeps the win-rate bounds, targets fifteen and skips repeats',()=>{
  const vector=composition({starters:[{kind:'soldier'}],reserves:[]});
  const candidates=Array.from({length:20},(_,i)=>({identity:String(i),vector,winRate:i%2?.1:.5}));
  const rejected=[.01,.51].map((winRate,i)=>({identity:'rejected-'+i,vector,winRate}));
  const selected=selectShadowOpponents([...rejected,...candidates,candidates[0]],0);
  assert.equal(selected.length,15);
  assert.equal(selected[0],candidates[0]);
  assert.equal(new Set(selected.map(c=>c.identity)).size,15);
  assert(selected.every(c=>c.winRate>=.1&&c.winRate<=.5));
  assert.deepEqual(selectShadowOpponents(candidates.slice(0,2),0),candidates.slice(0,2));
});
