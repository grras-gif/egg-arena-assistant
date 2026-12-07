// 连招引擎（自研）：技能图上的时限最优序列搜索
// 目标：在窗口 T（敌方控制链/我方爆发窗口）内最大化总有效伤害，约束：
//   1) 冷却不重叠（同技能一次连招只用一次，除非重置卡）
//   2) 控制链覆盖（cc 衔接避免目标位移打断）
//   3) 卡联动（官方"技能后下次普攻"类：技能→普攻有加成；双重追击/动能铁臂）
//   4) 语料实证连招加分（mined_combos.json）
import { SKILLS, dmgOf } from './data/skills.mjs'
import { corpusCombos } from './corpus.mjs'

const AUTO = { name: '普攻', cd: 0, cast: 0.45, cc: 0 }

export function comboPlan(heroName, ctx = {}) {
  const tree = SKILLS[heroName]
  if (!tree) return null
  const atk = ctx.atk || 120, ap = ctx.ap || 120, targetHp = ctx.targetHp || 500
  const window = ctx.windowSec ?? 4.5
  const owned = ctx.owned || []
  const corpusCombosForHero = corpusCombos(heroName)

  // 卡联动倍率
  const link = { skillThenAutoBonus: 0, autoExtraFlat: 0, autoExtraPct: 0, resetSkills: new Set(), cdReduction: 0 }
  if (owned.some((o) => o.includes('动能铁臂'))) link.skillThenAutoBonus = 0.7
  if (owned.some((o) => o.includes('离子光刃'))) link.autoExtraPct += 0.2
  if (owned.some((o) => o.includes('共振切割器'))) link.autoExtraPct += 0.1
  if (owned.some((o) => o.includes('折射棱镜'))) link.autoChain = true
  if (owned.some((o) => o.includes('双重追击'))) link.doubleAuto = true
  if (owned.some((o) => o.includes('时间压缩器'))) link.cdReduction = 0.2
  if (owned.some((o) => o.includes('连锁反应'))) link.perAutoCdCut = 1

  const items = Object.entries(tree).map(([name, s]) => ({
    name, ...s, dmg: dmgOf(s.dmg, atk, ap, targetHp), effCd: Math.max(0.5, (s.cd || 6) - link.cdReduction),
  }))

  // DFS 时限搜索
  const best = { seq: [], dmg: -1, cc: 0 }
  const seen = new Set()
  function dfs(seq, t, used, dmg, cc) {
    const key = seq.map((x) => x.name).join('>')
    if (seen.has(key)) return
    seen.add(key)
    const score = dmg + cc * 40 // 控制秒的战术价值
    if (score > best.dmg + best.cc * 40) best.dmg = dmg, best.cc = cc, best.seq = [...seq]
    if (t >= window) return
    for (const it of items) {
      if (used.has(it.name)) continue
      used.add(it.name)
      seq.push(it)
      let d = it.dmg
      const prev = seq[seq.length - 2]
      if (prev && link.skillThenAutoBonus && prev.name !== '普攻') d *= 1 + link.skillThenAutoBonus
      dfs(seq, t + (it.cast || 0.3), used, dmg + d, cc + (it.cc || 0))
      // 技能后接普攻（官方联动窗口）
      if (link.skillThenAutoBonus) {
        seq.push(AUTO)
        const ad = (atk * 0.8) * (1 + link.skillThenAutoBonus) + link.autoExtraFlat + atk * link.autoExtraPct
        dfs(seq, t + AUTO.cast + 0.1, used, dmg + ad, cc)
        seq.pop()
      }
      seq.pop()
      used.delete(it.name)
    }
  }
  dfs([], 0, new Set(), 0, 0)

  // 语料连招校验：若语料里出现过的序列，加权提示
  const corpusBonus = corpusCombosForHero.map((c) => ({ seq: c.seq, weight: c.weight, ctx: c.ctx }))
  const mine = best.seq.map((s) => s.name).join('→')
  const hitCorpus = corpusBonus.find((c) => {
    const parts = c.seq.split('→')
    return parts.every((p) => mine.includes(p)) || mine.split('→').every((p) => c.seq.includes(p))
  })

  return {
    hero: heroName,
    sequence: best.seq.map((s, i) => ({ order: i + 1, name: s.name, dmg: s.dmg ?? Math.round(atk * 0.8), cast: s.cast, cc: s.cc, cd: s.effCd })),
    totalDamage: Math.round(best.dmg),
    totalCC: Math.round(best.cc * 10) / 10,
    windowSec: window,
    note: hitCorpus ? `语料实证连招：${hitCorpus.seq}（提及权重 ${hitCorpus.weight}）` : '语料未见完全一致连招，本序列为数值最优',
    corpusCombos: corpusBonus.slice(0, 5),
  }
}

/** 全部英雄的最短爆发参考表 */
export function burstTable(atk = 120, ap = 120) {
  return Object.keys(SKILLS).map((h) => {
    const p = comboPlan(h, { atk, ap, windowSec: 4.5 })
    return { hero: h, damage: p.totalDamage, cc: p.totalCC, seq: p.sequence.map((s) => s.name).join('→') }
  }).sort((a, b) => b.damage - a.damage)
}
