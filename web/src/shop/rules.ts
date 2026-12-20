import {shopGradeOdds,shopLevel,unlockedUnits} from './level.ts';
import type {StoredSoul} from './model.ts';
import {applyAura,auraGain,knightGain} from '../summons.ts';
import {capStat,formatStat,scaledHealth,statGain} from '../health.ts';
import {
  ARMORED_ORC_EVOLUTION_ATTACK,ARMORED_ORC_NEIGHBOR_GAIN,
  BLOOD_MOUTH_PACT_COUNT,BONE_ATTACK_GAIN,DEMON_ARCHER_SPELL_ATTACK,DEMON_PACT_GAIN,DEMON_PACT_INITIAL_STRENGTH,
  EVIL_EYE_GAIN,EVIL_EYE_GOLD,EVIL_EYE_RACE_COUNT,FEL_KNIGHT_RETURN_LIMIT,FLAME_GOLEM_STAT_PERCENT,
  GREATSWORD_COPY_GAIN,HELL_SLIME_PACT_COUNT,HELL_SLIME_PACT_STRENGTH,HELLHOUND_PACT_COUNT,NECROMANCER_GOLD,
  ORC_EVOLUTION_ATTACK,ORC_ROUND_END_GAIN,ORC_SUMMON_MIN_GRADE,RECRUIT_GAIN,REFRESH_COST,SKELETON_SUMMON_COUNT,countHumans,humanChance,
  TRIDENT_GUARD_SPELL_GAIN,WEREBEAR_PURCHASE_MAX_GRADE,WEREWOLF_RECRUIT_GAIN,WEREWOLF_RECRUIT_GOLD,LAMP_CAPACITY,canEnterLamp,hasRace,humanKinds,orcKinds,
  SKELETON_NEIGHBOR_GAIN,necromancerKillGain,shopKinds,shopSpellKinds,spellbladeGain,spellOffer,spells,tagOffer,
  chargeLimit,races,type Race,unitGrade,unitOffer,unitRaces,units,wizardEntryGain,
  type Kind,type Offer,type SpellKind,
} from '../data.ts';
import {activateDeathEffects,digGold,undeadDeathListeners} from '../death-effects.ts';
import {allocateUnitName,unitNames} from '../unit-names.ts';
import type {Run} from '../engine.ts';
import {pick,shuffle,rng,type RandomState} from '../battle/random.ts';
import {addTag,cornerSlots,magicTags,randomTagIds,tagCount,tagIds,type TagId} from '../magic-tags.ts';
import {
  grantGrowth,unitStats,wheelFrame,type ShopEvent,type ShopSlot,type ShopState,
  type PendingRecruit,type SpellInstance,type UnitGrowth,type UnitInstance,
} from './model.ts';
import {drawPaidShopBoard,drawShopBoard,neighborSlots,randomOpenSlot,shopReservations,spellSlot,unitSlot,wheelReservations} from './wheel.ts';

function shelfRandom(seed:number,stage:number,refreshes:number){
  return {rng:(seed^Math.imul(stage+1,0x9e3779b1)^Math.imul(refreshes+1,0x85ebca6b))>>>0};
}

function previewRandom(seed:number,stage:number,salt=0){
  return {rng:(seed^Math.imul(stage+1,0x343fd)^Math.imul(salt+1,0x65941))>>>0};
}

// Only newly occupied unit identities count. Moving around the wheel is not a summon.
type AuraOwner=Pick<Run,'roster'|'undeadAura'>;
function growAura(owner:AuraOwner,gain:number){
  if(!gain)return;
  owner.undeadAura=capStat((owner.undeadAura??0)+gain);
  for(const unit of owner.roster)applyAura(unit,owner.undeadAura);
}
function shopSummon(unit:UnitInstance,team:UnitInstance[]){
  const gain=knightGain(unit,team);
  if(gain)grantGrowth(unit,{attack:gain,health:gain});
  return auraGain(unit,team);
}

function arrivingUnits(owner:AuraOwner,board:ShopSlot[],previous:ShopSlot[]){
  const {roster}=owner;
  if(!roster.some(unit=>unit.kind==='dirgeBanshee'||unit.kind==='ivoryHussar'))return;
  const old=new Set(previous.map(slot=>slot?.id));
  const team=onBoard({board,units:new Map(roster.map(unit=>[unit.id,unit]))});
  let gain=0;
  for(const unit of team)if(!old.has(unit.id))gain+=shopSummon(unit,team);
  growAura(owner,gain);
}

function placePreview(
  board:ShopSlot[],symbol:NonNullable<ShopSlot>,random:RandomState,reserved:ReadonlyMap<number,string>,preferredSlot?:number,
){
  const open=preferredSlot!==undefined&&board[preferredSlot]===null&&!reserved.has(preferredSlot)?
    preferredSlot:randomOpenSlot(board,random,reserved);
  if(open===undefined)return false;
  board[open]=symbol;
  return true;
}

function placeSpellPreviews(
  board:ShopSlot[],spells:SpellInstance[],random:RandomState,reserved:ReadonlyMap<number,string>,preferredSlot?:number,
){
  for(const spell of spells){
    if(board.some(slot=>slot?.id===spell.id))continue;
    if(!placePreview(board,spellSlot(spell),random,reserved,preferredSlot))break;
    preferredSlot=undefined;
  }
}

const grades=[1,2,3,4] as const;
const kindsByGrade=grades.map(grade=>shopKinds.filter(kind=>unitGrade(kind)===grade));
const lowestUnitPrices=kindsByGrade.map(kinds=>Math.min(...kinds.map(kind=>unitOffer(kind).price)));
const mixedByGrade=grades.map(grade=>({
  spells:shopSpellKinds.filter(kind=>spells[kind].grade===grade),
  tags:randomTagIds.filter(tag=>magicTags[tag].grade===grade),
}));
const higherGradeOrcs=orcKinds.filter(kind=>unitGrade(kind)>=ORC_SUMMON_MIN_GRADE);
function drawGradeIndex(odds:readonly number[],random:RandomState){
  let roll=rng(random)*100;
  for(const [index,weight] of odds.entries()){
    if(roll<weight)return index;
    roll-=weight;
  }
  return odds.length-1;
}

export function shopOffers(seed:number,stage:number,refreshes=0,keptOffers:readonly (Offer|undefined)[]=[]){
  const random=shelfRandom(seed,stage,refreshes);
  const odds=shopGradeOdds(stage);
  const keptKinds=new Set(keptOffers.flatMap(offer=>offer?.type==='unit'?[offer.kinds[0]]:[]));
  const pools=kindsByGrade.map(kinds=>kinds.filter(kind=>!keptKinds.has(kind)));
  const offers:Offer[]=[];
  for(let slot=0;slot<3;slot++){
    const kept=keptOffers[slot];
    if(kept){
      offers.push(kept);
      continue;
    }
    const pool=pools[drawGradeIndex(odds,random)];
    const [kind]=pool.splice(Math.floor(rng(random)*pool.length),1);
    offers.push(unitOffer(kind));
  }
  const mixed=mixedByGrade[drawGradeIndex(odds,random)];
  const drawSpell=mixed.spells.length>0&&(mixed.tags.length===0||rng(random)<.5);
  offers.push(keptOffers[3]??(drawSpell?spellOffer(pick(mixed.spells,random)):tagOffer(pick(mixed.tags,random))));
  return offers;
}

