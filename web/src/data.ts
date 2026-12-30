import {magicTags,type TagId} from './magic-tags.ts';
import {scaledHealth,statGain} from './health.ts';

export const races = {human:'人类', orc:'兽人', undead:'亡灵', demon:'恶魔'} as const;
export type Race = keyof typeof races;
export type UnitEffectContext = {
  otherHumans?:number;spellCasts?:number;sacrifices?:number;necromancerSacrifices?:number;spellbladeActivations?:number;fleshImpTagCopied?:boolean;inBattle?:boolean;
};
type UnitDefinition = {
  name:string;race:Race|readonly Race[];hp:number;atk:number;text:string|((context:UnitEffectContext)=>string);
};

export const TEMPLAR_CHARGE=4;
export const LAMP_CAPACITY=6;
export const humanChance=(base:number,otherHumans=0)=>Math.min(100,base*(1+otherHumans));
export const ORC_ROUND_END_GAIN=2;
export const ORC_EVOLUTION_ATTACK=7;
export const ARMORED_ORC_NEIGHBOR_GAIN=3;
export const ARMORED_ORC_EVOLUTION_ATTACK=20;
export const ARMORED_SKELETON_SPAWNS=3;
export const SLIME_REMOVAL_GAIN=2;
export const NECROMANCER_GAIN=3;
export const NECROMANCER_GOLD=2;
export const SKELETON_NEIGHBOR_GAIN=1;
export const EVIL_EYE_RACE_COUNT=3;
export const EVIL_EYE_GAIN=10;
export const EVIL_EYE_GOLD=3;
export const GRAVE_GOLD_PERCENT=30;
export const BONE_ATTACK_GAIN=4;
export const FEL_SQUIRE_GAIN=3;
export const FEL_KNIGHT_RETURN_LIMIT=3;
export const GREATSWORD_COPY_GAIN=8;
export const WEREWOLF_RECRUIT_GAIN=2;
export const WEREWOLF_RECRUIT_GOLD=1;
export const WEREBEAR_PURCHASE_MAX_GRADE=2;
export const FLAME_GOLEM_STAT_PERCENT=10;
export const DEMON_PACT_INITIAL_STRENGTH=1;
export const DEMON_PACT_GAIN=2;
export const DEMON_ARCHER_SPELL_ATTACK=2;
export const TRIDENT_GUARD_SPELL_GAIN=2;
export const HELL_SLIME_PACT_COUNT=3;
export const HELL_SLIME_PACT_STRENGTH=2;
export const HELLHOUND_PACT_COUNT=2;
export const BLOOD_MOUTH_PACT_COUNT=2;
export const DEMON_IMP_ROUND_START_GOLD=2;
export const ironPigGain=(sacrifices=0)=>6*(1+sacrifices);
export const wizardEntryGain=(spellCasts=0)=>1+spellCasts;
export const necromancerKillGain=(sacrifices=0)=>NECROMANCER_GAIN+sacrifices;
export const spellbladeGain=(activations=0)=>1+2*activations;
const effectLines=(...lines:[string,string?,string?,string?])=>lines.join('\n');

