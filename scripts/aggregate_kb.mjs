#!/usr/bin/env node
// 知识聚合器：把 raw(评论/弹幕/view/peek) + ocr(帧文本) + data(搜索索引)
// 聚合成 kb/*.md（知识库）与 algo/data/*.json（算法可消费的结构化种子）
import fs from 'node:fs'
import path from 'node:path'

const ROOT = '/data/dsh/home/egg-arena'
const DATA = path.join(ROOT, 'data')
const RAW = path.join(ROOT, 'raw')
const OCR = path.join(ROOT, 'ocr')
const KB = path.join(ROOT, 'kb')
const ALGO = path.join(ROOT, 'algo/data')
for (const d of [KB, ALGO]) fs.mkdirSync(d, { recursive: true })

// ── 语料 ─────────────────────────────────────────────────────
const docs = []
const addDoc = (source, bvid, text, meta = {}) => {
  if (text && text.length > 2) docs.push({ source, bvid, text, ...meta })
}

if (fs.existsSync(RAW)) {
  for (const d of fs.readdirSync(RAW)) {
    if (!d.startsWith('BV')) continue
    for (const f of ['comments.json', 'danmaku.json', 'view.txt', 'peek.txt']) {
      const p = path.join(RAW, d, f)
      if (!fs.existsSync(p)) continue
      const raw = fs.readFileSync(p, 'utf8')
      if (f.endsWith('.json')) {
        try {
          const j = JSON.parse(raw)
          for (const it of j.items || []) {
            addDoc(f === 'comments.json' ? 'comment' : 'danmaku', d, it.message || it.text || '', { like: it.like, t: it.time, uname: it.uname || it.member })
            for (const s of (it.replies || it.sub || [])) addDoc('reply', d, s.message || s.text || '', { like: s.like, uname: s.uname || s.member })
          }
        } catch { addDoc(f, d, raw) }
      } else addDoc(f.replace('.txt', ''), d, raw)
    }
  }
}
if (fs.existsSync(OCR)) {
  for (const d of fs.readdirSync(OCR)) {
    if (!d.startsWith('BV')) continue
    const o = path.join(OCR, d, 'ocr.json')
    if (fs.existsSync(o)) {
      try {
        const j = JSON.parse(fs.readFileSync(o, 'utf8'))
        for (const fr of j.frames) if ((fr.score ?? 1) > 0.25 || fr.engine === 'dup') addDoc('ocr', d, fr.lines.join('\n'), { t: fr.t, score: fr.score })
      } catch {}
    }
  }
}
for (const f of ['search_all.json', 'roster_all.json']) {
  const p = path.join(DATA, f)
  if (!fs.existsSync(p)) continue
  const j = JSON.parse(fs.readFileSync(p, 'utf8'))
  for (const v of (Array.isArray(j) ? j : j.items || [])) {
    addDoc('title', v.bvid, v.title, { author: v.author, play: v.play, pubdate: v.pubdate })
    if (v.description) addDoc('desc', v.bvid, v.description, { author: v.author, play: v.play })
  }
}
const totalChars = docs.reduce((a, d) => a + d.text.length, 0)
console.log(`语料 ${docs.length} 段 ${totalChars} 字`)

