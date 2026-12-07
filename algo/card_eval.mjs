// ══════════════════════════════════════════════════════════════
// 卡牌评估引擎（自研核心之一）：U(card | state)
// 模型：属性需求向量 × 官方数值 × 阶段曲线 × 状态条件 × 协同组合 × 边际递减 × 品质 × 克制
// 每个决策都产出可解释 reason（附数据来源）
// ══════════════════════════════════════════════════════════════
import { HEROES, byName } from './data/heroes.mjs'
import { CARDS, resolveCard } from './data/cards.mjs'
import { AFFINITY, CLASS_NEEDS, CARD_ATTR_TO_NEED } from './data/affinity.mjs'
import { corpusCardWeight, corpusHeroCardWeight, corpusHabitMatch } from './corpus.mjs'

const QUALITY_MULT = { 至臻: 1.35, 紫: 1.15, 蓝: 1.0 }

// 阶段权重：属性 → 该阶段的重要度
const PHASE_W = {
  prep: { hp: 1.2, regen: 1.2, gold: 1.3, cdr: 0.8, ap: 0.6, sp: 0.6, def: 1.0, as: 0.5, mobility: 0.7 },
  early: { hp: 1.0, regen: 0.9, gold: 1.1, cdr: 0.9, ap: 1.0, sp: 1.0, def: 0.9, as: 0.9, mobility: 0.8 },
  mid: { hp: 0.95, regen: 0.7, gold: 0.8, cdr: 1.1, ap: 1.25, sp: 1.25, def: 0.9, as: 1.1, mobility: 1.0 },
  late: { hp: 1.15, regen: 0.9, gold: 0.5, cdr: 1.2, ap: 1.1, sp: 1.1, def: 1.1, as: 1.1, mobility: 1.1 },
  laning: { hp: 1.05, regen: 1.1, gold: 1.1, cdr: 0.9, ap: 0.9, sp: 0.9, def: 1.0, as: 0.9, mobility: 0.8 },
}
const phaseKey = (d) => (d.phase === 'prep' || d.phase === 'early' || d.phase === 'mid' || d.phase === 'late') ? d.phase : d.phase

/** 敌方阵容特征 */
function enemyProfile(enemies) {
  const hs = enemies.map((e) => byName[e] || HEROES.find((h) => e.includes(h.name))).filter(Boolean)
  const tanks = hs.filter((h) => h.cls === '坦克').length
  const assassins = hs.filter((h) => h.cls === '刺客').length
  const supports = hs.filter((h) => h.cls === '辅助').length
  const ranged = hs.filter((h) => ['法师', '射手'].includes(h.cls)).length
  const avgEngage = hs.length ? hs.reduce((a, h) => a + h.engage, 0) / hs.length : 5
  return { tanks, assassins, supports, ranged, avgEngage, hs }
}

/** 已持有卡牌的属性覆盖（用于边际递减与组合） */
function ownedProfile(owned) {
  const prof = { ap: 0, sp: 0, hp: 0, ad: 0, rd: 0, as: 0, cdr: 0, pen: 0, mpen: 0, crit: 0, mcrit: 0, ls: 0, heal: 0, shield: 0, ms: 0 }
  for (const name of owned) {
    const c = resolveCard(name)
    if (!c) continue
    for (const [k, v] of Object.entries(c.stats || {})) if (k in prof) prof[k] += v
  }
  return prof
}

