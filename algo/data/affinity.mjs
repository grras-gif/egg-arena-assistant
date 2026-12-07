// 英雄×卡牌 成长亲和度（官方数值推导）
// scales: 该英雄伤害/生存主要吃哪些属性；special: 特殊联动（官方机制）
// 依据 kb/official_full.md 的官方技能系数：
//   物攻系数高的战士/刺客 → ap,pen,crit；法攻系数法师 → sp,mpen,mcrit,cdr
//   最大生命 scaling 英雄（圆圆子/失心熊/僵尸博士/狸猫/咪的大巴掌/隆重谢幕）→ hp 反哺输出
//   攻速依赖（共振切割器/超频过载/折射棱镜/小黑强化普攻）→ as
export const AFFINITY = {
  蛋小红: { scales: { ap: 1.3, hp: 0.6, as: 0.5 }, special: { 破刀式: '强化普攻流', need: ['pen', 'crit'] }, prefer: ['夺魂之镰', '热熔钻头', '动能铁臂', '肾上腺素假牙', '武术专精'] },
  蛋小黄: { scales: { ap: 1.1, hp: 0.7, cdr: 0.6 }, special: { 旋风斩: '站撸AOE', need: ['cdr', 'hp'] }, prefer: ['共鸣战甲', '冰心战甲', '重启回响', '钛合夹克'] },
  淘气丸子: { scales: { ap: 1.0, hp: 0.8 }, prefer: ['共鸣战甲', '安全气囊', '坚韧起源'] },
  元气丸子: { scales: { ap: 1.4, crit: 0.8 }, special: { 鸡腿全垒打: '全游戏最高倍率绝招', need: ['ap', 'cdr'] }, prefer: ['夺魂之镰', '武术专精', '热熔钻头', '智械涡轮'] },
  玫瑰骑士: { scales: { ap: 1.2, as: 0.9, hp: 0.5 }, special: { 玫瑰连刺: '回血50%', need: ['as', 'ls'] }, prefer: ['折射棱镜', '共振切割器', '肾上腺素假牙', '汲取之刃'] },
  宁红夜: { scales: { ap: 1.2, hp: 0.7 }, special: { 剑鸣: '强化普攻系数1.3', 升龙: '稳定击飞', need: ['pen', 'cdr'] }, prefer: ['动能铁臂', '夺魂之镰', '热熔钻头', '双重追击'] },
  魔鬼蛋: { scales: { ap: 1.3, hp: 0.7, cdr: 0.5 }, special: { 冲锋: '受伤-30%', 过肩摔: '投技', need: ['pen', 'ap'] }, prefer: ['热熔钻头', '夺魂之镰', '肾上腺素假牙', '武术专精', '双重追击'] },
  咸鱼蛋: { scales: { ap: 1.2, as: 0.8 }, special: { 咸鱼三刀: '最多三刀', need: ['as', 'crit'] }, prefer: ['折射棱镜', '共振切割器', '超频过载', '智械涡轮'] },
  双面教师林野: { scales: { ap: 1.25, sp: 0.6, as: 0.7, cdr: 0.5 }, special: { 横扫全场: '高倍率AOE', need: ['pen', 'cdr'] }, prefer: ['热熔钻头', '时间压缩器', '双重追击', '动能铁臂'] },
  晨曦骑士蕾娜: { scales: { ap: 1.1, hp: 0.8, heal: 0.6 }, special: { 圣光庇佑: '治疗+物攻双修', need: ['cdr', 'hp'] }, prefer: ['急救箱', '共鸣战甲', '装甲共振', '钛合夹克'] },
  小火苗燃燃: { scales: { sp: 1.3, hp: 0.4 }, special: { 爆燃: '+5%目标最大生命', need: ['cdr', 'mpen'] }, prefer: ['超载熔炉', '脉冲光球', '电磁炮', '返璞归真', '折跃力场'] },
  刀盾狗: { scales: { ap: 1.0, hp: 1.0, def: 0.8 }, special: { 看破: '格挡反击链', need: ['hp', 'def'] }, prefer: ['钛合夹克', '共鸣战甲', '冰心战甲', '反弹马甲', '抗震外骨骼'] },

  蛋小蓝: { scales: { sp: 1.35 }, special: { 洞察: '被动法穿10%+1.5%/级', need: ['mpen', 'mcrit'] }, prefer: ['脉冲发射器', '电磁炮', '超载熔炉', '脉冲光球', '魔法专精'] },
  游游白柳仙: { scales: { sp: 1.2 }, special: { 缚灵: '控制', need: ['cdr'] }, prefer: ['超载熔炉', '降温斗篷', '增幅力场披风'] },
  雷霆太奶: { scales: { sp: 1.2, cdr: 0.7 }, special: { 魅力雷云: '持续炮台', need: ['cdr', 'mpen'] }, prefer: ['超载熔炉', '脉冲发射器', '时间压缩器', '增幅力场披风'] },
  画中少女格蕾: { scales: { sp: 1.3 }, special: { 珍珠印记: '满层爆发140%', need: ['cdr', 'mpen'] }, prefer: ['超载熔炉', '脉冲光球', '离子光刃', '魔法专精'] },
  丽芙卡: { scales: { sp: 1.3, as: 0.4 }, special: { 奥能印记: '+35%移速', need: ['mpen', 'cdr'] }, prefer: ['超载熔炉', '离子光刃', '电磁炮', '脉冲光球'] },
  极光女神典伊: { scales: { sp: 1.25 }, special: { 极地风雪: '范围减速', 极光爆发: '1.5系数', need: ['mpen', 'cdr'] }, prefer: ['超载熔炉', '脉冲发射器', '增幅力场披风', '时间压缩器'] },
  仓鼠米仔: { scales: { sp: 1.15, ms: 0.7 }, special: { 落笔生花: '20m消耗', need: ['mpen'] }, prefer: ['超载熔炉', '降温斗篷', '动能防护', '折跃力场'] },
  刺猬绷绷: { scales: { sp: 1.1, mls: 0.8 }, special: { 化身幽灵: '法吸', need: ['mpen', 'cdr'] }, prefer: ['传感接收器', '超载熔炉', '增幅力场披风'] },
  饶舌诗人: { scales: { sp: 1.1, hp: 0.9 }, special: { 说唱领域: '半肉法核', need: ['cdr', 'hp'] }, prefer: ['共鸣战甲', '超载熔炉', '钛合夹克', '饶舌时刻', '装甲共振'] },

  小太阳葵葵: { scales: { ap: 0.6, sp: 1.1 }, special: { 炽焰光束: '双修', need: ['mpen', 'range'] }, prefer: ['超载熔炉', '脉冲发射器', '双发齐射', '降温斗篷'] },
  劝学小子: { scales: { ap: 1.25, pen: 0.8 }, special: { 循序渐进: '被动物穿成长', need: ['pen', 'crit'] }, prefer: ['碎星十字弓', '超能弹弓', '猎空飞刀', '猎影强弩', '双发齐射'] },
  DongDong羊: { scales: { ap: 1.2, as: 0.7 }, special: { DongDong弹幕: '压制', need: ['as', 'crit'] }, prefer: ['折射棱镜', '超能弹弓', '共振切割器', '双发齐射'] },
  瑶光星星马: { scales: { ap: 0.8, sp: 1.1, as: 0.7 }, special: { 天马降临: '成长型', need: ['mpen', 'as'] }, prefer: ['超载熔炉', '离子光刃', '双发齐射', '脉冲发射器'] },
  仙人掌丘丘: { scales: { ap: 1.2, as: 0.8 }, special: { 分散镖: '20m AOE', 快速投掷: '25m', need: ['pen', 'as'] }, prefer: ['碎星十字弓', '超能弹弓', '折射棱镜', '猎空飞刀'] },
  蛋小粉: { scales: { ap: 1.25, as: 0.7 }, special: { 飓风之力: '普攻强化', need: ['as', 'crit'] }, prefer: ['超能弹弓', '折射棱镜', '共振切割器', '双发齐射'] },
  爆破师苏: { scales: { ap: 1.15, sp: 0.9 }, special: { 终极爆破: '爆发', need: ['pen', 'cdr'] }, prefer: ['碎星十字弓', '热熔钻头', '超载熔炉'] },

  大祭司木西恩: { scales: { sp: 0.9, hp: 1.3, def: 0.9 }, special: { 死者新生: '复活', 绷带发射: '拉人', need: ['hp', 'cdr'] }, prefer: ['共鸣战甲', '钛合夹克', '极巨化', '装甲共振', '魔能护盾', '防护面纱'] },
  圆圆子: { scales: { sp: 1.0, hp: 1.3 }, special: { 糯糯敲击: '+3%最大生命伤害', need: ['hp', 'cdr'] }, prefer: ['能量转化仪', '共鸣战甲', '安全气囊', '极巨化', '装甲共振'] },
  僵尸博士: { scales: { hp: 1.35, sp: 0.7 }, special: { 潜能爆发: '已损生命回血', 僵尸因子: '+自身5%最大生命', need: ['hp'] }, prefer: ['共鸣战甲', '钛合夹克', '极巨化', '反弹马甲', '破壳锤'] },
  狸猫大力: { scales: { hp: 1.2, def: 0.8 }, special: { 安全帽: '15%最大生命护盾', 紧急出击: '击飞', need: ['hp', 'cdr'] }, prefer: ['共鸣战甲', '装甲共振', '钛合夹克', '冰心战甲'] },
  失心熊: { scales: { sp: 1.05, hp: 1.25 }, special: { 索要拥抱: '+1.25%最大生命', 失心哭泣: '+0.2%最大生命', need: ['hp', 'cdr'] }, prefer: ['能量转化仪', '共鸣战甲', '极巨化', '圣树庇佑', '不烧心'] },
  袋鼠嘟宝: { scales: { ap: 1.1, hp: 1.0 }, special: { 拳胜时刻: '12s增益', need: ['cdr', 'hp'] }, prefer: ['共鸣战甲', '热熔钻头', '重启回响', '钛合夹克'] },

  冷面千金竹月: { scales: { ap: 1.4, crit: 0.9, as: 0.6 }, special: { 飒沓流星: '蓄力护盾', 吴钩雪明: '成长12', need: ['pen', 'crit'] }, prefer: ['跃迁匕首', '热熔钻头', '智械涡轮', '折跃力场', '相位冲刺', '巨人猎手'] },
  丧心护士海瑟: { scales: { ap: 1.2, sp: 0.6 }, special: { 享用痛苦: '血迹移速50%+流血回复', 痛楚注射: '3层引爆', need: ['cdr', 'ls'] }, prefer: ['跃迁匕首', '汲取之刃', '猎空飞刀', '相位冲刺'] },
  蛋小黑: { scales: { ap: 1.45, crit: 0.9 }, special: { 大咸鱼拍击: '40+155%物攻', 隐身: '切入', need: ['crit', 'pen'] }, prefer: ['跃迁匕首', '智械涡轮', '碎星十字弓', '潜伏者', '折跃力场', '巨人猎手'] },

  蛋小绿: { scales: { sp: 1.0, heal: 1.0, hp: 0.6 }, special: { 附身: '双攻+25/回血', need: ['cdr', 'heal'] }, prefer: ['急救箱', '治愈回响', '治疗矩阵', '防护面纱', '魔能护盾', '仔仔熊的礼物'] },
  仔仔熊: { scales: { hp: 1.0, heal: 0.9 }, special: { 爱的抱抱: '防御', 惊喜礼物: '三色增益', need: ['hp', 'cdr'] }, prefer: ['共鸣战甲', '装甲共振', '仔仔熊的礼物', '治疗矩阵', '群体护盾'] },
  小象哆哆: { scales: { sp: 0.8, heal: 0.8 }, special: { 浮空泡泡: '软控', need: ['cdr'] }, prefer: ['急救箱', '治愈回响', '增幅力场披风', '群体护盾'] },
  古风小生汪伦: { scales: { sp: 0.9, as: 0.6 }, special: { 金猪赐福: '护盾', 一掷千金: '金币', need: ['cdr', 'gold'] }, prefer: ['资产大亨', '财源滚滚', '急救箱', '防护面纱'] },
  黑拳瓦格纳: { scales: { hp: 1.3, ap: 1.1 }, special: { 钢铁意志: '额外生命↔物攻转化', need: ['hp'] }, prefer: ['共鸣战甲', '极巨化', '钛合夹克', '能量转化仪', '热熔钻头'] },
  吞星者: { scales: { hp: 1.2, ap: 1.1, sp: 0.8 }, prefer: ['共鸣战甲', '极巨化'] },
}

