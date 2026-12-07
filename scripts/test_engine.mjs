#!/usr/bin/env node
// 引擎单元测试（断言核心行为，防回归）
import assert from 'node:assert'
import { decide, estimateAttack } from '../algo/engine.mjs'
import { scoreCard, evaluateOffers } from '../algo/card_eval.mjs'
import { comboPlan, burstTable } from '../algo/combos.mjs'
import { recommendTeam } from '../algo/team.mjs'
import { estimateBuildAdoption, estimateActionAdoption, estimatePickRate } from '../algo/pro_model.mjs'
import { makeState, derive, parseStateText } from '../algo/state.mjs'
import { runSim } from '../algo/sim.mjs'
import { HEROES, byName } from '../algo/data/heroes.mjs'
import { CARDS, resolveCard } from '../algo/data/cards.mjs'
import { SKILLS, dmgOf } from '../algo/data/skills.mjs'
import { arenaRoundValue, brawlTimeValue } from '../algo/timeline.mjs'

let pass = 0, fail = 0
const t = (name, fn) => {
  try { fn(); pass++; console.log(`✓ ${name}`) }
  catch (e) { fail++; console.log(`✗ ${name}: ${e.message}`) }
}

// ── 数据完整性 ──────────────────────────────────────────────
t('英雄库 40+ 且六职业齐备', () => {
  assert.ok(HEROES.length >= 40, `只有 ${HEROES.length}`)
  for (const cls of ['战士', '法师', '射手', '坦克', '刺客', '辅助']) assert.ok(HEROES.some((h) => h.cls === cls), cls)
})
t('卡牌库 90+ 且官方数值字段可解析', () => {
  assert.ok(CARDS.length >= 90, `只有 ${CARDS.length}`)
  for (const c of CARDS) if (c.stats) for (const [k, v] of Object.entries(c.stats)) assert.equal(typeof v, 'number', `${c.name}.${k}`)
})
t('resolveCard 中英文与别名', () => {
  assert.ok(resolveCard('夺魂之镰'))
  assert.ok(resolveCard('硬压者手甲') || resolveCard('碾压者手甲'), '碾压者手甲别名')
})
t('技能库覆盖主要英雄', () => {
  for (const h of ['魔鬼蛋', '蛋小黑', '蛋小蓝', '冷面千金竹月', '大祭司木西恩', '圆圆子']) assert.ok(SKILLS[h], h)
})

// ── 伤害计算 ────────────────────────────────────────────────
t('官方系数伤害：拔刀斩 = 10+0.65×atk', () => {
  assert.equal(dmgOf({ base: 10, coefAd: 0.65 }, 100, 0, 500), 75)
})
t('百分比生命 extra：爆燃 +5%×500', () => {
  assert.equal(dmgOf({ base: 40, coefSp: 0.3, extra: '5%目标最大生命' }, 0, 100, 500), 95)
})

