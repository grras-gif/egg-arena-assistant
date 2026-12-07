#!/usr/bin/env node
// 超燃竞技场决策引擎 CLI
// 用法：
//   node cli.mjs decide --hero 魔鬼蛋 --mode arena --round 6 --hp 62 --kills 3 --deaths 1 --zone 1 \
//        --owned "热熔钻头,夺魂之镰" --offers "脉冲光球,钛合夹克,神秘任务,唯我独尊,双重追击" \
//        --enemies "蛋小蓝,仔仔熊" --allies "宁红夜"
//   node cli.mjs bp [--ban-count 3]
//   node cli.mjs burst [--atk 150]
//   node cli.mjs hero <名字>
//   node cli.mjs card <名字>
//   node cli.mjs natural "第6回合 魔鬼蛋 血量62% 击杀3死亡1 缩圈中圈 已出热熔钻头 可选:脉冲光球/钛合夹克/神秘任务 对面蛋小蓝仔仔熊 队友宁红夜"
import { decide, bpAdvice, burstTable, estimateAttack } from './algo/engine.mjs'
import { HEROES, byName } from './algo/data/heroes.mjs'
import { CARDS, resolveCard } from './algo/data/cards.mjs'
import { parseStateText } from './algo/state.mjs'

const argv = process.argv.slice(2)
const cmd = argv[0] || 'help'
const flags = {}
for (let i = 1; i < argv.length; i++) {
  const a = argv[i]
  if (a.startsWith('--')) {
    const k = a.slice(2)
    const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true
    flags[k] = v
  }
}
const list = (s) => String(s || '').split(/[,，/|]/).map((x) => x.trim()).filter(Boolean)

function printDecision(r) {
  console.log(`\n════ 决策输出 ════`)
  console.log(`英雄 ${r.hero}（${r.cls}）｜模式 ${r.mode}｜回合/时间 ${r.mode === 'arena' ? 'R' + r.round : r.timeSec + 's'}`)
  if (r.build) {
    console.log(`\n【出装/选卡】推荐：${r.build.pick}`)
    for (const b of r.build.ranked) console.log(`  ${b.score.toFixed(1)}  ${b.card}（${b.type}）  ${b.why.join('；')}`)
    if (r.build.skipIfNoneAbove) console.log(`  ⚠ ${r.build.skipIfNoneAbove}`)
    if (r.pro?.buildAdoption) {
      const a = r.pro.buildAdoption
      console.log(`  ▸ 职业/高分段采用率：${(a.adoption * 100).toFixed(0)}%（区间 ${(a.band[0] * 100).toFixed(0)}-${(a.band[1] * 100).toFixed(0)}%），匹配权威源≈${a.nAuthoritiesMatched}，${a.interpretation}`)
    }
  }
  if (r.action) {
    console.log(`\n【行动决策】`)
    for (const a of r.action.top) console.log(`  [${a.score}] ${a.label}  (${a.tag})｜职业一致率 ${(a.proMatch.rate * 100).toFixed(0)}%：${a.proMatch.note}`)
    console.log(`  时机依据：`)
    for (const n of r.action.timelineNotes) console.log(`   - ${n}`)
    console.log(`  风险：撤退分 ${r.action.risk.retreat} / 进攻分 ${r.action.risk.engage}` + (r.action.risk.notes.length ? `（${r.action.risk.notes.join('；')}）` : ''))
  }
  if (r.combo) {
    console.log(`\n【连招】窗口 ${r.combo.windowSec}s`)
    console.log(`  ${r.combo.sequence.map((s) => `${s.name}${s.dmg ? '(' + s.dmg + ')' : ''}`).join(' → ')}`)
    console.log(`  总伤害 ${r.combo.totalDamage}｜总控制 ${r.combo.totalCC}s｜${r.combo.note}`)
    if (r.combo.canKillTargets?.length) console.log(`  ⚔ 可击杀：${r.combo.canKillTargets.join(', ')}`)
    if (r.combo.corpusCombos?.length) {
      console.log(`  语料实证连招：`)
      for (const c of r.combo.corpusCombos) console.log(`   - ${c.seq}（提及 ${c.weight}）`)
    }
  }
  if (r.team) {
    console.log(`\n【配队】我方 ${r.team.allyNames.join('/')} vs 敌方 ${r.team.enemyNames.join('/') || '-'}`)
    console.log(`  职业覆盖：${Object.entries(r.team.cover).map(([k, v]) => `${k}${v}`).join(' ')}${r.team.missing.length ? '｜缺:' + r.team.missing.join(',') : ''}`)
    for (const n of r.team.notes) console.log(`  ⚠ ${n}`)
    for (const s of r.team.synergy) console.log(`  ✓ 协同：${s.note}`)
    for (const c of r.team.counters) console.log(`  → ${c}`)
    if (r.team.rec?.length) {
      console.log(`  补位推荐：`)
      for (const x of r.team.rec.slice(0, 3)) console.log(`   ${x.score} ${x.hero}（${x.cls}）${x.reasons.length ? '：' + x.reasons.join('; ') : ''}`)
    }
    if (r.team.banAdvice?.length) { console.log(`  BP建议：`); for (const b of r.team.banAdvice) console.log(`   - 优先考虑禁用 ${b.hero}（${b.note}）`) }
  }
  if (r.summoner?.length) console.log(`\n【召唤师技能】` + r.summoner.map((s) => `${s.name}(CD${s.cd}s,${s.why})`).join(' ｜ '))
}

