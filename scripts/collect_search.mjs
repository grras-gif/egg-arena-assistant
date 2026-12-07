#!/usr/bin/env node
// 批量搜索采集：多关键词 × 多排序 → data/search_<slug>.json
// 用 dsh-bili-watch CLI（自带缓存/节流/风控退避）作为采集主力。
import { execFile } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { promisify } from 'node:util'

const exec = promisify(execFile)
const CLI = '/data/dsh/home/dsh-bili-watch/tools/look.mjs'
const FFMPEG = '/data/dsh/home/egg-arena/node_modules/ffmpeg-static/ffmpeg'
const OUT = '/data/dsh/home/egg-arena/data'
fs.mkdirSync(OUT, { recursive: true })

const KEYWORDS = [
  // 思路 / 战术 / 意识
  '超燃竞技场 思路', '超燃竞技场 打法', '超燃竞技场 意识', '超燃竞技场 技巧',
  '超燃竞技场 运营', '超燃竞技场 战术', '超燃竞技场 上分', '超燃竞技场 进阶',
  // 角色教学
  '超燃竞技场 角色 教学', '超燃竞技场 英雄 攻略', '超燃竞技场 强度榜',
  '超燃竞技场 tier', '超燃竞技场 节奏榜', '超燃竞技场 新手 角色',
  // 出装 / 卡牌
  '超燃竞技场 出装', '超燃竞技场 卡牌', '超燃竞技场 装备', '超燃竞技场 卡片 推荐',
  '超燃竞技场 出装 教学', '蛋仔派对 卡牌 出装', '超燃竞技场 神装',
  // 连招 / 技能
  '超燃竞技场 连招', '超燃竞技场 技能', '超燃竞技场 大招', '超燃竞技场 combo',
  // 配队 / 阵容
  '超燃竞技场 阵容', '超燃竞技场 配队', '超燃竞技场 组合', '超燃竞技场 队伍 推荐',
  // 比赛 / 解说 / 赛事
  '超燃竞技场 比赛 解说', '超燃竞技场 赛事', '超燃竞技场 职业', '蛋仔派对 职业联赛',
  '蛋仔派对 巅峰对决 解说', '超燃竞技场 总决赛', '蛋仔派对 冠军', '超燃竞技场 观赛',
  // 数据 / 数值 / 平衡
  '超燃竞技场 平衡 调整', '超燃竞技场 削弱', '超燃竞技场 加强', '超燃竞技场 数据',
  '超燃竞技场 胜率', '超燃竞技场 版本',
]

async function run(args, tries = 4) {
  for (let i = 1; i <= tries; i++) {
    try {
      const { stdout } = await exec('node', [CLI, ...args], {
        maxBuffer: 40 * 1024 * 1024,
        env: { ...process.env, BILI_WATCH_FFMPEG: FFMPEG },
        timeout: 180000,
      })
      return stdout
    } catch (e) {
      const msg = String(e.stdout || '') + String(e.stderr || '') + String(e.message)
      process.stderr.write(`  retry ${i}/${tries}: ${msg.slice(0, 90)}\n`)
      await new Promise((r) => setTimeout(r, 3000 * i))
    }
  }
  return ''
}

// CLI 搜索输出是散文：解析成结构化行
function parseSearch(text) {
  const items = []
  const lines = text.split('\n')
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/(BV[0-9A-Za-z]+)\s+(\S+)播放\s+(\S+)\s+(\d{4}-\d{2}-\d{2})\s+(.*)$/)
    if (!m) continue
    const bvid = m[1]
    const play = Number(m[2].replace(/[^0-9.]/g, '')) * (m[2].includes('万') ? 10000 : 1)
    const dur = m[3]
    const durSec = (() => {
      const d = dur.match(/(?:(\d+)分)?(\d+)秒/)
      return d ? Number(d[1] || 0) * 60 + Number(d[2]) : 0
    })()
    const author = (lines[i + 1] || '').match(/UP\s+(.+)$/)?.[1]?.trim() || ''
    items.push({ bvid, play, duration: durSec, duration_raw: dur, pubdate: m[4], title: m[5].trim(), author })
  }
  return items
}

const slug = (s) => s.replace(/[^\w\u4e00-\u9fff]+/g, '_')
const seen = new Map()
let total = 0

for (const kw of KEYWORDS) {
  for (const order of ['click', 'pubdate']) {
    const limit = order === 'click' ? 30 : 25
    const text = await run(['search', kw, '--limit', String(limit), '--order', order])
    const items = parseSearch(text)
    const file = path.join(OUT, `search_${slug(kw)}_${order}.json`)
    fs.writeFileSync(file, JSON.stringify({ keyword: kw, order, fetched_at: new Date().toISOString(), count: items.length, items }, null, 2))
    for (const it of items) {
      const prev = seen.get(it.bvid)
      if (!prev || prev.play < it.play) seen.set(it.bvid, { ...it, keyword: kw, order })
    }
    total += items.length
    console.log(`${kw} [${order}] → ${items.length} 条`)
    await new Promise((r) => setTimeout(r, 1200))
  }
}

const all = [...seen.entries()].map(([bvid, v]) => ({ bvid, ...v }))
all.sort((a, b) => b.play - a.play)
fs.writeFileSync(path.join(OUT, 'search_all.json'), JSON.stringify({ total: all.length, items: all }, null, 2))
console.log(`\n合计抓取 ${total} 条，去重后 ${all.length} 条唯一视频 → data/search_all.json`)
