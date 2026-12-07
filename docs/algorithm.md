# 超燃竞技场实时决策引擎 —— 算法说明（自研）

> 代码：`algo/*.mjs`（零依赖 ESM）；CLI：`cli.mjs`；验证器：`algo/sim.mjs`
> 数据底座：官方公告数值（`kb/official_full.md`，全部带 URL）+ B 站语料挖掘（`algo/data/mined_*.json`）

## 0. 设计原则

1. **可解释优先**：每个推荐都带 `reasons`，标明来源（官方数值 / 语料热度 / 机制规则）。
2. **诚实分层**：官方数值（高可信）→ 攻略UP共识（中）→ 语料单源（低）。输出中注明置信度。
3. **"多少职业选手会这样做"不造假**：超燃竞技场 2026-11 才进入官方赛事化初期（首届超燃邀请赛报名 2026-11-27 起），不存在公开的职业局统计 API。因此采用**证据加权估计器**（见 §5），输出**带区间**的估计并解释依据，绝不输出伪精确数字。

## 1. 状态模型（`algo/state.mjs`）

统一状态 `State`：

```
mode: arena|brawl|mad, round, timeSec, level, gold, hpPct, alliesHpPct[],
hero, allies[], enemies[], owned[], offers[], kills, deaths, myUltReady,
enemyUltReady{}, zonePhase(0/1/2), objectives{talisman,barrel,boxMonster},
towers{}, EloBand
```

派生特征 `derive()`：`phase`（竞技场按回合 prep/early/mid/late；大乱斗按时间 laning/mid/late）、
`hpRatio`、`minAllyHp`、`snowball`（击杀差）、`zoneUrgency`。

## 2. 出装/选卡效用函数（`algo/card_eval.mjs`）

对每张候选卡 `c` 计算：

```
U(c) = Σ_attr value(attr) × W(attr) × A_hero(attr) × D(attr) × PhaseW(phase,attr)
       + EffectBonus(c, state) + SynergyBonus(c, hero, owned)
       × QualityMult × ModeMult × (1 + HabitBoost)
```

- `W(attr)`：职业需求模板 `CLASS_NEEDS`（战士偏物理/坦克偏生存…官方六职业框架）映射到需求维度。
- `A_hero(attr)`：英雄成长亲和 `AFFINITY`（由官方技能系数推导，如蛋小蓝被动法穿 → mpen 权重高；圆圆子 3% 最大生命伤害 → hp 也算输出）。
- `D(attr)`：边际递减 `1/(1+owned[attr]/90)`，防止无脑堆单一属性。
- `PhaseW`：阶段权重（准备期成长/经济卡↑，中期核心输出↑，后期生存↑）。
- `EffectBonus`：条件触发效果按**当前状态**计价——
  - 减疗（碎星十字弓 40%）↔ 敌方有治疗系（仔仔熊/蛋小绿/僵尸博士/失心熊/蕾娜）
  - 百分比生命伤害 ↔ 敌方坦克数（×1.8/坦克）
  - 反暴击 ↔ 敌方普攻暴击流（劝学/丘丘/DongDong/小粉/星星马）
  - 斩杀/濒危吸血/濒危护盾 ↔ 我方血线
  - 雪球卡（唯我独尊 12/6 击杀、极巨化）按击杀进度折价：`0.35 + min(1, kills/need)×0.5`
  - 神秘任务：仅第 7 回合前有效（官方：第 7 回合后绝版）
- `SynergyBonus`：官方协同（重启回响适配 11 英雄×1.4、超安全气囊需持有气囊、饶舌时刻×饶舌诗人）。
- 语料修正：`语料热度`（B站提及权重，capped ×1.5）与 `该英雄攻略高频提及`（英雄×卡牌窗口共现，capped ×1.6）。

## 3. 时机/行动决策（`algo/timeline.mjs` + engine FSM）

行动集合与打分（每项附官方机制依据）：

| 行动 | 触发条件 | 分数来源 |
|---|---|---|
| 抢神秘任务击杀 | 竞技场 round≤7 且击杀差≥0 | 78（官方：2回合击杀3/6→至臻/紫卡，第7回合后绝版）|
| 向安全区靠拢 | zonePhase≥1 | 60+15×zone（官方：最后安全区一个身位；毒圈 0.5s/单次50%）|
| 留刷新等事件 | round≥9 | 55（官方：第9/10回合给第5张卡）|
| 抢神符 | 大乱斗 talismanSpawn | 80（官方神符=限时增益）|
| 炮车推进 | barrelCharged | 88（官方：燃料×3→能量炮车，最强推进窗口）|
| 打宝箱怪 | boxMonsterUp | 70（燃料来源）|
| 10分钟前推塔 | brawl 且敌1塔在 | 72（官方：早期二塔毁→基地30s减伤）|
| 等2塔减伤结束 | 敌1塔毁 | 58（官方：30s 30%减伤）|
| 撤退/开团 | riskModel | 见下 |

**风险模型**：`retreat/engage` 双分数——自身血线、队友最低血、击杀差、我方/敌方绝招可用数。

**职业一致率**：每个行动附 `estimateActionAdoption(key, state)`（§5）。

## 4. 连招引擎（`algo/combos.mjs`）

技能图 DFS + 时限窗口搜索：

```
maximize  Σ dmg(skill_i) × linkMultiplier + 40 × Σ cc(skill_i)
s.t.      Σ cast(skill_i) ≤ W（窗口：有绝招 5.5s / 无 3.5s）
          同技能不重复（除官方重置类）
```

