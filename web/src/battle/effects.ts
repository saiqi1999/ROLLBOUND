import type {StoredSoul} from '../shop/model.ts';
import {applyAura,auraGain,knightGain} from '../summons.ts';
import {BONE_ATTACK_GAIN,hasRace,type Kind} from '../data.ts';
import {activateDeathEffects,drawUndead,digGold,undeadDeathListeners} from '../death-effects.ts';
import {allocateUnitName,unitNames} from '../unit-names.ts';
import {capStat,formatStat,MAX_STAT,statGain} from '../health.ts';
import {magicTags,randomTagIds} from '../magic-tags.ts';
import {deployUnit,interruptActor} from './combat.ts';
import type {Battle,RecordMoment,Unit} from './model.ts';
import {pick} from './random.ts';
import {currentAttack,deployed,grantBattleStats,grantPermanentStats,makeUnit,maxHealth,unscaledMaxHealth} from './unit-state.ts';

const label=(unit:Unit)=>(unit.side?'敌方':'我方')+unitNames(unit).label+(unit.cloneOf?'（分身）':'');

function applyDamage(target:Unit,damage:number){
  const rawDamage=Math.max(0,damage);
  const shieldLost=Math.min(target.shield,rawDamage);
  const healthLost=Math.min(target.hp,rawDamage-shieldLost);
  target.shield-=shieldLost;
  target.hp-=healthLost;
  return {rawDamage,shieldLost,healthLost,lethal:target.hp<=0};
}

export function empowerSummon(battle:Battle,unit:Unit,auraRecorded=false){
  const side=unit.side;
  const active=battle.units.filter(other=>other.side===side&&deployed(other));
  const bonus=knightGain(unit,active);
  if(bonus)grantBattleStats(unit,bonus,bonus);
  if(auraRecorded)return;
  const gain=auraGain(unit,active);
  const total=battle.undeadAura[side]=capStat(battle.undeadAura[side]+gain);
  if(gain){
    for(const ally of battle.units)if(ally.side===side)applyAura(ally,total);
  }else applyAura(unit,total);
}

