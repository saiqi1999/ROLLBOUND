import type {TableHand} from '../tabletop/game.js';
import type {entryPlayer} from './entry.ts';
import {badge} from '../../atelier/price.js';
import {livePrice} from './selection.ts';
import {neighborSlots} from '../shop/wheel.ts';
import type {TagId} from '../magic-tags.ts';
import {playSound} from '../audio/mixer.ts';

export type HandCard={type:'offer';index:number;kind:'unit'|'spell'}|{type:'tag';tag:TagId;offerIndex?:number};
export type HandTarget={slot?:number;unitId?:string};
type CardDetails={title:string;html:string};

const hoverDelay=200;
const holdDelay=350;
const dragDistance=7;

type Gesture={
  face:HTMLButtonElement;
  card:HandCard;
  pointerId:number;
  previewed:boolean;
  startX:number;
  startY:number;
  x:number;
  y:number;
};

function handCard(face:HTMLButtonElement):HandCard{
  const tag=face.dataset.handTag as TagId|undefined;
  const offer=face.dataset.handOffer;
  if(tag)return {type:'tag',tag,offerIndex:offer===undefined?undefined:Number(offer)};
  return {type:'offer',index:Number(offer),kind:face.closest('.hand-card')?.getAttribute('data-card-type')==='spell'?'spell':'unit'};
}

function handTile(target:EventTarget|null){
  return target instanceof Element?target.closest<HTMLElement>('.hand-card'):null;
}

function dropZone(card:HandCard,element:Element|null){
  const selector=card.type==='tag'?'#reels [data-unit-id]':card.kind==='unit'?
    '#wheel-panel':'#wheel-panel [data-wheel-slot]:not([data-locked-slot]), #wheel-panel';
  return element?.closest<HTMLElement>(selector)??undefined;
}

function dropTarget(zone:HTMLElement):HandTarget{
  return {slot:zone.dataset.wheelSlot===undefined?undefined:Number(zone.dataset.wheelSlot),unitId:zone.dataset.unitId};
}

