# 蛋燃助手（Android 悬浮窗版）

超燃竞技场决策引擎的安卓悬浮窗形态：录屏识别 → 本地 OCR → 引擎实时推荐 → 小圆点悬浮提示（不挡视野）。

## 功能
- **自动识别**：MediaProjection 每 2.2s 截屏，ML Kit 中文 OCR 端侧识别（不上传任何数据）
- **状态掌握**：回合数、我方/敌方英雄名、当前选卡（卡名先剥离再匹配英雄，防"仔仔熊的礼物"误报）
- **自动选卡推荐**：识别到 3 张卡 → 引擎 evaluateOffers → 悬浮点直接显示首推卡名
- **打法/时机**：任务窗口、缩圈走位、风险（撤退/进攻）+ 职业一致率
- **连招**：时限最优序列 + 总伤/控制 + 可击杀目标
- **对面卡牌提醒**：按语料共现给出对面英雄的高频卡牌 Top3
- **不挡视野**：默认 52dp 小圆点（可拖动）；点击展开完整面板，12 秒自动收起；面板内可校准血量、点按切换我方英雄纠正识别

## 安装（云端构建产物）
1. GitHub 仓库 → Actions → `build-apk` → Artifacts → 下载 `egg-arena-debug-apk`
2. 手机安装（允许未知来源）
3. 打开 App：① 授予悬浮窗权限 ② 允许通知 ③ 启动（允许录屏）
4. 回到游戏，开局前悬浮点已在；点它展开推荐

## 本地构建
```bash
cd android && ./gradlew assembleDebug
# 产物：app/build/outputs/apk/debug/app-debug.apk
```

## 架构
```
Kotlin（MediaProjection/ImageReader/悬浮窗/ML Kit）
  → Parser.kt：OCR文本→状态（卡名剥离→英雄匹配→回合正则→跨帧记忆）
  → EngineBridge.kt：离屏 WebView 加载 engine.bundle.js（EggArena 全局）
  → EggSafe.decide(state)：JS 引擎（card_eval/timeline/combos/pro_model）
  → 悬浮窗渲染
```

## 合规与风险
只做「截屏→本地识别→本地计算→悬浮提示」；不注入游戏进程、不代操作、不联网。
使用第三方工具存在账号风险，请自行评估；对局中如被询问请如实说明是攻略参考工具。

## 维护（后续迭代）
```bash
scripts/gh.sh push    # 提交变更并推送 → Actions 自动构建
scripts/gh.sh build   # 触发构建 + 轮询 + 下载新 APK 到 dist/app-debug.apk
scripts/gh.sh status  # 查看最近一次构建状态
```
令牌存放在仓库外的 `/data/dsh/home/.gh_token_egg`（600 权限），脚本运行时读取，永不入库。