function nameOffers(offers:Offer[],key:string,roster:readonly UnitInstance[]){
  const occupied=new Set(roster.map(unit=>unit.personalName??''));
  for(const offer of offers){
    if(offer.type==='unit'&&!offer.sold&&offer.identity)occupied.add(offer.identity.personalName);
  }
  for(const [index,offer] of offers.entries()){
    if(offer.type!=='unit'||offer.sold||offer.identity)continue;
    const personalName=allocateUnitName('shelf-'+key+'-'+index,offer.kinds[0],occupied);
    offer.identity={personalName};
    occupied.add(personalName);
  }
  return offers;
}

function offerGrade(offer:Offer){
  if(offer.type==='unit')return unitGrade(offer.kinds[0]);
  if(offer.type==='spell')return spells[offer.spell].grade;
  return magicTags[offer.tag].grade;
}

function keepUnlockedShopOffers(stage:number,offers:readonly (Offer|undefined)[]){
  const odds=shopGradeOdds(stage);
  return offers.map(offer=>offer&&(offer.sold||odds[offerGrade(offer)-1]>0)?offer:undefined);
}

export function updateSavedShopOffers(run:Run){
  if(run.phase!=='shop')return;
  const {offers,refreshes}=run.shop;
  const keptOffers=keepUnlockedShopOffers(run.stage,offers);
  if(!keptOffers.includes(undefined)){
    nameOffers(offers,run.seed+':'+run.stage+':'+refreshes,[...run.roster,...run.pendingRecruits]);
    return;
  }
  if(run.shop.freeze){
    const slots=frozenShopSlots(run).filter(index=>keptOffers[index]);
    if(slots.length)run.shop.freeze.slots=slots;
    else delete run.shop.freeze;
  }
  run.shop.offers=nameOffers(shopOffers(run.seed,run.stage,refreshes,keptOffers),
    run.seed+':'+run.stage+':'+refreshes,[...run.roster,...run.pendingRecruits]);
}

export function createShop(
  seed:number,stage:number,roster:UnitInstance[]=[],carriedOffers:readonly (Offer|undefined)[]=[],spells:SpellInstance[]=[],owner?:AuraOwner,
):ShopState{
  const keptOffers=keepUnlockedShopOffers(stage,carriedOffers);
  const slots=keptOffers.flatMap((offer,index)=>offer?[index]:[]);
  const random=previewRandom(seed,stage);
  const board=drawShopBoard(roster,[],random);
  if(owner)arrivingUnits(owner,board,[]);
  placeSpellPreviews(board,spells,random,wheelReservations(roster));
  return {
    offers:nameOffers(shopOffers(seed,stage,0,keptOffers),seed+':'+stage+':0',roster),refreshes:0,paidSpins:0,openingSpells:[],
    ...(slots.length?{freeze:{throughStage:stage,slots}}:{}),
    board,lastSpin:null,
  };
}

export function frozenShopSlots(run:Run){
  const freeze=run.shop.freeze;
  if(!freeze||!Array.isArray(freeze.slots)||(freeze.throughStage!==run.stage&&freeze.throughStage!==run.stage+1))return [];
  return freeze.slots.filter(index=>{
    const offer=run.shop.offers[index];
    return offer&&!offer.sold;
  });
}

export function toggleShopFreeze(run:Run){
  if(run.phase!=='shop')return false;
  if(frozenShopSlots(run).length){
    delete run.shop.freeze;
    return true;
  }
  const slots=run.shop.offers.flatMap((offer,index)=>offer.sold?[]:[index]);
  if(!slots.length)return false;
  run.shop.freeze={throughStage:run.stage+1,slots};
  return true;
}

export function offersForNextShop(run:Run){
  if(run.shop.freeze?.throughStage!==run.stage+1)return [];
  const slots=new Set(frozenShopSlots(run));
  return run.shop.offers.map((offer,index)=>slots.has(index)?offer:undefined);
}

const nextUnitId=(run:Run)=>'0-'+run.nextId++;

function newRecruitIdentity(run:Run,kind:Kind){
  const id=nextUnitId(run);
  const occupied=new Set([...run.roster,...run.pendingRecruits].map(unit=>unit.personalName??''));
  for(const offer of run.shop.offers){
    if(offer.type==='unit'&&!offer.sold&&offer.identity)occupied.add(offer.identity.personalName);
  }
  return {id,personalName:allocateUnitName(id,kind,occupied)};
}

export function recruit(run:Run,kind:Kind,gainedAttack=0,gainedHealth=0,personalName?:string){
  const named=personalName?{id:nextUnitId(run),personalName}:newRecruitIdentity(run,kind);
  const unit:UnitInstance={...named,kind,gainedAttack:0,gainedHealth:0,startingArmor:0};
  grantGrowth(unit,{attack:gainedAttack,health:gainedHealth});
  applyAura(unit,run.undeadAura);
  run.roster.push(unit);
  return unit;
}

function grantRecruitRewards(run:Run,recruited:UnitInstance){
  if(recruited.kind==='boneJavelin')addTag(run.tagInventory,'sacrifice');
  const demon=hasRace(recruited.kind,'demon');
  const orc=hasRace(recruited.kind,'orc');
  if(!demon&&!orc)return;
  for(const unit of run.roster){
    if(demon&&unit.kind==='hellbat')addSpell(run,'demonPact');
    if(orc&&unit.kind==='werewolf'&&unit!==recruited){
      grantGrowth(unit,{attack:WEREWOLF_RECRUIT_GAIN,health:WEREWOLF_RECRUIT_GAIN});
      run.gold=capStat(run.gold+WEREWOLF_RECRUIT_GOLD);
    }
  }
}

function recruitForShop(run:Run,kind:Kind,attack=0,health=0,personalName?:string){
  const unit=recruit(run,kind,attack,health,personalName);
  grantRecruitRewards(run,unit);
  return unit;
}

function addSpell(run:Run,kind:SpellKind){
  const id='spell-'+run.nextId++;
  const spell:SpellInstance=kind==='demonPact'?{id,kind,strength:run.demonPactStrength??DEMON_PACT_INITIAL_STRENGTH}:{id,kind};
  run.spells.push(spell);
}

function addDemonPacts(run:Run,count:number){
  for(let index=0;index<count;index++)addSpell(run,'demonPact');
}

