import assert from 'node:assert/strict';
import test from 'node:test';
import {battleSoundCues} from '../src/audio/battle-sounds.ts';

const before={units:[
  {id:'sword',kind:'swordsman',shield:0},
  {id:'axe',kind:'axeman',shield:0},
  {id:'bow',kind:'archer',shield:0},
  {id:'mage',kind:'wizard',shield:0},
  {id:'guard',kind:'guard',shield:12},
  {id:'bear',kind:'werebear',shield:0},
  {id:'warlock',kind:'warlock',shield:0},
]};

const attack=(source,attackId,healthLost,shieldLost=0,target='guard')=>(
  {phase:'攻击',source,target,attackId,healthLost,shieldLost}
);

test('a dense frame mixes distinct attack types and plays one sound for a sweep',()=>{
  const moments=[
    attack('axe','sweep',12),
    attack('axe','sweep',40,0,'sword'),
    attack('sword','slash',22),
    attack('axe','follow-up',27),
    attack('bear','strike',17),
    attack('bow','arrow',11),
  ];
  assert.deepEqual(battleSoundCues(before,{state:before,moments},3),[
    {sound:'hitClash',gain:.86},{sound:'hitImpact',gain:.52},{sound:'hitArrow',gain:.41,rate:1},
  ]);

  const multiTarget={state:before,moments:moments.slice(0,2)};
  assert.deepEqual(battleSoundCues(before,multiTarget,3),[{sound:'hitClash',gain:1}]);
});

test('fel attacks and ordinary spell attacks each have a distinct cue',()=>{
  const felGuard={id:'felGuard',kind:'felGuard',shield:0};
  const state={units:[...before.units,felGuard]};
  const moments=[attack('warlock','cast',10),attack('mage','spark',11),attack('felGuard','attack',13)];
  assert.deepEqual(battleSoundCues(before,{state,moments},3),[
    {sound:'hitFel',gain:.86},{sound:'hitMagic',gain:.52},{sound:'hitFel',gain:.41},
  ]);
  assert.deepEqual(battleSoundCues(before,{state,moments:[{...attack('warlock','fireball',10),spell:'fireball'}]},3),[
    {sound:'hitMagic',gain:1},
  ]);
});

test('simultaneous arrows retain the audition E sound with separate playback rates',()=>{
  const moments=[attack('bow','left',10),attack('bow','right',11)];
  assert.deepEqual(battleSoundCues(before,{state:before,moments},3),[
    {sound:'hitArrow',gain:.86,rate:1},{sound:'hitArrow',gain:.52,rate:.965},
  ]);
});

test('blocked attacks use their unit cue and shield shattering keeps priority',()=>{
  const moments=[attack('sword','blocked',0,4)];
  assert.deepEqual(battleSoundCues(before,{state:before,moments},3),[{sound:'hitClash',gain:1}]);

  moments.push(
    attack('sword','break',0,8),
    {...attack('mage','cast',5),spell:'fireball'},
    {phase:'补员'},
  );
  assert.deepEqual(battleSoundCues(before,{state:before,moments},3),[
    {sound:'shield',gain:1},{sound:'summon',gain:.62},{sound:'hitMagic',gain:.78},
  ]);
});
