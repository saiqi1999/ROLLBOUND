import type {Run} from '../engine.ts';

const key='rollbound.shop-hints.1';
const idleMs=10000;
const actions=['buy','spin','fight'] as const;
type Action=typeof actions[number];

// Keep learned controls separate from the expedition save and workshop drafts.
export function learnedActions(saved:string|null,run?:Run){
  const done=new Set<Action>();
  try{
    const record=JSON.parse(saved??'[]');
    if(Array.isArray(record))for(const action of actions)if(record.includes(action))done.add(action);
  }catch{/* Ignore malformed preferences. */}
  if(run){
    if(run.stage>0||run.phase!=='shop')done.add('fight');
    if(done.has('fight')||run.roster.length||run.pendingRecruits.length)done.add('buy');
    if(run.shop.paidSpins)done.add('spin');
  }
  return done;
}

export function remainingHints(done:ReadonlySet<Action>,available:Record<Action,boolean>){
  if(!done.has('buy')&&available.buy)return ['buy'] as const;
  return actions.filter(action=>action!=='buy'&&!done.has(action)&&available[action]);
}

export function bindShopHints(root:HTMLElement,loaded:Run|undefined,active:()=>boolean){
  let saved=null;
  try{saved=localStorage.getItem(key);}catch{/* Session only. */}
  const done=learnedActions(saved,loaded);
  const pointers=new Set<number>();
  const layer=document.createElement('div');
  layer.className='shop-hints';
  layer.setAttribute('role','status');
  layer.setAttribute('aria-atomic','true');
  let timer=0;
  const listeners=new AbortController();
  const opts={capture:true,passive:true,signal:listeners.signal};
  function persist(){
    try{localStorage.setItem(key,JSON.stringify([...done]));}catch{/* Session only. */}
  }
  function stop(){
    window.clearTimeout(timer);
    layer.remove();
  }
  function restart(){
    stop();
    if(!active()||document.hidden||pointers.size||done.size===actions.length)return;
    timer=window.setTimeout(show,idleMs);
  }
  function learn(action:Action){
    if(!done.has(action)){done.add(action);persist();}
    if(done.size===actions.length)listeners.abort();
    restart();
  }
  function show(){
    const shop=root.querySelector('.shop');
    if(!active()||document.hidden||pointers.size||!shop||root.hasAttribute('data-hand-aiming')||
      document.querySelector('dialog[open],.shop details[open],#reels[aria-busy="true"]'))return;
    const targets={
      buy:shop.querySelector('#shop-hand [data-card-type="unit"] .hand-face:enabled'),
      spin:shop.querySelector('[data-act="spin"]:enabled:not([hidden])'),
      fight:shop.querySelector('[data-act="fight"]:enabled:not([hidden])')
    };
    const todo=remainingHints(done,{buy:!!targets.buy,spin:!!targets.spin,fight:!!targets.fight});
    if(!todo.length)return;
    const collapsed=shop.hasAttribute('data-hand-collapsed');
    const words={
      buy:collapsed?'先点屏幕底部展开手牌，再把棋子牌拖到轮盘上购买':'把下方的棋子牌拖到轮盘上，松手购买',
      spin:'转动轮盘，激活棋子',
      fight:'准备好后，点击开战'
    };
    layer.replaceChildren();
    root.append(layer);
    const labels=todo.map(action=>{
      const label=document.createElement('span');
      label.dataset.hint=action;
      label.textContent=words[action];
      layer.append(label);
      return {label,rect:targets[action]!.getBoundingClientRect()};
    });
    // The live controls are projected from the tabletop. Read their actual
    // hit boxes once the camera settles so labels track different viewports.
    if(root.dataset.table==='shop'&&todo[0]!=='buy'&&
      labels.every(({label,rect})=>rect.left>label.offsetWidth+32)&&
      (labels.length===1||Math.abs(labels[0].rect.top-labels[1].rect.top)>labels[0].label.offsetHeight+10)){
      for(const {label,rect} of labels){
        label.classList.add('by-prop');
        label.style.left=rect.left-13+'px';
        label.style.top=rect.top+rect.height/2+'px';
      }
    }
  }
  if(done.size)persist();
  if(done.size<actions.length){
    window.addEventListener('pointerdown',e=>{pointers.add(e.pointerId);stop();},opts);
    for(const name of ['pointerup','pointercancel'] as const){
      window.addEventListener(name,e=>{pointers.delete(e.pointerId);restart();},opts);
    }
    window.addEventListener('pointermove',e=>{if(e.movementX||e.movementY)restart();},opts);
    for(const name of ['keydown','click','wheel','resize','focus','pageshow'])window.addEventListener(name,restart,opts);
    window.addEventListener('blur',()=>{pointers.clear();stop();},{signal:listeners.signal});
    document.addEventListener('close',restart,opts);
    document.addEventListener('visibilitychange',()=>{pointers.clear();restart();},opts);
  }
  return {learn,restart};
}