export function strengthenDemonPacts(run:Run,amount:number,board=run.shop.board){
  run.demonPactStrength=capStat((run.demonPactStrength??DEMON_PACT_INITIAL_STRENGTH)+amount);
  run.spells=run.spells.map(spell=>spell.kind==='demonPact'?{...spell,strength:capStat(spell.strength+amount)}:spell);
  for(const [index,slot] of board.entries()){
    if(slot?.kind==='demonPact')board[index]={...slot,strength:capStat(slot.strength+amount)};
  }
}

export function rewardHellSlimeRemoval(run:Run){
  strengthenDemonPacts(run,HELL_SLIME_PACT_STRENGTH);
  const previousSpells=run.spells.length;
  addDemonPacts(run,HELL_SLIME_PACT_COUNT);
  placeSpellPreviews(run.shop.board,run.spells.slice(previousSpells),previewRandom(run.seed,run.stage,run.nextId),shopReservations(run));
}

export function buy(run:Run,index:number,preferredSlot?:number){
  const offer=run.shop.offers[index];
  if(run.phase!=='shop'||!offer||offer.sold||run.gold<offer.price)return false;
  const previousSpells=run.spells.length;
  const board=run.shop.board;
  const reserved=shopReservations(run);
  run.gold-=offer.price;
  offer.sold=true;
  if(offer.type==='tag')addTag(run.tagInventory,offer.tag);
  else if(offer.type==='spell')addSpell(run,offer.spell);
  else{
    const [kind]=offer.kinds;
    if(unitGrade(kind)<=WEREBEAR_PURCHASE_MAX_GRADE){
      const rewardRandom=previewRandom(run.seed,run.stage,run.nextId);
      for(const unit of run.roster){
        if(unit.kind==='werebear')addTag(run.tagInventory,pick(randomTagIds,rewardRandom));
      }
    }
    const previousBoard=board.slice();
    const recruits=offer.kinds.map((kind,slot)=>recruitForShop(run,kind,0,0,slot===0?offer.identity?.personalName:undefined));
    if(kind==='guard')recruits.push(recruitForShop(run,kind));
    const random=previewRandom(run.seed,run.stage,run.nextId);
    for(const [index,unit] of recruits.entries()){
      if(!placePreview(board,unitSlot(unit),random,reserved,index===0?preferredSlot:undefined))break;
    }
    arrivingUnits(run,board,previousBoard);
    if(hasRace(kind,'human')){
      for(const unit of run.roster){
        if(unit.kind==='axeman')for(let i=0;i<3;i++)addSpell(run,'surge');
      }
    }
    if(kind==='bat'){
      const rewardRandom=shelfRandom(run.seed,run.stage,run.shop.refreshes);
      rewardRandom.rng=(rewardRandom.rng^Math.imul(index+1,0xc2b2ae35))>>>0;
      addSpell(run,pick(shopSpellKinds.filter(kind=>spells[kind].grade<=shopLevel(run.stage)),rewardRandom));
    }
  }
  placeSpellPreviews(board,run.spells.slice(previousSpells),previewRandom(run.seed,run.stage,run.nextId),reserved,
    offer.type==='spell'?preferredSlot:undefined);
  return true;
}

export function canRefreshShop(run:Run){
  return run.phase==='shop'&&run.gold>=REFRESH_COST&&
    (run.shop.freeze?.throughStage!==run.stage+1||!frozenShopSlots(run).length);
}

export function refreshShop(run:Run){
  if(!canRefreshShop(run))return false;
  run.gold-=REFRESH_COST;
  const refreshes=++run.shop.refreshes;
  run.shop.offers=nameOffers(shopOffers(run.seed,run.stage,refreshes),
    run.seed+':'+run.stage+':'+refreshes,[...run.roster,...run.pendingRecruits]);
  delete run.shop.freeze;
  return true;
}

export function detachShopUnit(run:Run,id:string){
  const index=run.roster.findIndex(unit=>unit.id===id);
  if(index<0)return;
  return run.roster.splice(index,1)[0];
}

export const spinCost=(paidSpins:number)=>1+Math.floor(paidSpins/2);
export const canSpin=(run:Run)=>run.phase==='shop'&&!run.shop.searches?.length&&run.gold>=spinCost(run.shop.paidSpins)&&
  (run.roster.length+run.spells.length>0||run.pendingRecruits.some(unit=>!unit.atRoundEnd));

export function hasShopAction(run:Run){
  if(run.phase!=='shop')return false;
  const goldAfterRefresh=run.gold-REFRESH_COST;
  if(canSpin(run)||(canRefreshShop(run)&&shopGradeOdds(run.stage).some((weight,grade)=>
    weight>0&&goldAfterRefresh>=lowestUnitPrices[grade])))return true;

  const boardUnits=run.roster.filter(unit=>run.shop.board.some(slot=>slot?.type==='unit'&&slot.id===unit.id));
  const canTag=(tag:TagId)=>boardUnits.some(unit=>unit.tag!==tag);
  return run.shop.offers.some(offer=>!offer.sold&&run.gold>=offer.price&&
    (offer.type!=='tag'||canTag(offer.tag)))||
    tagIds.some(tag=>tagCount(run.tagInventory,tag)>0&&canTag(tag));
}

export function limitFelKnightReturns(run:Run){
  const returns=run.pendingRecruits.filter(unit=>unit.atRoundEnd);
  if(returns.length<=FEL_KNIGHT_RETURN_LIMIT)return returns.length;
  returns.sort((a,b)=>unitStats(b).health-unitStats(a).health);
  const keep=new Set(returns.slice(0,FEL_KNIGHT_RETURN_LIMIT));
  run.pendingRecruits=run.pendingRecruits.filter(unit=>!unit.atRoundEnd||keep.has(unit));
  return keep.size;
}

export function joinPendingRecruits(run:Run,timing:'spin'|'roundEnd'='spin'){
  if(timing==='roundEnd')limitFelKnightReturns(run);
  const joined:UnitInstance[]=[];
  const waiting:PendingRecruit[]=[];
  for(const recruit of run.pendingRecruits){
    if(recruit.atRoundEnd&&timing==='spin')waiting.push(recruit);
    else{
      delete recruit.atRoundEnd;
      applyAura(recruit,run.undeadAura);
      run.roster.push(recruit);
      grantRecruitRewards(run,recruit);
      joined.push(recruit);
    }
  }
  run.pendingRecruits=waiting;
  return joined;
}

