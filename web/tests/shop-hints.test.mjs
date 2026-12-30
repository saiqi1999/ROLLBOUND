import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun} from '../src/engine.ts';
import {recruit} from '../src/shop/rules.ts';
import {learnedActions,remainingHints} from '../src/view/shop-hints.ts';

const all={buy:true,spin:true,fight:true};

test('shop hints only offer affordable, enabled actions until each has succeeded',()=>{
 const done=learnedActions(null,newRun(3));
 assert.deepEqual(remainingHints(done,{buy:false,spin:false,fight:false}),[]);
 assert.deepEqual(remainingHints(done,all),['buy']);
 done.add('buy');
 assert.deepEqual(remainingHints(done,all),['spin','fight']);
 assert.deepEqual(remainingHints(done,{...all,spin:false}),['fight']);
 done.add('fight');
 assert.deepEqual(remainingHints(done,all),['spin']);
 done.add('spin');
 assert.deepEqual(remainingHints(learnedActions(JSON.stringify([...done]),newRun(4)),all),[]);
});

test('a returning player gets credit for actions already visible in the saved expedition',()=>{
 const run=newRun(8);
 recruit(run,'guard');
 assert.deepEqual(remainingHints(learnedActions('invalid',run),all),['spin','fight']);
 run.shop.paidSpins=1;
 assert.deepEqual(remainingHints(learnedActions(null,run),all),['fight']);
 run.stage=1;
 assert.deepEqual(remainingHints(learnedActions('["unknown"]',run),all),[]);
 run.shop.paidSpins=0;
 assert.deepEqual(remainingHints(learnedActions('["buy","fight"]',run),all),['spin']);
});
