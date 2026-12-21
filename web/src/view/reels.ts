import {liveWheel} from './selection.ts';
import {playSound} from '../audio/mixer.ts';
import {chargeLimit,spells,units,type Kind} from '../data.ts';
import {scaledHealth,formatStat as displayStat} from '../health.ts';
import {magicTags} from '../magic-tags.ts';
import type {ShopEvent,ShopFrame,ShopSlot,ShopSpinResult,WheelStats} from '../shop/model.ts';
import {WHEEL_WIDTH} from '../shop/wheel.ts';
import {afterNextPaint} from '../timing.ts';
import {art,heart,spellArt,sword,tagArt,tagBadge} from './common.ts';
import {tooltip} from './tooltip.ts';

// The workshop uses the same event player as the game. Omitted settings are live defaults.
type SpinPreview={
  duration:number;orbit:number;turns:number;reverse:boolean;zoom:number;
  roll:number;stagger:number;skipReels:boolean;
  phase:(animations:Animation[])=>void;
};
const stopTimes=Array.from({length:WHEEL_WIDTH},(_,i)=>liveWheel.roll+i*liveWheel.stagger);
const columns=Array.from({length:WHEEL_WIDTH},(_,column)=>
  Array.from({length:WHEEL_WIDTH},(_,row)=>row*WHEEL_WIDTH+column));
const empowerSheet=new Image();
empowerSheet.src=import.meta.env.BASE_URL+'art/fx-empower.png';
void empowerSheet.decode?.().catch(()=>{});

const unitLabel=(kind:Kind,stats:WheelStats)=>units[kind].name+'，攻击 '+displayStat(stats.attack)+'，生命 '+scaledHealth(stats.health)+
  (stats.undeadAura?'，尖啸幽魂光环 +'+stats.undeadAura:'')+
  (stats.charge===undefined?'':'，充能 '+stats.charge+'/'+chargeLimit(kind))+(stats.tag?'，'+magicTags[stats.tag].name+'标签':'');

function statStrip(kind:Kind,stats:WheelStats){
  const unit=units[kind];
  const attack=displayStat(stats.attack),health=displayStat(scaledHealth(stats.health));
  const width=(attack.length+health.length)*.66+1.9;
  return '<span class="wheel-stats" aria-hidden="true" style="--stat-width:'+width+'">'+
    '<span class="wheel-attack'+(stats.attack>unit.atk?' increased':'')+'"'+tooltip('攻击 '+displayStat(stats.attack)+(stats.undeadAura?'（含尖啸幽魂光环 +'+displayStat(stats.undeadAura)+'）':'')+'。决定普通攻击造成的基础伤害。')+'>'+
    sword+'<b>'+attack+'</b></span>'+
    '<span class="wheel-health'+(stats.health>unit.hp?' increased':'')+'"'+tooltip('生命 '+displayStat(scaledHealth(stats.health))+'。战斗中降至 0 时阵亡。')+'>'+
    heart+'<b>'+health+'</b></span></span>';
}

function unitPortrait(kind:Kind,animate:boolean){
  return '<span class="wheel-portrait">'+art(kind,'',animate)+'</span>';
}

function hourglass(charge:number,limit:number){
  const full=charge===limit;
  return '<span class="wheel-charge'+(full?' full':'')+'"'+tooltip('充能 '+charge+'/'+limit+'。充满后的下一次激活释放，随后归零。')+'>'+
    '<svg viewBox="0 0 10 14" aria-hidden="true"><path fill="currentColor" d="M0 0h10v2H9v2L6 7l3 3v2h1v2H0v-2h1v-2l3-3-3-3V2H0z"/>'+
    '<path fill="#492d32" d="M2 2h6L5 6zM2 12h6L5 8z"/></svg>'+charge+'</span>';
}