type WheelUnits = {
  board:ShopSlot[];
  units:Map<string,UnitInstance>;
};
type EvolutionWheel = WheelUnits & {
  evolved:Set<string>;
  cornerActivations?:Set<string>;
};
type Spin = EvolutionWheel & {
  run:Run;
  random:RandomState;
  events:ShopEvent[];
  pending:Set<number>;
  examined:Set<string>;
  joined:Set<string>;
  granted:Set<string>;
  jellyTriggers:Set<string>;
  cornerActivations:Set<string>;
};
const name=(unit:UnitInstance)=>unitNames(unit).label;
const unique=(ids:string[])=>[...new Set(ids)];
const human=(unit:UnitInstance)=>hasRace(unit.kind,'human');
const orc=(unit:UnitInstance)=>hasRace(unit.kind,'orc');
const felEvolutions:Partial<Record<Kind,Kind>>={orc:'felSquire',armoredOrc:'felGuard',orcRider:'felKnight'};

function onBoard(wheel:WheelUnits,positions:Iterable<number>=wheel.board.keys()){
  const found:UnitInstance[]=[];
  for(const index of positions){
    const slot=wheel.board[index];
    if(slot?.type!=='unit')continue;
    const unit=wheel.units.get(slot.id);
    if(unit)found.push(unit);
  }
  return found;
}

function queueSpinLinks(spin:Spin,index:number){
  spin.pending.add(index);
  for(const nearby of neighborSlots(index))spin.pending.add(nearby);
  // Soldiers check every human on the wheel.
  for(const [position,symbol] of spin.board.entries()){
    if(symbol?.type==='unit'&&symbol.kind==='soldier')spin.pending.add(position);
  }
}

function writeSpinSlot(spin:Spin,index:number,slot:ShopSlot){
  spin.board[index]=slot;
  queueSpinLinks(spin,index);
}

function addSpinUnit(spin:Spin,kind:Kind,attack=0,health=0,position?:number,soul?:StoredSoul){
  const unit=recruit(spin.run,kind,attack,health,soul?.personalName);
  if(soul)Object.assign(unit,structuredClone(soul),{id:unit.id});
  grantRecruitRewards(spin.run,unit);
  spin.units.set(unit.id,unit);
  const open=position??randomOpenSlot(spin.board,spin.random,shopReservations(spin.run));
  if(open!==undefined){
    writeSpinSlot(spin,open,unitSlot(unit));
    growAura(spin.run,shopSummon(unit,onBoard(spin)));
    spin.joined.add(unit.id);
  }
  return unit;
}

function recordEffect(spin:Spin,text:string,focus:string[],buffed:string[] = [],source?:string){
  const {run,board}=spin;
  spin.events.push({
    text,...(source?{source}:{}),focus:unique(focus),...(buffed.length?{buffed:unique(buffed)}:{}),
    after:wheelFrame(board,run.roster,[...shopReservations(run).keys()]),
  });
}

function takeCornerActivation(wheel:EvolutionWheel,unit:UnitInstance,position?:number){
  const used=wheel.cornerActivations;
  if(!used||unit.tag!=='corner'||used.has(unit.id))return false;
  const onCorner=position===undefined?
    cornerSlots.some(index=>wheel.board[index]?.id===unit.id):cornerSlots.includes(position);
  if(!onCorner)return false;
  used.add(unit.id);
  return true;
}

function evolveOrc(wheel:EvolutionWheel,unit:UnitInstance,next:Kind){
  const original=name(unit);
  unit.kind=next;
  const position=wheel.board.findIndex(symbol=>symbol?.id===unit.id);
  if(position>=0)wheel.board[position]=unitSlot(unit);
  wheel.evolved.add(unit.id);

  const text=[original+'永久进化为'+name(unit)],focus=[unit.id],buffed=[unit.id];
  for(const [index,symbol] of wheel.board.entries()){
    if(symbol?.type!=='unit'||symbol.kind!=='eliteOrc')continue;
    const neighbors=onBoard(wheel,neighborSlots(index)).filter(orc);
    if(!neighbors.length)continue;
    const elite=wheel.units.get(symbol.id);
    const extra=elite&&takeCornerActivation(wheel,elite,index);
    const additional=extra?3:1;
    focus.push(symbol.id);
    for(const ally of neighbors){
      const {attack,health}=unitStats(ally);
      grantGrowth(ally,{attack:attack*additional,health:health*additional});
      buffed.push(ally.id);
    }
    text.push('精英兽人使 '+neighbors.length+' 名相邻兽人攻血翻倍'+(extra?'，角落额外翻倍一次':''));
  }
  return {position,text:text.join(' · '),focus:[...focus,...buffed],buffed};
}

function takeLinkActivation(spin:Spin,unit:UnitInstance,ability:Kind,extra:boolean){
  if(extra)return true;
  const key=ability+':'+unit.id;
  if(spin.granted.has(key))return false;
  spin.granted.add(key);
  return true;
}

function grantLinkGrowth(spin:Spin,unit:UnitInstance,ability:Kind,amount:UnitGrowth,extra:boolean){
  if(!takeLinkActivation(spin,unit,ability,extra))return false;
  grantGrowth(unit,amount);
  return true;
}

function queueSearch(run:Run,random:RandomState){
  const counts=new Map((Object.keys(races) as Race[]).map(race=>[race,0]));
  for(const unit of run.roster){
    for(const race of unitRaces(unit.kind))counts.set(race,counts.get(race)!+1);
  }
  const highest=Math.max(...counts.values());
  const race=pick([...counts.keys()].filter(key=>counts.get(key)===highest),random);
  const choices=shuffle(unlockedUnits(shopKinds,run.stage).filter(kind=>hasRace(kind,race)),random).slice(0,3);
  (run.shop.searches??=[]).push({race,choices});
  return race;
}

export function chooseSearch(run:Run,index:number){
  const queue=run.shop.searches;
  const search=queue?.[0];
  if(run.phase!=='shop'||!queue||!search||!Number.isInteger(index)||!search.choices[index])return;
  queue.shift();
  if(search.race==='tag'){
    const tagId=search.choices[index];
    addTag(run.tagInventory,tagId);
    return {tagId};
  }
  const kind=search.choices[index];
  const previous=run.spells.length;
  const unit=recruitForShop(run,kind);
  const random=previewRandom(run.seed,run.stage,run.nextId);
  const reserved=shopReservations(run);
  const previousBoard=run.shop.board.slice();
  placePreview(run.shop.board,unitSlot(unit),random,reserved);
  arrivingUnits(run,run.shop.board,previousBoard);
  placeSpellPreviews(run.shop.board,run.spells.slice(previous),random,reserved);
  return unit;
}

function resolveSpell(spin:Spin,slot:SpellInstance,index:number){
  // Vacate once: the first cast may fill its own cell with a summon.
  writeSpinSlot(spin,index,null);
  const princess=spin.run.roster.find(unit=>unit.kind==='violetWitch');
  if(!castSpell(spin,slot,index))return;
  spin.run.spells=spin.run.spells.filter(spell=>spell.id!==slot.id);
  if(princess)castSpell(spin,slot,index,princess);
}

