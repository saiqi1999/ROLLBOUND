// A greedy shop player. Scores are action priorities, not changes to prices or combat stats.
// It sees the current shelf, roster, wheel, progress and the next enemy preview only.
import {hasRace,races,shopKinds,unitGrade,unitOffer,unitRaces,units} from '../src/data.ts';
import {expeditionProgress,EXPEDITION_TROPHIES} from '../src/expedition.ts';
import {FIELD_LIMIT} from '../src/battle/model.ts';
import {isRemovalTag} from '../src/magic-tags.ts';
import {unitStats} from '../src/shop/model.ts';
import {buy,chooseSearch,canSpin,canRefreshShop,resolveSpin,refreshShop,spinCost,toggleShopFreeze,frozenShopSlots} from '../src/shop/rules.ts';
import {applyMagicTag,buyAndApplyMagicTag} from '../src/shop/tags.ts';
import {neighborSlots,shopReservations} from '../src/shop/wheel.ts';

const priorities={
  human:{woodlandArbalist:92,ivoryHussar:138,plumeDuelist:114,fieldDrummer:92,lampKeeper:110,codexSister:140,matchlockGunner:108,twinKnives:83,
  luteMinstrel:83,guard:92,soldier:74,lancer:86,archer:84,swordsman:84,axeman:104,wizard:129,templar:101,medic:64},
  orc:{orc:83,armoredOrc:103,orcRider:48,werewolf:117,werebear:83,tauren:56,eliteOrc:150,warlock:42,
    felSquire:79,felGuard:51,felKnight:30},
  undead:{graveDigger:85,soulWarden:95,starJelly:100,dirgeBanshee:115,page:63,bone:83,armoredSkeleton:86,greatswordSkeleton:119,king:145,felSquire:105,felGuard:91,felKnight:103},
  demon:{violetWitch:115,demonImp:113,hellbat:98,hellhound:97,demonArcher:63,tridentGuard:110,hellSlime:43,
    hammerPunisher:45,succubusReaper:83,flailBearer:128,twinbladeLord:146,flameGolem:100,bloodMouth:112},
  neutral:{starJelly:100,slime:80,bat:98},
};
export const factions=Object.keys(races);
export function priorityGroups(kind){
  const groups=unitRaces(kind);
  return groups.length?groups:['neutral'];
}
export const needsPriority=kind=>priorityGroups(kind).some(group=>priorities[group]?.[kind]===undefined);
export const unscored=shopKinds.filter(needsPriority);

// Unknown units participate from day one. The generic score prices the body; it cannot
// infer an ability from localized text. Explicit weights can replace this in a trial.
export function estimatePriority({atk,hp},price,grade){
  return Math.min(118,Math.round(63+5*grade+7*Math.sqrt(atk*hp)/Math.max(1,price)));
}
export const basePriority=(kind,race)=>priorities[race]?.[kind]??
  estimatePriority(units[kind],unitOffer(kind).price,unitGrade(kind));
const preferred=[5,6,9,10,1,2,4,7,8,11,13,14,0,3,12,15];
const centers=new Set(['king','felKnight','wizard','spellblade','templar','starJelly','eliteOrc','warlock','flailBearer','succubusReaper','flameGolem','evilEye']);
const death=new Set(['soulWarden','tauren','armoredSkeleton','felSquire','felGuard','hammerPunisher']);
const power=({attack,health})=>Math.sqrt(attack*health);

function inspect(run,enemy,race){
  const n=run.roster.length,stage=run.stage;
  const count=Object.create(null),stats=new Map();
  let affinity=0,total=0,top=0;
  for(const u of run.roster){
    count[u.kind]=(count[u.kind]??0)+1;
    affinity+=Number(hasRace(u.kind,race));
    const value=power(unitStats(u));
    stats.set(u.id,value);
    total+=value;
    top=Math.max(top,value);
  }
  const boardIds=new Set(run.shop.board.filter(s=>s?.type==='unit').map(s=>s.id));
  const visible=run.roster.filter(u=>boardIds.has(u.id));
  const {trophies,hearts}=expeditionProgress(run.results);
  const danger=hearts===1||total<enemy*1.15;
  const last=trophies===EXPEDITION_TROPHIES-1&&hearts===1;
  const removal=run.tagInventory.remove||run.tagInventory.midas||
    run.shop.offers.some(o=>!o.sold&&o.type==='tag'&&isRemovalTag(o.tag));
  const positions=new Map(run.shop.board.flatMap((slot,index)=>slot?.type==='unit'?[[slot.id,index]]:[]));
  return {count,stats,affinity,top,visible,n,stage,danger,last,removal,positions};
}