function symbol(slot:ShopSlot,stats:ShopFrame['stats'],locked=false){
  if(!slot)return '<span class="cell empty" role="img" aria-label="'+(locked?'锁定预留格':'空格')+'"'+(locked?
    tooltip('锁定预留格。贴有锁定标签的棋子被抽到时会回到这里。'):'')+'>'+
    (locked?tagArt('lock'):'')+'</span>';
  const unit=slot.type==='unit'?units[slot.kind]:undefined;
  const values=unit?(stats[slot.id]??{attack:unit.atk,health:unit.hp}):undefined;
  const strength=slot.kind==='demonPact'?slot.strength:undefined;
  const content=slot.type==='unit'?unitPortrait(slot.kind,true)+
    (values?.tag?tagBadge(values.tag):'')+
    (values?.undeadAura?'<span class="wheel-aura"'+tooltip('尖啸幽魂光环：攻击力 +'+displayStat(values.undeadAura)+'，已计入攻击。')+'>+'+displayStat(values.undeadAura)+'</span>':'')+
    (values?.charge!==undefined?hourglass(values.charge,chargeLimit(slot.kind)):'')+statStrip(slot.kind,values!):spellArt(slot.kind)+
    (strength===undefined?'':'<span class="wheel-spell-strength" aria-hidden="true">'+displayStat(strength)+'</span>');
  const detail=slot.type==='unit'?' data-kind="'+slot.kind+'" data-unit-id="'+slot.id+'"':' data-spell="'+slot.kind+'"';
  const label=slot.type==='unit'?unitLabel(slot.kind,values!):spells[slot.kind].name;
  return '<button type="button" class="cell '+slot.type+'" data-symbol="'+slot.id+'"'+detail+
    (strength===undefined?'':' data-spell-strength="'+strength+'"')+
    ' aria-label="'+label+(strength===undefined?'':'，强度 '+strength)+'"'+
    tooltip(slot.type==='unit'?label+'。点击查看详情。':spells[slot.kind].name+'。'+spells[slot.kind].text)+'>'+content+'</button>';
}

function rollingTile(slot:ShopSlot){
  const content=slot?.type==='unit'?unitPortrait(slot.kind,false):slot?.type==='spell'?spellArt(slot.kind):'';
  return '<div class="reel-slot"><span class="cell '+(slot?.type??'empty')+'">'+content+'</span></div>';
}

export function renderReels(host:HTMLElement,frame:ShopFrame){
  const locked=new Set(frame.lockedSlots);
  host.innerHTML=columns.map(column=>'<div class="reel">'+column.map(index=>
    '<div class="reel-slot" data-wheel-slot="'+index+'"'+(locked.has(index)?' data-locked-slot':'')+'>'+
    symbol(frame.board[index],frame.stats,locked.has(index))+'</div>').join('')+'</div>').join('');
}

async function waitForAnimations(animations:Animation[],signal:AbortSignal){
  const cancel=()=>{for(const animation of animations)animation.cancel();};
  if(signal.aborted)cancel();
  signal.addEventListener('abort',cancel,{once:true});
  try{await Promise.allSettled(animations.map(animation=>animation.finished));}
  finally{signal.removeEventListener('abort',cancel);}
}

async function playReels(host:HTMLElement,previous:ShopFrame,drawn:ShopFrame,signal:AbortSignal,preview?:SpinPreview){
  const pool=[...drawn.board,...previous.board].filter((slot):slot is NonNullable<ShopSlot>=>slot!==null);
  const fillerCount=16;
  const tiles=WHEEL_WIDTH*2+fillerCount,travel=100*(tiles-WHEEL_WIDTH)/tiles;
  host.innerHTML=columns.map((column,columnIndex)=>{
    const endTiles=(frame:ShopFrame)=>column.map(index=>rollingTile(frame.board[index])).join('');
    const filler=Array.from({length:fillerCount},(_,i)=>rollingTile(pool[(i*7+columnIndex*3)%pool.length]??null)).join('');
    return '<div class="reel rolling" aria-hidden="true"><div class="reel-strip" style="--tiles:'+tiles+'">'+
      endTiles(drawn)+filler+endTiles(previous)+'</div></div>';
  }).join('');
  const animations=[...host.querySelectorAll<HTMLElement>('.reel-strip')].map((strip,column)=>strip.animate([
    {transform:'translateY(-'+travel+'%)',offset:0,easing:'cubic-bezier(.42, 0, .72, .65)'},
    {transform:'translateY(-'+(travel*.91)+'%)',offset:.17},
    {transform:'translateY(-'+(travel*.09)+'%)',offset:.79,easing:'cubic-bezier(.14, .38, .32, 1)'},
    {transform:'translateY(0)',offset:1},
  ],{duration:preview?preview.roll+column*preview.stagger:stopTimes[column],fill:'both'}));
  preview?.phase(animations);
  playSound('roll',{signal});
  for(const [column,animation] of animations.entries()){
    void animation.finished.then(()=>{
      if(!signal.aborted)playSound('stop',{signal,gain:column===WHEEL_WIDTH-1 ? 1 : .72});
    },()=>{});
  }
  await waitForAnimations(animations,signal);
}

