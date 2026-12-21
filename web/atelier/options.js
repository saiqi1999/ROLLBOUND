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
 wheel:['结构与材质',['edge','外框',['原版','黄铜铆钉','切角石框','双线木框','发光符文','无框'],1],['metal','外缘颜色','#d3a454'],['rim','外框粗细',5,1,16],['inside','格子内部',['原版','棋盘交错','凹槽','四角刻线','磨砂','通透'],2],['floor','格底颜色','#704637'],['alpha','格底浓度',15,0,95],['grid','分隔线',1,0,6],['gap','格子间隙',2,0,9],['radius','圆角',2,0,22],
 '棋子与数字',['size','棋子大小 %',100,55,145],['strip','攻血底板',['原版','深色一体','羊皮纸','双色分离'],1],['numbers','字号 %',100,70,145],['showStats','显示攻血',true],['badges','显示状态',true],['density','上阵数量',16,1,16],
 '激活与联动 · 毫秒',['effect','激活表现',['金色整格','边缘流光','上浮','冲击波','闪白']],['light','激活颜色','#ffcf54'],['strength','发光强度',70,0,100],['orbit','棋子位移',5,0,26],['roll','首列转动',600,100,1800,10],['stagger','各列停顿',110,0,450,5],['duration','单次激活',270,60,1500,10],['pause','联动间隔',80,0,800,10],['hold','结束停留',380,0,2000,20],['loop','循环播放',false]],
 hand:['扇形与卡框',['count','手牌张数',6,1,14],['deck','预览组合',['混合手牌','全棋子','法术与标签']],['hero','首张棋子',unitKinds.map(k=>units[k].name),unitKinds.indexOf('wizard')],['width','固定牌宽 %',100,65,125],['spread','重叠宽度 %',8,0,78],['angle','两侧倾角 °',8,0,25],['rise','弧高 %',2,0,12],['frame','外框',['原版','黄铜铆边','木纹羊皮','银蓝切角','按等级镶边','深色简框']],['border','卡框粗细',3,1,10],['scale','主图大小 %',100,55,150],['corner','左侧识别角标',false],['names','显示个人名',true],['info','详情按钮',true],
 '数据标记',['stats','攻血形式',['原位','红蓝徽章','图下横条','左右角标','隐藏'],1],['price','价格',['原位','金币圆章','右侧吊牌','左下徽章','隐藏'],1],['rank','等级',['隐藏','星级','罗马数字','数字等级','宝石圆点'],1],['tagSize','标记字号',12,9,18],['attack','攻击颜色','#214c65'],['hp','生命颜色','#8b2939'],
 '文字与状态',['words','关键词',['原版','按语义着色','金色强调','深色底签','纯文本'],1],['trigger','触发词','#6c3383'],['gain','数值','#14634d'],['action','动作词','#92371c'],['font','描述字号',12,9,19],['ice','冻结样式',['原版','结霜','锁链','蓝冰边缘','角标','关闭'],1],['frozen','冻结张数',1,0,14]],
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
 return {version:'RB2',wheel:defs('wheel'),hand:defs('hand'),tags:allTags(),ui:defs('ui'),layout:{},end:outcomes.map((title,i)=>({...defs('end'),scene:i?8:6,title:i?'远征失败':'远征凯旋'}))}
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
 for(const t of tagIds)b.tags[t]=read('tag',a.tags[t])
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
