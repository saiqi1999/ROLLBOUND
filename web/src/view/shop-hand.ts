import type {TagId} from '../magic-tags.ts';

export type HandCard={type:'offer';index:number}|{type:'tag';tag:TagId;offerIndex?:number};
export type HandTarget={slot?:number;unitId?:string};

type Gesture={
  face:HTMLButtonElement;
  card:HandCard;
  pointerId:number;
  startX:number;
  startY:number;
  x:number;
  y:number;
};

function handCard(face:HTMLButtonElement):HandCard{
  const tag=face.dataset.handTag as TagId|undefined;
  const offer=face.dataset.handOffer;
  if(tag)return {type:'tag',tag,offerIndex:offer===undefined?undefined:Number(offer)};
  return {type:'offer',index:Number(offer)};
}

function dropZone(card:HandCard,element:Element|null){
  const selector=card.type==='tag'?'#reels [data-unit-id]':'#wheel-panel [data-wheel-slot], #wheel-panel';
  return element?.closest<HTMLElement>(selector)??undefined;
}

function dropTarget(zone:HTMLElement):HandTarget{
  return {slot:zone.dataset.wheelSlot===undefined?undefined:Number(zone.dataset.wheelSlot),unitId:zone.dataset.unitId};
}

export function bindShopHand(root:HTMLElement,commit:(card:HandCard,target:HandTarget)=>void,notice:(message:string)=>void){
  let gesture:Gesture|undefined;
  let selected:HTMLButtonElement|undefined;
  let overlay:HTMLElement|undefined;
  let hovered:HTMLElement|undefined;
  let frame=0;
  let suppressClick=false;

  function clear(){
    const pointer=gesture;
    gesture=undefined;
    if(pointer?.face.hasPointerCapture(pointer.pointerId))pointer.face.releasePointerCapture(pointer.pointerId);
    cancelAnimationFrame(frame);
    overlay?.remove();
    overlay=undefined;
    hovered?.classList.remove('hand-target');
    hovered=undefined;
    selected?.setAttribute('aria-pressed','false');
    selected=undefined;
    delete root.dataset.handAiming;
    root.classList.remove('hand-dragging');
  }

  function aim(face:HTMLButtonElement,card:HandCard){
    selected=face;
    face.setAttribute('aria-pressed','true');
    root.dataset.handAiming=card.type;
  }

  function drawDrag(){
    if(!gesture||!overlay)return;
    const {card,face,x,y}=gesture;
    const margin=Math.min(70,innerHeight*.18);
    const scrollDelta=y<margin?-Math.ceil((margin-y)/5):y>innerHeight-margin?Math.ceil((y-innerHeight+margin)/5):0;
    if(scrollDelta)window.scrollBy(0,scrollDelta);

    const target=dropZone(card,document.elementFromPoint(x,y));
    if(hovered!==target){
      hovered?.classList.remove('hand-target');
      hovered=target;
      hovered?.classList.add('hand-target');
    }
    overlay.classList.toggle('on-target',!!target);
    if(card.type==='offer'){
      overlay.style.left=x+'px';
      overlay.style.top=y+'px';
    }else{
      const source=face.getBoundingClientRect();
      const startX=source.left+source.width/2,startY=source.top+source.height/2;
      const dx=x-startX,dy=y-startY;
      overlay.style.left=startX+'px';
      overlay.style.top=startY+'px';
      overlay.style.width=Math.hypot(dx,dy)+'px';
      overlay.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';
    }
    frame=requestAnimationFrame(drawDrag);
  }

  root.addEventListener('pointerdown',event=>{
    suppressClick=false;
    if(!event.isPrimary||event.button!==0||gesture)return;
    const face=(event.target as Element).closest<HTMLButtonElement>('.hand-face');
    if(!face||face.disabled)return;
    const {clientX:x,clientY:y,pointerId}=event;
    gesture={face,card:handCard(face),x,y,startX:x,startY:y,pointerId};
  });

  document.addEventListener('pointermove',event=>{
    if(!gesture||event.pointerId!==gesture.pointerId)return;
    const {card,face,startX,startY}=gesture;
    const x=gesture.x=event.clientX,y=gesture.y=event.clientY;
    if(!overlay){
      const dx=Math.abs(x-startX),dy=Math.abs(y-startY);
      if(Math.max(dx,dy)<7)return;
      if(event.pointerType==='touch'&&dx>dy){clear();return;}
      if(selected&&selected!==face)selected.setAttribute('aria-pressed','false');
      aim(face,card);
      root.classList.add('hand-dragging');
      face.setPointerCapture(event.pointerId);
      overlay=document.createElement('div');
      overlay.setAttribute('aria-hidden','true');
      overlay.className=card.type==='tag'?'hand-arrow':'hand-ghost';
      if(card.type==='offer')overlay.append(face.querySelector('.hand-portrait')!.cloneNode(true));
      document.body.append(overlay);
      drawDrag();
    }
    event.preventDefault();
  },{passive:false});

  document.addEventListener('pointerup',event=>{
    if(!gesture||event.pointerId!==gesture.pointerId)return;
    const {card}=gesture;
    if(!overlay){gesture=undefined;return;}
    suppressClick=true;
    const target=dropZone(card,document.elementFromPoint(event.clientX,event.clientY));
    clear();
    if(target)commit(card,dropTarget(target));
  });

  const cancel=(event:PointerEvent)=>{if(gesture?.pointerId===event.pointerId)clear();};
  document.addEventListener('pointercancel',cancel);
  root.addEventListener('lostpointercapture',cancel);
  root.addEventListener('dragstart',event=>{
    if((event.target as Element).closest('.hand-face'))event.preventDefault();
  });
  window.addEventListener('blur',clear);

  root.addEventListener('click',event=>{
    if(suppressClick&&event.detail!==0){
      suppressClick=false;
      event.stopImmediatePropagation();
      return;
    }
    const element=event.target as Element;
    const face=element.closest<HTMLButtonElement>('.hand-face');
    if(face&&!face.disabled){
      const wasSelected=selected===face;
      clear();
      if(!wasSelected){
        const card=handCard(face);
        aim(face,card);
        notice(card.type==='offer'?'选择轮盘的位置。':card.offerIndex===undefined?
          '选择轮盘上的棋子。':'选择要贴标签的棋子，落下时扣费。');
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
      clear();
      commit(card,dropTarget(zone));
      event.stopImmediatePropagation();
    }else if(!element.closest('#wheel-panel'))clear();
  },true);

  root.addEventListener('keydown',event=>{
    if(!selected)return;
    if(event.key==='Escape'){clear();return;}
    if((event.key==='Enter'||event.key===' ')&&(event.target as Element).id==='reels'){
      event.preventDefault();
      const card=handCard(selected);
      clear();
      commit(card,{});
    }
  });

  return clear;
}
