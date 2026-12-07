// 技能数据库（官方数值，kb/official_full.md 摘要）
// dmg: {base, coefAd, coefSp, extra} 伤害=base+coefAd×物攻(+coefSp×法攻)+extra(特殊)
// cd: 满级冷却秒；cast: 施法/蓄力秒；cc: 控制秒(0=无)；mob: 位移(m)
export const SKILLS = {
  蛋小红: {
    拔刀斩: { dmg: { base: 10, coefAd: 0.65 }, cd: 8, cast: 0.3, cc: 0, mob: 4, note: '运动值50+30%移速3s' },
    破刀式: { dmg: { base: 25, coefAd: 1.15 }, cd: 9, cast: 0.5, cc: 0.3, note: '三段15+75%/20+80%/25+115%；护盾100%物攻' },
    超燃登场: { dmg: { base: 80, coefAd: 1.4 }, cd: 35, cast: 0.6, cc: 0.5, note: '范围爆发' },
  },
  蛋小黄: {
    旋风斩: { dmg: { base: 30, coefAd: 0.8 }, cd: 4, cast: 0.4, cc: 0, note: '站撸AOE 每级成长10' },
    剑气波: { dmg: { base: 25, coefAd: 0.7 }, cd: 6, cast: 0.35, cc: 0 },
    滚动: { dmg: { base: 20, coefAd: 0.5 }, cd: 18, cast: 0.5, cc: 0.4, mob: 12 },
  },
  魔鬼蛋: {
    冲锋: { dmg: { base: 25, coefAd: 0.6 }, cd: 6, cast: 0.4, cc: 0.3, mob: 10, note: '期间受伤-30%，0.5s后可打断' },
    炮拳: { dmg: { base: 35, coefAd: 0.9 }, cd: 8, cast: 0.35, cc: 0.2 },
    过肩摔: { dmg: { base: 45, coefAd: 1.1 }, cd: 20, cast: 0.4, cc: 1.0, note: '投技+预输入' },
  },
  宁红夜: {
    烛神剑术: { dmg: { base: 30, coefAd: 0.85 }, cd: 7, cast: 0.35, cc: 0 },
    升龙: { dmg: { base: 25, coefAd: 0.6 }, cd: 10, cast: 0.3, cc: 1.0, mob: 6, note: '稳定击飞' },
    剑鸣: { dmg: { base: 20, coefAd: 1.3 }, cd: 4, cast: 0.25, note: '强化普攻' },
  },
  双面教师林野: {
    物理教导: { dmg: { base: 20, coefAd: 0.5 }, cd: 7, cast: 0.3, cc: 0.2 },
    闪亮出击: { dmg: { base: 45, coefAd: 0.9 }, cd: 8, cast: 0.35, cc: 0.3, mob: 8 },
    横扫全场: { dmg: { base: 100, coefAd: 0.9 }, cd: 4.5, cast: 0.5, cc: 0.4, note: '70/85/100/115+90%' },
    放学铃: { dmg: { base: 60, coefAd: 1.0 }, cd: 6, cast: 0.4, note: '绝招CD8/7/6；切形态20%移速2s' },
  },
  小火苗燃燃: {
    爆燃: { dmg: { base: 40, coefSp: 0.3, extra: '5%目标最大生命' }, cd: 7, cast: 0.3, cc: 0 },
    爆裂猛击: { dmg: { base: 45, coefSp: 0.5 }, cd: 9, cast: 0.4, cc: 0.3 },
    飞火流星: { dmg: { base: 88, coefSp: 0.4 }, cd: 30, cast: 0.6, cc: 0.5, mob: 10 },
  },
  刀盾狗: {
    盾击: { dmg: { base: 25, coefAd: 0.5 }, cd: 6, cast: 0.3, cc: 0.5, note: '伤害+减速' },
    闪避: { dmg: { base: 0 }, cd: 10, cast: 0.2, mob: 5, note: '翻滚+护盾+免伤' },
    华丽谢幕: { dmg: { base: 60, coefAd: 0.9 }, cd: 28, cast: 0.5, cc: 0.8, note: '终结失衡+回血' },
  },
  蛋小蓝: {
    高能激光: { dmg: { base: 20, coefSp: 1.5 }, cd: 7, cast: 0.4, cc: 0, note: '系数1.6(2025-04)' },
    超能激光: { dmg: { base: 90, coefSp: 1.2 }, cd: 32, cast: 0.8, cc: 0.3, note: '社区"一发秒宁红夜"' },
  },
  画中少女格蕾: {
    珍珠戏法: { dmg: { base: 45 }, cd: 8, cast: 0.35, cc: 0.2 },
    珍珠震荡: { dmg: { base: 25, coefSp: 1.3 }, cd: 22, cast: 0.5, cc: 0.4 },
    珍珠印记引爆: { dmg: { base: 0, coefSp: 1.4 }, cd: 9, cast: 0.2, note: '满层爆发140%法攻' },
  },
  丽芙卡: {
    奥能法球: { dmg: { base: 20, coefSp: 0.8 }, cd: 4.5, cast: 0.3, cc: 0 },
    奥能喵掌: { dmg: { base: 30, coefSp: 0.7 }, cd: 8.5, cast: 0.35, cc: 0.75 },
  },
  极光女神典伊: {
    极地风雪: { dmg: { base: 30, coefSp: 0.35 }, cd: 10, cast: 0.4, cc: 0.6, note: '减速；爆炸次数+50%' },
    极光爆发: { dmg: { base: 70, coefSp: 1.5 }, cd: 30, cast: 0.7, cc: 0.4 },
  },
  饶舌诗人: {
    律动节拍: { dmg: { base: 15, coefSp: 0.35 }, cd: 3, cast: 0.25, cc: 0 },
    说唱领域: { dmg: { base: 35, coefSp: 0.6 }, cd: 11, cast: 0.5, cc: 0.3 },
    跟上我的节奏: { dmg: { base: 50, coefSp: 0.8 }, cd: 18, cast: 0.4, cc: 0.5 },
  },
  劝学小子: {
    能量光波: { dmg: { base: 30, coefAd: 0.8 }, cd: 3.5, cast: 0.3, cc: 0 },
    闪耀冲刺: { dmg: { base: 20, coefAd: 0.5 }, cd: 8, cast: 0.25, mob: 7 },
  },
  DongDong羊: {
    毛线球: { dmg: { base: 25, coefAd: 0.7 }, cd: 8, cast: 0.3, cc: 0.3, note: '破甲4s' },
    DongDong弹幕: { dmg: { base: 70, coefAd: 1.1 }, cd: 24, cast: 0.6, cc: 0.5 },
  },
  仙人掌丘丘: {
    投掷飞镖: { dmg: { base: 20, coefAd: 0.75 }, cd: 4, cast: 0.25, cc: 0 },
    分散镖: { dmg: { base: 30, coefAd: 0.8 }, cd: 9, cast: 0.35, cc: 0.2 },
    快速投掷: { dmg: { base: 8, coefAd: 0.4 }, cd: 18, cast: 0.4, note: '持续1.5-2.5s' },
  },
  冷面千金竹月: {
    吴钩雪明: { dmg: { base: 25, coefAd: 1.15 }, cd: 6, cast: 0.3, cc: 0.2, note: '二段25+115%' },
    事了拂衣: { dmg: { base: 20, coefAd: 0.6 }, cd: 5, cast: 0.25, mob: 8, note: '强化普攻4s' },
    飒沓流星: { dmg: { base: 60, coefAd: 1.2 }, cd: 24, cast: 0.5, cc: 0.6, mob: 14, note: '蓄力0.5s；护盾50+20/级' },
  },
  丧心护士海瑟: {
    痛楚射线: { dmg: { base: 28, coefAd: 0.8 }, cd: 6.5, cast: 0.3, cc: 0 },
    痛楚注射: { dmg: { base: 35, coefAd: 0.9 }, cd: 4.5, cast: 0.25, cc: 0, note: '3层引爆' },
    痛楚领域: { dmg: { base: 65, coefAd: 1.1 }, cd: 26, cast: 0.5, cc: 0.5 },
  },
  蛋小黑: {
    隐身: { dmg: { base: 0 }, cd: 16, cast: 0.3, note: '切入' },
    投掷咸鱼: { dmg: { base: 25, coefAd: 0.7 }, cd: 6, cast: 0.25, cc: 0.2, note: '射程20m' },
    大咸鱼拍击: { dmg: { base: 40, coefAd: 1.55 }, cd: 9, cast: 0.35, cc: 0.4, note: '每级隐身+10基础伤害' },
    惊吓箱: { dmg: { base: 55, coefAd: 1.0 }, cd: 25, cast: 0.4, cc: 0.8 },
  },
  大祭司木西恩: {
    冥沙风暴: { dmg: { base: 32, coefSp: 0.2 }, cd: 8, cast: 0.4, cc: 0.3 },
    绷带发射: { dmg: { base: 0 }, cd: 12, cast: 0.3, note: '拉人/位移' },
    死者新生: { dmg: { base: 15, coefSp: 0.15 }, cd: 22, cast: 0.8, cc: 0, note: '复活CD9/12/15' },
  },
  圆圆子: {
    糯糯敲击: { dmg: { base: 35, coefSp: 0.4, extra: '3%目标最大生命' }, cd: 5, cast: 0.3, cc: 0 },
    圆圆突进: { dmg: { base: 20, coefSp: 0.3 }, cd: 7, cast: 0.25, cc: 0.4, mob: 8 },
    弹弹汤圆: { dmg: { base: 30, coefSp: 0.5 }, cd: 12, cast: 0.4, cc: 0.5 },
  },
  失心熊: {
    失心钩索: { dmg: { base: 20, coefSp: 0.3 }, cd: 12, cast: 0.3, cc: 1.0, mob: 10 },
    失心哭泣: { dmg: { base: 25, coefSp: 0.2, extra: '0.2%自身最大生命' }, cd: 7, cast: 0.3, cc: 0 },
    索要拥抱: { dmg: { base: 50, coefSp: 0.5, extra: '1.25%自身最大生命' }, cd: 24, cast: 0.5, cc: 0.8 },
  },
  僵尸博士: {
    药剂投掷: { dmg: { base: 30, coefSp: 0.4 }, cd: 6, cast: 0.3, cc: 0.3 },
    潜能爆发: { dmg: { base: 0 }, cd: 30, cast: 0.4, note: '已损5/9/13%+先+30%最大生命' },
  },
  仔仔熊: {
    惊喜礼物: { dmg: { base: 22, coefSp: 0.25 }, cd: 8, cast: 0.3, note: '红双攻/绿法攻/蓝移速' },
    欢乐派对: { dmg: { base: 20, coefSp: 0.3 }, cd: 4.5, cast: 0.3, cc: 0.5, note: '减速30%' },
    爱的抱抱: { dmg: { base: 30, coefSp: 0.4 }, cd: 24, cast: 0.4, cc: 0.6, note: '防御20/35/50' },
  },
  蛋小绿: {
    休息一下: { dmg: { base: 25, coefSp: 0.7 }, cd: 12, cast: 0.3, note: '附身回血+双攻10/15/20/25' },
    变形术: { dmg: { base: 90, coefSp: 0.8 }, cd: 14, cast: 0.4, cc: 1.0 },
    爱心发射: { dmg: { base: 30, coefSp: 0.5 }, cd: 4, cast: 0.25, cc: 0.2 },
  },
  小象哆哆: {
    浮空泡泡: { dmg: { base: 20, coefSp: 0.3 }, cd: 6, cast: 0.3, cc: 0.8 },
    暴风吸入: { dmg: { base: 35, coefSp: 0.5 }, cd: 16, cast: 0.5, cc: 0.6 },
  },
  黑拳瓦格纳: {
    铁拳: { dmg: { base: 30, coefAd: 0.8 }, cd: 5, cast: 0.25, cc: 0 },
    重拳: { dmg: { base: 45, coefAd: 1.0 }, cd: 9, cast: 0.35, cc: 0.4 },
    拳王降临: { dmg: { base: 70, coefAd: 1.2 }, cd: 28, cast: 0.5, cc: 0.7 },
  },
  咸鱼蛋: {
    单刀: { dmg: { base: 16, coefAd: 0.4 }, cd: 5, cast: 0.25, cc: 0 },
    咸鱼双刀: { dmg: { base: 20, coefAd: 0.5 }, cd: 8, cast: 0.3, cc: 0.2 },
    咸鱼三刀: { dmg: { base: 45, coefAd: 1.0 }, cd: 20, cast: 0.4, cc: 0.4, note: '最多三刀，衰减50%/25%' },
  },
  瑶光星星马: {
    圣光: { dmg: { base: 20, coefAd: 0.25, coefSp: 0.4 }, cd: 6, cast: 0.25, cc: 0 },
    破空星羽: { dmg: { base: 35, coefSp: 0.6 }, cd: 7, cast: 0.35, cc: 0.2 },
    天马降临: { dmg: { base: 20, coefSp: 1.2 }, cd: 30, cast: 0.6, cc: 0.5, mob: 10 },
  },
  爆破师苏: {
    点射: { dmg: { base: 25, coefAd: 0.7 }, cd: 5, cast: 0.25, cc: 0 },
    终极爆破: { dmg: { base: 70, coefAd: 1.1 }, cd: 28, cast: 0.6, cc: 0.5 },
  },
  玫瑰骑士: {
    花剑突刺: { dmg: { base: 20, coefAd: 0.6 }, cd: 7, cast: 0.3, cc: 0, mob: 3, note: '8.5/8/7.5/7s；普攻返还CD1s' },
    玫瑰连刺: { dmg: { base: 10, coefAd: 0.75 }, cd: 9, cast: 0.35, cc: 0.2, note: '回血50%(2026-04)' },
    凋零剑法: { dmg: { base: 60, coefAd: 1.0 }, cd: 26, cast: 0.5, cc: 0.5, note: '减疗' },
  },
  晨曦骑士蕾娜: {
    圣光庇佑: { dmg: { base: 50, coefAd: 0.6 }, cd: 9, cast: 0.35, cc: 0, note: '+4×等级治疗' },
    圣枪三诫: { dmg: { base: 20, coefAd: 0.4 }, cd: 8, cast: 0.3, cc: 0.3, note: '二击20/28/36/44+40%' },
    苍穹审判: { dmg: { base: 55, coefSp: 0.5 }, cd: 28, cast: 0.5, cc: 1.0 },
  },
  淘气丸子: {
    快迟到了: { dmg: { base: 25, coefAd: 0.5 }, cd: 8, cast: 0.25, cc: 0.2, mob: 8 },
    拍拍拍: { dmg: { base: 18, coefAd: 0.55 }, cd: 8.5, cast: 0.3, cc: 0 },
    鸡腿全垒打: { dmg: { base: 45, coefAd: 0.9 }, cd: 18, cast: 0.5, cc: 0.5 },
  },
  元气丸子: {
    鸡腿挥击: { dmg: { base: 18, coefAd: 0.5 }, cd: 8, cast: 0.3, cc: 0 },
    鸡腿大降价: { dmg: { base: 25, coefAd: 0.6 }, cd: 10, cast: 0.35, cc: 0.3 },
    鸡腿全垒打: { dmg: { base: 50, coefAd: 1.0 }, cd: 18, cast: 0.5, cc: 0.5, note: '官方：全游戏倍率最高绝招' },
  },
  游游白柳仙: {
    缚灵: { dmg: { base: 25, coefSp: 0.3 }, cd: 25, cast: 0.4, cc: 1.2 },
    吐玉: { dmg: { base: 20, coefSp: 0.55 }, cd: 13, cast: 0.3, cc: 0 },
    万柳归宗: { dmg: { base: 55, coefSp: 0.9 }, cd: 26, cast: 0.5, cc: 0.6 },
  },
  雷霆太奶: {
    掌心手雷: { dmg: { base: 25, coefSp: 0.75 }, cd: 7, cast: 0.35, cc: 0.3, note: '爆炸半径5m' },
    魅力雷云: { dmg: { base: 15, coefSp: 0.4 }, cd: 10.5, cast: 0.4, cc: 0 },
    天雷滚滚: { dmg: { base: 70, coefSp: 1.0 }, cd: 22, cast: 0.6, cc: 0.6, note: '羁绊CD22/20/18' },
  },
  仓鼠米仔: {
    落笔生花: { dmg: { base: 20, coefSp: 0.75 }, cd: 8, cast: 0.35, cc: 0, note: '射程20m' },
    春光绘卷: { dmg: { base: 30, coefSp: 0.5 }, cd: 12, cast: 0.4, cc: 0.4 },
    画卷展开: { dmg: { base: 55, coefSp: 0.9 }, cd: 28, cast: 0.5, cc: 0.5 },
  },
  刺猬绷绷: {
    鬼怪伙伴: { dmg: { base: 30, coefSp: 0.12 }, cd: 28, cast: 0.4, cc: 0.2 },
    化身幽灵: { dmg: { base: 20, coefSp: 0.4 }, cd: 14, cast: 0.3, cc: 0, note: '+7/14/21/28%法吸' },
    幽游伙伴: { dmg: { base: 45, coefSp: 0.6 }, cd: 30, cast: 0.5, cc: 0.4 },
  },
  小太阳葵葵: {
    暖阳光炮: { dmg: { base: 20, coefSp: 0.5 }, cd: 6, cast: 0.3, cc: 0, note: '射程1.5/3/4.5/6' },
    跃升云端: { dmg: { base: 15, coefSp: 0.3 }, cd: 16, cast: 0.3, cc: 0, mob: 8 },
    炽焰光束: { dmg: { base: 15, coefAd: 0.4, coefSp: 0.75 }, cd: 26, cast: 0.6, cc: 0.3 },
  },
  蛋小粉: {
    爆炸箭: { dmg: { base: 22, coefAd: 0.6 }, cd: 6, cast: 0.3, cc: 0.2 },
    飓风之力: { dmg: { base: 8, coefAd: 0.65 }, cd: 24, cast: 0.4, cc: 0, note: '持续普攻强化' },
    流星雨: { dmg: { base: 60, coefAd: 1.0 }, cd: 28, cast: 0.6, cc: 0.4 },
  },
  狸猫大力: {
    紧急出击: { dmg: { base: 25, coefAd: 0.4 }, cd: 10, cast: 0.3, cc: 0.8, mob: 13, note: '击飞视作眩晕' },
    此路不通: { dmg: { base: 20, coefSp: 0.3 }, cd: 6.5, cast: 0.3, cc: 0.4 },
    路障: { dmg: { base: 40, coefSp: 0.4 }, cd: 26, cast: 0.5, cc: 0.7, note: '分割战场' },
  },
  古风小生汪伦: {
    一掷千金: { dmg: { base: 6, coefSp: 0.1 }, cd: 8, cast: 0.3, cc: 0.3, note: '金币增益' },
    金猪赐福: { dmg: { base: 45, coefSp: 0.5 }, cd: 12, cast: 0.35, cc: 0, note: '护盾45+0.5法攻' },
    桃花潭水: { dmg: { base: 50, coefSp: 0.7 }, cd: 38, cast: 0.5, cc: 0.8 },
  },
  吞星者: {
    吞星: { dmg: { base: 40, coefSp: 0.6 }, cd: 10, cast: 0.4, cc: 0.3 },
    星辰陨落: { dmg: { base: 80, coefSp: 1.0 }, cd: 30, cast: 0.7, cc: 0.6 },
  },
  袋鼠嘟宝: {
    上勾拳: { dmg: { base: 25, coefAd: 0.6 }, cd: 12, cast: 0.3, cc: 0.7 },
    拳拳到肉: { dmg: { base: 15, coefAd: 0.15 }, cd: 5, cast: 0.25, cc: 0 },
    拳胜时刻: { dmg: { base: 70 }, cd: 18, cast: 0.4, note: '持续12s增益' },
  },
}

/** 按技能定义对象计算伤害 */
export function dmgOf(d = {}, atk = 100, ap = 100, targetMaxHp = 500) {
  let dmg = (d.base || 0) + (d.coefAd || 0) * atk + (d.coefSp || 0) * ap
  const ex = String(d.extra || '')
  const mHp = ex.match(/(\d+(?:\.\d+)?)\s*%\s*(目标|自身)?最大生命/)
  if (mHp) dmg += Number(mHp[1]) / 100 * targetMaxHp
  return Math.round(dmg * 10) / 10
}

/** 兼容旧调用：SKILLS[heroName][skillName] */
export function skillDamage(heroName, skillName, atk = 100, ap = 100, targetMaxHp = 500) {
  const tree = SKILLS[heroName]
  const s = tree && tree[skillName]
  if (!s) return 0
  return dmgOf(s.dmg, atk, ap, targetMaxHp)
}