function unitValue(kind,c,{race,style,neutrals,probe,priority}){
  const {count:k,stage,n,removal,affinity,danger}=c;
  const copies=k[kind]??0;
  const target=hasRace(kind,race);
  if(kind===probe&&priority!==undefined)return priority-10*copies-12*Math.max(0,n-FIELD_LIMIT);
  const early=stage<2;
  if(!target){
    if(style==='focus')return 0;
    if(!unitRaces(kind).length){
      if(!neutrals)return 0;
      if(kind==='slime')return removal&&n>=3?99:0;
      if(kind==='bat')return !copies&&(early&&n<7||n<14&&k.wizard)?78:0;
      return !copies&&n<12?basePriority(kind,'neutral')-12:0;
    }
    // Limited splash cards for the open strategy. Do not pivot out of the assigned race.
    if(kind==='demonImp'&&stage<=2&&copies<2)return 94;
    if(kind==='starJelly'&&race==='undead'&&copies<2)return 124;
    if(kind==='starJelly'&&(k.felSquire||k.felGuard||k.hammerPunisher)&&!copies)return 89;
    if(kind==='wizard'&&race==='demon'&&!copies)return 114;
    if(kind==='flameGolem'&&n<16&&copies<2)return 101;
    if(kind==='hellhound'&&race==='human'&&n<11&&k.wizard&&!copies)return 107;
    if(kind==='bloodMouth'&&race==='human'&&k.wizard&&k.hellhound&&!copies)return 99;
    if(n>=8||stage>1||n-affinity>=4)return 0;
    return ({guard:81,armoredOrc:99,felSquire:90,orc:73,lancer:69,tridentGuard:54})[kind]??0;
  }
  let v=basePriority(kind,race);
  if(kind==='hellSlime'&&removal)return 107;
  if(kind==='wizard'&&copies<3)v=145;
  if(kind==='guard'&&affinity>=9)v=47;
  if(kind==='axeman'&&stage>=2&&copies<2)v=116;
  if(kind==='felSquire'&&race==='undead')v=126;
  if(kind==='page'&&!k.king&&n>=3)v=45;
  if(kind==='armoredSkeleton'&&k.starJelly&&!k.king&&n>=9)v=35;
  if(kind==='swordsman'&&affinity>=5)v=affinity>=8?135:103;
  if(kind==='orc'&&stage>=3)v=102;
  if(kind==='armoredOrc'&&stage>=4&&!k.eliteOrc)v=55;
  if(kind==='tridentGuard'&&copies>=2)v=42;
  if(kind==='succubusReaper'&&copies>=2)v=45;
  if(kind==='armoredSkeleton'&&k.king)v=126;
  if(kind==='bone'&&copies>=2)v=49;
  if(kind==='felKnight'&&copies)v=32;
  if(kind==='axeman'&&copies&&stage<2)v=68;
  if(kind==='king'&&k.felKnight)return 0;
  if(kind==='soldier'&&affinity>=5&&!copies)v=75;
  if(kind==='warlock'&&k.eliteOrc&&k.orcRider)v=106;
  if(kind==='orc'&&k.eliteOrc)v=120;
  if(kind==='felKnight'&&k.king)v=42;
  if(kind==='page'&&k.king)v=96;
  if(kind==='bone'&&k.king)v=48;
  if(kind==='hellhound'&&n>=12)v=26;
  if(kind==='demonImp'&&stage>=5)v=50;
  if(kind==='twinbladeLord'&&copies)return 0;
  if(kind==='axeman'&&copies>=2)v=44;
  if(kind==='hellbat'&&copies>=2)v=36;
  if(kind==='king'&&copies)v=44;
  if(kind==='werebear'&&copies>=2)v=48;
  if(kind==='eliteOrc'&&copies>=3)v=44;
  if(kind==='wizard'&&copies>=4)v=46;
  if(kind==='flailBearer'&&copies>=2)v=43;
  if(kind==='bloodMouth'&&copies>=2)v=43;
  if(kind==='starJelly'&&!k.armoredSkeleton&&!k.felSquire&&!k.hammerPunisher)v=copies?48:74;
  if(kind==='lancer'&&n>=11)v=32;
  if(k.werebear&&unitGrade(kind)<=2)v+=7;
  if(early&&danger&&n<6)v+=9;
  if(!['orc','armoredOrc','page','slime','felSquire'].includes(kind))v-=copies*6;
  // Keep space for the engine. Units being consumed need much less long-term space.
  const food=k.king&&hasRace(kind,'undead')&&kind!=='king';
  if(n>=12&&!food&&v<92)v-=30;
  if(n>=FIELD_LIMIT&&!food)v-=(v>=100?10:25)+Math.max(0,n-FIELD_LIMIT)*6;
  return v;
}

