#!/usr/bin/env node
// 深度采集：对 search_all.json 的视频按维度分层，逐条抓 view/评论/弹幕/官方截帧
// 产物：raw/<bv>/meta.json | comments.json | danmaku.json | frames.json
import fs from 'node:fs'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const exec = promisify(execFile)
const CLI = '/data/dsh/home/dsh-bili-watch/tools/look.mjs'
const FFMPEG = '/data/dsh/home/egg-arena/node_modules/ffmpeg-static/ffmpeg'
const ROOT = '/data/dsh/home/egg-arena'
const RAW = path.join(ROOT, 'raw')
const DATA = path.join(ROOT, 'data')
fs.mkdirSync(RAW, { recursive: true })

const all = JSON.parse(fs.readFileSync(path.join(DATA, 'search_all.json'), 'utf8')).items

// ── 维度分类 ────────────────────────────────────────────────
const DIMS = [
  ['build', /出装|装备|卡牌|卡片|神装|build/i, '出装教学'],
  ['role', /教学|攻略|怎么玩|上手|教你|详解|指南|强度|节奏榜|tier|排行|盘点/i, '角色教学'],
  ['tactic', /思路|意识|打法|技巧|运营|战术|细节|节奏|上分|进阶|理解|决策/i, '思路战术'],
  ['combo', /连招|combo|技能|大招|操作|瞬秒|秒杀|一秒|爆发/i, '连招技能'],
  ['comp', /阵容|配队|组合|队伍|搭档|双排|三排|搭配/i, '配队阵容'],
  ['match', /比赛|解说|赛事|职业|联赛|总决赛|对战|pk|对抗|观赛|复盘|冠军/i, '比赛解说'],
  ['balance', /削弱|加强|平衡|调整|版本|更新|公告|改动| nerf/i, '版本平衡'],
]
function dimsOf(title) {
  const out = DIMS.filter(([_, re]) => re.test(title)).map(([k]) => k)
  return out.length ? out : ['other']
}

// ── 角色 / 装备 词表（从标题命中统计） ──────────────────────
const ROLES = ['魔鬼蛋','宁红夜','鸡块妹','蛋小黑','小蓝','蛋小蓝','小红','仔仔熊','饶舌','圆圆子','伯爵','失心熊','小火苗','仙人掌','仓鼠','袋鼠','嘟宝','劳模蛋','咸鱼蛋','兔仙','仙兔','僵尸博士','拳王','小黄','小绿','蛋仔','精灵','魔女','忍者','剑客','屠夫','牧师','猎人','法师','坦克','刺客','射手','辅助','大嘴猴','菠萝','南瓜','幽灵','雪人','海盗','小丑','医生','铁蛋','冰蛋','火蛋','雷蛋','风蛋','水蛋','光蛋','暗蛋','黑蛋','白蛋','阿波','虎皮','兔妹','鸭鸭','鹅鹅','龟龟','蛇蛇','象象','鹿鹿','马马','牛牛','羊羊','狗狗','猫猫','狐狸','狼狼','熊大','熊二']
const CARDS = ['生机勃勃','蓄力重击','飘忽不定','盛大开场','冰心战甲','碾压者手甲','反甲','无尽之刃','破甲弓','疾风靴','红莲斗篷','不祥征兆','霸者重装','贤者的庇护','名刀','辉月','金身','复活甲','冰脉','冰痕','魔女斗篷','极寒风暴','血魔之怒','制裁宣言','幽梦之灵','暗影战斧','闪电匕首','末世','泣血之刃','噬神之书','痛苦面具','博学者之怒','虚无法杖','回响之杖','梦魇之牙','制裁之泪','宗师之力','碎星锤','穿云弓','奔狼纹章','近卫荣耀','救赎','风之轻语','炽热支配者','纯净苍穹','攻速鞋','抵抗之靴','影忍之足','冷静之靴','秘法之靴','忍者鞋','弹簧鞋','加速鞋','隐身斗篷','烟雾弹','侦察镜','能量电池','超载核心','量子护盾','纳米甲','激光炮','电磁炮','聚能炮','连携模块','增幅器','抑制器','干扰器','干扰立场','猎手印记','王者披风','天使披风','战神','狂徒','血手','蓝盾','绿甲','紫书','橙卡','金卡','传说卡','史诗卡','稀有卡']

function extract(text, lex) {
  const hits = new Set()
  for (const w of lex) if (text.includes(w)) hits.add(w)
  return [...hits]
}

const byDim = {}
for (const v of all) {
  for (const d of dimsOf(v.title)) {
    byDim[d] = byDim[d] || []
    byDim[d].push(v)
  }
}

