# 幸运远征队

每局最多九战的单机构筑原型。玩家在商店的 4×4 轮盘发展阵容，再观看自动战斗。支持手机竖屏和桌面浏览器。角色动画来自仓库的 `Assets/Game/Art`。

商店每次出三张棋子，第四格各有 50% 的概率出法术或魔法标签。把棋子或法术卡拖进轮盘购买，棋子可放入指定空格。把商店标签拖到棋子上，松手同时扣费贴标。已持有的标签以 0 金币卡留在手牌中，也可以拖到棋子上使用。每枚棋子至多保留一枚标签，标签显示在棋子格右上角。中心标签在付费转动轮盘时优先落入中央四格。角落标签在棋子处于最外侧任一角格时附加一次技能激活，每次转动最多一次。战斗标签可以追加命中、生成分身、恢复生命、增加护盾或在阵亡时强化其他友方。成长标签在开战前永久强化棋子。第 2、4、6 战获胜各获得一枚移除标签。

此版本使用独立的新档键，打开后从第一间商店开始。

自动交战时，棋子向最近的敌人移动，进入射程后停下攻击。已锁定目标在存活且仍处于射程内时持续有效，目标阵亡或离开射程后重新就近选敌。双重和三重的额外命中也按距离选敌。

## 商店动效工坊

