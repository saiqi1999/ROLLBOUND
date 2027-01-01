import {arrangeDiagonal} from './diagonal.js'
import {headcounts} from "./staging.js"
import {createBattle,simulateBattleWindow} from '../../src/battle/resolve.ts'
import {summarizeBattleStatistics,tallyBattleEvents} from '../../src/battle/statistics.ts'
import {playbackFrames} from '../../src/playback.ts'
import {battleSoundCues} from '../../src/audio/battle-sounds.ts'
import {lanes} from './settings.js'

export const allies=['templar','archer','wizard','lancer','swordsman','spellblade','woodlandArbalist','twinKnives','fieldDrummer','medic','ivoryHussar','plumeDuelist','matchlockGunner','codexSister','lampKeeper','luteMinstrel']
const foes=['armoredOrc','bone','warlock','orc','armoredSkeleton','felGuard','demonArcher','slime','hellhound','flailBearer','werebear','orcRider','tuskBrawler','flameGolem','werewolf','violetWitch']

// This synthetic roster never enters the player's save or mirror queue.
export function match(count,boost,formation){
 const health=i=>i===0?boost:8+(i%4)*3
 const first=createBattle({id:'soundcheck',seed:43,openingSpells:[],
  allies:allies.slice(0,count).map((kind,i)=>({kind,id:'0-'+i,gainedAttack:6,gainedHealth:health(i),startingArmor:0})),
  enemies:foes.slice(0,count).map((kind,i)=>({kind,attack:6,health:health(i)}))},formation?.mode===4?{mode:0}:formation)
 if(formation?.mode===4)arrangeDiagonal(first,formation)
 const frames=[]
 let elapsed=0,prev=first
 const result=simulateBattleWindow(first,{tickLimit:55})
 for(const frame of playbackFrames(result)){
  const sounds=battleSoundCues(prev,frame,4).map(c=>c.sound).filter(id=>Object.hasOwn(lanes,id))
  frames.push({at:elapsed,frame,sounds})
  prev=frame.state
  elapsed+=frame.duration/1000
 }
 const totals=new Map()
 tallyBattleEvents(totals,result.events)
 const teams=summarizeBattleStatistics(result.next,totals)
 return {first,frames,teams,elapsed,changes:headcounts(first,frames)}
}
