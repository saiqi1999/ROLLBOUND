import {capStat} from '../health.ts';
import type {Battle,Moment,Unit} from './model.ts';
import {replayBattleWindow} from './resolve.ts';

export type UnitBattleStats={
  unit:Unit;
  damageDealt:number;
  damageTaken:number;
  attacks:number;
};

type UnitTotals=Omit<UnitBattleStats,'unit'>;
export type BattleTotals=Map<string,UnitTotals>;

function totalsFor(totals:BattleTotals,id:string){
  let row=totals.get(id);
  if(!row){
    row={damageDealt:0,damageTaken:0,attacks:0};
    totals.set(id,row);
  }
  return row;
}

export function tallyBattleEvents(totals:BattleTotals,events:readonly Moment[]){
  const counted=new Set<string>();
  for(const event of events){
    const damage=(event.healthLost??0)+(event.shieldLost??0);
    if(event.target&&damage){
      const target=totalsFor(totals,event.target);
      target.damageTaken=capStat(target.damageTaken+damage);
    }
    if(event.action!=='attack'||!event.source)continue;
    const source=totalsFor(totals,event.source);
    source.damageDealt=capStat(source.damageDealt+damage);
    // Several hits can belong to one swing, but a follow-up has its own attack ID.
    if(event.attackId&&!counted.has(event.attackId)){
      source.attacks++;
      counted.add(event.attackId);
    }
  }
}

export function summarizeBattleStatistics(final:Battle,totals:BattleTotals){
  const teams:[UnitBattleStats[],UnitBattleStats[]]=[[],[]];
  for(const unit of final.units){
    const {damageDealt,damageTaken,attacks}=totals.get(unit.id)??{damageDealt:0,damageTaken:0,attacks:0};
    teams[unit.side].push({unit,damageDealt,damageTaken,attacks});
  }
  return teams;
}

export function* rebuildBattleStatistics(history:readonly Battle[],final:Battle){
  const totals:BattleTotals=new Map();
  for(const [index,start] of history.entries()){
    const end=history[index+1]??final;
    tallyBattleEvents(totals,replayBattleWindow(start,end,false).events);
    yield;
  }
  return summarizeBattleStatistics(final,totals);
}

export function battleStatistics(history:readonly Battle[],final:Battle){
  const steps=rebuildBattleStatistics(history,final);
  let step=steps.next();
  while(!step.done)step=steps.next();
  return step.value;
}
