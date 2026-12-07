import {encounters,REFRESH_COST,spells,units,type Kind} from '../data.ts';
import {canStartBattle,type Run} from '../engine.ts';
import {scaledHealth} from '../health.ts';
import {magicTags,normalizeAppliedTag,tagCount,tagIds,type AppliedTag} from '../magic-tags.ts';
import {mirrorLineup,opponentName} from '../mirror-lineups.ts';
import {unitStats,wheelFrame,type SpellInstance,type UnitInstance} from '../shop/model.ts';
import {canRefreshShop,canSpin,frozenShopSlots,hasShopAction,spinCost} from '../shop/rules.ts';
import {art,coin,header,heart,lineupExport,spellArt,sword,tagArt,tagBadge} from './common.ts';
import {renderReels} from './reels.ts';
import './shop.css';

function rosterButton(kind:Kind,attack:number,health:number,count:number,id?:string,armor=0,tag?:AppliedTag){
  const shownHealth=scaledHealth(health);
  return '<button class="roster-unit" data-kind="'+kind+'" data-attack="'+attack+'" data-health="'+shownHealth+
    '"'+(id?' data-unit-id="'+id+'"':'')+'>'+art(kind)+'<span>'+units[kind].name+
    '<small><span class="sr-only">攻击 </span>'+sword+attack+'　<span class="sr-only">生命 </span>'+
    heart+shownHealth+(armor?' · 护甲 '+armor:'')+'</small></span>'+
    (count>1?'<b>×'+count+'</b>':'')+(tag?tagBadge(tag):'')+'</button>';
}

function alliedRoster(run:Run){
  const groups=new Map<string,{unit:UnitInstance;count:number}>();
  for(const unit of run.roster){
    const {attack,health}=unitStats(unit);
    const key=[unit.kind,attack,health,unit.startingArmor,unit.tag].join(':');
    const group=groups.get(key);
    if(group)group.count++;
    else groups.set(key,{unit,count:1});
  }
  return [...groups.values()].map(({unit,count})=>{
    const {attack,health}=unitStats(unit);
    return rosterButton(unit.kind,attack,health,count,unit.id,unit.startingArmor,unit.tag);
  }).join('');
}

function enemyRoster(run:Run){
  const mirror=mirrorLineup(run);
  if(mirror)return [...mirror.starters,...mirror.reserves].map(unit=>
    rosterButton(unit.kind,unit.atk,unit.hp,1,undefined,unit.armor,normalizeAppliedTag(unit.tag)),
  ).join('');
  const encounter=encounters[run.stage];
  const counts=new Map<Kind,number>();
  for(const kind of encounter.units)counts.set(kind,(counts.get(kind)??0)+1);
  return [...counts].map(([kind,count])=>rosterButton(
    kind,units[kind].atk+encounter.attack,units[kind].hp+encounter.health,count,
  )).join('');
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
      (kind==='demonPact'?' data-spell-strength="'+spell.strength+'"':'')+'>'+spellArt(kind)+'<span>'+spells[kind].name+
      (kind==='demonPact'?'<small>强度 '+spell.strength+'</small>':'')+'</span><b>×'+count+'</b></button>';
  }).join('');
  const strength=run.demonPactStrength?' · 契约强度 '+run.demonPactStrength:'';
  return '<div class="spell-inventory"><h4>法术'+strength+'</h4><div class="roster">'+cards+
    (loaded?'<span class="loaded-spell">'+spellArt('fireball')+'已装填 ×'+loaded+'</span>':'')+'</div></div>';
}

function handCard(title:string,kind:string,price:number,portrait:string,caption:string,action:string,
  details:string,{disabled=false,count=0,frozen=false}={}){
  const description=title+'，'+price+' 金币'+(count?'，持有 '+count+' 枚':'')+(frozen?'，已冻结':'');
  return '<article class="hand-card" data-card-type="'+kind+'"'+(frozen?' data-frozen':'')+'>'+
    '<button type="button" class="hand-face" '+action+' aria-pressed="false" aria-label="'+description+
    '" aria-describedby="hand-help"'+(disabled?' disabled':'')+'>'+
    '<span class="hand-price offer-cost">'+coin+price+'</span>'+
    '<span class="hand-portrait">'+portrait+'</span><strong class="hand-name">'+title+'</strong>'+
    '<span class="hand-caption">'+caption+'</span></button>'+
    '<button type="button" class="hand-info" '+details+' aria-label="查看 '+title+' 详情"><span aria-hidden="true">i</span></button></article>';
}

const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');

