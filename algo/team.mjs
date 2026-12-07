// 配队推荐器（自研）：给定我方已有成员与敌方阵容，从英雄池推荐最优补位
// 模型：角色覆盖缺口 × 协同组合 × 克制敌方 × 强度（语料）× 官方定位互补
import { HEROES, byName, CLASSES } from './data/heroes.mjs'
import { AFFINITY } from './data/affinity.mjs'
import { corpusHeroHeat, corpusHeroSenti } from './corpus.mjs'
import { BAN_PRIORITY } from './pro_model.mjs'

const SYNERGY_PAIRS = [
  { a: '蛋小绿', b: '蛋小红', note: '附身+25双攻×破刀式护盾（社区"附身小红"体系）', weight: 3 },
  { a: '蛋小绿', b: '仔仔熊', note: '双辅助"毒圈洗澡"：治疗矩阵+治愈回响回环（语料实证）', weight: 2.5 },
  { a: '黑拳瓦格纳', b: '蛋小红', note: '"红绿灯"双排（官方转载稿：双排无法无天）', weight: 3 },
  { a: '蛋小绿', b: '魔鬼蛋', note: '附身+冲锋-30%受伤=高容错先手', weight: 2 },
  { a: '仔仔熊', b: '蛋小红', note: '红礼物双攻+爱的抱抱防御', weight: 2 },
  { a: '狸猫大力', b: '大祭司木西恩', note: '双前排：路障分割+死者新生复活阵地战', weight: 2 },
  { a: '蛋小蓝', b: '蛋小绿', note: '附身法穿增益+超能激光爆发', weight: 2 },
  { a: '饶舌诗人', b: '任意输出', note: 'dya皇甫：饶舌顶尖但需队友配合（组排向）', weight: 1.5, any: true },
  { a: 'DongDong羊', b: '任意前排', note: '射手中唯一强团队能力（dya皇甫榜语）', weight: 1.5, any: true },
]

const COUNTER_TIPS = [
  { vs: '刺客', pick: ['坦克', '辅助'], note: '对面刺客多→补前排/保人' },
  { vs: '射手', pick: ['刺客'], note: '对面射手无位移→刺客切入' },
  { vs: '坦克', pick: ['法师'], note: '对面坦克→法师百分比/法穿' },
  { vs: '法师', pick: ['刺客'], note: '对面法师→刺客近身' },
]

export function recommendTeam({ allies = [], enemies = [], pool = HEROES, mode = 'arena', size = 4 } = {}) {
  const allyObjs = allies.map((a) => byName[a] || HEROES.find((h) => a.includes(h.name))).filter(Boolean)
  const enemyObjs = enemies.map((e) => byName[e] || HEROES.find((h) => e.includes(h.name))).filter(Boolean)
  const slots = size - allyObjs.length
  if (slots <= 0) return { full: true, notes: ['队伍已满'], rec: [] }

  const coverOf = (objs) => {
    const c = {}
    for (const h of objs) c[h.cls] = (c[h.cls] || 0) + 1
    return c
  }
  const baseCover = coverOf(allyObjs)
  const results = []
  for (const cand of pool) {
    if (allyObjs.some((a) => a.id === cand.id)) continue
    if (BAN_PRIORITY[cand.name] && mode === 'arena' && enemyObjs.length === 0) continue // ban 热门不推荐自选（除非确认放出来了）
    let score = 0
    const reasons = []
    // 1) 职业覆盖（边际贡献模型：本位补缺 +30；重复职业但为输出位 +8；补位后剩余缺口软惩罚）
    const missingBefore = CLASSES.filter((k) => !baseCover[k])
    if (missingBefore.includes(cand.cls)) { score += 30; reasons.push(`补齐缺失职业「${cand.cls}」`) }
    else if (['法师', '射手', '刺客'].includes(cand.cls)) { score += 8; reasons.push(`补充输出位`) }
    const c2 = { ...baseCover, [cand.cls]: (baseCover[cand.cls] || 0) + 1 }
    const missingAfter = CLASSES.filter((k) => !c2[k])
    // 关键角色缺失的软前瞻（坦克/辅助缺失对 4 人队影响最大）
    if (missingAfter.includes('坦克')) score -= 10
    if (missingAfter.includes('辅助')) score -= 8
    if ((c2['法师'] || 0) + (c2['射手'] || 0) + (c2['刺客'] || 0) === 0) score -= 12
    // 2) 协同
    for (const s of SYNERGY_PAIRS) {
      if (s.any) {
        const okA = s.a === '任意输出' && ['法师', '射手', '刺客'].includes(cand.cls)
        const okB = s.a === '任意前排' && ['坦克', '战士'].includes(cand.cls)
        if ((okA || okB) && allyObjs.some((a) => a.name === s.b)) { score += 12 * s.weight / 2; reasons.push(s.note) }
      } else if ((s.a === cand.name && allyObjs.some((a) => a.name === s.b)) || (s.b === cand.name && allyObjs.some((a) => a.name === s.a))) {
        score += 14 * s.weight / 2; reasons.push(`协同：${s.note}`)
      }
    }
    // 3) 克制敌方
    for (const e of enemyObjs) {
      for (const t of COUNTER_TIPS) {
        if (e.cls === t.vs && t.pick.includes(cand.cls)) { score += 16; reasons.push(`克制敌方${e.name}（${e.cls}）：${t.note}`) }
      }
      // 减疗需求提示
    }
    if (enemyObjs.some((e) => ['仔仔熊', '蛋小绿', '僵尸博士', '失心熊', '晨曦骑士蕾娜'].includes(e.name)) && (AFFINITY[cand.name]?.scales?.ap || AFFINITY[cand.name]?.scales?.as)) {
      score += 8; reasons.push('对面治疗多：选普攻流可配碎星十字弓减疗')
    }
    // 4) 强度（语料热度+口碑）
    const heat = corpusHeroHeat(cand.name)
    const senti = corpusHeroSenti(cand.name)
    score += Math.min(25, heat / 2000)
    score += Math.max(-12, Math.min(12, senti.power / 420))
    if (senti.power > 4000) reasons.push(`语料强口碑(${senti.power})`)
    // 5) 官方定位互补提示
    if (cand.cls === '坦克' && cand.notes?.includes('法系')) reasons.push('官方定位：法系续航型坦克，兼顾伤害')
    results.push({ hero: cand.name, cls: cand.cls, score: Math.round(score * 10) / 10, reasons: reasons.slice(0, 4) })
  }
  results.sort((a, b) => b.score - a.score)
  return {
    slots, allyNames: allyObjs.map((h) => h.name), enemyNames: enemyObjs.map((h) => h.name),
    rec: results.slice(0, 6),
    note: '评分=职业覆盖(±30)+协同(±21)+克制(±16/敌)+语料强度(±25)；ban 热门默认不自选',
  }
}
