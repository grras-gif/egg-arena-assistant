// 高清下载 + 抽帧 + OCR（OCR.space 主通道 / tesseract.js 兜底），磁盘友好：
// 帧 JPG、OCR 成功即删帧、视频 OCR 完即删。
import fs from 'node:fs'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { getJson, sleep } from './bili.mjs'

const exec = promisify(execFile)
const FF = '/data/dsh/home/egg-arena/node_modules/ffmpeg-static/ffmpeg'
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
const REF = 'https://www.bilibili.com/'
const OCR_SPACE = 'https://api.ocr.space/parse/image'

/** 取 720p（qn=80）durl 直链；失败逐级降档 */
export async function pickStreamUrl(bvid, cid) {
  for (const qn of [80, 64, 32]) {
    try {
      const p = await getJson(`https://api.bilibili.com/x/player/playurl?bvid=${bvid}&cid=${cid}&qn=${qn}&fnval=1&fourk=0`)
      const u = p?.data?.durl?.[0]?.url
      if (u) return { url: u, qn: p.data.quality ?? qn, size: p.data.durl[0].size, timelength: p.data.timelength }
    } catch (e) { /* 降档重试 */ }
    await sleep(1200)
  }
  throw new Error('playurl 无 durl')
}

export async function diskFreeGB(mount = '/data/dsh') {
  try {
    const { stdout } = await exec('df', ['-BG', mount])
    const m = stdout.split('\n')[1]?.match(/(\d+)%/)
    const avail = stdout.split('\n')[1]?.trim().split(/\s+/)[3]
    return { availGB: Number((avail || '0').replace('G', '')), usePct: m ? Number(m[1]) : 0 }
  } catch { return { availGB: 99, usePct: 0 } }
}

export async function download(bvid, cid, outDir, { timeoutMs = 240000, retries = 2 } = {}) {
  fs.mkdirSync(outDir, { recursive: true })
  const file = path.join(outDir, `${bvid}.mp4`)
  if (fs.existsSync(file) && fs.statSync(file).size > 200_000) return file
  const { availGB } = await diskFreeGB()
  if (availGB < 3) throw new Error(`磁盘不足 ${availGB}GB`)
  for (let i = 0; i <= retries; i++) {
    try {
      const s = await pickStreamUrl(bvid, cid)
      const r = await fetch(s.url, { headers: { 'User-Agent': UA, Referer: REF, 'Accept-Encoding': 'identity' }, signal: AbortSignal.timeout(timeoutMs) })
      if (!r.ok) throw new Error(`下载失败 HTTP ${r.status}`)
      const buf = Buffer.from(await r.arrayBuffer())
      if (buf.length < 100_000) throw new Error('文件过小，疑似失败')
      fs.writeFileSync(file, buf)
      return file
    } catch (e) {
      if (i === retries) throw e
      await sleep(3000 * (i + 1))
    }
  }
}

/** 抽帧：720p JPG（质量 88），每 stepSec 秒一帧 */
export async function extractFrames(mp4, outDir, { stepSec = 12, maxFrames = 60, startAt = 0 } = {}) {
  fs.mkdirSync(outDir, { recursive: true })
  const dur = await probeDuration(mp4)
  const stamps = []
  for (let t = startAt; t < dur - 0.5; t += stepSec) {
    if (stamps.length >= maxFrames) break
    stamps.push(Math.round(t))
  }
  const files = []
  for (let i = 0; i < stamps.length; i++) {
    const f = path.join(outDir, `f${String(i + 1).padStart(3, '0')}.jpg`)
    if (!fs.existsSync(f)) {
      try {
        await exec(FF, ['-y', '-loglevel', 'error', '-ss', String(stamps[i]), '-i', mp4, '-frames:v', '1', '-q:v', '3', f])
      } catch { continue }
    }
    files.push({ file: f, t: stamps[i] })
  }
  return { files, duration: dur }
}

export async function probeDuration(mp4) {
  let out = ''
  try {
    const r = await exec(FF, ['-nostats', '-hide_banner', '-i', mp4, '-f', 'null', '-'], { maxBuffer: 4 << 20 })
    out = (r.stderr || '') + (r.stdout || '')
  } catch (e) {
    out = String(e.stderr || '') + String(e.stdout || '') + String(e.message || '')
  }
  const m = String(out).match(/Duration:\s*(\d+):(\d+):(\d+\.?\d*)/)
  return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : 0
}

// ── OCR.space 主通道 ────────────────────────────────────────
let ocrSpaceLast = 0
let ocrSpacePenaltyUntil = 0
export async function ocrSpace(file, { engine = 2, scale = false } = {}) {
  if (Date.now() < ocrSpacePenaltyUntil) throw new Error('ocr.space 冷却中')
  const gap = Date.now() - ocrSpaceLast
  if (gap < 1100) await sleep(1100 - gap)
  ocrSpaceLast = Date.now()
  const buf = fs.readFileSync(file)
  if (buf.length > 900_000) throw new Error('file too large')
  const fd = new FormData()
  fd.append('file', new Blob([buf]), path.basename(file))
  fd.append('language', 'chs')
  fd.append('OCREngine', String(engine))
  fd.append('scale', String(!!scale))
  fd.append('detectOrientation', 'true')
  fd.append('isTable', 'true')
  const r = await fetch(OCR_SPACE, { method: 'POST', headers: { apikey: 'helloworld' }, body: fd, signal: AbortSignal.timeout(45000) })
  if (r.status === 429 || r.status === 403) {
    ocrSpacePenaltyUntil = Date.now() + 10 * 60 * 1000
    throw new Error(`ocr.space ${r.status} 冷却10min`)
  }
  const j = await r.json().catch(() => null)
  if (!j || j.IsErroredOnProcessing) throw new Error('ocr.space 处理失败: ' + String(j?.ErrorMessage?.[0] || r.status).slice(0, 60))
  return String(j.ParsedResults?.[0]?.ParsedText || '')
}

