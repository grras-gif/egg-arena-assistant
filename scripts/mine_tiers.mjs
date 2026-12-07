#!/usr/bin/env node
// 梯度榜抽取器：从 OCR 帧 + 全语料中提取「英雄→T0/T1/T2/T3(+理由)」结构化数据
// 输出 algo/data/mined_tiers.json
import fs from 'node:fs'
import path from 'node:path'
import { HEROES } from '../algo/data/heroes.mjs'

const ROOT = '/data/dsh/home/egg-arena'
const OCR = path.join(ROOT, 'ocr')
const ALGO = path.join(ROOT, 'algo/data')

const heroNames = HEROES.map((h) => h.name)
// 别名（长在前）
const ALIAS = {
  小黑: '蛋小黑', 小蓝: '蛋小蓝', 小红: '蛋小红', 小黄: '蛋小黄', 小绿: '蛋小绿', 小粉: '蛋小粉',
  大祭司: '大祭司木西恩', 木西恩: '大祭司木西恩', 太奶: '雷霆太奶', 典伊: '极光女神典伊',
  格蕾: '画中少女格蕾', 燃燃: '小火苗燃燃', 小火苗: '小火苗燃燃', 劳大: '魔鬼蛋', 老大: '魔鬼蛋',
  黑拳: '黑拳瓦格纳', 竹月: '冷面千金竹月', 海瑟: '丧心护士海瑟', 苏: '爆破师苏', 嘟宝: '袋鼠嘟宝',
  咚咚羊: 'DongDong羊', DongDong: 'DongDong羊', 汪伦: '古风小生汪伦', 哆哆: '小象哆哆',
  米仔: '仓鼠米仔', 绷绷: '刺猬绷绷', 葵葵: '小太阳葵葵', 丘丘: '仙人掌丘丘', 圆圆子: '圆圆子',
  淘气: '淘气丸子', 元气: '元气丸子', 玫瑰: '玫瑰骑士', 蕾娜: '晨曦骑士蕾娜', 刀盾狗: '刀盾狗',
  饶舌: '饶舌诗人', 丽芙卡: '丽芙卡', 白柳仙: '游游白柳仙', 劝学: '劝学小子', 星星马: '瑶光星星马',
  仔仔熊: '仔仔熊', 失心熊: '失心熊', 僵尸博士: '僵尸博士', 狸猫: '狸猫大力', 宁红夜: '宁红夜',
  咸鱼蛋: '咸鱼蛋', 鸡块妹: null,
}
const heroPattern = [...heroNames, ...Object.keys(ALIAS).filter((k) => ALIAS[k])].sort((a, b) => b.length - a.length).join('|')
const heroRe = new RegExp(`(${heroPattern})`, 'g')
const canon = (s) => ALIAS[s] || (heroNames.includes(s) ? s : null)

const TIER_TOKEN = /(T\s*[0-5](?:\s*[.．]\s*[05])?|t\s*[0-5](?:\s*[.．]\s*[05])?|下水道|版本答案|版本之子|轮椅|超标|超模|必ban|Ban位|第一梯队|第二梯队|第三梯队|顶级|顶尖|最弱|最垃圾|垫底)/

const entries = [] // {hero, tier, source, bvid, t, ctx, author}
const bump = {}

function scan(text, { bvid, source, t = null, author = '', play = 0 }) {
  if (!text || text.length < 6) return
  // 逐个英雄出现位置 → 窗口内找梯度token
  heroRe.lastIndex = 0
  const found = []
  for (const m of text.matchAll(heroRe)) {
    const h = canon(m[1])
    if (!h) continue
    found.push({ h, idx: m.index })
  }
  if (!found.length) return
  for (let i = 0; i < found.length; i++) {
    const cur = found[i]
    const next = found[i + 1]?.idx ?? text.length
    const win = text.slice(cur.idx, Math.min(next, cur.idx + 160))
    const tm = win.match(TIER_TOKEN)
    if (!tm) continue
    const tierRaw = tm[1].replace(/\s/g, '')
    let tier = null
    if (/^T[0-5]/i.test(tierRaw)) tier = tierRaw.toUpperCase().replace('.', '.5')
    else if (/下水道|最垃圾|垫底|最弱/.test(tierRaw)) tier = 'T4'
    else if (/版本答案|版本之子|轮椅|超标|超模|必ban|顶级|顶尖|第一梯队/.test(tierRaw)) tier = 'T0'
    else if (/第二梯队/.test(tierRaw)) tier = 'T1.5'
    else if (/第三梯队/.test(tierRaw)) tier = 'T2.5'
    if (!tier) continue
    entries.push({ hero: cur.h, tier, source, bvid, t, author, ctx: win.replace(/\s+/g, ' ').slice(0, 120), play })
    bump[cur.h] = (bump[cur.h] || 0) + 1
  }
}

