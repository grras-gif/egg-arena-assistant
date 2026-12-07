#!/usr/bin/env node
// OCR 采集驱动：按"含结构化出装/攻略信息"概率给视频排序，逐条 720p 下载 + 抽帧 + OCR
import fs from 'node:fs'
import path from 'node:path'
import { ocrVideo, closeWorkers } from './lib/hd.mjs'
import { videoMeta, sleep } from './lib/bili.mjs'

const ROOT = '/data/dsh/home/egg-arena'
const DATA = path.join(ROOT, 'data')
const OCR = path.join(ROOT, 'ocr')
fs.mkdirSync(OCR, { recursive: true })

const pick = (f) => { const j = JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8')); return Array.isArray(j) ? j : (j.items || []) }
const all = pick('search_all.json')
const roster = pick('roster_all.json')
const pool = new Map()
for (const v of [...all, ...roster]) if (!pool.has(v.bvid)) pool.set(v.bvid, v)

// ── 评分：越像"攻略/出装/数据"类，权重越高 ───────────────────
const RULES = [
  [/出装|卡牌出装|装备卡|神装|推荐卡|选卡|卡片/i, 26, 'build'],
  [/攻略|教学|详解|教程|教你|喂饭|课堂|指南/i, 20, 'tutorial'],
  [/梯度|强度|排行|tier|节奏榜|榜单|t0|t1/i, 18, 'tier'],
  [/连招|技能|大招|二技能|机制|被动|绝招/i, 14, 'skill'],
  [/阵容|配队|搭配|组合|双排|三排/i, 12, 'comp'],
  [/解说|复盘|赛事|职业|总决赛|联赛|巅峰对决/i, 12, 'match'],
  [/削弱|加强|平衡|调整|更新|公告|改动|数值/i, 12, 'balance'],
  [/思路|意识|打法|技巧|细节|运营|节奏|上分|进阶/i, 10, 'tactic'],
  [/新手|入门|前期|开局/i, 6, 'beginner'],
]
const PENALTY = [
  [/搞笑|配音|整活|抽象|恶搞|沙雕|名场面|盘点.*垃圾|剧情|动画|COS|皮肤|外观|联动|抽盒/i, -22],
  [/只能|假如|大作战|挑战|一镜到底|逃生|躲/i, -12],
]
const scored = []
for (const v of pool.values()) {
  const t = `${v.title} ${v.description || ''}`
  let s = 0; const tags = []
  for (const [re, w, k] of RULES) if (re.test(t)) { s += w; tags.push(k) }
  for (const [re, w] of PENALTY) if (re.test(t)) s += w
  s += Math.log10(Math.max(1, v.play || 0)) * 3
  if (v.duration && v.duration > 240) s += 6 // 长视频更可能有干货
  if (v.duration && v.duration < 45) s -= 8
  scored.push({ ...v, score: s, tags })
}
scored.sort((a, b) => b.score - a.score)

fs.writeFileSync(path.join(DATA, 'ocr_plan.json'), JSON.stringify({
  total: scored.length,
  plan: scored.slice(0, 130).map((v, i) => ({ rank: i + 1, bvid: v.bvid, title: v.title, author: v.author, play: v.play, duration: v.duration, score: Math.round(v.score), tags: v.tags })),
}, null, 2))
console.log('候选池', scored.length, '→ 计划 OCR', Math.min(130, scored.length))
for (const v of scored.slice(0, 12)) console.log(`  ${v.score.toFixed(0)} [${v.tags}] ${v.title.slice(0, 46)} (${v.author})`)

const TARGET = Number(process.env.OCR_N || 90)
const list = scored.slice(0, TARGET)
const progFile = path.join(DATA, 'ocr_progress.json')
const done = fs.existsSync(progFile) ? new Set(JSON.parse(fs.readFileSync(progFile, 'utf8'))) : new Set()

let n = 0
for (const v of list) {
  if (done.has(v.bvid)) continue
  n++
  try {
    const m = await videoMeta(v.bvid)
    const stepSec = m.duration > 300 ? 10 : m.duration > 150 ? 8 : 5
    const maxFrames = Math.min(70, Math.ceil(m.duration / stepSec) + 1)
    const r = await ocrVideo(v.bvid, m.cid, OCR, { stepSec, maxFrames, workersN: 3 })
    // 保留元数据供后续分析
    fs.writeFileSync(path.join(OCR, v.bvid, 'meta.json'), JSON.stringify({ bvid: v.bvid, title: m.title, author: m.author, mid: m.mid, pubdate: m.pubdate, duration: m.duration, stat: m.stat, tags: v.tags, score: v.score }, null, 2))
    done.add(v.bvid)
    fs.writeFileSync(progFile, JSON.stringify([...done]))
    console.log(`[${n}] ${v.bvid} ${m.duration}s → ${r.frames}帧 OCR  ✓ ${v.title.slice(0, 40)}`)
  } catch (e) {
    console.log(`[${n}] ${v.bvid} ✗ ${String(e.message).slice(0, 90)}`)
    fs.writeFileSync(path.join(OCR, v.bvid, 'error.txt'), String(e.message || e))
  }
  await sleep(2500)
}
await closeWorkers()
console.log('\nOCR 完成：', done.size)