if (cmd === 'decide') {
  const st = {
    mode: flags.mode || 'arena',
    round: Number(flags.round || 1),
    timeSec: Number(flags.time || 0),
    level: Number(flags.level || 1),
    gold: Number(flags.gold || 0),
    hero: flags.hero,
    hpPct: Number(flags.hp ?? 100),
    alliesHpPct: list(flags.alliesHp).map(Number).length ? list(flags.alliesHp).map(Number) : [100],
    allies: list(flags.allies),
    enemies: list(flags.enemies),
    owned: list(flags.owned),
    offers: list(flags.offers),
    kills: Number(flags.kills || 0),
    deaths: Number(flags.deaths || 0),
    zonePhase: Number(flags.zone || 0),
    myUltReady: flags.ult === 'ready' || flags.ult === undefined,
    objectives: {
      talismanSpawnSec: flags.talisman !== undefined ? Number(flags.talisman || 0) : null,
      barrelCharged: flags.barrel === 'true' || flags.barrel === true,
      boxMonsterUp: flags.box === 'true' || flags.box === true,
    },
    towers: { enemyT1: flags.enemyT1 !== 'false', enemyT2: flags.enemyT2 !== 'false' },
  }
  printDecision(decide(st))
} else if (cmd === 'natural') {
  const text = argv.slice(1).join(' ')
  const st = parseStateText(text)
  // 自然语言里的英雄/敌我识别：按文本首次出现位置判定主英雄（排除标签段）
  const known = HEROES.map((h) => h.name)
  const labelSplit = text.split(/(?:对面|敌方|对手|队友)[:：]/)
  const subjectPart = labelSplit[0] || text
  const found = known.filter((n) => subjectPart.includes(n)).sort((a, b) => subjectPart.indexOf(a) - subjectPart.indexOf(b))
  if (!st.hero && found.length) st.hero = found[0]
  const restParts = labelSplit.slice(1)
  const enPart = /(?:对面|敌方|对手)[:：]([^。\n]{2,40})/.exec(text)?.[1]
  if (enPart) st.enemies = known.filter((n) => enPart.includes(n))
  const alPart = /(?:队友)[:：]([^。\n]{2,40})/.exec(text)?.[1]
  if (alPart) st.allies = known.filter((n) => alPart.includes(n)).filter((n) => n !== st.hero)
  const ownPart = /(?:已出|已有|装备)[:：]([^。\n]{2,60})/.exec(text)?.[1]
  if (ownPart) st.owned = CARDS.map((c) => c.name).filter((n) => ownPart.includes(n))
  const offPart = /(?:可选|选项|offers?)[:：]([^。\n]{2,80})/.exec(text)?.[1]
  if (offPart) st.offers = CARDS.map((c) => c.name).filter((n) => offPart.includes(n))
  printDecision(decide(st))
} else if (cmd === 'bp') {
  const a = bpAdvice()
  console.log('\n【BP 建议】（威胁度=梯度共识+ban票+超模口碑；强度=语料梯度+热度）')
  console.log('优先禁用：')
  for (const b of a.banFirst) console.log(`  ${b.hero}（${b.cls}）威胁度${b.threat}｜共识梯度${b.basis.tierConsensus || '-'}(证据${b.basis.tierEvidence})｜热度${Math.round(b.heat)}`)
  console.log('优先选取：')
  for (const p of a.pickPriority) console.log(`  ${p.hero}（${p.cls}）威胁度${p.threat}｜共识梯度${p.basis.tierConsensus || '-'}｜热度${Math.round(p.heat)}`)
} else if (cmd === 'burst') {
  const t = burstTable(Number(flags.atk || 120))
  console.log('\n【全英雄爆发参考表】（4.5s窗口，atk=' + (flags.atk || 120) + '）')
  for (const row of t.slice(0, 15)) console.log(`  ${row.damage}\t${row.hero}\t${row.seq}`)
} else if (cmd === 'hero') {
  const h = byName[argv[1]] || HEROES.find((x) => argv[1] && x.name.includes(argv[1]))
  if (!h) { console.log('未找到英雄'); process.exit(1) }
  console.log(JSON.stringify(h, null, 2))
} else if (cmd === 'card') {
  const c = resolveCard(argv[1])
  if (!c) { console.log('未找到卡牌'); process.exit(1) }
  console.log(JSON.stringify(c, null, 2))
} else if (cmd === 'tiers') {
  const { execSync } = await import('node:child_process')
  const out = execSync('node scripts/mine_tiers.mjs 2>&1 | tail -40', { encoding: 'utf8', cwd: import.meta.dirname })
  console.log(out)
} else if (cmd === 'build') {
  const { buildPath } = await import('./algo/build_path.mjs')
  const r = buildPath(argv[1], { mode: flags.mode || 'arena', enemies: list(flags.enemies) })
  console.log(`\n【${r.hero}（${r.cls}）${r.mode === 'arena' ? '超燃竞技场' : '超燃大乱斗'}成型装路线】`)
  for (const p of r.path) console.log(`  ${p.step}. ${p.when} → ${p.card}（${p.type}/${p.domain}，效用${p.score}）${p.why.length ? '：' + p.why.join('；') : ''}`)
  console.log(`  成型装：${r.final.join(' + ')}`)
  const a = r.adoption
  console.log(`  ▸ 高分段采用率估计 ${(a.adoption * 100).toFixed(0)}%（区间 ${(a.band[0] * 100).toFixed(0)}-${(a.band[1] * 100).toFixed(0)}%），${a.interpretation}`)
} else if (cmd === 'sim') {
  const { runSim } = await import('./algo/sim.mjs')
  const res = runSim({ n: Number(flags.n || 300), seed: Number(flags.seed || 42) })
  console.log(JSON.stringify(res, null, 2))
} else {
  console.log(`超燃竞技场决策引擎 CLI
  decide   --hero 魔鬼蛋 --mode arena --round 6 --hp 62 --kills 3 --deaths 1 --zone 1 --owned "热熔钻头" --offers "脉冲光球,神秘任务,唯我独尊" --enemies "蛋小蓝,仔仔熊" --allies "宁红夜" [--talisman 30 --barrel true --gold 1200 --time 240]
  natural  "第6回合 魔鬼蛋 血量62% 击杀3死亡1 已出热熔钻头 可选:脉冲光球/神秘任务 对面:蛋小蓝,仔仔熊 队友:宁红夜"
  bp | burst [--atk 150] | hero <名> | card <名> | sim [--n 300]`)
}
