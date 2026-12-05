import {VERDICT_SLOTS,type Run} from '../engine.ts';
import {audioSettingsButton} from './audio-settings.ts';
import defeatPanel from './defeat-panel.webp';
import shatteredGlass from './defeat-shatter.webp';
import './verdict.css';

const cycles=5;
const offset=(slot:number)=>-100*(slot+.5)/(cycles*VERDICT_SLOTS)+'%';

export function renderVerdict(root:HTMLElement,run:Run){
  const state=run.phase==='end'?'shattered':run.phase==='result'?'survived':'ready';
  const action=state==='shattered'?'reset':state==='survived'?'advance':'judge-defeat';
  const label=state==='shattered'?'重新开始':state==='survived'?'继续游玩':'接受裁决';
  const status=state==='shattered'?'停在子弹格，本局结束。':state==='survived'?'停在空格，可以继续游玩。':'';
  const belts='<i class="verdict-belt"></i>'.repeat(cycles);
  root.innerHTML='<dialog class="verdict-screen" id="verdict-screen" data-state="'+state+
    '" aria-labelledby="verdict-title" aria-describedby="verdict-status">'+
    '<div class="verdict-scene"><img class="verdict-art" src="'+defeatPanel+'" alt="">'+
    '<h1 id="verdict-title" class="verdict-title">战败</h1>'+
    '<div class="verdict-window" aria-hidden="true"><div class="verdict-track" style="--verdict-cycles:'+cycles+';--verdict-offset:'+
    offset(run.verdictSlot??0)+'">'+belts+'</div></div>'+
    '<p id="verdict-status" class="sr-only" role="status">'+status+'</p>'+
    '<button type="button" class="verdict-action" data-act="'+action+'" autofocus>'+label+'</button></div>'+
    '<img class="verdict-shatter" src="'+shatteredGlass+'" alt="">'+audioSettingsButton()+
    '</dialog>';
  const screen=root.querySelector<HTMLDialogElement>('#verdict-screen')!;
  const art=screen.querySelector<HTMLImageElement>('.verdict-art')!;
  const showArt=()=>{if(art.naturalWidth)screen.dataset.art='ready';};
  art.addEventListener('load',showArt,{once:true});
  showArt();
  screen.addEventListener('cancel',event=>event.preventDefault());
  screen.showModal();
}

export async function playVerdict(screen:HTMLElement,slot:number){
  const action=screen.querySelector<HTMLButtonElement>('.verdict-action')!;
  const track=screen.querySelector<HTMLElement>('.verdict-track')!;
  action.disabled=true;
  action.textContent='裁决中…';
  screen.dataset.state='spinning';
  screen.querySelector('#verdict-status')!.textContent='裁决中。';
  const end=offset(VERDICT_SLOTS*(cycles-1)+slot);
  track.style.setProperty('--verdict-offset',end);
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  await track.animate([
    {transform:'translateX('+offset(0)+')'},
    {transform:'translateX('+end+')'},
  ],{duration:1450,easing:'cubic-bezier(.13,.66,.19,1)'}).finished;
}
