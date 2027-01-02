import {giltTitle} from './gilt-title.ts';
import {livePrice,liveFace} from './selection.ts';
import {price as renderPrice} from '../../atelier/price.js';
import {countHumans,hasRace,races,encounters,REFRESH_COST,spells,unitEffectText,unitGrade,units,type Kind} from '../data.ts';
import {canStartBattle,type Run} from '../engine.ts';
import {assignEnemyNames,unitNames} from '../unit-names.ts';
import {scaledHealth,formatStat} from '../health.ts';
import {magicTags,normalizeAppliedTag,tagCount,tagIds,type AppliedTag} from '../magic-tags.ts';
import {mirrorLineup,opponentName} from '../mirror-lineups.ts';
import {unitStats,wheelFrame,type SpellInstance} from '../shop/model.ts';
import {canRefreshShop,canSpin,frozenShopSlots,hasShopAction,spinCost} from '../shop/rules.ts';
import {shopReservations} from '../shop/wheel.ts';
import {art,coin,header,heart,lineupExport,spellArt,sword,tagArt,tagBadge} from './common.ts';
import {renderReels} from './reels.ts';
import {tooltip} from './tooltip.ts';
import './shop.css';
import {composeCard,measureHand} from './card-art.ts';

// The workshop shares only the display. Buying, saving and progression belong to the game.
export function searchPicker(run:Run,search:NonNullable<Run['shop']['searches']>[number],gilt=false){
  const picker=document.createElement('dialog');
  picker.className='search-picker';
  picker.setAttribute('aria-labelledby','search-title');
  picker.toggleAttribute('data-gilt',gilt);
  const title='搜寻 · '+(search.race==='tag'?'标签':races[search.race]);
  picker.innerHTML='<h2 id="search-title"'+(gilt?' class="gilt-title"':'')+'>'+(gilt?giltTitle(title):title)+'</h2>'+
    '<p>'+(search.race==='tag'?'选择一枚标签加入手牌':'选择一名棋子免费加入队伍')+'</p><div class="search-cards">'+
    (search.race==='tag'?search.choices.map((tag,index)=>{
      const item=magicTags[tag];
      return '<button type="button" data-choice="'+index+'"><span>'+item.grade+' 级</span>'+
        tagArt(tag)+'<strong>'+item.name+'</strong><span class="unit-effect">'+item.text+'</span></button>';
    }):search.choices.map((kind,index)=>{
      const unit=units[kind];
      return '<button type="button" data-choice="'+index+'"><span>'+unitGrade(kind)+' 级</span>'+
        art(kind)+ '<strong>'+unit.name+'</strong><b>'+sword+unit.atk+'　'+heart+scaledHealth(unit.hp)+'</b>'+
        '<span class="unit-effect">'+unitEffectText(kind,{otherHumans:countHumans(run.roster),spellCasts:run.spellCasts,sacrifices:run.sacrifices})+'</span></button>';
    })).join('')+'</div>';
  picker.addEventListener('cancel',event=>event.preventDefault());
  return picker;
}

function rosterButton(
  unit:{id:string;kind:Kind;personalName?:string;tag?:AppliedTag},attack:number,health:number,armor:number,ally:boolean,aura=0,
){
  const {id,kind,tag}=unit;
  const {name,label}=unitNames(unit);
  const identity=ally?' data-unit-id="'+id+'"':' data-personal-name="'+name+'"';
  const auraData=aura&&hasRace(kind,'undead')?' data-undead-aura="'+aura+'"':'';
  const shownHealth=scaledHealth(health);
  return '<button class="roster-unit" data-kind="'+kind+'" data-attack="'+attack+'" data-health="'+shownHealth+
    '"'+identity+auraData+tooltip('查看 '+label+' 的属性与效果。')+'>'+art(kind)+'<span>'+label+
    '<small><span class="sr-only">攻击 </span>'+sword+formatStat(attack)+'　<span class="sr-only">生命 </span>'+
    heart+formatStat(shownHealth)+(armor?' · 护甲 '+formatStat(armor):'')+'</small></span>'+
    (tag?tagBadge(tag):'')+'</button>';
}

function alliedRoster(run:Run){
  return run.roster.map(unit=>{
    const {attack,health}=unitStats(unit);
    return rosterButton(unit,attack,health,unit.startingArmor,true);
  }).join('');
}

