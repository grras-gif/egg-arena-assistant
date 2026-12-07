package com.egg.arena

import android.annotation.SuppressLint
import android.content.Context
import android.os.Handler
import android.os.Looper
import android.webkit.WebView
import android.webkit.WebViewClient

/**
 * 引擎桥：用离屏 WebView 加载 engine.bundle.html（EggArena 全局对象），
 * 通过 evaluateJavascript 与决策引擎通信。所有回调都在主线程。
 */
class EngineBridge(private val context: Context, private val onReady: () -> Unit) {

    private val main = Handler(Looper.getMainLooper())
    private var web: WebView? = null
    private var ready = false
    private var pending: (() -> Unit)? = null

    @SuppressLint("SetJavaScriptEnabled")
    fun init() {
        main.post {
            val w = WebView(context)
            w.settings.javaScriptEnabled = true
            w.settings.allowFileAccess = true
            w.settings.blockNetworkLoads = true // 完全离线
            w.webViewClient = object : WebViewClient() {
                override fun onPageFinished(view: WebView?, url: String?) {
                    ready = true
                    onReady()
                    pending?.let { it() }
                    pending = null
                }
            }
            w.loadUrl("file:///android_asset/engine.bundle.html")
            web = w
        }
    }

    /** expr 求值结果（JS 对象）会自动序列化为 JSON 字符串回调 */
    fun call(expr: String, cb: (String) -> Unit) {
        main.post {
            val w = web
            if (!ready || w == null) { pending = pending ?: { call(expr, cb) }; return@post }
            w.evaluateJavascript(expr) { result -> cb(result ?: "null") }
        }
    }

    fun callLexicon(cb: (String) -> Unit) {
        call("({heroes:EggArena.HEROES.map(function(h){return h.name}),cards:EggArena.CARDS.map(function(c){return c.name})})", cb)
    }
}
