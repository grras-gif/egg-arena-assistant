#!/usr/bin/env node
// 窗口级结构化挖掘：以 algo/data 的官方词表为锚，从 B 站语料中提取
//   角色热度/口碑、卡牌数值出现、角色×卡牌共现(窗口)、连招序列、时机锚点、职业/高分段习惯信号
import fs from 'node:fs'
import path from 'node:path'
import { HEROES } from '../algo/data/heroes.mjs'
import { CARDS } from '../algo/data/cards.mjs'

const ROOT = '/data/dsh/home/egg-arena'
const DATA = path.join(ROOT, 'data')
const RAW = path.join(ROOT, 'raw')
const OCR = path.join(ROOT, 'ocr')
const ALGO = path.join(ROOT, 'algo/data')

// ── 词表与别名 ──────────────────────────────────────────────
const heroLex = new Map() // alias -> canonical name
for (const h of HEROES) {
  heroLex.set(h.name, h.name)
  const alias = h.name.replace(/^(双面教师|冷面千金|晨曦骑士|小太阳|游游|雷霆|画中少女|极光女神|丧心护士|古风小生|爆破师|袋鼠|黑拳瓦格纳|小象)/, '')
  if (alias && alias !== h.name) heroLex.set(alias, h.name)
}
const extraHeroAliases = {
  '小黑': '蛋小黑', '小蓝': '蛋小蓝', '小红': '蛋小红', '小黄': '蛋小黄', '小绿': '蛋小绿', '小粉': '蛋小粉',
  '太奶': '雷霆太奶', '典伊': '极光女神典伊', '格蕾': '画中少女格蕾', '苏': '爆破师苏', '丘丘': '仙人掌丘丘',
  '米仔': '仓鼠米仔', '绷绷': '刺猬绷绷', '葵葵': '小太阳葵葵', '哆哆': '小象哆哆', '木西恩': '大祭司木西恩',
  '大祭司': '大祭司木西恩', '竹月': '冷面千金竹月', '海瑟': '丧心护士海瑟', '瓦格纳': '黑拳瓦格纳', '汪伦': '古风小生汪伦',
  '林野': '双面教师林野', '蕾娜': '晨曦骑士蕾娜', '燃燃': '小火苗燃燃', '嘟宝': '袋鼠嘟宝', '七娃': '葫芦娃七娃',
  '兔仙': null, // 是 UP 主名，不是英雄——显式排除
  '僵尸博士': '僵尸博士',
  '劳大': '魔鬼蛋', '老大': '魔鬼蛋', '黑拳': '黑拳瓦格纳', '太奶团': '雷霆太奶', '失心熊': '失心熊', '仔仔熊': '仔仔熊', '圆圆子': '圆圆子', '狸猫大力': '狸猫大力',
  '饶舌': '饶舌诗人', '饶舌诗人': '饶舌诗人', 'DongDong羊': 'DongDong羊', '咚咚羊': 'DongDong羊',
  '宁红夜': '宁红夜', '魔鬼蛋': '魔鬼蛋', '咸鱼蛋': '咸鱼蛋', '鸡块妹': null, // 外观名而非超燃英雄——保留观察
  '刀盾狗': '刀盾狗', '淘气丸子': '淘气丸子', '元气丸子': '元气丸子', '玫瑰骑士': '玫瑰骑士',
  '仙兔': null, '小糊涂蛋': null,
}
for (const [a, c] of Object.entries(extraHeroAliases)) if (c) heroLex.set(a, c); else heroLex.delete(a)
const HERO_NAMES = [...new Set([...heroLex.keys(), ...heroLex.values()])].filter(Boolean)
// 长名优先匹配，避免“小红”吞掉“蛋小红”
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')
const heroPattern = HERO_NAMES.sort((a, b) => b.length - a.length).map(escapeRe).join('|')

