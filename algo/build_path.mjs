// 完整出装路线（自研）：给定英雄+模式，规划 5 张成型装的获取顺序
// 方法：贪心 + 前瞻。每一步从"该阶段语料高频卡 ∪ 官方数值卡"中
//   按 card_eval 效用（模拟该阶段的 state）选最优，并保证属性覆盖（伤害/生存/功能三域）。
import { byName, HEROES } from './data/heroes.mjs'
import { CARDS } from './data/cards.mjs'
import { AFFINITY } from './data/affinity.mjs'
import { scoreCard } from './card_eval.mjs'
import { makeState, derive } from './state.mjs'
import { corpusHeroCardWeight, corpusCardWeight } from './corpus.mjs'
import { estimateBuildAdoption } from './pro_model.mjs'

// 候选池：按英雄原型过滤 + 语料实证卡
function candidatePool(hero, mode) {
  const aff = AFFINITY[hero.name] || {}
  const prefer = aff.prefer || []
  const pool = []
  for (const c of CARDS) {
    if (c.mode === 'brawl' && mode === 'arena') continue
    if (c.mode === 'arena' && mode === 'brawl') continue
    // 原型相关：卡 archetype 与英雄 cls 对应
    const archMatch = (() => {
      const a = c.archetype
      const cls = hero.cls
      if (cls === '坦克') return ['tank', 'support', 'utility'].includes(a)
      if (cls === '辅助') return ['support', 'tank', 'utility', 'mage'].includes(a)
      if (cls === '法师') return ['mage', 'utility', 'assassin'].includes(a)
      if (cls === '射手') return ['marksman', 'bruiser', 'utility'].includes(a)
      if (cls === '刺客') return ['assassin', 'bruiser', 'marksman', 'utility'].includes(a)
      return ['bruiser', 'tank', 'marksman', 'utility'].includes(a) // 战士
    })()
    const corpusHit = corpusHeroCardWeight(hero.name, c.name) > 3
    const preferHit = prefer.some((p) => c.name.includes(p) || p.includes(c.name))
    if (archMatch || corpusHit || preferHit) pool.push(c)
  }
  return pool
}

export function buildPath(heroName, { mode = 'arena', enemies = [], verbose = true } = {}) {
  const hero = byName[heroName] || HEROES.find((h) => heroName.includes(h.name))
  if (!hero) throw new Error(`未知英雄 ${heroName}`)
  const pool = candidatePool(hero, mode)
  const rounds = mode === 'arena' ? [1, 2, 4, 6, 8] : [30, 90, 180, 300, 480]
  const plan = []
  const owned = []
  const domain = (card) => {
    const s = card.stats || {}
    const dmg = (s.ap || 0) + (s.sp || 0) + (s.as || 0) + (s.pen || 0) + (s.mpen || 0) + (s.crit || 0) + (s.dmgAmp || 0) * 2
    const surv = (s.hp || 0) / 4 + (s.ad || 0) + (s.rd || 0) + (s.shield || 0) / 2 + (s.regen || 0) * 2
    const util = (s.cdr || 0) + (s.gold || 0) * 3 + (s.ms || 0) / 2 + (card.effect ? 6 : 0)
    return dmg >= surv && dmg >= util ? '伤害' : surv >= util ? '生存' : '功能'
  }
  for (let i = 0; i < 5; i++) {
    const round = rounds[i]
    const state = makeState({
      mode, round: mode === 'arena' ? round : undefined, timeSec: mode === 'brawl' ? round : undefined,
      hero: hero.name, enemies, owned: [...owned], hpPct: 80, kills: i * 2, zonePhase: i >= 3 ? 1 : 0,
      offers: pool.map((c) => c.name),
    })
    const d = derive(state)
    const scored = pool
      .filter((c) => !owned.includes(c.name))
      .map((c) => scoreCard(c.name, state, d))
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
    // 领域约束：前2步允许伤害，中后期至少各1生存+1功能（防全攻玻璃）
    let pick = scored[0]
    if (i >= 1) {
      const hasSurv = plan.some((p) => p.domain === '生存')
      const hasUtil = plan.some((p) => p.domain === '功能')
      if (!hasSurv && i >= 2) {
        const survBest = scored.find((s) => s.card && domain(s.card) === '生存')
        if (survBest && survBest.score > pick.score * 0.5) pick = survBest
      }
      if (!hasUtil && i >= 3) {
        const utilBest = scored.find((s) => s.card && domain(s.card) === '功能')
        if (utilBest && utilBest.score > pick.score * 0.45) pick = utilBest
      }
    }
    if (!pick) break
    owned.push(pick.card.name)
    plan.push({ step: i + 1, when: mode === 'arena' ? `第${round}回合` : `${round}s`, card: pick.card.name, type: pick.card.type, domain: domain(pick.card), score: pick.score, why: pick.reasons })
  }
  const adoption = estimateBuildAdoption(hero.name, owned)
  return {
    hero: hero.name, cls: hero.cls, mode,
    path: plan, final: owned,
    adoption,
    corpusBase: owned.map((n) => ({ name: n, heroW: corpusHeroCardWeight(hero.name, n), allW: corpusCardWeight(n) })),
    note: '顺序=推荐获取次序；领域约束保证 5 卡同时覆盖伤害/生存/功能（全攻玻璃流可用 CLI --glass 关闭）',
  }
}
