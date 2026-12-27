# 五年级上册数学期末冲刺 · 安卓版（APK）打包说明

本工程是一个**纯离线 Android WebView 原生工程**，所有题目、配图、音效与本地存档均打包在 `app/src/main/assets/www/` 中，安装后无需联网即可运行。

## 方式一：用 Android Studio 本地打包 APK
1. 打开 **Android Studio**，选择 `Open`，选中本目录 `d:\shuxue\qimo-chongci-android`。
2. 等待 Gradle 自动同步完成。
3. 点击顶部菜单 `Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`。
4. 生成的 APK 位于：`app/build/outputs/apk/debug/app-debug.apk`，传到安卓手机安装即可。

## 方式二：电脑没装 Android Studio？用 GitHub Actions 云端免费出 APK
1. 将本目录（`qimo-chongci-android`）推送到任意一个 GitHub 仓库。
2. 打开仓库的 `Actions` 页面，等待 `Build Android APK` 自动运行完成（约 2 分钟）。
3. 在运行结果底部的 `Artifacts` 中直接下载 `五年级上册数学期末冲刺-APK`，解压后安装到安卓手机即可。

## 方式三：免打包直接装到安卓桌面（PWA）
双击 `d:\shuxue\qimo-chongci\启动手机访问.bat`，用安卓手机浏览器打开显示的局域网地址，点击菜单里的 **「添加到主屏幕 / 安装应用」**，即可生成桌面图标并支持断网离线使用。
