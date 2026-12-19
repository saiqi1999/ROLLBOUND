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

test('a lethal arrow schedules only its release and the victim death',()=>{
  const result=cues([attack('bow','arrow',6,0,'slime'),death('slime')]);
  assert.deepEqual(sounds(result),['deathGel','attackBow']);
  assert.ok(result[0].delayMs>attackContactMs('archer'));
  assert.deepEqual(sounds(cues([attack('bow','arrow',6,0,'slime'),death('slime')],1)),['deathGel']);
});

test('normal hits never create impact audio, including follow-ups and crowded attacks',()=>{
  for(const target of ['slime','bone','bear','guard','golem']){
    assert.deepEqual(sounds(cues([attack('bow','arrow',2,0,target)])),['attackBow']);
  }
  const group=[attack('axe','sweep',2,0,'slime'),attack('axe','sweep',7,0,'guard'),
    {...attack('axe','second',5,0,'plate'),followUp:true},attack('bow','arrow',5,0,'bear')];
  assert.deepEqual(sounds(cues(group)),['attackSwing']);
  assert.deepEqual(cues(group,0),[]);
  assert.equal('hit' in effectSlices,false);
});

test('shield contact, shattering and through-damage stay distinct from release',()=>{
  assert.deepEqual(sounds(cues([attack('sword','block',0,4)])),['shieldContact','attackSwing']);
  assert.deepEqual(sounds(cues([attack('sword','break',0,12)])),['shieldBreak','attackSwing']);
  const moments=[attack('sword','block',0,4),attack('sword','pierce',8,8),{phase:'补员'}];
  assert.deepEqual(sounds(cues(moments)),['shieldBreak','shieldContact','summon']);
  assert.equal(cues(moments).find(cue=>cue.sound==='summon').gain,.62);
});

test('fireball uses a cast without ordinary hit audio',()=>{
  const fireball={phase:'法术',spell:'fireball',source:'spell-0',target:'golem',healthLost:7,shieldLost:0};
  assert.deepEqual(sounds(cues([fireball,death('golem')])),['deathDemon','attackCast']);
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

test('death voices are race-specific even for armored units',()=>{
  for(const [target,fall] of [
    ['guard','deathHuman'],['plate','deathOrc'],
    ['bone','deathUndead'],['golem','deathDemon'],
  ]){
    assert.deepEqual(sounds(cues([attack('sword','strike',9,0,target),death(target)])),[fall,'attackSwing']);
    assert.ok(effectSlices[fall].length===1);
  }
});
