// Only JSON parameters belong here. Keep the playback clock, imported files
// and GPU/audio resources out of persistent data. Legacy keys are read-only.
export const version='RB-WORKSHOP-1',storageKey='rollbound.workshop.1'
const aliases={
 desk:['rollbound.table.reliquary.1','rollbound.table.laboratory.1','rollbound.table.audience.1','rollbound.table.1'],
 mix:['rollbound.battle-mix.1'],design:['rollbound.design.2'],route:['rollbound.scenery.1']
}
export function readDraft(){
 const value=JSON.parse(localStorage.getItem(storageKey)??'null')
 if(value?.version===version)return value
 const result={version}
 for(const [id,keys] of Object.entries(aliases)){
  for(const key of keys){
   const text=localStorage.getItem(key)
   if(!text)continue
   try{result[id]=JSON.parse(text);break}catch{}
  }
 }
 return result
}
export function readPart(part){return JSON.stringify(readDraft()[part])}
export function writeParts(patch){
 const next={...readDraft(),...patch,version}
 localStorage.setItem(storageKey,JSON.stringify(next))
}
