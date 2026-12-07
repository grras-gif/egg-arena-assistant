// ══════════════════════════════════════════════════════════════════════
// 超燃竞技场实时决策引擎（自研主引擎）
// 输入：对局状态 → 输出：出装推荐 / 行动决策 / 连招 / 配队 / 职业一致率
// 可解释：每个结论附 reasons（官方数值 / 语料证据 / 机制规则）
// ══════════════════════════════════════════════════════════════════════
import { HEROES, byName, CLASSES } from './data/heroes.mjs'
import { CARDS, resolveCard, SUMMONERS } from './data/cards.mjs'
import { AFFINITY } from './data/affinity.mjs'
import { makeState, derive } from './state.mjs'
import { evaluateOffers, scoreCard } from './card_eval.mjs'
import { comboPlan, burstTable } from './combos.mjs'
import { arenaRoundValue, brawlTimeValue, riskModel } from './timeline.mjs'
import { estimateBuildAdoption, estimateActionAdoption, estimatePickRate, BAN_PRIORITY } from './pro_model.mjs'
import { recommendTeam } from './team.mjs'
import { corpusHeroHeat, corpusHeroSenti, corpusCardWeight } from './corpus.mjs'

/** 主入口 */
export function decide(input) {
  const state = input.__isState ? input : makeState(input)
  const d = derive(state)
  const hero = byName[state.hero] || HEROES.find((h) => (state.hero || '').includes(h.name))
  if (!hero) throw new Error(`未知英雄：${state.hero}`)

  const out = {
    hero: hero.name, cls: hero.cls, mode: state.mode, round: state.round, timeSec: state.timeSec,
    build: null, action: null, combo: null, team: null, pro: null, summoner: null,
  }

  // 1) 出装/选卡推荐
  if (state.offers && state.offers.length) {
    const scored = evaluateOffers(state, d, { myLevelAdvantage: d.kdDiff >= 2 })
    out.build = {
      ranked: scored.slice(0, 6).map((s) => ({ card: s.card.name, type: s.card.type, score: s.score, why: s.reasons })),
      pick: scored[0] ? scored[0].card.name : null,
      skipIfNoneAbove: scored.length && scored[0].score < 25 ? '当前offer质量低，倾向刷新/保留金币' : null,
    }
    out.pro = { buildAdoption: estimateBuildAdoption(hero.name, scored.slice(0, 3).map((s) => s.card.name)) }
  }

  // 2) 行动决策（FSM + 效用）
  const risk = riskModel(state)
  const timeline = state.mode === 'arena' ? arenaRoundValue(state) : brawlTimeValue(state)
  const actions = []
  const push = (key, label, score, why, tag) => actions.push({ key, label, score: Math.round(score), why, tag })

  // 竞技场：任务窗口 / 圈压力 / 刷新经济
  if (state.mode === 'arena') {
    if (timeline.flags.questWindow && state.kills - state.deaths >= 0) push('quest_fight_pre_round7', '抢神秘任务击杀（换血值得）', 78, '第7回合后神秘任务绝版；击杀3/6给至臻/紫卡（官方机制）', 'objective')
    if (state.zonePhase >= 1) push('rotate_to_safe_zone', `向安全区靠拢（${timeline.zone.label}）`, 60 + state.zonePhase * 15, '毒圈间隔0.5s/单次50%（官方）；最后安全区仅一个身位', 'position')
    if (timeline.flags.saveReroll) push('save_reroll_round9', '留刷新次数等第9/10回合事件', 55, '第9/10回合事件给第5张卡（官方）', 'cardEconomy')
    if (state.round <= 2) push('pick_growth_card', '准备期拿成长/生存卡', 62, '坚韧起源/节节高/生机勃勃为后期垫属性', 'cardEconomy')
  }
  // 大乱斗：资源与推塔
  if (state.mode === 'brawl') {
    if (state.objectives.talismanSpawnSec != null) push('contest_talisman', '抢占神符（限时增益=开团窗口）', 80, '官方神符体系：抢到即强势期', 'objective')
    if (state.objectives.barrelCharged) push('charge_barrel_push', '能量炮车已充能：抱团推进', 88, '炮车是官方最强推进窗口（2025-09-26机制）', 'objective')
    if (state.objectives.boxMonsterUp) push('kill_box_monster', '打宝箱怪攒燃料（3份=炮车）', 70, '燃料→能量炮车（官方）', 'objective')
    if (state.timeSec < 600 && state.towers.enemyT1) push('tower_before_10min', '10分钟前推塔价值最高', 72, '官方：二塔早期被毁→基地30s减伤护盾', 'push')
    if (!state.towers.enemyT1 && state.towers.enemyT2) push('wait_tower_shield_expire', '等2塔减伤结束再打', 58, '官方：1塔毁后2塔30s内30%减伤', 'push')
  }
  // 通用风险
  if (risk.retreatScore > 60) push('retreat_low_hp', '撤退保命', risk.retreatScore, risk.notes.slice(0, 2).join('；'), 'risk')
  else if (risk.engageScore > risk.retreatScore + 15) push('engage_now', '开团/压制', risk.engageScore, risk.notes.slice(0, 2).join('；'), 'risk')
  if (state.alliesHpPct.some((x) => x < 35) && ['辅助', '坦克'].includes(hero.cls)) push('protect_low_ally_first', '先保残血队友', 76, '队友<35%血；保人优先于开团', 'team')

  actions.sort((a, b) => b.score - a.score)
  out.action = {
    top: actions.slice(0, 4),
    timelineNotes: timeline.notes,
    risk: { retreat: risk.retreatScore, engage: risk.engageScore, notes: risk.notes },
  }
  out.action.top.forEach((a) => { a.proMatch = estimateActionAdoption(a.key, state) })

  // 3) 连招
  const ownedCards = state.owned.map((n) => resolveCard(n)?.name).filter(Boolean)
  const atkEst = estimateAttack(hero, ownedCards)
  const enemyTargets = state.enemies.map((e) => byName[e] || HEROES.find((h) => e.includes(h.name))).filter(Boolean)
  const combo = comboPlan(hero.name, {
    atk: atkEst.ad, ap: atkEst.sp, windowSec: state.myUltReady ? 5.5 : 3.5,
    owned: ownedCards, targetHp: enemyTargets[0] ? 520 : 500,
  })
  if (combo) {
    combo.canKillTargets = enemyTargets.filter((t) => combo.totalDamage >= estEffectiveHp(t, ownedCards)).map((t) => t.name)
    out.combo = combo
  }

  // 4) 配队
  if (state.enemies.length || state.allies.length) {
    out.team = teamAnalysis(state, hero)
    if (out.team.allyNames.length + out.team.enemyNames.length) {
      out.team.rec = recommendTeam({ allies: out.team.allyNames, enemies: out.team.enemyNames, mode: state.mode }).rec
    }
  }

  // 5) 召唤师技能
  out.summoner = pickSummoner(hero, state, risk)

  return out
}

