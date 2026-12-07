// 蛋仔派对·超燃竞技场 数据采集库
// 基于 dsh-bili-watch 的 lib/bili-api.mjs，复用其匿名请求头 / wbi 签名 / 缓存友好策略。
import { jget, viewOf, topComments, fetchSubtitle, fetchDanmakuXml, wbiKeys, wbiSign, commentsHeaders } from '../../../dsh-bili-watch/lib/bili-api.mjs'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
const REF = 'https://www.bilibili.com/'
// 复用 dsh-bili-watch CLI 落盘的匿名指纹：同一指纹被 B 站认可过，新随机指纹更易被 412
const DEPS = '/data/dsh/home/egg-arena/.deps'
const CLI_BUVID = '/data/dsh/home/dsh-bili-watch/deps/.anon-buvid3'
fs.mkdirSync(DEPS, { recursive: true })

function anonBuvid3() {
  for (const f of [CLI_BUVID, path.join(DEPS, '.anon-buvid3')]) {
    try {
      const v = fs.readFileSync(f, 'utf8').trim()
      if (/^[0-9A-F]{32}infoc$/i.test(v)) return v
    } catch {}
  }
  const v = crypto.randomBytes(16).toString('hex').toUpperCase() + 'infoc'
  try { fs.writeFileSync(path.join(DEPS, '.anon-buvid3'), v) } catch {}
  return v
}
export const H = {
  'User-Agent': UA,
  Referer: REF,
  get Cookie() { return `buvid3=${anonBuvid3()}; LIVE_BUVID=AUTO2017312312312312; PVID=1` },
}
const CH = commentsHeaders(null, { ua: UA, ref: REF })

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let last = 0
let penalty = 0 // 命中风控后抬高的全局冷却，冷却窗口过去再逐次回落
export async function rate(minMs = 1600) {
  const gap = Math.max(minMs, penalty) + Math.floor(Math.random() * 500)
  const d = Date.now() - last
  if (d < gap) await sleep(gap - d)
  last = Date.now()
}

export async function getJson(url, headers = H, tries = 5) {
  for (let i = 1; i <= tries; i++) {
    await rate()
    try {
      const r = await jget(url, { headers })
      if (penalty > 0) penalty = Math.max(0, penalty - 400)
      return r
    } catch (e) {
      const msg = String(e.message || e)
      if (i === tries) throw e
      if (msg.includes('412') || msg.includes('风控')) {
        penalty = Math.min(penalty + 6000, 30000)
        await sleep(penalty * i)
      } else {
        await sleep(900 * i)
      }
    }
  }
}

/** 搜索：wbi 签名接口，返回精简结构 */
export async function searchVideos(keyword, { limit = 30, order = 'click', page = 1 } = {}) {
  const k = await getJson('https://api.bilibili.com/x/web-interface/wbi/search/metadata', H)
  const keys = k?.data?.wbi_img ? { imgKey: k.data.wbi_img.img_url.split('/').pop().split('.')[0], subKey: k.data.wbi_img.sub_url.split('/').pop().split('.')[0] } : await wbiKeys({ get: (u) => getJson(u) }, H)
  const params = {
    search_type: 'video',
    keyword,
    page,
    page_size: Math.min(limit, 42),
    order: order === 'pubdate' ? 'pubdate' : 'totalrank',
  }
  const qs = wbiSign(params, keys.imgKey, keys.subKey)
  const j = await getJson(`https://api.bilibili.com/x/web-interface/wbi/search/type?${qs}`)
  const list = (j?.data?.result || []).map((r) => ({
    bvid: r.bvid,
    aid: r.aid,
    title: String(r.title || '').replace(/<[^>]+>/g, ''),
    author: r.author,
    mid: r.mid,
    play: r.play,
    like: r.like,
    video_distance: r.video_distance,
    length: r.length,
    duration: r.duration,
    pubdate: r.pubdate ? new Date(r.pubdate * 1000).toISOString().slice(0, 10) : null,
    description: String(r.description || '').replace(/<[^>]+>/g, ''),
    tag: r.tag,
    part: r.part,
    page_count: r.page_count,
  }))
  return list.slice(0, limit)
}

