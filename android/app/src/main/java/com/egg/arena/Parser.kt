package com.egg.arena

import org.json.JSONArray
import org.json.JSONObject

/**
 * OCR 文本 → 引擎状态。核心：先剥离卡牌名（防“仔仔熊的礼物”→误报英雄“仔仔熊”），
 * 再匹配英雄名；回合数用正则；找不到的字段沿用上一帧（状态记忆）。
 */
object Parser {

    data class Extracted(
        val round: Int,
        val heroes: List<String>,
        val cards: List<String>,
    )

    fun matchCards(text: String, cardNames: List<String>): List<String> {
        var t = text
        val out = mutableListOf<String>()
        for (c in cardNames.sortedByDescending { it.length }) {
            if (t.contains(c)) {
                out.add(c)
                t = t.replace(c, "□")
            }
        }
        return out
    }

    fun matchHeroes(text: String, heroNames: List<String>, cardNames: List<String>): List<String> {
        var t = text
        for (c in cardNames.sortedByDescending { it.length }) t = t.replace(c, "□")
        return heroNames.filter { t.contains(it) }
    }

    fun roundOf(text: String, prev: Int): Int {
        val m = Regex("第\\s*(\\d{1,2})\\s*回合").find(text)
        val r = m?.groupValues?.get(1)?.toIntOrNull() ?: return prev
        return if (r in 1..30) r else prev
    }

    /** 合成引擎入参：新识别覆盖旧值，未识别沿用 */
    fun buildState(
        prev: JSONObject?,
        round: Int,
        hero: String,
        enemies: List<String>,
        offers: List<String>,
        hpPct: Int,
        zonePhase: Int,
    ): JSONObject {
        val st = JSONObject()
        st.put("mode", "arena")
        st.put("round", round)
        st.put("hero", hero)
        st.put("hpPct", hpPct)
        st.put("zonePhase", zonePhase)
        st.put("kills", prev?.optInt("kills", 0) ?: 0)
        st.put("deaths", prev?.optInt("deaths", 0) ?: 0)
        st.put("enemies", JSONArray(enemies.take(3)))
        st.put("offers", JSONArray(offers.take(8)))
        val owned = mutableListOf<String>()
        prev?.optJSONArray("owned")?.let { arr -> for (i in 0 until arr.length()) owned.add(arr.getString(i)) }
        st.put("owned", JSONArray(owned))
        return st
    }
}
