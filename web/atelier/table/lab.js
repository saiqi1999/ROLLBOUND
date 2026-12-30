import {purseFields} from './treasury.js'
import {clamp,ease,mix} from './plan.js?visitor'
import {battleUnitScale} from '../../src/battle/presentation.ts?visitor'
export const lab={
 '金币陈设':purseFields,
 '赠牌入手':[
  ['giftHold','亮相停留',.52,.2,1.5,.01,'s'],['giftFlight','飞入时长',.48,.18,1.4,.01,'s'],
  ['giftSize','亮相占高',.48,.24,.72,.01],['giftBeat','发牌间隔',.34,.12,.8,.01,'s']],
 '卡牌预制件':[
  ['sample','样牌',1,['弓箭手','圣殿骑士','赤羽猎人','木盾卫士','法师','监狱守卫','刺客','士兵','牧师','赏金猎人','长枪兵','军鼓手']],
  ['paper','纸张底色','#ada078'],['ink','印墨颜色','#473a21'],
  ['fiber','纸纹深度',.9,0,1,.01],['saturation','棋子原色',.69,0,1,.01],['icon','画像大小',.96,.6,1.4,.01],
  ['descRows','描述行数',4,3,4,1],['descH','描述区高度',96,80,118,1],
  ['descW','描述区宽度',214,185,218,1],['descSize','描述字号',18,14,23,1],
  ['descColor','描述文字','#fff1c8'],['descBg','描述底板','#30212a'],['frameGold','边框烫金','#c99147'],
  ['magnify','大牌占屏',25,15,36,1,'%'],['hoverMs','悬停延迟',230,0,600,10,'ms'],['pressMs','长按延迟',330,160,700,10,'ms']],
 '激活与联动':[
  ['source','激活格子',6,1,16,1],['levitate','浮空高度',.25,.03,.8,.01],
  ['liftTime','浮空用时',.19,.05,.8,.01,'s'],['circleTime','联动用时',.52,.15,2,.01,'s'],
  ['circleRadius','环绕半径',.096,0,.32,.002],['circleCount','绕圈次数',1,1,3,1],
  ['swayCard','摆角',4,0,24,1,'°'],['restTime','落回用时',.19,.05,.9,.01,'s'],['linkColor','联动微光','#93ffdb']],
 '统一溶解':[
  ['burnTime','溶解时长',.52,.14,1.8,.01,'s'],['burnSize','横向颗粒',18,8,32,1],
  ['burnNoise','随机度',.52,0,1,.01],['burnEdge','余烬宽度',.105,.01,.3,.005],
  ['burnColor','余烬颜色','#ffd077'],['burnFlow','溶解方向',0,['从上往下','从下往上','从中心向外','从边缘向内']]],
 '宝箱怪摇盘':[
  ['petX','左右位置',-4.36,-6,6,.02],['petZ','前后位置',.95,-3,3,.01],['petScale','宝箱大小',.92,.45,1.5,.01],
  ['petTurn','宝箱朝向',30,-80,80,1,'°'],['petColor','箱体木色','#863e29'],['petEye','眼睛颜色','#ffe859'],
  ['gape','张嘴角度',61,18,90,1,'°'],['inhale','吸入用时',.34,.12,1.2,.01,'s'],['chew','吞咽停顿',.16,.04,.8,.01,'s'],
  ['deal','吐牌用时',.26,.12,.85,.01,'s'],['beat','连续间隔',.054,.02,.18,.002,'s'],['arch','出牌弧高',.39,0,1.3,.01]],
 '桌面标记':[
  ['buttons','统一大小',1.08,.65,1.4,.01],['buttonX','整体横移基准',4.9,3.2,7,.05],['buttonY','按键高度',.14,.08,.7,.01],
  ...['摇盘','牌堆','冰冻','开战'].flatMap((title,i)=>[
   ['markX'+i,title+' 横移',0,-10,2,.05],['markZ'+i,title+' 纵向',[-.66,-2.02,.7,2.06][i],-3.5,3.5,.01],
   ['markSize'+i,title+' 大小',1,.5,1.8,.01]])],
 '战斗与体型':[
  ['healthDemo','我方首枚生命',0,['原始生命','100','300','1,000','10,000','100,000','2,000,000,000']],
  ['growth','生命放大系数',1,0,1.5,.01],['height','棋子高度',1.2,.45,2.7,.01],
  ['split','两阵距离',3.9,2.8,7.8,.1],['gap','队列间距',1.85,.7,2.5,.05],['colGap','纵队间距',1.14,.6,1.8,.02],
  ['rise','起身用时',1.2,.35,5,.05,'s'],['stagger','逐排间隔',.22,0,.65,.01,'s']],
 '镜头氛围':[
  ['motes','漂浮粒子',.58,0,1,.01],['dustTint','粒子颜色','#ffe6a2'],['drift','飘动速度',.23,0,1.5,.01],
  ['dustSize','粒子大小',1,.2,2.5,.05],['dustPower','粒子亮度',.78,0,2,.02],
  ['vignette','暗角强度',.73,0,1.2,.02],['shadeTint','暗角染色','#18091d'],['shade','染色浓度',.24,0,.85,.01],
  ['shadeStop','暗角半径',51,15,92,1,'%'],['glow','镜头泛光',1.66,0,3,.02],
  ['halo','柔光范围',1,.2,2.8,.02],['haloPower','柔光强度',.3,0,1.2,.02],['exposure','曝光',.87,.35,2,.02]],
 '对手模型与姿势':[
  ['gesture','介绍动作',1,['静坐','抚胸致意','抬手邀战','低头行礼']],['poseStart','动作起点',.78,0,1,.01],
  ['poseReach','抬手用时',1.08,.2,2,.02,'s'],['posePower','动作幅度',1,0,1.4,.02],
  ['headTurn','侧首角',-9,-35,35,1,'°'],['modelYaw','模型转向',0,-180,180,1,'°'],['modelSize','模型比例',1,.6,1.5,.01]],
}
export function fighterHeight(p,hp){return p.height*mix(1,battleUnitScale(hp),p.growth)}
export const firstHP=(p,hp)=>[hp,100,300,1000,10000,100000,2e9][p.healthDemo]
export function formation(p,i,n,enemy){
 const lanes=n>12?4:3,row=i%lanes,col=Math.floor(i/lanes)
 const z=(lanes===3?[0,-1,1][row]:row-1.5)*p.gap
 return [(enemy?1:-1)*(p.split/2+col*p.colGap),.05,z+(col%2?.17:-.09)]
}
export function links(slots,p){
 const at=p.source-1
 const occupied=slots.map((k,i)=>k?i:-1).filter(i=>i>=0)
 const nearby=i=>occupied.filter(j=>Math.max(Math.abs(i%4-j%4),Math.abs((i>>2)-(j>>2)))===1).length
 const anchor=slots[at]?at:occupied.sort((a,b)=>nearby(b)-nearby(a))[0]??-1
 const dist=i=>Math.max(Math.abs(i%4-anchor%4),Math.abs((i>>2)-(anchor>>2)))
 return {anchor,related:slots.map((k,i)=>k&&i!==anchor&&dist(i)===1?i:-1).filter(i=>i>=0)}
}
export const linkLength=p=>p.liftTime+p.circleTime+p.restTime
export function orbit(p,t,primary){
 const u=clamp((t-p.liftTime)/p.circleTime),a=u*Math.PI*2*p.circleCount
 const lift=ease(t/p.liftTime)*(1-ease((t-p.liftTime-p.circleTime)/p.restTime))
 const spin=Math.sin(Math.PI*u),r=p.circleRadius*spin
 return {offset:[r*Math.cos(a),p.levitate*(primary?lift:.42*spin),r*Math.sin(a)],
  angle:Math.sin(a)*p.swayCard*spin*Math.PI/180,light:primary?lift:spin}
}
export const rotateIndex=i=>i%4*4+3-(i>>2)
export function rollTiming(p,count){
 const open=p.foldMs/1000,swallowed=open+p.inhale,out=swallowed+p.chew
 const landed=out+p.deal+p.beat*Math.max(0,count-1)
 return {open,swallowed,out,landed,total:landed+linkLength(p)}
}
export function effectDuration(p,type,count){
 return type==='roll'?rollTiming(p,count).total:type==='link'?linkLength(p):p.burnTime+.22
}
function noise(x,y){
 const i=Math.floor(x),j=Math.floor(y),u=ease(x-i),v=ease(y-j)
 const hash=(i,j)=>{const a=Math.sin(i*137.73+j*313.31)*43758.545;return a-Math.floor(a)}
 return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v)
}
export function dissolve(p,x,y,t=.5){
 const r=Math.hypot(x-.5,y-.5)*Math.SQRT2
 const flow=[y,1-y,r,2*Math.min(x,y,1-x,1-y)][p.burnFlow]
 const a=x*.26*p.burnSize,b=y*.21*p.burnSize+t*1.48
 const f=.56*noise(a,b)+.29*noise(a*2.13,b*2.13)+.15*noise(a*4.37,b*4.37)
 return clamp((flow+(f-.5)*p.burnNoise*(.37+1.2*Math.sqrt(t*(1-t)))+.24)/1.49)
}
