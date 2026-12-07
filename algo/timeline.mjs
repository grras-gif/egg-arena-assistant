// 时机模型（自研）：把官方回合/缩圈/神符/炮车/塔机制转成可计算的时间价值函数
// 依据：kb/official_full.md 官方公告数值 + algo/data/mined_timing.json 语料锚点
export const ARENA_TIMELINE = {
  // 官方：至少10个选卡回合；每回合免费刷新1次；第9/10回合事件给第5张卡；第7回合后神秘任务绝版
  selectRounds: 10,
  freeRerollPerRound: 1,
  bonusCardRounds: [9, 10],
  questCardLastRound: 7,
  zone: [ // 缩圈：最后安全区保留一个身位(2026-08-13)；毒圈间隔1→0.5s单次50%(2025-08-14)
    { phase: 0, label: '外圈对峙', urgency: 0.25 },
    { phase: 1, label: '中圈压缩', urgency: 0.6 },
    { phase: 2, label: '最终安全区(一个身位)', urgency: 0.95 },
  ],
  poisonTick: { intervalSec: 0.5, damageRatio: 0.5 },
}

export const BRAWL_TIMELINE = {
  // 官方数值：小兵22→24金/近战法防25→30；破塔200→300金；1塔毁→2塔30s 30%减伤；
  // 10分钟前二塔毁→基地30s减伤；塔攻隔1.3s/基地1s/30%护甲穿透
  minionGold: 24, towerGold: 300, waveSec: 30,
  towerShieldAfterT1: { durationSec: 30, reduction: 30 },
  baseShieldRule: { beforeMin: 10, durationSec: 30 },
  towerAtkInterval: { t12: 1.3, base: 1.0, penPct: 30 },
  // 神符争夺区域 + 宝箱怪掉燃料 + 能量炮车（2025-09-26）
  objective: { talismanIntervalSec: 90, boxMonsterIntervalSec: 120, barrelChargeNeed: 3 },
  reviveTime: { under8Level: '延长(官方2024-10-10)', over8: '基准' },
}

export const MAD_TIMELINE = {
  // 疯狂超燃：英雄专属卡 Lv2/9/17；装备卡 Lv3/7/11/15/19；第7安全区3→1.5min
  heroCardLevels: [2, 9, 17], equipCardLevels: [3, 7, 11, 15, 19], zoneShrinkMin: 1.5,
}

/** 竞技场回合价值：什么时候该抢卡/抢任务/保存实力 */
export function arenaRoundValue(state) {
  const R = state.round
  const out = { notes: [], flags: {} }
  if (R <= 2) { out.notes.push('准备期：优先生存与成长卡（坚韧起源/节节高/生机勃勃/经济卡），为后期垫属性') ; out.flags.leaning = 'growth' }
  if (R >= 3 && R <= 5) { out.notes.push('中期：核心输出卡成型窗口（官方数值卡：热熔钻头/夺魂之镰/脉冲光球等）') ; out.flags.leaning = 'core' }
  if (R === 6 || R === 7) {
    out.notes.push('第7回合前是「神秘任务」最后窗口：击杀3/6个→至臻/紫卡，值得主动换血抢击杀')
    out.flags.questWindow = true
  }
  if (R >= 8) { out.notes.push('后期：输出卡收益衰减慢、生存卡价值回升（官方缩圈逼近，容错优先）') ; out.flags.leaning = 'survive' }
  if (R >= 9) { out.notes.push('第9/10回合事件给第5张卡：留刷新次数与金币') ; out.flags.saveReroll = true }
  const zone = ARENA_TIMELINE.zone[Math.min(2, state.zonePhase || 0)]
  out.zone = zone
  out.notes.push(`当前圈：${zone.label}（紧迫度 ${zone.urgency}）`)
  return out
}

/** 大乱斗时间价值：兵线/推塔/资源节点 */
export function brawlTimeValue(state) {
  const t = state.timeSec
  const out = { notes: [], flags: {} }
  if (t < 120) { out.notes.push('对线期(0-2min)：补兵24金/近战兵、优先买第一件核心；官方10分钟前规则使前期推塔价值最高') ; out.flags.pushPriority = 1.2 }
  else if (t < 360) { out.notes.push('中期(2-6min)：神符争夺区域与宝箱怪是主要节奏点（官方2025-09-26机制）；燃料→能量炮车推进') ; out.flags.objectivePriority = 1.4 }
  else { out.notes.push('后期(6min+)：抱团推进基地；官方塔30%护甲穿透，坦克先手') ; out.flags.teamfight = 1.3 }
  const obj = state.objectives
  if (obj.talismanSpawnSec != null) out.notes.push(`神符刷新点：${obj.talismanSpawnSec}s 内到位（神符=限时增益，抢到即开团窗口）`)
  if (obj.boxMonsterUp) out.notes.push('宝箱怪存活：击杀掉燃料（3份可充能己方能量炮车）')
  if (obj.barrelCharged) out.notes.push('能量炮车已充能：立即抱团推进，这是官方给的最强推进窗口')
  if (!state.towers.enemyT1 && state.towers.enemyT2) out.notes.push('已破一塔：2塔有30s 30%减伤（官方），等减伤结束再打2塔')
  return out
}

/** 血量-风险模型：什么时候该撤 / 该换血 */
export function riskModel(state) {
  const hp = state.hpPct
  const minAlly = Math.min(...state.alliesHpPct)
  const out = { retreatScore: 0, engageScore: 0, notes: [] }
  if (hp < 30) { out.retreatScore += 70; out.notes.push('自身<30%生命：撤退优先（除非有圣树庇佑/无敌/急救类卡在手）') }
  else if (hp < 55) { out.retreatScore += 25; out.notes.push('自身半血：避免开团，拉扯等技能CD') }
  else { out.engageScore += 20 }
  if (minAlly < 35) { out.retreatScore += 30; out.notes.push('队友残血：先保人不先开团') }
  if (state.kills - state.deaths >= 3) { out.engageScore += 25; out.notes.push('击杀领先：主动压制，雪球卡价值↑') }
  if (state.deaths - state.kills >= 3) { out.retreatScore += 30; out.notes.push('死亡领先：避战发育，等绝招CD') }
  if (state.myUltReady) out.engageScore += 18
  else out.retreatScore += 12
  const enemyUltUp = Object.values(state.enemyUltReady || {}).filter((v) => v).length
  if (enemyUltUp >= 2) { out.retreatScore += 25; out.notes.push(`敌方${enemyUltUp}人绝招可用：避其锋芒`) }
  return out
}
