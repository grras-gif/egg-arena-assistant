// 蒙特卡洛验证器（自研）：用官方数值简化对战，验证引擎推荐相对基线的胜率增益
// 诚实标注：简化 ECE 模型（属性→有效战力线性化），用于策略横向比较，
// 不代表真实游戏胜率；卡牌获取用同一场景种子，保证公平对照。
import { HEROES, byName } from './data/heroes.mjs'
import { CARDS, resolveCard } from './data/cards.mjs'
import { AFFINITY } from './data/affinity.mjs'
import { evaluateOffers } from './card_eval.mjs'
import { makeState, derive } from './state.mjs'

// 可复现伪随机
function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** 有效战斗能力：属性 → 输出 / 生存 */
function ece(power, cls) {
  const out = (power.ad * 0.55 + power.sp * 0.55 + power.as * 0.8 + power.cdr * 1.2 +
    power.pen * 1.4 + power.mpen * 1.4 + power.crit * 1.1) * (1 + power.dmgAmp / 100) *
    (cls === '坦克' || cls === '辅助' ? 0.78 : 1.08)
  const survive = power.hp * (1 + (power.adf + power.rd) / 260) * (1 + power.regen / 120) *
    (1 + power.shield / 300) * (cls === '坦克' ? 1.25 : cls === '辅助' ? 1.05 : 0.92)
  return { out, survive }
}

function statsFrom(heroName, cards) {
  const s = { ad: 45, sp: 30, hp: 430, adf: 20, rd: 20, as: 0, cdr: 0, pen: 0, mpen: 0, crit: 0, regen: 0, shield: 0, dmgAmp: 0 }
  for (const n of cards) {
    const c = resolveCard(n)
    if (!c) continue
    s.ad += c.stats.ap || 0; s.sp += c.stats.sp || 0; s.hp += c.stats.hp || 0
    s.adf += c.stats.ad || 0; s.rd += c.stats.rd || 0; s.as += c.stats.as || 0
    s.cdr += c.stats.cdr || 0; s.pen += c.stats.pen || 0; s.mpen += c.stats.mpen || 0
    s.crit += c.stats.crit || 0; s.regen += c.stats.regen || 0; s.shield += c.stats.shield || 0
    s.dmgAmp += c.stats.dmgAmp || 0
    const e = c.effect || {}
    if (e.damageReduction) s.rd += e.damageReduction * 2.2
    if (e.emergencyLs) s.regen += e.emergencyLs * 1.6
    if (e.pctHpBurn || e.pctHpDmg) s.dmgAmp += 8
    if (e.skillAmp) s.dmgAmp += e.skillAmp * 40
    if (e.autoAmp) s.dmgAmp += e.autoAmp * 30
    if (e.chain) s.dmgAmp += 10
    if (e.defToHeal) s.regen += 8
    if (e.levelAmp) { s.ad += 12; s.sp += 12 }
    if (e.hpToSp) s.sp += Math.floor((s.hp - 400) / 20)
  }
  return s
}

const CARD_POOL = CARDS.filter((c) => c.mode !== 'brawl' || c.stats).map((c) => c.name)

function makeStrats(rng) {
  return {
    engine: (hero, offers, round, owned, hpPct, enemies) => {
      const st = makeState({ mode: 'arena', round, hero, offers, owned, kills: 0, deaths: 0, hpPct, enemies })
      const ev = evaluateOffers(st, derive(st))
      return ev[0]?.card.name || null
    },
    random: (hero, offers) => offers[Math.floor(rng() * offers.length)],
    damageOnly: (hero, offers) => {
      let best = null, bs = -1
      for (const n of offers) {
        const c = resolveCard(n)
        const s = Object.values(c?.stats || {}).reduce((a, v) => a + v, 0)
        if (s > bs) { bs = s; best = n }
      }
      return best
    },
    popular: (hero, offers) => {
      let best = null, bs = -1
      for (const n of offers) {
        const c = resolveCard(n)
        const s = (c?.stats ? Object.values(c.stats).reduce((a, v) => a + v, 0) : 0) +
          (AFFINITY[hero]?.prefer?.some((p) => c?.name?.includes(p) || p.includes(c?.name)) ? 50 : 0)
        if (s > bs) { bs = s; best = n }
      }
      return best
    },
  }
}

export function runSim({ n = 300, seed = 42, rounds = 8 } = {}) {
  const rng = mulberry32(seed)
  const strats = makeStrats(rng)
  const names = Object.keys(strats)
  const win = Object.fromEntries(names.map((k) => [k, 0]))
  const heroes = ['魔鬼蛋', '蛋小红', '蛋小蓝', '仔仔熊', '大祭司木西恩', '冷面千金竹月', '蛋小粉', '圆圆子', '蛋小黑', '饶舌诗人']
  const enemyPool = ['蛋小蓝', '仔仔熊', '大祭司木西恩', '蛋小红', '仙人掌丘丘', '僵尸博士']
  const samples = []

  for (let i = 0; i < n; i++) {
    // 同一场景（相同 offer 序列 + 相同对手出牌）供所有策略比较
    const hero = heroes[Math.floor(rng() * heroes.length)]
    const enemy = enemyPool[Math.floor(rng() * enemyPool.length)]
    const scenario = { offers: [], opp: [] }
    for (let r = 1; r <= rounds; r++) {
      const offers = []
      for (let k = 0; k < 6; k++) offers.push(CARD_POOL[Math.floor(rng() * CARD_POOL.length)])
      scenario.offers.push([...new Set(offers)])
      scenario.opp.push(CARD_POOL[Math.floor(rng() * CARD_POOL.length)])
    }
    for (const name of names) {
      let owned = [], hp = 100, oppHp = 100, oppOwned = []
      for (let r = 1; r <= rounds; r++) {
        const pool = scenario.offers[r - 1].filter((o) => !owned.includes(o))
        const pick = strats[name](hero, pool, r, owned, 100 - hp, [enemy])
        if (pick) owned.push(pick)
        oppOwned.push(scenario.opp[r - 1])
        const A = ece(statsFrom(hero, owned), byName[hero].cls)
        const B = ece(statsFrom(enemy, oppOwned), byName[enemy].cls)
        const myDmg = (A.out * 22) / Math.max(1, B.survive / 6)
        const theirDmg = (B.out * 22) / Math.max(1, A.survive / 6)
        hp = Math.max(0, hp - theirDmg)
        oppHp = Math.max(0, oppHp - myDmg)
        if (hp <= 0 || oppHp <= 0) break
      }
      if (oppHp <= 0) win[name]++
      if (name === 'engine' && i < 3) samples.push({ hero, enemy, build: owned })
    }
  }
  const pct = Object.fromEntries(names.map((k) => [k, Math.round((win[k] / n) * 1000) / 10]))
  const baseline = Math.round(((pct.damageOnly + pct.popular + pct.random) / 3) * 10) / 10
  return {
    n, seed, rounds, winRates: pct, baselineAvg: baseline,
    engineVsBaseline: Math.round((pct.engine - baseline) * 10) / 10,
    engineVsRandom: Math.round((pct.engine - pct.random) * 10) / 10,
    engineSampleBuilds: samples,
    note: '简化ECE离散回合对战模型；结论只用于策略横向比较（引擎 vs 贪心属性 vs 热度流 vs 随机），不是真实胜率预测',
  }
}