function dealOffers(hand:HTMLElement){
  if(reducedMotion.matches||typeof hand.animate!=='function')return;
  const bounds=hand.getBoundingClientRect();
  const center=bounds.left+bounds.width/2;
  const cards=[...hand.querySelectorAll<HTMLElement>('.hand-card:not([data-card-type="held-tag"]):not([data-frozen])')];
  const offsets=cards.map(card=>{
    const rect=card.getBoundingClientRect();
    return center-rect.left-rect.width/2;
  });
  cards.forEach((card,index)=>{
    const offset=offsets[index];
    card.animate([
      {transform:'translateX('+offset+'px) scale(.90)',opacity:.24},
      {transform:'translateX('+(-offset*.06)+'px) scale(1.02)',opacity:1,offset:.83},
      {transform:'translateX(0) scale(1)',opacity:1},
    ],{duration:185,easing:'cubic-bezier(.23,.74,.31,1)'});
  });
}

type HandPaintMode='normal'|'deal'|'refresh';

function paintHand(root:HTMLElement,run:Run,mode:HandPaintMode,frozenSlots:number[]){
  const hand=root.querySelector<HTMLElement>('#shop-hand')!;
  const tags=tagIds.flatMap(tag=>{
    const count=tagCount(run.tagInventory,tag);
    if(!count)return [];
    return handCard(magicTags[tag].name,'held-tag',0,tagArt(tag),'标签 ×'+count,
      'data-hand-tag="'+tag+'"','data-tag-info="'+tag+'"',{count});
  });
  const offers=run.shop.offers.flatMap((offer,index)=>{
    if(offer.sold)return [];
    const action='data-hand-offer="'+index+'"';
    const state={disabled:run.gold<offer.price,frozen:frozenSlots.includes(index)};
    if(offer.type==='tag')return handCard(offer.title,'tag',offer.price,tagArt(offer.tag),
      magicTags[offer.tag].grade+' 级标签',action+' data-hand-tag="'+offer.tag+'"','data-tag-info="'+offer.tag+'"',state);
    if(offer.type==='spell')return handCard(offer.title,'spell',offer.price,spellArt(offer.spell),
      spells[offer.spell].grade+' 级法术',action,'data-spell="'+offer.spell+'"',state);
    const kind=offer.kinds[0],unit=units[kind];
    return handCard(offer.title,'unit',offer.price,art(kind),
      '<span>'+sword+unit.atk+'</span><span class="offer-health">'+heart+scaledHealth(unit.hp)+'</span>',
      action,'data-kind="'+kind+'"',state);
  });
  const total=offers.length+tags.length;
  hand.toggleAttribute('data-stacked',total>4);
  hand.style.setProperty('--hand-steps',String(total-1));
  if(mode==='refresh'){
    for(const card of [...hand.children]){
      if(!card.matches('[data-card-type="held-tag"]'))card.remove();
    }
    hand.insertAdjacentHTML('afterbegin',offers.join(''));
  }else hand.innerHTML=offers.join('')+tags.join('')||'<p class="hand-empty">刷新可补充商品。</p>';
  if(mode!=='normal')dealOffers(hand);
  const hasTags=tags.length>0||run.shop.offers.some(offer=>offer.type==='tag'&&!offer.sold);
  root.querySelector('#hand-help')!.textContent=hasTags?'标签拖向棋子 · 其余拖进轮盘':'拖商品到轮盘购买';
}

export function shopRoster(run:Run){
  const roundEnd=run.pendingRecruits.filter(unit=>unit.atRoundEnd).length;
  const waiting=run.pendingRecruits.length-roundEnd;
  return (run.roster.length?'<div class="roster">'+alliedRoster(run)+'</div>':'<p class="muted">暂无单位</p>')+
    (waiting?'<p class="muted">'+waiting+' 名将在下次摇盘或开战时入队。</p>':'')+
    (roundEnd?'<p class="muted">'+roundEnd+' 名复制将在回合结束时入队。</p>':'')+spellInventory(run)+lineupExport;
}