// ── tesseract.js 兜底 ───────────────────────────────────────
let _tw = null
async function tessWorker() {
  if (!_tw) {
    const { createWorker } = await import('tesseract.js')
    _tw = await createWorker(['chi_sim'], 1)
  }
  return _tw
}
let _tw2 = null
async function tessWorker2() {
  if (!_tw2) {
    const { createWorker } = await import('tesseract.js')
    _tw2 = await createWorker(['chi_sim'], 1)
  }
  return _tw2
}
let _tw3 = null
async function tessWorker3() {
  if (!_tw3) {
    const { createWorker } = await import('tesseract.js')
    _tw3 = await createWorker(['chi_sim'], 1)
  }
  return _tw3
}

/** 文本质量分：中文/数字密度 + 可读符号占比 */
export function textScore(text) {
  const t = String(text || '')
  const cjk = (t.match(/[\u4e00-\u9fff]/g) || []).length
  const dig = (t.match(/[0-9]/g) || []).length
  const pct = (t.match(/[%％]/g) || []).length
  const junk = (t.match(/[^\u4e00-\u9fff0-9A-Za-z%％\s.,+:×xX*()（）/-]/g) || []).length
  const len = t.length || 1
  return (cjk * 2 + dig * 1.5 + pct * 3 - junk * 2) / len
}

/** 单帧 OCR：多变体择优（engine2 → engine1+scale → tesseract）；workerSlot 决定用哪个兜底 worker */
export async function ocrFrame(file, workerSlot = 0) {
  const variants = [
    { engine: 2, scale: false },
    { engine: 1, scale: false },
    { engine: 2, scale: true },
  ]
  let best = { lines: [], score: -1, engine: 'fail' }
  for (const v of variants) {
    try {
      const text = await ocrSpace(file, v)
      const s = textScore(text)
      if (s > best.score) {
        best = { lines: text.split('\n').map((x) => x.replace(/[ \t]+/g, '')).filter((x) => x.length >= 2), score: s, engine: `space-e${v.engine}${v.scale ? '+s' : ''}` }
      }
      if (best.score > 0.55) break // 足够好，不再换档
    } catch (e) {
      if (String(e.message).includes('冷却')) break // 全局冷却：直接走兜底
    }
  }
  if (best.score < 0.25) {
    try {
      const w = await (workerSlot % 3 === 0 ? tessWorker() : workerSlot % 3 === 1 ? tessWorker2() : tessWorker3())
      const r = await w.recognize(file)
      const text = r.data.text
      const s = textScore(text)
      if (s > best.score) best = { lines: text.split('\n').map((x) => x.replace(/[ \t]+/g, '')).filter((x) => x.length >= 2), score: s, engine: 'tesseract' }
    } catch {}
  }
  return { lines: best.lines, engine: best.engine, score: Number(best.score.toFixed(3)) }
}

export async function closeWorkers() {
  for (const [i, w] of [[0, _tw], [1, _tw2], [2, _tw3]]) {
    if (w) { try { await w.terminate() } catch {} }
  }
  _tw = _tw2 = _tw3 = null
}

/** 全视频 OCR：下载 → 抽帧 → 逐帧 OCR（成功即删帧）→ 落盘 → 删 mp4 */
export async function ocrVideo(bvid, cid, outRoot, { stepSec = 12, maxFrames = 60, keepVideo = false } = {}) {
  const dir = path.join(outRoot, bvid)
  const mp4 = await download(bvid, cid, dir)
  const { files, duration } = await extractFrames(mp4, dir, { stepSec, maxFrames })
  const out = []
  // 静态画面去重（相邻帧大小接近→复用）+ 并行窗口（3 路并发，OCR.space 串行锁在内部）
  const todo = files.filter((f) => fs.existsSync(f.file))
  const results = new Map()
  const CONC = 3
  let idx = 0
  async function lane(slot) {
    while (idx < todo.length) {
      const my = idx++
      const f = todo[my]
      const size = fs.statSync(f.file).size
      const prev = results.get(f.t - (todo[my - 1]?.t ?? f.t)) // 相邻去重按顺序判断
      const last = my > 0 ? results.get(todo[my - 1].t) : null
      if (last && last.score > 0.4 && size > 60_000 && Math.abs(size - (last.size ?? 0)) / Math.max(size, last.size ?? 1) < 0.025) {
        results.set(f.t, { t: f.t, engine: 'dup', score: last.score, lines: last.lines, size })
        try { fs.unlinkSync(f.file) } catch {}
        continue
      }
      const r = await ocrFrame(f.file, slot)
      results.set(f.t, { t: f.t, engine: r.engine, score: r.score, lines: r.lines, size })
      try { fs.unlinkSync(f.file) } catch {}
      await sleep(100)
    }
  }
  await Promise.all(Array.from({ length: CONC }, (_, i) => lane(i)))
  out.push(...[...results.values()].sort((a, b) => a.t - b.t).map(({ t, engine, score, lines }) => ({ t, engine, score, lines })))
  fs.writeFileSync(path.join(dir, 'ocr.json'), JSON.stringify({ bvid, duration, stepSec, frames: out }, null, 2))
  fs.writeFileSync(path.join(dir, 'ocr.txt'), out.map((f) => `[${fmt(f.t)}]\n${f.lines.join('\n')}`).join('\n\n'))
  if (!keepVideo) { try { fs.unlinkSync(mp4) } catch {} }
  return { frames: out.length, duration, dir }
}

export const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`