const cardLex = new Map()
for (const c of CARDS) cardLex.set(c.name, c.name)
const cardAliases = { '碾压者手甲': '碾压者手甲', '硬压者手甲': '碾压者手甲', '硬压者手': '碾压者手甲', '能量电池': '电池系列(能量电池)', '连锁反应': '连锁反应', '大运': null }
for (const [a, c] of Object.entries(cardAliases)) if (c && CARDS.some((x) => x.name === c)) cardLex.set(a, c)
const CARD_NAMES = [...new Set(cardLex.values())].filter(Boolean)
const cardPattern = CARD_NAMES.sort((a, b) => b.length - a.length).map(escapeRe).join('|')

const UP_AUTH = new Map() // 权威度：专做超燃攻略的 UP 权重高
try {
  const ups = JSON.parse(fs.readFileSync(path.join(DATA, 'upmasters.json'), 'utf8'))
  const boost = { '僵尸教授-': 3, 'dya皇甫': 3, '幸运不想坠机': 2.5, '大筒木狗蛋GODER': 2.5, '耀辞_蛋仔派对': 2.5, '蛋仔伯爵': 2, '嗨瓜蛋仔派对': 2, '落风蛋仔': 1.5, '三亩星': 1.5 }
  for (const u of ups) UP_AUTH.set(u.author, (boost[u.author] || 1) * (1 + Math.log10(1 + u.totalPlay / 1e5)))
} catch {}

// ── 语料装载（带视频级元信息） ──────────────────────────────
const videoMeta = new Map()
for (const f of ['search_all.json', 'roster_all.json']) {
  const p = path.join(DATA, f)
  if (!fs.existsSync(p)) continue
  const j = JSON.parse(fs.readFileSync(p, 'utf8'))
  for (const v of (Array.isArray(j) ? j : j.items || [])) videoMeta.set(v.bvid, v)
}
if (fs.existsSync(OCR)) for (const d of fs.readdirSync(OCR)) {
  const m = path.join(OCR, d, 'meta.json')
  if (fs.existsSync(m)) {
    const mj = JSON.parse(fs.readFileSync(m, 'utf8'))
    videoMeta.set(d, { bvid: d, title: mj.title, author: mj.author, play: mj.stat?.view, pubdate: mj.pubdate, duration: mj.duration })
  }
}

const docs = []
const addDoc = (source, bvid, text, extra = {}) => {
  if (!text || text.length < 3) return
  const v = videoMeta.get(bvid) || {}
  docs.push({ source, bvid, text, title: v.title || '', author: v.author || '', play: v.play || 0, pubdate: v.pubdate || '', auth: UP_AUTH.get(v.author) || 1, ...extra })
}
if (fs.existsSync(RAW)) {
  for (const d of fs.readdirSync(RAW)) {
    if (!d.startsWith('BV')) continue
    for (const f of ['comments.json', 'danmaku.json', 'view.txt', 'peek.txt']) {
      const p = path.join(RAW, d, f)
      if (!fs.existsSync(p)) continue
      const rawTxt = fs.readFileSync(p, 'utf8')
      if (f.endsWith('.json')) {
        try {
          const j = JSON.parse(rawTxt)
          for (const it of j.items || []) {
            addDoc(f === 'comments.json' ? 'comment' : 'danmaku', d, it.message || it.text || '', { like: it.like, t: it.time, uname: it.uname || it.member })
            for (const s of (it.replies || it.sub || [])) addDoc('reply', d, s.message || s.text || '', { like: s.like })
          }
        } catch { addDoc('misc', d, rawTxt) }
      } else addDoc('meta', d, rawTxt)
    }
  }
}
if (fs.existsSync(OCR)) {
  for (const d of fs.readdirSync(OCR)) {
    if (!d.startsWith('BV')) continue
    const o = path.join(OCR, d, 'ocr.json')
    if (!fs.existsSync(o)) continue
    try {
      const j = JSON.parse(fs.readFileSync(o, 'utf8'))
      for (const fr of j.frames) if (fr.lines && fr.lines.length && (fr.score == null || fr.score > 0.25)) addDoc('ocr', d, fr.lines.join('\n'), { t: fr.t, score: fr.score })
    } catch {}
  }
}
for (const [bvid, v] of videoMeta) {
  addDoc('title', bvid, v.title || '')
  if (v.description) addDoc('desc', bvid, v.description)
}
console.log(`语料 ${docs.length} 段`)