function updateStats(tile:HTMLElement,stats:WheelStats){
  const kind=tile.dataset.kind as Kind;
  const oldLabel=tile.querySelector<HTMLElement>('.wheel-stats');
  if(!oldLabel||!kind)return;
  oldLabel.outerHTML=statStrip(kind,stats);
  tile.setAttribute('aria-label',unitLabel(kind,stats));
  tile.dataset.tooltip=unitLabel(kind,stats)+'。点击查看详情。';
  return tile.querySelector<HTMLElement>('.wheel-stats')!;
}

function playBuff(tile:HTMLElement,stats?:WheelStats,preview?:SpinPreview){
  const duration=preview?.duration??liveWheel.duration;
  const label=stats?updateStats(tile,stats):tile.querySelector<HTMLElement>('.wheel-stats');
  if(!label)return [];
  const animations=[label.animate([
    {transform:'scale(1)'},
    {transform:'scale('+((preview?.zoom??liveWheel.zoom)/100)+')',offset:.35},
    {transform:'scale(1)'},
  ],{duration})];
  const frames=empowerSheet.naturalWidth/empowerSheet.naturalHeight;
  if(frames>1){
    const effect=document.createElement('span');
    effect.className='wheel-buff-fx';
    effect.setAttribute('aria-hidden','true');
    const sheet=document.createElement('img');
    sheet.src=empowerSheet.src;
    sheet.alt='';
    sheet.style.width=(frames*100)+'%';
    effect.append(sheet);
    tile.append(effect);
    animations.push(sheet.animate([{transform:'translateX(0)'},{transform:'translateX(-'+(100*(frames-1)/frames)+'%)'}],
      {duration,easing:'steps('+(frames-1)+',end)',fill:'both'}));
  }
  return animations;
}

function playLinkCue(animation:Animation,signal:AbortSignal,chain:number){
  // Wait for the first rendered frame of the buff itself, including arrival buffs.
  void animation.ready.then(()=>{
    if(signal.aborted)return;
    requestAnimationFrame(()=>{
      if(animation.playState==='running')playSound('link',{signal,rate:2**(Math.min(chain,3)/12)});
    });
  },()=>{});
}

function paintLinkChanges(host:HTMLElement,before:ShopFrame,after:ShopFrame,buffed?:ReadonlySet<string>){
  for(const container of host.querySelectorAll<HTMLElement>('[data-wheel-slot]')){
    const index=Number(container.dataset.wheelSlot);
    const previous=before.board[index],next=after.board[index];
    const oldStats=previous?.type==='unit'?before.stats[previous.id]:undefined;
    const stats=next?.type==='unit'?after.stats[next.id]:undefined;
    const locked=after.lockedSlots?.includes(index)??false;
    const lockChanged=locked!==container.hasAttribute('data-locked-slot');
    container.toggleAttribute('data-locked-slot',locked);
    const strengthChanged=previous?.kind==='demonPact'&&next?.kind==='demonPact'&&previous.strength!==next.strength;
    if(previous?.id!==next?.id||previous?.kind!==next?.kind||oldStats?.tag!==stats?.tag||oldStats?.charge!==stats?.charge||oldStats?.undeadAura!==stats?.undeadAura||strengthChanged||lockChanged){
      container.innerHTML=symbol(next,after.stats,locked);
    }else if(next&&stats&&!buffed?.has(next.id)&&(oldStats?.attack!==stats.attack||oldStats?.health!==stats.health)){
      updateStats(container.firstElementChild as HTMLElement,stats);
    }
  }
}

function clearLinkEffects(host:HTMLElement){
  for(const tile of host.querySelectorAll('.cell.lit'))tile.classList.remove('lit');
  for(const effect of host.querySelectorAll('.wheel-buff-fx'))effect.remove();
}

