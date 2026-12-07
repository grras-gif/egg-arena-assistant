package com.egg.arena

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.hardware.display.DisplayManager
import android.hardware.display.VirtualDisplay
import android.media.Image
import android.media.ImageReader
import android.media.projection.MediaProjection
import android.media.projection.MediaProjectionManager
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.util.DisplayMetrics
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.widget.LinearLayout
import android.widget.SeekBar
import android.widget.TextView
import android.widget.Toast
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.chinese.ChineseTextRecognizerOptions
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * 悬浮窗助手：
 *  - 悬浮点在 onStartCommand 第一时间显示（不等引擎/录屏，任何一步失败都会在圆点上显示错误）
 *  - MediaProjection 授权结果静态持有（部分系统对跨进程 extra 反序列化会崩）
 *  - 录屏 → ML Kit 中文 OCR（每 2.2s）→ 状态解析 → EggArena.decide → 更新悬浮窗
 */
class OverlayService : Service() {

    data class Consent(val code: Int, val data: Intent)

    companion object {
        @Volatile var pendingConsent: Consent? = null
    }

    private lateinit var wm: WindowManager
    private lateinit var main: Handler
    private lateinit var metrics: DisplayMetrics

    private var projection: MediaProjection? = null
    private var vdisplay: VirtualDisplay? = null
    private var reader: ImageReader? = null

    private lateinit var bridge: EngineBridge
    private var lexHeroes: List<String> = emptyList()
    private var lexCards: List<String> = emptyList()
    private var lastText = ""
    private var logFile: File? = null

    // 对局状态（跨帧记忆）
    private var round = 1
    private var hpPct = 100
    private var zonePhase = 0
    private var myHero = ""
    private val enemies = LinkedHashSet<String>()
    private val owned = LinkedHashSet<String>()
    private var lastOffersSig = ""
    private var prevState: JSONObject? = null
    private var deciding = false

    // 悬浮窗
    private var bubble: TextView? = null
    private var bubbleParams: WindowManager.LayoutParams? = null
    private var panel: LinearLayout? = null
    private var panelText: TextView? = null
    private var hpLabel: TextView? = null
    private var expanded = false

