// Parameters live in the workshop mix. Shots, card identities and the scrub
// cursor are transient. The existing table owns the shared ember settings.
export const fields={
 sample:{
  '商店 · 攻血印刷':[
   ['mode','数字底板',0,['深色双栏','金边徽记','明纸重墨']],
   ['stack','手牌布局',0,['重叠时靠左竖排','底边并排','始终靠左竖排']],
   ['font','数字字号',43,30,58,1,' px'],['band','底板高度',51,42,67,1,' px'],
   ['clarity','数字补光',.83,0,1,.01],['stroke','描边粗细',3,0,7,.5,' px'],['attack','攻击底色','#644120'],['health','生命底色','#822832'],
   ['digits','数字颜色','#fff5ce'],['outline','描边颜色','#211112']],
  '摇盘 · 成长提示':[
   ['pop','提示方式',1,['仅更新卡面','增量与新值','只突出新值']],
   ['scale','数字放大',1.24,.75,1.9,.01,'×'],['hold','停留时长',.6,.12,1.8,.01,' s'],
   ['glow','发光强度',.65,0,1,.01],['rise','向上浮动',.12,0,.48,.01],
   ['gain','增量颜色','#fff29c']]},
 draw:{
  '刷新 · 右下抽牌':[
   ['exit','旧牌退场',0,['直接消失','溶解后抽牌']],
   ['flight','单张飞行',.32,.12,1,.01,' s'],['beat','出牌间隔',.052,0,.18,.002,' s'],
   ['arc','抛物线高度',.31,0,.85,.01],['turn','起手旋角',-32,-95,95,1,'°'],
   ['x','起点横向',91,55,115,1,'%'],['y','起点纵向',96,50,125,1,'%']],
  '开战 · 整手退场':[['battle','开战手牌',1,['直接消失','保留溶解']]]},
 deploy:{
  '空中亮牌':[
   ['mode','飞行方式',0,['鎏金直落','星弧牵引','熔印重击']],
   ['lift','抬牌时长',.12,.04,.55,.01,' s'],['hold','空中停留',.09,0,.8,.01,' s'],
   ['height','亮牌高度',.43,.12,.73,.01],['size','亮牌大小',1.06,.55,1.45,.01,'×'],
   ['color','光效颜色','#ffd477'],['power','边缘发光',1.4,0,3,.05]],
  '飞行与落地':[
   ['flight','飞向格子',.22,.09,.95,.01,' s'],['arc','飞行弧高',.48,0,2,.02],
   ['trail','拖尾长度',.32,0,1,.01],['shock','冲击强度',.65,0,2,.05],
   ['settle','收光用时',.23,.08,.8,.01,' s']]},
 hud:{
  '卷轴与油墨':[
   ['mode','纸张样式',0,['烛光羊皮','焦边残卷','月白墨绘']],
   ['size','卷轴大小',1,.65,1.08,.01,'×'],['base','纸张原色','#ebc78a'],['ink','雕版墨色','#30180d'],
   ['trim','印泥颜色','#922d19'],['curl','卷边厚度',1,.4,1.3,.01],['grain','纸纹强度',.76,0,1.5,.01],
   ['edge','边缘焦痕',.68,0,1.5,.01]],
  '环境光响应':[
   ['light','纸面受光',.88,0,1,.01],['fill','暗部补光',.46,.05,1,.01],
   ['candle','烛火反射',1.25,0,3,.05],['shadow','卷轴投影',.84,0,1,.01],
   ['dim','背景压暗',.56,0,.95,.01]]}
}
export const styles={
 sample:{
  '深色双栏':{mode:0,font:43,band:51,stroke:3,attack:'#644120',health:'#822832',digits:'#fff5ce',outline:'#211112'},
  '金边徽记':{mode:1,font:47,band:58,stroke:4,attack:'#2b3337',health:'#8b2921',digits:'#fff6d0',outline:'#241507'},
  '明纸重墨':{mode:2,font:45,band:54,stroke:1.5,attack:'#f8d587',health:'#ffa987',digits:'#28190e',outline:'#ffe6a3'}},
 deploy:{
  '鎏金直落':{mode:0,lift:.12,hold:.09,height:.43,size:1.06,color:'#ffd477',power:1.4,flight:.22,arc:.48,trail:.32,shock:.65,settle:.23},
  '星弧牵引':{mode:1,lift:.16,hold:.13,height:.51,size:.96,color:'#68efff',power:1.65,flight:.4,arc:1.24,trail:.88,shock:.8,settle:.32},
  '熔印重击':{mode:2,lift:.18,hold:.18,height:.54,size:1.15,color:'#ff793d',power:1.95,flight:.26,arc:1.64,trail:.48,shock:1.4,settle:.38}},
 hud:{
  '烛光羊皮':{mode:0,base:'#ebc78a',ink:'#30180d',trim:'#922d19',curl:1,grain:.76,edge:.68,light:.88,fill:.46,candle:1.25,shadow:.84,dim:.56},
  '焦边残卷':{mode:1,base:'#dca45d',ink:'#24140e',trim:'#7e1e10',curl:.78,grain:1.22,edge:1.24,light:1,fill:.37,candle:1.85,shadow:.96,dim:.7},
  '月白墨绘':{mode:2,base:'#e7e3cb',ink:'#162027',trim:'#394f57',curl:.58,grain:.55,edge:.37,light:.55,fill:.65,candle:.45,shadow:.64,dim:.46}}
}
function migratePlaques(data){
 if(!data||data.curl!==undefined||data.paper===undefined)return data
 const range=(x,lo,hi)=>Number.isFinite(x)&&x>=lo&&x<=hi
 if(!Number.isInteger(data.mode)||!range(data.mode,0,3)||!range(data.size,.8,1.2)||
    !['base','trim','ink'].every(k=>typeof data[k]==='string'&&/^#[0-9a-f]{6}$/i.test(data[k]))||
    !['paper','props','light'].every(k=>range(data[k],0,1))||!range(data.relief,0,1.5)||
    !range(data.fill,.05,1)||!range(data.candle,0,3))throw Error('请检查旧版界面方案')
 return {...styles.hud['烛光羊皮'],size:Math.min(1.08,data.size),light:data.light,fill:data.fill,candle:data.candle}
}
export function presentation(raw){
 if(raw!==undefined&&(!raw||typeof raw!=='object'||Array.isArray(raw)))throw Error('请检查商店演出方案')
 const result={}
 for(const [key,groups] of Object.entries(fields)){
  const section=result[key]={}
  // The former status plaques used light lettering on dark wood. Never put
  // those colours on a scroll. Validate the old section before migrating.
  const data=key==='hud'?migratePlaques(raw?.hud):raw?.[key]
  for(const [id,label,def,min,max,step] of Object.values(groups).flat()){
   const value=data===undefined?def:data?.[id]
   const valid=typeof def==='string'?typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value):
    Array.isArray(min)?Number.isInteger(value)&&value>=0&&value<min.length:
    Number.isFinite(value)&&value>=min&&value<=max&&(step!==1||Number.isInteger(value))
   if(!valid)throw Error('请检查'+label)
   section[id]=value
  }
 }
 return result
}
export function duration(kind,p,{draw,deploy},count){
 switch(kind){
  case 'draw':return (draw.exit?p.burnTime:0)+draw.flight+Math.max(0,count-1)*draw.beat
  case 'deploy':return deploy.lift+deploy.hold+deploy.flight+deploy.settle
  case 'gift':return p.giftHold+p.giftFlight+p.giftBeat*2
  case 'battle':return draw.battle?p.burnTime:.25
  default:return p.burnTime
 }
}