- `dmg = base + coefAd×物攻 + coefSp×法攻 + extra(最大生命%)`（官方系数，`algo/data/skills.mjs`）
- `linkMultiplier`：官方"技能后下次普攻"卡（动能铁臂 +70% 物攻 / 超载光炮 30+60%法攻）→ 技能后自动插入强化普攻分支
- 语料实证连招做交叉校验（`mined_combos.json`，如魔鬼蛋"跳步→大招"）

## 5. 职业/高分段行为估计器（`algo/pro_model.mjs`）

**诚实的证据分层**（详见 `kb/esports_verified.md`）：

- L1 官方：巅峰段位体系、S13 起 ban 位征召（已证实 3 条视频）、2026 总决赛超燃表演赛、首届超燃邀请赛
- L2 权威玩家/攻略UP（已核实身份与成绩）：dya皇甫（竞技场 314 星/全国榜 27）、僵尸教授（梯度榜头部）、蛋小坡（314 星）、国服耀辞、幸运不想坠机…
- L3 语料信号：`mined_habits.json` 的 HighElo/Majority/BP/Directive 句式（377 条）

**选用率**（sigmoid 先验）：

```
logit = -1.4 + 2.6×min(1, heat/45000) + 1.8×clip(senti/5000, -0.4, 0.6) + 0.35×banVotes
pick = σ(logit)，区间 = pick ± 0.18
```

**出装采用率**：

```
evidence = 0.5×min(1, Σ英雄×卡共现/120) + 0.25×min(1, HighElo句/6) + 0.25×min(1, Majority句/6)
adoption = 0.18 + 0.62×evidence + 0.1×公式匹配
band = adoption ± (0.12 + 0.18/√(N_authorities×evidence))
```

解释文案随 evidence 分档：>0.6 "多数攻略型达人采用（高分段主流）"、>0.3 "相当部分达人采用"、否则 "少数人采用/低置信"。

**行动一致率**：先验表（12 个行动）+ 状态修正，输出区间与依据句。

## 6. 配队推荐（`algo/team.mjs`）

```
score(cand) = 覆盖边际(+30 补缺职业 / +8 输出位) − 10×(缺坦克) − 8×(缺辅助) − 12×(零输出)
            + Σ协同(±21) + Σ克制(+16/敌) + 语料强度(±25) + 治疗系对策(+8)
```

协同库（`SYNERGY_PAIRS`）：红绿灯（黑拳×蛋小红，官方转载稿）、附身×蛋小红（社区共识）、
双辅助毒圈洗澡（语料实证）、双前排路障+复活（官方机制）等 9 组。
克制库：刺客→前排保人、坦克→法师百分比、射手→刺客切入、治疗系→减疗。

## 7. BP 建议（`algo/engine.mjs#bpAdvice`）

基于：语料热度 + 社区口碑 + ban 优先级（大祭司木西恩"轮椅"共识×4 / 林野连续增强×3 / 蛋小红 S 级×3…）。
注明推断级（S13 才有 ban 位，样本少）。

## 8. 蒙特卡洛验证（`algo/sim.mjs`）

简化 ECE（Effective Combat Effectiveness）离散回合对战：

```
ECE_out = (ad×0.55 + sp×0.55 + as×0.8 + cdr×1.2 + pen×1.4 + mpen×1.4 + crit×1.1) × (1+dmgAmp%) × 职业系数
ECE_survive = hp×(1+(ad+rd)/260)×(1+regen/120)×(1+shield/300)×职业系数
每回合交换伤害：dmg = out×22 / (survive/6)
```

四策略在同一场景（同 offer 序列、同对手出牌）对比：`engine`（本引擎）vs `damageOnly`（贪心属性和）
vs `popular`（热度+模板）vs `random`。当前结果（n=300, seed=42）：engine 81% vs 随机 40.3%，
较基线 +14.9pt。**注意**：这是线性化模型，用于验证"情境感知选卡优于无脑堆属性"，不是真实胜率预测。

## 9. 数据流水线（`scripts/`）

```
dsh-bili-watch CLI（搜索/评论/弹幕/截帧）
  → collect_search.mjs（76 组关键词×2排序 → search_all.json 1139 条）
  → collect_roster.mjs（24 组角色全谱关键词 → roster_all.json 342 条）
  → collect_deep.mjs（分层深采 view/评论/弹幕/videoshot → raw/BV*/ 149 条）
  → collect_ocr.mjs / collect_priority.mjs（720p 下载→抽帧→OCR.space+tesseract 混合 OCR → ocr/BV*/ocr.json）
  → mine_structured.mjs（官方词表锚定：角色热度/卡牌数值/角色×卡牌/连招/时机/习惯句 → algo/data/mined_*.json）
  → aggregate_kb.mjs（kb/mined_corpus_v1.md 等）
agent-1/2 调研（官方公告 114 篇 + 赛事体系）→ kb/official_full.md, kb/esports_verified.md
```

## 10. 已知边界（不装懂清单）

1. 竞技场装备卡原价表、英雄初始属性面板、全技能初始数值：官方未公开（缺口见 agent-1 报告 §6）。
2. "职业选手"在超燃语境下多为达人/半职业（官方赛事化刚起步），估计器输出的是**该群体的行为分布**。
3. OCR 语料有噪声（游戏 UI stylized 字体），已用质量分过滤（score>0.25）+ 去重，但卡牌数值提取仍有误差。
4. 简化对战模型不含走位/技能命中/控制链交互。