function enemyRoster(run:Run){
  const mirror=mirrorLineup(run);
  const encounter=encounters[run.stage];
  const roster=mirror?[...mirror.starters,...mirror.reserves].map(({kind,atk,hp,armor,tag})=>
    ({kind,attack:atk,health:hp,armor,tag:normalizeAppliedTag(tag)}),
  ):encounter.units.map(kind=>({kind,attack:units[kind].atk+encounter.attack,health:units[kind].hp+encounter.health,armor:0}));
  const unitsWithIds=roster.map((unit,index)=>({...unit,id:'1-'+index}));
  assignEnemyNames(unitsWithIds);
  return unitsWithIds.map(unit=>rosterButton(unit,unit.attack,unit.health,unit.armor,false,mirror?.undeadAura)).join('');
}

function spellInventory(run:Run){
  const loaded=run.shop.openingSpells.length;
  if(!run.spells.length&&!loaded&&!run.demonPactStrength)return '';
  const groups=new Map<string,{spell:SpellInstance;count:number}>();
  for(const spell of run.spells){
    const key=spell.kind==='demonPact'?spell.kind+':'+spell.strength:spell.kind;
    const group=groups.get(key);
    if(group)group.count++;
    else groups.set(key,{spell,count:1});
  }
  const cards=[...groups.values()].map(({spell,count})=>{
    const {kind}=spell;
    return '<button class="roster-unit" data-spell="'+kind+'"'+
      (kind==='demonPact'?' data-spell-strength="'+spell.strength+'"':'')+tooltip(spells[kind].name+'。'+spells[kind].text)+'>'+
      spellArt(kind)+'<span>'+spells[kind].name+
      (kind==='demonPact'?'<small>强度 '+spell.strength+'</small>':'')+'</span><b>×'+count+'</b></button>';
  }).join('');
  const strength=run.demonPactStrength?' · 契约强度 '+run.demonPactStrength:'';
  return '<div class="spell-inventory"><h4>法术'+strength+'</h4><div class="roster">'+cards+
    (loaded?'<span class="loaded-spell" data-tooltip="已装填的火球在开战时自动释放。">'+
      spellArt('fireball')+'已装填 ×'+loaded+'</span>':'')+'</div></div>';
}

type HandCardState={
  grade?:number;disabled?:boolean;count?:number;frozen?:boolean;stats?:{attack:number;health:number};
  effect?:{id:string;text:string};unitTitle?:{kindName:string;personalName:string};
};

function handEffectText(text:string,live:boolean){
  if(live)return text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replace(/激活时|死亡时|招募时|被献祭时|充能 ?\d+|每当|回合开始时|回合结束时|[+]?\d+[/%+\d]*|召唤|随机|获得|提升|永久|献祭|搜寻|相邻|所有|标签|进化|法术/g,'<strong>$&</strong>');

  return text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replace(/^(激活时|死亡时|回合开始时|回合结束时|释放法术时|被移除时|被消灭时|被贴上标签时)(?=，)/gm,'<strong>$1</strong>')
    .replace(/\+\d+\/\+\d+/g,'<strong class="hand-gain">$&</strong>');
}

function handCard(title:string,kind:string,price:number|null,portrait:string,caption:string,action:string,
  details:string,{grade,disabled=false,count=0,frozen=false,stats,effect,unitTitle}:HandCardState={}){
  const live=document.body.hasAttribute('data-game');
  const rank=live&&grade?'<b class="card-grade">'+['','I','II','III','IV'][grade]+'</b>':'';
  const ice=live&&frozen?'<b class="card-ice" aria-hidden="true">❄</b>':'';
  const description=title+(grade?'，'+grade+' 级':'')+(count?'，持有 '+count+' 枚':'，'+price+' 金币')+
    (caption?'，'+caption:'')+(frozen?'，已冻结':'');
  const describedBy=(count?'tag-help':'hand-help')+(effect?' '+effect.id:'');
  const statsLine=stats?'<span class="hand-stats" aria-hidden="true"><span>'+sword+stats.attack+
    '</span><span>'+heart+stats.health+'</span></span>':'';
  const heading=unitTitle?
    '<span>'+unitTitle.kindName+'</span><small>'+unitTitle.personalName+'</small>':title;
  const card='<article class="hand-card" data-card-type="'+kind+'"'+(frozen?' data-frozen':'')+'>';
  const cost=price===null?'':'<span class="hand-price">'+(count?'×'+count:coin+price)+'</span>';
  const face='<span class="hand-heading"><strong class="hand-name">'+heading+'</strong><span class="hand-values">'+statsLine+cost+'</span></span>'+
    '<span class="hand-portrait">'+portrait+rank+ice+'</span>'+
    (effect?'<span class="hand-effect"><span class="hand-effect-text" id="'+effect.id+'">'+handEffectText(effect.text,live)+'</span></span>':'');
  if(price===null)return card+'<span class="hand-face">'+face+'</span></article>';
  return card+'<button type="button" class="hand-face" '+action+' aria-pressed="false" aria-label="'+description+
    '" aria-describedby="'+describedBy+'"'+(disabled?' disabled':'')+'>'+face+
    '</button><button type="button" class="hand-info" '+details+' aria-label="查看 '+title+' 详情"'+
    tooltip('打开 '+title+' 的详情。')+'>'+
    '<span aria-hidden="true">详情</span></button></article>';
}