export const units = {
  guard: { name:'木盾卫士', race:'human', hp:12, atk:2, text:'购买本单位时，额外招募 1 名木盾卫士。' },
  archer: { name:'弓箭手', race:'human', hp:7, atk:3, text:'激活时，每相邻 1 名友方人类，自身 +1 攻击。' },
  medic: { name:'牧师', race:'human', hp:8, atk:1, text:'攻击时，为所有友方恢复等于自身攻击力 10% 的生命（向上取整）。' },
  luteMinstrel: { name:'吟游诗人', race:'human', hp:7, atk:2, text:'友方充能单位会激活两次。' },
  violetWitch: { name:'恶魔公主', race:'demon', hp:9, atk:4, text:'法术会释放两次。' },
  starJelly: { name:'星辰能量体', race:[], hp:8, atk:1, text:'激活时，触发相邻单位的死亡效果。' },
  headlessKnight: {name:'无头骑士',race:'undead',hp:8,atk:3,text:'进入战斗或死亡时，召唤三个随机亡灵。'},
  soulWarden: { name:'引魂人', race:'undead', hp:8, atk:1, text:`激活时，将相邻亡灵存入灯中（引魂人除外，最多 ${LAMP_CAPACITY} 名）。死亡时，召唤灯中的亡灵。` },
  dirgeBanshee: { name:'尖啸幽魂', race:'undead', hp:7, atk:3, text:'每当你召唤一个亡灵，在本场对战中，你的所有亡灵获得 +1 攻击力。' },
  king: { name:'亡灵法师', race:'undead', hp:12, atk:3, text:({necromancerSacrifices,inBattle})=>{
    const gain=necromancerKillGain(necromancerSacrifices);
    const activation=effectLines('激活时，消灭相邻的其他友方亡灵（亡灵法师除外）。',
      `每消灭 1 名，自身 ${statGain(gain,gain)}，获得 ${NECROMANCER_GOLD} 金币。`);
    return inBattle?activation:effectLines(activation,'每消灭 1 名，后续每次攻血收益 +1/+3。');
  } },
  page: { name:'骷髅兵', race:'undead', hp:3, atk:1, text:
    `激活时，若相邻有其他骷髅兵，自身 ${statGain(SKELETON_NEIGHBOR_GAIN,SKELETON_NEIGHBOR_GAIN)}。` },
  orc: { name:'兽人', race:'orc', hp:10, atk:3, text:effectLines(
    `回合结束时，自身 ${statGain(ORC_ROUND_END_GAIN,ORC_ROUND_END_GAIN)}。`,
    `攻击力达到 ${ORC_EVOLUTION_ATTACK} 时，进化为重甲兽人。`) },
  graveDigger: { name:'掘墓骷髅', race:'undead', hp:7, atk:2, text:
    `每当其他友方亡灵死亡时，若自身在场，有 ${GRAVE_GOLD_PERCENT}% 的概率获得 1 金币。` },
  bone: { name:'骷髅弓箭手', race:'undead', hp:7, atk:2, text:
    `友方亡灵死亡时，若自身在场，获得 +${BONE_ATTACK_GAIN} 攻击。` },
  soldier: { name:'士兵', race:'human', hp:6, atk:2, text:`激活时，使同盘其他友方人类 +${scaledHealth(1)} 生命。` },
  swordsman: {name:'赏金猎人',race:'human',hp:6,atk:2,text:({otherHumans})=>
    '激活时，有 '+humanChance(10,otherHumans)+'% 概率获得 1 金币。每有一名友方人类，概率提升。'},
  plumeDuelist: {name:'赤羽猎人',race:'human',hp:8,atk:4,text:'充能 2，获得 1 金币和 +15/+45，每有一名相邻人类，重复一次。'},
  fieldDrummer: {name:'军鼓手',race:'human',hp:6,atk:2,text:'充能 1，使所有友方单位获得 +2/+6。'},
  lampKeeper: {name:'占星学家',race:'human',hp:7,atk:3,text:'充能 2，搜寻一个随机标签。'},
  codexSister: {name:'圣女',race:'human',hp:10,atk:4,text:({otherHumans})=>
    '激活时，有 '+humanChance(1,otherHumans)+'% 概率使所有相邻单位的攻击力和生命值翻倍。每有一名友方人类，概率提升。'},
  matchlockGunner: {name:'火枪手',race:'human',hp:6,atk:5,text:'回合结束时，获得 5 攻击力，每有一名友方人类，重复一次。'},
  twinKnives: {name:'刺客',race:'human',hp:4,atk:4,text:'激活时，有 50% 概率获得 +9/+18。'},
  axeman: { name:'监狱守卫', race:'human', hp:10, atk:2, text:'购买人类棋子时，获得 3 张魔力强化。' },
  lancer: { name:'长枪兵', race:'human', hp:6, atk:2, text:`激活时，若相邻有空格，自身 ${statGain(2,1)}。` },
  templar: { name:'圣殿骑士', race:'human', hp:9, atk:2, text:
    `充能 ${TEMPLAR_CHARGE}，获得相邻所有其他人类的攻击力与生命值之和（圣殿骑士除外）。` },
  woodlandArbalist: {name:'森林游侠',race:'human',hp:5,atk:3,text:'每当你对本单位使用一个标签，本单位获得 +3 攻击力，你获得 2 金币。'},
  ivoryHussar: {name:'贵族骑士',race:'human',hp:12,atk:5,text:'每当你召唤一个单位，使其获得 +15/+45。'},
  wizard: { name:'法师', race:'human', hp:7, atk:2, text:({spellCasts,inBattle})=>{
    const gain=wizardEntryGain(spellCasts);
    const activation=`充能 1，使相邻单位 ${statGain(gain,gain)}。`;
    return inBattle?activation:effectLines(activation,'每释放 1 个法术，提升此效果。');
  } },
  armoredOrc: { name:'重甲兽人', race:'orc', hp:24, atk:6,
    text:effectLines(
      `激活时，使自身和相邻友方兽人 ${statGain(ARMORED_ORC_NEIGHBOR_GAIN,ARMORED_ORC_NEIGHBOR_GAIN)}。`,
      `攻击力达到 ${ARMORED_ORC_EVOLUTION_ATTACK} 时，进化为兽人骑兵。`) },
  firePot: {name:'敢死队',race:'orc',hp:5,atk:3,text:'被献祭时，获得 1 枚麦达斯炸弹标签。'},
  boneJavelin: {name:'部落猎手',race:'orc',hp:6,atk:3,text:'招募时，获得 1 枚血祭标签。'},
  tuskBrawler: {name:'铁猪',race:'orc',hp:10,atk:4,text:({sacrifices,inBattle})=>{
    const gain=ironPigGain(sacrifices);
    const activation=`献祭单位时，本单位获得 ${statGain(gain,gain)}。`;
    return inBattle?activation:effectLines(activation,'本局每发生 1 次献祭，提升此效果。');
  }},
  tauren: { name:'牛头人', race:'orc', hp:12, atk:3, text:'死亡时，召唤 1 名随机兽人。' },
  slime: { name:'史莱姆', race:[], hp:6, atk:1, text:
    `被移除时，使队伍中其他棋子 ${statGain(SLIME_REMOVAL_GAIN,SLIME_REMOVAL_GAIN)}。` },
  orcRider: { name:'兽人骑兵', race:'orc', hp:24, atk:9, text:effectLines(
    '攻击时，额外攻击 1 次。',
    `击杀时，自身永久 ${statGain(1,1)}（临时棋子仅本场）。`) },
  armoredSkeleton: { name:'重甲骷髅', race:'undead', hp:12, atk:2, text:
    `死亡时，召唤 ${ARMORED_SKELETON_SPAWNS} 名骷髅兵。` },
  bat: { name:'蝙蝠', race:[], hp:5, atk:2, text:'购买本单位时，随机获得 1 个法术。' },
  greatswordSkeleton: { name:'大剑骷髅', race:'undead', hp:8, atk:3, text:effectLines(
    `被消灭时，复制自身。复制体 ${statGain(GREATSWORD_COPY_GAIN,GREATSWORD_COPY_GAIN)}。`,
    '复制体在下次转动轮盘或开战前入队。') },
  eliteOrc: { name:'精英兽人', race:'orc', hp:16, atk:4, text:effectLines(
    '友方兽人进化时，若自身在盘上，',
    '相邻友方兽人的攻击和生命翻倍。') },
  werebear: { name:'熊人', race:'orc', hp:18, atk:3, text:
    `购买 ${WEREBEAR_PURCHASE_MAX_GRADE} 级及以下棋子时，随机获得 1 枚标签。` },
  werewolf: { name:'狼人', race:'orc', hp:8, atk:3, text:
    `招募其他兽人时，自身 ${statGain(WEREWOLF_RECRUIT_GAIN,WEREWOLF_RECRUIT_GAIN)}，获得 ${WEREWOLF_RECRUIT_GOLD} 金币。` },
  warlock: { name:'术士', race:'orc', hp:10, atk:3, text:effectLines(
    '激活时，使相邻友方按以下对应关系进化。',
    '兽人 → 邪能侍从', '重甲兽人 → 邪能守卫', '兽人骑兵 → 邪能骑士') },
  felSquire: { name:'邪能侍从', race:['orc','undead'], hp:10, atk:3, text:
    `死亡时，使队伍中其他存活单位 ${statGain(FEL_SQUIRE_GAIN,FEL_SQUIRE_GAIN)}。` },
  felGuard: { name:'邪能守卫', race:['orc','undead'], hp:24, atk:6, text:'死亡时，随机获得 1 枚标签。' },
  felKnight: { name:'邪能骑士', race:['orc','undead'], hp:24, atk:9, text:effectLines(
    '激活时，消灭相邻友方亡灵，获得其攻击和生命。',
    `回合结束时，召回本轮以此法消灭的最强 ${FEL_KNIGHT_RETURN_LIMIT} 名亡灵。`) },
  hellbat: { name:'地狱蝙蝠', race:'demon', hp:4, atk:1, text:'招募恶魔时，获得 1 张恶魔契约。' },
  hellhound: { name:'地狱犬', race:'demon', hp:8, atk:3, text:
    `激活时，若相邻有空格，获得 ${HELLHOUND_PACT_COUNT} 张恶魔契约。` },
  demonArcher: { name:'弓箭小鬼', race:'demon', hp:5, atk:2, text:
    `释放法术时，自身 +${DEMON_ARCHER_SPELL_ATTACK} 攻击。` },
  demonImp: { name:'小恶魔', race:'demon', hp:5, atk:2, text:
    `回合开始时，获得 ${DEMON_IMP_ROUND_START_GOLD} 金币。` },
  tridentGuard: { name:'持叉侍卫', race:'demon', hp:8, atk:3, text:
    `释放法术时，自身 ${statGain(TRIDENT_GUARD_SPELL_GAIN,TRIDENT_GUARD_SPELL_GAIN)}。` },
  hammerPunisher: { name:'重锤惩罚者', race:'demon', hp:9, atk:4, text:'死亡时，恶魔契约强度 +1。' },
  hellSlime: { name:'地狱史莱姆', race:'demon', hp:6, atk:2, text:effectLines(
    `被移除时，获得 ${HELL_SLIME_PACT_COUNT} 张恶魔契约。`,
    `恶魔契约强度 +${HELL_SLIME_PACT_STRENGTH}。`) },
  succubusReaper: { name:'魅魔收割者', race:'demon', hp:7, atk:3, text:
    '相邻的恶魔契约生效时，获得 1 金币。' },
  flailBearer: { name:'链枷使者', race:'demon', hp:8, atk:3, text:
    '激活时，每相邻 1 名友方恶魔，恶魔契约强度 +1。' },
  twinbladeLord: { name:'双刀领主', race:'demon', hp:10, atk:5, text:
    '本单位在队伍中时，恶魔契约强化契约旁的所有友方。' },
  bloodMouth: { name:'浮空血口', race:'demon', hp:6, atk:3, text:
    `激活时，若相邻有友方恶魔，获得 ${BLOOD_MOUTH_PACT_COUNT} 张恶魔契约。` },
  flameGolem: { name:'熔岩傀儡', race:'demon', hp:7, atk:3, text:
    `激活时，获得相邻最强友方 ${FLAME_GOLEM_STAT_PERCENT}% 的攻血。` },
  cursedSkull: { name:'诅咒头骨', race:'undead', hp:4, atk:1,
    text:'激活时，若相邻有空格，在其中招募 1 名骷髅兵。' },
  evilEye: { name:'邪眼', race:[], hp:8, atk:3, text:effectLines(
    `激活时，若相邻单位包含至少 ${EVIL_EYE_RACE_COUNT} 个不同种族，`,
    `自身 ${statGain(EVIL_EYE_GAIN,EVIL_EYE_GAIN)}，获得 ${EVIL_EYE_GOLD} 金币。`) },
  fleshImp: { name:'血肉小鬼', race:'demon', hp:5, atk:2,
    text:({fleshImpTagCopied})=>{
      const effect='每回合首次对其使用标签时，获得 1 枚相同标签。移除和点金也可触发。';
      return fleshImpTagCopied?effectLines(effect,'本回合已复制标签。'):effect;
    } },
  spellblade: { name:'魔导剑士', race:'human', hp:10, atk:4, text:({spellbladeActivations})=>{
    const gain=spellbladeGain(spellbladeActivations);
    return '激活时，使所有相邻单位获得 '+statGain(gain,gain)+'，每次激活后提升此效果。';
  } },
} as const satisfies Record<string,UnitDefinition>;
export type Kind = keyof typeof units;
const charges:Partial<Record<Kind,number>>={wizard:1,templar:TEMPLAR_CHARGE,fieldDrummer:1,plumeDuelist:2,lampKeeper:2};
export const chargeLimit=(kind:Kind)=>charges[kind]??0;
export const unitKinds=Object.keys(units) as Kind[];
export function unitRaces(kind:Kind):readonly Race[]{
  const {race}=units[kind];
  return typeof race==='string'?[race]:race;
}
export const hasRace=(kind:Kind,race:Race)=>unitRaces(kind).includes(race);
export const countHumans=(team:readonly {kind:Kind}[],exclude?:{kind:Kind})=>
  team.filter(unit=>unit!==exclude&&hasRace(unit.kind,'human')).length;
