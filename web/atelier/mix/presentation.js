// Parameters live in the workshop mix. Shots, card identities and the scrub
// cursor are transient. The existing table owns the shared ember settings.
export const fields={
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
  '远征信息牌':[
   ['mode','界面材质',1,['平面原色','黄铜木牌','烫金皮革','隐藏信息牌']],
   ['size','面板大小',1,.8,1.2,.01,'×'],['base','底板颜色','#482717'],['trim','包边金属','#efb65c'],
   ['ink','文字颜色','#fff2c4'],['relief','金属反光',.48,0,1.5,.01]],
  '环境光响应':[
   ['light','面板受光',.86,0,1,.01],['fill','暗部补光',.43,.05,1,.01],
   ['paper','纸牌受光',.46,0,1,.01],['props','道具与价签',.52,0,1,.01],
   ['candle','烛光反射',1.25,0,3,.05]]}
}
export const styles={
 deploy:{
  '鎏金直落':{mode:0,lift:.12,hold:.09,height:.43,size:1.06,color:'#ffd477',power:1.4,flight:.22,arc:.48,trail:.32,shock:.65,settle:.23},
  '星弧牵引':{mode:1,lift:.16,hold:.13,height:.51,size:.96,color:'#68efff',power:1.65,flight:.4,arc:1.24,trail:.88,shock:.8,settle:.32},
  '熔印重击':{mode:2,lift:.18,hold:.18,height:.54,size:1.15,color:'#ff793d',power:1.95,flight:.26,arc:1.64,trail:.48,shock:1.4,settle:.38}},
 hud:{
  '平面原色':{mode:0,light:0,paper:0,props:0},
  '黄铜木牌':{mode:1,base:'#482717',trim:'#efb65c',ink:'#fff2c4',light:.86,fill:.43,relief:.48,candle:1.25,paper:.46,props:.52},
  '烫金皮革':{mode:2,base:'#17383a',trim:'#c89a62',ink:'#fff1cd',light:1,fill:.36,relief:.31,candle:1.8,paper:.28,props:.65}}
}
export function presentation(raw){
 if(raw!==undefined&&(!raw||typeof raw!=='object'||Array.isArray(raw)))throw Error('请检查商店演出方案')
 const result={}
 for(const [key,groups] of Object.entries(fields)){
  const section=result[key]={}
  const data=raw?.[key]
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