function spellValue(kind,{race,style},c){
  const {count:k,n,stage,danger}=c;
  switch(kind){
    case 'search':return n<14?99:0;
    case 'recruit':return race==='human'&&n<15?102:style==='open'&&n<6?78:0;
    case 'summonSkeletons':return k.king&&n<13?94:race==='undead'&&n<6&&k.bone?73:0;
    case 'summonOrc':return race==='orc'&&n<14?85:0;
    case 'fireball':return danger&&stage>=3?83:0;
    case 'surge':return stage<3&&n>=3||k.wizard||k.tridentGuard?71:0;
    default:throw Error('Unknown spell '+kind);
  }
}

function tagValue(tag,u,c,plan,free){
  const {count:k,n,stats,top,stage,danger}=c;
  const kind=u.kind,p=stats.get(u.id),relative=p/top;
  if(tag===u.tag)return 0;
  const disposable=!hasRace(kind,plan.race)||['page','guard','slime','bat','hellSlime'].includes(kind);
  if(tag==='mutate')return unitGrade(kind)<4&&disposable&&relative<.55&&!u.tag?79:0;
  if(tag==='midasBomb'){
    const index=c.positions.get(u.id);
    const group=c.visible.filter(other=>neighborSlots(index).includes(c.positions.get(other.id))||other===u);
    return group.length<n&&group.every(other=>stats.get(other.id)<top*.22&&!other.tag)?95:0;
  }
  if(isRemovalTag(tag)){
    if(n<=1)return 0;
    if(kind==='slime'||kind==='hellSlime')return (tag==='midas'?165:135)+n;
    if(u.tag||centers.has(kind)||kind==='demonImp'&&stage<=4)return 0;
    if(tag==='midas'&&disposable&&n>=4)return 119-relative*30;
    if(kind==='page'&&k.king)return 0;
    if(n>=14&&relative<.3&&(free||n>FIELD_LIMIT))return 98-relative*25+(disposable?8:0);
    return 0;
  }
  if(u.tag&&!(stage>=4&&u.tag==='growth'&&relative>.8))return 0;
  const add=free?45:0;
  switch(tag){
    case 'growth':return stage<=3?98+12*relative+(disposable?0:9):add;
    case 'corner':return centers.has(kind)||['armoredOrc','bloodMouth','hellhound','swordsman'].includes(kind)?76+add:0;
    case 'center':return centers.has(kind)?103+add:0;
    case 'lock':return centers.has(kind)&&preferred.slice(0,4).includes(c.positions.get(u.id))?69+add:0;
    case 'team':return unitStats(u).health>=20&&(k.starJelly||k.king||stage>=5)?(k.starJelly?102:66)+relative*29+add:0;
    case 'poisonBurst':return stage>=3&&relative<.4&&danger?82-relative*24+add:0;
    case 'clone':case 'lifesteal':case 'shield':case 'double':case 'triple':
      return (stage>=2||free)&&relative>.55?33+relative*43+(danger?12:0)+(tag==='clone'?8:0)+add:0;
    default:throw Error('Unknown tag '+tag);
  }
}

function spinValue(run,c){
  const {count:k,n,affinity,stage,danger}=c;
  const price=spinCost(run.shop.paidSpins);
  if(run.shop.paidSpins>=18||!canSpin(run))return 0;
  const casts=run.spells.length>0;
  const engine=k.wizard||k.spellblade||k.flailBearer||k.bloodMouth||k.flameGolem||k.hellhound&&n<15||
    k.armoredOrc||k.eliteOrc&&k.warlock||k.king&&affinity>k.king||k.felKnight&&affinity>1||
    k.swordsman&&affinity>=10||k.starJelly&&run.roster.some(u=>death.has(u.kind)||u.tag==='team');
  const minor=unscored.some(kind=>k[kind])||k.archer||k.soldier||k.lancer&&n<16||run.pendingRecruits.some(u=>!u.atRoundEnd);
  if(!casts&&!engine&&!minor)return 0;
  if(!casts&&!engine&&(price>2||price>1&&stage>=2))return 0;
  return (casts?93:engine?81:57)+(danger?7:0)-Math.min(40,(price-1)*9);
}

