import {unitGrade,type Kind} from '../data.ts';

const gradeOdds=[
  [75,25,0,0],
  [65,35,0,0],
  [50,38,12,0],
  [37,37,26,0],
  [33,31,24,12],
  [30,27,25,18],
  [25,25,25,25],
] as const;
export const shopGradeOdds=(stage:number)=>gradeOdds[stage]??gradeOdds[gradeOdds.length-1];

// Stage is zero-based. Keep unlocks tied to the actual shelf weights.
export function shopLevel(stage:number){
  return shopGradeOdds(stage).reduce<number>((level,weight,i)=>weight?i+1:level,0);
}

export function unlockedUnits(kinds:Kind[],stage:number){
  const level=shopLevel(stage);
  return kinds.filter(kind=>unitGrade(kind)<=level);
}