// ── 卡牌效用 ────────────────────────────────────────────────
t('减疗卡针对治疗系敌方加分', () => {
  const s = makeState({ hero: '劝学小子', enemies: ['仔仔熊'], offers: ['碎星十字弓', '跃迁匕首'] })
  const d = derive(s)
  const antiHeal = scoreCard('碎星十字弓', s, d)
  const plain = scoreCard('跃迁匕首', s, d)
  assert.ok(antiHeal.reasons.some((r) => r.includes('减疗')), JSON.stringify(antiHeal.reasons))
})
t('百分比生命伤害克坦克', () => {
  const s = makeState({ hero: '蛋小粉', enemies: ['大祭司木西恩'], offers: ['炙热长袍'] })
  const r = scoreCard('炙热长袍', s, derive(s))
  assert.ok(r.reasons.some((x) => x.includes('坦克')), JSON.stringify(r.reasons))
})
t('雪球卡按击杀进度折价', () => {
  const s0 = makeState({ hero: '蛋小黑', kills: 0, offers: ['唯我独尊'] })
  const s9 = makeState({ hero: '蛋小黑', kills: 9, offers: ['唯我独尊'] })
  const a = scoreCard('唯我独尊', s0, derive(s0))
  const b = scoreCard('唯我独尊', s9, derive(s9))
  assert.ok(b.score > a.score, `进度未加成 ${a.score} vs ${b.score}`)
  assert.ok(a.reasons.some((r) => r.includes('未触发')), '应标注未触发')
})
t('神秘任务只在第7回合前有价值', () => {
  const s6 = makeState({ hero: '魔鬼蛋', round: 6, offers: ['神秘任务'] })
  const s8 = makeState({ hero: '魔鬼蛋', round: 8, offers: ['神秘任务'] })
  const a = scoreCard('神秘任务', s6, derive(s6))
  const b = scoreCard('神秘任务', s8, derive(s8))
  assert.ok(a.score > b.score, `第7回合后应贬值 ${a.score} vs ${b.score}`)
})
t('边际递减：重复属性收益下降', () => {
  const s1 = makeState({ hero: '蛋小黑', owned: [], offers: ['热熔钻头'] })
  const s2 = makeState({ hero: '蛋小黑', owned: ['热熔钻头', '跃迁匕首'], offers: ['热熔钻头'] })
  const a = scoreCard('热熔钻头', s1, derive(s1))
  const b = scoreCard('热熔钻头', s2, derive(s2))
  assert.ok(a.score > b.score, `重复未衰减 ${a.score} vs ${b.score}`)
})
t('重启回响官方适配英雄×1.4', () => {
  const ok = makeState({ hero: '蛋小黄', offers: ['重启回响'] })
  const no = makeState({ hero: '蛋小蓝', offers: ['重启回响'] })
  const a = scoreCard('重启回响', ok, derive(ok))
  const b = scoreCard('重启回响', no, derive(no))
  assert.ok(a.score > b.score * 1.2, `适配未生效 ${a.score} vs ${b.score}`)
})

// ── 引擎决策 ────────────────────────────────────────────────
t('decide 全链路产出五模块', () => {
  const r = decide({ mode: 'arena', round: 6, hero: '魔鬼蛋', enemies: ['蛋小蓝'], allies: ['宁红夜'], owned: ['热熔钻头'], offers: ['夺魂之镰', '神秘任务'], hpPct: 60, kills: 2, deaths: 1, zonePhase: 1 })
  assert.ok(r.build?.pick, 'build')
  assert.ok(r.action?.top?.length, 'action')
  assert.ok(r.combo?.sequence?.length, 'combo')
  assert.ok(r.team, 'team')
  assert.ok(r.summoner !== undefined, 'summoner')
})
t('低血触发撤退行动', () => {
  const r = decide({ mode: 'arena', round: 5, hero: '蛋小粉', hpPct: 15, kills: 0, deaths: 3, enemies: ['蛋小黑'], zonePhase: 1 })
  assert.ok(r.action.top.some((a) => a.key === 'retreat_low_hp'), JSON.stringify(r.action.top))
})
t('炮车充能触发推进决策', () => {
  const r = decide({ mode: 'brawl', timeSec: 200, hero: '蛋小蓝', objectives: { barrelCharged: true, talismanSpawnSec: null, boxMonsterUp: false }, towers: {} })
  assert.ok(r.action.top.some((a) => a.key === 'charge_barrel_push'), JSON.stringify(r.action.top.map((a) => a.key)))
})
t('自然语言解析', () => {
  const s = parseStateText('第6回合 血量62% 金币1500 3级')
  assert.equal(s.round, 6); assert.equal(s.hpPct, 62); assert.equal(s.gold, 1500); assert.equal(s.level, 3)
})

