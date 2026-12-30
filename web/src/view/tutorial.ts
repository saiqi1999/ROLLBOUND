import {units} from '../data.ts';
import {scaledHealth} from '../health.ts';
import {unitStats} from '../shop/model.ts';
import {lessonStep} from '../tutorial.ts';
import type {Run} from '../engine.ts';
import './tutorial.css';

export function lessonHeader(root:HTMLElement,run:Run){
  const exit=root.querySelector<HTMLButtonElement>('[data-act="tutorial"]')!;
  exit.textContent='退出教学';
  exit.dataset.tooltip='回到原来的游戏进度。';
  exit.dataset.act='leave-lesson';
  const progress=root.querySelector<HTMLElement>('.shop-progress,.battle-round-index')!;
  const opponent=root.querySelector('.battle-title h1');
  if(opponent)opponent.textContent=run.stage?'骷髅巡逻队':'落单的骷髅兵';
  progress.textContent='远征教学 · '+(run.stage+1)+' / 2';
}

export function coach(root:HTMLElement,run:Run,rolling=false){
  const step=lessonStep(run);
  const stock=root.querySelector<HTMLElement>('.wall-stock')!;
  const spin=root.querySelector<HTMLButtonElement>('[data-act="spin"]')!;
  const fight=root.querySelector<HTMLButtonElement>('[data-act="fight"]')!;
  spin.disabled=rolling||step!=='spin';
  fight.disabled=rolling||(step!=='stats'&&step!=='linked');
  root.querySelector<HTMLElement>('.shelf-actions')!.hidden=true;
  root.querySelector<HTMLElement>('#spin-event')!.style.visibility='hidden';
  const attack=run.roster.length?unitStats(run.roster[0]).attack:0;
  const [title,body]=rolling?['观察轮盘','留意两名人类停在哪两格，以及弓箭手的攻击力。']:{
    archer:['招募第一名队员','你有 <b>'+run.gold+' 金币</b>。把下方的弓箭手拖到轮盘任意位置，或点卡再点轮盘。'],
    stats:['认识攻与血','<b>'+attack+' 攻击</b>，每次普攻造成 '+attack+' 点基础伤害。<br><em>'+scaledHealth(units.archer.hp)+' 生命</em>，降至 0 时阵亡。<br>点右侧<b>开战</b>，队伍会自动战斗。'],
    lancer:['找一个搭档','弓箭手激活时，每相邻一名人类就加 1 攻击。<br>招募<b>长枪兵</b>，本回合首次转动免费。'],
    spin:['转动轮盘','点右侧「转动」，<b>免费</b>重排棋子并激活效果。上下、左右和斜角都算相邻。'],
    linked:['相邻生效！','弓箭手紧挨着长枪兵，攻击 <b>'+units.archer.atk+' → '+attack+'</b>。<br>长枪兵旁有空格，也获得了 <em>+2 攻击、+3 生命</em>。点<b>开战</b>试试。'],
  }[step];
  stock.classList.add('lesson');
  let note=stock.querySelector<HTMLElement>('.lesson-note');
  if(!note){
    note=document.createElement('section');
    note.className='lesson-note';
    note.setAttribute('role','status');
    stock.prepend(note);
  }
  note.innerHTML='<h2>'+title+'</h2>'+body;
  root.querySelectorAll('.lesson-focus').forEach(el=>el.classList.remove('lesson-focus'));
  if(rolling)return;
  const target=step==='spin'?spin:!fight.disabled?fight:root.querySelector('.hand-card');
  target?.classList.add('lesson-focus');
  if(!fight.disabled)root.querySelectorAll('#reels [data-unit-id]').forEach(el=>el.classList.add('lesson-focus'));
}

export function lessonResult(root:HTMLElement,final:boolean,hasProgress:boolean){
  const box=root.querySelector<HTMLElement>('#battle-settlement')!;
  box.hidden=false;
  root.querySelector<HTMLElement>('#battle-feed')!.hidden=true;
  root.querySelector<HTMLElement>('#battle-controls')!.hidden=true;
  box.innerHTML='<div class="battle-result-card lesson-result" data-outcome="胜利">'+
    '<h2 class="battle-settlement-title" tabindex="-1">'+(final?'教学通关':'首战告捷')+'</h2>'+
    (final?'<p>正式远征最多打 <b>9 场</b>。赢一场得一座奖杯，先集齐 <b>7 座</b>就通关。落败或平局失去一颗心，<b>3 颗心</b>用完就结束。</p>'+
    '<p>试试自己的阵容搭配。开战时剩余金币清空。每回合首次转动免费，之后每次多花 1 金币。记得为招募和刷新留出预算。</p>'+
    (hasProgress?'<small>开始新局将替换原进度，退出教学可返回原局。</small>':'')+
    '<button class="gold" data-act="graduate">开始一盘游戏</button>':
    '<p>战斗结束后，队员会恢复生命。下一步，给弓箭手找个能触发相邻效果的搭档。</p>'+
    '<button class="gold" data-act="advance">进入第二回合商店</button>')+'</div>';
  box.querySelector<HTMLElement>('h2')!.focus({preventScroll:true});
}