// 职业基础需求模板（用于 need vector）
export const CLASS_NEEDS = {
  战士: { damage: 1.0, physical: 0.9, durability: 0.7, mobility: 0.5, cooldown: 0.5, sustain: 0.6, cc: 0.4 },
  法师: { damage: 1.0, magic: 0.95, durability: 0.5, mobility: 0.4, cooldown: 0.7, sustain: 0.35, cc: 0.5 },
  射手: { damage: 1.0, physical: 0.9, durability: 0.55, mobility: 0.5, cooldown: 0.5, sustain: 0.4, cc: 0.35 },
  坦克: { damage: 0.55, durability: 1.15, mobility: 0.5, cooldown: 0.55, sustain: 0.9, cc: 0.75 },
  刺客: { damage: 1.1, physical: 0.95, durability: 0.4, mobility: 0.95, cooldown: 0.65, sustain: 0.3, cc: 0.45 },
  辅助: { damage: 0.45, durability: 0.8, mobility: 0.6, cooldown: 0.75, sustain: 1.05, cc: 0.7 },
  特殊: { damage: 0.8, durability: 0.8 },
}

// 卡牌属性→需求维度的映射权重
export const CARD_ATTR_TO_NEED = {
  ap: ['damage', 'physical'], sp: ['damage', 'magic'], hp: ['durability', 'sustain'], ad: ['durability'], rd: ['durability'],
  as: ['damage', 'physical'], cdr: ['cooldown', 'damage'], pen: ['damage', 'physical'], mpen: ['damage', 'magic'],
  crit: ['damage', 'physical'], mcrit: ['damage', 'magic'], ls: ['sustain'], mls: ['sustain'], heal: ['sustain'],
  shield: ['durability'], regen: ['sustain'], gold: ['economy'], ms: ['mobility'], def: ['durability'], dmgAmp: ['damage'],
}