/** 估算英雄当前属性（基于卡牌） */
export function estimateAttack(hero, ownedCards) {
  let ad = 40 + (hero.cls === '战士' || hero.cls === '刺客' || hero.cls === '射手' ? 25 : 8)
  let sp = 40 + (hero.cls === '法师' ? 30 : 8)
  let hp = 420, ad_ = 20, rd_ = 20, as = 0, cdr = 0
  for (const n of ownedCards) {
    const c = resolveCard(n)
    if (!c) continue
    ad += c.stats.ap || 0; sp += c.stats.sp || 0; hp += c.stats.hp || 0
    ad_ += c.stats.ad || 0; rd_ += c.stats.rd || 0; as += c.stats.as || 0; cdr += c.stats.cdr || 0
  }
  const aff = AFFINITY[hero.name]
  if (aff?.scales?.hp && (hp > 500)) sp += Math.floor((hp - 420) / 20) // 能量转化仪类联动近似
  return { ad, sp, hp, def: ad_, mdef: rd_, as, cdr }
}

function estEffectiveHp(heroCard, enemyOwned = []) {
  const base = 420 + (heroCard.cls === '坦克' ? 220 : heroCard.cls === '辅助' ? 90 : 0)
  return base * (1 + (heroCard.scalesHp || 0))
}

