#!/usr/bin/env node
// OCR.space overlay 探测：文字 + 位置坐标 → 聚合出超燃竞技场 HUD 布局地图
import fs from 'node:fs'
import path from 'node:path'
import { HEROES } from '../algo/data/heroes.mjs'
import { CARDS } from '../algo/data/cards.mjs'

const DIR = '/data/dsh/home/egg-arena/analysis/frames'
const W = 958, H = 720
const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.jpg')).sort()
const perVideo = Number(process.env.N || 22)
const sample = [...files.filter((f) => f.startsWith('f')).slice(0, perVideo), ...files.filter((f) => f.startsWith('g')).slice(0, perVideo)]

// OCR.space overlay 请求（绕过 hd.mjs 的封装，直接拿 overlay）
let last = 0
async function ocrOverlay(file) {
  const gap = Date.now() - last
  if (gap < 1200) await new Promise((r) => setTimeout(r, 1200 - gap))
  last = Date.now()
  const buf = fs.readFileSync(file)
  if (buf.length > 900_000) return null
  const fd = new FormData()
  fd.append('file', new Blob([buf]), path.basename(file))
  fd.append('language', 'chs')
  fd.append('OCREngine', '2')
  fd.append('isOverlayRequired', 'true')
  fd.append('detectOrientation', 'false')
  const r = await fetch('https://api.ocr.space/parse/image', { method: 'POST', headers: { apikey: 'helloworld' }, body: fd, signal: AbortSignal.timeout(45000) })
  if (r.status === 429 || r.status === 403) { await new Promise((s) => setTimeout(s, 60_000)); return null }
  const j = await r.json().catch(() => null)
  if (!j || j.IsErroredOnProcessing) return null
  const lines = []
  for (const L of (j.TextOverlay?.Lines || [])) {
    for (const wd of (L.Words || [])) {
      const t = wd.WordText?.trim()
      if (!t) continue
      lines.push({ t, x: wd.Left, y: wd.Top, w: wd.Width, h: wd.Height })
    }
  }
  return lines
}

const clusters = {}
const add = (key, file, t, x, y, w, h) => {
  clusters[key] = clusters[key] || []
  clusters[key].push({ file: file.split('/').pop(), t, nx: +(x / W).toFixed(3), ny: +(y / H).toFixed(3), nw: +(w / W).toFixed(3), nh: +(h / H).toFixed(3) })
}

let done = 0
for (const f of sample) {
  const lines = await ocrOverlay(path.join(DIR, f))
  done++
  if (!lines) continue
  for (const wd of lines) {
    const t = wd.t
    if (/\d+\s*回合/.test(t)) add('round', f, t, wd.x, wd.y, wd.w, wd.h)
    if (/\d+\s*秒/.test(t) || /\d+\s*分/.test(t)) add('timer', f, t, wd.x, wd.y, wd.w, wd.h)
    if (/刷新|重掷/.test(t)) add('reroll', f, t, wd.x, wd.y, wd.w, wd.h)
    if (/击败|助攻|连杀|终结/.test(t)) add('killfeed', f, t, wd.x, wd.y, wd.w, wd.h)
    if (/霸体|护盾|无敌|隐身|减速/.test(t)) add('buff', f, t, wd.x, wd.y, wd.w, wd.h)
    if (/金币|价格|金\b/.test(t)) add('gold', f, t, wd.x, wd.y, wd.w, wd.h)
    for (const h of HEROES) if (t.includes(h)) { add('hero_' + h, f, t, wd.x, wd.y, wd.w, wd.h); break }
    for (const c of CARDS) if (t.includes(c)) { add('card_' + c, f, t, wd.x, wd.y, wd.w, wd.h); break }
    if (/\d+\s*级/.test(t)) add('level', f, t, wd.x, wd.y, wd.w, wd.h)
  }
  process.stderr.write(`[${done}/${sample.length}] ${f}\n`)
}

// 聚合：每个 key 的中位位置 + 样例
const out = {}
for (const [k, arr] of Object.entries(clusters)) {
  const xs = arr.map((a) => a.nx).sort((a, b) => a - b)
  const ys = arr.map((a) => a.ny).sort((a, b) => a - b)
  const med = (a) => (a.length ? a[Math.floor(a.length / 2)] : null)
  out[k] = { count: arr.length, nx: med(xs), ny: med(ys), samples: arr.slice(0, 10) }
}
fs.writeFileSync('/data/dsh/home/egg-arena/analysis/overlay_map.json', JSON.stringify(out, null, 2))
console.log('\n=== 布局地图（文字 token → 中位位置） ===')
for (const [k, v] of Object.entries(out)) {
  console.log(`${k}: n=${v.count} @(${v.nx},${v.ny})  例: ${v.samples.slice(0, 3).map((s) => `"${s.t}"@(${s.nx},${s.ny})`).join(' ')}`)
}
