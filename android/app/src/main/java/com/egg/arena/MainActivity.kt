package com.egg.arena

import android.app.Activity
import android.content.Intent
import android.media.projection.MediaProjectionManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import android.view.Gravity
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast

class MainActivity : Activity() {

    private val projectionRequest = 1001

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val d = resources.displayMetrics.density
        val pad = (18 * d).toInt()

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(pad, (36 * d).toInt(), pad, pad)
        }

        val title = TextView(this).apply {
            text = "蛋燃助手 · 超燃竞技场"
            textSize = 22f
        }
        val tip = TextView(this).apply {
            text = "开局前打开本页 →\n" +
                    "1) 授予「显示在其他应用上层」\n" +
                    "2) 点启动并允许屏幕录制\n" +
                    "3) 回到游戏：屏幕上出现半透明小圆点\n" +
                    "   · 悬浮点每 2 秒自动识别屏幕（回合/卡牌/英雄）\n" +
                    "   · 点小圆点展开完整推荐（选卡/打法/连招/对面卡牌提醒）\n" +
                    "   · 再点收起，几乎不占视野\n" +
                    "面板上的滑条可手动校准血量，点击「我方」纠正识别\n" +
                    "若悬浮点显示 ⚠ 错误，把文字发我；日志在\nAndroid/data/com.egg.arena/files/assistant.log"
            textSize = 14f
            setPadding(0, pad, 0, (10 * d).toInt())
        }
        val btnOverlay = Button(this).apply {
            text = "① 授予悬浮窗权限"
            setOnClickListener {
                if (Settings.canDrawOverlays(this@MainActivity)) {
                    Toast.makeText(this@MainActivity, "已授权，直接点 ③", Toast.LENGTH_SHORT).show()
                } else {
                    startActivity(Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:$packageName")))
                }
            }
        }
        val btnNoti = Button(this).apply {
            text = "② 允许通知（前台服务）"
            setOnClickListener {
                if (Build.VERSION.SDK_INT >= 33) {
                    requestPermissions(arrayOf(android.Manifest.permission.POST_NOTIFICATIONS), 7)
                } else Toast.makeText(this@MainActivity, "该系统无需此授权", Toast.LENGTH_SHORT).show()
            }
        }
        val btnStart = Button(this).apply {
            text = "③ 启动悬浮助手（录屏识别）"
            setOnClickListener { startProjection() }
        }
        val btnStop = Button(this).apply {
            text = "停止助手"
            setOnClickListener { stopService(Intent(this@MainActivity, OverlayService::class.java)) }
        }
        val notice = TextView(this).apply {
            text = "本助手只做：屏幕截取 → 本地 OCR → 本地计算 → 悬浮提示。\n不注入游戏、不代操作、不上传任何数据。\n使用第三方工具的账号风险请自行评估。"
            textSize = 11f
            setPadding(0, (14 * d).toInt(), 0, 0)
            gravity = Gravity.START
        }

        listOf(title, tip, btnOverlay, btnNoti, btnStart, btnStop, notice).forEach { root.addView(it) }
        setContentView(root)
    }

    private fun startProjection() {
        if (!Settings.canDrawOverlays(this)) {
            Toast.makeText(this, "请先完成 ①", Toast.LENGTH_SHORT).show()
            return
        }
        val mpm = getSystemService(MEDIA_PROJECTION_SERVICE) as MediaProjectionManager
        startActivityForResult(mpm.createScreenCaptureIntent(), projectionRequest)
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == projectionRequest && resultCode == Activity.RESULT_OK && data != null) {
            // MediaProjection 授权结果经 Intent extra 跨进程反序列化在部分系统上会崩溃，
            // 改为静态持有（服务立即启动取用），Intent 里只放原始 code。
            OverlayService.pendingConsent = OverlayService.Consent(resultCode, data)
            val svc = Intent(this, OverlayService::class.java)
            if (Build.VERSION.SDK_INT >= 26) startForegroundService(svc) else startService(svc)
            finish()
        }
    }
}