export function paintShopControls(root:HTMLElement,run:Run,mode:HandPaintMode|'spinning'='normal'){
  const spinning=mode==='spinning';
  const frozenSlots=frozenShopSlots(run);
  root.querySelector('#shop-gold')!.textContent=String(run.gold);
  root.querySelector<HTMLButtonElement>('[data-act="refresh"]')!.disabled=spinning||!canRefreshShop(run);
  const freeze=root.querySelector<HTMLButtonElement>('[data-act="freeze"]')!;
  freeze.disabled=spinning||run.shop.offers.every(offer=>offer.sold);
  freeze.setAttribute('aria-pressed',String(frozenSlots.length>0));
  freeze.textContent=frozenSlots.length?'解冻':'冻结';
  if(spinning){
    for(const face of root.querySelectorAll<HTMLButtonElement>('.hand-face'))face.disabled=true;
  }else paintHand(root,run,mode,frozenSlots);

  const count=run.roster.length;
  const ready=canStartBattle(run);
  const recruitsWaiting=run.pendingRecruits.filter(unit=>!unit.atRoundEnd).length;
  const stranded=!ready&&!run.shop.offers.some(offer=>
    offer.type==='unit'&&!offer.sold&&offer.price<=run.gold)&&run.gold<=REFRESH_COST;
  const fight=root.querySelector<HTMLButtonElement>('[data-act="fight"]')!;
  const matching=fight.getAttribute('aria-busy')==='true';
  fight.disabled=spinning||!ready||matching;
  fight.hidden=stranded;
  fight.classList.toggle('fight-cued',!fight.disabled&&!hasShopAction(run));
  fight.innerHTML='<span>开战</span><small>'+(matching?'匹配中…':ready?'第 '+(run.stage+1)+' 战':'先招募单位')+'</small>';
  const reset=root.querySelector<HTMLButtonElement>('[data-act="reset"]')!;
  reset.hidden=!stranded;
  reset.disabled=spinning;
  root.querySelector('#roster-count')!.textContent=String(count);

  const symbols=count+recruitsWaiting+run.spells.length;
  const cost=spinCost(run.shop.paidSpins);
  const spin=root.querySelector<HTMLButtonElement>('[data-act="spin"]')!;
  spin.disabled=spinning||!canSpin(run);
  spin.hidden=spinning;
  spin.setAttribute('aria-label','摇盘，'+cost+' 金币');
  spin.innerHTML='<span>摇盘</span><span class="offer-cost" aria-hidden="true">'+coin+cost+'</span>';
  root.querySelector<HTMLButtonElement>('[data-act="skip-spin"]')!.hidden=!spinning;
  root.querySelector('#wheel-status')!.textContent=symbols===0?'招募单位或购买法术后可摇盘。':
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
  renderReels(root.querySelector('#reels')!,wheelFrame(run.shop.board,run.roster));
}

export function paintShopOpponent(root:HTMLElement,run:Run){
  const title=root.querySelector('#shop-enemy-name'),roster=root.querySelector('#shop-enemy');
  if(title&&roster){
    title.textContent=opponentName(run);
    roster.innerHTML=enemyRoster(run);
  }
}

export function renderShop(root:HTMLElement,run:Run){
  root.innerHTML=header(run,'shop')+'<section class="shop" aria-label="商店"><div class="shop-floor">'+
    '<div class="shop-stage">'+
    '<section class="reel-panel" id="wheel-panel" aria-label="4×4 商店轮盘">'+
    '<div id="reels" class="wheel-board" tabindex="-1" role="group" aria-label="轮盘棋格"></div></section>'+
    '<div class="shop-actions" role="group" aria-label="回合操作">'+
    '<div class="spin-controls"><button class="gold spin-button" data-act="spin" aria-describedby="wheel-status"></button>'+
    '<button class="spin-button skip-button" data-act="skip-spin" hidden>跳过动画</button>'+
    '<small id="wheel-status" class="sr-only"></small></div>'+
    '<button class="primary fight-button" data-act="fight"></button>'+
    '<button class="primary fight-button" data-act="reset" hidden><span>重新开局</span><small>金币不足以招募</small></button></div>'+
    '<p id="spin-event" class="spin-event" role="status"></p></div>'+
    '<section class="shelf-panel" aria-labelledby="shop-offers-title">'+
    '<div class="shelf-heading"><div><h2 id="shop-offers-title">手牌</h2>'+
    '<p id="hand-help"></p></div>'+
    '<div class="shelf-actions"><button type="button" class="freeze" data-act="freeze" aria-label="冻结商品" '+
    'title="将当前商品保留到下回合首次刷新">冻结</button>'+
    '<button type="button" class="refresh" data-act="refresh"><span>刷新商品</span>'+
    '<span class="offer-cost">'+coin+REFRESH_COST+' 金</span></button></div></div>'+
    '<div class="shop-hand" id="shop-hand"></div></section></div>'+
    '<div class="shop-details"><details><summary>下战对手 <small id="shop-enemy-name"></small>'+
    '</summary><div class="roster enemy" id="shop-enemy"></div></details>'+
    '<details id="spin-summary" hidden><summary>停盘记录</summary><ol></ol></details></div></section>';
  paintShopBoard(root,run);
  paintShopOpponent(root,run);
  paintShopControls(root,run,'deal');
  paintSpinSummary(root,run);
}