// The flat shop can still show a full, non-interactive face without WebGL.
export function flatBoardCard(run:Run,id:string){
  const slot=run.shop.board.find(s=>s?.id===id);
  if(!slot)return;
  const host=document.createElement('div');
  const effectId='board-effect';
  if(slot.type==='unit'){
    const unit=run.roster.find(u=>u.id===id);
    if(!unit)return;
    const {attack,health}=unitStats(unit),kind=unit.kind;
    const text=unitEffectText(kind,{otherHumans:countHumans(run.roster,unit),spellCasts:run.spellCasts,
      sacrifices:run.sacrifices,necromancerSacrifices:unit.necromancerSacrifices,
      spellbladeActivations:unit.spellbladeActivations,fleshImpTagCopied:unit.fleshImpTagCopyStage===run.stage});
    host.innerHTML=handCard(units[kind].name,'unit',null,art(kind),'','','',{
      grade:unitGrade(kind),stats:{attack,health:scaledHealth(health)},effect:{id:effectId,text:text||'无额外效果'}});
  }else{
    const spell=spells[slot.kind];
    const title=spell.name+(slot.kind==='demonPact'?' ×'+slot.strength:'');
    host.innerHTML=handCard(title,'spell',null,spellArt(slot.kind),'','','',{
      grade:spell.grade,effect:{id:effectId,text:spell.text}});
  }
  const card=host.firstElementChild as HTMLElement;
  composeCard(card,liveFace);
  return card;
}

const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const offerCardSelector='.hand-card:has([data-hand-offer])';

function dealOffers(hand:HTMLElement,refreshing:boolean){
  if(reducedMotion.matches||typeof hand.animate!=='function')return;
  const cards=hand.querySelectorAll<HTMLElement>(offerCardSelector+':not([data-frozen])');
  cards.forEach((card,index)=>{
    card.animate([
      {transform:refreshing?'translate(9px, 5px)':'translateY(5px)',opacity:refreshing ? .44 : .24},
      {transform:'translate(0, 0)',opacity:1},
    ],{duration:185,delay:refreshing?35+index*24:0,fill:'backwards',easing:'cubic-bezier(.23,.74,.31,1)'});
  });
}

