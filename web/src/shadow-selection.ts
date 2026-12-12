import {unitRaces} from './data.ts';
import type {Lineup} from './lineup-log.ts';

export const MIRROR_BATCH_ID='density-15-v1';
export const shadowSelection={minWinRate:.10,maxWinRate:.50,target:15} as const;
type Composition={races:Map<string,number>;kinds:Map<string,number>};

function increment(vector:Map<string,number>,key:string,weight:number){
  vector.set(key,(vector.get(key)??0)+weight);
}

export function composition({starters,reserves}:Lineup):Composition{
  const races=new Map<string,number>(),kinds=new Map<string,number>();
  const total=starters.length+reserves.length/2;
  for(const [group,factor] of [[starters,1],[reserves,.5]] as const){
    for(const {kind} of group){
      const weight=factor/total;
      increment(kinds,kind,weight);
      const types=unitRaces(kind);
      for(const race of types)increment(races,race,weight/types.length);
    }
  }
  return {races,kinds};
}

function distance(a:Map<string,number>,b:Map<string,number>){
  let difference=0;
  for(const [key,value] of a)difference+=Math.abs(value-(b.get(key)??0));
  for(const [key,value] of b)if(!a.has(key))difference+=value;
  return difference/2;
}

export function lineupDistance(a:Composition,b:Composition){
  return .4*distance(a.races,b.races)+.6*distance(a.kinds,b.kinds);
}

export function selectionScore(distances:readonly number[]){
  const closest=Math.min(...distances);
  const mean=distances.reduce((sum,next)=>sum+next,0)/distances.length;
  return (2*closest+mean)/3;
}

export type ShadowCandidate={
  identity:string;
  vector:Composition;
  winRate:number;
};

export function selectShadowOpponents<T extends ShadowCandidate>(candidates:readonly T[],seed:number){
  const eligible=candidates.filter(({winRate})=>
    winRate>=shadowSelection.minWinRate&&winRate<=shadowSelection.maxWinRate);
  if(!eligible.length)return [];
  const selected=[eligible[(seed>>>0)%eligible.length]];
  const used=new Set([selected[0].identity]);
  while(selected.length<shadowSelection.target){
    let choice:T|undefined;
    let best=-Infinity;
    for(const candidate of eligible){
      if(used.has(candidate.identity))continue;
      const score=selectionScore(selected.map(prior=>lineupDistance(prior.vector,candidate.vector)));
      if(score>best+1e-12){
        choice=candidate;
        best=score;
      }
    }
    if(!choice)break;
    selected.push(choice);
    used.add(choice.identity);
  }
  return selected;
}