export function createEffects(battle:Battle,record:RecordMoment){
  function buff(
    phase:'阵亡'|'攻击',source:Unit,targets:Unit[],description:string,value:string,action?:'empower',
  ){
    if(!targets.length)return;
    const ids=targets.map(unit=>unit.id);
    record(phase,label(source)+description,[...new Set([source.id,...ids])],{
      source:source.id,action,value,valueTargets:ids,
    });
  }

  function spawnSummonedUnits(source:Unit,kind:Kind,quantity:number,soul?:StoredSoul){
    const summoned:Unit[]=[];
    const occupied=new Set(battle.units.filter(unit=>unit.side===source.side).map(unit=>unit.personalName??''));
    for(let count=0;count<quantity;count++){
      const id=source.side+'-'+battle.units.length+'-temporary';
      const unit=makeUnit(id,kind,source.side,soul?.gainedAttack,soul?.gainedHealth,source.healthScale);
      if(soul){
        unit.shield=capStat(soul.startingArmor);
        unit.tag=soul.tag;
        unit.necromancerSacrifices=soul.necromancerSacrifices;
      }
      unit.temporary=true;
      unit.personalName=soul?.personalName??allocateUnitName(id,kind,occupied);
      occupied.add(unit.personalName);
      battle.units.push(unit);
      deployUnit(battle,unit);
      empowerSummon(battle,unit);
      summoned.push(unit);
    }
    record('召唤',label(source)+'召唤 '+summoned.map(unit=>unitNames(unit).label).join('、')+'。',summoned.map(unit=>unit.id),{source:source.id});
    enterCombat(summoned);
  }

  function enterCombat(arrivals:Unit[]):void{
    for(const unit of arrivals){
      if(unit.kind!=='headlessKnight')continue;
      for(const kind of drawUndead(battle.runtime.effectRandom,battle.stage))spawnSummonedUnits(unit,kind,1);
    }
  }

  function resolveDeaths(...fallen:Unit[]){
    // Remove every casualty of the same hit before applying any death effects.
    for(const unit of fallen){
      unit.field=false;
      interruptActor(battle,unit);
      if(!unit.temporary)battle.recruitedDeaths[unit.side]++;
      record('阵亡',label(unit)+'阵亡。',[unit.id],{action:'death'});
    }
    for(const unit of fallen)triggerDeathEffects(unit);
  }

  function triggerDeathEffects(unit:Unit){
    const summons:{kind:Kind;count:number}[]=[];
    activateDeathEffects(unit,unscaledMaxHealth(unit),battle.runtime.effectRandom,battle.stage,{
      growAllies(amount,scope){
        const allies=battle.units.filter(other=>
          other.side===unit.side&&(scope==='roster'?other.hp>0:deployed(other)));
        for(const ally of allies)grantBattleStats(ally,amount,amount);
        const gain=statGain(amount,amount,unit.healthScale??1);
        const description=scope==='roster'?'使存活友方':'的团队标签使其他在场友方';
        buff('阵亡',unit,allies,description+'本场 '+gain+'。',gain,'empower');
      },
      summon(kind,count){
        summons.push({kind,count});
      },
      rewardTag(){
        if(unit.side!==0)return;
        const tag=pick(randomTagIds,battle.runtime.effectRandom);
        (battle.tagRewards??=[]).push(tag);
        record('阵亡',label(unit)+'使你获得'+magicTags[tag].name+'标签。',[unit.id],{source:unit.id});
      },
      strengthenPacts(amount){
        if(unit.side!==0)return;
        battle.pactStrengthReward=(battle.pactStrengthReward??0)+amount;
        record('阵亡',label(unit)+'使恶魔契约强度 +'+formatStat(amount)+'，战后结算。',[unit.id],{source:unit.id});
      },
    });
    if(hasRace(unit.kind,'undead')){
      const listeners=undeadDeathListeners(battle.units.filter(other=>other.side===unit.side&&deployed(other)));
      const archers=listeners.filter(other=>other.kind==='bone');
      if(unit.side===0){
        const winners=listeners.filter(other=>other.kind==='graveDigger'&&digGold(battle.runtime.effectRandom));
        if(winners.length){
          battle.graveGold=(battle.graveGold??0)+winners.length;
          buff('阵亡',unit,winners,'使掘墓骷髅获得 '+winners.length+' 金币，战后结算。','+1 金');
        }
      }
      for(const archer of archers)grantBattleStats(archer,BONE_ATTACK_GAIN,0);
      buff('阵亡',unit,archers,'使在场友方骷髅弓箭手各自获得 +'+BONE_ATTACK_GAIN+' 攻击。','+'+BONE_ATTACK_GAIN+' 攻','empower');
    }
    if(unit.kind==='soulWarden'){
      for(const soul of unit.lamp??[])spawnSummonedUnits(unit,soul.kind,1,soul);
    }
    for(const {kind,count} of summons)spawnSummonedUnits(unit,kind,count);
  }

  function fireball(source:string){
    const targets=battle.units.filter(unit=>unit.side===1&&deployed(unit));
    if(!targets.length){
      record('法术','火球术 · 战场上没有可选的敌人。',[],{spell:'fireball',source});
      return;
    }
    const target=pick(targets,battle.runtime.effectRandom);
    const {hp:healthLost,shield:shieldLost}=target;
    target.hp=0;
    target.shield=0;
    record('法术','火球术 · 消灭'+label(target)+'。',[target.id],{
      spell:'fireball',source,target:target.id,value:'消灭',healthLost,shieldLost,
    });
    resolveDeaths(target);
  }

  function attack(unit:Unit,targets:Unit[],followUp?:true){
    const attackId=unit.id+':'+battle.runtime.tick+(followUp?':follow-up':'');
    if(unit.kind==='medic'&&targets.some(deployed)){
      const amount=Math.ceil(currentAttack(unit)/10);
      const healed:Unit[]=[];
      for(const ally of battle.units){
        if(ally.side!==unit.side||!deployed(ally)||ally.hp>=maxHealth(ally))continue;
        ally.hp=Math.min(maxHealth(ally),ally.hp+amount);
        healed.push(ally);
      }
      if(healed.length)record('攻击',label(unit)+'为 '+healed.length+' 名友方各恢复至多 '+formatStat(amount)+' 点生命。',
        healed.map(ally=>ally.id),{source:unit.id,value:'治疗',valueTargets:healed.map(ally=>ally.id)});
    }
    if(unit.tag==='poisonBurst'){
      const target=targets.find(deployed);
      if(!target)return;
      const {hp:healthLost,shield:shieldLost}=target;
      unit.hp=target.hp=0;
      unit.shield=target.shield=0;
      record('攻击','毒爆 · '+label(unit)+'与'+label(target)+'同时阵亡。',[unit.id,target.id],{
        action:'attack',source:unit.id,target:target.id,attackId,healthLost,shieldLost,
      });
      resolveDeaths(unit,target);
      return;
    }

    const damage=currentAttack(unit);
    for(const target of targets){
      if(!deployed(target))continue;
      const {rawDamage,shieldLost,healthLost,lethal}=applyDamage(target,damage);
      const shieldGain=unit.tag==='shield'?Math.min(MAX_STAT-unit.shield,rawDamage):0;
      const healing=unit.tag==='lifesteal'?Math.min(rawDamage,maxHealth(unit)-unit.hp):0;
      unit.shield+=shieldGain;
      unit.hp+=healing;
      let text=label(unit)+(followUp?'连击':'攻击')+label(target)+'，造成 '+formatStat(rawDamage)+' 点伤害';
      if(healthLost!==rawDamage)text+='，扣甲 '+formatStat(shieldLost)+'、扣血 '+formatStat(healthLost);
      if(healing)text+='，吸血 +'+formatStat(healing);
      if(shieldGain)text+='，护盾 +'+formatStat(shieldGain);
      record('攻击',text+'。',[unit.id,target.id],{
        action:'attack',source:unit.id,target:target.id,attackId,damage:rawDamage,shieldLost,healthLost,shieldGain,healing,followUp,
      });
      if(!lethal)continue;
      resolveDeaths(target);
      if(unit.kind==='orcRider'){
        if(unit.temporary)grantBattleStats(unit,1,1);
        else grantPermanentStats(unit,1,1);
        const gain=statGain(1,1,unit.healthScale??1);
        buff('攻击',unit,[unit],'击杀敌人，'+(unit.temporary?'本场':'永久')+' '+gain+'。',gain,'empower');
      }
    }
  }

  return {attack,fireball,enterCombat};
}
