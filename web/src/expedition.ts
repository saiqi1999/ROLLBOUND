import type {Outcome} from './battle/model.ts';

export const EXPEDITION_HEARTS=3;
export const EXPEDITION_TROPHIES=7;
export const EXPEDITION_MAX_ROUNDS=EXPEDITION_TROPHIES+EXPEDITION_HEARTS-1;

export function expeditionProgress(results:readonly Outcome[]){
  const trophies=results.filter(result=>result==='胜利').length;
  const hearts=Math.max(0,EXPEDITION_HEARTS-(results.length-trophies));
  const cleared=trophies>=EXPEDITION_TROPHIES;
  return {trophies,hearts,cleared,finished:cleared||hearts===0};
}