export const canEnterLamp=(kind:Kind)=>kind!=='soulWarden'&&hasRace(kind,'undead');
export const undeadKinds=unitKinds.filter(kind=>hasRace(kind,'undead'));
export const humanKinds=unitKinds.filter(kind=>hasRace(kind,'human'));
export const orcKinds=unitKinds.filter(kind=>hasRace(kind,'orc'));
export function unitEffectText(kind:Kind,context:UnitEffectContext={}){
  const {text}=units[kind];
  return typeof text==='function'?text(context):text;
}
const shopUnits:Record<Kind,{price:number;grade:1|2|3|4}>={
  guard:{price:2,grade:1},
  archer:{price:3,grade:2},
  medic:{price:3,grade:3},
  luteMinstrel:{price:4,grade:3},
  violetWitch:{price:6,grade:4},
  dirgeBanshee:{price:4,grade:3},
  starJelly:{price:3,grade:3},
  headlessKnight:{price:4,grade:3},
  soulWarden:{price:3,grade:4},
  king:{price:5,grade:3},
  page:{price:1,grade:1},
  orc:{price:3,grade:1},
  graveDigger:{price:2,grade:2},
  bone:{price:2,grade:2},
  soldier:{price:2,grade:1},
  plumeDuelist:{price:4,grade:3},
  fieldDrummer:{price:3,grade:2},
  lampKeeper:{price:4,grade:3},
  codexSister:{price:5,grade:4},
  matchlockGunner:{price:4,grade:3},
  twinKnives:{price:3,grade:2},
  swordsman:{price:3,grade:2},
  axeman:{price:3,grade:2},
  lancer:{price:3,grade:1},
  templar:{price:4,grade:4},
  woodlandArbalist:{price:3,grade:2},
  ivoryHussar:{price:5,grade:4},
  wizard:{price:3,grade:3},
  armoredOrc:{price:4,grade:2},
  firePot:{price:3,grade:2},
  boneJavelin:{price:3,grade:2},
  tuskBrawler:{price:4,grade:3},
  tauren:{price:4,grade:2},
  slime:{price:1,grade:1},
  orcRider:{price:6,grade:3},
  armoredSkeleton:{price:4,grade:2},
  bat:{price:3,grade:2},
  greatswordSkeleton:{price:4,grade:4},
  eliteOrc:{price:3,grade:4},
  werebear:{price:3,grade:3},
  werewolf:{price:4,grade:2},
  warlock:{price:3,grade:3},
  felSquire:{price:3,grade:2},
  felGuard:{price:3,grade:3},
  felKnight:{price:7,grade:4},
  hellbat:{price:2,grade:1},
  hellhound:{price:3,grade:2},
  demonArcher:{price:3,grade:2},
  demonImp:{price:2,grade:1},
  tridentGuard:{price:3,grade:2},
  hammerPunisher:{price:4,grade:2},
  hellSlime:{price:3,grade:1},
  succubusReaper:{price:4,grade:3},
  flailBearer:{price:4,grade:3},
  twinbladeLord:{price:8,grade:4},
  bloodMouth:{price:3,grade:3},
  flameGolem:{price:3,grade:4},
  cursedSkull:{price:2,grade:1},
  evilEye:{price:4,grade:3},
  fleshImp:{price:2,grade:1},
  spellblade:{price:5,grade:4},
};
export const shopKinds=Object.keys(shopUnits) as Kind[];
export function unitGrade(kind:Kind){return shopUnits[kind].grade;}
export const RECRUIT_GAIN=3;
export const SKELETON_SUMMON_COUNT=2;
export const ORC_SUMMON_MIN_GRADE=3;
const shopSpells = {
  'search': {name:'搜索', price:2, grade:3, text:'激活时，从队伍中数量最多的种族搜寻 1 名棋子。三选一，免费招募。'},
  'surge': {name:'魔力强化', price:1, grade:2, text:'使相邻友方单位永久获得 '+statGain(2,2)+'。'},
  'fireball': {name:'火球术', price:2, grade:3, text:'装填。开场消灭一个随机在场敌人，并触发其死亡效果。'},
  'recruit': {name:'召唤法阵', price:2, grade:2, text:'随机招募一名人类，永久获得 '+statGain(RECRUIT_GAIN,RECRUIT_GAIN)+'，并放入一个随机空格。'},
  'summonSkeletons': {name:'灰骨法阵', price:2, grade:1, text:'将 '+SKELETON_SUMMON_COUNT+' 名骷髅兵加入队伍。'},
  'summonOrc': {name:'兽人法阵', price:3, grade:3, text:'将 1 名 '+ORC_SUMMON_MIN_GRADE+' 级或更高的随机兽人加入队伍。'},
} as const;
export const spells = {
  ...shopSpells,
  demonPact:{name:'恶魔契约',grade:1,text:'释放时喂给一名相邻友方棋子，优先恶魔。目标永久获得强度 × '+
    DEMON_PACT_GAIN+' 攻击和强度 × '+scaledHealth(DEMON_PACT_GAIN)+' 生命。队伍中有双刀领主时，改为对所有相邻友方生效。没有相邻棋子时，保留到下次抽取。'},
} as const;
export type SpellKind = keyof typeof spells;
export type ShopSpellKind=keyof typeof shopSpells;
export const shopSpellKinds=Object.keys(shopSpells) as ShopSpellKind[];
type OfferBase = {title:string;price:number;sold:boolean};
type UnitOffer = OfferBase&{type:'unit';kinds:[Kind,...Kind[]];identity?:{personalName:string}};
export type Offer = UnitOffer
  | OfferBase&{type:'spell';spell:ShopSpellKind}
  | OfferBase&{type:'tag';tag:TagId};
