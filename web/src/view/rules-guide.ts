import {ARMORED_ORC_NEIGHBOR_GAIN,unitEffectText,unitOffer,units,type Kind} from '../data.ts';
import {FIELD_LIMIT} from '../battle/model.ts';
import {EXPEDITION_HEARTS,EXPEDITION_MAX_ROUNDS,EXPEDITION_TROPHIES} from '../expedition.ts';
import {scaledHealth,statGain} from '../health.ts';
import {art,coin,heart,sword} from './common.ts';
import './rules-guide.css';

const example='lancer';
const name=units[example].name;

function card(){
  const {atk,hp}=units[example];
  return `<div class="guide-card">
    <div class="guide-card-heading"><strong>${name}</strong>
      <span class="guide-stats"><span>${sword}${atk}</span><span>${heart}${scaledHealth(hp)}</span><span class="guide-price">${coin}${unitOffer(example).price}</span></span>
    </div>
    ${art(example,'',false)}
    <span class="guide-card-effect">${unitEffectText(example)}</span>
  </div>`;
}

function wheel(pieces:Partial<Record<number,Kind>>,lit:number[]){
  const cells=Array.from({length:16},(_,index)=>{
    const kind=pieces[index];
    return `<span class="guide-cell${lit.includes(index)?' guide-cell-lit':''}">${kind?art(kind,'',false):''}</span>`;
  });
  return `<div class="guide-wheel">${cells.join('')}</div>`;
}

