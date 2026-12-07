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
import android.webkit.WebView
import android.widget.LinearLayout
import android.widget.SeekBar
import android.widget.TextView
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.chinese.ChineseTextRecognizerOptions
import org.json.JSONArray
import org.json.JSONObject

/**
 * 悬浮窗助手：小圆点（默认收起，几乎不占视野）
 * 录屏 → ML Kit 中文 OCR（每 2.2s）→ 状态解析 → EggArena.decide → 更新悬浮窗
 */
class OverlayService : Service() {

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
    private var panelParams: WindowManager.LayoutParams? = null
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
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        startForegroundNotif()
        val code = intent?.getIntExtra("code", -1) ?: -1
        val data = intent?.getParcelableExtra<Intent>("data")
        if (code == -1 || data == null) {
            stopSelf()
            return START_NOT_STICKY
        }
        bridge = EngineBridge(this) {
            setupOverlay()
            startProjection(code, data)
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
    private fun startProjection(code: Int, data: Intent) {
        val mpm = getSystemService(MEDIA_PROJECTION_SERVICE) as MediaProjectionManager
        projection = mpm.getMediaProjection(code, data)
        val w = metrics.widthPixels / 2
        val h = metrics.heightPixels / 2
        reader = ImageReader.newInstance(w, h, PixelFormat.RGBA_8888, 3)
        vdisplay = projection?.createVirtualDisplay(
            "egg-arena", w, h, metrics.densityDpi,
            DisplayManager.VIRTUAL_DISPLAY_FLAG_AUTO_MIRROR, reader?.surface, null, null,
        )
        projection?.registerCallback(object : MediaProjection.Callback() {
            override fun onStop() {
                stopSelf()
            }
        }, main)
        tick()
    }

    private fun tick() {
        try {
            captureOnce()
        } catch (_: Exception) {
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
            .addOnSuccessListener { v -> handleText(v.text) }
            .addOnFailureListener { }
    }

    // ── 识别结果处理 ────────────────────────────────────────
    private fun handleText(text: String) {
        if (text == lastText || lexHeroes.isEmpty()) return
        lastText = text
        val cards = Parser.matchCards(text, lexCards)
        val heroes = Parser.matchHeroes(text, lexHeroes, lexCards)
        round = Parser.roundOf(text, round)

        // 我方英雄：第一次识别到的英雄先当作我方；其余记为敌方
        if (myHero.isEmpty() && heroes.isNotEmpty()) myHero = heroes.first()
        for (h in heroes) {
            if (h != myHero && enemies.size < 3) enemies.add(h)
        }
        // 选卡界面的卡：进 offers；对局中见到的卡：进已持有
        val offers = cards.take(6)
        if (cards.isNotEmpty() && offers.isEmpty()) {
            for (c in cards) if (owned.size < 5) owned.add(c)
        }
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
                val clean = raw.trim()
                    .removePrefix("\"").removeSuffix("\"")
                val r = JSONObject(clean)
                if (r.has("error")) {
                    updateBubble("⚠ " + r.optString("error").take(18))
                    return@call
                }
                render(r)
            } catch (_: Exception) {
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

    // ── 悬浮窗 UI ──────────────────────────────────────────
    private fun setupOverlay() {
        val d = metrics.density
        fun pillBg(color: String): GradientDrawable =
            GradientDrawable().apply { setColor(Color.parseColor(color)); cornerRadius = 14 * d }

        // 小圆点（可拖动；点击展开）
        val bp = WindowManager.LayoutParams(
            (52 * d).toInt(), (52 * d).toInt(),
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
            PixelFormat.TRANSLUCENT,
        ).apply {
            gravity = Gravity.TOP or Gravity.START
            x = 24; y = (metrics.heightPixels * 0.18).toInt()
        }
        bubbleParams = bp
        val b = TextView(this).apply {
            text = "蛋"
            textSize = 15f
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

        // 展开面板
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
        panelParams = pp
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
                override fun onProgressChanged(s: SeekBar?, v: Int, f: Boolean) {
                    hpPct = v; hpLabel?.text = "血量 $v%"
                }
                override fun onStartTrackingTouch(s: SeekBar?) {}
                override fun onStopTrackingTouch(s: SeekBar?) { decideNow(lastOffersSig.substringBefore("|").split(",").filter { it.isNotEmpty() }) }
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
        val candidates = listOf(myHero) + enemies.toList()
        if (candidates.size < 2) return
        // 在已识别英雄间轮换：第一个换到下一个
        val all = (candidates + (lexHeroes.filter { it !in candidates })).distinct()
        val idx = all.indexOf(myHero)
        val next = all[(idx + 1) % all.size]
        // 原我方进入敌方候选，新的我方从敌方里移除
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
            main.postDelayed({ if (expanded) togglePanel() }, 12000) // 12s 后自动收起，不挡视野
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
            } catch (_: Exception) {
            }
        }
    }

    override fun onDestroy() {
        super.onDestroy()
        try { bubble?.let { wm.removeView(it) } } catch (_: Exception) {}
        try { panel?.let { wm.removeView(it) } } catch (_: Exception) {}
        try { vdisplay?.release() } catch (_: Exception) {}
        try { projection?.stop() } catch (_: Exception) {}
        projection = null
    }
}