// ── 1. 角色热度 / 口碑 / 职业共现 / 梯度 ───────────────────
const SENTI = { 强: ['最强', 't0', 'T0', '超模', '超标', '轮椅', '无敌', '版本答案', '答案', '毒瘤', '恶心', '阴间', '无解'], 弱: ['最弱', '下水道', '垃圾', '拉胯', '废了', '卖不出去', '退环境'], 削: ['削弱', '砍', '下调', 'nerf'], Buff: ['加强', '增强', '回调', 'buff', '上调'] }
const heroStats = new Map()
for (const h of HEROES) heroStats.set(h.name, { mentions: 0, weighted: 0, videos: new Set(), senti: { 强: 0, 弱: 0, 削: 0, Buff: 0 }, tier: new Map(), classCooc: new Map(), sources: new Map() })
const heroRe = new RegExp(heroPattern, 'g')
const CLASSES = ['战士', '法师', '射手', '坦克', '刺客', '辅助', '肉盾', '法坦']
for (const d of docs) {
  const names = new Set()
  for (const m of d.text.matchAll(heroRe)) names.add(heroLex.get(m[0]) || m[0])
  if (!names.size) continue
  const playW = Math.log10(1 + (d.play || 0))
  for (const n of names) {
    const s = heroStats.get(n)
    if (!s) continue
    const w = (d.auth || 1) * (1 + playW) * (d.source === 'title' ? 2.2 : d.source === 'ocr' ? 1.6 : d.source === 'comment' ? 1 + Math.log10(1 + (d.like || 0)) : 1)
    s.mentions++
    s.weighted += w
    s.videos.add(d.bvid)
    s.sources.set(d.source, (s.sources.get(d.source) || 0) + 1)
    for (const [k, words] of Object.entries(SENTI)) for (const wd of words) if (d.text.includes(wd)) s.senti[k] += w
    const tm = d.text.match(new RegExp(`(${n})[^。\\n]{0,12}?(T[0-3])`, 'g'))
    if (tm) for (const x of tm) { const t = x.match(/T[0-3]/)[1]; s.tier.set(t, (s.tier.get(t) || 0) + w) }
    const cs = CLASSES.filter((c) => d.text.includes(c))
    if (cs.length === 1) s.classCooc.set(cs[0], (s.classCooc.get(cs[0]) || 0) + w)
  }
}
const heroOut = [...heroStats.entries()].map(([name, s]) => ({
  name, mentions: s.mentions, weighted: Math.round(s.weighted * 10) / 10, videos: s.videos.size,
  senti: Object.fromEntries(Object.entries(s.senti).map(([k, v]) => [k, Math.round(v)])),
  tiers: [...s.tier.entries()].sort((a, b) => b[1] - a[1]).map(([t, w]) => ({ tier: t, weight: Math.round(w) })),
  classGuess: [...s.classCooc.entries()].sort((a, b) => b[1] - a[1]).map(([c, w]) => ({ cls: c, weight: Math.round(w) })),
})).sort((a, b) => b.weighted - a.weighted)
fs.writeFileSync(path.join(ALGO, 'mined_hero_stats.json'), JSON.stringify(heroOut, null, 2))

