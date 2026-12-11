# 🔥 煮食提醒小幫手 (Cooking Guard)

> **繁體中文說明** | **[English Guide](#english-guide)**

🚀 **線上直接使用（Live Demo）**：**https://codyxpro.github.io/cooking-guard/**  
*(無須安裝，手機或電腦瀏覽器點擊即可直接使用；手機開啟可「加入主畫面」當成 App)*

專為**長輩與居家廚房**設計的輕量化 PWA 看火提醒工具。採用「**長輩極簡大字使用介面**」與「**家屬系統設定介面**」分離設計，支援 **5 國語言介面與語音同步**、動態瓦斯爐開火動畫與約 30% 低亮度省電暗屏。免費開源分享、不須註冊帳號、免後端伺服器，打開手機或電腦瀏覽器即可使用，亦可加入手機主畫面（PWA）單獨運作。

> ⚠️ **居家安全重要提醒（僅作輔助第二道防線）**：瀏覽器在按下電源鍵鎖屏或切換其他 App 時，可能會暫停倒數計時或 GPS 定位；瓦斯安全務必仍以**爐具自動熄火裝置、煙霧／瓦斯偵測器或實體定時器**為主。

---

## 🔐 隱私保證與 API Key 使用說明（可免費使用）

1. **絕不回傳您的 Gemini API Key（純本機運作）**：
   - 本工具為純前端應用，**沒有任何後端伺服器、資料庫或追蹤統計程式**。
   - 您填入的 Gemini API Key、提醒稱呼與個人偏好設定，**僅儲存在您自己手機／電腦瀏覽器的本機空間（`localStorage`）**，**絕對不會回傳給開發者或任何第三方伺服器**。
   - 當啟用 AI 語音時，語音合成文字會由您的瀏覽器直接傳送至 Google 官方 Gemini API（適用 Google 官方服務條款與隱私權政策），產生的語音則快取於您的瀏覽器本機（`IndexedDB`）以減少重複呼叫。
2. **完全支援免費版 Gemini API Key（免付費也能體驗 30 款真人聲線）**：
   - 可前往 [Google AI Studio](https://aistudio.google.com/) 免費申請一組 **Gemini API Key** 填入本工具的 `⚙️ 設定` 中，即可啟用 **30 款 Gemini AI 真人語音**。
   - 支援一次貼上多組免費 API Key（以逗號或換行分隔），當其中一組達到頻率限制或異常時會自動輪替備援。
3. **不填 API Key 也能正常防護**：
   - 若不想申請 Key，免填任何金鑰即可直接使用「**列車風格三連提示音＋系統自然語音**」雙重防護。

---

## ✨ 最新功能與亮點（中文版）

- **🌐 5 國語言介面、語音播報與聲控全同步**：
  - 支援 **繁體中文（`zh-TW`）**、**English（`en`）**、**日本語（`ja`）**、**Bahasa Indonesia（`id`）**、**Tiếng Việt（`vi`）**，初次開啟依瀏覽器語系自動判斷，並可於 `⚙️ 設定` 最上方一鍵切換。
  - 切換語系時，介面文案、未自訂改名的預設料理卡片、系統／AI 語音播報台詞、以及語音聲控解除關鍵字皆同步切換，無論國際分享或家中外籍看護協助照護都順手好用。
- **👵 長輩友善單頁使用介面 × 家屬獨立設定頁 × 圖文操作說明**：
  - **使用介面**：手機單頁免滑動設計，大字體、高對比、免叫出小鍵盤的三步驟流程（選料理 → `減 1 分`／`加 1 分` 調整時間 → 按下含動態瓦斯爐的大按鈕「開始煮食提醒」）。
  - **版本列與圖文說明**：首頁下方顯示 `V 1.0` 與 `📖 圖文操作說明` 按鈕，提供 8 張 SVG 圖解步驟指引（含自錄語音／上傳音檔、音量調整與手機加到主畫面教學）。
  - **家屬設定介面**：點擊頂部固定顯示的 `⚙️ 設定` 進入獨立設定頁，避免長輩日常操作誤觸進階開關；支援「標準大字」與「特大護眼字體」切換。
- **🎙️ 家屬自錄提醒語音 / 上傳音檔（支援台語・純本機免 Key）＆ 音量控制**：
  - 可於 `⚙️ 設定` 直接用手機／電腦錄製家屬叮嚀（如台語、客語），或上傳 `MP3 / M4A / WAV` 等音檔至本機 `IndexedDB`（四大情境各自獨立，設定後**最優先播放**）。
  - 新增 **🔊 提醒音量控制（`10%～100%`）** 滑桿與快速鍵（`25% / 50% / 80% / 100%`），同步調整提示音、AI 語音與系統 TTS 音量。
- **🔥 動態瓦斯爐開火動畫 & 約 30% 低亮度省電暗屏**：
  - 開始按鈕與倒數畫面即時呈現生動的瓦斯爐開火動畫（藍火＋暖橘焰尖），狀態一目了然。
  - 支援自動延遲（`5秒 / 10秒 / 30秒 / 關閉`）或手動點擊 `🌙 螢幕變暗`，以純黑底色搭配約 30% 低眩光亮度顯示倒數與爐火，並啟用防休眠（Wake Lock）；喚醒遮罩可完整吸收點擊，不重影也不會誤觸底層按鈕。
- **🔔 雙重提示音＋人聲守護 & 完整播畢再循環**：
  - 到時或異常移動時，先響起清脆的列車風格三連提示音，接著播報語音提醒（可自訂稱呼如 `媽媽`、`阿嬤`）。
  - 警報循環會等**整段語音完全唸完後再靜音間隔 2.2 秒**才進入下一輪，絕不截斷語音。
- **📍 GPS 離家移動警示（2.5 秒防飄移複測）**：
  - 開火時記錄高精 GPS 基準點，提供 `50m`／`80m`／`150m` 三段距離門檻；超出門檻並經 **2.5 秒複測確認**非訊號飄移後立即響起緊急警報。
- **🎙️ 中途溫馨關切 & 免動手多語聲控解除**：
  - 預設每 `1 分鐘` 輕聲口頭提醒查看火候水量（可自訂 `1～60 分鐘` 或關閉）。
  - 濕手不需碰螢幕，直接以目前語言說出關火指令（如中文「**我關火了**」／「**解除警報**」、英文 `Stove off`、日文 `火を止めた` 等）即可停止提醒（內建防自播回音過濾）。

---

## 📖 操作說明（中文版）

### 一、日常看火操作（長輩使用畫面）
1. **步驟 1 — 請問現在要煮什麼？**：點選「🍲 煮湯 / 熱菜（10分）」、「🥘 燉煮 / 滷味（15分）」、「🫖 燒開水（5分）」或「🍳 煎煮 / 炒菜（8分）」。
2. **步驟 2 — 調整煮食的時間**：使用 **`減 1 分`**／**`加 1 分`** 或快速按鈕（`5 / 10 / 15 / 30 分鐘`）調整時間（`1～180 分鐘`）。
3. **步驟 3 — 開始煮食提醒**：
   - 可先按 **「🔊 先聽看看提醒聲音」** 確認手機音量正常。
   - 按下大型橘紅按鈕 **「開始煮食提醒」** 即進入倒數畫面並顯示瓦斯爐開火動畫。
4. **關火解除或延長**：
   - 關好瓦斯爐後，按下綠色大按鈕 **「✅ 我關火了（停止提醒）」**，或直接口頭說出「我關火了」即可解除。
   - 若還需繼續加熱，點選 **「⏱️ ＋5 分鐘」** 即可延長時間。

### 二、家屬／進階設定（點擊右上角 `⚙️ 設定`）
- **🌐 介面與語音語言**：於繁體中文、English、日本語、Bahasa Indonesia、Tiếng Việt 之間一鍵切換。
- **🗣️ 提醒人聲與 AI 語音**：貼上免費或付費 Gemini API Key（僅存於本機瀏覽器）、挑選 30 款 AI 人聲、設定提醒稱呼，支援 **🎙️ 家屬自錄／上傳音檔（台語適用）**、**🔊 提醒音量控制（`10%～100%`）**、連線測試與試聽。
- **📖 圖文操作說明**：首頁下方提供 `📖 圖文操作說明`（含 `V 1.0` 版本標示），含 8 張圖解卡片（涵蓋三步驟開始、暗屏保護、語音關火、GPS 警報、自錄／上傳語音、音量調整、5 國設定與加到主畫面步驟）。
- **🍲 料理情境自訂**：修改 4 張料理卡片的名稱與預設分鐘數（或一鍵重設為預設值）。
- **🛡️ 安全防護規則**：設定離家移動門檻（`50m / 80m / 150m`）、中途關切間隔、語音聲控解除開關，以及自動省電暗屏秒數。
- **🎨 外觀與字體**：自訂 App 標題、切換深色護眼／亮色清晰模式，以及標準大字／特大護眼字體。

*(提示：GPS 定位、語音辨識與螢幕防休眠功能，需於 `https://` 網址或 `http://localhost` 環境下才可獲瀏覽器完整授權。)*

---

## 🛠️ 本機開發與建置

```bash
npm install
npm run dev     # 啟動開發伺服器 (預設連接埠 3001)
npm run build   # 建置正式版靜態檔案至 dist/
npm run preview # 預覽建置成果
```

---

## 📋 更新日誌（Changelog）

👉 完整中英文版本日誌請見 **[CHANGELOG.md](./CHANGELOG.md)**

### V 1.0（2026-12-11）重點更新
- 新增 **🎙️ 家屬自錄提醒語音 / 上傳音檔**（支援錄製台語／客語或上傳 `MP3 / M4A / WAV` 至本機 `IndexedDB`，四大情境最優先播放）。
- 新增 **🔊 提醒音量控制**（`10%～100%` 滑桿與 `25% / 50% / 80% / 100%` 快速鍵，同步控制提示音、AI 語音與系統語音）。
- 首頁下方新增 **`V 1.0`** 版本標示與 **📖 圖文操作說明**（5 國語系 8 張 SVG 圖解彈窗，含自錄／上傳語音與音量控制教學）。
- 平衡首頁三段式卡片佈局、放大按鈕，並將應用程式名稱更新為 **「煮食提醒小幫手」**、主按鈕文字調整為 **「開始煮食提醒」**。
- 完成 **5 國語言全同步**（繁中／英／日／印尼／越南語）與越南語系統 TTS 防逐字拼讀修正。

---

## 🤝 衍生開發與創意署名

本專案秉持免費開源與分享的精神釋出；若這個工具帶給您新的靈感，或您參考本系統進行二次開發、延伸創意與新增功能，誠摯歡迎您在專案說明中標註出處並附上連結，給原創作者一份支持與鼓勵：

> **創意及參考來自 Cody 老爹**  
> 👉 https://github.com/codyxpro/cooking-guard

---

## ⚖️ 開源授權與免責聲明

- 本專案依 [MIT License](./LICENSE) 免費開源分享（**依現狀「AS IS」提供，不附帶任何明示或默示擔保**）。
- 本軟體僅作為居家煮食之**輔助提醒與學習分享工具**，受限於行動裝置作業系統省電策略、瀏覽器背景限制、網路與 GPS 訊號誤差等因素，**無法保證 100% 即時觸發提醒**。使用者應自行承擔使用風險，任何因火災、設備損壞、人身傷害或財產損失所衍生之直接或間接責任，原創作者與貢獻者概不負責。

---

<a id="english-guide"></a>

# 🔥 Cooking Guard (English Guide)

🚀 **Live Demo (Use Directly in Browser)**: **https://codyxpro.github.io/cooking-guard/**  
*(No installation required — open on mobile or desktop browser and optionally Add to Home Screen)*

A lightweight, elder-friendly kitchen safety Progressive Web App (PWA) designed to remind users to check or turn off the stove. It separates the single-screen, large-print daily interface from the family configuration page, supports **5 synchronized languages (UI, voice alerts, and speech recognition)**, features an **animated gas stove**, and offers a **~30% brightness dim mode**. Free, open-source, no account sign-up, and no backend server required.

> ⚠️ **Safety Notice (Secondary Aid Only)**: Locking the phone screen or switching apps may pause browser timers and GPS tracking. Always rely primarily on physical stove auto-shutoff devices, smoke/gas detectors, or dedicated hardware timers.

---

## 🔐 Privacy & API Key Guarantee (Free Tier Supported)

1. **Your Gemini API Key Never Leaves Your Device (100% Local-Only)**:
   - Cooking Guard is a pure client-side web app with **no backend server, no database, and no analytics tracking**.
   - Your Gemini API Key, custom greeting name, and preferences are stored **solely in your own browser's local storage (`localStorage`)** and are **never transmitted to the developer or any third party**.
   - When AI voices are used, speech-synthesis requests go directly from your browser to Google's official Gemini API (subject to Google's Terms of Service and Privacy Policy), and generated clips are cached locally in your browser (`IndexedDB`) to save quota.
2. **Works Great with a Free Gemini API Key**:
   - Obtain a **free-tier Gemini API Key** from [Google AI Studio](https://aistudio.google.com/) and paste it into `⚙️ Settings` to unlock **30 natural Gemini AI voices**.
   - Supports pasting multiple keys (separated by commas or newlines) for automatic fallback rotation.
3. **Also Works With Zero API Key**:
   - Without an API Key, Cooking Guard works immediately out of the box with its built-in **train-style 3-phrase chime + browser system speech synthesis**.

---

## ✨ Key Features

- **🌐 5-Language Support (UI + Voice Alerts + Speech Recognition)**:
  - Auto-detects browser language on first visit and switches cleanly inside `⚙️ Settings` between **繁體中文 (`zh-TW`)**, **English (`en`)**, **日本語 (`ja`)**, **Bahasa Indonesia (`id`)**, and **Tiếng Việt (`vi`)**.
  - Synchronizes UI labels, unmodified default dish presets, AI/system voice scripts, and hands-free voice-dismiss keywords—ideal for both international sharing and multilingual family caregivers.
- **👵 Elder-Friendly Single-Screen UI × Family Settings × Illustrated Guide**:
  - **User View**: Fits cleanly on one mobile screen without scrolling—large typography, high contrast, and a 3-step tap flow (`Choose Dish` → `Adjust Time` → `Start Guard`).
  - **Footer `V 1.0` & Illustrated Guide**: Includes a bottom `V 1.0` badge and **User Guide** dialog with 8 SVG-illustrated step cards (covering custom recording/upload, volume control, and Add-to-Home-Screen walkthroughs).
  - **Family Settings View (`⚙️ Settings`)**: Dedicated settings page accessed from the always-visible pinned header so seniors won't accidentally change advanced options; supports `Large` and `Extra-Large` text sizes.
- **🎙️ Family Voice Recording / Audio Upload & Volume Control (`10% – 100%`)**:
  - Record dialect/family reminders directly or upload `MP3 / M4A / WAV` files to local `IndexedDB` (zero API key required; custom clips take priority over AI/system speech).
  - Adjust **🔊 Reminder Volume** (`10% – 100%` slider + quick presets) uniformly across chimes, Gemini AI speech, and browser TTS.
- **🔥 Animated Gas Stove & ~30% Brightness Dim Mode**:
  - Displays a live animated gas stove burner on both the Start button and the countdown screen.
  - Supports automatic (`5s / 10s / 30s / off`) or manual (`🌙 Dim Screen`) dimming to a pure black backdrop with ~30% HUD brightness plus Wake Lock protection; tapping anywhere wakes the screen cleanly with zero ghosting or accidental button clicks underneath.
- **🔔 Non-Overlapping Chime + Voice Loop**:
  - Waits for the entire spoken reminder to finish plus a 2.2-second quiet gap before repeating the next chime cycle, ensuring voice alerts are never cut off mid-sentence.
- **📍 GPS Leave-Home Alert**:
  - Anchors high-accuracy GPS at start with `50m` / `80m` / `150m` thresholds and a **2.5-second anti-drift re-verification** before sounding the alarm.
- **🎙️ Midway Check-In & Multilingual Hands-Free Voice Dismiss**:
  - Periodic gentle check-in reminders (configurable `1–60` minutes).
  - Hands-free voice dismissal in the active language (e.g., `"Stove off"`, `"我關火了"`, `"火を止めた"`, `"Kompor mati"`, `"Đã tắt bếp"`) with built-in echo filtering.

---

## 📖 Quick Usage Guide

1. **Choose Task**: Tap one of the 4 preset cooking cards (e.g., `Soup / Reheat`, `Stew / Braise`, `Boil Water`, `Pan-Fry / Stir-Fry`).
2. **Adjust Duration**: Use **`- 1 min` / `+ 1 min`** or quick preset buttons (`5 / 10 / 15 / 30 min`) between `1` and `180` minutes.
3. **Start Guard**: Optionally tap **🔊 Test Reminder Sound** to check volume, then tap the large **Start Stove Guard** button.
4. **Stop or Extend**: Once the stove is off, tap **✅ Stove Is Off (Stop Alert)** (or speak the voice-dismiss phrase), or tap **⏱️ + 5 min** to extend cooking time.
5. **Family Configuration**: Tap **`⚙️ Settings`** in the top-right corner to switch languages, add a free or paid Gemini API Key (stored locally on your device only), pick from 30 AI voices, record or upload custom family audio clips, adjust reminder volume (`10%–100%`), set a greeting name, customize task presets, configure GPS sensitivity, and adjust theme/font size.

> Note: Browser Geolocation, Web Speech Recognition, and Screen Wake Lock require HTTPS (or `http://localhost`).

---

## 🛠️ Local Development & Build

```bash
npm install
npm run dev     # Start Vite dev server (port 3001)
npm run build   # Build production bundle to dist/
npm run preview # Preview production build
```

---

## 📋 Changelog (`V 1.0` — `2026-12-11`)

See **[CHANGELOG.md](./CHANGELOG.md)** for full details.
- Added **🎙️ Family Voice Recording & Audio Upload** (4 local IndexedDB slots prioritizing dialect/custom speech).
- Added **🔊 Reminder Volume Control** (`10% – 100%` across chimes, Gemini AI voice, and system TTS).
- Added **`V 1.0`** footer badge & 5-language **📖 Illustrated User Guide** (`<dialog>` with 8 SVG cards including custom voice & volume control).
- Balanced 3-card home layout with enlarged buttons and updated CTA label; added 5-language i18n and Vietnamese TTS fallback protection.

---

## 🤝 Inspiration & Attribution

This project is shared freely to help families and inspire fellow builders. If this system sparks new ideas or you build derivatives, forks, or additional features upon it, we warmly appreciate a credit in your documentation with a link back:

> **Idea & reference from Cody 老爹 (Daddy Cody)**  
> 👉 https://github.com/codyxpro/cooking-guard

---

## ⚖️ License & Disclaimer

- Released for free under the [MIT License](./LICENSE) (**provided "AS IS", without warranty of any kind**).
- This software is a **secondary convenience aid and open-source educational project only**. Due to mobile OS battery management, browser background suspension, network conditions, and GPS inaccuracy, timely alerts cannot be guaranteed. Users assume all risks, and the authors/contributors shall not be liable for any fire, injury, property damage, or other loss arising from use of this software.
