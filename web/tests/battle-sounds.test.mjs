import assert from 'node:assert/strict';
import test from 'node:test';
import {battleSoundCues} from '../src/audio/battle-sounds.ts';

const before={units:[
  {id:'sword',kind:'swordsman',shield:0},
  {id:'axe',kind:'axeman',shield:0},
  {id:'bow',kind:'archer',shield:0},
  {id:'mage',kind:'wizard',shield:0},
  {id:'guard',kind:'guard',shield:12},
]};

const attack=(source,attackId,healthLost,shieldLost=0,target='guard')=>(
  {phase:'攻击',source,target,attackId,healthLost,shieldLost}
);

test('a dense frame plays separate strikes using the selected impact sample',()=>{
  const frame={moments:[
    attack('axe','sweep',12),
    attack('axe','sweep',40,0,'sword'),
    attack('sword','slash',22),
    attack('axe','follow-up',27),
    attack('bow','arrow',11),
  ]};
  assert.deepEqual(battleSoundCues(before,frame,3),[
    {sound:'hit',gain:.86,rate:1},{sound:'hit',gain:.52,rate:.965},{sound:'hit',gain:.41,rate:1.035},
  ]);

  const multiTarget={moments:frame.moments.slice(0,2)};
  assert.deepEqual(battleSoundCues(before,multiTarget,3),[{sound:'hit',gain:1,rate:1}]);
});

test('blocked attacks use the common impact and shield shattering keeps priority',()=>{
  const moments=[attack('sword','blocked',0,4)];
  assert.deepEqual(battleSoundCues(before,{moments},3),[{sound:'hit',gain:1,rate:1}]);

  moments.push(
    attack('sword','break',0,8),
    {...attack('mage','cast',5),spell:'fireball'},
    {phase:'补员'},
  );
  assert.deepEqual(battleSoundCues(before,{moments},3),[
    {sound:'shield',gain:1},{sound:'summon',gain:.62},{sound:'hitMagic',gain:.78},
  ]);
});