打开 [入场特效](./studio.html#entry) 试买。预览用独立阵容，支持拖放、点击和连续购买。点击「单次入场」或「连续购买 ×4」观察固定落点，点阶段色条定位，拖时间轴逐帧查看。高亮、松手、飞行、落地、波及和预览节奏分别可调。用「重置试买」补回整手牌。

[手牌页](./studio.html#hand) 可切换构图和背景，用 7 张、12 张检查卡牌遮挡。导入旧 RB2 会保留原有参数，选择「套用试玩牌面」可换成当前线上牌面。六页方案合并导出，入场参数在 `entry` 字段。正式商店和工坊使用同一个播放模块，购买先结算，动画独立播放。系统开启减少动态效果时，正式商店直接显示结算结果。

## 运行

从仓库根目录安装 Node.js 24 后执行：

```sh
cd web
npm ci
npm run dev
```

同一局域网的手机可通过终端显示的 Network 地址试玩。运行 `npm run build` 生成 `dist/`。使用 `npm test` 检查商店结算、战斗补员、阵亡成长和九战流程。

运行 `node scripts/simulate-difficulty.mjs 1200 200000` 测算默认每店摇两次的策略。相同种子下可加 `--tags` 比较允许购买并贴标签、`--recruit` 比较只招募、`--spin` 比较每店摇四次、`--grow` 比较后期逐步多摇，或用 `--skip-recruit=4` 测试第四店跳过单位购买。

[商店轮盘改造方案](../docs/ROLLBOUND-商店轮盘改造方案.md)

## 美术素材参考

- pixStuff 的 [100 Pixel Art Magic Scrolls #2](https://pixstuff.itch.io/100-pixel-art-magic-scrolls-2) 收录 64 × 64 的像素魔法卷轴。作者页提供样张、完整素材表和使用说明。

## 服务器阵容日志

记录版通过同源 `/api/battle-lineups` 把开场阵容写入 D1。一次开战对应一个 `battleId`，战果和战斗步数在同一条记录上补齐。`runId` 可关联同次远征的各轮，`seed` 和 `ruleset` 可用于复盘对应版本。开场分身包含 `cloneOf`，候补按实际入场顺序记录。连接中断时，未确认的记录会在回到页面、恢复网络或下一次战斗时重试。

商店或结算页的「导出阵容日志」会下载 NDJSON，每行对应一场战斗。可用 `pandas.read_json("rollbound-lineups.ndjson", lines=True)` 读取。服务端只保存规则版本、随机种子、开战时间、轮次、阵容、已装填火球数与战果。

部署记录版时，从仓库根目录用 `VITE_LINEUP_LOGGING=1 npm --prefix web run build` 构建客户端，再运行 `node web/scripts/build-recorded-site.mjs` 打包 Worker。部署目录的 `.openai/hosting.json` 声明 `d1: "DB"`，生产数据库部署时应用 `drizzle/` 的迁移。阵容日志采集由记录版启用。

## GitHub Pages 试玩采集

配置上传地址后，完成一局远征时，网页版会上传开场阵容、轮次、规则版本、随机种子、战果和步数。Worker 把完整记录写入 `newkey_version1:<16 位结算毫秒时间戳>:<runId>`。相同上报重试复用原来的 key。当前远征的待提交阵容随存档恢复，提交成功后从存档移除明细。单局报告使用 `schemaVersion: 1`，每场战斗沿用 `LineupRecord`。

导出按 `newkey_version1:` 前缀分页汇总。部署后的导出会分批迁移 `run:` 和 `playtest:all`。Worker 校验新 key 的完整内容和可枚举性后清理迁移来源。过渡期间导出按 `runId` 合并两种格式，`migrationComplete` 表示旧 key 已清理完毕。

Cloudflare Workers Builds 使用仓库根目录的 `wrangler.jsonc`。连接 `main` 时，Worker 名填 `rollbound`，根目录留空或填 `/`，Build command 留空，Deploy command 填 `npx --yes wrangler@4 deploy`。部署会绑定 `PLAYTEST_RUNS` 和串行写入使用的 `PLAYTEST_ARCHIVE`。

也可以登录 Cloudflare 后，从仓库根目录运行以下命令。

```sh
npx wrangler@4 login
npx wrangler@4 deploy
```

GitHub Pages 默认使用 `https://rollbound.cardinal-99.workers.dev/api/lineup-runs`。更换服务时，在 Actions variables 中把 `ROLLBOUND_PLAYTEST_RUNS_URL` 设为新的公开上传地址，然后运行 **Build and deploy ROLLBOUND**。Worker 从 `https://saiqi1999.github.io` 接收 JSON，开启请求限流和数据格式校验。

在 GitHub Pages 页面底部展开「试玩记录」，点击「导出 JSON」可下载共享的匿名对局档案。文件的 `runs` 按 `runId` 保存完整的各轮记录，可用于模拟和筛选影子对手。

分析时由受授权的环境设置 `CLOUDFLARE_ACCOUNT_ID`、`ROLLBOUND_KV_NAMESPACE_ID` 和仅有 **Workers KV Storage Read** 权限的 `CLOUDFLARE_API_TOKEN`。从仓库根目录导出，每行是一局，可展开 `battles` 按规则版本、轮次或战果分析。

```sh
node web/scripts/export-playtest-runs.mjs > rollbound-playtest-runs.ndjson
```

## 影子对战

每战独立从当前规则的认可池均匀抽取一套影子，保留阵容的首发、候补、攻血、护甲和标签。某轮尚未拿到影子时，网页会在进店或开战前再次请求。仍无影子的轮次使用关卡阵容。网页底部的「试玩记录」显示已取得影子的战次。

### 筛选算法

1. 从试玩档案只取 `BATTLE_RULESET` 对应的阵容。同轮阵容互打，候选始终作为影子方。取影子胜率在 10%–50%（含边界）的候选。每个有向配对打一场，第 8、9 战因样本少，用八个种子各打一场。平局计入总场次，开场火球不计入阵容筛选。
2. 阵容向量由种族占比和棋种占比组成。首发权重 1，候补权重 0.5，多种族按均分计入。两套阵容的距离为种族归一化 L1 距离的 40% 加棋种归一化 L1 距离的 60%。这里的归一化 L1 距离等于各维占比差绝对值之和的一半，取值 0–1。相同首发与候补、棋种、面板和标签的阵容按一套算。
3. 每战用固定种子随机挑第一套。其后遍历合格候选，对每套计算与已选池的最近距离和平均距离。以 **2/3 × 最近距离 + 1/3 × 平均距离** 计分，分数最高者入池。已选池中每一套都给平均项贡献距离。同类选得越多，同类候选的平均距离越低；在最近距离相同的情况下，它会更晚入选。
4. 每战目标 15 套。合格的不同阵容不足 15 套时，使用实际可选数量。

### 本次计算结果

用规则 5 的 53 局、336 个阵容在本地模拟 15,748 场，选出 110 套，来自 46 局。表中胜率为各入选影子对同轮档案阵容的本地模拟胜率均值。

| 战次 | 阵容样本 | 合格候选 | 入池 | 平均影子胜率 |
|---:|---:|---:|---:|---:|
| 1 | 53 | 18 | 15 | 26.8% |
| 2 | 53 | 24 | 15 | 32.9% |
| 3 | 53 | 18 | 15 | 27.4% |
| 4 | 43 | 18 | 15 | 28.7% |
| 5 | 41 | 17 | 15 | 28.3% |
| 6 | 38 | 14 | 14 | 30.7% |
| 7 | 37 | 15 | 15 | 31.7% |
| 8 | 12 | 4 | 4 | 32.1% |
| 9 | 6 | 2 | 2 | 30.0% |

云端批次 `density-15-v1` 实际写入 110 套，来自 45 局。各战入池数量与表中一致。连续 10 次从试玩接口抽样，九战均返回新批次。第 3 战有一套云端入选阵容在本地模拟中胜了 5 / 52 场，胜率 9.6%，接近 10% 入围线。

### 重算和发布

从网页导出 JSON 后，在仓库根目录运行以下命令复测。输出为各战的模拟和筛选汇总。

```sh
node --experimental-strip-types web/scripts/select-shadow-opponents.mjs rollbound-playtest-all.json > shadow-selection-report.json
```

更新 `web/src/shadow-selection.ts` 中的批次 ID 后部署主分支，在试玩页「试玩记录」点击「写入认可名单」。Durable Object 从 Cloudflare 档案读取现行规则记录，通过同一套算法重算。计算成功后一次写入 KV 的 `mirror:approved`，并保留上次的池快照。响应包含新批次 ID、各战数量和总数。重复点击同一批次会返回已有结果。