function clearOffers(hand:HTMLElement,outgoing:HTMLElement,refreshing:boolean){
  outgoing.replaceChildren();
  if(!refreshing||reducedMotion.matches||typeof hand.animate!=='function')return;
  const cards=[...hand.querySelectorAll<HTMLElement>(offerCardSelector)].map(card=>({
    card,left:card.offsetLeft,top:card.offsetTop,width:card.offsetWidth,height:card.offsetHeight,
  }));
  for(const {card,left,top,width,height} of cards){
    Object.assign(card.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px'});
    card.querySelector('.hand-effect-text')?.removeAttribute('id');
    outgoing.append(card);
    card.animate([
      {transform:'translate(0, 0)',opacity:.8},
      {transform:'translate(-12px, 11px)',opacity:0},
    ],{duration:135,easing:'ease-in'}).onfinish=()=>card.remove();
  }
}

type HandPaintMode='normal'|'deal'|'refresh'|'freeze';

function paintHand(root:HTMLElement,run:Run,mode:HandPaintMode,frozenSlots:number[]){
  const hand=root.querySelector<HTMLElement>('#shop-hand')!;
  const outgoing=root.querySelector<HTMLElement>('.hand-outgoing')!;
  const tags=tagIds.flatMap(tag=>{
    const count=tagCount(run.tagInventory,tag);
    if(!count)return [];
    const definition=magicTags[tag];
    return handCard(definition.name,'held-tag',0,tagArt(tag),'',
      'data-hand-tag="'+tag+'"','data-tag-info="'+tag+'"',{count,effect:{id:'held-effect-'+tag,text:definition.text}});
  });
  const offers=run.shop.offers.flatMap((offer,index)=>{
    if(offer.sold)return [];
    const action='data-hand-offer="'+index+'"';
    const state={disabled:run.gold<offer.price,frozen:frozenSlots.includes(index)};
    const id='offer-effect-'+index;
    if(offer.type==='tag'){
      const definition=magicTags[offer.tag];
      return handCard(offer.title,'tag',offer.price,tagArt(offer.tag),definition.grade+' 级标签',
        action+' data-hand-tag="'+offer.tag+'"','data-tag-info="'+offer.tag+'"',
        {...state,effect:{id,text:definition.text}});
    }
    if(offer.type==='spell'){
      const definition=spells[offer.spell];
      return handCard(offer.title,'spell',offer.price,spellArt(offer.spell),definition.grade+' 级法术',
        action,'data-spell="'+offer.spell+'"',{...state,effect:{id,text:definition.text}});
    }
    const kind=offer.kinds[0],unit=units[kind];
    const attack=unit.atk,health=scaledHealth(unit.hp);
    const {name,label}=unitNames({kind,personalName:offer.identity?.personalName});
    return handCard(label,'unit',offer.price,art(kind),
      attack+' 攻击，'+health+' 生命',action,'data-kind="'+kind+'" data-detail-offer="'+index+'"',{
        ...state,grade:unitGrade(kind),unitTitle:offer.identity?{kindName:unit.name,personalName:name}:undefined,stats:{attack,health},effect:{id,text:unitEffectText(kind,{otherHumans:countHumans(run.roster),spellCasts:run.spellCasts,sacrifices:run.sacrifices})||'无额外效果'},
      });
  });
  const refreshing=mode==='refresh'&&!root.hasAttribute('data-table');
  clearOffers(hand,outgoing,refreshing);
  hand.innerHTML=tags.join('')+offers.join('');
  const cards=hand.querySelectorAll<HTMLElement>('.hand-card');
  const live=document.body.hasAttribute('data-game');
  hand.style.setProperty('--fan-slots',String(Math.max(live?2:4,cards.length)));
  if(!cards.length)hand.closest('.shop')?.removeAttribute('data-hand-collapsed');
  root.querySelector('#hand-title')!.textContent=tags.length?'手牌':offers.length?'商店':'商品已售出';
  const middle=(cards.length-1)/2;
  cards.forEach((card,index)=>{
    if(live)composeCard(card,liveFace);
    if(live&&card.dataset.cardType!=='held-tag')renderPrice(card,livePrice);
    const arc=(index-middle)/Math.max(1,middle);
    card.style.setProperty('--card-tilt',(arc*(live?liveFace.angle:8))+'deg');
    card.style.setProperty('--card-rise',((live?liveFace.rise:1.3)*(1-arc*arc))+'dvh');
  });
  if(live)measureHand(hand);
  if(mode==='freeze'){
    for(const card of hand.querySelectorAll('.hand-card[data-frozen]'))card.classList.add('hand-frost-in');
  }
  if(mode==='deal'||refreshing)dealOffers(hand,refreshing);
}

export function shopRoster(run:Run){
  const roundEnd=run.pendingRecruits.filter(unit=>unit.atRoundEnd).length;
  const waiting=run.pendingRecruits.length-roundEnd;
  return (run.roster.length?'<div class="roster">'+alliedRoster(run)+'</div>':'<p class="muted">暂无单位</p>')+
    (waiting?'<p class="muted">'+waiting+' 名将在下次转动轮盘或开战时入队。</p>':'')+
    (roundEnd?'<p class="muted">'+roundEnd+' 名复制将在回合结束时入队。</p>':'')+spellInventory(run)+lineupExport;
}

export function paintShopGold(root:HTMLElement,amount:number){
  const value=root.querySelector<HTMLElement>('#shop-gold')!;
  const balance=formatStat(amount);
  if(value.textContent===balance)return;
  value.textContent=balance;
  value.style.setProperty('--gold-digits',String(balance.length));
}

export function showShopSpend(root:HTMLElement,amount:number){
  const pop=document.createElement('span');
  pop.className='shop-spend-pop';
  pop.innerHTML=coin+'−'+amount;
  pop.addEventListener('animationend',()=>pop.remove(),{once:true});
  root.querySelector('.shop-spend')!.replaceChildren(pop);
}

export function paintShopFight(root:HTMLElement,run:Run,spinning=false){
  const ready=canStartBattle(run);
  const stranded=!ready&&!run.shop.offers.some(offer=>
    offer.type==='unit'&&!offer.sold&&offer.price<=run.gold)&&run.gold<=REFRESH_COST;
  const fight=root.querySelector<HTMLButtonElement>('[data-act="fight"]')!;
  const state=fight.dataset.fightStage;
  fight.disabled=spinning||!ready;
  fight.hidden=stranded;
  fight.classList.toggle('fight-cued',!fight.disabled&&!state&&!hasShopAction(run));
  fight.querySelector('small')!.textContent=state==='matching'?'匹配中…':state==='countdown'?
    '准备中…':ready?'第'+(run.stage+1)+'战':'先招募单位';
  fight.dataset.tooltip=state?'取消本次开战，继续备战。':'结束备战，由当前阵容自动迎战。';
  const reset=root.querySelector<HTMLButtonElement>('[data-act="reset"]')!;
  reset.hidden=!stranded;
  reset.disabled=spinning;
}

export function paintShopControls(root:HTMLElement,run:Run,mode:HandPaintMode|'spinning'='normal'){
  const spinning=mode==='spinning';
  const frozenSlots=frozenShopSlots(run);
  paintShopGold(root,run.gold);
  root.querySelector<HTMLButtonElement>('[data-act="refresh"]')!.disabled=spinning||!canRefreshShop(run);
  const freeze=root.querySelector<HTMLButtonElement>('[data-act="freeze"]')!;
  freeze.disabled=spinning||run.shop.offers.every(offer=>offer.sold);
  const frozen=frozenSlots.length>0;
  freeze.setAttribute('aria-pressed',String(frozen));
  freeze.setAttribute('aria-label',frozen?'解冻商品':'冻结商品');
  freeze.dataset.tooltip=frozen?'解除冻结，恢复正常刷新商品。':'把当前未售出的商品保留到下回合首次刷新。';
  freeze.querySelector('.shop-tool-caption')!.textContent=frozen?'已冻结':'冻结';
  if(spinning){
    for(const face of root.querySelectorAll<HTMLButtonElement>('.hand-face'))face.disabled=true;
  }else paintHand(root,run,mode,frozenSlots);

  const count=run.roster.length;
  const recruitsWaiting=run.pendingRecruits.filter(unit=>!unit.atRoundEnd).length;
  paintShopFight(root,run,spinning);
  root.querySelector('#roster-count')!.textContent=String(count);

  const symbols=count+recruitsWaiting+run.spells.length;
  const cost=spinCost(run.shop.paidSpins);
  const spin=root.querySelector<HTMLButtonElement>('[data-act="spin"]')!;
  spin.disabled=spinning||!canSpin(run);
  spin.hidden=spinning;
  spin.setAttribute('aria-label','转动，'+cost+' 金币');
  spin.innerHTML='<span>转动</span><span class="offer-cost" aria-hidden="true" style="--cost-digits:'+
    String(cost).length+'">'+cost+'</span>';
  root.querySelector<HTMLButtonElement>('[data-act="skip-spin"]')!.hidden=!spinning;
  root.querySelector('#wheel-status')!.textContent=symbols===0?'招募单位或购买法术后可转动轮盘。':
    run.gold<cost?'还差 '+(cost-run.gold)+' 金。':'';
}

export function paintSpinSummary(root:HTMLElement,run:Run){
  const spin=run.shop.lastSpin;
  root.querySelector('#spin-event')!.textContent=spin?(spin.events.at(-1)?.text??'本次未触发联动。'):'';
  const details=root.querySelector<HTMLDetailsElement>('#spin-summary')!;
  details.hidden=!spin?.events.length;
  details.querySelector('ol')!.replaceChildren(...(spin?.events??[]).map(event=>{
    const line=document.createElement('li');
    line.textContent=event.text;
    return line;
  }));
}

export function paintShopBoard(root:HTMLElement,run:Run){
  renderReels(root.querySelector('#reels')!,wheelFrame(run.shop.board,run.roster,[...shopReservations(run).keys()]));
}

export function paintShopOpponent(root:HTMLElement,run:Run){
  const title=root.querySelector('#shop-enemy-name'),roster=root.querySelector('#shop-enemy');
  if(title&&roster){
    title.textContent=opponentName(run);
    roster.innerHTML=enemyRoster(run);
  }
}

export function renderShop(root:HTMLElement,run:Run){
  const balance=formatStat(run.gold);
  root.innerHTML=header(run,'shop')+'<section class="shop" aria-label="备战"><div class="shop-floor">'+
    '<aside class="wall-stock"><section aria-labelledby="relic-title">'+
    '<h2 id="relic-title">遗物</h2><div class="relic-slots" aria-label="遗物展示预留" data-tooltip="这里用于展示远征中获得的遗物。">'+
    '<span aria-hidden="true"></span>'.repeat(4)+'</div></section>'+
    '<div class="shop-details"><details name="shop-report"><summary data-tooltip="提前查看下一战对手的阵容。">下战对手 <small id="shop-enemy-name"></small>'+
    '</summary><div class="shop-detail-body"><div class="roster enemy" id="shop-enemy"></div></div></details>'+
    '<details name="shop-report" id="spin-summary" hidden><summary data-tooltip="查看上一次转动轮盘时触发的效果。">转动记录</summary>'+
    '<div class="shop-detail-body"><ol></ol></div></details></div></aside>'+
    '<section class="reel-panel" id="wheel-panel" aria-label="4×4 商店轮盘">'+
    '<div id="reels" class="wheel-board" tabindex="-1" role="group" aria-label="轮盘棋格"></div>'+
    '<p id="hand-pick-hint" role="status" aria-atomic="true"></p></section>'+
    '<div class="shop-rail">'+
    '<div class="shop-actions" role="group" aria-label="回合操作">'+
    '<div class="spin-controls"><button class="spin-button" data-act="spin" aria-describedby="wheel-status"'+
    ' data-tooltip="转动轮盘，从队伍与待用法术中抽取，触发满足条件的效果。"></button>'+
    '<button class="spin-button" data-act="skip-spin" data-tooltip="立即显示本次转动的结算结果。" hidden>跳过动画</button>'+
    '<small id="wheel-status" class="sr-only"></small></div>'+
    '<button class="fight-button" data-act="fight"><span>开战</span><small></small></button>'+
    '<button class="fight-button" data-act="reset" data-tooltip="结束本次远征，开始新一局。" hidden>'+
    '<span>重新开局</span><small>金币不足以招募</small></button></div>'+
    '<p id="spin-event" class="spin-event" role="status"></p></div></div>'+
    '<aside class="shop-purse" aria-label="金币余额"><span class="shop-balance" role="status" aria-atomic="true" tabindex="0"'+
    ' data-tooltip="当前持有的金币可用于招募、购买、刷新或转动轮盘。开战时余款清空。">'+
    '<strong id="shop-gold" style="--gold-digits:'+balance.length+'">'+balance+'</strong><small>金</small></span>'+
    '<div class="shop-spend" aria-hidden="true"></div></aside>'+
    '<section class="hand-tray" aria-label="手牌">'+
    '<div class="hand-outgoing" inert aria-hidden="true"></div>'+
    '<div id="shop-hand" role="group" aria-labelledby="hand-title"></div>'+
    '<p id="tag-help" class="sr-only">拖到棋子上使用</p>'+
    '<p id="hand-help" class="sr-only">拖棋子到轮盘任意位置招募，标签拖到目标棋子上。</p></section>'+
    '<div class="hand-dock"><span id="hand-title">商店</span></div>'+
    '<button type="button" class="hand-reopen" aria-label="展开手牌" aria-controls="shop-hand" aria-expanded="false"'+
    ' data-tooltip="展开手牌，查看可购买的商品和已持有的标签。"></button>'+
    '<div class="shelf-actions" role="group" aria-label="商品操作">'+
    '<button type="button" class="shop-tool refresh" data-act="refresh" aria-label="刷新商品，'+REFRESH_COST+' 金币"'+
    ' data-tooltip="花费 '+REFRESH_COST+' 金币，更换一批商店商品。">'+
    '<span class="shop-tool-cost" aria-hidden="true">'+REFRESH_COST+'</span>'+
    '<span class="shop-tool-caption">刷新</span></button>'+
    '<button type="button" class="shop-tool freeze" data-act="freeze" aria-label="冻结商品" aria-pressed="false">'+
    '<span class="shop-tool-caption">冻结</span></button></div></section>';
  paintShopBoard(root,run);
  paintShopOpponent(root,run);
  paintShopControls(root,run,'deal');
  paintSpinSummary(root,run);
}