export function spellOffer(spell:ShopSpellKind):Offer{
  return {type:'spell',title:spells[spell].name,price:spells[spell].price,sold:false,spell};
}
export function tagOffer(tag:TagId):Offer{
  return {type:'tag',title:magicTags[tag].name,price:magicTags[tag].price,sold:false,tag};
}
export const encounters: {name:string; camp:string; units:Kind[]; health:number; attack:number; gold:number}[] = [
  {
    name:'边境巡队',camp:'边境',health:-2,attack:-1,gold:20,
    units:['orc','orc','bone','page'],
  },
  {
    name:'灰骨哨所',camp:'哨所',health:-2,attack:-1,gold:8,
    units:['orc','orc','orc','bone','bone'],
  },
  {
    name:'裂牙先锋',camp:'裂牙',health:2,attack:0,gold:10,
    units:['orc','orc','orc','bone','bone','orcRider','armoredOrc'],
  },
  {
    name:'黑铁前线',camp:'黑铁',health:2,attack:1,gold:12,
    units:['axeman','templar','swordsman','soldier','guard','lancer','medic','archer','archer','wizard'],
  },
  {
    name:'荒原围军',camp:'荒原',health:10,attack:3,gold:14,
    units:['armoredOrc','orcRider','orcRider','orc','orc','bone','bone','bone','armoredSkeleton',
      'orc','orc','armoredOrc'],
  },
  {
    name:'铁誓军团',camp:'铁誓',health:11,attack:5,gold:16,
    units:['templar','axeman','swordsman','swordsman','soldier','guard','medic','archer','archer',
      'guard','wizard','lancer','archer','axeman','archer'],
  },
  {
    name:'暮色王庭',camp:'王庭',health:12,attack:5,gold:18,
    units:['king','king','armoredSkeleton','armoredSkeleton','orcRider','orcRider','armoredOrc','page','page',
      'orc','orc','bone','bone','bone','bone','bone','orc','orc'],
  },
  {
    name:'熔火卫队',camp:'熔火',health:15,attack:6,gold:20,
    units:['felGuard','felGuard','felKnight','felSquire','felSquire','warlock','flameGolem','flameGolem','tauren',
      'orcRider','armoredOrc','orc','orc','bone','bone','bone','felGuard','felSquire'],
  },
  {
    name:'古神禁卫',camp:'禁卫',health:18,attack:7,gold:22,
    units:['flameGolem','flameGolem','felKnight','felKnight','felGuard','felGuard','warlock','warlock','tauren',
      'templar','lancer','wizard','wizard','medic','bone','bone','archer','archer','felSquire','orcRider'],
  },
];
export const REFRESH_COST = 1;
export function unitOffer(kind:Kind):UnitOffer {
  return {type:'unit',kinds:[kind],price:shopUnits[kind].price,title:units[kind].name,sold:false};
}