function orbitPiece(tile:HTMLElement,duration:number,leaving=false,preview?:SpinPreview){
  const sprite=tile.querySelector<HTMLElement>('.sprite');
  const turns=preview?.turns??liveWheel.turns,radius=preview?.orbit??liveWheel.orbit;
  const steps=8*Math.max(1,Math.ceil(turns));
  return sprite?.animate(Array.from({length:steps+1},(_,step)=>{
    const turn=step/steps*turns*(preview?.reverse?-1:1);
    return {
      transform:'translateX(-'+radius+'px) rotate('+turn+'turn) translateX('+radius+'px) rotate('+(-turn)+'turn)',
      opacity:leaving?1-step/steps:1,
    };
  }),{duration,fill:'both'});
}

async function playLink(host:HTMLElement,before:ShopFrame,event:ShopEvent,signal:AbortSignal,chain:number,preview?:SpinPreview){
  const {after}=event;
  const focus=new Set(event.focus),buffed=new Set(event.buffed);
  const nextSlots=new Map(after.board.flatMap(slot=>slot?[[slot.id,slot] as const]:[]));
  const animations:Animation[]=[];
  let cueScheduled=false;
  const addBuff=(phase:Animation[],tile:HTMLElement,stats?:WheelStats)=>{
    const effects=playBuff(tile,stats,preview);
    phase.push(...effects);
    if(!cueScheduled&&effects[0]){
      cueScheduled=true;
      playLinkCue(effects[0],signal,chain);
    }
  };
  for(const tile of host.querySelectorAll<HTMLElement>('[data-symbol]')){
    const id=tile.dataset.symbol!;
    const activating=id===event.source;
    if(!activating&&!focus.has(id)&&!buffed.has(id))continue;
    if(activating)tile.classList.add('lit');
    const next=nextSlots.get(id);
    const orbit=orbitPiece(tile,preview?.duration??liveWheel.duration,!next,preview);
    if(orbit)animations.push(orbit);
    if(buffed.has(id)&&next?.type==='unit'&&after.stats[id])addBuff(animations,tile,after.stats[id]);
  }
  preview?.phase(animations);
  await waitForAnimations(animations,signal);
  if(signal.aborted)return;
  for(const animation of animations)animation.cancel();
  clearLinkEffects(host);
  paintLinkChanges(host,before,after,buffed);

  const previous=new Map(before.board.flatMap(slot=>slot?[[slot.id,slot.kind] as const]:[]));
  const arrivals:Animation[]=[];
  for(const tile of host.querySelectorAll<HTMLElement>('[data-symbol]')){
    const id=tile.dataset.symbol!,next=nextSlots.get(id);
    if(!next||previous.get(id)===next.kind)continue;
    arrivals.push(tile.animate([
      {transform:'scale(.78)',opacity:.3},{transform:'scale(1)',opacity:1},
    ],{duration:180,easing:'ease-out'}));
    if(!previous.has(id)){
      if(focus.has(id)||buffed.has(id)){
        const orbit=orbitPiece(tile,180);
        if(orbit)arrivals.push(orbit);
      }
      if(buffed.has(id)&&after.stats[id])addBuff(arrivals,tile);
    }
  }
  await waitForAnimations(arrivals,signal);
  for(const animation of arrivals)animation.cancel();
  clearLinkEffects(host);
}

export async function playShopSpin(
  host:HTMLElement,previous:ShopFrame,result:ShopSpinResult,signal:AbortSignal,onEvent:(event:ShopEvent)=>void,preview?:SpinPreview,
){
  const settled={board:result.settled,stats:result.settledStats,lockedSlots:result.settledLocks};
  if(!signal.aborted&&(preview||!window.matchMedia('(prefers-reduced-motion: reduce)').matches)&&typeof host.animate==='function'){
    let frame:ShopFrame={board:result.drawn,stats:result.drawnStats,lockedSlots:result.drawnLocks};
    let chain=0;
    if(!preview?.skipReels)await playReels(host,previous,frame,signal,preview);
    if(!signal.aborted)renderReels(host,frame);
    for(const event of result.events){
      if(signal.aborted)break;
      onEvent(event);
      await playLink(host,frame,event,signal,chain,preview);
      if(event.buffed?.length)chain++;
      frame=event.after;
    }
    if(!signal.aborted){
      paintLinkChanges(host,frame,settled);
      return;
    }
  }
  if(preview&&signal.aborted)return;
  renderReels(host,settled);
  if(signal.aborted)return;
  await afterNextPaint();
  playSound('stop',{signal});
  if(result.events.some(event=>event.buffed?.length))playSound('link',{signal});
}
