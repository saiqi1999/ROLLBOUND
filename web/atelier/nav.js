export const pages={wheel:'轮盘',hand:'手牌',entry:'入场特效',tags:'标签',ui:'界面',end:'远征结算'}
export function nav(page){
 document.querySelector('.studionav').innerHTML=Object.entries({route:'九场布景',...pages,table:'立体桌面',mix:'战斗与声音'}).map(([id,title])=>
  '<a '+(page===id?'aria-current="page" ':'')+'href="'+(id==='mix'?'./mix.html':id==='table'?'./table.html':id==='route'?'./expedition.html':'./studio.html#'+id)+'">'+title+'</a>').join('')
}
