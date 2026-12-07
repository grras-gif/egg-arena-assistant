// 语料接入层：B站挖掘产物作为静态数据模块注入（浏览器/安卓 WebView 与 Node 通用）
// 数据再生成：node scripts/gen_data_modules.mjs（源头 scripts/mine_*.mjs → data/mined_*.json）
import { MINED_HERO_STATS, MINED_CARD_STATS, MINED_HERO_CARD, MINED_COMBOS, MINED_TIMING, MINED_HABITS } from './data/generated.mjs'

const cardW = new Map(MINED_CARD_STATS.map((c) => [c.name, c.weighted]))
const CARD_NAMES = MINED_CARD_STATS.map((c) => c.name).sort((a, b) => b.length - a.length)

// 英雄×卡牌 共现权重
const hcW = new Map()
for (const row of MINED_HERO_CARD) for (const c of row.cards) hcW.set(`${row.hero}::${c.card}`, c.weight)

// 习惯句索引：英雄上下文里出现的卡名 → 习惯类别与加成
const habitIdx = new Map()
for (const h of MINED_HABITS) {
  if (!h.hero) continue
  for (const c of CARD_NAMES) {
    if (!h.ctx.includes(c)) continue
    const k = `${h.hero}::${c}`
    const cur = habitIdx.get(k) || { kind: h.kind, boost: 0, count: 0 }
    cur.count++
    cur.boost = Math.min(0.45, cur.boost + 0.05)
    habitIdx.set(k, cur)
  }
}

export function corpusCardWeight(name) { return cardW.get(name) || 0 }
export function corpusHeroCardWeight(hero, card) {
  if (!hero || !card) return 0
  return hcW.get(`${hero}::${card}`) || 0
}
export function corpusHeroHeat(name) {
  const h = MINED_HERO_STATS.find((x) => x.name === name)
  return h ? h.weighted : 0
}
export function corpusHeroSenti(name) {
  const h = MINED_HERO_STATS.find((x) => x.name === name)
  if (!h) return { power: 0, nerfPressure: 0 }
  const strong = h.senti['强'] || 0, weak = h.senti['弱'] || 0, nerf = h.senti['削'] || 0, buff = h.senti.Buff || 0
  return { power: strong - weak, nerfPressure: nerf, buffMomentum: buff }
}
export function corpusHeroTiers(name) {
  const h = MINED_HERO_STATS.find((x) => x.name === name)
  return h ? h.tiers : []
}
export function corpusHabitMatch(hero, card) {
  if (!hero || !card) return null
  return habitIdx.get(`${hero}::${card}`) || null
}
export function corpusCombos(hero) {
  const row = MINED_COMBOS.find((x) => x.hero === hero)
  return row ? row.combos : []
}
export function timingAnchors() { return MINED_TIMING }
export function habitsFor(kind) { return MINED_HABITS.filter((h) => h.kind === kind) }
