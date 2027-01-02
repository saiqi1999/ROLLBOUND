import {WHEEL_WIDTH} from '../../src/shop/wheel.ts'
// Metres are arbitrary. Angles are stored in degrees, times in seconds.
export const groups={
 '机位与构图':[
  ['top','俯视角',67,32,89,1,'°'],['distance','俯视距离',11.6,7,20,.1],
  ['yaw','桌面偏角',0,-45,45,1,'°'],['center','桌面取景前移',0.65,-3,4,.05],
  ['fov','垂直视野',40,25,64,1,'°'],
  ['angle','战斗俯角',17,7,58,1,'°'],['azimuth','战斗偏角',0,-65,65,1,'°'],
  ['dolly','战斗距离',10.7,5,18,.1],['aim','战斗对焦高度',0.2,-.3,2.6,.02],
  ['track','追随幅度',0,0,2,.02],
  ['orbitYaw','整体环绕',0,-180,180,1,'°'],['orbitPitch','俯仰偏移',-2,-65,75,1,'°'],
  ['orbitZoom','距离倍率',0.86,.62,1.65,.01,'×']],
 '转场与交战':[
  ['bars','上下黑边',10,0,22,1,'%'],['curtain','收幅时间',0.9,.1,3,.05,'s'],
  ['move','运镜时间',1.45,1,8,.05,'s'],['arc','运镜绕行',1,-45,45,1,'°'],
  ['delay','起身前等待',0.1,0,3,.05,'s'],['rise','起身用时',1.2,.35,5,.05,'s'],
  ['stagger','逐排间隔',0.22,0,.65,.01,'s'],['height','棋子高度',1.2,.6,2.7,.02],
  ['split','两阵距离',2.8,2.8,7.8,.1],['gap','队列间距',1.85,.7,2,.05],
  ['rush','冲锋时间',0.4,.4,3,.02,'s'],['punch','击中震感',0.11,0,.24,.005],
  ['sparks','火花强度',0.36,0,2,.02],['trace','牌面残影',0.28,0,1,.01],['speed','播放速度',1,.2,2,.05,'×']],
 '卡牌与手牌':[
  ['width','牌宽',1.52,.94,2.3,.01],['length','牌长',1.97,1.25,2.95,.01],
  ['thick','牌厚',0.098,.012,.2,.002],['padding','牌间距',0.29,.04,.8,.01],
  ['paper','纸张底色','#eeb670'],['ink','印墨颜色','#351918'],
  ['fill','手牌补光',1.09,.3,1.8,.01],['fiber','纸纹深度',0.7,0,1,.01],['saturation','棋子原色',0.74,0,1,.01],
  ['icon','画像大小',0.99,.6,1.4,.01],['size','手牌大小',1.05,.65,1.7,.01],
  ['spread','手牌展开',1.25,.34,1.35,.01],['fan','每张夹角',5,0,23,1,'°'],
  ['handY','手牌升降',-0.16,-1.6,1.6,.02],['tilt','手牌后仰',8,-22,38,1,'°'],
  ['front','桌面手牌前移',4.34,2.7,6,.02],
  ['foldMs','收放时间',155,60,450,5,'ms'],['edge','收起露边',5,0,10,1,'%'],
  ['lift','扫过抬高',.26,0,.75,.01],['enlarge','扫过放大',140,100,150,1,'%'],
  ['readHeight','看牌高度',48,35,90,1,'%'],['dragHeight','拖牌高度',20,12,55,1,'%'],
  ['fingerGap','看牌指尖留白',8,2,16,1,'%'],
  ['dragHalo','拖动光环',1,['关闭','开启']],['dragHaloColor','光环颜色','#33ccff'],
  ['dragHaloPower','光环强度',1,0,3,.05,'×'],['dragHaloSpread','光晕范围',1,0,3,.05,'×'],
  ['dragHaloWidth','描边宽度',1,0,4,.05,'×'],
  ['fieldHeight','场上详情高度',40,24,80,1,'%'],['fieldGap','与原牌间距',3,1,12,1,'%'],
  ['fieldHoverMs','场上悬停延迟',230,0,900,10,'ms'],['fieldPressMs','场上长按延迟',330,0,900,10,'ms'],
  ['slide','直线上盘',190,70,500,10,'ms']],
 '木桌与器物':[
  ['wood','木材',2,['胡桃木','红酸枝','烟熏橡木','蜜色松木']],['stain','木蜡油色','#c39169'],
  ['grain','纹理深度',0.84,0,1.6,.01],['freq','木纹密度',1,.35,3,.05],
  ['relief','凹凸强度',0.86,0,1.6,.02],['rough','表面粗糙',0.25,.05,1,.01],
  ['boards','木板宽度',1.65,.65,3.6,.05],['tableW','桌宽',21.5,14,28,.5],
  ['tableD','桌深',16.5,11,21,.5],['slab','桌板厚度',0.8,.16,1.6,.02],
  ['gold','铜饰颜色','#d99b45'],['metal','铜饰反光',1,0,1,.01],
  ['buttons','按键尺寸',1.08,.65,1.4,.01],['buttonX','按键距离',4.9,3.2,7,.05],
  ['buttonY','按键高度',0.14,.08,.7,.01],['props','摆件大小',0.94,.45,1.5,.01]],
 '烛火与打光':[
  ['power','主光强度',0.52,0,3,.02],['key','主光颜色','#dba670'],
  ['kx','主光左右',5,-10,10,.1],['ky','主光高度',8.5,2,14,.1],
  ['kz','主光前后',-2.6,-10,10,.1],['sky','环境颜色','#ffff00'],
  ['ambient','环境亮度',0.32,.04,1.3,.01],['fire','烛火强度',0.9,0,4,.05],
  ['flame','烛火颜色','#ff9d43'],['candleX','主烛距离',4.4,2.8,7.4,.05],
  ['candleZ','主烛前后',-0.95,-5,3,.05],['candleH','主烛高度',2.08,.6,3,.02],
  ['flicker','摇曳幅度',0.38,0,.7,.01],['shadow','阴影浓度',0.45,0,1,.01],
  ['rim','棋子轮廓光',0.62,0,1.8,.02]],
 '景深与画质':[
  ['dof','景深强度',0.92,0,2.5,.02],['focus','焦点偏移',-0.75,-6,6,.05],
  ['glow','光晕强度',1.66,0,2,.02],['vignette','暗角',0.92,0,1.2,.02],
  ['exposure','曝光',0.87,.35,2,.02],['motes','金尘密度',0.52,0,1,.01],
  ['pixel','像素颗粒',1,1,4,.25],['limit','渲染长边',1536,640,2560,64,'px']]
}
export const fields=Object.values(groups).flat()
export const initial=Object.fromEntries(fields.map(([k,,v])=>[k,v]))
export const encode=p=>JSON.stringify({version:'RB3D-1',table:p})
export function parse(text){
 const obj=JSON.parse(text)
 if(obj?.version!=='RB3D-1'||!obj.table)throw Error('请导入 RB3D-1 方案')
 const plan={...initial}
 // Drafts using screen area defaulted to 25 for both poses. Retain the
 // relative size of deliberate adjustments, without treating area as height.
 for(const [old,key,min,max] of [['handArea','readHeight',8,36],['dragArea','dragHeight',5,36]]){
  const v=obj.table[old]
  if(v===undefined||obj.table[key]!==undefined)continue
  if(!Number.isFinite(v)||v<min||v>max)throw Error('手牌占屏超出范围')
  const [,,,lo,hi]=fields.find(row=>row[0]===key)
  plan[key]=Math.max(lo,Math.min(hi,Math.round(initial[key]*Math.sqrt(v/25))))
 }
 for(const [k,label,v,a,b] of fields){
  const x=obj.table[k]
  if(x===undefined)continue
  const ok=typeof v==='string'?/^#[a-f0-9]{6}$/i.test(x)&&typeof x==='string':
   Array.isArray(a)?Number.isInteger(x)&&x>=0&&x<a.length:Number.isFinite(x)&&x>=a&&x<=b
  if(!ok)throw Error(label+' 超出范围')
  plan[k]=x
 }
 return plan
}
export const clamp=x=>Math.max(0,Math.min(1,x))
export const mix=(a,b,t)=>a+(b-a)*t
export function ease(x){x=clamp(x);return x*x*(3-2*x)}
export function timing(p){
 const up=p.delay+p.rise+p.stagger*(WHEEL_WIDTH-1)
 const deploy=Math.max(up+.1,p.move-.55,p.curtain)
 const charge=deploy+1.38,hit=charge+p.rush
 return {up,deploy,charge,hit,total:hit+4.65}
}
export const rad=Math.PI/180
export const add=(a,b,t=1)=>[a[0]+b[0]*t,a[1]+b[1]*t,a[2]+b[2]*t]
export const mul=(a,t)=>[a[0]*t,a[1]*t,a[2]*t]
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
export function axes(yaw,pitch){
 const h=yaw*rad,v=pitch*rad,c=Math.cos(h),s=Math.sin(h),u=Math.cos(v),w=Math.sin(v)
 return [[c,0,-s],[-s*w,u,-c*w],[s*u,w,c*u]]
}
export function camera(p,time,orbit=[0,0,1]){
 const {charge,hit}=timing(p),t=ease(time/p.move),rush=p.steady?0:ease((time-charge)/p.rush)
 const j=time-hit,shake=p.steady||j<0?0:p.punch*Math.exp(-6*j)*Math.sin(j*49)
 const angle=mix(p.top,p.angle,t)+orbit[1]
 const yaw=mix(p.yaw,p.azimuth,t)+p.arc*Math.sin(t*Math.PI)+orbit[0]+2*rush
 const basis=axes(yaw,Math.max(4,Math.min(89,angle)))
 const center=[shake-p.track*Math.sin(Math.PI*rush),mix(0,p.aim,t)+shake*.4,mix(p.center,0,t)]
 const d=(mix(p.distance,p.dolly,t)-p.track*rush)*orbit[2]
 return {basis,eye:add(center,basis[2],d),d,f:1/Math.tan(p.fov*rad*.5)}
}
