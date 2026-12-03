import type {Battle,Unit} from './model.ts';
import {replayBattleWindow} from './resolve.ts';

export type UnitBattleStats={
  unit:Unit;
  damageDealt:number;
  damageTaken:number;
  attacks:number;
};

export function battleStatistics(history:readonly Battle[],final:Battle){
  const teams:[UnitBattleStats[],UnitBattleStats[]]=[[],[]];
  const byId=new Map<string,UnitBattleStats>();
  for(const unit of final.units){
    const row={unit,damageDealt:0,damageTaken:0,attacks:0};
    teams[unit.side].push(row);
    byId.set(unit.id,row);
  }

  for(const [index,start] of history.entries()){
    const end=history[index+1]??final;
    const {events}=replayBattleWindow(start,end,false);
    const counted=new Set<string>();
    for(const event of events){
      const damage=(event.healthLost??0)+(event.shieldLost??0);
      const target=event.target&&byId.get(event.target);
      if(target)target.damageTaken+=damage;
      if(event.action!=='attack'||!event.source)continue;
      const source=byId.get(event.source);
      if(!source)continue;
      source.damageDealt+=damage;
      // Several hits can belong to one swing, but a follow-up has its own attack ID.
      if(event.attackId&&!counted.has(event.attackId)){
        source.attacks++;
        counted.add(event.attackId);
      }
    }
  }
  return teams;
}