// 每维度取热度前 N 做深度采集
const DEEP_PER_DIM = Number(process.env.DEEP_PER_DIM || 22)
const deep = new Map()
for (const [d, list] of Object.entries(byDim)) {
  const sorted = [...list].sort((a, b) => b.play - a.play)
  for (const v of sorted.slice(0, DEEP_PER_DIM)) deep.set(v.bvid, v)
}

// UP 主浓度：谁在专做超燃竞技场
const upStat = new Map()
for (const v of all) {
  const k = v.author
  if (!upStat.has(k)) upStat.set(k, { author: k, videos: 0, totalPlay: 0, titles: [] })
  const u = upStat.get(k)
  u.videos++
  u.totalPlay += v.play || 0
  if (u.titles.length < 40) u.titles.push(v.title)
}
const ups = [...upStat.values()].sort((a, b) => b.videos - a.videos || b.totalPlay - a.totalPlay)
fs.writeFileSync(path.join(DATA, 'upmasters.json'), JSON.stringify(ups, null, 2))

// 词表命中统计（标题 + 简介）
const roleCount = new Map(), cardCount = new Map()
for (const v of all) {
  const t = `${v.title} ${v.description || ''}`
  for (const r of extract(t, ROLES)) roleCount.set(r, (roleCount.get(r) || 0) + 1)
  for (const c of extract(t, CARDS)) cardCount.set(c, (cardCount.get(c) || 0) + 1)
}
fs.writeFileSync(path.join(DATA, 'lex_hits.json'), JSON.stringify({
  roles: [...roleCount.entries()].sort((a, b) => b[1] - a[1]),
  cards: [...cardCount.entries()].sort((a, b) => b[1] - a[1]),
}, null, 2))

fs.writeFileSync(path.join(DATA, 'dim_index.json'), JSON.stringify({
  dims: Object.fromEntries(Object.entries(byDim).map(([k, v]) => [k, { name: DIMS.find((d) => d[0] === k)?.[2] || k, count: v.length, top: v.sort((a, b) => b.play - a.play).slice(0, 40) }])),
  deepPlanned: deep.size,
}, null, 2))

console.log(`维度分布: ${Object.entries(byDim).map(([k, v]) => `${k}=${v.length}`).join(' ')}`)
console.log(`深度采集计划: ${deep.size} 条`)

// ── 逐条深采 ────────────────────────────────────────────────
async function run(args, timeout = 200000) {
  for (let i = 1; i <= 3; i++) {
    try {
      const { stdout } = await exec('node', [CLI, ...args], {
        maxBuffer: 60 * 1024 * 1024, env: { ...process.env, BILI_WATCH_FFMPEG: FFMPEG }, timeout,
      })
      return stdout
    } catch (e) {
      process.stderr.write(`  retry(${i}) ${args.join(' ').slice(0, 40)}: ${String(e.message).slice(0, 70)}\n`)
      await new Promise((r) => setTimeout(r, 4000 * i))
    }
  }
  return null
}

let idx = 0
const doneFile = path.join(DATA, 'harvest_progress.json')
const done = fs.existsSync(doneFile) ? new Set(JSON.parse(fs.readFileSync(doneFile, 'utf8'))) : new Set()

for (const [bv, v] of deep) {
  if (done.has(bv)) continue
  idx++
  const dir = path.join(RAW, bv)
  fs.mkdirSync(dir, { recursive: true })
  process.stdout.write(`[${idx}/${deep.size}] ${bv} ${v.title.slice(0, 40)}\n`)

  // 元数据（含 tags / stat）
  const metaRaw = await run(['view', bv])
  if (metaRaw) fs.writeFileSync(path.join(dir, 'view.txt'), metaRaw)

  // 评论（热度排序，取 60 条 + 楼中楼）
  const com = await run(['comments', bv, '60', '--full', '--format', 'json'])
  if (com) { try { fs.writeFileSync(path.join(dir, 'comments.json'), com) } catch {} }

  // 弹幕
  const dm = await run(['danmaku', bv, '--format', 'json'])
  if (dm) { try { fs.writeFileSync(path.join(dir, 'danmaku.json'), dm) } catch {} }

  // 官方截帧（不下载视频；videoshot 接口）
  const fr = await run(['peek', bv])
  if (fr) fs.writeFileSync(path.join(dir, 'peek.txt'), fr)

  done.add(bv)
  fs.writeFileSync(doneFile, JSON.stringify([...done]))
  await new Promise((r) => setTimeout(r, 1500))
}
console.log(`\n深采完成：${done.size} 条`)