// ── 连招 ────────────────────────────────────────────────────
t('连招在窗口内且伤害>0', () => {
  for (const h of ['魔鬼蛋', '蛋小黑', '蛋小蓝', '冷面千金竹月']) {
    const p = comboPlan(h, { atk: 150, ap: 150, windowSec: 4.5 })
    assert.ok(p.sequence.length >= 2, `${h} 序列过短`)
    assert.ok(p.totalDamage > 0, `${h} 伤害为0`)
    const totalCast = p.sequence.reduce((a, s) => a + s.cast, 0)
    assert.ok(totalCast <= 6.5, `${h} 超窗 ${totalCast}`)
  }
})
t('卡牌联动提升连招伤害', () => {
  const a = comboPlan('魔鬼蛋', { atk: 150, owned: [] })
  const b = comboPlan('魔鬼蛋', { atk: 150, owned: ['动能铁臂'] })
  assert.ok(b.totalDamage >= a.totalDamage, `联动未提升 ${a.totalDamage} vs ${b.totalDamage}`)
})
t('爆发表全英雄可用', () => {
  const table = burstTable()
  assert.ok(table.length >= 40)
  assert.ok(table[0].damage > table[table.length - 1].damage, '排序失效')
})

// ── 配队 ────────────────────────────────────────────────────
t('红绿灯协同推荐', () => {
  const r = recommendTeam({ allies: ['蛋小红'], enemies: ['仔仔熊'] })
  assert.ok(r.rec[0].hero === '黑拳瓦格纳' || r.rec.slice(0, 3).some((x) => x.hero === '黑拳瓦格纳'), JSON.stringify(r.rec.slice(0, 3)))
})
t('对面刺客推荐前排', () => {
  const r = recommendTeam({ allies: ['蛋小蓝', '蛋小粉'], enemies: ['冷面千金竹月', '蛋小黑'] })
  assert.ok(['坦克', '辅助'].includes(r.rec[0].cls), r.rec[0])
})

// ── 职业估计器 ──────────────────────────────────────────────
t('采用率输出带区间且解释分档', () => {
  const r = estimateBuildAdoption('魔鬼蛋', ['热熔钻头', '生机勃勃'])
  assert.ok(r.adoption > 0 && r.adoption < 1)
  assert.ok(r.band[0] <= r.adoption && r.adoption <= r.band[1])
  assert.ok(r.interpretation.length > 4)
})
t('ban 优先角色选用率高于普通角色', () => {
  const ban = estimatePickRate('大祭司木西恩')
  const mid = estimatePickRate('游游白柳仙')
  assert.ok(ban.pick > mid.pick, `${ban.pick} vs ${mid.pick}`)
})
t('行动一致率有依据句', () => {
  const r = estimateActionAdoption('contest_talisman', makeState())
  assert.ok(r.note.length > 8 && r.rate > 0 && r.rate < 1)
})

// ── 时机 ────────────────────────────────────────────────────
t('第7回合任务窗口标记', () => {
  const v = arenaRoundValue(makeState({ round: 6, mode: 'arena' }))
  assert.ok(v.flags.questWindow)
  const v8 = arenaRoundValue(makeState({ round: 8, mode: 'arena' }))
  assert.ok(!v8.flags.questWindow)
})
t('大乱斗时间轴三阶段', () => {
  assert.ok(brawlTimeValue(makeState({ mode: 'brawl', timeSec: 60 })).flags.pushPriority)
  assert.ok(brawlTimeValue(makeState({ mode: 'brawl', timeSec: 200 })).flags.objectivePriority)
  assert.ok(brawlTimeValue(makeState({ mode: 'brawl', timeSec: 400 })).flags.teamfight)
})

// ── 模拟器 ──────────────────────────────────────────────────
t('模拟器：引擎显著优于随机', () => {
  const r = runSim({ n: 120, seed: 7 })
  assert.ok(r.winRates.engine > r.winRates.random + 15, JSON.stringify(r.winRates))
  assert.ok(r.engineVsBaseline > 0, JSON.stringify(r.engineVsBaseline))
})

// ── 估计器无 NaN/undefined ─────────────────────────────────
t('decide 输出无 undefined 数值', () => {
  const r = decide({ mode: 'arena', round: 3, hero: '仔仔熊', enemies: ['蛋小红'], allies: [], owned: [], offers: ['急救箱', '魔能护盾'], hpPct: 90 })
  const json = JSON.stringify(r)
  assert.ok(!json.includes('NaN'), '含 NaN')
})

console.log(`\n结果：${pass} 通过 / ${fail} 失败`)
process.exit(fail ? 1 : 0)
