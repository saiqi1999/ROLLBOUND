import {COMBAT,type Battle} from './model.ts'
import {deployed} from './unit-state.ts'

export type Formation={
 mode:number;lanes:number;width:number;depth:number;front:number;offset:number;bend:number
}

// The opening positions belong to the simulation. Reserves and later summons
// keep their usual deployment rules, and replays use the recorded positions.
export function arrange(first:Battle,cfg:Formation){
 if(!cfg.mode)return
 for(const side of [0,1]){
  const team=first.units.filter(u=>u.side===side&&deployed(u))
  if(!team.length)continue
  const lanes=Math.min(cfg.lanes,team.length)
  const files=Math.ceil(team.length/lanes)
  const shift=cfg.mode===2&&files>1?cfg.offset:0
  const bend=cfg.mode===3?Math.min(cfg.bend,cfg.front-COMBAT.fieldMargin-cfg.width):0
  const dx=cfg.width/Math.max(1,files-1+shift)
  team.forEach((u,i)=>{
   const row=i%lanes,col=Math.floor(i/lanes),n=Math.ceil((team.length-row)/lanes)
   const offset=lanes===1?0:row/(lanes-1)-.5
   const y=COMBAT.height/2+offset*cfg.depth*(lanes-1)/(cfg.lanes-1)
   const x=cfg.front-dx*(col+(files-n)/2+(row%2)*shift)-bend*4*offset*offset
   first.runtime.actors[u.id].position={x:side?COMBAT.width-x:x,y}
  })
 }
}
