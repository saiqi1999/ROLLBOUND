# ROLLBOUND 影子平衡测试

在 web 目录中使用 Node.js 24。安装依赖后可重复使用同一份影子快照。

```sh
npm ci
npm run balance:sample -- .generated/shadows.json 94
npm run balance -- --runs 2000
```

采样命令只读正式匹配接口，按轮保存去重阵容，去掉玩家对局标识。94 是累计成功抽取次数，已有文件可断点续采。每次请求间隔至少 5.5 秒。首次使用前若已有本次报告所附的快照，可直接把 shadows.json 放到 .generated 目录，跳过采样。测试过程离线运行，不上传对局，不替换线上池。若要检查新池，请用新的快照文件名，避免合并两个批次。

## 加一枚棋子后

1. 先让棋子在游戏内可正常购买、结算。脚本从游戏的 shopKinds 读取在售名单，沿用游戏内费用、技能和进化逻辑。
2. 运行下列命令。new 表示还没有专门策略权重的棋子。相同棋子可以通过中文名或 kind 多次复测。

```sh
npm run balance -- --list
npm run balance -- --unit new --runs 500
npm run balance -- --unit 精英兽人 --runs 2000 --out .generated/elite.json
npm run balance -- --unit felSquire --race undead --priority 110 --runs 2000
```

3. 查看 .generated/unit-balance.json 的 trials。seen、affordable、bought 分别是见过、当时买得起、主动买过的局数。copies 是购买总次数，medianFirstBuy 是第一次主动购买的中位轮次。每个种族使用相同种子和对手做两组完整远征。允许购买组按正常策略选择，跳过组拒绝在货架上直接买它。法术召唤、进化等途径保留。双种族分别测，无种族棋子会搭配每个主力种族测试。指定 --race 可只试一条路线。
4. delta 是两组七胜率之差，乘 100 得百分点。gained、lost 分别是因改变购买策略而从失败转通关、从通关转失败的配对数。meanTrophyDelta 衡量平均胜场差。若 limitedCoverage 为真，购买少于 30 局或改变通关结果少于 10 局，请增加局数并检查行动记录。区间跨 0 时应保留判断。判断整套卡池的影响需要用同一份影子在改动前、后各跑全量测试，分别指定 --out 保留结果。卡池变化会改变发牌，单卡跳过实验只能测当前卡池下的购买策略。
5. 未配置棋子按等级、攻血与价格打分，脚本也会试探摇盘。特殊技能的相邻关系、经济价值和启动条件需要单独建模。用 --priority 设定该次实验的购买优先级（0 到 250，须大于 0），例如 80 是一般选择，110 通常优先于摇盘。它会覆盖该棋子的常规购买评分，仍受金币、重复数量和人口影响。稳定以后可在 scripts/shop-policy.mjs 的 priorities、unitValue 和 spinValue 补充专属决策。配置权重后仍可按名重测。

## 如何复现

```sh
npm run balance -- --sample .generated/shadows.json --start 1000000 --runs 2000 --jobs 6 --out .generated/balance.json
npm run balance -- --trace orc-open --start 1000000 --out .generated/trace.json
npm test
```

- 默认每组 200 局，--start 是实验序号，映射到实际游戏种子和独立的逐轮影子抽样。相同版本、快照哈希和序号下复现同一结果。单局 trace 包含每轮的购买、标签目标、格子、金币变化、摇盘、冻结、阵容和输赢。不同策略即使使用同一种子，刷新或冻结选择不同也会改变后续货架。
- focus 优先购买目标种族，空队且找不到目标时买一枚能负担的棋子。fallback 记录保底次数，技能仍可生成外族。open 允许过渡棋子、经济和后期辅助。open-no-neutrals 跳过无种族棋子，open-skip-* 跳过指定棋子。默认共 16 组。策略只看当轮可见状态与对手预览，每一步重新评估。每店最多摇 18 次，达到 100 次决策则报错。
- 直接调用游戏商店和战斗引擎。不会为了取胜重抽种子、预测未来货架或回滚。每轮等概率抽取当轮快照中的一套影子。缺轮、规则版本不合、批次不合或非法阵容直接报错，不使用内置对手补位。
- summaries 中 clearRate 是七胜通关率，winRate 是总胜战数除以总战数，meanTrophies 是每局平均胜场。平局扣心。rounds 的分母只含打到该轮的远征。buyAffinity 是目标种族在主动购买棋子中的比例，meanAffinity 是各局最后一战前阵容的平均目标种族比例。双种族只要含目标种族即计入。unsafeCases 给出攻血或总攻击越过安全整数范围的复现序号。
- 通关率用 Wilson 95% 区间，配对差值按每对结果差的样本标准误近似。未出现差异时差值区间记空。这些区间只反映固定影子池与策略下不同种子的波动。它们不能消除影子筛选、策略强弱或后期对手过少造成的偏差。
- 对局数据和结果都保存在忽略提交的 .generated 下。每次复测请确认 meta.hash、ruleset、batchId、start、count 相同，并记下代码版本。
