#!/usr/bin/env node
// 文本挖掘：从已采集的评论/弹幕/view/peek + OCR 文本中抽取游戏结构化知识
// 输出 data/mined_*.json
import fs from 'node:fs'
import path from 'node:path'

const ROOT = '/data/dsh/home/egg-arena'
const DATA = path.join(ROOT, 'data')
const RAW = path.join(ROOT, 'raw')
const OCR = path.join(ROOT, 'ocr')

// ── 语料装载（带来源标签） ─────────────────────────────────
const docs = []
function addDoc(source, bvid, text, meta = {}) {
  if (!text || text.length < 3) return
  docs.push({ source, bvid, text, ...meta })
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
          const items = j.items || []
          for (const it of items) {
            addDoc(f === 'comments.json' ? 'comment' : 'danmaku', d, it.message || it.text || '', {
              like: it.like, time: it.time, uname: it.uname || it.member,
            })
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
        for (const fr of j.frames) addDoc('ocr', d, fr.lines.join('\n'), { t: fr.t, conf: fr.conf })
      } catch {}
    }
    const m = path.join(OCR, d, 'meta.json')
    if (fs.existsSync(m)) {
      const mj = JSON.parse(fs.readFileSync(m, 'utf8'))
      addDoc('title', d, mj.title, { author: mj.author, play: mj.stat?.view })
    }
  }
}
// 搜索索引里的标题/简介也是语料
for (const f of ['search_all.json', 'roster_all.json']) {
  const p = path.join(DATA, f)
  if (!fs.existsSync(p)) continue
  const j = JSON.parse(fs.readFileSync(p, 'utf8'))
  for (const v of (Array.isArray(j) ? j : (j.items || []))) {
    addDoc('title', v.bvid, v.title, { author: v.author, play: v.play })
    if (v.description) addDoc('desc', v.bvid, v.description, { author: v.author, play: v.play })
  }
}
console.log(`语料：${docs.length} 段 / 总字数 ${docs.reduce((a, d) => a + d.text.length, 0)}`)

// ── 停用词与噪声 ───────────────────────────────────────────
const STOP = new Set(['哈哈哈','哈哈哈哈','哈哈哈哈哈哈','催更','啊啊啊','啊啊','笑哭','星星眼','脱单','给心心','大哭','喜极而泣','回复','之前','分钟','小时','什么','这个','那个','就是','不是','可以','因为','但是','如果','怎么','为什么','一个','我们','你们','他们','自己','已经','还是','然后','其实','应该','感觉','觉得','知道','看到','时候','的时候','现在','当时','真的','确实','肯定','应该','这么','那么','这么','超级','非常','特别','有点','一些','没有','不要','不能','不会','可以','需要','觉得','希望','喜欢','想要','开始','继续','一起','第一','视频','主播','游戏','玩家','角色','蛋仔','派对','蛋仔派对','超燃','竞技场','超燃竞技场','UP','up'])

