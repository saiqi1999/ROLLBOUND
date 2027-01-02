import {paperLight} from '../../atelier/mix/parchment.js'

export function giltFinish(settings,colors){
 const edge=x=>'rgb('+paperLight({light:settings.light,candle:1.2,fill:.34},colors,x,0).join(' ')+')'
 return {...settings,left:edge(-1),right:edge(1)}
}