function castSpell(spin:Spin,slot:SpellInstance,index:number,repeat?:UnitInstance){
  const {run,random}=spin;
  const focus=[repeat?.id??slot.id];
  const buffed:string[]=[];
  let description:string;
  switch(slot.kind){
    case 'search':{
      const race=queueSearch(run,random);
      description='搜寻'+races[race]+'棋子，联动结束后选择。';
      break;
    }
    case 'surge':{
      const targets=onBoard(spin,neighborSlots(index));
      for(const unit of targets){
        grantGrowth(unit,{attack:2,health:2});
        buffed.push(unit.id);
      }
      description=targets.length?'使 '+targets.length+' 名相邻友方永久 '+statGain(2,2)+'。':'本次没有相邻友方。';
      break;
    }
    case 'fireball':
      run.shop.openingSpells.push({id:repeat?slot.id+'-repeat':slot.id,kind:slot.kind});
      description='已装填。';
      break;
    case 'recruit':{
      const unit=addSpinUnit(spin,pick(unlockedUnits(humanKinds,run.stage),random),RECRUIT_GAIN,RECRUIT_GAIN);
      description=name(unit)+'入盘，永久 '+statGain(RECRUIT_GAIN,RECRUIT_GAIN)+'。';
      buffed.push(unit.id);
      break;
    }
    case 'summonSkeletons':{
      const recruits=Array.from({length:SKELETON_SUMMON_COUNT},()=>addSpinUnit(spin,'page'));
      description=recruits.length+' 名骷髅兵加入队伍。';
      buffed.push(...recruits.map(unit=>unit.id));
      break;
    }
    case 'summonOrc':{
      const pool=unlockedUnits(higherGradeOrcs,run.stage);
      if(!pool.length)return;
      const unit=addSpinUnit(spin,pick(pool,random));
      description=name(unit)+'加入队伍。';
      buffed.push(unit.id);
      break;
    }
    case 'demonPact':{
      const neighbors=onBoard(spin,neighborSlots(index));
      if(!neighbors.length){
        recordEffect(spin,spells.demonPact.name+' · 周围无棋子，保留到下次抽取。',focus,[],slot.id);
        return;
      }
      const targets=run.roster.some(unit=>unit.kind==='twinbladeLord')?neighbors:
        [neighbors.find(unit=>hasRace(unit.kind,'demon'))??neighbors[0]];
      const gain=slot.strength*DEMON_PACT_GAIN;
      for(const target of targets)grantGrowth(target,{attack:gain,health:gain});
      description='强度 '+formatStat(slot.strength)+' · '+targets.map(name).join('、')+'永久获得 '+statGain(gain,gain)+'。';
      buffed.push(...targets.map(unit=>unit.id));
      const reapers=neighbors.filter(unit=>unit.kind==='succubusReaper');
      if(reapers.length){
        run.gold=capStat(run.gold+reapers.length);
        focus.push(...reapers.map(unit=>unit.id));
        description+=' 相邻的 '+reapers.length+' 名魅魔收割者共使你获得 '+reapers.length+' 金币。';
      }
      break;
    }
  }
  run.spellCasts++;
  let tridentGuards=0,archers=0;
  for(const unit of run.roster){
    if(unit.kind==='tridentGuard'){
      grantGrowth(unit,{attack:TRIDENT_GUARD_SPELL_GAIN,health:TRIDENT_GUARD_SPELL_GAIN});
      buffed.push(unit.id);
      tridentGuards++;
    }else if(unit.kind==='demonArcher'){
      grantGrowth(unit,{attack:DEMON_ARCHER_SPELL_ATTACK});
      buffed.push(unit.id);
      archers++;
    }
  }
  if(tridentGuards)description+=' '+tridentGuards+' 名持叉侍卫各永久获得 '+statGain(TRIDENT_GUARD_SPELL_GAIN,TRIDENT_GUARD_SPELL_GAIN)+'。';
  if(archers)description+=' '+archers+' 名弓箭小鬼各永久获得 +'+DEMON_ARCHER_SPELL_ATTACK+' 攻击。';
  const prefix=repeat?'恶魔公主 · 再次释放':'';
  recordEffect(spin,prefix+spells[slot.kind].name+' · '+description,[...focus,...buffed],buffed,repeat?.id??slot.id);
  return true;
}

function triggerShopDeath(spin:Spin,source:UnitInstance){
  const buffed:string[]=[],descriptions:string[]=[];
  activateDeathEffects(source,unitStats(source).health,spin.random,spin.run.stage,{
    growAllies(amount,scope){
      const candidates=scope==='roster'?spin.run.roster:onBoard(spin);
      const allies=candidates.filter(unit=>unit.id!==source.id);
      for(const ally of allies)grantGrowth(ally,{attack:amount,health:amount});
      buffed.push(...allies.map(unit=>unit.id));
      const recipients=scope==='roster'?'友方全队':'其他同盘友方';
      descriptions.push(allies.length?recipients+'永久 '+statGain(amount,amount):'没有其他棋子受益');
    },
    summon(kind,count){
      const recruits=Array.from({length:count},()=>addSpinUnit(spin,kind));
      const placed=recruits.filter(unit=>spin.joined.has(unit.id)).length;
      descriptions.push(recruits.map(name).join('、')+'入队，'+placed+' 名入盘');
    },
    rewardTag(){
      const tag=pick(randomTagIds,spin.random);
      addTag(spin.run.tagInventory,tag);
      descriptions.push('获得'+magicTags[tag].name+'标签');
    },
    strengthenPacts(amount){
      strengthenDemonPacts(spin.run,amount,spin.board);
      descriptions.push('恶魔契约强度 +'+amount);
    },
  });
  if(source.kind==='soulWarden'&&source.lamp?.length){
    const returned=source.lamp.map(soul=>addSpinUnit(spin,soul.kind,0,0,undefined,soul));
    descriptions.push('灯中召唤 '+returned.map(name).join('、'));
    buffed.push(...returned.map(unit=>unit.id));
  }
  if(descriptions.length)return {buffed,text:descriptions.join(' · ')};
}

function resolveShopDeath(spin:Spin,source:UnitInstance,position?:number){
  const first=triggerShopDeath(spin,source);
  if(!first||!takeCornerActivation(spin,source,position))return first;
  const repeat=triggerShopDeath(spin,source)!;
  return {buffed:[...first.buffed,...repeat.buffed],text:first.text+' · 角落 · '+repeat.text};
}

function resolveJelly(spin:Spin,source:UnitInstance,neighbors:UnitInstance[],prefix:string,extra:boolean){
  const focus=[source.id],buffed:string[]=[],effects:string[]=[];
  for(const target of neighbors){
    const key=source.id+':'+target.id;
    if(!extra&&spin.jellyTriggers.has(key))continue;
    const death=resolveShopDeath(spin,target);
    if(!death)continue;
    if(!extra)spin.jellyTriggers.add(key);
    focus.push(target.id);
    buffed.push(...death.buffed);
    effects.push(name(target)+' · '+death.text);
  }
  if(effects.length)recordEffect(spin,prefix+name(source)+' · 触发死亡效果 · '+effects.join('、')+'。',[...focus,...buffed],buffed,source.id);
}