const cleanWord = (w) => w.replace(/[《》「」【】()（）？！?!。，,、；;：:"'"'\[\]]/g, '')

// ── 1. 角色词表（从大量已知 + 高频 n-gram 发现） ────────────
const SEED_ROLES = ['蛋小黑','蛋小蓝','蛋小红','蛋小黄','蛋小绿','蛋小粉','魔鬼蛋','宁红夜','鸡块妹','仔仔熊','饶舌','圆圆子','伯爵','失心熊','小火苗','仙人掌','仓鼠','袋鼠嘟宝','劳模蛋','咸鱼蛋','兔仙','僵尸博士','拳王','矿工','竹月','葫芦娃','七娃','瑶光星星马','林野','咚咚羊','哈吉红','仔仔','仔妈','大嘴猴','精灵','魔女','忍者','剑客','屠夫','牧师','猎人','法师','坦克','刺客','射手','辅助','战士','木灵','星宇','无极','青莲','赤焰','紫电','雷蛋','冰蛋','火蛋','风蛋','光蛋','暗蛋']
const SEED_CARDS = ['蓄力重击','生机勃勃','飘忽不定','盛大开场','冰心战甲','碾压者手甲','反甲','能量电池','连锁反应者','重型坦克','无尽之刃','破甲弓','疾风靴','红莲斗篷','不祥征兆','霸者重装','贤者的庇护','名刀','辉月','宗师之力','暗影战斧','闪电匕首','末世','泣血之刃','噬神之书','痛苦面具','博学者之怒','虚无法杖','回响之杖','梦魇之牙','碎星锤','穿云弓','奔狼纹章','近卫荣耀','纯净苍穹','抵抗之靴','影忍之足','冷静之靴','秘法之靴','攻速鞋','隐身','烟雾弹','侦察镜','超载核心','量子护盾','纳米甲','激光炮','电磁炮','增幅器','抑制器','干扰器','猎手印记','天使披风','血手','蓝盾','相对机甲','大运','百吨王','超能激光','肘击','瞬秒','百分百暴击','无限护盾']

function ngrams(text, n) {
  const out = new Map()
  for (let i = 0; i <= text.length - n; i++) {
    const g = cleanWord(text.slice(i, i + n))
    if (!/^[一-龥]{2,}$/.test(g)) continue
    if (STOP.has(g)) continue
    out.set(g, (out.get(g) || 0) + 1)
  }
  return out
}
const merged = new Map()
for (const d of docs) for (const [g, c] of ngrams(d.text, 3)) merged.set(g, (merged.get(g) || 0) + c)
for (const [g, c] of ngrams(docs.map((d) => d.text).join(' '), 4)) merged.set(g, (merged.get(g) || 0) + c)

const ng = [...merged.entries()].sort((a, b) => b[1] - a[1])
fs.writeFileSync(path.join(DATA, 'ngrams.json'), JSON.stringify(ng.slice(0, 1200), null, 2))

// ── 2. 数值抽取（伤害/血量/冷却/百分比/价格） ───────────────
const NUM_PATTERNS = [
  { re: /([一二三四五六七八九十两\d]{1,4})\s*(秒|s|S)\s*(冷却|CD|cd)/g, kind: 'cooldown' },
  { re: /(冷却|CD|cd|冷却时间)\s*(?:为|是|约|大概)?\s*([\d.]+)\s*(秒|s)/g, kind: 'cooldown' },
  { re: /([\d]{2,5})\s*(点|点)?\s*(伤害|攻击力|攻击|法强|法术攻击)/g, kind: 'damage' },
  { re: /(伤害|攻击力|攻击|法强)\s*(?:为|是|约|增加|提高|加成)?\s*([\d.]+)\s*(点|%|百分之)?/g, kind: 'damage' },
  { re: /([\d]{2,5})\s*(点)?\s*(血|血量|生命值|HP|hp)/g, kind: 'hp' },
  { re: /(血量|生命值|血)\s*(?:为|是|约|只有|高达|有)?\s*([\d.]+)\s*(点)?/g, kind: 'hp' },
  { re: /([\d.]{1,4})\s*[%％]\s*(暴击|爆击|增伤|减伤|移速|攻速|冷却缩减|穿透|吸血|护甲|法抗|承伤|回血|回复)/g, kind: 'attr_pct' },
  { re: /(暴击|爆击|增伤|减伤|移速|攻速|冷却缩减|穿透|吸血|护甲|法抗|承伤|回血|回复)\s*(?:提高|增加|提升|加成|减少)?\s*([\d.]+)\s*[%％]/g, kind: 'attr_pct' },
  { re: /([\d]{1,4})\s*(金币|块|元|价格)/g, kind: 'cost' },
  { re: /(价格|售价|售价|多少钱|售价)\s*(?:为|是|约)?\s*([\d.]+)/g, kind: 'cost' },
  { re: /(\d{1,3})\s*倍\s*(伤害|攻击|输出)/g, kind: 'multiplier' },
  { re: /(T0|T1|T2|T3|t0|t1|t2|t3)\s*(?:级别|档|梯队)?/g, kind: 'tier' },
  { re: /胜率\s*(?:为|是|约|高达|只有)?\s*([\d.]+)\s*[%％]?/g, kind: 'winrate' },
]
const nums = []
for (const d of docs) {
  for (const { re, kind } of NUM_PATTERNS) {
    re.lastIndex = 0
    for (const m of d.text.matchAll(re)) {
      nums.push({
        kind, raw: m[0].slice(0, 60), value: m[2] ?? m[1],
        ctx: d.text.slice(Math.max(0, m.index - 40), m.index + 45).replace(/\n/g, ' '),
        source: d.source, bvid: d.bvid, like: d.like ?? null, t: d.t ?? null,
      })
    }
  }
}
fs.writeFileSync(path.join(DATA, 'numbers.json'), JSON.stringify({ count: nums.length, items: nums }, null, 2))

// ── 3. 时机/节奏语句（开局几分钟该干什么） ───────────────────
const PHASE_RE = /(开局|前期|中期|后期|大后期|结束前|倒计时|最后一波|复活|刷新|开局|起手|抢先|先手|蹲|草丛|绕后|切后|拉扯|撤退|抱团|推进|偷|抢|卡点|节点|节奏|空档|冷却好|技能好|残血|满血|半血)/g
const TIME_RE = /(\d{1,2})\s*(秒|分钟|min|分)(?:之?内|后|左右|时)?/g
const timing = []
for (const d of docs) {
  const t = d.text
  for (const m of t.matchAll(TIME_RE)) {
    const window = t.slice(Math.max(0, m.index - 55), m.index + 65).replace(/\n/g, ' ')
    if (!PHASE_RE.test(window)) continue
    PHASE_RE.lastIndex = 0
    const phases = [...window.matchAll(PHASE_RE)].map((x) => x[1])
    timing.push({ unit: m[2], n: Number(m[1]), phases: [...new Set(phases)], ctx: window, source: d.source, bvid: d.bvid, like: d.like ?? null })
  }
}
fs.writeFileSync(path.join(DATA, 'timing.json'), JSON.stringify({ count: timing.length, items: timing }, null, 2))

// ── 4. 连招语句（技能顺序 / 连招关键词） ────────────────────
const COMBO_RE = /(连招|接|→|->|然后|接着|再|先|紧接|combo|打一套|一套|秒|拉|接上|衔接)/g
const combos = []
for (const d of docs) {
  const t = d.text
  for (const m of t.matchAll(/([一-龥]{2,8})(技能|大招|普攻|二技|一技|三技|绝招|平A|A)[^。！？\n]{0,30}(→|->|接|然后|再|跟)([一-龥]{2,10})(技能|大招|普攻|二技|一技|绝招|平A|A)?/g)) {
    combos.push({ raw: m[0].slice(0, 70), a: m[1], aKind: m[2], b: m[3], bKind: m[4], source: d.source, bvid: d.bvid, like: d.like ?? null })
  }
}
fs.writeFileSync(path.join(DATA, 'combos.json'), JSON.stringify({ count: combos.length, items: combos }, null, 2))

// ── 5. 卡牌 × 角色 共现（谁该出什么） ───────────────────────
function hits(text, lex) {
  const s = new Set()
  for (const w of lex) if (text.includes(w)) s.add(w)
  return [...s]
}
const cooccur = new Map()   // role -> Map(card -> count)
const rolePlay = new Map()  // role -> 视频热度加权
const allTextDocs = docs
for (const d of allTextDocs) {
  const rs = hits(d.text, SEED_ROLES)
  const cs = hits(d.text, SEED_CARDS)
  if (!rs.length || !cs.length) continue
  const w = 1 + Math.log10(Math.max(1, d.like || 1))
  for (const r of rs) {
    if (!cooccur.has(r)) cooccur.set(r, new Map())
    for (const c of cs) cooccur.get(r).set(c, (cooccur.get(r).get(c) || 0) + w)
  }
}
// 标题级共现（更强的意图信号）
const titleCooccur = new Map()
const titles = docs.filter((d) => d.source === 'title' || d.source === 'desc')
for (const d of titles) {
  const rs = hits(d.text, SEED_ROLES)
  const cs = hits(d.text, SEED_CARDS)
  const playW = 1 + Math.log10(Math.max(1, d.play || 1))
  for (const r of rs) {
    rolePlay.set(r, (rolePlay.get(r) || 0) + playW)
    if (!titleCooccur.has(r)) titleCooccur.set(r, new Map())
    for (const c of cs) titleCooccur.get(r).set(c, (titleCooccur.get(r).get(c) || 0) + playW)
  }
}
const dump = (m) => [...m.entries()].map(([k, v]) => [k, [...v.entries()].sort((a, b) => b[1] - a[1]).slice(0, 25)]).sort((a, b) => {
  const sa = a[1].reduce((x, [_, c]) => x + c, 0), sb = b[1].reduce((x, [_, c]) => x + c, 0)
  return sb - sa
})
fs.writeFileSync(path.join(DATA, 'cooccur_cards_roles.json'), JSON.stringify({ commentLevel: dump(cooccur), titleLevel: dump(titleCooccur), roleHeat: [...rolePlay.entries()].sort((a, b) => b[1] - a[1]) }, null, 2))

// ── 6. 高频卡名发现（OCR 帧里的卡牌名） ─────────────────────
const ocrDocs = docs.filter((d) => d.source === 'ocr')
const ocrNg = new Map()
for (const d of ocrDocs) for (const [g, c] of ngrams(d.text, 3)) ocrNg.set(g, (ocrNg.get(g) || 0) + c)
for (const d of ocrDocs) for (const [g, c] of ngrams(d.text, 4)) ocrNg.set(g, (ocrNg.get(g) || 0) + c)
fs.writeFileSync(path.join(DATA, 'ocr_ngrams.json'), JSON.stringify([...ocrNg.entries()].sort((a, b) => b[1] - a[1]).slice(0, 800), null, 2))

console.log(`数值条目 ${nums.length} / 时机语句 ${timing.length} / 连招语句 ${combos.length}`)
console.log(`角色-卡牌共现：${cooccur.size} 个角色有关联卡牌`)
for (const [r, m] of [...cooccur.entries()].sort((a, b) => b[1].size - a[1].size).slice(0, 12)) {
  console.log(`  ${r}: ${[...m.entries()].sort((x, y) => y[1] - x[1]).slice(0, 8).map(([c, n]) => `${c}(${n.toFixed(1)})`).join(', ')}`)
}
