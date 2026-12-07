#!/usr/bin/env node
// 高优先级 OCR：核心"数据密度最高"的视频（梯度排行 / 出装界面 / 全角色攻略 / 赛事解说）
// 抽帧更密（stepSec 5），OCR 更多帧
import fs from 'node:fs'
import path from 'node:path'
import { ocrVideo, closeWorkers } from './lib/hd.mjs'
import { videoMeta, sleep } from './lib/bili.mjs'

const ROOT = '/data/dsh/home/egg-arena'
const DATA = path.join(ROOT, 'data')
const OCR = path.join(ROOT, 'ocr')

// 人工挑选 + 自动补充：数据密度最高的视频
const SEED = [
  // 全英雄梯度 / 职业划分（角色全谱与强度）
  ['BV1UcvQBjEYe', 'tier34'],   // 2025超燃六大职业 共34位全英雄强度排行
  ['BV1qbJazHE3V', 'tier27'],   // 六大职业27位英雄强度梯度排行
  ['BV1seW5zfEBD', 'tier_season'],
  ['BV1Z4jC6hEnm', 'tier_2026'], // 超燃新赛季6.19全角色梯度排行
  ['BV1bycUz6Ep9', 'tier_mad'],
  ['BV1fz9cYCEi5', 'tier_collection'],
  ['BV1uJ2GYrESa', 'tier_2024'],
  ['BV1sqVDzTEJ6', 'tier_tank'],
  ['BV14HZNYjER8', 'tier_marksman'],
  ['BV1nHZhYGEfL', 'tier_mage'],
  ['BV15uHCzQEbC', 'tier_warrior'],
  ['BV1Fue5zVE4j', 'tier_assassin'],
  // 全角色技能 / 超燃技
  ['BV1CHJ36xEop', 'skill_all'],
  ['BV1EC411r71Z', 'class6'],
  // 出装界面（含卡牌数值）
  ['BV1RFSUBnETq', 'build_devil'],
  ['BV1STBkBwEkG', 'build_devil2'],
  ['BV1qyDiBdEFs', 'build_earl'],
  ['BV1JdfTBNEys', 'build_labor'],
  ['BV1ebwEzAEa6', 'build_yuanyuan'],
  ['BV1oEtezLEZ1', 'build_rap'],
  ['BV1GXUdBNEVX', 'build_rap2'],
  ['BV1Wx1yBVEqn', 'build_bear'],
  ['BV1UWGm6LExV', 'build_bearlost'],
  ['BV1JaH7ehEsV', 'build_hamster'],
  ['BV1UJxveTE6o', 'build_kangaroo'],
  ['BV1qeHLeHEf1', 'build_hamster2'],
  ['BV12FfJYDENY', 'build_ning'],
  ['BV1j1421t7Y5', 'build_ning2'],
  // 赛事 / 解说
  ['BV1WUg36vEbU', 'finals'],
  ['BV1q3gz6eEFH', 'finals2'],
  ['BV1LXg568ELS', 'finals_vlog'],
  ['BV1wPfqBpErR', 'pro_league'],
  ['BV1NcZyBCEdU', 'pro_league_recruit'],
  ['BV1aL5T6jEXy', 'cast8'],
  ['BV19s5s6AE8D', 'cast7'],
  ['BV196Lt6CEsD', 'cast14'],
  ['BV1k1Vj6XEcc', 'pro_players'],
]

const progFile = path.join(DATA, 'ocr_priority_progress.json')
const done = fs.existsSync(progFile) ? new Set(JSON.parse(fs.readFileSync(progFile, 'utf8'))) : new Set()
done.add('BV1fz9cYCEi5') // 228MB 超长合集 CDN 限速，暂缓（记录跳过）

let n = 0
for (const [bv, tag] of SEED) {
  if (done.has(bv)) continue
  n++
  try {
    const m = await videoMeta(bv)
    if (m.duration > 1500) { console.log(`[${n}] ${bv} 跳过：时长 ${m.duration}s 超过25分钟（下载成本过高）`); continue }
    const stepSec = m.duration > 600 ? 6 : m.duration > 300 ? 5 : 4
    const maxFrames = Math.min(140, Math.ceil(m.duration / stepSec) + 1)
    const r = await ocrVideo(bv, m.cid, OCR, { stepSec, maxFrames, workersN: 4 })
    fs.writeFileSync(path.join(OCR, bv, 'meta.json'), JSON.stringify({
      bvid: bv, tag, title: m.title, author: m.author, mid: m.mid, pubdate: m.pubdate,
      duration: m.duration, duration_total: m.duration_total, stat: m.stat, parts: m.parts, priority: true,
    }, null, 2))
    done.add(bv)
    fs.writeFileSync(progFile, JSON.stringify([...done]))
    console.log(`[${n}] ${bv} ${m.duration}s ${r.frames}帧 ✓ ${m.title.slice(0, 50)}`)
  } catch (e) {
    console.log(`[${n}] ${bv} ✗ ${String(e.message).slice(0, 100)}`)
  }
  await sleep(2000)
}
await closeWorkers()
console.log('\n优先 OCR 完成：', done.size)
