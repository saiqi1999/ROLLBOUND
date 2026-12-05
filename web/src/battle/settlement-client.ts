import type {Battle,BattleWindow} from './model.ts';
import type {summarizeBattleStatistics} from './statistics.ts';

export type SettlementTask=
  | {type:'finish';battle:Battle}
  | {type:'statistics';battle:Battle;history:readonly Battle[]};

export type SettlementResult=
  | {type:'finish';windows:BattleWindow[]}
  | {type:'statistics';teams:ReturnType<typeof summarizeBattleStatistics>};

export function computeSettlement(task:SettlementTask){
  return new Promise<SettlementResult>((resolve,reject)=>{
    const worker=new Worker(new URL('./settlement-worker.ts',import.meta.url),{type:'module'});
    const fail=(error:unknown)=>{worker.terminate();reject(error);};
    worker.onmessage=(event:MessageEvent<SettlementResult>)=>{
      worker.terminate();
      resolve(event.data);
    };
    worker.onerror=fail;
    worker.onmessageerror=fail;
    try{worker.postMessage(task);}catch(error){fail(error);}
  });
}