export function rulesGuide(){
  const orcGain=statGain(ARMORED_ORC_NEIGHBOR_GAIN,ARMORED_ORC_NEIGHBOR_GAIN);
  return `<div class="rules-guide">
    <ol class="guide-steps">
      <li>
        <h3>拖动卡牌购买</h3>
        <div class="guide-figure guide-buy-figure" aria-hidden="true">
          ${card()}
          <span class="guide-arrow"><span>拖到轮盘</span></span>
          ${wheel({5:'soldier',11:'archer'},[])}
        </div>
        <p>把棋子拖到轮盘任意位置，松手招募。棋子有空位时会自动上盘。也可以先点牌，再点轮盘。法术可放进空格。</p>
      </li>
      <li>
        <h3>查看攻击、生命和效果</h3>
        <div class="guide-figure" aria-hidden="true">
          ${card()}
          <div class="guide-stat-key"><span>${sword}攻击</span><span>${heart}生命</span><span>${coin}价格</span></div>
        </div>
        <p>标题栏的剑和心分别表示攻击和生命，立绘下方写有效果。点「详情」、鼠标悬停或触屏长按可查看完整效果。${statGain(2,1)} 表示 +2 攻击、+3 生命。</p>
      </li>
      <li>
        <h3>转动轮盘，激活棋子</h3>
        <div class="guide-figure" aria-hidden="true">
          ${wheel({1:'lancer',5:'armoredOrc',10:'orc'},[5,10])}
          <div class="guide-turn">
            <span class="guide-button guide-roll"><span>转动</span><b>1</b></span>
            <small>相邻兽人各 ${orcGain}</small>
          </div>
        </div>
        <p>点右侧「转动」。数字是本次费用。轮盘从队伍和待用法术中抽牌，写着「激活时」的棋子按条件结算。图中重甲兽人强化自己与斜角的兽人。</p>
      </li>
      <li>
        <h3>开战并查看战报</h3>
        <div class="guide-figure" aria-hidden="true">
          <div class="guide-arena">
            <div class="guide-fighter guide-ally"><b>我方</b>${art(example,'',false)}</div>
            <div class="guide-fighter guide-enemy"><b>对手</b>${art('guard','',false)}</div>
          </div>
          <span class="guide-button guide-fight"><span>开战</span></span>
        </div>
        <p>点右侧「开战」，金色边框转完一圈后双方交战。准备期间再次点开战或做其他操作可取消。结束后点「战斗统计」查看阵容和表现。</p>
      </li>
    </ol>
    <aside class="guide-explore">
      <h3>试出自己的联动</h3>
      <p>横、竖、斜角都算相邻。试试招募不同棋子，看看哪些邻居、种族或标签能一起触发效果。转动轮盘时留意高亮，轮盘停下后可在「转动记录」回看触发了什么。</p>
      <p>鼠标悬停或在触屏上长按按钮和图标，可以查看它们的用途。</p>
    </aside>
    <details class="guide-rules">
      <summary data-tooltip="展开远征、轮盘、标签和战斗的详细规则。">查看完整规则</summary>
      <dl>
        <dt>远征</dt>
        <dd>每次远征从 ${EXPEDITION_HEARTS} 颗心开始，最多打 ${EXPEDITION_MAX_ROUNDS} 战。胜利获得 1 座奖杯，集齐 ${EXPEDITION_TROPHIES} 座即通关。落败或平局消耗 1 颗心，心耗尽时远征结束。无论胜负或平局，第 2 战后获得 1 枚移除，第 4 战后获得 1 枚麦达斯炸弹，第 6 战后获得 1 枚点金，第 8 战后获得 2 枚点金。</dd>
        <dt>商店</dt>
        <dd>每回合开始时发放金币，开战时未花的金币清空。战斗中赚到的金币在下一间商店可用。货架提供 3 张棋子牌，另有 1 张法术或标签。商品先按轮次抽等级，再从该等级抽牌。第三间商店解锁 3 级牌，第五间解锁 4 级牌。随机搜寻和随机召唤不会超过已解锁的等级，异变和进化不受限制。刷新花费 1 金币。冻结将未购商品保留到下回合首次手动刷新，若要本回合刷新，先点解冻。</dd>
        <dt>轮盘</dt>
        <dd>进店或招募时，轮盘会更新阵容。轮盘满时，买到的棋子仍会加入阵容。每间商店转动轮盘的费用依次为 0、1、2、3 金币，之后每次增加 1 金币。法术在生效时消耗。商店获得的棋子和强化会保留到之后的回合，新棋子会找空格入盘，盘面变化可能触发后续联动。</dd>
        <dt>搜寻</dt>
        <dd>从三张不同的棋子牌中选一张，免费招募。「搜索」按法术激活时整支队伍的种族数量决定候选，双种族各计一次。并列时随机选择其中一族，没有种族时随机选择一族。等轮盘联动结束再选牌。</dd>
        <dt>标签</dt>
        <dd>把商店标签拖到棋子上，松手同时扣费贴标。手牌左侧已有的标签可直接拖到盘上的棋子。每枚棋子只能贴 1 枚标签，新标签会覆盖旧标签。锁定标签预留贴标时所在的格子，抽到该棋子时它落回该格。中心标签优先落在中央四格，角落标签在四角可额外激活一次。</dd>
        <dt>血祭</dt>
        <dd>献祭会移除目标，把面板攻击力和生命值（含光环）永久转给随机一名相邻兽人。没有接收者也会献祭。触发「被移除时」和献祭效果，不触发死亡效果。铁猪按本局累计献祭次数提升收益。</dd>
        <dt>触发时机</dt>
        <dd>「激活时」在转动轮盘时按条件结算。充能每次激活增加 1，充满后下次激活释放并归零。召唤包括商店中新进入轮盘的棋子和战斗中的临时单位。「死亡时」涵盖商店里被消灭和战斗中阵亡，星辰能量体也能触发相邻单位的死亡效果。「被消灭时」指商店中被其他效果消灭，「被移除时」由移除、点金、血祭或麦达斯炸弹触发。异变保留成长，覆盖旧标签，不触发移除或招募。购买、招募、回合结束等效果按卡上写明的时机结算。</dd>
        <dt>战斗</dt>
        <dd>开战时从阵容中随机抽取最多 ${FIELD_LIMIT} 名首发，其余候补。每有两名已部署的招募单位最终阵亡，补一名候补。战斗中召唤的棋子立即入场，和死亡提供的攻血强化一样，仅持续本场。单位自动接近并攻击最近的敌人，目标阵亡或离开射程时会重新选敌。场上棋子全部阵亡的一方落败。</dd>
      </dl>
    </details>
    <p><a href="./expedition.html#credits" target="_blank" rel="noopener" style="color:inherit">远征布景素材与授权 ↗</a></p>
  </div>`;
}