/** 单卡效用 */
export function scoreCard(cardName, state, derived, ctx = {}) {
  const card = resolveCard(cardName)
  if (!card) return null
  const hero = byName[state.hero] || HEROES.find((h) => (state.hero || '').includes(h.name))
  const cls = hero ? hero.cls : '特殊'
  const aff = (hero && AFFINITY[hero.name]) || {}
  const needBase = CLASS_NEEDS[cls] || CLASS_NEEDS['特殊']
  const pk = phaseKey(derived)
  const phW = PHASE_W[pk] || PHASE_W.mid
  const ep = enemyProfile(state.enemies)
  const own = ownedProfile(state.owned)
  const reasons = []
  let score = 0

  // 1) 属性基础分：官方数值 × 职业需求 × 阶段权重
  // 伤害类型匹配：官方成长系数定主属性（AFFINITY.scales），错配属性大幅降权
  const scales = aff.scales || {}
  const isMagicHero = (scales.sp || 0) > (scales.ap || 0) || cls === '法师'
  const isPhysHero = (scales.ap || 0) > (scales.sp || 0) || ['战士', '刺客', '射手'].includes(cls)
  const TYPE_PENALTY = { ap: 0.3, crit: 0.35, pen: 0.35, ls: 0.5, sp: 0.3, mpen: 0.35, mcrit: 0.35, mls: 0.5 }
  for (const [attr, value] of Object.entries(card.stats || {})) {
    const needs = CARD_ATTR_TO_NEED[attr] || ['damage']
    let w = 0
    for (const n of needs) w += (needBase[n] ?? 0.5) * (phW[needs.includes('damage') ? 'ap' : n] ?? 1)
    // 英雄成长亲和度修正（官方系数：ap/sp/hp scaling）
    if (aff.scales && attr in aff.scales) w *= aff.scales[attr]
    // 边际递减：同类属性已堆很多 → 平方根衰减
    if (attr in own && own[attr] > 0) w *= 1 / (1 + own[attr] / 90)
    // 伤害类型错配修正：法师拿物攻 / 物理拿法攻 → ×0.3
    if (isMagicHero && ['ap', 'crit', 'pen'].includes(attr)) w *= TYPE_PENALTY[attr]
    if (isPhysHero && ['sp', 'mpen', 'mcrit'].includes(attr)) w *= TYPE_PENALTY[attr]
    score += value * w
    if (value > 0 && w > 0.6) reasons.push(`+${attr}${value}（职业需求×${w.toFixed(2)}）`)
  }
  // 特殊效果属性（effect 字段）
  const eff = card.effect || {}
  if (eff.damageReduction && state.hpPct < 70) { score += eff.damageReduction * 1.4; reasons.push(`减伤${eff.damageReduction}%（低血线价值↑）`) }
  if (eff.emergencyLs && state.hpPct < 45) { score += eff.emergencyLs * 1.6; reasons.push(`濒危吸血${eff.emergencyLs}%`) }
  if (eff.emergencyShield && state.hpPct < 40) { score += eff.emergencyShield * 1.5; reasons.push(`濒危护盾${eff.emergencyShield}%最大生命`) }
  if (eff.execute && ep.hs.some((e) => e.hp < 420)) { score += eff.execute * 1.2; reasons.push('斩杀低血量脆皮') }
  if (eff.executeHeal && state.alliesHpPct.some((x) => x < 40)) { score += eff.executeHeal * 1.5; reasons.push('保残血队友') }
  if (eff.pctHpDmg || eff.pctHpBurn || eff.pctTargetMissingHp) {
    const vsTank = ep.tanks > 0 ? 1.8 : 1
    score += 30 * vsTank * (aff.scales?.hp ? 1.2 : 1); reasons.push(`百分比生命伤害${ep.tanks ? '（克制敌方坦克×1.8）' : ''}`)
  }
  if (eff.antiHeal && (ep.supports > 0 || ep.hs.some((e) => ['仔仔熊', '蛋小绿', '僵尸博士', '失心熊', '蕾娜'].includes(e.name)))) {
    score += 45; reasons.push(`减疗40%（针对敌方治疗${ep.supports}人）`)
  }
  if (eff.antiTank && ep.tanks > 0) { score += 40 * ep.tanks; reasons.push(`巨人猎手体型增伤（对面${ep.tanks}坦克）`) }
  if (eff.antiCrit && ep.hs.some((e) => ['劝学小子', '仙人掌丘丘', 'DongDong羊', '蛋小粉', '瑶光星星马'].includes(e.name))) { score += 30; reasons.push('反普攻暴击') }
  if (eff.thorns && ep.avgEngage >= 7) { score += 25; reasons.push('反伤克制近战贴脸') }
  if (eff.snowball) {
    const need = state.mode === 'arena' ? 6 : 12
    const prog = Math.min(1, state.kills / need)
    if (prog >= 1) { score += 55; reasons.push(`雪球卡已触发(${state.kills}/${need}击杀)`) }
    else score *= 0.35 + prog * 0.5, reasons.push(`雪球卡未触发(${state.kills}/${need})，按进度折价`)
  }
  if (eff.snowballHp && cls === '坦克') {
  const prog = Math.min(1, state.kills / 6)
  score *= 0.4 + prog * 0.6
  if (prog > 0) reasons.push(`雪球成长需击杀叠加(${state.kills}/6)`)
}
  if (eff.surviveDeath && derived.snowball < 0) { score += 40; reasons.push('容错（劣势局）') }
  if (eff.levelGapDmg && ctx.myLevelAdvantage) { score += 30; reasons.push('等级压制增伤') }
  if (eff.levelAmp && (state.mode === 'mad' || state.round >= 4)) { score += 35; reasons.push('升级属性放大') }
  if (eff.gold || eff.goldPct) {
    const ecoNeed = state.mode === 'brawl' ? 1.2 : 1.0
    score += ((eff.gold || 0) + (eff.goldPct || 0) * 0.5) * ecoNeed * (state.economyPressure > 0 ? 1.3 : 1)
    reasons.push(`经济卡（每回合金币）`)
  }
  if (eff.objective && (state.objectives.talismanSpawnSec != null || state.mode !== 'arena')) { score += 20; reasons.push('神符体系') }
  if (eff.questAggro && state.round <= 7 && derived.kdDiff >= 0) { score += 35; reasons.push('神秘任务：2回合击杀3/6→高稀有卡（第7回合后绝版）') }
  if (eff.mobility && ep.assassins > 0) { score += 20; reasons.push('机动反刺客') }
  if (eff.block && ep.avgEngage >= 8) { score += 20; reasons.push('格挡贴脸近战') }
  if (eff.defToHeal && cls === '坦克') { score += 25; reasons.push('双防转治疗强度（官方 0.14-0.35%/点）') }
  if (eff.dashShield || eff.dashDef || eff.dashAmp) {
    const needMob = needBase.mobility || 0.5
    score += 25 * needMob; reasons.push('位移联动')
  }
  if (eff.cc && needBase.cc > 0.6) { score += 20; reasons.push('补充控制') }
  if (eff.healPct && needBase.sustain > 0.7) { score += 20 }
  if (eff.shieldSpPct) {
    const spScale = (aff.scales?.sp || (cls === '法师' ? 1 : 0.4))
    const bonus = eff.shieldSpPct / 100 * 45 * spScale
    score += bonus
    reasons.push(`法攻转化护盾(+${eff.shieldSpPct}%法攻，官方)`)
  }
  // 通用效果兜底：未识别但官方有数值的效果按近似价值计分（避免 0 分）
  if (!reasons.length) {
    const effCount = Object.keys(eff).length
    if (effCount) { score += 12 + effCount * 4; reasons.push(`特殊效果卡（${Object.keys(eff).slice(0, 3).join('/')}）`) }
  }

  // 2) 技能联动（官方"技能后下次普攻"类装备 ↔ 英雄技能频率）
  if (eff.skillThenAuto && hero) {
    const skillHeavy = ['宁红夜', '魔鬼蛋', '双面教师林野', '蛋小红', '冷面千金竹月', '蛋小黑'].includes(hero.name)
    score *= skillHeavy ? 1.25 : 1.1
    reasons.push('技能-普攻联动卡')
  }
  if ((eff.autoAmp || eff.chain) && hero && ['射手', '战士'].includes(hero.cls) && (aff.scales?.as || 0) >= 0.6) { score *= 1.2; reasons.push('普攻流强化') }
  if (eff.battery && hero && ['法师'].includes(hero.cls)) { score += 15 }
  if (eff.globalCdr) {
    const cdrNeed = needBase.cooldown || 0.5
    score += 30 * cdrNeed * (1 - Math.min(0.7, own.cdr / 40))
    reasons.push(`全技能冷却压缩（已堆CDR ${own.cdr}%）`)
  }
  if (eff.cdReset) { score *= 1.05 }

  // 3) 专属协同（官方英雄卡/适配列表）
  if (card.synergyHero && hero && (hero.name.includes(card.synergyHero) || card.synergyHero.includes(hero.name))) {
    score *= 1.3; reasons.push(`英雄专属协同（${card.synergyHero}）`)
  }
  if (card.name === '重启回响' && hero && /蛋小黄|失心熊|极光女神|刺猬绷绷|袋鼠嘟宝|僵尸博士|玫瑰骑士|雷霆太奶|大祭司木西恩|圆圆子/.test(hero.name)) {
    score *= 1.4; reasons.push('重启回响官方适配英雄')
  }
  if (card.name === '仔仔熊的礼物' && hero && (hero.cls === '辅助' || state.allies.some((a) => a.includes('仔仔熊')))) { score *= 1.25; reasons.push('辅助体系礼物卡') }
  if (card.name === '超安全气囊' && state.owned.some((o) => o.includes('安全气囊'))) { score *= 1.5; reasons.push('需持有安全气囊：层数×3') }

  // 4) 语料权重（B站实证：该卡×该英雄被攻略提及的热度）
  const cw = corpusCardWeight(card.name)
  const hw = corpusHeroCardWeight(hero?.name, card.name)
  if (cw > 0) { score *= 1 + Math.min(0.5, cw / 4000); reasons.push(`语料热度 ${cw.toFixed(0)}`) }
  if (hw > 0) { score *= 1 + Math.min(0.6, hw / 300); reasons.push(`该英雄攻略高频提及(${hw.toFixed(1)})`) }

  // 5) 品质基线
  const q = Array.isArray(card.quality) ? card.quality.sort((a, b) => (QUALITY_MULT[b] || 1) - (QUALITY_MULT[a] || 1))[0] : card.quality
  if (q && QUALITY_MULT[q]) score *= QUALITY_MULT[q]

  // 6) 模式适配
  if (card.mode === 'brawl' && state.mode === 'arena') score *= 0.3
  if (card.mode === 'arena' && state.mode === 'brawl') score *= 0.35

  // 7) 时机语料修正（回合/时间点附近的习惯句）
  const habit = corpusHabitMatch(hero?.name, card.name)
  if (habit) { score *= 1 + habit.boost; reasons.push(`社区/高分段习惯 ${habit.kind}`) }

  return { card, score: Math.round(score * 10) / 10, reasons: reasons.slice(0, 6) }
}

/** 对当前 offers 全量评分排序；排除已持有过多重复 */
export function evaluateOffers(state, derived, ctx = {}) {
  const out = []
  for (const name of state.offers) {
    const r = scoreCard(name, state, derived, ctx)
    if (r) out.push(r)
  }
  out.sort((a, b) => b.score - a.score)
  return out
}