// ── 2. 卡牌数值窗口挖掘 ────────────────────────────────────
// 属性模式：物攻+20 / 法攻 +30 / 生命+250 / 物防+45 / 冷缩+10% / 物穿+30% / 攻速+25% / 移速+20% / 暴击...
const ATTR_RE = /(物攻|攻击力|物理攻击|法攻|法术攻击|生命|血量|物防|法防|防御|冷缩|冷却缩减|冷却|物穿|物理穿透|法穿|法术穿透|攻速|攻击速度|移速|移动速度|暴击|法术暴击|吸血|物理吸血|法术吸血|治疗|回复)\s*\+?\s*(\d{1,4})\s*(%|％)?/g
const attrMap = { '物攻': 'ap', '攻击力': 'ap', '物理攻击': 'ap', '法攻': 'sp', '法术攻击': 'sp', '生命': 'hp', '血量': 'hp', '物防': 'ad', '法防': 'rd', '防御': 'def', '冷缩': 'cdr', '冷却缩减': 'cdr', '冷却': 'cdr', '物穿': 'pen', '物理穿透': 'pen', '法穿': 'mpen', '法术穿透': 'mpen', '攻速': 'as', '攻击速度': 'as', '移速': 'ms', '移动速度': 'ms', '暴击': 'crit', '法术暴击': 'mcrit', '吸血': 'ls', '物理吸血': 'ls', '法术吸血': 'mls', '治疗': 'heal', '回复': 'regen' }
const cardStatsMined = new Map()
const cardPatternRe = new RegExp(cardPattern, 'g')
for (const d of docs) {
  if (d.source === 'title' || d.source === 'desc') {
    // 标题提卡名但无数值——计热度
    for (const m of d.text.matchAll(cardPatternRe)) {
      const c = cardLex.get(m[0]) || m[0]
      if (!cardStatsMined.has(c)) cardStatsMined.set(c, { mentions: 0, weighted: 0, values: new Map(), videos: new Set() })
      const e = cardStatsMined.get(c)
      e.mentions++; e.weighted += 1.5 * (1 + Math.log10(1 + (d.play || 0))); e.videos.add(d.bvid)
    }
    continue
  }
  const txt = d.text
  const cardHits = [...txt.matchAll(cardPatternRe)]
  if (!cardHits.length) continue
  for (const ch of cardHits) {
    const card = cardLex.get(ch[0]) || ch[0]
    if (!cardStatsMined.has(card)) cardStatsMined.set(card, { mentions: 0, weighted: 0, values: new Map(), videos: new Set() })
    const e = cardStatsMined.get(card)
    e.mentions++; e.weighted += (d.auth || 1) * (d.source === 'ocr' ? 2 : 1 + Math.log10(1 + (d.like || 0))); e.videos.add(d.bvid)
    const window = txt.slice(ch.index, ch.index + 120) // 卡名后 120 字窗口
    ATTR_RE.lastIndex = 0
    for (const am of window.matchAll(ATTR_RE)) {
      const attr = attrMap[am[1]]
      if (!attr) continue
      const val = Number(am[2])
      const isPct = !!am[3]
      const key = attr + (isPct ? '_pct' : '_flat')
      if (!e.values.has(key)) e.values.set(key, { sum: 0, n: 0, samples: [] })
      const v = e.values.get(key)
      v.sum += val; v.n++
      if (v.samples.length < 3) v.samples.push({ val, src: d.source, bvid: d.bvid, ctx: window.slice(0, 70) })
    }
  }
}
const cardOut = [...cardStatsMined.entries()].map(([name, e]) => ({
  name, mentions: e.mentions, weighted: Math.round(e.weighted * 10) / 10, videos: e.videos.size,
  values: Object.fromEntries([...e.values.entries()].map(([k, v]) => [k, { mean: Math.round((v.sum / v.n) * 100) / 100, n: v.n, samples: v.samples }])),
})).sort((a, b) => b.weighted - a.weighted)
fs.writeFileSync(path.join(ALGO, 'mined_card_stats.json'), JSON.stringify(cardOut, null, 2))

