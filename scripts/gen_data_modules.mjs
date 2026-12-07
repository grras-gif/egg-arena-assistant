#!/usr/bin/env node
// 把 data/mined_*.json 生成 algo/data/generated.mjs（静态 ESM 数据模块）
// 目的：让引擎可被 esbuild 打包进浏览器/安卓 WebView（消灭运行时 fs 依赖）
// 重新生成：node scripts/gen_data_modules.mjs
import fs from 'node:fs'
import path from 'node:path'

const DATA = '/data/dsh/home/egg-arena/algo/data'
const OUT = '/data/dsh/home/egg-arena/algo/data/generated.mjs'
const FILES = [
  ['mined_hero_stats.json', 'MINED_HERO_STATS'],
  ['mined_card_stats.json', 'MINED_CARD_STATS'],
  ['mined_hero_card.json', 'MINED_HERO_CARD'],
  ['mined_combos.json', 'MINED_COMBOS'],
  ['mined_timing.json', 'MINED_TIMING'],
  ['mined_habits.json', 'MINED_HABITS'],
  ['mined_tiers.json', 'MINED_TIERS'],
]
const parts = ['// AUTO-GENERATED — 请勿手改。重新生成：node scripts/gen_data_modules.mjs']
let bytes = 0
for (const [file, name] of FILES) {
  const p = path.join(DATA, file)
  const j = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : []
  const body = JSON.stringify(j)
  bytes += body.length
  parts.push(`export const ${name} = ${body}`)
}
fs.writeFileSync(OUT, parts.join('\n\n') + '\n')
console.log(`generated.mjs 写出 ${(bytes / 1024).toFixed(0)} KB（${FILES.length} 个数据集）`)
