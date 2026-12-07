// 职业/高分段行为模型（自研估计器）
// 目标：回答「多少职业选手会这样做」。诚实做法：不假装精确统计，而是
//   用「可核实证据源计数 + 语料热度 + 机制可行性」做校准的贝叶斯式先验，输出带不确定区间的估计。
// 证据层级（已核实，见 kb/）：
//   L1 官方：ban 位征召系统(S13起)、超燃邀请赛、全国总决赛超燃表演赛、巅峰段位体系
//   L2 半职业达人：dya皇甫(314星/全国榜27)、僵尸教授、蛋小坡(314星)、国服耀辞、幸运不想坠机…
//   L3 语料高分段信号句（mined_habits.json kind=HighElo/Majority）
import { corpusHeroHeat, corpusHeroCardWeight, corpusCardWeight, habitsFor, corpusHeroSenti } from './corpus.mjs'
import { AFFINITY } from './data/affinity.mjs'
import { MINED_TIERS } from './data/generated.mjs'

// 语料梯度共识（mine_tiers.mjs 产物，静态注入）
const _tierMap = new Map(MINED_TIERS.map((r) => [r.hero, r]))
function tierConsensus() { return _tierMap }

// 已核实的高分段权威源（B站数据实证，见 kb/esports_verified.md）
export const PRO_SOURCES = [
  { name: 'dya皇甫', credential: '竞技场最高314星/全国榜27；超燃教学系列UP', weight: 3.0 },
  { name: '僵尸教授-', credential: '超燃全职业梯度排行头部UP(百万粉)', weight: 2.8 },
  { name: '蛋小坡', credential: '314星；新赛季专栏解读', weight: 2.5 },
  { name: '耀辞_蛋仔派对', credential: '社区称"国服耀辞"，高分路人王', weight: 2.2 },
  { name: '幸运不想坠机', credential: '出装教学头部(单期124万播放)', weight: 2.0 },
  { name: '大筒木狗蛋GODER', credential: '兵法精读系列', weight: 1.8 },
  { name: '嗨瓜蛋仔派对', credential: '出装教学(单期149万播放)', weight: 1.8 },
  { name: '皖小马_游戏砖家', credential: '功能卡伤害排名(43万播放)', weight: 1.5 },
  { name: '落风蛋仔/三亩星/阿水蛋仔派对', credential: '持续超燃内容产出', weight: 1.2 },
]
const N_AUTHORITIES = PRO_SOURCES.length

// 官方 BP 生态（已证实）：S13 起高分段有 ban 位；大祭司是社区公认的必 ban 候选
export const BAN_PRIORITY = {
  大祭司木西恩: { votes: 4, note: '社区"轮椅"共识 + 官方坦克机制(死者新生复活/绷带)，BP优先级最高（推断级）' },
  双面教师林野: { votes: 3, note: '2026 后期连续增强(官方 2026-02/08)，高分段强势' },
  蛋小红: { votes: 3, note: 'S级共识(2025-2026 多个榜)，官方数值怪' },
  魔鬼蛋: { votes: 2, note: '热度最高(语料 w=43k)，冲锋减伤+投技' },
  DongDong羊: { votes: 2, note: '射手中唯一强团队能力(dya皇甫语)' },
  丧心护士海瑟: { votes: 2, note: '官方2026-08重做增强，刺客榜T0.5' },
}

/** 英雄选用率估计：返回 {pick, band, basis} */
export function estimatePickRate(hero, meta = {}) {
  const heat = corpusHeroHeat(hero)
  const senti = corpusHeroSenti(hero)
  const ban = BAN_PRIORITY[hero]
  const tc = tierConsensus().get(hero)
  const aff = AFFINITY[hero] ? 1 : 0.6 // 数据完备度
  const heatScore = Math.min(1, heat / 45000)
  const sentiScore = Math.max(-0.4, Math.min(0.6, senti.power / 5000))
  // 梯度共识（语料 560 条证据聚合）：T0≈+0.9 … T4≈-0.7
  let tierScore = 0
  if (tc?.consensus != null) tierScore = Math.max(-0.7, Math.min(0.9, 0.9 - tc.consensus * 0.4))
  // 先验：热度 + 口碑 + ban 加成 + 梯度共识；经 sigmoid 压缩
  let logit = -1.4 + heatScore * 2.6 + sentiScore * 1.8 + (ban ? ban.votes * 0.35 : 0) + tierScore * 1.2
  if (meta.enemyCounters?.includes(hero)) logit -= 0.5
  if (meta.myComp?.includes(hero)) logit += 0.2
  const p = 1 / (1 + Math.exp(-logit))
  const band = [Math.max(0.02, p - 0.18), Math.min(0.95, p + 0.18)]
  return {
    pick: Math.round(p * 100) / 100, band: band.map((x) => Math.round(x * 100) / 100),
    basis: { corpusHeat: Math.round(heat), sentiPower: senti.power, banVotes: ban?.votes || 0, tierConsensus: tc?.consensusTier || null, tierEvidence: tc?.mentions || 0, authorityCount: N_AUTHORITIES },
  }
}

