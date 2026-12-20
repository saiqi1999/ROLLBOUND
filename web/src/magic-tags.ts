import {HEALTH_MULTIPLIER,scaledHealth,statGain} from './health.ts';

export const cornerSlots:readonly number[]=[0,3,12,15];
export const tagRegions={
  center:[5,6,9,10],
} as const;

const oldCornerTags=['topLeft','topRight','bottomLeft','bottomRight'] as const;
const oldCornerTagIds:ReadonlySet<string>=new Set(oldCornerTags);

export const GROWTH_TAG_GAIN=5;
const TEAM_TAG_HEALTH_PERCENT=5;
export const TEAM_TAG_HEALTH_DIVISOR=100/TEAM_TAG_HEALTH_PERCENT;
export const MIDAS_GOLD_GAIN=5;

export const magicTags={
  remove:{name:'移除',price:2,grade:1,text:'将一个友方棋子移出队伍。'},
  corner:{name:'角落',price:2,grade:1,text:'付费转动轮盘时，若棋子位于轮盘最外侧的四个角格之一，触发技能时额外激活一次。每次转动最多额外激活一次。'},
  center:{name:'中心',price:3,grade:2,text:'转动轮盘时，优先落在中央四格。'},
  double:{name:'双重',price:5,grade:3,text:'每次普攻最多命中射程内两个不同敌人。'},
  triple:{name:'三重',price:8,grade:4,text:'每次普攻最多命中射程内三个不同敌人。'},
  clone:{name:'分身',price:7,grade:4,text:'入场时，召唤一个继承自身属性和技能的临时分身。'},
  lifesteal:{name:'吸血',price:4,grade:2,text:'攻击命中时，恢复等同于伤害的生命，包含超杀。'},
  shield:{name:'护盾',price:5,grade:3,text:'攻击命中时，获得等同于伤害的护盾，包含超杀。'},
  growth:{name:'成长',price:3,grade:2,text:'每次商店结束时，永久获得 '+statGain(GROWTH_TAG_GAIN,GROWTH_TAG_GAIN)+'。'},
  team:{name:'团队',price:5,grade:4,text:'死亡效果按自身最大生命的 '+TEAM_TAG_HEALTH_PERCENT+'% 提供增益。每 '+scaledHealth(TEAM_TAG_HEALTH_DIVISOR)+' 点最大生命使其他友方获得 +1 攻、+'+HEALTH_MULTIPLIER+' 生命，段数向下取整。商店中同盘友方永久获得，战斗中在场友方仅本场获得。'},
  poisonBurst:{name:'毒爆',price:4,grade:2,text:'每场战斗首次攻击时，自身与攻击目标同时阵亡。'},
  midas:{name:'点金',price:1,grade:3,text:'将一个友方棋子移出队伍，获得 '+MIDAS_GOLD_GAIN+' 金币。'},
  sacrifice:{name:'血祭',price:2,grade:2,text:'献祭本单位，使随机 1 名相邻兽人永久获得其全部攻击力和生命值。没有相邻兽人也会献祭。'},
  midasBomb:{name:'麦达斯炸弹',price:0,grade:4,text:'移除目标与周围八格内的全部棋子。获得等于被移除棋子等级总和的金币。'},
  mutate:{name:'异变',price:1,grade:2,text:'变为随机高 1 级的棋子，保留成长。4 级棋子变为另一种 4 级棋子。'},
  lock:{name:'锁定',price:3,grade:2,text:'预留贴标时所在的格子。抽到此棋子时，它落回该格。'},
} as const;

export type RegionTag=keyof typeof tagRegions;
export type TagId=keyof typeof magicTags;
type RemovalTag='sacrifice'|'remove'|'midas'|'midasBomb';
export type AppliedTag=Exclude<TagId,RemovalTag|'mutate'>;
export type RecordedAppliedTag=AppliedTag|(typeof oldCornerTags)[number];
export type TagInventory=Partial<Record<TagId,number>>;

export const tagIds=Object.keys(magicTags) as TagId[];
export const randomTagIds=tagIds.filter(tag=>tag!=='midasBomb');
export const isRemovalTag=(tag:TagId|undefined):tag is RemovalTag=>tag==='sacrifice'||tag==='remove'||tag==='midas'||tag==='midasBomb';
export const isRegionTag=(tag:TagId|undefined):tag is RegionTag=>tag!==undefined&&Object.hasOwn(tagRegions,tag);
export const teamTagGain=(health:number)=>Math.floor(health/TEAM_TAG_HEALTH_DIVISOR);

export function normalizeTag(tag:unknown):TagId|undefined{
  if(typeof tag!=='string')return;
  if(oldCornerTagIds.has(tag))return 'corner';
  if(Object.hasOwn(magicTags,tag))return tag as TagId;
}

export function normalizeAppliedTag(tag:unknown):AppliedTag|undefined{
  const active=normalizeTag(tag);
  return isRemovalTag(active)||active==='mutate'?undefined:active;
}

export function tagCount(inventory:TagInventory,tag?:TagId){
  return tag?inventory[tag]??0:Object.values(inventory).reduce((total,count)=>total+count,0);
}

export function addTag(inventory:TagInventory,tag:TagId){
  inventory[tag]=tagCount(inventory,tag)+1;
}
