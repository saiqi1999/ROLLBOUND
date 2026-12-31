import preset from '../src/tabletop/plan.json'
import {parse} from './table/arrival.js'
import {decodeKit} from './table/kits.js'
import {decode,initial} from './mix/settings.js'
import approved from '../src/route.json'
import {defaults as designDefaults,parse as parseDesign} from './options.js'
import {unpack} from './route.js'
import {version,readDraft} from './draft.js'

export function desk(data=preset){
 return {version:'RB3D-1',table:parse(JSON.stringify(data)),kit:decodeKit(data.kit??preset.kit)}
}
const codecs={
 desk,mix:data=>decode(JSON.stringify(data)),design:data=>parseDesign(JSON.stringify(data)),
 route:data=>({version:'RB1',rounds:unpack(JSON.stringify(data),31,9,31)})
}
export function importScheme(text){
 const obj=JSON.parse(text)
 const part={'RB3D-1':'desk','RB-MIX-1':'mix',RB1:'route',RB2:'design'}[obj?.version]
 if(Object.hasOwn(codecs,part))return {[part]:codecs[part](obj)}
 if(obj?.version!==version||!obj.mix||!obj.desk)throw Error('请检查工坊方案版本')
 const result={}
 for(const [id,parse] of Object.entries(codecs)){
  if(obj[id]===undefined)continue
  try{result[id]=parse(obj[id])}catch(e){throw Error(e.message||'请检查 '+id+' 参数')}
 }
 return result
}
export function loadScheme(){
 const result={version,desk:desk(),mix:initial(),design:designDefaults(),route:structuredClone(approved)}
 let saved
 try{saved=readDraft()}catch{return result}
 for(const [id,parse] of Object.entries(codecs)){
  if(!saved[id])continue
  try{result[id]=parse(saved[id])}catch{console.warn('已跳过不可读的工坊分区',id)}
 }
 align(result,saved.desk&&!saved.mix?'desk':'mix')
 return result
}
// A control which appears on both 3D workbenches has one value. At migration
// the combat editor owns these fields. A single-section import wins thereafter.
export function align({desk,mix},from='mix'){
 for(const key of Object.keys(mix.figures)){
  if(!Object.hasOwn(desk.table,key))continue
  if(from==='desk')mix.figures[key]=desk.table[key]
  else desk.table[key]=mix.figures[key]
 }
}
