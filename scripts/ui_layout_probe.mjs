#!/usr/bin/env node
// UI 布局探测：对真实对局帧做 带坐标 OCR + 像素网格分析，产出可编程的布局地图
// 产物 analysis/layout_map.json 与 human-readable 摘要
import fs from 'node:fs'
import path from 'node:path'
import { createWorker } from 'tesseract.js'
import { ocrSpace, textScore } from './lib/hd.mjs'
import { HEROES } from '../algo/data/heroes.mjs'
import { CARDS } from '../algo/data/cards.mjs'

const DIR = '/data/dsh/home/egg-arena/analysis/frames'
const OUT = '/data/dsh/home/egg-arena/analysis/layout_map.json'
const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.jpg')).sort()
const SAMPLE = Number(process.env.SAMPLE || 60)
const sample = files.filter((_, i) => i % Math.max(1, Math.floor(files.length / SAMPLE)) === 0).slice(0, SAMPLE)

// ── 词表（长名优先） ────────────────────────────────────────
const heroNames = HEROES.map((h) => h.name)
const cardNames = CARDS.map((c) => c.name)

const records = []
const w = await createWorker(['chi_sim'], 1)

for (const f of sample) {
  const p = path.join(DIR, f)
  try {
    const r = await w.recognize(p)
    const words = []
    // tesseract.js v7: data.words 含 bbox（x0,y0,x1,y1，原图像素）
    const dims = r.data.imageDimensions ?? null
    for (const word of (r.data.words || [])) {
      const t = word.text.replace(/[^\u4e00-\u9fff0-9%：:/（）()A-Za-z.]/g, '')
      if (t.length < 1) continue
      words.push({ t, x0: word.bbox.x0, y0: word.bbox.y0, x1: word.bbox.x1, y1: word.bbox.y1 })
    }
    records.push({ file: f, words })
  } catch (e) {
    records.push({ file: f, words: [], error: String(e.message).slice(0, 60) })
  }
}
await w.terminate()

// ── 关键 token 的位置聚类（归一化坐标） ─────────────────────
// 需要 OCR 图像尺寸：取第一张的尺寸
const dimCmd = fs.readFileSync(path.join(DIR, sample[0])) // 仅占位；尺寸来自 ffmpeg 之前已知 958x720
const W = 958, H = 720

const clusters = {}
const add = (key, word) => {
  clusters[key] = clusters[key] || []
  clusters[key].push({
    file: word.file, text: word.t,
    nx: +(((word.x0 + word.x1) / 2) / W).toFixed(3),
    ny: +(((word.y0 + word.y1) / 2) / H).toFixed(3),
    w: +((word.x1 - word.x0) / W).toFixed(3),
    h: +((word.y1 - word.y0) / H).toFixed(3),
  })
}
const enrich = (words) => words.map((wd) => ({ ...wd, file: '' }))
for (const rec of records) {
  for (const wd of rec.words) {
    const item = { ...wd, file: rec.file }
    if (/\d+回合/.test(wd.t) || wd.t.includes('回合')) add('round', item)
    if (/\d+秒/.test(wd.t) || /\d+分/.test(wd.t)) add('timer', item)
    if (/^(T[0-5])|梯度|强度/.test(wd.t)) add('tier', item)
    for (const h of heroNames) if (wd.t.includes(h)) { add('hero', item); break }
    for (const c of cardNames) if (wd.t.includes(c)) { add('card', item); break }
    if (/级|Lv|lv/.test(wd.t)) add('level', item)
    if (/击败|助攻|KDA|\/\d/.test(wd.t)) add('kda', item)
    if (/刷新|重掷|换一批/.test(wd.t)) add('reroll', item)
  }
}

// ── 像素网格分析：定位血条等纯图形元素 ─────────────────────
async function pixelGrid(file) {
  const sharp = (await import('sharp')).default
  const img = sharp(file).resize(48, 36, { fit: 'fill' })
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true })
  const grid = []
  for (let gy = 0; gy < info.height; gy++) {
    const row = []
    for (let gx = 0; gx < info.width; gx++) {
      const i = (gy * info.width + gx) * info.channels
      row.push([data[i], data[i + 1], data[i + 2]])
    }
    grid.push(row)
  }
  return grid
}

// 绿色 HP 条检测：扫描每行，统计“绿色占优且连续”的横向条带
const hpCandidates = []
for (const f of sample.slice(0, 24)) {
  try {
    const grid = await pixelGrid(path.join(DIR, f))
    for (let gy = 0; gy < grid.length; gy++) {
      let best = { run: 0, x0: 0, x1: 0 }
      let run = 0, x0 = 0
      for (let gx = 0; gx < grid[0].length; gx++) {
        const [r, g, b] = grid[gy][gx]
        const greenish = g > 110 && g > r + 30 && g > b + 20
        if (greenish) { if (run === 0) x0 = gx; run++ } else { if (run > best.run) best = { run, x0, x1: gx }; run = 0 }
      }
      if (run > best.run) best = { run, x0, x1: grid[0].length }
      if (best.run >= 5) hpCandidates.push({ file: f, ny: +(gy / grid.length).toFixed(3), nx: +((best.x0 + best.x1) / 2 / grid[0].length).toFixed(3), len: best.run / grid[0].length })
    }
  } catch {}
}

// 聚合输出
const summary = {}
for (const [k, arr] of Object.entries(clusters)) {
  // 中位数位置
  const xs = arr.map((a) => a.nx).sort((a, b) => a - b)
  const ys = arr.map((a) => a.ny).sort((a, b) => a - b)
  const med = (a) => a.length ? a[Math.floor(a.length / 2)] : null
  summary[k] = { count: arr.length, nx: med(xs), ny: med(ys), samples: arr.slice(0, 8) }
}
const hpRows = {}
for (const c of hpCandidates) {
  const key = c.ny
  hpRows[key] = hpRows[key] || { n: 0, nxSum: 0, lenSum: 0 }
  hpRows[key].n++; hpRows[key].nxSum += c.nx; hpRows[key].lenSum += c.len
}
const hpTop = Object.entries(hpRows).map(([ny, v]) => ({ ny: +ny, n: v.n, nx: +(v.nxSum / v.n).toFixed(3), avgLen: +(v.lenSum / v.n).toFixed(3) }))
  .filter((x) => x.n >= 8).sort((a, b) => b.n - a.n).slice(0, 8)

const result = { analyzed: sample.length, totalFrames: files.length, frameW: W, frameH: H, clusters: summary, hpBarRows: hpTop }
fs.writeFileSync(OUT, JSON.stringify(result, null, 2))
console.log('样本帧:', sample.length, '/', files.length)
for (const [k, v] of Object.entries(summary)) {
  console.log(`  ${k}: n=${v.count} 位置≈(${v.nx},${v.ny})`)
  for (const s of v.samples.slice(0, 4)) console.log(`      "${s.text}" @(${s.nx},${s.ny}) ${s.file}`)
}
console.log('血条候选行:', JSON.stringify(hpTop))