    private val recognizer by lazy { TextRecognition.getClient(ChineseTextRecognizerOptions.Builder().build()) }

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        wm = getSystemService(WINDOW_SERVICE) as WindowManager
        main = Handler(Looper.getMainLooper())
        metrics = resources.displayMetrics
        logFile = File(getExternalFilesDir(null) ?: filesDir, "assistant.log")
        // 崩溃兜底：落盘 + 通知
        val base = Thread.getDefaultUncaughtExceptionHandler()
        Thread.setDefaultUncaughtExceptionHandler { t, e ->
            log("CRASH on ${t.name}: ${e.stackTraceToString().take(2000)}")
            base?.uncaughtException(t, e)
        }
    }

    private fun log(msg: String) {
        try {
            logFile?.appendText(SimpleDateFormat("MM-dd HH:mm:ss", Locale.CHINA).format(Date()) + "  $msg\n")
        } catch (_: Exception) {}
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        log("═══ 服务启动 ═══")
        try {
            startForegroundNotif()
        } catch (e: Exception) {
            log("startForeground 失败: $e")
            Toast.makeText(this, "前台服务启动失败: ${e.message?.take(80)}", Toast.LENGTH_LONG).show()
            stopSelf()
            return START_NOT_STICKY
        }
        showBubble("助手启动中…")
        startProjectionSafely()
        bridge = EngineBridge(this) {
            stage("引擎已加载，识别中…")
            fetchLexicon()
        }
        bridge.init()
        return START_STICKY
    }

    // ── 前台通知 ─────────────────────────────────────────────
    private fun startForegroundNotif() {
        val nm = getSystemService(NOTIFICATION_SERVICE) as NotificationManager
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(NotificationChannel("egg", "蛋燃助手", NotificationManager.IMPORTANCE_LOW))
        }
        val b = Notification.Builder(this, "egg")
            .setContentTitle("蛋燃助手运行中")
            .setContentText("正在识别屏幕并给出推荐")
            .setSmallIcon(android.R.drawable.ic_menu_view)
        if (Build.VERSION.SDK_INT >= 29) {
            startForeground(1, b.build(), android.content.pm.ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION)
        } else {
            startForeground(1, b.build())
        }
    }

    // ── 录屏 ────────────────────────────────────────────────
    private fun startProjectionSafely() {
        try {
            val consent = pendingConsent
                ?: run { fail("未拿到录屏授权（consent 为空）"); return }
            val mpm = getSystemService(MEDIA_PROJECTION_SERVICE) as MediaProjectionManager
            stage("创建投屏…")
            projection = mpm.getMediaProjection(consent.code, consent.data)
            pendingConsent = null
            projection?.registerCallback(object : MediaProjection.Callback() {
                override fun onStop() { stopSelf() }
            }, main)
            val w = metrics.widthPixels / 2
            val h = metrics.heightPixels / 2
            reader = ImageReader.newInstance(w, h, PixelFormat.RGBA_8888, 3)
            vdisplay = projection?.createVirtualDisplay(
                "egg-arena", w, h, metrics.densityDpi,
                DisplayManager.VIRTUAL_DISPLAY_FLAG_AUTO_MIRROR, reader?.surface, null, null,
            )
            stage("录屏已启动，引擎加载中…")
            tick()
        } catch (e: Exception) {
            fail("录屏失败: ${e.javaClass.simpleName}: ${e.message?.take(60)}")
            log("projection 异常: ${e.stackTraceToString().take(1500)}")
        }
    }

    private fun tick() {
        try {
            captureOnce()
        } catch (e: Exception) {
            log("capture 异常: $e")
        }
        main.postDelayed({ if (projection != null) tick() }, 2200)
    }

    private fun captureOnce() {
        val img: Image = reader?.acquireLatestImage() ?: return
        val bitmap: Bitmap
        try {
            val plane = img.planes[0]
            val buf = plane.buffer
            val pixelStride = plane.pixelStride
            val rowStride = plane.rowStride
            val rowPad = rowStride - pixelStride * img.width
            bitmap = if (rowPad == 0) {
                Bitmap.createBitmap(img.width, img.height, Bitmap.Config.ARGB_8888).also { it.copyPixelsFromBuffer(buf) }
            } else {
                val full = Bitmap.createBitmap(rowStride / pixelStride, img.height, Bitmap.Config.ARGB_8888)
                full.copyPixelsFromBuffer(buf)
                Bitmap.createBitmap(full, 0, 0, img.width, img.height)
            }
        } finally {
            img.close()
        }
        recognizer.process(InputImage.fromBitmap(bitmap, 0))
            .addOnSuccessListener { v -> if (v.text.isNotBlank()) handleText(v.text) }
            .addOnFailureListener { e -> log("OCR 失败: ${e.message?.take(80)}") }
    }

    // ── 识别结果处理 ────────────────────────────────────────
    private fun handleText(text: String) {
        if (text == lastText || lexHeroes.isEmpty()) return
        lastText = text
        val cards = Parser.matchCards(text, lexCards)
        val heroes = Parser.matchHeroes(text, lexHeroes, lexCards)
        round = Parser.roundOf(text, round)

        if (myHero.isEmpty() && heroes.isNotEmpty()) myHero = heroes.first()
        for (h in heroes) {
            if (h != myHero && enemies.size < 3) enemies.add(h)
        }
        val offers = cards.take(6)
        val sig = offers.joinToString(",") + "|" + round + "|" + myHero + "|" + enemies.joinToString(",")
        if (sig != lastOffersSig && !deciding) {
            lastOffersSig = sig
            decideNow(offers)
        }
    }

    private fun decideNow(offers: List<String>) {
        if (myHero.isEmpty()) return
        deciding = true
        val st = Parser.buildState(prevState, round, myHero, enemies.toList(), offers, hpPct, zonePhase)
        prevState = st
        bridge.call("EggSafe.decide($st)") { raw ->
            deciding = false
            try {
                val r = JSONObject(raw.trim().removePrefix("\"").removeSuffix("\""))
                if (r.has("error")) {
                    updateBubble("⚠ " + r.optString("error").take(18))
                    return@call
                }
                render(r)
            } catch (e: Exception) {
                log("渲染异常: $e")
            }
        }
    }

    // ── 渲染悬浮窗 ─────────────────────────────────────────
    private fun render(r: JSONObject) {
        val build = r.optJSONObject("build")
        val pick = build?.optString("pick", "") ?: ""
        updateBubble(if (pick.isEmpty()) "…" else pick.take(4))

        val sb = StringBuilder()
        sb.append("【选卡推荐】\n")
        val ranked = build?.optJSONArray("ranked")
        if (ranked != null) {
            for (i in 0 until minOf(3, ranked.length())) {
                val x = ranked.optJSONObject(i) ?: continue
                sb.append(" ").append(i + 1).append(". ").append(x.optString("card"))
                    .append("（").append(x.optDouble("score", 0.0).toInt()).append("）")
                val why = x.optJSONArray("why")
                if (why != null && why.length() > 0) sb.append("  ").append(why.optString(0))
                sb.append("\n")
            }
        }
        sb.append("\n【打法/时机】\n")
        val act = r.optJSONObject("action")?.optJSONArray("top")
        if (act != null) {
            for (i in 0 until minOf(3, act.length())) {
                val x = act.optJSONObject(i) ?: continue
                val pm = x.optJSONObject("proMatch")
                sb.append(" ").append(x.optString("label"))
                    .append("  (").append(pm?.optInt("rate", 0) ?: 0).append("% 一致)\n")
            }
        }
        sb.append("\n【连招】 ")
        val combo = r.optJSONObject("combo")
        if (combo != null) {
            val seq = combo.optJSONArray("sequence")
            if (seq != null) {
                for (i in 0 until seq.length()) {
                    val s = seq.optJSONObject(i) ?: continue
                    sb.append(s.optString("name"))
                    if (s.optDouble("dmg", 0.0) > 0) sb.append("(").append(s.optDouble("dmg", 0.0).toInt()).append(")")
                    if (i < seq.length() - 1) sb.append("→")
                }
            }
            sb.append("  总伤").append(combo.optDouble("totalDamage", 0.0).toInt())
        }
        sb.append("\n【对面卡牌提醒】\n")
        val oppo = r.optJSONArray("oppo")
        if (oppo != null) {
            for (i in 0 until oppo.length()) {
                val o = oppo.optJSONObject(i) ?: continue
                val arr = o.optJSONArray("cards")
                val names = mutableListOf<String>()
                if (arr != null) for (j in 0 until minOf(3, arr.length())) names.add(arr.optJSONObject(j)?.optString("card") ?: "")
                sb.append(" ").append(o.optString("hero")).append("：").append(names.joinToString("/")).append("\n")
            }
        }
        val pro = r.optJSONObject("pro")?.optJSONObject("buildAdoption")
        if (pro != null) {
            sb.append("\n高分段采用率 ").append((pro.optDouble("adoption", 0.0) * 100).toInt())
                .append("%（").append(pro.optString("interpretation")).append("）")
        }
        val note = build?.optString("skipIfNoneAbove", "")
        if (!note.isNullOrEmpty()) sb.append("\n⚠ ").append(note)
        panelText?.text = sb.toString()
    }

    private fun updateBubble(text: String) {
        bubble?.text = text
    }

    private fun stage(msg: String) {
        log(msg)
        if (!expanded) updateBubble(msg.take(8))
        panelText?.text = msg
    }

    private fun fail(msg: String) {
        log("FAIL: $msg")
        updateBubble("⚠")
        panelText?.text = "⚠ $msg\n（详情见 Android/data/com.egg.arena/files/assistant.log）"
        Toast.makeText(this, msg, Toast.LENGTH_LONG).show()
    }

    // ── 悬浮窗 UI ──────────────────────────────────────────
    private fun showBubble(initial: String) {
        if (bubble != null) return
        try {
            val d = metrics.density
            fun pillBg(color: String): GradientDrawable =
                GradientDrawable().apply { setColor(Color.parseColor(color)); cornerRadius = 14 * d }

            val bp = WindowManager.LayoutParams(
                (56 * d).toInt(), (56 * d).toInt(),
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
                PixelFormat.TRANSLUCENT,
            ).apply {
                gravity = Gravity.TOP or Gravity.START
                x = 24; y = (metrics.heightPixels * 0.18).toInt()
            }
            bubbleParams = bp
            val b = TextView(this).apply {
                text = initial.take(4)
                textSize = 13f
                setTextColor(Color.WHITE)
                gravity = Gravity.CENTER
                background = pillBg("#CC1E88E5")
                var downX = 0f; var downY = 0f; var moved = false
                setOnTouchListener { v, ev ->
                    when (ev.action) {
                        MotionEvent.ACTION_DOWN -> { downX = ev.rawX; downY = ev.rawY; moved = false; true }
                        MotionEvent.ACTION_MOVE -> {
                            val dx = (ev.rawX - downX).toInt(); val dy = (ev.rawY - downY).toInt()
                            if (Math.abs(dx) + Math.abs(dy) > 14) moved = true
                            bp.x += dx; bp.y += dy; downX = ev.rawX; downY = ev.rawY
                            wm.updateViewLayout(v, bp); true
                        }
                        MotionEvent.ACTION_UP -> { if (!moved) togglePanel(); true }
                        else -> false
                    }
                }
            }
            bubble = b
            wm.addView(b, bp)
            buildPanel()
            log("悬浮窗已显示")
        } catch (e: Exception) {
            log("悬浮窗创建失败: ${e.stackTraceToString().take(1200)}")
            Toast.makeText(this, "悬浮窗创建失败: ${e.message?.take(60)}（请确认 ① 已授权）", Toast.LENGTH_LONG).show()
        }
    }

    private fun buildPanel() {
        val d = metrics.density
        fun pillBg(color: String): GradientDrawable =
            GradientDrawable().apply { setColor(Color.parseColor(color)); cornerRadius = 10 * d }

        val pp = WindowManager.LayoutParams(
            (metrics.widthPixels * 0.62).toInt(),
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
            PixelFormat.TRANSLUCENT,
        ).apply {
            gravity = Gravity.TOP or Gravity.START
            x = 24; y = (metrics.heightPixels * 0.14).toInt()
        }
        val p = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            background = pillBg("#E614181F")
            setPadding((10 * d).toInt(), (8 * d).toInt(), (10 * d).toInt(), (10 * d).toInt())
        }
        val header = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        val title = TextView(this).apply {
            text = "蛋燃助手"; textSize = 12f; setTextColor(Color.parseColor("#8AC6FF"))
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
        }
        val close = TextView(this).apply {
            text = "收起"; textSize = 12f; setTextColor(Color.WHITE)
            setOnClickListener { togglePanel() }
        }
        header.addView(title); header.addView(close)
        val heroRow = TextView(this).apply {
            text = "我方：点击切换"; textSize = 11f; setTextColor(Color.WHITE)
            setOnClickListener { cycleHero() }
        }
        val hpSeek = SeekBar(this).apply {
            max = 100; progress = hpPct
            setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {
                override fun onProgressChanged(s: SeekBar?, v: Int, f: Boolean) { hpPct = v; hpLabel?.text = "血量 $v%" }
                override fun onStartTrackingTouch(s: SeekBar?) {}
                override fun onStopTrackingTouch(s: SeekBar?) {
                    decideNow(lastOffersSig.substringBefore("|").split(",").filter { it.isNotEmpty() })
                }
            })
        }
        hpLabel = TextView(this).apply { text = "血量 $hpPct%"; textSize = 11f; setTextColor(Color.WHITE) }
        panelText = TextView(this).apply {
            text = "识别中…"
            textSize = 11f
            setTextColor(Color.WHITE)
            typeface = Typeface.MONOSPACE
            setLineSpacing(2f, 1f)
        }
        p.addView(header); p.addView(heroRow); p.addView(hpLabel); p.addView(hpSeek); p.addView(panelText)
        panel = p
        wm.addView(p, pp)
        p.visibility = View.GONE
        expanded = false
    }

    private fun cycleHero() {
        val candidates = listOf(myHero).filter { it.isNotEmpty() } + enemies.toList()
        val all = (candidates + lexHeroes).distinct()
        if (all.isEmpty()) return
        val idx = all.indexOf(myHero)
        val next = all[(idx + 1) % all.size]
        if (myHero.isNotEmpty()) enemies.add(myHero)
        enemies.remove(next)
        myHero = next
        panelText?.text = "我方已切换：$next\n重新识别中…"
        decideNow(lastOffersSig.substringBefore("|").split(",").filter { it.isNotEmpty() })
    }

    private fun togglePanel() {
        if (panel == null) return
        expanded = !expanded
        panel?.visibility = if (expanded) View.VISIBLE else View.GONE
        if (expanded) {
            main.postDelayed({ if (expanded) togglePanel() }, 12000)
        }
    }

    private fun fetchLexicon() {
        bridge.callLexicon { raw ->
            try {
                val j = JSONObject(raw.trim().removePrefix("\"").removeSuffix("\""))
                val hs = mutableListOf<String>()
                j.optJSONArray("heroes")?.let { a -> for (i in 0 until a.length()) hs.add(a.getString(i)) }
                val cs = mutableListOf<String>()
                j.optJSONArray("cards")?.let { a -> for (i in 0 until a.length()) cs.add(a.getString(i)) }
                lexHeroes = hs
                lexCards = cs
                log("词表就绪: 英雄${hs.size} 卡牌${cs.size}")
            } catch (e: Exception) {
                log("词表解析失败: $e")
            }
        }
    }

    override fun onDestroy() {
        super.onDestroy()
        log("服务销毁")
        try { bubble?.let { wm.removeView(it) } } catch (_: Exception) {}
        try { panel?.let { wm.removeView(it) } } catch (_: Exception) {}
        try { vdisplay?.release() } catch (_: Exception) {}
        try { projection?.stop() } catch (_: Exception) {}
        projection = null
    }
}
