// 浏览器/安卓 WebView 入口：esbuild --global-name=EggArena 后挂到 window
import { decide, bpAdvice, burstTable } from './engine.mjs'
import { buildPath } from './build_path.mjs'
import { HEROES, CLASSES } from './data/heroes.mjs'
import { CARDS, SUMMONERS, resolveCard } from './data/cards.mjs'
import { SKILLS } from './data/skills.mjs'
import { MINED_HERO_CARD } from './data/generated.mjs'

/** 对面英雄 → 该英雄攻略/高分段高频卡牌提醒（语料共现 Top5） */
function opponentLikelyCards(enemyNames) {
  const out = []
  for (const name of enemyNames || []) {
    const row = MINED_HERO_CARD.find((r) => r.hero === name)
    out.push({ hero: name, cards: row ? row.cards.slice(0, 5).map((c) => ({ card: c.card, weight: c.weight })) : [] })
  }
  return out
}

export { decide, bpAdvice, burstTable, buildPath, opponentLikelyCards, HEROES, CLASSES, CARDS, SUMMONERS, SKILLS, resolveCard }
