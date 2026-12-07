package com.egg.arena

import android.annotation.SuppressLint
import android.content.Context
import android.os.Handler
import android.os.Looper
import android.webkit.WebView
import android.webkit.WebViewClient

/**
 * 引擎桥：离屏 WebView 加载 engine.bundle.html（EggArena 全局对象）。
 * 用「探测 typeof EggSafe」确认脚本真正执行完（onPageFinished 不代表脚本就绪），
 * 失败最多重载 3 次；所有回调在主线程。
 */
class EngineBridge(private val context: Context, private val onReady: () -> Unit) {

    private val main = Handler(Looper.getMainLooper())
    private var web: WebView? = null
    private var ready = false
    private var attempts = 0
    private var onReadyFired = false
    private val pending = mutableListOf<Pair<String, (String) -> Unit>>()

    @SuppressLint("SetJavaScriptEnabled")
    fun init() {
        main.post {
            val w = WebView(context)
            w.settings.javaScriptEnabled = true
            w.settings.allowFileAccess = true
            w.settings.blockNetworkLoads = true // 完全离线
            w.webViewClient = object : WebViewClient() {
                override fun onPageFinished(view: WebView?, url: String?) {
                    probe(view, url, attempt = ++attempts)
                }
            }
            w.loadUrl("file:///android_asset/engine.bundle.html")
            web = w
        }
    }

    private fun probe(view: WebView?, url: String?, attempt: Int) {
        view?.evaluateJavascript("typeof EggSafe") { t ->
            val ok = t == "\"function\"" || t == "\"object\""
            if (ok) {
                ready = true
                if (!onReadyFired) { onReadyFired = true; onReady() }
                pending.forEach { (expr, cb) -> view.evaluateJavascript(expr, cb) }
                pending.clear()
            } else if (attempt < 3) {
                view?.reload()
            } else {
                // 引擎仍不可用：回调仍触发，让上层把错误显示出来
                onReadyFired = true
                onReady()
            }
        }
    }

    /** expr 求值结果（JS 对象）会自动序列化为 JSON 字符串回调 */
    fun call(expr: String, cb: (String) -> Unit) {
        main.post {
            val w = web
            if (!ready || w == null) {
                pending.add(expr to cb)
                return@post
            }
            w.evaluateJavascript(expr) { result -> cb(result ?: "null") }
        }
    }

    fun callLexicon(cb: (String) -> Unit) {
        call("({heroes:EggArena.HEROES.map(function(h){return h.name}),cards:EggArena.CARDS.map(function(c){return c.name})})", cb)
    }
}
