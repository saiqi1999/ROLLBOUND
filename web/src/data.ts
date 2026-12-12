import {magicTags,type TagId} from './magic-tags.ts';
import {HEALTH_MULTIPLIER,scaledHealth,statGain} from './health.ts';

export const races = {human:'人类', orc:'兽人', undead:'亡灵', monster:'怪物', demon:'恶魔'} as const;
type Race = keyof typeof races;
type UnitEffectContext = {spellCasts?:number};
type UnitDefinition = {
  name:string;race:Race|readonly Race[];hp:number;atk:number;text:string|((context:UnitEffectContext)=>string);
};

export const TEMPLAR_DEATH_GAIN=8;
export const SWORDSMAN_HUMANS=10;
export const ORC_ROUND_END_GAIN=2;
export const ORC_EVOLUTION_ATTACK=7;
export const ARMORED_ORC_NEIGHBOR_GAIN=3;
export const ARMORED_ORC_EVOLUTION_ATTACK=20;
export const ARMORED_SKELETON_SPAWNS=3;
export const SLIME_REMOVAL_GAIN=2;
export const NECROMANCER_GAIN=3;
export const NECROMANCER_GOLD=2;
export const BONE_ATTACK_GAIN=4;
export const FEL_SQUIRE_GAIN=3;
export const FEL_KNIGHT_RETURN_LIMIT=3;
export const GREATSWORD_COPY_GAIN=8;
export const WEREWOLF_RECRUIT_GAIN=2;
export const WEREWOLF_RECRUIT_GOLD=1;
export const WEREBEAR_PURCHASE_MAX_GRADE=2;
export const FLAME_GOLEM_STAT_PERCENT=50;
export const DEMON_PACT_INITIAL_STRENGTH=1;
export const DEMON_PACT_GAIN=2;
export const DEMON_ARCHER_SPELL_ATTACK=2;
export const TRIDENT_GUARD_SPELL_GAIN=2;
export const HELL_SLIME_PACT_COUNT=3;
export const HELL_SLIME_PACT_STRENGTH=2;
export const HELLHOUND_PACT_COUNT=2;
export const BLOOD_MOUTH_PACT_COUNT=2;
export const DEMON_IMP_ROUND_END_GOLD=2;
export const wizardEntryGain=(spellCasts=0)=>1+spellCasts;
const activation=(effect:string,trigger?:string)=>'【激活'+(trigger?'·'+trigger:'')+'】'+effect;