function choose(run,c,plan){
  let best={type:'stop',score:0},hold=0;
  const consider=(type,score,details={})=>{
    if(score>best.score)best={type,score,...details};
  };
  const tagTarget=(tag,index)=>{
    const free=index===undefined;
    for(const u of c.visible){
      const score=tagValue(tag,u,c,plan,free);
      if(score>=(free?1:52))consider(free?'inventory':'tag',score,{tag,index,id:u.id,kind:u.kind});
    }
  };
  for(const tag of Object.keys(run.tagInventory))tagTarget(tag);
  const cost=spinCost(run.shop.paidSpins);
  const spin=spinValue(run,c);
  for(const [index,o] of run.shop.offers.entries()){
    if(o.sold)continue;
    if(o.type==='tag'){
      if(run.gold>=o.price)tagTarget(o.tag,index);
      continue;
    }
    const kind=o.type==='unit'?o.kinds[0]:o.spell;
    if(kind===plan.skip)continue;
    let score=o.type==='unit'?unitValue(kind,c,plan):spellValue(kind,plan,c);
    if(run.gold<o.price){
      hold=Math.max(hold,score);
      continue;
    }
    if(o.type==='spell'&&(run.gold<o.price+cost||!c.n))continue;
    // Buy the engine before rolling, but protect the last useful spin.
    if(run.gold-o.price<cost&&spin&&score<100)score-=21;
    if(o.type==='unit'&&hasRace(kind,plan.race)&&score>=60&&c.n<8)score+=12;
    if(score>=51)consider(o.type,score,{kind,index});
  }
  const target=plan.race;
  const k=c.count;
  const assembled=({human:k.wizard&&k.swordsman>=2,orc:k.eliteOrc&&(k.orc||k.armoredOrc),
    undead:k.king||k.felKnight,demon:k.flailBearer&&(k.bloodMouth||k.hellhound)})[target];
  const searchBudget=(c.stage===0?7:assembled?4:8)+(run.gold>20?4:0);
  if(hold<110&&canRefreshShop(run)&&run.shop.refreshes<searchBudget&&run.gold>=(c.n?4:6)){
    const seeking=!assembled&&c.stage>=2;
    const value=seeking&&run.gold>=7?94:c.n<6&&run.gold>=5?71:run.gold>=9&&c.stage>=3?77:50;
    consider('refresh',value-(c.last?8:0));
  }
  if(c.n||run.pendingRecruits.length){
    const urgent=run.gold<=cost+2&&spin>0;
    consider('spin',urgent?spin+28:spin);
  }
  // In a dry opening fall back to a legal affordable recruit. Count these in the trace.
  if(!c.n&&!run.pendingRecruits.length&&best.type==='stop'){
    const index=run.shop.offers.findIndex(o=>!o.sold&&o.type==='unit'&&o.kinds[0]!==plan.skip&&
      (plan.style==='focus'||plan.neutrals||unitRaces(o.kinds[0]).length)&&o.price<=run.gold);
    if(index<0)throw Error('Stranded without a recruit');
    consider('unit',1,{index,kind:run.shop.offers[index].kinds[0],fallback:true});
  }
  if(best.type==='stop'&&hold>=85&&!c.last&&run.shop.freeze?.throughStage!==run.stage+1){
    return {type:frozenShopSlots(run).length?'thaw':'freeze'};
  }
  if(best.type==='refresh'&&frozenShopSlots(run).length)return {type:'thaw'};
  return best;
}

export function playShop(run,opponent,plan,onAction,onShelf){
  const enemy=[...opponent.starters,...opponent.reserves].reduce((s,u)=>s+power({attack:u.atk,health:u.hp}),0);
  for(let i=0;i<100;i++){
    onShelf?.(run.shop.offers,run.gold);
    const action=choose(run,inspect(run,enemy,plan.race),plan);
    if(action.type==='stop')return;
    const {type,index,id,tag}=action,before=run.gold;
    let ok;
    switch(type){
      case 'unit':ok=buy(run,index);break;
      case 'spell':{
        const reserved=shopReservations(run);
        action.slot=preferred.find(slot=>!run.shop.board[slot]&&!reserved.has(slot));
        ok=buy(run,index,action.slot);
        break;
      }
      case 'tag':ok=buyAndApplyMagicTag(run,index,id).ok;break;
      case 'inventory':ok=applyMagicTag(run,id,tag).ok;break;
      case 'refresh':ok=refreshShop(run);break;
      case 'thaw':case 'freeze':ok=toggleShopFreeze(run);break;
      case 'spin':
        ok=resolveSpin(run);
        while(run.shop.searches?.length){
          if(run.shop.searches[0].race==='tag'){chooseSearch(run,0);continue;}
          const context=inspect(run,enemy,plan.race);
          const scores=run.shop.searches[0].choices.map(kind=>unitValue(kind,context,plan));
          chooseSearch(run,scores.indexOf(Math.max(...scores)));
        }
        break;
    }
    if(!ok||run.gold<0)throw Error('Illegal shop action '+JSON.stringify(action));
    onAction({...action,before,after:run.gold});
  }
  throw Error('Shop decision budget exceeded');
}