// ── 3. 角色×卡牌 窗口共现（窗口≤200字，比全文共现强得多） ──
const heroCard = new Map()
for (const d of docs) {
  const txt = d.text
  if (txt.length < 8) continue
  for (const hm of txt.matchAll(heroRe)) {
    const hero = heroLex.get(hm[0]) || hm[0]
    const window = txt.slice(Math.max(0, hm.index - 120), hm.index + 200)
    for (const cm of window.matchAll(cardPatternRe)) {
      const card = cardLex.get(cm[0]) || cm[0]
      const key = hero
      if (!heroCard.has(key)) heroCard.set(key, new Map())
      const w = (d.auth || 1) * (d.source === 'ocr' ? 3 : d.source === 'title' ? 2 : 1 + Math.log10(1 + (d.like || 0)))
      heroCard.get(key).set(card, (heroCard.get(key).get(card) || 0) + w)
    }
  }
}
fs.writeFileSync(path.join(ALGO, 'mined_hero_card.json'), JSON.stringify(
  [...heroCard.entries()].map(([hero, m]) => ({ hero, cards: [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 20).map(([c, w]) => ({ card: c, weight: Math.round(w * 10) / 10 })) })).sort((a, b) => b.cards.length - a.cards.length), null, 2))

// ── 4. 连招序列（技能名 + 连接词 + 技能名，锚定英雄窗口） ──
const SKILL_TOKENS = HEROES.flatMap((h) => [h.skills.s1, h.skills.s2, h.skills.s3, h.skills.ult, h.skills.passive]).filter(Boolean)
const genericSkills = ['普攻', '平A', '强化普攻', '技能', '大招', '绝招', '一技能', '二技能', '被动', '超燃技', '闪现', '跳步', '疾行', '蓄力', '起手']
const allSkillPat = [...new Set([...SKILL_TOKENS, ...genericSkills])].filter((s) => s && s.length >= 2).sort((a, b) => b.length - a.length).map(escapeRe).join('|')
const combos = new Map()
const COMBO_RE = new RegExp(`(${allSkillPat})\\s*(?:→|->|接|然后|接着|再|跟|衔接|开|接上|衔接)\\s*(${allSkillPat})(?:\\s*(?:→|->|接|然后|接着|再|跟|紧接)\\s*(${allSkillPat}))?`, 'g')
for (const d of docs) {
  for (const m of d.text.matchAll(COMBO_RE)) {
    const window = d.text.slice(Math.max(0, m.index - 150), m.index + 150)
    let hero = null
    for (const hm of window.matchAll(heroRe)) { hero = heroLex.get(hm[0]) || hm[0]; break }
    const seq = [m[1], m[2], m[3]].filter(Boolean).join('→')
    const key = hero || '_通用'
    if (!combos.has(key)) combos.set(key, new Map())
    const w = (d.auth || 1) * (d.source === 'ocr' ? 2.5 : 1 + Math.log10(1 + (d.like || 0)))
    combos.get(key).set(seq, { w: (combos.get(key).get(seq)?.w || 0) + w, src: d.source, bvid: d.bvid, ctx: window.slice(0, 100) })
  }
}
fs.writeFileSync(path.join(ALGO, 'mined_combos.json'), JSON.stringify(
  [...combos.entries()].map(([hero, m]) => ({
    hero,
    combos: [...m.entries()].map(([seq, x]) => ({ seq, weight: Math.round(x.w * 10) / 10, ctx: x.ctx, source: x.src, bvid: x.bvid })).sort((a, b) => b.weight - a.weight).slice(0, 12),
  })).filter((r) => r.combos.length).sort((a, b) => b.combos.length - a.combos.length), null, 2))

