package com.egg.arena

import org.json.JSONObject
import java.util.ArrayDeque

/**
 * 全自动对局追踪器（零手动输入）：
 *  - 回合/计时：顶部 HUD「第N回合 •MM:SS」（已从真实对局视频证实布局）
 *  - 我方英雄：频率统计 + 选卡阶段加权（选卡界面出现 ≥2 张卡时，同帧英雄名 ×3）+ 滞回防抖
 *  - 敌方英雄：非我方且出现 ≥2 次的名字
 *  - 击杀播报：「A击败了B」→ 我方击杀/死亡计数 + 血量自动归零→8 秒后复活回满
 *  - 缩圈阶段：由回合推导（≥9 最终圈 / ≥7 中圈）
 *  - 选卡：同帧出现 ≥2 张卡名 = 选卡阶段，即为 offers
 * 手动覆盖（血量滑条/点按切英雄）仍生效，但默认全程自动。
 */
class AutoTracker {

    // 频率统计（带指数衰减）
    private val heroCounts = HashMap<String, Double>()
    private val recentTicks = ArrayDeque<Long>()
    private var tickId = 0L

    var myHero = ""
        private set
    var manualHero: String? = null // 用户点按覆盖后锁定
    val enemies = LinkedHashSet<String>()
        private set
    var round = 1
        private set
    var timerSec = 0
        private set
    var hpPct = 100
        private set
    var kills = 0
        private set
    var deaths = 0
        private set
    var zonePhase = 0
        private set
    var offers = listOf<String>()
        private set
    val owned = LinkedHashSet<String>()
    private var respawnAt = 0L
    private var lastOffersSig = ""

    /** 每帧调用：text=ML Kit 全帧 OCR 文本, cardNames/heroNames=词表, now=系统毫秒 */
    fun update(text: String, heroNames: List<String>, cardNames: List<String>, now: Long): Snapshot {
        tickId++
        val cards = matchCards(text, cardNames)

        // 1) 回合 + 计时（顶部 HUD，格式「第7回合 •00:28」）
        Regex("第\\s*(\\d{1,2})\\s*回合").find(text)?.groupValues?.get(1)?.toIntOrNull()?.let {
            if (it in 1..30) {
                if (it != round) onRoundChange(it)
                round = it
            }
        }
        Regex("(\\d{1,2}):(\\d{2})").find(text)?.let { m ->
            timerSec = m.groupValues[1].toInt() * 60 + m.groupValues[2].toInt()
        }
        // 官方：至少 10 个选卡回合；缩圈由回合推导
        zonePhase = when {
            round >= 9 -> 2
            round >= 7 -> 1
            else -> 0
        }

        // 2) 英雄频率（先剥卡名防误报）
        var t = text
        for (c in cardNames.sortedByDescending { it.length }) t = t.replace(c, "□")
        val selPhase = cards.size >= 2
        val seen = mutableListOf<String>()
        for (h in heroNames.sortedByDescending { it.length }) {
            if (t.contains(h)) {
                seen.add(h)
                val w = if (selPhase) 3.0 else 1.0
                heroCounts[h] = (heroCounts[h] ?: 0.0) * 0.96 + w
            }
        }
        // 滞回切主：新领导者频率需超过当前 1.6 倍才切换（防弹幕/解说话误切）
        if (manualHero != null) {
            myHero = manualHero!!
        } else {
            val leader = heroCounts.maxByOrNull { it.value }
            if (leader != null) {
                val cur = heroCounts[myHero] ?: 0.0
                if (myHero.isEmpty() || (leader.key != myHero && leader.value > cur * 1.6)) {
                    if (myHero.isNotEmpty()) enemies.add(myHero)
                    myHero = leader.key
                    enemies.remove(myHero)
                }
            }
        }
        // 敌方：非我方、出现 ≥2 次、最多 3 个（按频率取）
        val enemiesFresh = heroCounts.entries
            .filter { it.key != myHero && it.value >= 2.0 }
            .sortedByDescending { it.value }
            .take(3)
            .map { it.key }
        enemies.clear(); enemies.addAll(enemiesFresh)

        // 3) 击杀播报 → 击杀/死亡/血量
        for (h in heroNames) {
            val re = Regex("$h\\s*击败了?\\s*([\\u4e00-\\u9fffA-Za-z0-9]{1,8})")
            for (m in re.findAll(text)) {
                val victim = m.groupValues[1]
                if (h == myHero) { kills++; }
                if (victim == myHero || text.contains("$victim 被击败") ) { }
            }
        }
        // 简化且稳健：播报含「我方英雄 + 击败」→ 我杀；「击败 + 我方英雄」→ 我死
        if (myHero.isNotEmpty()) {
            val killRe = Regex("$myHero\\s*击败")
            if (killRe.containsMatchIn(text)) {
                if (now - (lastKillAt) > 4000) { kills++; lastKillAt = now }
            }
            val dieRe = Regex("击败了?\\s*$myHero|$myHero\\s*(?:被|阵亡|淘汰)")
            if (dieRe.containsMatchIn(text)) {
                if (now - lastDeathAt > 6000) { deaths++; hpPct = 0; respawnAt = now + 8000; lastDeathAt = now }
            }
        }
        if (respawnAt > 0 && now >= respawnAt) { hpPct = 100; respawnAt = 0 } // 复活回满（竞技场自动复活）

        // 4) 选卡：≥2 张卡名同帧 → 选卡界面
        if (selPhase) offers = cards
        for (c in cards) if (owned.size < 5 && c !in offers) owned.add(c)

        // 5) 选卡签名变化 → 触发重新决策
        val sig = listOf(round, myHero, enemies.joinToString(","), offers.joinToString(","), kills, deaths, hpPct / 25).joinToString("|")
        val changed = sig != lastOffersSig
        lastOffersSig = sig

        return Snapshot(changed, sig)
    }

    private var lastKillAt = 0L
    private var lastDeathAt = 0L

    private fun onRoundChange(newRound: Int) {
        // 新回合：选卡界面刷新，血量维持；清空上一回合的 offers 由 update 重建
    }

    fun manualHp(v: Int) { hpPct = v.coerceIn(0, 100) }

    fun stateJson(): JSONObject {
        val st = JSONObject()
        st.put("mode", "arena")
        st.put("round", round)
        st.put("hero", myHero.ifEmpty { "魔鬼蛋" })
        st.put("hpPct", hpPct)
        st.put("kills", kills)
        st.put("deaths", deaths)
        st.put("zonePhase", zonePhase)
        st.put("enemies", JSONArray(enemies.toList()))
        st.put("offers", JSONArray(offers))
        st.put("owned", JSONArray(owned.toList()))
        return st
    }

    private fun matchCards(text: String, cardNames: List<String>): List<String> {
        var t = text
        val out = mutableListOf<String>()
        for (c in cardNames.sortedByDescending { it.length }) {
            if (t.contains(c)) { out.add(c); t = t.replace(c, "□") }
        }
        return out
    }

    data class Snapshot(val changed: Boolean, val sig: String)
}
