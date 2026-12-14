import {unitRaces,units,type Kind} from './data.ts';

const namePools={
  human:'约翰 威廉 托马斯 亨利 詹姆斯 乔治 爱德华 理查德 罗伯特 查尔斯 塞缪尔 丹尼尔 彼得 马丁 尼古拉 露西 艾玛 安娜 玛丽 伊丽莎白 玛格丽特 凯瑟琳 索菲娅 海伦 伊莎贝尔 爱丽丝 乔安娜 克莱尔 莉莉 萝丝'.split(' '),
  orc:'格罗姆 卡格 萨鲁克 莫格拉 德鲁卡 乌尔戈 纳兹 格鲁克 雷加尔 卡兹拉 布加 尔达格 洛克萨 玛尔加 克鲁格 莫拉 格拉卡 塔尔乌克 萨格鲁 祖尔 伽鲁 克兹格 图拉克 莫格什 斧牙 铁鬃 碎颚 石吼 赤獠 黑脊'.split(' '),
  undead:'枯指 白颅 残烛 幽铃 寒骨 灰棺 寂刃 空眼 朽弦 碎骸 雾骸 冥灯 余烬 断棘 旧誓 微烛 薄棺 黑纱 沉钟 夜纺 尘歌 折镜 冷烛 眠灰 暮骨 苍骸 哀铃 独烛 枯颚 静墓'.split(' '),
  neutral:'泥团 苔背 圆耳 灰尾 斑爪 松团 石皮 沼鼻 风耳 寒毛 泡泡 软泥 栗背 花尾 跳豆 尖耳 短翅 雪掌 河牙 雾眼 软爪 滚石 蘑角 白斑 毛团 针背 泥掌 卷舌 甲壳 咕噜'.split(' '),
  demon:'纳赫 莫格 卡兹 维萨 赫札 奈萨 阿兹 迦罗 赛兹 维扎 扎鲁 卡洛 摩萨 沃兹 拉格 兹玛 奎扎 恩赫 索迦 达摩 萨赫 墨迦 塔兹 乌萨 赫莫 库兹 伊萨 迦塔 洛札 巴赫'.split(' '),
} satisfies Record<ReturnType<typeof unitRaces>[number]|'neutral',string[]>;

function hashUnitId(id:string){
  let hash=0x811c9dc5;
  for(let i=0;i<id.length;i++)hash=Math.imul(hash^id.charCodeAt(i),0x01000193);
  return hash>>>0;
}

export function allocateUnitName(id:string,kind:Kind,occupied:ReadonlySet<string>){
  const pool=namePools[unitRaces(kind)[0]??'neutral'];
  const start=hashUnitId(id)%pool.length;
  for(let offset=0;offset<pool.length;offset++){
    const candidate=pool[(start+offset)%pool.length];
    if(!occupied.has(candidate))return candidate;
  }
  const base=pool[start];
  let suffix=2;
  while(occupied.has(base+'·'+suffix))suffix++;
  return base+'·'+suffix;
}

export function unitNames(unit:{kind:Kind;personalName?:string}){
  const kindName=units[unit.kind].name;
  const personalName=unit.personalName;
  return personalName&&/^\p{Script=Han}+(?:·\d+)?$/u.test(personalName)?
    {name:personalName,label:kindName+' · '+personalName}:{name:kindName,label:kindName};
}

export function assignEnemyNames(units:{id:string;kind:Kind;personalName?:string}[]){
  const occupied=new Set<string>();
  for(const unit of units){
    unit.personalName=allocateUnitName(unit.id,unit.kind,occupied);
    occupied.add(unit.personalName);
  }
}
