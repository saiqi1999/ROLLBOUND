import {entryFields} from './entrance-options.js'
import {liveWheel,liveHand,liveFan,finaleScenes} from '../src/view/selection.ts'
import {priceNames} from './looks.js'
import {units,unitKinds} from '../src/data.ts'
import {tagIds} from '../src/magic-tags.ts'

export const skins=['原版','黄铜夜幕','旅行手册','月光秘银','暗红熔铁','简洁墨色']
export const variants=['原图','黄铜徽章','石板方印','菱形宝石','魔法圆印','单色刻印']
export const screens={
 shop:'商店全景',enemy:'下战对手',spin:'转动记录',roster:'我的阵容',unit:'棋子详情',hover:'悬停大卡',spell:'法术详情',tag:'标签详情',
 search:'搜寻棋子',searchTag:'搜寻标签',audio:'声音设置',rules:'玩法说明',tip:'提示与通知',portrait:'横屏提示',
 fight:'战斗全景',log:'战报',victory:'单场胜利',defeat:'单场失败',stats:'战斗统计',clear:'远征通关',loss:'远征失败'
}
export const team=['ivoryHussar','tuskBrawler','wizard','headlessKnight','guard','archer','lampKeeper','twinbladeLord','firePot','fieldDrummer','soulWarden','dirgeBanshee','boneJavelin','violetWitch','flameGolem','templar']
export const outcomes=['成功','失败']
export const fields={
 entry:entryFields,
 wheel:['棋子激活',['native','正式版联动',true],['duration','激活时长 ms',270,60,2000,10],['motion','棋子动作',['静止','上浮','绕圈','自身旋转','震动'],2],['orbit','动作幅度 px',3,0,32],['turns','转圈次数',1,0,5],['reverse','逆时针',false],['zoom','峰值大小 %',115,75,180],['effect','激活特效',['金色整格','边缘流光','上浮','冲击波','闪白','六芒法阵','双刃斩','星芒绽放']],['light','起点颜色','#ffcf54'],['strength','光效强度 %',70,0,100],
 '联动传播',['beam','传递效果',['无连线','金线','弧光飞星','闪电','扩散波纹','刀光','星尘'],1],['target','目标颜色','#afffe2'],['scatter','触发方式',['逐个独立','接力','同时扩散'],1],['path','目标顺序',['横排','相邻优先','纵列','蛇形'],1],['limit','含起点格数',6,1,16],['travel','传递时间 ms',240,0,1500,10],['pause','间隔 ms',80,0,1200,10],['stroke','线宽 px',3,1,12],['arc','弧高 px',30,-95,95],['trail','拖尾 %',55,5,100],['sparks','粒子数',6,0,24],['radiusFX','扩散半径 px',32,8,96],['speed','播放速度 %',100,10,250,5],['hold','循环停留 ms',380,0,3000,20],['loop','循环播放',false],
 '结构与材质',['edge','外框',['原版','黄铜铆钉','切角石框','双线木框','发光符文','无框'],1],['metal','外缘颜色','#d3a454'],['rim','外框粗细',5,1,16],['inside','格子内部',['原版','棋盘交错','凹槽','四角刻线','磨砂','通透'],2],['floor','格底颜色','#704637'],['alpha','格底浓度',15,0,95],['grid','分隔线',1,0,6],['gap','格子间隙',2,0,9],['radius','圆角',2,0,22],
 '棋子与数字',['size','棋子大小 %',100,55,145],['strip','攻血底板',['原版','深色一体','羊皮纸','双色分离'],1],['numbers','字号 %',100,70,145],['showStats','显示攻血',true],['badges','显示状态',true],['density','上阵数量',16,1,16],
 '转动节奏',['roll','首列转动 ms',600,100,1800,10],['stagger','逐列延迟 ms',110,0,450,5]],
 fan:[
  ['flow','展开方式',['随张数增加','固定上限','旧版间距'],liveFan.flow],
  ['start','起扩张数',liveFan.start,1,8],['full','铺满张数',liveFan.full,9,20],
  ['narrow','少牌占宽 %',liveFan.narrow,32,85],['wide','最大占宽 %',liveFan.wide,50,100],
  ['lower','多牌下沉 %',liveFan.lower,0,12],['mark','价签印法',['墨旗','素印','日轮','封蜡','古币','隐藏'],liveFan.mark],
  ['wear','磨损',liveFan.wear,0,100],
  ['owned','持有标签在左',liveFan.owned],['fit','价签适应露边',liveFan.fit],
  ['outline','数字描边',liveFan.outline,0,5],['glint','价签提亮 %',liveFan.glint,50,205],
  ['inset','离边距离',liveFan.inset,0,22],['style','卡面模板',['桌面纸牌','自选排版'],liveFan.style]],
 hand:['卡面构图',['composition','信息布局',['原版牌头','中腰名牌 · 底角攻血','顶端名字 · 底角攻血'],0],['land','插画背景',['洞穴','分种族风景','分色斜纹'],0],['sky','背景明度 %',91,10,145],
 '价格 · 选款与排版',['price','价格样式',priceNames,5],['anchor','锚点',['牌头预留位','左上','右上','左中','右中','左下','右下','顶部居中'],0],['priceX','横移 %',0,-45,45],['priceY','纵移 %',0,-45,45],['priceSize','整体大小 %',100,55,165],['priceFont','数字大小 %',100,65,145],['priceAngle','旋转 °',0,-45,45],['coinMode','金币图标',['款式默认','显示','隐藏'],0],['priceCoin','图标大小 %',100,50,160],['priceDepth','厚度 px',2,0,6],['shine','高光 %',55,0,100],['priceGlow','外发光 px',0,0,15],['priceTint','自定配色',false],['priceBase','底色','#302530'],['priceTrim','镶边','#ae784c'],['priceInk','数字颜色','#fff2b3'],['priceDemo','预览价格',['实际价格','1 金','3 金','9 金','12 金','99 金'],0],
 '扇形与卡框',['count','手牌张数',6,1,20],['deck','预览组合',['混合手牌','全棋子','法术与标签']],['hero','首张棋子',unitKinds.map(k=>units[k].name),unitKinds.indexOf('wizard')],['width','固定牌宽 %',100,65,125],['spread','重叠宽度 %',8,0,78],['angle','两侧倾角 °',8,0,25],['rise','弧高 %',2,0,12],['frame','外框',['原版','黄铜铆边','木纹羊皮','银蓝切角','按等级镶边','深色简框']],['border','卡框粗细',3,1,10],['scale','主图大小 %',100,55,150],['corner','左侧识别角标',false],['names','显示个人名',true],['info','详情按钮',true],
 '数据标记',['stats','攻血形式',['原位','红蓝徽章','图下横条','左右角标','隐藏'],1],['rank','等级',['隐藏','星级','罗马数字','数字等级','宝石圆点'],1],['tagSize','标记字号',12,9,18],['attack','攻击颜色','#214c65'],['hp','生命颜色','#8b2939'],
 '文字与状态',['words','关键词',['原版','按语义着色','金色强调','深色底签','纯文本'],1],['trigger','触发词','#6c3383'],['gain','数值','#14634d'],['action','动作词','#92371c'],['font','描述字号',12,9,19],['ice','冻结样式',['原版','结霜','锁链','蓝冰边缘','角标','关闭'],1],['frozen','冻结张数',1,0,20]],
 tag:[['motif','图案',['原图','符文线稿','双色印记']],['variant','标签造型',variants],['color','饰边色','#ffce79'],['hue','图案色相 °',0,-180,180],['size','棋盘尺寸',22,12,48],['place','佩戴位置',['右上','左上','右下','左下']],['redraw','标记重画',false],['note','重画方向','']],
 ui:['所有界面共用',['skin','画风',skins,1],['keep','保留商店图标',true],['type','字体',['原版','像素','黑体','宋体','等宽'],1],['font','字号 %',100,75,150],['weight','字重',600,400,900,100],['space','字距 px',0,0,4],['radius','圆角',4,0,26],['line','边框粗细',3,0,9],['shadow','阴影',6,0,20],['dim','弹窗遮罩 %',50,0,95],['custom','自定义配色',false],['paper','窗口底色','#302331'],['ink','文字颜色','#fff0cf'],['trim','边缘高光','#d4a356'],['primary','主按钮','#785125']],
 region:[['visible','显示此元素',true],['x','横移 %',0,-95,95,0.5],['y','纵移 %',0,-95,95,0.5],['scale','缩放 %',100,40,200],['style','局部画风',['跟随全局',...skins.slice(1)]],['font','字号 %',100,60,190],['align','文字对齐',['原版','左对齐','居中','右对齐']],['custom','单独文字色',false],['ink','文字色','#ffdc94']],
 end:['版式',['layout','页面结构',['原版','全景合影','左右分栏','名册优先','纯合影'],1],['title','标题文字',''],['head','标题大小',30,16,62],['color','标题色','#ffe0a4'],['showScore','战绩',true],['showReport','历程',true],['showAgain','再来一局',true],
 '队伍合影',['count','棋子数量',12,1,24],['order','站位',['强者居中','依阵容顺序','强者在前']],['leader','指定主角',['自动',...team.map(k=>units[k].name)]],['rows','排数',2,1,4],['size','角色大小 %',100,50,190],['lift','脚底高度 %',10,0,48],['spacing','队伍宽度 %',85,35,100],['height','合影占比 %',60,25,80],['sky','场景亮度 %',86,20,140],['labels','合影标注',['隐藏','名称','攻血','排名']],['mirror','两侧向心',true],
 '名册',['values','数值显示',['剑心图标','攻血斜杠','双徽章','分行详细','只看角色']],['compact','大数简写',true],['cols','每行人数',5,2,10],['font','数值字号',13,10,21],['names','显示名称',true],['tags','显示标签',true]]
}
export const defs=group=>Object.fromEntries(fields[group].filter(Array.isArray).map(([k,,v,d])=>[k,Array.isArray(v)?d??0:v]))
export const allTags=()=>Object.fromEntries(tagIds.map(id=>[id,defs('tag')]))
export function defaults(){
 const tags=allTags()
 tags.corner.note='标签外框和其他像素标签统一，比如吸血护盾的外框，他们自带的有一个'
 return {
  version:'RB2',entry:defs('entry'),fan:defs('fan'),
  wheel:{...defs('wheel'),...liveWheel,strength:17,beam:0,target:'#a9ff84',scatter:0,travel:0,pause:0,sparks:0,
   edge:0,metal:'#b0925f',rim:6,inside:0,alpha:33,grid:2,gap:5,radius:7,size:132,strip:0,numbers:145},
  hand:{...defs('hand'),...liveHand,count:4,deck:0,hero:32},tags,
  ui:{...defs('ui'),skin:0,keep:false,weight:800,radius:16,line:4,shadow:7},
  layout:{shop:{轮盘:{...defs('region'),font:98,align:3}}},
  end:outcomes.map((_,i)=>({...defs('end'),scene:finaleScenes[i],title:i?'远征失败':'远征凯旋',
   layout:2,showReport:false,count:15,rows:1,size:142,lift:13,spacing:74,height:44,sky:98,mirror:false,cols:8,font:10}))
 }
}
// Import only values from the published control schema. Notes are plain text.
export function parse(raw){
 const a=JSON.parse(raw),b=defaults()
 if(a?.version!=='RB2'||!a.tags||!a.layout)throw Error()
 function read(kind,obj){
  if(!obj||typeof obj!=='object')throw Error()
  const out=defs(kind)
  for(const f of fields[kind].filter(Array.isArray)){
   const [k,,v,min,max]=f,t=obj[k]
   if(t===undefined)continue
   if(Array.isArray(v)?!Number.isInteger(t)||t<0||t>=v.length:
    typeof t!==typeof v||typeof v==='number'&&(!Number.isFinite(t)||t<min||t>max)||
    typeof v==='string'&&(v? !/^#[a-f0-9]{6}$/i.test(t):t.length>3000))throw Error()
   out[k]=t
  }
  return out
 }
 for(const k of ['wheel','hand','ui'])b[k]=read(k,a[k])
 if(a.fan!==undefined){
  b.fan=read('fan',a.fan)
  if(b.fan.wide<b.fan.narrow||Object.keys(b.fan).some(k=>typeof b.fan[k]==='number'&&!Number.isInteger(b.fan[k])))throw Error('请检查手牌展开参数')
 }
 if(a.fan?.mark===undefined&&b.hand.price===4)b.fan.mark=5
 if(!Number.isInteger(b.hand.count)||!Number.isInteger(b.hand.frozen))throw Error('请检查手牌张数')
 if(a.entry!==undefined)b.entry=read('entry',a.entry)
 if(a.wheel.native===undefined)b.wheel.native=false
 for(const t of tagIds)b.tags[t]=read('tag',a.tags[t])
 b.layout={}
 for(const [key,parts] of Object.entries(a.layout))if(Object.hasOwn(screens,key)){
  b.layout[key]={}
  for(const [id,data] of Object.entries(parts))if(/^[\u4e00-\u9fffA-Za-z0-9 ]{1,28}$/.test(id))b.layout[key][id]=read('region',data)
 }
 b.end=a.end.map(x=>{
  if(!Number.isInteger(x.scene)||x.scene<0||x.scene>8)throw Error()
  return {...read('end',x),scene:x.scene}
 })
 if(b.end.length!==2)throw Error()
 return b
}