/** 出装选择的高分段采用率估计 */
export function estimateBuildAdoption(hero, cards) {
  const cardNames = cards.map((c) => (typeof c === 'string' ? c : c?.card?.name || c?.name)).filter(Boolean)
  let hcSum = 0, cSum = 0, highEloMentions = 0, majorityMentions = 0
  for (const c of cardNames) {
    hcSum += corpusHeroCardWeight(hero, c)
    cSum += corpusCardWeight(c)
  }
  for (const h of habitsFor('HighElo')) if (h.hero === hero && cardNames.some((c) => h.ctx.includes(c))) highEloMentions++
  for (const h of habitsFor('Majority')) if (h.hero === hero && cardNames.some((c) => h.ctx.includes(c))) majorityMentions++
  const aff = AFFINITY[hero]
  const formulaMatch = aff?.prefer && cardNames.every((c) => aff.prefer.some((p) => c.includes(p) || p.includes(c))) ? 1 : 0.55
  // 语料支撑度（0-1）：攻略共现强度 + 高分句 + 主流句
  const evidence = Math.min(1, hcSum / 120 * 0.5 + Math.min(1, highEloMentions / 6) * 0.25 + Math.min(1, majorityMentions / 6) * 0.25)
  let p = 0.18 + evidence * 0.62 + formulaMatch * 0.1
  if (!evidence) p = 0.14 // 无语料支撑 → 低置信低采用率
  const nEff = Math.max(1, N_AUTHORITIES * evidence)
  const halfBand = 0.12 + 0.18 / Math.sqrt(nEff)
  return {
    adoption: Math.round(p * 100) / 100,
    band: [Math.max(0.02, Math.round((p - halfBand) * 100) / 100), Math.min(0.96, Math.round((p + halfBand) * 100) / 100)],
    nAuthoritiesMatched: Math.round(nEff * 10) / 10,
    highEloMentions, majorityMentions,
    interpretation: evidence > 0.6 ? '多数攻略型达人采用（高分段主流）' : evidence > 0.3 ? '相当部分达人采用（常见选择）' : '少数人采用 / 语料支撑不足（低置信）',
  }
}

/** 行动决策的高分段一致率 */
export function estimateActionAdoption(actionKey, state) {
  const table = {
    // 行动 → [基准一致率, 依据]
    contest_talisman: [0.78, '官方神符=限时增益；高分段抢资源共识(语料"抢"高频)'],
    charge_barrel_push: [0.82, '能量炮车是官方最强推进窗口；解说共识抱团'],
    quest_fight_pre_round7: [0.7, '神秘任务第7回合后绝版(官方)，主动换血抢击杀常见'],
    retreat_low_hp: [0.88, '低血撤退是最普适高分习惯'],
    avoid_enemy_ult_window: [0.84, '避绝招窗口是基本功'],
    save_reroll_round9: [0.66, '官方第9/10回合给第5张卡，留刷新是常见策略(攻略提及较少→中置信)'],
    growth_card_prep: [0.62, '准备期成长卡(坚韧起源/节节高)——社区有争议，非所有人都拿'],
    core_damage_card_mid: [0.8, '中期核心输出卡成型是绝对主流'],
    survive_card_late: [0.58, '后期转生存卡在高分段分裂：坦克拿、输出位不拿'],
    tower_before_10min: [0.75, '官方10分钟前二塔毁给基地30s减伤→前期推塔价值最高'],
    wait_tower_shield_expire: [0.72, '官方1塔毁→2塔30s减伤，等减伤结束再打'],
    rotate_to_safe_zone: [0.86, '缩圈走位是最基本共识；最后安全区仅一个身位(官方)'],
    engage_now: [0.55, '主动开团在高分段分化：优势开、均势谨慎'],
    pick_growth_card: [0.6, '准备期成长卡在攻略中常见但非一致'],
    protect_low_ally_first: [0.8, '保人优先于开团是辅助/坦核共识'],
  }
  const base = table[actionKey]
  if (!base) return { rate: 0.5, band: [0.3, 0.7], note: '无先验表条目，给中性估计' }
  const mod = state.zonePhase === 2 && actionKey === 'retreat_low_hp' ? 0.05 : 0
  const p = Math.min(0.97, base[0] + mod)
  return { rate: p, band: [Math.max(0.05, p - 0.12), Math.min(0.98, p + 0.12)], note: base[1] }
}
