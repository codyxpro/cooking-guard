# 📋 更新日誌 / Changelog — Cooking Guard (煮食提醒小幫手)

## V 1.0 — 2026-12-11

### 繁體中文更新摘要

#### ✨ 今日新增與重大優化
- **🎙️ 家屬自錄提醒語音 ＆ 上傳音檔（支援台語／客語・純本機免 Key）**
  - 於 `⚙️ 設定` 新增 4 段自訂提醒情境（**⏰ 時間到提醒**、**📍 離家忘火警報**、**🔁 中途溫馨關切**、**✅ 語音關火道別**），附台語範例詞。
  - 支援手機／電腦麥克風直接錄音（最長 30 秒，相容 Chrome／Edge `webm` 與 iPhone Safari `mp4`）或上傳 `MP3 / M4A / WAV / OGG / AAC` 音檔（單段上限 10 MB）。
  - 音檔以 `IndexedDB` 僅存於裝置本機，**最優先於 AI 與系統語音播放**，未錄製的情境自動補齊。
- **🔊 提醒音量控制設定（`10% ～ 100%`）**
  - 於 `⚙️ 設定` 加入音量滑桿與四顆快速鍵（`25% 輕柔`、`50% 適中`、`80% 宏亮`、`100% 最大`），最低保留 10% 確保安全聽見。
  - 同步控制三連提示音、Gemini AI 真人語音與瀏覽器系統 TTS 音量，並可直接於下方點擊試聽驗證。
- **📖 首頁 `V 1.0` 版本列 ＆ 5 國語系圖文操作說明**
  - 首頁下方新增 `V 1.0` 版本標章與 **「📖 圖文操作說明」** 按鈕，點擊開啟原生無障礙 `<dialog>` 圖解彈窗，內含 8 張客製 SVG 圖解卡片（三步驟開始、瓦斯爐暗屏防鎖、語音關火、GPS 警報、家屬自錄台語／上傳音檔、音量控制、5 國設定與本機隱私、手機加到主畫面）。
- **🖼️ 首頁版面視覺平衡 ＆ 友善命名調整**
  - 統一首頁步驟一、步驟二、步驟三卡片樣式與均勻間距，放大各操作按鈕並確保手機／桌面一頁免滑動顯示。
  - 應用程式正式更名為 **「煮食提醒小幫手」**（同步更新瀏覽器標題、PWA 安裝名稱與語音結束詞），主按鈕文案更新為 **「開始煮食提醒」**，步驟二標題調整為 **「調整煮食的時間」**。
- **🌐 5 國語言全同步與越南語發音修正**
  - 支援 **繁體中文、English、日本語、Bahasa Indonesia、Tiếng Việt**，同步切換介面文字、料理卡片、語音台詞與聲控關鍵字。
  - 修正電腦版 Chrome 缺少 `vi-VN` 系統語音包時會逐字唸成字母的問題（改為不硬塞非對應語系語音，優先配對 Natural/Online 語音並提供設定頁提示）。
- **🔥 動態瓦斯爐動畫、30% 低眩光暗屏 ＆ 防語音截斷**
  - 加入瓦斯爐開火動畫、不重影的約 30% 低亮度省電暗屏（點擊喚醒不誤觸底層按鈕）、以及等整段語音完全唸完後才靜音 2.2 秒進入下一輪的循環機制。
- **🚀 GitHub Pages Live Demo 公開分享**
  - 啟用純靜態相對路徑配置，於 `https://codyxpro.github.io/cooking-guard/` 提供免下載、可加到手機主畫面的線上體驗，並加入 **Cody 老爹** 創意署名與 MIT 授權免責聲明。

---

### English Changelog

#### ✨ Added & Improved Today
- **🎙️ Family Voice Recording & Audio File Upload (Local IndexedDB, Zero API Key)**
  - Added 4 customizable local voice slots in `⚙️ Settings` (`Timer Up`, `Left-Home Alert`, `Midway Check-In`, `Voice Dismiss Reply`) — ideal for Taiwanese Hokkien, Hakka, or warm family recordings.
  - Supports in-browser microphone recording (up to 30s across Chrome/Edge `webm` and iOS Safari `mp4`) or uploading `MP3 / M4A / WAV / OGG / AAC` files (up to 10 MB per slot).
  - Decoded and prioritized locally ahead of AI / system speech with automatic fallback for unconfigured slots.
- **🔊 Reminder Volume Control (`10% – 100%`)**
  - Added volume slider + quick presets (`25% / 50% / 80% / 100%`) in `⚙️ Settings` controlling chimes, Gemini AI speech, and browser TTS uniformly (10% minimum floor for safety).
- **📖 Home `V 1.0` Badge & Illustrated 5-Language User Guide**
  - Added `V 1.0` footer badge and **User Guide** modal (`<dialog>`) with 8 custom SVG-illustrated step cards covering daily use, dim screen care, voice dismiss, GPS alert, custom voice recording/upload, volume control, local privacy, and iOS/Android Add-to-Home-Screen steps.
- **🖼️ Home Visual Balance & Button Sizing**
  - Unified all 3 home step cards with enlarged elder-friendly touch targets and zero vertical scroll across mobile and desktop viewports; renamed CTA to **開始煮食提醒**.
- **🌐 5-Language Synchronization & Vietnamese TTS Spelling Fix**
  - Full i18n across `zh-TW`, `en`, `ja`, `id`, and `vi`, plus strict language-matched `SpeechSynthesis` voice filtering to prevent cross-language letter spelling.
- **🔥 Animated Gas Stove, ~30% Anti-Glare Dim Mode & Non-Overlapping Voice Loop**
  - Solid black ~30% brightness dim overlay preventing ghosting/click-through, animated burner flames, and full speech-completion waiting before repeating chimes.
