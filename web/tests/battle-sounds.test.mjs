import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {battleSoundCues} from '../src/audio/battle-sounds.ts';
import {effectSampleRate,effectSlices} from '../src/audio/effect-slices.ts';
import {makeUnit} from '../src/battle/unit-state.ts';
import {attackContactMs} from '../src/battle/attack-presentation.ts';

const before={units:[
  makeUnit('sword','swordsman',0),
  makeUnit('axe','axeman',0),
  makeUnit('bow','archer',0),
  makeUnit('mage','wizard',0),
  makeUnit('guard','guard',1),
  makeUnit('plate','armoredOrc',1),
  makeUnit('bear','werebear',1),
  makeUnit('slime','slime',1),
  makeUnit('bone','page',1),
  makeUnit('golem','flameGolem',1),
]};
before.units.find(unit=>unit.id==='guard').shield=12;

const attack=(source,attackId,healthLost,shieldLost=0,target='guard')=>({
  phase:'攻击',action:'attack',source,target,attackId,healthLost,shieldLost,
});
const death=id=>({phase:'阵亡',action:'death',focus:[id]});
const cues=(moments,limit=3)=>battleSoundCues(before,{state:before,moments},limit);
const sounds=list=>list.map(cue=>cue.sound);

test('an isolated lethal arrow schedules release, target hit and death in order',()=>{
  const result=cues([attack('bow','arrow',6,0,'slime'),death('slime')]);
  assert.deepEqual(sounds(result),['hit','deathGel','attackBow']);
  const playback=result.slice().sort((a,b)=>(a.delayMs??0)-(b.delayMs??0));
  assert.deepEqual(sounds(playback),['attackBow','hit','deathGel']);
  assert.equal(result[0].repeatKey,'slime:hit');
  assert.equal(result[0].delayMs,attackContactMs('archer'));
  assert.ok(result[0].delayMs>0&&result[1].delayMs>result[0].delayMs);
});

test('ordinary hits share one sound across all materials',()=>{
  for(const [target,hit] of [
    ['slime','hit'],['bone','hit'],['bear','hit'],['guard','hit'],['golem','hit'],
  ]){
    assert.deepEqual(sounds(cues([attack('bow','arrow',2,0,target)])),[hit,'attackBow']);
  }
  assert.deepEqual(sounds(cues([attack('sword','cut',2,0,'bone')])),['hit','attackSwing']);
  assert.deepEqual(sounds(cues([attack('mage','spark',2,0,'bone')])),['hit','attackCast']);
});

test('an attack with several targets picks one contact and one release',()=>{
  const moments=[attack('axe','sweep',2,0,'slime'),attack('axe','sweep',7,0,'guard'),
    attack('axe','sweep',3,0,'golem')];
  assert.deepEqual(sounds(cues(moments)),['hit','attackSwing']);
});

test('independent hits choose distinct targets within the voice budget',()=>{
  const moments=[
    attack('sword','slash',9,0,'bear'),attack('sword','follow-up',6,0,'bear'),
    attack('bow','arrow',1,0,'bone'),attack('axe','strike',2,0,'golem'),
  ];
  const result=cues(moments);
  assert.deepEqual(sounds(result),['hit','attackSwing','hit']);
  assert.ok(result[2].gain<result[0].gain);
  assert.deepEqual(sounds(cues(moments,1)),['hit']);
  assert.deepEqual(cues(moments,0),[]);
});

test('follow-up contacts can sound twice across different targets of the same material',()=>{
  const moments=[
    attack('axe','first',8,0,'guard'),
    {...attack('axe','follow-up',4,0,'plate'),followUp:true},
  ];
  const list=cues(moments);
  assert.deepEqual(sounds(list),['hit','attackSwing','hit']);
  assert.notEqual(list[0].repeatKey,list[2].repeatKey);
  assert.ok(list[2].delayMs>list[0].delayMs);
});

test('shield contact, shattering and through-damage stay distinct from release',()=>{
  assert.deepEqual(sounds(cues([attack('sword','block',0,4)])),['shieldContact','attackSwing']);
  assert.deepEqual(sounds(cues([attack('sword','break',0,12)])),['shieldBreak','attackSwing']);
  const moments=[attack('sword','block',0,4),attack('sword','pierce',8,8),{phase:'补员'}];
  assert.deepEqual(sounds(cues(moments)),['shieldBreak','hit','summon']);
  assert.equal(cues(moments).find(cue=>cue.sound==='summon').gain,.62);
});

test('fireball uses a cast and the common impact',()=>{
  const fireball={phase:'法术',spell:'fireball',source:'spell-0',target:'golem',healthLost:7,shieldLost:0};
  assert.deepEqual(sounds(cues([fireball,death('golem')])),['hit','deathDemon','attackCast']);
  assert.deepEqual(sounds(cues([{phase:'法术',spell:'fireball',source:'spell-0'}])),[]);
});

test('victims that also attack play their fall after their swing',()=>{
  const moments=[attack('bone','arrow',2,0,'sword'),attack('axe','strike',6,0,'bone'),death('bone'),death('bone')];
  const result=cues(moments);
  const falls=result.filter(cue=>cue.sound.startsWith('death'));
  assert.equal(falls.length,1);
  assert.equal(falls[0].sound,'deathUndead');
  assert.ok(falls[0].delayMs>attackContactMs('page'));
  assert.ok(falls[0].delayMs>attackContactMs('axeman'));
  assert.deepEqual(sounds(cues([death('bear')])),['deathOrc']);
});

test('zero-damage attacks still have a release and movement and buffs have none',()=>{
  assert.deepEqual(sounds(cues([attack('axe','empty',0)])),['attackSwing']);
  assert.deepEqual(cues([{phase:'移动'},{phase:'攻击',action:'empower',source:'axe'}]),[]);
});

test('the combat sound slices match the packed mono PCM file',()=>{
  const wav=readFileSync(new URL('../src/audio/assets/effects.wav',import.meta.url));
  assert.equal(wav.toString('ascii',0,4),'RIFF');
  assert.equal(wav.readUInt16LE(22),1);
  assert.equal(wav.readUInt32LE(24),effectSampleRate);
  assert.equal(wav.readUInt16LE(34),16);
  let end=0;
  for(const clips of Object.values(effectSlices)){
    for(const [offset,length] of clips){
      assert.ok(offset>=end&&length>0&&44+2*(offset+length)<=wav.length);
      end=offset+length;
    }
  }
});

test('death voices are race-specific even for armored units, with one common hit',()=>{
  for(const [target,hit,fall] of [
    ['guard','hit','deathHuman'],['plate','hit','deathOrc'],
    ['bone','hit','deathUndead'],['golem','hit','deathDemon'],
  ]){
    assert.deepEqual(sounds(cues([attack('sword','strike',9,0,target),death(target)])),[hit,fall,'attackSwing']);
    assert.ok(effectSlices[fall].length===1);
  }
  assert.equal(effectSlices.hit.length,1);
  assert.ok(effectSlices.hit[0][1]>effectSampleRate*.4);
});

test('hits follow the victim across the battlefield and leave shields centered',()=>{
  const state={...before,runtime:{actors:{guard:{position:{x:100,y:60}},plate:{position:{x:900,y:580}}}}};
  const hit=target=>battleSoundCues(before,{state,moments:[attack('axe','strike',1,0,target)]},3)[0];
  const left=hit('guard'),right=hit('plate');
  assert.ok(left.pan<0&&right.pan>0);
  assert.ok(left.gain<right.gain);
  assert.equal(battleSoundCues(before,{state,moments:[attack('axe','block',0,2)]},3)[0].pan,undefined);
});
