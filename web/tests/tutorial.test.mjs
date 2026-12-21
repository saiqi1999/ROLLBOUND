import test from 'node:test';
import assert from 'node:assert/strict';
import {advance,startBattle,simulateBattleWindow,commitBattleWindow} from '../src/engine.ts';
import {buy,resolveSpin} from '../src/shop/rules.ts';
import {neighborSlots} from '../src/shop/wheel.ts';
import {isMirrorBundle} from '../src/mirror-lineups.ts';
import {tutorialRun,prepareLesson,lessonStep} from '../src/tutorial.ts';

function win(run){
  assert.ok(startBattle(run));
  while(run.phase==='battle')assert.ok(commitBattleWindow(run,simulateBattleWindow(run.battle)));
  assert.equal(run.results.at(-1),'胜利');
}

test('tutorial survives every placement, activates both recruits and wins both real fights',()=>{
  for(let i=0;i<16;i++){
    const run=tutorialRun();
    assert.ok(isMirrorBundle(run.mirrors));
    assert.equal(lessonStep(run),'archer');
    assert.equal(run.shop.offers.length,1);
    assert.ok(buy(run,0,i));
    assert.equal(run.gold,0);
    assert.equal(lessonStep(run),'stats');
    win(run);
    advance(run);
    prepareLesson(run);
    assert.equal(lessonStep(run),'lancer');
    for(let j=0;j<16;j++){
      const next=structuredClone(run);
      assert.ok(buy(next,0,j));
      assert.equal(next.gold,1);
      assert.equal(lessonStep(next),'spin');
      assert.ok(resolveSpin(next));
      assert.equal(lessonStep(next),'linked');
      assert.equal(next.gold,0);
      const [a,b]=next.roster;
      const position=u=>next.shop.board.findIndex(slot=>slot?.id===u.id);
      assert.ok(neighborSlots(position(a)).includes(position(b)));
      assert.deepEqual([a.gainedAttack,b.gainedAttack,b.gainedHealth],[1,2,1]);
      win(next);
    }
  }
});