export const units = {
  guard: { name:'木盾卫士', race:'human', hp:12, atk:2, text:'【购买本单位时】将一个自身的复制加入队伍。' },
  archer: { name:'弓箭手', race:'human', hp:7, atk:3, text:activation('自身永久获得等于相邻友方人类数量的攻击力。') },
  medic: { name:'牧师', race:'human', hp:8, atk:1, text:activation('触发相邻友方棋子的商店死亡效果。') },
  king: { name:'亡灵法师', race:'undead', hp:12, atk:3, text:activation('额外招募 2 名骷髅兵。','招募时')+' '+
    activation('消灭相邻友方亡灵（亡灵法师除外）并触发其死亡效果。每消灭 1 名，自身永久获得 '+statGain(NECROMANCER_GAIN,NECROMANCER_GAIN)+'，并获得 '+NECROMANCER_GOLD+' 金币。') },
  page: { name:'骷髅兵', race:'undead', hp:3, atk:1, text:'' },
  orc: { name:'兽人', race:'orc', hp:10, atk:3, text:
    activation('自身永久获得 '+statGain(ORC_ROUND_END_GAIN,ORC_ROUND_END_GAIN)+'。','回合结束时')+
    ' 攻击力达到 '+ORC_EVOLUTION_ATTACK+' 时，永久进化为重甲兽人。' },
  bone: { name:'骷髅弓箭手', race:'undead', hp:7, atk:2, text:
    activation('若自身在盘上，永久获得 +'+BONE_ATTACK_GAIN+' 攻击。','友方亡灵被消灭时')+
    ' 【友方亡灵阵亡时】若自身在场，本场获得 +'+BONE_ATTACK_GAIN+' 攻击。' },
  soldier: { name:'士兵', race:'human', hp:6, atk:2, text:activation('使同盘其他友方人类永久获得 +'+scaledHealth(1)+' 生命。') },
  swordsman: { name:'剑士', race:'human', hp:6, atk:2, text:
    activation('盘面至少有 '+SWORDSMAN_HUMANS+' 名人类（含自身）时，获得 1 金币。') },
  axeman: { name:'重甲斧', race:'human', hp:10, atk:2, text:'【购买人类棋子时】获得 1 张魔力强化。' },
  lancer: { name:'长枪兵', race:'human', hp:6, atk:2, text:activation('与空格相邻时，自身永久获得 '+statGain(2,1)+'。') },
  templar: { name:'圣殿骑士', race:'human', hp:9, atk:2, text:
    activation('使同盘其他友方人类永久获得 '+statGain(TEMPLAR_DEATH_GAIN,TEMPLAR_DEATH_GAIN)+'。','死亡效果')+
    ' 【阵亡时】使其他在场友方人类本场获得 '+statGain(TEMPLAR_DEATH_GAIN,TEMPLAR_DEATH_GAIN)+'。' },
  wizard: { name:'法师', race:'human', hp:7, atk:2, text:({spellCasts})=>{
    const gain=wizardEntryGain(spellCasts);
    return activation('使相邻友方棋子永久获得 '+statGain(gain,gain)+'。每施放 1 个法术，强化此效果。同一摇盘可连锁激活多次。');
  } },
  armoredOrc: { name:'重甲兽人', race:'orc', hp:24, atk:6,
    text:activation('使相邻友方兽人与本单位永久获得 '+statGain(ARMORED_ORC_NEIGHBOR_GAIN,ARMORED_ORC_NEIGHBOR_GAIN)+'。')+
    ' 攻击力达到 '+ARMORED_ORC_EVOLUTION_ATTACK+' 时，永久进化为兽人骑兵。' },
  tauren: { name:'牛头人', race:'orc', hp:12, atk:3, text:
    activation('招募 1 名随机兽人，有空格时上盘。','死亡效果')+' 【阵亡时】召唤 1 名随机临时兽人。' },
  slime: { name:'史莱姆', race:'monster', hp:6, atk:1, text:
    activation('使队伍中其他友方棋子永久获得 '+statGain(SLIME_REMOVAL_GAIN,SLIME_REMOVAL_GAIN)+'。','被移除时') },
  orcRider: { name:'兽人骑兵', race:'orc', hp:24, atk:9, text:'【攻击时】额外攻击 1 次。 【击杀时】永久获得 '+statGain(1,1)+'（临时棋子仅本场）。' },
  armoredSkeleton: { name:'重甲骷髅', race:'undead', hp:12, atk:2, text:
    activation('招募 '+ARMORED_SKELETON_SPAWNS+' 名骷髅兵，有空格时上盘。','死亡效果')+
    ' 【阵亡时】召唤 '+ARMORED_SKELETON_SPAWNS+' 名临时骷髅兵。' },
  bat: { name:'蝙蝠', race:'monster', hp:5, atk:2, text:activation('随机获得 1 个法术。','招募时') },
  greatswordSkeleton: { name:'大剑骷髅', race:'undead', hp:8, atk:3, text:
    activation('复制自身。复制体永久获得 '+statGain(GREATSWORD_COPY_GAIN,GREATSWORD_COPY_GAIN)+'，在下次摇盘或开战前入队。','被消灭时') },
  eliteOrc: { name:'精英兽人', race:'orc', hp:16, atk:4, text:
    activation('使本单位相邻的所有友方兽人攻击和生命永久翻倍。','友方兽人进化时') },
  werebear: { name:'熊人', race:'orc', hp:18, atk:3, text:
    activation('随机获得 1 枚免费标签。','从商店购买 '+WEREBEAR_PURCHASE_MAX_GRADE+' 级及以下棋子时') },
  werewolf: { name:'狼人', race:'orc', hp:8, atk:3, text:
    activation('自身永久获得 '+statGain(WEREWOLF_RECRUIT_GAIN,WEREWOLF_RECRUIT_GAIN)+'，并获得 '+WEREWOLF_RECRUIT_GOLD+' 金币。','招募其他兽人时') },
  warlock: { name:'术士', race:'orc', hp:10, atk:3, text:
    activation('使相邻的兽人、重甲兽人和兽人骑兵分别永久进化为邪能侍从、邪能守卫和邪能骑士。') },
  felSquire: { name:'邪能侍从', race:['orc','undead'], hp:10, atk:3, text:
    activation('使队伍中其他友方棋子永久获得 '+statGain(FEL_SQUIRE_GAIN,FEL_SQUIRE_GAIN)+'。','死亡效果')+
    ' 【阵亡时】使所有存活友方棋子（含候补）本场获得 '+statGain(FEL_SQUIRE_GAIN,FEL_SQUIRE_GAIN)+'。' },
  felGuard: { name:'邪能守卫', race:['orc','undead'], hp:24, atk:6, text:activation('随机获得 1 枚标签。','死亡效果')+
    ' 【阵亡时】随机获得 1 枚标签，战后入库。' },
  felKnight: { name:'邪能骑士', race:['orc','undead'], hp:24, atk:9, text:
    activation('消灭相邻友方亡灵并触发其死亡效果。自身永久获得它们在激活时的攻击和生命。回合结束时，从本回合被邪能骑士消灭的棋子中，按生命从高到低复制最多 '+FEL_KNIGHT_RETURN_LIMIT+' 名加入战队。') },
  hellbat: { name:'地狱蝙蝠', race:'demon', hp:4, atk:1, text:
    activation('获得 1 张恶魔契约。','招募恶魔时') },
  hellhound: { name:'地狱犬', race:'demon', hp:8, atk:3, text:
    activation('相邻有空格时，获得 '+HELLHOUND_PACT_COUNT+' 张恶魔契约。') },
  demonArcher: { name:'弓箭小鬼', race:'demon', hp:5, atk:2, text:
    activation('自身永久获得 +'+DEMON_ARCHER_SPELL_ATTACK+' 攻击。','释放法术时') },
  demonImp: { name:'小恶魔', race:'demon', hp:5, atk:2, text:
    activation('获得 '+DEMON_IMP_ROUND_END_GOLD+' 金币。','回合结束时') },
  tridentGuard: { name:'持叉侍卫', race:'demon', hp:8, atk:3, text:
    activation('自身永久获得 '+statGain(TRIDENT_GUARD_SPELL_GAIN,TRIDENT_GUARD_SPELL_GAIN)+'。','释放法术时') },
  hammerPunisher: { name:'重锤惩罚者', race:'demon', hp:9, atk:4, text:
    activation('恶魔契约强度永久 +1。','死亡效果')+' 【阵亡时】恶魔契约强度永久 +1，战后结算。' },
  hellSlime: { name:'地狱史莱姆', race:'demon', hp:6, atk:2, text:
    activation('获得 '+HELL_SLIME_PACT_COUNT+' 张恶魔契约，契约强度永久 +'+HELL_SLIME_PACT_STRENGTH+'。','被移除时') },
  succubusReaper: { name:'魅魔收割者', race:'demon', hp:7, atk:3, text:
    activation('获得 1 金币。','相邻的恶魔契约触发时') },
  flailBearer: { name:'链枷使者', race:'demon', hp:8, atk:3, text:
    activation('每有一名相邻的其他友方恶魔，恶魔契约强度永久 +1。') },
  twinbladeLord: { name:'双刀领主', race:'demon', hp:10, atk:5, text:
    '【在队伍中】你的恶魔契约会对相邻所有友方棋子生效。' },
  bloodMouth: { name:'浮空血口', race:'demon', hp:6, atk:3, text:
    activation('与其他友方恶魔相邻时，获得 '+BLOOD_MOUTH_PACT_COUNT+' 张恶魔契约。') },
  flameGolem: { name:'熔岩傀儡', race:'demon', hp:7, atk:3, text:
    activation('从相邻友方中选出攻击×'+HEALTH_MULTIPLIER+'与生命之和最高的棋子（熔岩傀儡除外）。自身永久获得其 '+FLAME_GOLEM_STAT_PERCENT+'% 的攻击和生命，攻击向上取整，生命向上取整到 '+HEALTH_MULTIPLIER+' 的倍数。每摇最多一次。') },
} as const satisfies Record<string,UnitDefinition>;
export type Kind = keyof typeof units;
export const unitKinds=Object.keys(units) as Kind[];
export function unitRaces(kind:Kind):readonly Race[]{
  const {race}=units[kind];
  return typeof race==='string'?[race]:race;
}
export const hasRace=(kind:Kind,race:Race)=>unitRaces(kind).includes(race);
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
  king:{price:5,grade:3},
  page:{price:1,grade:1},
  orc:{price:3,grade:1},
  bone:{price:2,grade:2},
  soldier:{price:2,grade:1},
  swordsman:{price:3,grade:2},
  axeman:{price:3,grade:2},
  lancer:{price:3,grade:1},
  templar:{price:4,grade:4},
  wizard:{price:3,grade:3},
  armoredOrc:{price:4,grade:2},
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
};
export const shopKinds=Object.keys(shopUnits) as Kind[];
export function unitGrade(kind:Kind){return shopUnits[kind].grade;}
export const RECRUIT_GAIN=3;
export const SKELETON_SUMMON_COUNT=2;
export const ORC_SUMMON_MIN_GRADE=3;
const shopSpells = {
  'surge': {name:'魔力强化', price:3, grade:2, text:'使相邻友方单位永久获得 '+statGain(2,2)+'。'},
  'fireball': {name:'火球术', price:4, grade:2, text:'装填。开场消灭一个随机在场敌人，并触发其死亡效果。'},
  'recruit': {name:'召唤法阵', price:2, grade:2, text:'随机招募一名人类，永久获得 '+statGain(RECRUIT_GAIN,RECRUIT_GAIN)+'，并放入一个随机空格。'},
  'summonSkeletons': {name:'灰骨法阵', price:2, grade:1, text:'将 '+SKELETON_SUMMON_COUNT+' 名骷髅兵加入队伍。'},
  'summonOrc': {name:'兽人法阵', price:5, grade:3, text:'将 1 名 '+ORC_SUMMON_MIN_GRADE+' 级或更高的随机兽人加入队伍。'},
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
type UnitOffer = OfferBase&{type:'unit';kinds:[Kind,...Kind[]]};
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
  const kinds:[Kind,...Kind[]]=[kind];
  if(kind==='king')kinds.push('page','page');
  return {type:'unit',kinds,price:shopUnits[kind].price,title:units[kind].name,sold:false};
}
