import type {Battle,BattleWindow} from './model.ts';
import {simulateBattleWindow} from './resolve.ts';
import type {SettlementResult,SettlementTask} from './settlement-client.ts';
import {battleStatistics} from './statistics.ts';

function finishBattle(start:Battle){
  const windows:BattleWindow[]=[];
  let battle=start;
  while(true){
    const window=simulateBattleWindow(battle,{captureFrames:false});
    windows.push(window);
    if(window.outcome)return windows;
    battle=window.next;
  }
}

self.onmessage=(event:MessageEvent<SettlementTask>)=>{
  const task=event.data;
  const result:SettlementResult=task.type==='finish'?{type:'finish',windows:finishBattle(task.battle)}:
    {type:'statistics',teams:battleStatistics(task.history,task.battle)};
  self.postMessage(result);
};