// ── 词表：游戏对象识别 ──────────────────────────────────────
const HERO_LEX = ['蛋小黑','蛋小蓝','蛋小红','蛋小黄','蛋小绿','蛋小粉','蛋小青','小黑','小蓝','小红','小黄','小绿','小粉','魔鬼蛋','宁红夜','鸡块妹','仔仔熊','饶舌','圆圆子','伯爵','失心熊','小火苗','燃燃','仙人掌','仓鼠','袋鼠嘟宝','嘟宝','劳模蛋','咸鱼蛋','兔仙','僵尸博士','拳王','黑拳','矿工','竹月','葫芦娃','七娃','瑶光星星马','星星马','林野','咚咚羊','哈吉红','画中少女','格蕾','丽芙卡','大运','小天','爆破师苏','苏','极光女神','典伊','大祭司','流浪厨师','剑客','忍者','屠夫','牧师','猎人','法老','木偶','雷神','冰龙','天使','恶魔','幽灵','雪怪','雪人','面包','面包华','三幻神','大嘴猴','弹弹','跳跳','波波','十重波波','红绿灯','红衣','绿灯','灯笼','惊魂','舞姬','琴女','画中女郎','梵蒂娅','礼温','送葬人','柜子','黑白无常','判官','夜巡','梦魇','石头人','树人','蘑菇','章鱼','鲨鱼','鲸鱼','海豚','螃蟹','龙虾','水母','河豚','海星','贝壳','珊瑚','海草','海马','海龟','海豹','海狮','海象','海狗']
const CARD_LEX = ['蓄力重击','生机勃勃','飘忽不定','盛大开场','冰心战甲','碾压者手甲','硬压者手甲','反甲','能量电池','连锁反应者','重型坦克','坚韧起源','后发制人','弱点研究','礼物','平心静气','心平气和','无尽之刃','破甲弓','疾风靴','红莲斗篷','不祥征兆','霸者重装','贤者的庇护','名刀','辉月','宗师之力','暗影战斧','闪电匕首','末世','泣血之刃','噬神之书','痛苦面具','博学者之怒','虚无法杖','回响之杖','梦魇之牙','碎星锤','穿云弓','奔狼纹章','近卫荣耀','纯净苍穹','抵抗之靴','影忍之足','冷静之靴','秘法之靴','攻速鞋','隐身','烟雾弹','侦察镜','超载核心','量子护盾','纳米甲','激光炮','电磁炮','增幅器','抑制器','干扰器','猎手印记','天使披风','血手','蓝盾','绿甲','紫书','金卡','橙卡','相对机甲','大运','百吨王','超能激光','肘击','飞刀','护壳','心衣','措空飞刀','过肩缔','过肩摔','神符','宝箱怪','能量炮车','燃料','无敌路','跳隐','瞬爆','上挑','闪现','治疗','净化','屏障','眩晕','沉默','减速','加速','复活','吸血','护盾','位移','冲锋','突进','击飞','击退','嘲讽','魅惑','变羊','冰冻','灼烧','中毒','流血','破甲','暴击','穿透','攻速','冷却','移速','护甲','魔抗','生命','攻击','法强','物理','法术']
const ROLE_CLASSES = ['战士','法师','刺客','射手','辅助','坦克','肉盾','法坦','打野','中路','上路','下路']

const hit = (text, lex) => lex.filter((w) => text.includes(w))

// ── 1. 角色→职业 映射（从语料共现推断） ──────────────────────
const heroClass = new Map()
for (const d of docs) {
  const hs = hit(d.text, HERO_LEX)
  const cs = hit(d.text, ROLE_CLASSES)
  if (!hs.length || !cs.length) continue
  for (const h of hs) {
    if (!heroClass.has(h)) heroClass.set(h, new Map())
    for (const c of cs) heroClass.get(h).set(c, (heroClass.get(h).get(c) || 0) + 1)
  }
}

// ── 2. 角色强度等级（T0/T1... 从语料正则） ───────────────────
const heroTier = new Map()
const TIER_RE = /([\u4e00-\u9fff]{2,6})(?:是|为|属于)?\s*(T0|T1|T2|T3|t0|t1|t2|t3)\s*(?:级别|档|梯队|强度|英雄|角色)?/g
for (const d of docs) {
  for (const m of d.text.matchAll(TIER_RE)) {
    const name = m[1], tier = m[2].toUpperCase()
    const h = HERO_LEX.find((x) => name.includes(x) || x.includes(name))
    if (!h) continue
    if (!heroTier.has(h)) heroTier.set(h, new Map())
    heroTier.get(h).set(tier, (heroTier.get(h).get(tier) || 0) + 1)
  }
}

// ── 3. 角色→卡牌推荐（语料共现 + 热度加权） ──────────────────
const heroCard = new Map()
for (const d of docs) {
  const hs = hit(d.text, HERO_LEX)
  const cds = hit(d.text, CARD_LEX)
  if (!hs.length || !cds.length) continue
  const w = d.source === 'ocr' ? 3 : d.source === 'title' ? 2 : 1 + Math.log10(1 + (d.like || 0))
  for (const h of hs) {
    if (!heroCard.has(h)) heroCard.set(h, new Map())
    for (const c of cds) heroCard.get(h).set(c, (heroCard.get(h).get(c) || 0) + w)
  }
}