export function bindShopHand(
  root:HTMLElement,
  commit:(card:HandCard,target:HandTarget)=>boolean|undefined,
  describe:(face:HTMLButtonElement)=>CardDetails|undefined,
  effects:ReturnType<typeof entryPlayer>,signal?:AbortSignal,table?:()=>TableHand|undefined,
){
  const coarsePointer=window.matchMedia('(pointer: coarse)');
  let gesture:Gesture|undefined;
  let selected:HTMLButtonElement|undefined;
  let overlay:HTMLElement|undefined;
  let hovered:HTMLElement|undefined;
  let frame=0;
  let suppressClick=false;
  let previewTimer=0;
  let previewFace:HTMLButtonElement|undefined;
  let previewDescription='';
  const preview=document.createElement('section');
  preview.id='hand-preview';
  preview.className='hand-preview';
  preview.setAttribute('role','tooltip');
  preview.hidden=true;
  document.body.append(preview);

  function hidePreview(){
    table?.()?.hide();
    window.clearTimeout(previewTimer);
    preview.hidden=true;
    previewFace?.setAttribute('aria-describedby',previewDescription);
    previewFace=undefined;
  }

  function showPreview(face:HTMLButtonElement){
    if(!face.isConnected)return false;
    const hand=table?.();
    if(hand)return hand.inspect(face);
    const details=describe(face);
    if(!details)return false;
    if(previewFace!==face)hidePreview();
    preview.innerHTML='<h3>'+details.title+'</h3>'+details.html;
    const cost=face.closest('.hand-card')?.querySelector<HTMLElement>('.rb-cost')?.dataset.cost;
    if(cost)preview.querySelector('h3')!.append(badge(livePrice,cost,true));
    const card=face.getBoundingClientRect();
    const margin=8,gap=10;
    const width=document.documentElement.clientWidth,height=window.innerHeight;
    const landscape=width>height;
    const tray=face.closest('.hand-tray')!.getBoundingClientRect();
    const cardTop=landscape?Math.max(card.top,tray.top):card.top;
    const roomAbove=Math.floor(cardTop-gap-margin);

    preview.style.maxHeight='';
    preview.removeAttribute('data-compact');
    preview.hidden=false;
    const beside=Math.max(card.left,width-card.right)>=preview.offsetWidth+gap+margin;
    if(preview.offsetHeight>height-2*margin||(!beside&&preview.offsetHeight>roomAbove)){
      preview.setAttribute('data-compact','');
    }
    preview.style.maxHeight=(height-2*margin)+'px';
    const {width:w,height:h}=preview.getBoundingClientRect();
    let left=(card.left+card.right-w)/2;
    let top=cardTop-h-gap;
    if(top<margin){
      top=(card.top+card.bottom-h)/2;
      if(card.right+gap+w<=width-margin)left=card.right+gap;
      else if(card.left-gap-w>=margin)left=card.left-gap-w;
    }
    preview.style.left=Math.max(margin,Math.min(left,width-w-margin))+'px';
    preview.style.top=Math.max(margin,Math.min(top,height-h-margin))+'px';
    if(previewFace!==face)previewDescription=face.getAttribute('aria-describedby')??'';
    previewFace=face;
    face.setAttribute('aria-describedby',(previewDescription+' hand-preview').trim());
    return true;
  }

  function schedulePreview(face:HTMLButtonElement,delay:number,onShow?:()=>void){
    hidePreview();
    previewTimer=window.setTimeout(()=>{
      if(showPreview(face))onShow?.();
    },delay);
  }

  function setPickHint(text:string){
    const hint=root.querySelector('#hand-pick-hint');
    if(hint)hint.textContent=text;
  }

  function previewBlast(target?:HTMLElement){
    for(const cell of root.querySelectorAll('.blast-target'))cell.classList.remove('blast-target');
    const slot=target?.closest<HTMLElement>('[data-wheel-slot]')?.dataset.wheelSlot;
    if(slot===undefined)return;
    for(const index of [Number(slot),...neighborSlots(Number(slot))]){
      root.querySelector('[data-wheel-slot="'+index+'"] [data-unit-id]')?.classList.add('blast-target');
    }
  }

  function clear(){
    const pointer=gesture;
    gesture=undefined;
    if(pointer?.face.hasPointerCapture(pointer.pointerId))pointer.face.releasePointerCapture(pointer.pointerId);
    cancelAnimationFrame(frame);
    frame=0;
    overlay?.remove();
    overlay=undefined;
    hovered?.classList.remove('hand-target');
    hovered=undefined;
    selected?.setAttribute('aria-pressed','false');
    selected=undefined;
    previewBlast();
    delete root.dataset.handAiming;
    root.classList.remove('hand-dragging');
    setPickHint('');
    hidePreview();
  }

  function aim(face:HTMLButtonElement,card:HandCard,mode:'drag'|'select'){
    selected=face;
    face.setAttribute('aria-pressed','true');
    root.dataset.handAiming=card.type==='tag'?'tag':card.kind;
    setPickHint(mode==='drag'?'':card.type==='tag'?'选择一个棋子使用标签':
      card.kind==='unit'?'点轮盘招募':'选择轮盘上的位置');
  }

  function release(face:HTMLButtonElement,card:HandCard,zone:HTMLElement,event?:MouseEvent){
    const bounds=zone.getBoundingClientRect();
    const x=event?event.clientX:bounds.left+bounds.width/2;
    const y=event?event.clientY:bounds.top+bounds.height/2;
    const image=face.querySelector<HTMLImageElement>('.hand-portrait img')!;
    const slot=card.type==='tag'?Number(zone.closest<HTMLElement>('[data-wheel-slot]')?.dataset.wheelSlot):undefined;
    const drop=table?.()?.release(x,y,card.type==='tag');
    const play=drop?.play??effects.capture({x,y,image},slot);
    clear();
    const target=dropTarget(zone);
    if(drop)target.slot=drop.slot;
    if(commit(card,target))play?.();
  }

  function drawDrag(){
    frame=0;
    if(!gesture||!overlay)return;
    const {card,face,x,y}=gesture;
    const target=dropZone(card,document.elementFromPoint(x,y));
    if(hovered!==target){
      hovered?.classList.remove('hand-target');
      hovered=target;
      hovered?.classList.add('hand-target');
      if(card.type==='tag'&&card.tag==='midasBomb')previewBlast(hovered);
    }
    overlay.classList.toggle('on-target',!!target);
    if(card.type==='offer'){
      overlay.style.left=x+'px';
      overlay.style.top=y+'px';
    }else{
      const source=face.getBoundingClientRect();
      const tray=face.closest('.hand-tray')!.getBoundingClientRect();
      const startX=source.left+source.width/2,startY=(source.top+Math.min(source.bottom,tray.bottom))/2;
      const dx=x-startX,dy=y-startY;
      overlay.style.left=startX+'px';
      overlay.style.top=startY+'px';
      overlay.style.width=Math.hypot(dx,dy)+'px';
      overlay.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';
    }
  }

  function queueDragFrame(){
    if(!frame)frame=requestAnimationFrame(drawDrag);
  }

  root.addEventListener('pointerover',event=>{
    if(event.pointerType!=='mouse'||event.buttons||gesture)return;
    const tile=handTile(event.target);
    const info=event.target instanceof Element&&event.target.closest('.hand-info');
    if(info){hidePreview();return;}
    const fromInfo=event.relatedTarget instanceof Element&&event.relatedTarget.closest('.hand-info');
    if(!tile||(!fromInfo&&handTile(event.relatedTarget)===tile))return;
    const face=tile.querySelector<HTMLButtonElement>('.hand-face')!;
    schedulePreview(face,table?.()?.hoverMs??hoverDelay);
  },{signal});
  root.addEventListener('pointerout',event=>{
    const tile=handTile(event.target);
    if(event.pointerType==='mouse'&&!gesture&&tile&&handTile(event.relatedTarget)!==tile)hidePreview();
  },{signal});
  root.addEventListener('focusin',event=>{
    const face=handTile(event.target)?.querySelector<HTMLButtonElement>('.hand-face');
    if(!gesture&&face===event.target&&face?.matches(':focus-visible'))showPreview(face);
  },{signal});
  root.addEventListener('focusout',event=>{
    if(event.target===previewFace)hidePreview();
  },{signal});
  document.addEventListener('pointerdown',hidePreview,{signal,capture:true});
  root.addEventListener('pointerdown',event=>{
    suppressClick=false;
    if(!event.isPrimary||event.button!==0||gesture)return;
    if((event.target as Element).closest('.hand-info'))return;
    const face=handTile(event.target)?.querySelector<HTMLButtonElement>('.hand-face');
    if(!face)return;
    const {clientX:x,clientY:y,pointerId}=event;
    const pointer:Gesture={face,card:handCard(face),x,y,startX:x,startY:y,pointerId,previewed:false};
    gesture=pointer;
    if(event.pointerType!=='mouse')schedulePreview(face,table?.()?.pressMs??holdDelay,()=>{pointer.previewed=true;});
  },{signal});

  document.addEventListener('pointermove',event=>{
    if(!gesture&&selected?.dataset.handTag==='midasBomb'){
      const target=(event.target as Element).closest<HTMLElement>('#reels [data-unit-id]')??undefined;
      if(hovered!==target){hovered=target;previewBlast(target);}
    }
    if(!gesture||event.pointerId!==gesture.pointerId)return;
    const {card,face,startX,startY}=gesture;
    const x=gesture.x=event.clientX,y=gesture.y=event.clientY;
    if(!overlay){
      const dx=Math.abs(x-startX),dy=Math.abs(y-startY);
      if(Math.max(dx,dy)<dragDistance)return;
      hidePreview();
      if(face.disabled){gesture=undefined;return;}
      if(selected&&selected!==face)selected.setAttribute('aria-pressed','false');
      aim(face,card,'drag');
      root.classList.add('hand-dragging');
      face.setPointerCapture(event.pointerId);
      overlay=document.createElement('div');
      overlay.setAttribute('aria-hidden','true');
      overlay.className=card.type==='tag'?'hand-arrow':'hand-ghost';
      if(card.type==='offer')overlay.append(face.querySelector('.hand-portrait')!.cloneNode(true));
      const styles=face.closest<HTMLElement>('.shop')!.style;
      for(const k of ['--play-zone','--play-glow'])overlay.style.setProperty(k,styles.getPropertyValue(k));
      document.body.append(overlay);
      playSound('pickup');
    }
    queueDragFrame();
    event.preventDefault();
  },{signal,passive:false});

  document.addEventListener('pointerup',event=>{
    if(!gesture||event.pointerId!==gesture.pointerId)return;
    const {card,previewed}=gesture;
    if(!overlay){
      gesture=undefined;
      suppressClick=previewed;
      if(!previewed||table?.())hidePreview();
      return;
    }
    suppressClick=true;
    const target=dropZone(card,document.elementFromPoint(event.clientX,event.clientY));
    if(target)release(gesture.face,card,target,event);
    else clear();
  },{signal});

  const cancel=(event:PointerEvent)=>{if(gesture?.pointerId===event.pointerId)clear();};
  document.addEventListener('pointercancel',cancel,{signal});
  root.addEventListener('lostpointercapture',cancel,{signal});
  root.addEventListener('dragstart',event=>{
    // Folding the hand can expose a wheel portrait beneath the pointer.
    if(gesture||handTile(event.target))event.preventDefault();
  },{signal});
  root.addEventListener('contextmenu',event=>{
    if(handTile(event.target)&&(gesture||(event as PointerEvent).pointerType==='touch'))event.preventDefault();
  },{signal});
  window.addEventListener('resize',hidePreview,{signal});
  window.addEventListener('scroll',()=>{
    hidePreview();
    if(overlay)queueDragFrame();
  },{signal,passive:true});
  window.addEventListener('blur',clear,{signal});
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'){if(selected||gesture)clear();else hidePreview();}
  },{signal});

  root.addEventListener('click',event=>{
    if(suppressClick&&event.detail!==0){
      suppressClick=false;
      event.stopImmediatePropagation();
      return;
    }
    const element=event.target as Element;
    const shop=element.closest('.shop');
    if(shop&&!shop.querySelector('#reels[aria-busy="true"]')){
      const collapsed=shop.hasAttribute('data-hand-collapsed');
      const reopen=element.closest('.hand-reopen');
      if(reopen||((collapsed||selected)&&element.closest('#shop-hand .hand-card'))||
        (table?.()&&collapsed&&!element.closest('button,#wheel-panel,summary'))){
        clear();
        shop.removeAttribute('data-hand-collapsed');
        if(reopen&&event.detail===0){
          shop.querySelector<HTMLElement>('#shop-hand .hand-face:enabled, #shop-hand .hand-info')?.focus({preventScroll:true});
        }
        playSound('confirm');
        event.stopImmediatePropagation();
        return;
      }
      const touchTap=event.detail!==0&&(coarsePointer.matches||('pointerType' in event&&event.pointerType==='touch'));
      const showBoard=touchTap||(table?.()&&!element.closest('.cell.unit,.cell.spell'));
      if(showBoard&&!collapsed&&!selected&&element.closest('#wheel-panel')&&shop.querySelector('#shop-hand .hand-face')){
        hidePreview();
        shop.setAttribute('data-hand-collapsed','');
        event.stopImmediatePropagation();
        return;
      }
    }
    const face=element.closest<HTMLButtonElement>('.hand-face');
    if(face&&!face.disabled){
      const wasSelected=selected===face;
      clear();
      if(!wasSelected){
        const card=handCard(face);
        aim(face,card,'select');
        playSound('confirm');
        if(event.detail===0){
          root.querySelector<HTMLElement>(card.type==='tag'?'#reels [data-unit-id]':'#reels')?.focus();
        }
      }
      event.stopImmediatePropagation();
      return;
    }
    if(!selected)return;
    const card=handCard(selected);
    const zone=dropZone(card,element);
    if(zone){
      release(selected,card,zone,event.detail?event:undefined);
      event.stopImmediatePropagation();
    }else if(!element.closest('#wheel-panel'))clear();
  },{signal,capture:true});

  root.addEventListener('keydown',event=>{
    if(!selected)return;
    if(event.key==='Escape'){clear();return;}
    if((event.key==='Enter'||event.key===' ')&&(event.target as Element).id==='reels'){
      const card=handCard(selected);
      if(card.type==='tag')return;
      event.preventDefault();
      release(selected,card,event.target as HTMLElement);
    }
  },{signal});

  window.addEventListener('resize',effects.stop,{signal});
  signal?.addEventListener('abort',()=>{clear();preview.remove();effects.stop();},{once:true});
  return clear;
}