function resolveUndeadDestruction(spin:Spin,source:UnitInstance,positions:number[],prefix:string){
  const {run,board}=spin;
  const necromancer=source.kind==='king';
  const targets=positions.flatMap(position=>{
    const slot=board[position];
    const victim=slot?.type==='unit'?spin.units.get(slot.id):undefined;
    if(!victim||(necromancer&&victim.kind===source.kind)||!hasRace(victim.kind,'undead'))return [];
    // Death effects can raise other targets' stats or place recruits during the sweep.
    return [{position,id:victim.id,stats:unitStats(victim)}];
  });
  if(!targets.length)return;
  const removed:string[]=[],names:string[]=[],rewards:string[]=[];
  const buffed=[source.id];
  let graveGold=0,archerTriggers=0,cornerArchers=0,attackGain=0,healthGain=0;
  for(const {position,id,stats} of targets){
    const victim=detachShopUnit(run,id);
    if(!victim)continue;
    spin.units.delete(victim.id);
    writeSpinSlot(spin,position,null);
    removed.push(victim.id);
    names.push(name(victim));
    const gain=necromancerKillGain(source.necromancerSacrifices);
    const {attack,health}=necromancer?{attack:gain,health:gain}:stats;
    grantGrowth(source,{attack,health});
    attackGain+=attack;
    healthGain+=health;
    if(necromancer){
      source.necromancerSacrifices=(source.necromancerSacrifices??0)+1;
      run.gold=capStat(run.gold+NECROMANCER_GOLD);
    }else run.pendingRecruits.push({...victim,id:nextUnitId(run),atRoundEnd:true});
    if(victim.kind==='greatswordSkeleton'){
      const copies=takeCornerActivation(spin,victim,position)?2:1;
      for(let count=0;count<copies;count++){
        const copy={...victim,...newRecruitIdentity(run,victim.kind)};
        if(copy.tag==='lock'){
          delete copy.tag;
          delete copy.lockedSlot;
        }
        grantGrowth(copy,{attack:GREATSWORD_COPY_GAIN,health:GREATSWORD_COPY_GAIN});
        run.pendingRecruits.push(copy);
      }
      rewards.push((copies>1?'角落 · ':'')+name(victim)+'的 '+copies+' 个复制各永久 '+
        statGain(GREATSWORD_COPY_GAIN,GREATSWORD_COPY_GAIN)+'，下次转动轮盘或开战前入队');
    }
    const death=resolveShopDeath(spin,victim,position);
    if(death){
      rewards.push(death.text);
      buffed.push(...death.buffed);
    }
    for(const listener of undeadDeathListeners(onBoard(spin))){
      const extra=takeCornerActivation(spin,listener);
      const activations=extra?2:1;
      if(listener.kind==='graveDigger'){
        for(let i=0;i<activations;i++){
          if(!digGold(spin.random))continue;
          run.gold=capStat(run.gold+1);
          graveGold++;
          buffed.push(listener.id);
        }
        continue;
      }
      archerTriggers+=activations;
      if(extra)cornerArchers++;
      grantGrowth(listener,{attack:BONE_ATTACK_GAIN*activations});
      buffed.push(listener.id);
    }
  }
  if(!removed.length)return;
  const survivingBuffs=buffed.filter(id=>spin.units.has(id));
  const nextGain=necromancerKillGain(source.necromancerSacrifices);
  const details=[
    '消灭'+names.join('、'),'永久 '+statGain(attackGain,healthGain),
    necromancer?'金币 +'+removed.length*NECROMANCER_GOLD:'回合结束时召回 '+limitFelKnightReturns(run)+' 名亡灵',
    ...(necromancer?['下次每名 '+statGain(nextGain,nextGain)]:[]),
    ...rewards,
    ...(graveGold?['掘墓骷髅 · 金币 +'+graveGold]:[]),
    ...(archerTriggers?['骷髅弓箭手触发 '+archerTriggers+' 次，各次自身永久 +'+BONE_ATTACK_GAIN+' 攻击']:[]),
    ...(cornerArchers?['角落额外触发 '+cornerArchers+' 次']:[]),
  ];
  recordEffect(spin,prefix+name(source)+' · '+details.join(' · ')+'。',[...survivingBuffs,...removed],survivingBuffs,source.id);
}