// ── 5. 时机 / 回合 / 节奏锚点 ──────────────────────────────
const PHASE_WORDS = ['抢', '蹲', '草丛', '推', '守', '抱团', '集合', '发育', '刷', '偷', '衔接团', '撤退', '回城', '买', '刷新', '升级', '大招', '神符', '宝箱', '炮车', '资源', '先手', '绕后', '拉扯', '卡', '支援', '游走', '缩圈', '毒圈', '选卡', '回合', '开局', '残血', '满血', '斩杀']
const timeRules = []
for (const d of docs) {
  for (const m of d.text.matchAll(/(?:第\s*(\d{1,2})\s*(?:回合|波|轮)|衔接局|前\s*(\d{1,3})\s*(?:秒|分钟|min|分)|(\d{1,2})\s*(?:分钟|min)\s*(?:左右|时|之内|后))/g)) {
    const window = d.text.slice(Math.max(0, m.index - 60), m.index + 90)
    const kws = PHASE_WORDS.filter((k) => window.includes(k))
    if (kws.length) timeRules.push({ anchor: m[0], kws, source: d.source, bvid: d.bvid, author: d.author, auth: d.auth, ctx: window.replace(/\n/g, ' ').slice(0, 120) })
  }
}
const anchorAgg = new Map()
for (const t of timeRules) {
  const k = t.anchor.replace(/\s+/g, '')
  if (!anchorAgg.has(k)) anchorAgg.set(k, { n: 0, kw: new Map(), examples: [] })
  const a = anchorAgg.get(k)
  a.n += t.auth
  for (const kw of t.kws) a.kw.set(kw, (a.kw.get(kw) || 0) + t.auth)
  if (a.examples.length < 4) a.examples.push({ ctx: t.ctx, source: t.source, author: t.author })
}
fs.writeFileSync(path.join(ALGO, 'mined_timing.json'), JSON.stringify(
  [...anchorAgg.entries()].map(([anchor, a]) => ({ anchor, weight: Math.round(a.n * 10) / 10, keywords: [...a.kw.entries()].sort((x, y) => y[1] - x[1]).map(([k, w]) => ({ kw: k, weight: Math.round(w * 10) / 10 })), examples: a.examples })).sort((a, b) => b.weight - a.weight).slice(0, 150), null, 2))

// ── 6. 高分段/职业习惯信号（BP、强势期、出装共识句式） ────
const HABIT_PATTERNS = [
  { re: /(必[选ban选]|优先[选ban选]|禁用|ban\s*位?|抢[选先]|一选|首[选ban选])/g, kind: 'BP' },
  { re: /(强势期|发力期|疲软期|前中期|后期发力|成型期|滚雪球|前期|大后期)/g, kind: 'PowerCurve' },
  { re: /(一定要|优先|必须先|切忌|不要|千万别|记得|先点|主点|副点)/g, kind: 'Directive' },
  { re: /(90%|大部分|多数|很多人|大家都|基本都|常规|主流|标配)/g, kind: 'Majority' },
  { re: /(国服|省服|巅峰赛|高分段|职业|主播|高手|路人王)/g, kind: 'HighElo' },
]
const habits = []
for (const d of docs) {
  if (!['comment', 'danmaku', 'ocr', 'title'].includes(d.source)) continue
  for (const { re, kind } of HABIT_PATTERNS) {
    re.lastIndex = 0
    for (const m of d.text.matchAll(re)) {
      const window = d.text.slice(Math.max(0, m.index - 70), m.index + 100).replace(/\n/g, ' ')
      const hero = HERO_NAMES.find((h) => window.includes(h))
      if (!hero && !['BP', 'PowerCurve'].includes(kind)) continue
      habits.push({ kind, match: m[0], hero: hero || null, ctx: window.slice(0, 130), source: d.source, bvid: d.bvid, like: d.like || 0, author: d.author, auth: d.auth })
    }
  }
}
fs.writeFileSync(path.join(ALGO, 'mined_habits.json'), JSON.stringify(habits.sort((a, b) => (b.auth * (1 + Math.log10(1 + b.like))) - (a.auth * (1 + Math.log10(1 + a.like)))).slice(0, 1500), null, 2))

console.log(`角色热度 ${heroOut.length} / 卡牌数值 ${cardOut.length} / 角色×卡牌 ${heroCard.size} / 连招组 ${combos.size} / 时机锚点 ${anchorAgg.size} / 习惯句 ${habits.length}`)
console.log('\n角色热度 Top12:')
for (const h of heroOut.slice(0, 12)) console.log(`  ${h.name}: w=${h.weighted} 视频${h.videos} 强${h.senti.强} 削${h.senti.削} Buff${h.senti.Buff}`)
console.log('\n卡牌热度 Top12:')
for (const c of cardOut.slice(0, 12)) console.log(`  ${c.name}: w=${c.weighted} 视频${c.videos}`)