// ── 4. 数值库（从 OCR 与文本） ───────────────────────────────
const NUM_RES = [
  { re: /([\u4e00-\u9fff]{2,10})[^%。\n]{0,20}?物攻\s*\+\s*(\d{1,4})/g, attr: 'physical_atk' },
  { re: /([\u4e00-\u9fff]{2,10})[^%。\n]{0,20}?法强\s*\+\s*(\d{1,4})/g, attr: 'magic_atk' },
  { re: /([\u4e00-\u9fff]{2,10})[^%。\n]{0,20}?生命\s*\+\s*(\d{2,5})/g, attr: 'hp' },
  { re: /([\u4e00-\u9fff]{2,10})[^%。\n]{0,20}?物防\s*\+\s*(\d{1,4})/g, attr: 'physical_def' },
  { re: /([\u4e00-\u9fff]{2,10})[^%。\n]{0,20}?物穿\s*\+\s*(\d{1,3})\s*[%％]?/g, attr: 'physical_pen' },
  { re: /([\u4e00-\u9fff]{2,10})[^%。\n]{0,20}?冷却?[编缩减]?\s*\+\s*(\d{1,3})\s*[%％]/g, attr: 'cdr' },
  { re: /([\u4e00-\u9fff]{2,10})[^%。\n]{0,20}?暴击[^%。\n]{0,6}?(\d{1,3})\s*[%％]/g, attr: 'crit' },
  { re: /([\u4e00-\u9fff]{2,10})[^%。\n]{0,20}?攻速\s*\+\s*(\d{1,3})\s*[%％]/g, attr: 'attack_speed' },
  { re: /([\u4e00-\u9fff]{2,10})[^%。\n]{0,20}?移速\s*\+\s*(\d{1,3})\s*[%％]/g, attr: 'move_speed' },
]
const cardStats = new Map()
for (const d of docs) {
  if (!['ocr', 'comment', 'danmaku', 'reply'].includes(d.source)) continue
  for (const { re, attr } of NUM_RES) {
    re.lastIndex = 0
    for (const m of d.text.matchAll(re)) {
      const name = m[1]
      const card = CARD_LEX.find((x) => name.includes(x))
      if (!card) continue
      if (!cardStats.has(card)) cardStats.set(card, new Map())
      const prev = cardStats.get(card).get(attr) || { value: 0, n: 0 }
      prev.value = (prev.value * prev.n + Number(m[2])) / (prev.n + 1)
      prev.n++
      cardStats.get(card).set(attr, prev)
    }
  }
}

// ── 5. 连招库 ───────────────────────────────────────────────
const comboSeq = new Map()
const SEQ_RE = /(?:先|起手|开局|一套|连招[：:]?)?\s*([\u4e00-\u9fff]{1,8})(?:技能|大招|普攻|平A|二技|一技|绝招)\s*(?:→|->|接|然后|再|跟|紧接)\s*([\u4e00-\u9fff]{1,8})(?:技能|大招|普攻|平A|二技|一技|绝招)(?:\s*(?:→|->|接|然后|再|跟)\s*([\u4e00-\u9fff]{1,8})(?:技能|大招|普攻|平A|二技|一技|绝招))?/g
for (const d of docs) {
  for (const m of d.text.matchAll(SEQ_RE)) {
    const hero = HERO_LEX.find((x) => d.text.includes(x))
    if (!hero) continue
    const seq = [m[1], m[2], m[3]].filter(Boolean).join('→')
    if (!comboSeq.has(hero)) comboSeq.set(hero, new Map())
    comboSeq.get(hero).set(seq, (comboSeq.get(hero).get(seq) || 0) + 1)
  }
}

// ── 6. 克制关系（A 克 B / B 打不过 A） ──────────────────────
const counterPairs = new Map()
const C_RE = /([\u4e00-\u9fff]{2,8})\s*(?:克|克制|counter|打爆|吊打|碾压|克制关系[：:]?)\s*([\u4e00-\u9fff]{2,8})/g
for (const d of docs) {
  for (const m of d.text.matchAll(C_RE)) {
    const a = HERO_LEX.find((x) => m[1].includes(x))
    const b = HERO_LEX.find((x) => m[2].includes(x))
    if (!a || !b || a === b) continue
    const key = `${a}>${b}`
    counterPairs.set(key, (counterPairs.get(key) || 0) + 1)
  }
}

// ── 7. 时机规则（时间锚点） ─────────────────────────────────
const TIMING_RE = /(?:开局|第)?\s*(\d{1,2})\s*(?:分|分钟|min)\s*(?:之?内|后|左右|时)?[^。！？\n]{4,60}/g
const SEC_RE = /(?:开局|前|第)?\s*(\d{1,3})\s*(?:秒|s)\s*(?:之?内|后|左右|时)?[^。！？\n]{4,60}/g
const PHASE_KW = ['抢','蹲','草','推','守','抱团','集合','发育','刷','偷','开团','撤退','回城','买','升级','大招','神符','宝箱','炮车','资源','红','蓝','buff','buff怪','小怪','兵线','塔','基地','复活','游走','支援','反野','入侵']
const timingRules = []
for (const d of docs) {
  for (const re of [TIMING_RE, SEC_RE]) {
    re.lastIndex = 0
    for (const m of d.text.matchAll(re)) {
      const ctx = m[0].replace(/\n/g, ' ')
      const kws = PHASE_KW.filter((k) => ctx.includes(k))
      if (kws.length) timingRules.push({ ctx: ctx.slice(0, 90), kws, source: d.source, bvid: d.bvid })
    }
  }
}