function resolveLink(spin:Spin,source:UnitInstance,index:number,prefix:string,extra=false){
  const {run,board}=spin;
  const positions=neighborSlots(index);
  const neighbors=onBoard(spin,positions);
  const announce=(text:string,targets:UnitInstance[],buffed:UnitInstance[]=[])=>{
    recordEffect(spin,prefix+name(source)+' · '+text,[source.id,...targets.map(unit=>unit.id)],buffed.map(unit=>unit.id),source.id);
  };
  const buff=(amount:UnitGrowth,targets:UnitInstance[],text:string)=>{
    const changed=targets.filter(unit=>grantLinkGrowth(spin,unit,source.kind,amount,extra));
    if(changed.length)announce(text,targets,changed);
  };
  const limit=chargeLimit(source.kind);
  if(limit){
    if(!takeLinkActivation(spin,source,source.kind,extra))return;
    if((source.charge??0)<limit){
      source.charge=(source.charge??0)+1;
      announce('充能 '+source.charge+'/'+limit+'。',[]);
      return;
    }
    source.charge=0;
  }
  switch(source.kind){
    case 'cursedSkull':{
      const reserved=shopReservations(run);
      const open=positions.filter(position=>board[position]===null&&!reserved.has(position));
      if(!open.length||!takeLinkActivation(spin,source,'cursedSkull',extra))break;
      const recruit=addSpinUnit(spin,'page',0,0,pick(open,spin.random));
      announce('招募 '+name(recruit)+'，放入相邻空格。',[recruit]);
      break;
    }
    case 'page':{
      const skeletons=neighbors.filter(unit=>unit.kind==='page');
      const gain=SKELETON_NEIGHBOR_GAIN;
      if(skeletons.length&&grantLinkGrowth(spin,source,'page',{attack:gain,health:gain},extra)){
        announce('相邻有其他骷髅兵，永久 '+statGain(gain,gain)+'。',skeletons,[source]);
      }
      break;
    }
    case 'evilEye':{
      const types=new Set(neighbors.flatMap(unit=>unitRaces(unit.kind)));
      if(types.size<EVIL_EYE_RACE_COUNT||
        !grantLinkGrowth(spin,source,'evilEye',{attack:EVIL_EYE_GAIN,health:EVIL_EYE_GAIN},extra))break;
      run.gold=capStat(run.gold+EVIL_EYE_GOLD);
      announce('相邻有 '+types.size+' 个种族，永久 '+statGain(EVIL_EYE_GAIN,EVIL_EYE_GAIN)+
        '，金币 +'+EVIL_EYE_GOLD+'。',neighbors,[source]);
      break;
    }
    case 'king':
    case 'felKnight':
      resolveUndeadDestruction(spin,source,positions,prefix);
      break;
    case 'warlock':{
      const evolutions=[];
      for(const unit of neighbors){
        const next=felEvolutions[unit.kind];
        if(!next)continue;
        const evolution=evolveOrc(spin,unit,next);
        if(evolution.position>=0)queueSpinLinks(spin,evolution.position);
        evolutions.push(evolution);
      }
      if(!evolutions.length)break;
      const text=evolutions.map(evolution=>evolution.text).join(' · ');
      recordEffect(spin,prefix+name(source)+' · '+text+'。',
        [source.id,...evolutions.flatMap(evolution=>evolution.focus)],evolutions.flatMap(evolution=>evolution.buffed),source.id);
      break;
    }
    case 'armoredOrc':{
      if(!takeLinkActivation(spin,source,'armoredOrc',extra))break;
      const targets=[source,...neighbors.filter(orc)];
      const gain=ARMORED_ORC_NEIGHBOR_GAIN;
      for(const unit of targets)grantGrowth(unit,{attack:gain,health:gain});
      announce('本单位与相邻兽人永久 '+statGain(gain,gain)+'。',targets,targets);
      break;
    }
    case 'archer':{
      const humans=neighbors.filter(human);
      const attack=humans.length;
      if(!attack||!grantLinkGrowth(spin,source,'archer',{attack},extra))break;
      announce('永久 +'+formatStat(attack)+' 攻击。',humans,[source]);
      break;
    }
    case 'flameGolem':{
      const [strongest]=neighbors.filter(unit=>unit.kind!=='flameGolem').map(unit=>({unit,...unitStats(unit)}))
        .sort((left,right)=>(right.attack+right.health)-(left.attack+left.health));
      if(!strongest)break;
      const attack=Math.ceil(strongest.attack*FLAME_GOLEM_STAT_PERCENT/100);
      const health=Math.ceil(strongest.health*FLAME_GOLEM_STAT_PERCENT/100);
      if(grantLinkGrowth(spin,source,'flameGolem',{attack,health},extra)){
        announce('永久获得 '+statGain(attack,health)+'（参考'+name(strongest.unit)+'）。',[strongest.unit],[source]);
      }
      break;
    }
    case 'hellhound':
      if(positions.some(position=>board[position]===null)&&takeLinkActivation(spin,source,'hellhound',extra)){
        addDemonPacts(run,HELLHOUND_PACT_COUNT);
        announce('相邻有空格，获得 '+HELLHOUND_PACT_COUNT+' 张恶魔契约。',[]);
      }
      break;
    case 'flailBearer':{
      const demons=neighbors.filter(unit=>hasRace(unit.kind,'demon'));
      if(!demons.length||!takeLinkActivation(spin,source,'flailBearer',extra))break;
      strengthenDemonPacts(run,demons.length,board);
      announce('恶魔契约强度 +'+demons.length+'。',demons);
      break;
    }
    case 'bloodMouth':{
      const demons=neighbors.filter(unit=>hasRace(unit.kind,'demon'));
      if(!demons.length||!takeLinkActivation(spin,source,'bloodMouth',extra))break;
      addDemonPacts(run,BLOOD_MOUTH_PACT_COUNT);
      announce('相邻有恶魔，获得 '+BLOOD_MOUTH_PACT_COUNT+' 张恶魔契约。',demons);
      break;
    }
    case 'templar':{
      const humans=neighbors.filter(ally=>ally.kind!==source.kind&&human(ally));
      let attack=0,health=0;
      for(const ally of humans){
        const stats=unitStats(ally);
        attack+=stats.attack;
        health+=stats.health;
      }
      grantGrowth(source,{attack,health});
      announce(humans.length?'释放充能，永久 '+statGain(attack,health)+'。':'释放充能，周围没有其他人类。',humans,humans.length?[source]:[]);
      break;
    }
    case 'soulWarden':{
      const room=LAMP_CAPACITY-(source.lamp?.length??0);
      const victims=neighbors.filter(other=>canEnterLamp(other.kind)).slice(0,room);
      if(!victims.length||!takeLinkActivation(spin,source,source.kind,extra))break;
      for(const victim of victims){
        const slot=board.findIndex(piece=>piece?.id===victim.id);
        const {id,lockedSlot,lamp,undeadAura,...soul}=victim;
        if(soul.tag==='lock')delete soul.tag;
        (source.lamp??=[]).push(structuredClone(soul));
        detachShopUnit(run,id);
        spin.units.delete(id);
        writeSpinSlot(spin,slot,null);
      }
      announce('将 '+victims.map(name).join('、')+' 存入灯中。',victims);
      break;
    }
    case 'starJelly':
      resolveJelly(spin,source,neighbors,prefix,extra);
      break;
    case 'soldier':
      buff({health:1},onBoard(spin).filter(unit=>unit.id!==source.id&&human(unit)),'同盘友方人类永久 +'+scaledHealth(1)+' 生命。');
      break;
    case 'swordsman':
    case 'codexSister':
    case 'twinKnives':{
      if(!takeLinkActivation(spin,source,source.kind,extra))break;
      const chance=source.kind==='twinKnives'?50:humanChance(source.kind==='swordsman'?10:1,countHumans(run.roster,source));
      if(rng(spin.random)>=chance/100){
        if(source.tag==='corner')announce('未触发。',[]);
        break;
      }
      if(source.kind==='swordsman'){
        run.gold=capStat(run.gold+1);
        announce('金币 +1。',[]);
      }else if(source.kind==='twinKnives'){
        grantGrowth(source,{attack:9,health:6});
        announce('永久 +9/+18。',[],[source]);
      }else{
        for(const ally of neighbors)grantGrowth(ally,unitStats(ally));
        announce('相邻单位攻血翻倍。',neighbors,neighbors);
      }
      break;
    }
    case 'plumeDuelist':{
      const times=1+neighbors.filter(human).length;
      run.gold=capStat(run.gold+times);
      grantGrowth(source,{attack:15*times,health:15*times});
      announce('金币 +'+times+'，永久 '+statGain(15*times,15*times)+'。',[],[source]);
      break;
    }
    case 'fieldDrummer':{
      for(const ally of run.roster)grantGrowth(ally,{attack:2,health:2});
      const team=onBoard(spin);
      announce('所有友方单位永久 +2/+6。',team,team);
      break;
    }
    case 'lampKeeper':{
      const choices=shuffle(randomTagIds.filter(tag=>magicTags[tag].grade<=shopLevel(run.stage)),spin.random).slice(0,3);
      (run.shop.searches??=[]).push({race:'tag',choices});
      announce('搜寻一个标签。',[]);
      break;
    }
    case 'lancer':
      if(positions.some(slot=>!board[slot]))buff({attack:2,health:1},[source],'相邻有空格，永久 '+statGain(2,1)+'。');
      break;
    case 'wizard':{
      if(!neighbors.length){announce('释放充能，周围没有单位。',[]);break;}
      const gain=wizardEntryGain(run.spellCasts);
      for(const unit of neighbors)grantGrowth(unit,{attack:gain,health:gain});
      announce('相邻友方永久 '+statGain(gain,gain)+'。',neighbors,neighbors);
      break;
    }
    case 'spellblade':{
      if(!takeLinkActivation(spin,source,'spellblade',extra))break;
      const gain=spellbladeGain(source.spellbladeActivations);
      for(const unit of neighbors)grantGrowth(unit,{attack:gain,health:gain});
      source.spellbladeActivations=(source.spellbladeActivations??0)+1;
      const applied=neighbors.length?'相邻单位永久 '+statGain(gain,gain)+'。':'没有相邻单位。';
      announce(applied+'下次强化 '+statGain(gain+2,gain+2)+'。',neighbors,neighbors);
      break;
    }
  }
}