/** 元数据（含 tags / stat / pages） */
export async function videoMeta(bvid, p = 1) {
  const j = await getJson(`https://api.bilibili.com/x/web-interface/view?bvid=${bvid}`)
  const d = j?.data
  if (!d) throw new Error(`view 无数据 ${bvid}: ${j?.code} ${j?.message}`)
  const page = d.pages?.[p - 1] || d.pages?.[0] || {}
  return {
    bvid: d.bvid,
    aid: d.aid,
    cid: page.cid ?? d.cid,
    title: d.title,
    desc: d.desc || '',
    mid: d.mid,
    author: d.name,
    pubdate: new Date(d.pubdate * 1000).toISOString().slice(0, 10),
    ctime: new Date(d.ctime * 1000).toISOString().slice(0, 10),
    duration: page.duration ?? d.duration,
    duration_total: d.duration,
    page_count: d.pages?.length || 1,
    parts: (d.pages || []).map((x) => ({ cid: x.cid, part: x.part, duration: x.duration })),
    tags: (d.tags || []).map((t) => t.tag_name),
    stat: {
      view: d.stat?.view, danmaku: d.stat?.danmaku, reply: d.stat?.reply,
      favorite: d.stat?.favorite, coin: d.stat?.coin, share: d.stat?.share,
      like: d.stat?.like,
    },
    category: d.tname,
    is_multi_p: (d.pages?.length || 1) > 1,
  }
}

/** 评论：热度排序 + 楼中楼 */
export async function videoComments(aid, { want = 50, withReplies = true } = {}) {
  const out = []
  let next = 0
  let guard = 0
  while (out.length < want && guard++ < 8) {
    const url = `https://api.bilibili.com/x/v2/reply/main?type=1&oid=${aid}&mode=3&next=${next}`
    const j = await getJson(url, CH)
    const replies = j?.data?.replies || []
    if (!replies.length) break
    for (const r of replies) {
      out.push({
        rpid: r.rpid, like: r.like ?? 0, member: r.member?.uname,
        text: r.content?.message || '', ctime: r.ctime ? new Date(r.ctime * 1000).toISOString().slice(0, 10) : null,
        replies: r.rcount || 0,
        sub: withReplies ? (r.replies || []).map((s) => ({ member: s.member?.uname, text: s.content?.message || '', like: s.like ?? 0 })) : [],
      })
      if (out.length >= want) break
    }
    next = j?.data?.cursor?.next ?? 0
    if (!j?.data?.cursor?.is_end && next === 0) break
    if (j?.data?.cursor?.is_end) break
  }
  return out
}

/** 弹幕（protobuf 简化：XML 优先，pb 兜底解析 text） */
export async function videoDanmaku(cid) {
  const segs = Math.ceil((await segCount(cid)) / 600)
  const items = []
  for (let s = 0; s < Math.min(segs, 12); s++) {
    const j = await getJson(`https://api.bilibili.com/x/v1/dm/list.so?oid=${cid}`, { 'User-Agent': UA, Referer: REF })
    const xml = typeof j === 'string' ? j : String(j)
    for (const m of xml.matchAll(/<d p="([^"]*)"[^>]*>([^<]*)<\/d>/g)) {
      const p = m[1].split(',')
      items.push({ time: Number(p[0]), mode: Number(p[1]), text: m[2] })
    }
    break // list.so 一次性返回采样集
  }
  return items
}
async function segCount(cid) {
  try {
    const j = await getJson(`https://api.bilibili.com/x/player/seek?aid=${cid}&bvid=`, H)
    return j?.data?.length || 600
  } catch { return 600 }
}

/** 字幕（AI 字幕，wbi 签名；未登录常返回空） */
export async function videoSubtitle(aid, cid) {
  const keys = await wbiKeys({ get: (u) => getJson(u) }, H)
  try {
    const j = await getJson(`https://api.bilibili.com/x/player/wbi/v2?aid=${aid}&cid=${cid}`, H)
    const sub = j?.data?.subtitle?.subtitles || []
    if (!sub.length) return { ok: false, reason: 'no_subtitle', subtitle: null }
    const pick = sub.find((s) => /zh|ai|中文/.test(s.lan + s.lan_doc)) || sub[0]
    const body = await getJson(pick.subtitle_url.startsWith('//') ? 'https:' + pick.subtitle_url : pick.subtitle_url, H)
    const lines = (body?.body || []).map((l) => ({ from: l.from, to: l.to, text: l.content }))
    return { ok: true, lan: pick.lan, lines }
  } catch (e) {
    return { ok: false, reason: String(e.message || e).slice(0, 160), subtitle: null }
  }
}

export { sleep }