/** 配队分析：角色覆盖 + 协同 + 克制 */
export function teamAnalysis(state, myHero) {
  const allies = [myHero, ...state.allies.map((a) => byName[a] || HEROES.find((h) => a.includes(h.name)))].filter(Boolean)
  const enemies = state.enemies.map((e) => byName[e] || HEROES.find((h) => e.includes(h.name))).filter(Boolean)
  const cover = { 战士: 0, 法师: 0, 射手: 0, 坦克: 0, 刺客: 0, 辅助: 0 }
  for (const h of allies) cover[h.cls] = (cover[h.cls] || 0) + 1
  const missing = Object.entries(cover).filter(([, n]) => n === 0).map(([k]) => k)
  const notes = []
  // 官方定位互补（坦辅双定位/保人/软控）
  const hasTank = cover['坦克'] > 0, hasSup = cover['辅助'] > 0, hasDmg = cover['法师'] + cover['射手'] + cover['刺客'] >= 2
  if (!hasTank && !hasSup) notes.push('缺前排：建议补坦克/坦辅（官方坦辅双定位：狸猫大力）')
  if (!hasSup && allies.length >= 2) notes.push('缺治疗/护盾：续航体系弱（可拿装甲共振/治疗矩阵卡补）')
  if (!hasDmg) notes.push('输出位不足：至少2个输出职业')
  // 协同组合（语料+机制）
  const combosKnown = [
    { names: ['蛋小绿', '仔仔熊'], note: '双辅助"毒圈洗澡"体系（语料：清灵之月）' },
    { names: ['黑拳瓦格纳', '蛋小红'], note: '"红绿灯"组合（官方转载稿：双排无法无天）' },
    { names: ['蛋小绿', '蛋小红'], note: '附身加攻×数值怪（社区共识）' },
    { names: ['狸猫大力', '大祭司木西恩'], note: '双前排路障+复活阵地战（官方机制）' },
    { names: ['仔仔熊', '蛋小红'], note: '红礼物双攻+破刀式护盾' },
  ]
  const synergyHits = combosKnown.filter((c) => c.names.every((n) => allies.some((a) => a.name === n)))
  // 克制
  const counters = []
  for (const e of enemies) {
    if (e.cls === '射手' && myHero.cls === '刺客') counters.push(`${myHero.name}切${e.name}：刺客隐身/突进克制无位移射手`)
    if (e.cls === '刺客' && myHero.cls === '坦克') counters.push(`${myHero.name}反制${e.name}：坦克护盾/减伤吃刺客爆发`)
    if (['仔仔熊', '蛋小绿', '僵尸博士', '失心熊', '蕾娜'].includes(e.name)) counters.push(`队伍应带减疗：碎星十字弓(官方普攻减疗40%)针对${e.name}`)
    if (e.cls === '坦克') counters.push(`对面${e.name}是坦克：带百分比生命伤害（巨人猎手/圆圆子弹跳/猫猫拳真伤）`)
  }
  const banAdvice = Object.entries(BAN_PRIORITY).filter(([n]) => !allies.some((a) => a.name === n)).slice(0, 3)
    .map(([n, v]) => ({ hero: n, note: v.note }))
  return { cover, missing, notes, synergy: synergyHits, counters, banAdvice, allyNames: allies.map((h) => h.name), enemyNames: enemies.map((h) => h.name) }
}

/** 召唤师技能选择（官方数值） */
export function pickSummoner(hero, state, risk) {
  const opts = []
  const add = (name, why, score) => { const s = SUMMONERS.find((x) => x.name === name); if (s) opts.push({ name, cd: s.cd, effect: s.effect, why, score }) }
  if (risk.retreatScore > 55) { add('疾行', '撤退机动（官方30%移速6s）', 80); add('解控', '解控+1s免控（2026-09-17新增）', 78) }
  if (risk.engageScore > 65) { add('跳步', '先手位移', 82); add('虚弱', '开团减对方60%伤害/50%减速（官方）', 76) }
  if (hero.cls === '坦克' || hero.cls === '辅助') add('护盾', '团队容错', 70)
  if (hero.cls === '刺客' || hero.cls === '射手') add('无敌', '2.5s无敌躲爆发（官方）', 68)
  if (state.hpPct < 40) add('治疗', 'CD40s回复', 74)
  opts.sort((a, b) => b.score - a.score)
  return opts.slice(0, 3)
}

/** BP 建议（ban 看威胁度=梯度共识+ban票+超模口碑；pick 看强度共识+可用性） */
export function bpAdvice(pool = HEROES, state = null) {
  const rows = pool.map((h) => {
    const est = estimatePickRate(h.name)
    const senti = corpusHeroSenti(h.name)
    const banP = BAN_PRIORITY[h.name]
    const tierScore = est.basis.tierConsensus ? Math.max(-1, Math.min(1, 1 - (est.basis.tierConsensus === 'T0' ? 0 : parseFloat(String(est.basis.tierConsensus).replace('T', '')) || 2) * 0.45)) : 0
    const threat = (banP?.votes || 0) * 1.1 + tierScore * 1.6 + Math.min(0.8, senti.power / 6000) + (est.basis.tierEvidence / 20)
    return { hero: h.name, cls: h.cls, ...est, heat: corpusHeroHeat(h.name), senti, banP, threat: Math.round(threat * 100) / 100 }
  })
  const banFirst = rows.filter((r) => r.banP || r.basis.tierConsensus === 'T0' || r.basis.tierConsensus === 'T0.5')
    .sort((a, b) => b.threat - a.threat).slice(0, 4)
  const banSet = new Set(banFirst.map((r) => r.hero))
  const pickPriority = rows.filter((r) => !banSet.has(r.hero))
    .sort((a, b) => (b.threat * 0.7 + Math.min(1, b.heat / 45000) * 0.6) - (a.threat * 0.7 + Math.min(1, a.heat / 45000) * 0.6))
    .slice(0, 5)
  return { banFirst, pickPriority }
}

export { burstTable, estimateBuildAdoption, estimateActionAdoption }