function resolvePendingLinks(spin:Spin){
  // Only changes to who occupies a slot enqueue more work. Stat grants never refill the queue.
  while(spin.pending.size){
    const index=Math.min(...spin.pending);
    spin.pending.delete(index);
    const slot=spin.board[index];
    const unit=slot?.type==='unit'?spin.units.get(slot.id):undefined;
    if(!unit)continue;
    const chain=spin.examined.has(unit.id)||spin.joined.has(unit.id);
    spin.examined.add(unit.id);
    const previousEvents=spin.events.length;
    resolveLink(spin,unit,index,chain?'连锁 · ':'');
    if(spin.events.length===previousEvents)continue;
    if(chargeLimit(unit.kind)&&spin.run.roster.some(ally=>ally.kind==='luteMinstrel')){
      resolveLink(spin,unit,index,'吟游诗人 · ',true);
    }
    if(takeCornerActivation(spin,unit,index)){
      resolveLink(spin,unit,index,'角落 · ',true);
    }
  }
}

function attackEvolution(unit:UnitInstance):Kind|undefined{
  const {kind}=unit;
  if(kind==='orc'&&unitStats(unit).attack>=ORC_EVOLUTION_ATTACK)return 'armoredOrc';
  if(kind==='armoredOrc'&&unitStats(unit).attack>=ARMORED_ORC_EVOLUTION_ATTACK)return 'orcRider';
}

function resolveEvolutions(wheel:EvolutionWheel,roster:UnitInstance[],
  onEvolution?:(unit:UnitInstance,evolution:ReturnType<typeof evolveOrc>,extra:boolean)=>void){
  let changed=false;
  for(const unit of new Set([...onBoard(wheel),...roster])){
    if(wheel.evolved.has(unit.id))continue;
    const next=attackEvolution(unit);
    if(!next)continue;
    const evolution=evolveOrc(wheel,unit,next);
    changed=true;
    onEvolution?.(unit,evolution,false);
    const extraForm=attackEvolution(unit);
    if(extraForm&&takeCornerActivation(wheel,unit,evolution.position)){
      const extra=evolveOrc(wheel,unit,extraForm);
      onEvolution?.(unit,extra,true);
    }
  }
  return changed;
}

export function resolveShopEvolutions(run:Run){
  const wheel:EvolutionWheel={board:run.shop.board,units:new Map(run.roster.map(unit=>[unit.id,unit])),evolved:new Set()};
  while(resolveEvolutions(wheel,run.roster)){
    // An elite's response can raise a unit checked earlier over its threshold.
  }
}

export function applyShopEndOrcs(run:Run){
  for(const unit of run.roster){
    if(unit.kind==='orc')grantGrowth(unit,{attack:ORC_ROUND_END_GAIN,health:ORC_ROUND_END_GAIN});
  }
  resolveShopEvolutions(run);
}

export function resolveSpin(run:Run){
  if(!canSpin(run))return;
  const previousSpells=new Set(run.spells.map(spell=>spell.id));
  run.gold-=spinCost(run.shop.paidSpins);
  const waiting=joinPendingRecruits(run);
  const seed=(run.seed^Math.imul(run.stage+1,0xb4b82e39)^Math.imul(++run.shop.paidSpins,0x7f4a7c15))>>>0;
  const reserved=shopReservations(run);
  const {board,positioned}=drawPaidShopBoard(run.roster,run.spells,{rng:seed},reserved);
  arrivingUnits(run,board,run.shop.board);
  const drawn=wheelFrame(board,run.roster,[...reserved.keys()]);
  const spin:Spin={
    run,board,units:new Map(run.roster.map(unit=>[unit.id,unit])),random:{rng:(seed^0x92dbf76b)>>>0},events:[],
    pending:new Set(board.keys()),examined:new Set(),joined:new Set(),
    granted:new Set(),jellyTriggers:new Set(),evolved:new Set(),cornerActivations:new Set(),
  };
  if(waiting.length){
    const visible=waiting.filter(unit=>Object.hasOwn(drawn.stats,unit.id)).map(unit=>unit.id);
    recordEffect(spin,waiting.map(name).join('、')+'入队，'+visible.length+' 名入盘。',visible,visible);
  }
  for(const [index,slot] of drawn.board.entries()){
    if(slot?.type==='spell')resolveSpell(spin,slot,index);
  }
  let evolved:boolean;
  do{
    resolvePendingLinks(spin);
    evolved=resolveEvolutions(spin,run.roster,(unit,{position,text,focus,buffed},extra)=>{
      if(position>=0)queueSpinLinks(spin,position);
      recordEffect(spin,(extra?'角落 · ':'')+text+'。',focus,buffed,unit.id);
    });
  }while(spin.pending.size||evolved);
  // Add newly earned scrolls to the preview once the current links have resolved.
  const afterReservations=shopReservations(run);
  placeSpellPreviews(board,run.spells.filter(spell=>!previousSpells.has(spell.id)),
    previewRandom(run.seed,run.stage,run.nextId),afterReservations);
  const settled=wheelFrame(board,run.roster,[...afterReservations.keys()]);
  const result={
    drawn:drawn.board,drawnStats:drawn.stats,settled:settled.board,settledStats:settled.stats,events:spin.events,
    ...(drawn.lockedSlots?{drawnLocks:drawn.lockedSlots}:{}),
    ...(settled.lockedSlots?{settledLocks:settled.lockedSlots}:{}),
    positioned,fallbackDraws:drawn.board.filter(Boolean).length-positioned,
  };
  run.shop.board=board;
  run.shop.lastSpin=result;
  return result;
}
