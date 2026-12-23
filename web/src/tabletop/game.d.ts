import type {Run,Battle} from '../engine.ts'
import type {ShopSpinResult,ShopEvent} from '../shop/model.ts'
import type {PlaybackFrame} from '../playback.ts'

export type TableHand={
  release(x:number,y:number,tag:boolean):{slot?:number;play():void}|undefined
  fold():Promise<void>
  roll(result:ShopSpinResult):void
  link(event:ShopEvent):void
  finish():void
}
export type TableView={
  hand?:TableHand
  mountShop(run:Run):void
  mountBattle(run:Run,state:Battle):number
  paintArena(state:Battle,frame:PlaybackFrame|undefined,speed:number,paused:boolean):void
  setArenaPlayback(speed:number,paused:boolean):void
  closeArena():void
}
export function createTable(root:HTMLElement,onError:(error:unknown)=>void):Promise<TableView>
