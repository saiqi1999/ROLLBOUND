import {unitRaces,units,type Kind} from './data.ts';

const namePools={
  human:'艾伦 罗兰 米拉 伊芙 赛拉 凯恩 洛恩 莉塔 维克 诺拉 艾达 盖尔 伊文 塞斯 玛拉 奥林 莫伊 黛拉 雨果 莉亚 莱恩 赫克 佩拉 菲恩 埃拉 科尔 维拉 阿黛 索伦 雷恩'.split(' '),
  orc:'铁牙 石拳 裂斧 赤鬃 黑蹄 碎角 烈疤 血锤 巨颚 灰獠 断齿 双斧 砺爪 岩须 夜吼 赤脊 钢颅 铜拳 风牙 重斧 锈背 砂喉 断镰 火鬃 山吼 铁肘 岩蹄 刺拳 铜牙 喧雷'.split(' '),
  undead:'枯指 白颅 残烛 幽铃 寒骨 灰棺 寂刃 空眼 朽弦 碎骸 雾骸 冥灯 余烬 断棘 旧誓 微烛 薄棺 黑纱 沉钟 夜纺 尘歌 折镜 冷烛 眠灰 暮骨 苍骸 哀铃 独烛 枯颚 静墓'.split(' '),
  monster:'泥团 苔背 圆耳 灰尾 斑爪 松团 石皮 沼鼻 风耳 寒毛 泡泡 软泥 栗背 花尾 跳豆 尖耳 短翅 雪掌 河牙 雾眼 软爪 滚石 蘑角 白斑 毛团 针背 泥掌 卷舌 甲壳 咕噜'.split(' '),
  demon:'纳赫 莫格 卡兹 维萨 赫札 奈萨 阿兹 迦罗 赛兹 维扎 扎鲁 卡洛 摩萨 沃兹 拉格 兹玛 奎扎 恩赫 索迦 达摩 萨赫 墨迦 塔兹 乌萨 赫莫 库兹 伊萨 迦塔 洛札 巴赫'.split(' '),
} satisfies Record<ReturnType<typeof unitRaces>[number],string[]>;

export function allocateUnitName(id:string,kind:Kind,occupied:ReadonlySet<string>){
  const pool=namePools[unitRaces(kind)[0]];
  let hash=0x811c9dc5;
  for(let i=0;i<id.length;i++)hash=Math.imul(hash^id.charCodeAt(i),0x01000193);
  const start=(hash>>>0)%pool.length;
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
    {name:personalName,label:personalName+' · '+kindName}:{name:kindName,label:kindName};
}
