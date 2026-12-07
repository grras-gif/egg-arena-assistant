// 游戏状态模型：把任意来源（手动输入/OCR 截帧/对局日志）归一化为引擎可消费的 State
// 两种模式：arena（超燃竞技场，回合制选卡）/ brawl（超燃大乱斗，MOBA 金币制）

export const DEFAULT_STATE = {
  mode: 'arena',            // arena | brawl | mad（疯狂超燃）
  round: 1,                 // 竞技场选卡回合 1..10+
  timeSec: 0,               // 对局已进行秒数
  level: 1,                 // 疯狂超燃等级
  gold: 0,                  // 大乱斗金币 / 竞技场金币
  hpPct: 100,               // 自身生命百分比
  alliesHpPct: [100],       // 队友生命百分比
  hero: null,               // 我方英雄名
  allies: [],               // 队友英雄名
  enemies: [],              // 敌方英雄名
  owned: [],                // 已持有卡牌名
  offers: [],               // 当前可选卡牌名
  kills: 0, deaths: 0, assists: 0,
  myUltReady: true, mySkills: {},      // 技能冷却（秒），{} = 未知
  enemyUltReady: {},                   // 敌方绝招是否可用
  zonePhase: 0,             // 竞技场缩圈阶段 0=外圈 1=中圈 2=最后安全区
  objectives: { talismanSpawnSec: null, barrelCharged: false, boxMonsterUp: false }, // 神符/炮车/宝箱怪
  towers: { myT1: true, myT2: true, enemyT1: true, enemyT2: true, enemyBaseHP: 100 }, // brawl
  minionWaveSec: 0,
  buffActive: { damage: 0, def: 0, speed: 0 },   // 神符增益剩余秒
  economyPressure: 0,       // 0-1，落后经济程度
  EloBand: 'peak',          // low | mid | high | peak（用于职业习惯权重）
}

export function makeState(patch = {}) {
  const s = { ...DEFAULT_STATE, ...patch }
  s.alliesHpPct = [...(patch.alliesHpPct || DEFAULT_STATE.alliesHpPct)]
  s.owned = [...(patch.owned || [])]
  s.offers = [...(patch.offers || [])]
  s.enemies = [...(patch.enemies || [])]
  s.allies = [...(patch.allies || [])]
  return s
}

/** 文本状态解析：支持中文自然语言输入（CLI 友好） */
export function parseStateText(text) {
  const s = makeState()
  const grab = (re) => (text.match(re) || [])[1]
  if (/大乱斗/.test(text)) s.mode = 'brawl'
  if (/疯狂超燃/.test(text)) s.mode = 'mad'
  const r = grab(/第\s*(\d{1,2})\s*(?:回合|波)/)
  if (r) s.round = Number(r)
  const t = grab(/(\d{1,3})\s*(?:分|分钟)/) || grab(/(\d{1,3})\s*(?:秒|s)\b/i)
  if (t) s.timeSec = Number(t) * (grab(/(\d{1,3})\s*(?:分|分钟)/) ? 60 : 1)
  const hp = grab(/血量\s*(?:为|是|约)?\s*(\d{1,3})\s*%/) || grab(/(\d{1,3})\s*%\s*(?:生命|血量|血)/)
  if (hp) s.hpPct = Number(hp)
  const gold = grab(/金币\s*(?:为|是|约)?\s*(\d{2,5})/) || grab(/(\d{2,5})\s*金/)
  if (gold) s.gold = Number(gold)
  const lvl = grab(/(\d{1,2})\s*级/)
  if (lvl) s.level = Number(lvl)
  const zone = grab(/缩?圈\s*(?:阶段|到)?\s*(\d)/)
  if (zone) s.zonePhase = Number(zone)
  if (/神符.*(刷新|出现|亮起)/.test(text)) s.objectives.talismanSpawnSec = s.objectives.talismanSpawnSec ?? 0
  if (/炮车.*(充能|就绪|可用)/.test(text)) s.objectives.barrelCharged = true
  if (/宝箱怪/.test(text)) s.objectives.boxMonsterUp = true
  if (/绝招.*(?:好|就绪|可用)/.test(text)) s.myUltReady = true
  if (/绝招.*(?:冷却|cd)/i.test(text)) s.myUltReady = false
  return s
}

/** 派生状态特征（引擎公用） */
export function derive(state) {
  const d = {}
  d.round = state.round
  d.phase = state.mode === 'arena'
    ? (state.round <= 2 ? 'prep' : state.round <= 5 ? 'early' : state.round <= 8 ? 'mid' : 'late')
    : (state.timeSec < 120 ? 'laning' : state.timeSec < 360 ? 'mid' : 'late')
  d.levelFactor = 1 + (state.level - 1) * 0.12
  d.hpRatio = state.hpPct / 100
  d.minAllyHp = Math.min(...state.alliesHpPct)
  d.behindHp = state.alliesHpPct.filter((x) => x < 50).length
  d.kdDiff = state.kills - state.deaths
  d.snowball = d.kdDiff >= 3 ? 1 : d.kdDiff <= -3 ? -1 : 0
  d.zoneUrgency = state.mode === 'arena' ? state.zonePhase / 2 : 0
  return d
}
