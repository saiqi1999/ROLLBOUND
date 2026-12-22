import {liveEntry} from '../src/view/entry-plan.ts'

// Keep the controls, JSON validation and the production player on the same defaults.
function f(key,label,...params){
 return [key,label,...(Array.isArray(params[0])?[params[0],liveEntry[key]]:[liveEntry[key],...params])]
}
export const entryFields=[
 '01　可操作边缘',
 f('edge','边缘形状',['关闭','像素描边','四角刻线','双层光边']),f('edgeColor','手牌与按钮'),f('zoneColor','轮盘接收区'),
 f('edgeWidth','描边 px',1,6),f('edgeGlow','辉光 px',0,22),f('edgePower','亮度 %',0,150),f('pulse','呼吸周期 ms',0,3000,20),
 '02　松手迸发',
 f('release','形状',['关闭','星芒','碎晶','涟漪']),f('releaseColor','迸发颜色'),f('burst','迸发时长 ms',40,660,5),
 f('burstSize','范围 %',15,150),f('burstPower','亮度 %',0,180),f('rays','射线数量',4,28),
 '03　飞行与下落',
 f('path','路径',['直飞','抛物线','垂直落下','侧旋弧线']),f('lead','起飞前停顿 ms',0,480),f('flight','飞行时长 ms',50,1400,5),
 f('curve','水平节奏',['匀速','先快后慢','两头慢']),f('lift','高度 %',0,260),f('apex','到达顶点 %',15,85),
 f('enlarge','峰值大小 %',50,250),f('tilt','倾角 °',-50,50),f('trail','残影长度',0,14),f('trailColor','尾迹颜色'),
 '04　落地冲击',
 f('impact','落地形状',['关闭','地面双环','棱形刻印','放射裂光']),f('hitColor','落地色'),f('hitPower','冲击亮度 %',0,170),
 f('flash','闪光时长 ms',0,320,5),f('radius','范围 %',25,210),f('ring','扩散时长 ms',60,820,5),f('dust','飞尘数量',0,36),
 f('squash','压缩幅度 %',0,38),f('rebound','回弹时长 ms',0,540,5),
 '05　周围反应',
 f('shake','波及对象',['关闭','周围棋子','整个轮盘','棋子与轮盘']),f('force','棋子位移 %',0,30),
 f('board','轮盘位移 %',0,14),f('range','波及半径 格',1,5),f('wave','每格延迟 ms',0,165),
 f('decay','衰减时长 ms',45,700,5),f('kicks','震动次数',1,5),
 '06　预览节奏',
 f('speed','播放速度 %',10,200,5),f('interval','连购间隔 ms',50,900,5),f('loop','循环预览'),f('hold','循环停留 ms',100,2500,20)
]
// Keep the previous workshop looks independent of the latest live selection.
const gold={
 edgeColor:'#a4f799',edgeWidth:2,edgeGlow:6,release:1,lead:42,flight:255,lift:95,tilt:13,
 hitColor:'#ffb249',flash:85,hitPower:100,radius:102,ring:305,dust:14,squash:19,rebound:175,force:9,board:3
}
export const presets=[
 ['正式版',{}],
 ['轻快', {...gold,edge:2,lead:8,flight:165,lift:50,trail:4,burst:95,impact:2,ring:185,shake:1,force:6,dust:6,hitColor:'#86e6bd',trailColor:'#c1ffe1'}],
 ['金焰',gold],
 ['霜陨',{...gold,edge:3,edgeColor:'#86dbff',release:2,releaseColor:'#b0f6ff',path:2,lift:200,lead:90,flight:330,trail:11,tilt:-9,impact:2,hitColor:'#67ddff',trailColor:'#95dfed',radius:140,dust:23,board:6,force:17,decay:315}],
 ['紫星', {...gold,edge:2,edgeColor:'#e2adff',release:3,releaseColor:'#ee9cff',path:3,flight:420,apex:60,tilt:26,enlarge:185,trail:13,trailColor:'#d995ff',impact:3,hitColor:'#cf79ff',ring:460,range:3,wave:68}],
]
