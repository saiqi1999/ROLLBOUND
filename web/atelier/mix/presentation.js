// Parameters live in the workshop mix. Shots, card identities and the scrub
// cursor are transient. The existing table owns the shared ember settings.
export const fields={
 sample:{
  '攻血排版':[
   ['mode','变化方式',0,['原位缩放','墨印炸开','直接换字']],
   ['stack','手牌布局',0,['重叠时靠左竖排','底边并排','始终靠左竖排']],
   ['attackSize','攻击字号',47,24,68,1,' px'],['attackX','攻击左右',0,-56,56,1,' px'],['attackY','攻击上下',0,-92,24,1,' px'],
   ['healthSize','生命字号',47,24,68,1,' px'],['healthX','生命左右',0,-56,56,1,' px'],['healthY','生命上下',0,-92,24,1,' px']],
  '动作节奏':[
   ['delay','触发延迟',.05,0,.7,.01,' s'],
   ['grow','放大用时',.15,.04,.6,.01,' s'],['hold','峰值停留',.09,0,.8,.01,' s'],
   ['shrink','缩小用时',.3,.06,.9,.01,' s']],
  '原位缩放':[
   ['scale','峰值倍率',1.65,1,2.2,.01,'×'],['bounce','回弹幅度',0,0,.25,.01]],
  '墨印炸开':[
   ['ink','墨水颜色','#100b08'],['radius','墨团半径',32,16,54,1,' px'],
   ['noise','噪声强度',.74,0,1.5,.01],['detail','噪声密度',3.6,1,9,.1],
   ['spread','飞溅距离',1.08,.15,2.2,.01,'×'],['drops','墨滴密度',.73,0,1,.01]],
  '纸面与墨色':[
   ['band','攻血行高',57,42,67,1,' px'],['stroke','描边粗细',1.5,0,4,.5,' px'],
   ['outline','描边颜色','#ffe0a1'],['attack','攻击墨色','#281a11'],['health','生命墨色','#881f1b'],
   ['body','描述墨色','#321c10'],['clarity','纸面补光',.58,0,1,.01]]},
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
// A separate optional block keeps existing live and parchment exports intact.
export const giltFields={
 '场景与烛光':[
  ['blur','背景虚化',3,0,12,.25,' px'],['dim','场景压暗',.24,0,.9,.01],
  ['shade','边缘暗角',.54,0,1,.01],['light','金边受光',.8,0,1,.01],
  ['gold','金属原色','#e7b667'],['text','正文颜色','#f6e6c9'],['accent','主按钮底色','#782a22']],
 '阶段胜负':[
  ['title','标题大小',1,.65,1.35,.01,'×'],['spacing','标题字距',.18,0,.6,.01,' em'],
  ['offset','整体上下',0,-8,8,1,'%'],['halo','标题辉光',.56,0,1,.01],
  ['rule','两侧纹饰',.9,0,1,.01],['win','胜利字色','#ffcf73'],['loss','落败字色','#e96b50'],
  ['draw','平局字色','#b9cbd6'],['progress','进度大小',1,.7,1.25,.01,'×'],
  ['reward','奖励文字',1,.8,1.3,.01,'×'],['button','继续大小',1,.8,1.2,.01,'×']],
 '底板与描金':[
  ['panel','面板底色','#191617'],['frame','描金强度',.8,0,1,.01]],
 '战斗统计':[
  ['width','统计宽度',78,58,98,1,'%'],['height','统计高度',84,58,96,1,'%'],
  ['font','统计字号',1,.85,1.35,.01,'×'],['row','条目间距',1,.8,1.35,.01,'×'],
  ['ally','我方色','#74c6be'],['enemy','敌方色','#e18c68'],['track','数值条高度',5,2,10,1,' px']],
 '整局结算':[
  ['finalWidth','结算宽度',72,55,96,1,'%'],['photo','合影占高',.4,.22,.56,.01],
  ['columns','阵容列数',4,2,6,1,' 列']]
}
export const giltSettings=data=>readSection(Object.values(giltFields).flat(),data)
export const styles={
 sample:{'原位缩放':{mode:0},'墨印炸开':{mode:1},'直接换字':{mode:2}},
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
// Old block colours were backgrounds, so reusing them as ink could make
// the digits disappear. Keep compatible layout settings after validation.
const legacySample=[
 ['mode','旧式样',0,['','','']],['stack','手牌布局',0,['','','']],
 ['font','攻血字号',43,30,58,1],['band','攻血行高',51,42,67,1],
 ['clarity','补光',.83,0,1],['stroke','描边',3,0,7],
 ...['attack','health','digits','outline','gain'].map(k=>[k,'旧版颜色','#000000']),
 ['pop','旧版提示',1,['','','']],['scale','放大',1.24,.75,1.9],
 ['hold','停留',.6,.12,1.8],['glow','发光',.65,0,1],['rise','上浮',.12,0,.48]]
function readSection(rows,data){
 const section={}
 for(const [id,label,def,min,max,step] of rows){
   const value=data===undefined?def:data?.[id]
   const valid=typeof def==='string'?typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value):
    Array.isArray(min)?Number.isInteger(value)&&value>=0&&value<min.length:
    Number.isFinite(value)&&value>=min&&value<=max&&(step!==1||Number.isInteger(value))
   if(!valid)throw Error('请检查'+label)
   section[id]=value
 }
 return section
}
function migrateSample(rows,data){
 if(data?.pop===undefined||data.grow!==undefined)return data
 const {font,band,stack,clarity}=readSection(legacySample,data)
 return {...readSection(rows),attackSize:font,healthSize:font,band,stack,clarity}
}
export function presentation(raw){
 if(raw!==undefined&&(!raw||typeof raw!=='object'||Array.isArray(raw)))throw Error('请检查商店演出方案')
 const result={}
 for(const [key,groups] of Object.entries(fields)){
  const rows=Object.values(groups).flat()
  const data=key==='hud'?migratePlaques(raw?.hud):key==='sample'?migrateSample(rows,raw?.sample):raw?.[key]
  result[key]=readSection(rows,data)
  // The persisted source is independent of the paper preset and temporary comparison.
  if(key==='hud'){
   const source=raw?.hud?.source
   if(source!==undefined&&source!=='live'&&source!=='parchment'&&source!=='gilt')throw Error('请检查界面受光版本')
   result.hud.source=source??'parchment'
   if(source==='gilt'||raw?.hud?.gilt!==undefined)result.hud.gilt=giltSettings(raw.hud.gilt)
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
