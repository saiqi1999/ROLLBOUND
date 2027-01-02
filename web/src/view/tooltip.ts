import './tooltip.css';
import {fieldFrame} from '../tabletop/hand-frame.ts';
import plan from '../tabletop/plan.json';

const selector='[data-tooltip]';
const hoverDelay=220;
const holdDelay=400;
const moveTolerance=9;

export function tooltip(text:string){
  return ' data-tooltip="'+text.replaceAll('&','&amp;').replaceAll('"','&quot;')
    .replaceAll('<','&lt;').replaceAll('>','&gt;')+'"';
}

function tooltipTarget(target:EventTarget|null){
  const element=target instanceof Element?target.closest<HTMLElement>(selector):null;
  if(element?.closest('#app[data-table] :is([data-wheel-slot],.hand-card)'))return null;
  return element?.dataset.tooltip?element:null;
}

type Hold={anchor:HTMLElement;id:number;x:number;y:number;shown:boolean};

export function bindTooltips(boardCard:(id:string)=>HTMLElement|undefined){
  const tip=document.createElement('div');
  tip.id='game-tooltip';
  tip.className='game-tooltip';
  tip.setAttribute('role','tooltip');
  tip.hidden=true;
  document.body.append(tip);

  let active:HTMLElement|null=null;
  let activeText='';
  let timer=0;
  let hold:Hold|undefined;
  let released:HTMLElement|null=null;
  let hideReleased=0;
  const observer=new MutationObserver(()=>{
    if(!active?.isConnected||!active.getClientRects().length||!active.dataset.tooltip){
      dismiss();
    }else if(activeText!==active.dataset.tooltip)show(active);
  });

  function describedBy(anchor:HTMLElement,visible:boolean){
    const ids=(anchor.getAttribute('aria-describedby')??'').split(/\s+/).filter(id=>id&&id!==tip.id);
    if(visible)ids.push(tip.id);
    if(ids.length)anchor.setAttribute('aria-describedby',ids.join(' '));
    else anchor.removeAttribute('aria-describedby');
  }

  function dismiss(){
    window.clearTimeout(timer);
    observer.disconnect();
    if(active)describedBy(active,false);
    active=null;
    tip.hidden=true;
  }

  function show(anchor:HTMLElement){
    const text=anchor.dataset.tooltip;
    if(!text||!anchor.isConnected||!anchor.getClientRects().length)return false;
    if(active!==anchor)dismiss();
    const host=anchor.closest('dialog[open]')??document.fullscreenElement??document.body;
    if(tip.parentElement!==host)host.append(tip);
    activeText=text;
    const symbol=anchor.dataset.symbol;
    const card=symbol&&anchor.closest('#app:not([data-table],[data-hand-aiming]) #reels:not([aria-busy=true])')&&boardCard(symbol);
    if(symbol&&!card)return false;
    tip.classList.toggle('board-preview',!!card);
    const margin=8,gap=9;
    const bounds=anchor.getBoundingClientRect();
    const width=document.documentElement.clientWidth,height=window.innerHeight;
    tip.hidden=false;
    if(card){
      const {fieldHeight,fieldGap,fingerGap}=plan.table;
      const box=fieldFrame(width,height,bounds,fieldHeight,hold?Math.max(fieldGap,fingerGap):fieldGap);
      card.style.width=box.width+'px';
      card.style.height=box.height+'px';
      tip.replaceChildren(card);
      tip.style.left=box.left+'px';
      tip.style.top=box.top+'px';
    }else{
      tip.textContent=text;
      const {offsetWidth,offsetHeight}=tip;
      const left=bounds.left+(bounds.width-offsetWidth)/2;
      const above=bounds.top-offsetHeight-gap;
      const below=bounds.bottom+gap;
      const top=above>=margin||below+offsetHeight>height-margin?above:below;
      tip.style.left=Math.max(margin,Math.min(left,width-offsetWidth-margin))+'px';
      tip.style.top=Math.max(margin,Math.min(top,height-offsetHeight-margin))+'px';
    }
    active=anchor;
    describedBy(anchor,true);
    observer.observe(document.body,{subtree:true,childList:true,attributes:true,
      attributeFilter:['data-tooltip','hidden','open']});
    return true;
  }

  document.addEventListener('pointerover',event=>{
    if(event.pointerType!=='mouse'||event.buttons)return;
    const anchor=tooltipTarget(event.target);
    if(!anchor||anchor===tooltipTarget(event.relatedTarget))return;
    dismiss();
    timer=window.setTimeout(()=>show(anchor),anchor.dataset.symbol?plan.table.fieldHoverMs:hoverDelay);
  });
  document.addEventListener('pointerout',event=>{
    if(event.pointerType!=='mouse')return;
    const anchor=tooltipTarget(event.target);
    if(anchor&&anchor!==tooltipTarget(event.relatedTarget))dismiss();
  });
  document.addEventListener('focusin',event=>{
    const anchor=tooltipTarget(event.target);
    if(anchor===event.target&&anchor?.matches(':focus-visible'))show(anchor);
  });
  document.addEventListener('focusout',event=>{
    if(event.target===active)dismiss();
  });
  document.addEventListener('pointerdown',()=>{
    hold=undefined;
    released=null;
    dismiss();
  },true);

  // Touch events also reach disabled controls and let us suppress the click after a hold.
  document.addEventListener('touchstart',event=>{
    if(event.touches.length!==1){
      hold=undefined;
      dismiss();
      return;
    }
    const anchor=tooltipTarget(event.target);
    if(!anchor)return;
    dismiss();
    const touch=event.changedTouches[0];
    const gesture:Hold={anchor,id:touch.identifier,x:touch.clientX,y:touch.clientY,shown:false};
    hold=gesture;
    timer=window.setTimeout(()=>{
      if(hold===gesture)gesture.shown=show(anchor);
    },anchor.dataset.symbol?plan.table.fieldPressMs:holdDelay);
  },{capture:true,passive:true});
  document.addEventListener('touchmove',event=>{
    const touch=Array.from(event.changedTouches).find(touch=>touch.identifier===hold?.id);
    if(!touch||!hold||Math.hypot(touch.clientX-hold.x,touch.clientY-hold.y)<moveTolerance)return;
    if(!hold.shown)hold=undefined;
    dismiss();
  },{capture:true,passive:true});
  document.addEventListener('touchend',event=>{
    if(!hold||!Array.from(event.changedTouches).some(touch=>touch.identifier===hold?.id))return;
    const {shown,anchor}=hold;
    hold=undefined;
    window.clearTimeout(timer);
    if(!shown)return;
    event.preventDefault();
    if(anchor.dataset.symbol)dismiss();
    released=anchor;
    window.clearTimeout(hideReleased);
    hideReleased=window.setTimeout(()=>{released=null;},600);
  },{capture:true,passive:false});
  document.addEventListener('touchcancel',()=>{
    hold=undefined;
    dismiss();
  },true);
  document.addEventListener('click',event=>{
    if(event.detail===0||!released||!(event.target instanceof Node))return;
    const control=released.closest('button, summary, a')??released;
    if(!control.contains(event.target))return;
    event.preventDefault();
    event.stopImmediatePropagation();
    released=null;
  },true);
  document.addEventListener('contextmenu',event=>{
    const anchor=tooltipTarget(event.target);
    if(anchor&&(anchor===hold?.anchor||anchor===released))event.preventDefault();
  },true);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape')dismiss();
  });
  document.addEventListener('scroll',dismiss,{capture:true,passive:true});
  document.addEventListener('fullscreenchange',dismiss);
  window.addEventListener('resize',dismiss);
  window.addEventListener('blur',dismiss);
  return dismiss;
}