// ── 输出 JSON ───────────────────────────────────────────────
const topN = (m, n = 12) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => ({ name: k, weight: Math.round(v * 10) / 10 }))
const heroSummary = {}
for (const [h, cm] of heroClass) {
  heroSummary[h] = {
    classes: topN(cm, 5),
    tiers: heroTier.has(h) ? topN(heroTier.get(h), 5) : [],
    cards: heroCard.has(h) ? topN(heroCard.get(h), 15) : [],
    combos: comboSeq.has(h) ? topN(comboSeq.get(h), 8) : [],
  }
}
const counters = [...counterPairs.entries()].map(([k, v]) => { const [a, b] = k.split('>'); return { from: a, to: b, weight: v } }).sort((x, y) => y.weight - x.weight)

fs.writeFileSync(path.join(ALGO, 'corpus_heroes.json'), JSON.stringify(heroSummary, null, 2))
fs.writeFileSync(path.join(ALGO, 'corpus_cards.json'), JSON.stringify([...cardStats.entries()].map(([k, v]) => ({ name: k, stats: Object.fromEntries([...v.entries()].map(([a, s]) => [a, { value: Math.round(s.value * 100) / 100, samples: s.n }])) })).sort((x, y) => JSON.stringify(y).length - JSON.stringify(x).length), null, 2))
fs.writeFileSync(path.join(ALGO, 'corpus_counters.json'), JSON.stringify(counters, null, 2))
fs.writeFileSync(path.join(ALGO, 'corpus_timing.json'), JSON.stringify(timingRules.slice(0, 800), null, 2))

// ── 输出 KB Markdown ────────────────────────────────────────
const heroesSorted = Object.entries(heroSummary).sort((a, b) => b[1].cards.length + b[1].classes.length - (a[1].cards.length + a[1].classes.length))
let md = `# 语料挖掘：角色×职业×梯度×卡牌×连招（自动聚合 v1）\n\n> 语料 ${docs.length} 段 / ${totalChars} 字；来源：B站评论/弹幕/OCR帧/标题。权重 = 出现频次 × 来源权重（OCR×3 标题×2 评论×log(赞)）。\n\n`
for (const [h, s] of heroesSorted) {
  if (!s.cards.length && !s.classes.length) continue
  md += `## ${h}\n`
  if (s.classes.length) md += `- 职业推断: ${s.classes.map((c) => `${c.name}(${c.weight})`).join(', ')}\n`
  if (s.tiers.length) md += `- 梯度提及: ${s.tiers.map((c) => `${c.name}(${c.weight})`).join(', ')}\n`
  if (s.cards.length) md += `- 关联卡牌: ${s.cards.map((c) => `${c.name}(${c.weight})`).join(', ')}\n`
  if (s.combos.length) md += `- 连招片段: ${s.combos.map((c) => `${c.name}(${c.weight})`).join(' | ')}\n\n`
}
md += `\n## 克制关系（语料权重 Top 40）\n\n| A | 关系 | B | 权重 |\n|---|---|---|---|\n`
for (const c of counters.slice(0, 40)) md += `| ${c.from} | 克制 | ${c.to} | ${c.weight} |\n`
md += `\n## 时间锚点语句（自动抽取 Top 60）\n\n`
for (const t of timingRules.slice(0, 60)) md += `- [${t.source}] ${t.ctx} _(${t.kws.join('/')})_\n`
fs.writeFileSync(path.join(KB, 'mined_corpus_v1.md'), md)

let cardsMd = `# 语料挖掘：卡牌数值（自动聚合 v1）\n\n从 OCR 帧/评论正则抽取的卡牌属性，value=样本均值，samples=样本数。\n\n| 卡牌 | 属性 | 均值 | 样本 |\n|---|---|---|---|\n`
const cs = JSON.parse(fs.readFileSync(path.join(ALGO, 'corpus_cards.json'), 'utf8'))
for (const c of cs) for (const [a, s] of Object.entries(c.stats)) cardsMd += `| ${c.name} | ${a} | ${s.value} | ${s.samples} |\n`
fs.writeFileSync(path.join(KB, 'mined_cards_v1.md'), cardsMd)

console.log(`角色 ${Object.keys(heroSummary).length} / 卡牌数值条目 ${cs.length} / 克制对 ${counters.length} / 时机语句 ${timingRules.length}`)
console.log('→ algo/data/corpus_*.json, kb/mined_corpus_v1.md, kb/mined_cards_v1.md')