// 1) OCR 帧（带时间戳）
if (fs.existsSync(OCR)) {
  for (const d of fs.readdirSync(OCR)) {
    if (!d.startsWith('BV')) continue
    const f = path.join(OCR, d, 'ocr.json')
    if (!fs.existsSync(f)) continue
    try {
      const j = JSON.parse(fs.readFileSync(f, 'utf8'))
      const meta = JSON.parse(fs.readFileSync(path.join(OCR, d, 'meta.json'), 'utf8'))
      for (const fr of j.frames) scan(fr.lines.join(' '), { bvid: d, source: 'ocr', t: fr.t, author: meta.author })
    } catch {}
  }
}
// 2) 标题（热度加权）
for (const f of ['data/search_all.json', 'data/roster_all.json']) {
  const p = path.join(ROOT, f)
  if (!fs.existsSync(p)) continue
  const j = JSON.parse(fs.readFileSync(p, 'utf8'))
  for (const v of (Array.isArray(j) ? j : j.items || [])) scan(v.title + ' ' + (v.description || ''), { bvid: v.bvid, source: 'title', author: v.author, play: v.play })
}
// 3) raw 评论/弹幕
const RAW = path.join(ROOT, 'raw')
if (fs.existsSync(RAW)) {
  for (const d of fs.readdirSync(RAW)) {
    if (!d.startsWith('BV')) continue
    for (const f of ['comments.json', 'danmaku.json']) {
      const p = path.join(RAW, d, f)
      if (!fs.existsSync(p)) continue
      try {
        const j = JSON.parse(fs.readFileSync(p, 'utf8'))
        for (const it of j.items || []) {
          scan(it.message || it.text || '', { bvid: d, source: f === 'comments.json' ? 'comment' : 'danmaku', author: it.uname || it.member, play: 0 })
          for (const s of (it.replies || [])) scan(s.message || s.text || '', { bvid: d, source: 'reply', author: s.uname || s.member })
        }
      } catch {}
    }
  }
}

// 聚合：每个英雄各梯度的加权票数
const TIER_W = { T0: 5, 'T0.5': 4.5, T1: 3.5, 'T1.5': 3, T2: 2.5, 'T2.5': 2, T3: 1.5, T4: 1 }
const agg = new Map()
const SRC_W = { ocr: 2.5, title: 2, comment: 1 + 0, reply: 0.8, danmaku: 0.6 }
for (const e of entries) {
  const w = (SRC_W[e.source] || 1) * (1 + Math.log10(1 + (e.play || 0) / 1000)) * (e.source === 'ocr' ? 1 : 1)
  if (!agg.has(e.hero)) agg.set(e.hero, { tiers: new Map(), samples: [] })
  const a = agg.get(e.hero)
  a.tiers.set(e.tier, (a.tiers.get(e.tier) || 0) + w)
  if (a.samples.length < 4) a.samples.push({ tier: e.tier, ctx: e.ctx, source: e.source, bvid: e.bvid, t: e.t, author: e.author })
}
const out = [...agg.entries()].map(([hero, a]) => {
  const tiers = [...a.tiers.entries()].sort((x, y) => y[1] - x[1])
  const total = tiers.reduce((s, [, w]) => s + w, 0)
  // 加权中位梯度（数值化）
  const tierNum = { T0: 0, 'T0.5': 0.5, T1: 1, 'T1.5': 1.5, T2: 2, 'T2.5': 2.5, T3: 3, T4: 4 }
  let wsum = 0, wval = 0
  for (const [t, w] of tiers) { wsum += w; wval += (tierNum[t] ?? 3) * w }
  const consensus = wsum ? Math.round((wval / wsum) * 100) / 100 : null
  const consensusTier = consensus != null ? (Object.entries(tierNum).find(([, v]) => Math.abs(v - consensus) < 0.3)?.[0] || 'T' + consensus) : null
  return {
    hero, mentions: entries.filter((e) => e.hero === hero).length,
    tierVotes: tiers.map(([t, w]) => ({ tier: t, weight: Math.round(w * 10) / 10 })),
    consensus, consensusTier,
    samples: a.samples,
  }
}).sort((a, b) => (a.consensus ?? 9) - (b.consensus ?? 9))
fs.writeFileSync(path.join(ALGO, 'mined_tiers.json'), JSON.stringify(out, null, 2))
console.log(`梯度榜抽取：${entries.length} 条证据 / ${out.length} 个英雄有梯度信号`)
for (const r of out.slice(0, 14)) console.log(`  ${r.hero}: ${r.consensusTier}(${r.consensus}) 票[${r.tierVotes.map((v) => v.tier + '×' + v.weight).join(', ')}]`)
