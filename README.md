# 🔥 煮食看火守護 (Cooking Guard)

> **繁體中文說明** | **[English Guide](#english-guide)**

專為**長輩與居家廚房**設計的輕量化 PWA 看火提醒工具。採用「長輩極簡大字使用介面」與「家屬系統設定介面」分離設計，免費開源分享、不須註冊帳號、免後端伺服器，打開手機或電腦瀏覽器即可使用，亦可加入手機主畫面（PWA）單獨運作。

> ⚠️ **居家安全重要提醒（僅作輔助第二道防線）**：瀏覽器在按下電源鍵鎖屏或切換其他 App 時，可能會暫停倒數計時或 GPS 定位；瓦斯安全務必仍以**爐具自動熄火裝置、煙霧／瓦斯偵測器或實體定時器**為主。

---

## 🔐 隱私保證與 API Key 使用說明（可免費使用）

1. **絕不回傳您的 Gemini API Key（純本機運作）**：
   - 本工具為純前端應用，**沒有任何後端伺服器、資料庫或追蹤統計程式**。
   - 您填入的 Gemini API Key、提醒稱呼與個人偏好設定，**僅儲存在您自己手機／電腦瀏覽器的本機空間（`localStorage`）**，**絕對不會回傳給開發者或任何第三方伺服器**。
   - 當啟用 AI 語音時，語音合成文字會由您的瀏覽器直接傳送至 Google 官方 Gemini API（適用 Google 官方服務條款與隱私權政策），產生的語音則快取於您的瀏覽器本機（`IndexedDB`）以減少重複呼叫。
2. **完全支援免費版 Gemini API Key（免付費也能體驗 30 款真人聲線）**：
   - 可前往 [Google AI Studio](https://aistudio.google.com/) 免費申請一組 **Gemini API Key** 填入本工具的 `⚙️ 設定` 中即可啟用 **30 款 Gemini AI 真人語音**。
   - 支援一次貼上多組免費 API Key（以逗號或換行分隔），當其中一組達到頻率限制或異常時會自動輪替備援。
3. **不填 API Key 也能正常防護**：
   - 若不想申請 Key，免填任何金鑰即可直接使用「**列車風格三連提示音＋瀏覽器中文語音**」雙重防護。

---

## ✨ 核心功能（中文版）

- **多國語言介面與語音同步（5 語系支援）**：
  - 於 `⚙️ 設定` 最上方支援切換 **繁體中文、English、日本語、Bahasa Indonesia、Tiếng Việt**（初次開啟自動偵測瀏覽器語系），介面文字、預設料理名稱、語音播報台詞與語音解除關鍵字同步切換，方便跨國分享與外籍看護協助照護。
- **長輩友善使用介面 × 家屬設定分離**：
  - **使用介面**：大字體、高對比、免打字的三步驟單頁流程（選料理 → 調整煮食時間 → 按下大按鈕開始看火）。
  - **家屬設定介面**：點擊右上角 `⚙️ 設定` 即可進入獨立設定頁調整進階選項，避免長輩日常操作誤觸；支援「標準大字」與「特大護眼字體」切換。
- **動態瓦斯爐開火動畫 & 約 30% 低亮度省電暗屏**：
  - 倒數期間即時顯示動態瓦斯爐開火動畫與超大剩餘時間。
  - 支援自動延遲（`5秒 / 10秒 / 30秒 / 關閉`）或手動點擊 `🌙 螢幕變暗`，以純黑底色搭配約 30% 低眩光亮度顯示倒數與爐火，並啟用螢幕防休眠（Wake Lock）；輕觸螢幕任意處即可恢復正常亮度（且不會誤觸底層按鈕）。
- **雙重提示音＋人聲守護 & 完整播畢再循環**：
  - 到時或異常移動時，先響起清脆的列車風格三連提示音，接著播報語音提醒（可自訂稱呼如 `媽媽`、`阿嬤`）。
  - 警報循環會等**整段語音完全唸完後再靜音間隔 2.2 秒**才進入下一輪，絕不截斷語音。
- **GPS 離家移動警示（2.5 秒防飄移複測）**：
  - 開火時記錄高精 GPS 基準點，提供 `50m`／`80m`／`150m` 三段距離門檻；超出門檻並經 **2.5 秒複測確認**非訊號飄移後立即響起緊急警報。
- **中途溫馨關切 & 免動手語音解除**：
  - 預設每 `1 分鐘` 輕聲口頭提醒查看火候水量（可自訂 `1～60 分鐘` 或關閉）。
  - 濕手不需碰螢幕，直接說出「**我關火了**」、「**已關火**」、「**煮好了**」或「**解除警報**」即可停止提醒（內建播報回音過濾）。

---

## 📖 操作說明（中文版）

### 一、日常看火操作（長輩使用畫面）
1. **步驟 1 — 請問現在要煮什麼？**：點選「🍲 煮湯 / 熱菜（10分）」、「🥘 燉煮 / 滷味（15分）」、「🫖 燒開水（5分）」或「🍳 煎煮 / 炒菜（8分）」。
2. **步驟 2 — 調整煮食的時間**：使用 **`減 1 分`**／**`加 1 分`** 或快速按鈕（`5 / 10 / 15 / 30 分鐘`）調整時間（`1～180 分鐘`）。
3. **步驟 3 — 開始看火提醒**：
   - 可先按 **「🔊 先聽看看提醒聲音」** 確認手機音量正常。
   - 按下大型橘紅按鈕 **「開始看火提醒」** 即進入倒數畫面並顯示瓦斯爐開火動畫。
4. **關火解除或延長**：
   - 關好瓦斯爐後，按下綠色大按鈕 **「✅ 我關火了（停止提醒）」**，或直接口頭說出「我關火了」即可解除。
   - 若還需繼續加熱，點選 **「⏱️ ＋5 分鐘」** 即可延長時間。

### 二、家屬／進階設定（點擊右上角 `⚙️ 設定`）
- **提醒人聲與 AI 語音**：貼上免費或付費 Gemini API Key（僅存於本機瀏覽器）、挑選 30 款 AI 人聲、設定提醒稱呼，並可測試連線與試聽。
- **料理情境自訂**：修改 4 張料理卡片的名稱與預設分鐘數。
- **安全防護規則**：設定離家移動門檻（`50m / 80m / 150m`）、中途關切間隔、語音聲控解除開關，以及自動省電暗屏秒數。
- **外觀與字體**：自訂 App 標題、切換深色護眼／亮色清晰模式，以及標準大字／特大護眼字體。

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

## ⚖️ 開源授權與免責聲明

- 本專案依 [MIT License](./LICENSE) 免費開源分享（**依現狀「AS IS」提供，不附帶任何明示或默示擔保**）。
- 本軟體僅作為居家煮食之**輔助提醒與學習分享工具**，受限於行動裝置作業系統省電策略、瀏覽器背景限制、網路與 GPS 訊號誤差等因素，**無法保證 100% 即時觸發提醒**。使用者應自行承擔使用風險，任何因火災、設備損壞、人身傷害或財產損失所衍生之直接或間接責任，原創作者與貢獻者概不負責。

---

<a id="english-guide"></a>

# 🔥 Cooking Guard (English Guide)

A lightweight, elder-friendly kitchen safety Progressive Web App (PWA) designed to remind users to check or turn off the stove. It cleanly separates the large-print daily interface from the family configuration page, requires no sign-up or backend server, and can be installed directly onto a phone's home screen.

> ⚠️ **Safety Notice (Secondary Aid Only)**: Locking the phone screen or switching apps may pause browser timers and GPS tracking. Always rely primarily on physical stove auto-shutoff devices, smoke/gas detectors, or dedicated hardware timers.

---

## 🔐 Privacy & API Key Guarantee (Free Tier Supported)

1. **Your Gemini API Key Never Leaves Your Device (100% Local-Only)**:
   - Cooking Guard is a pure client-side web app with **no backend server, no database, and no analytics tracking**.
   - Your Gemini API Key, custom greeting name, and preferences are stored **solely in your own browser's local storage (`localStorage`)** and are **never transmitted to the developer or any third party**.
   - When AI voices are used, speech-synthesis requests go directly from your browser to Google's official Gemini API (subject to Google's Terms of Service and Privacy Policy), and generated clips are cached locally in your browser (`IndexedDB`) to save quota.
2. **Works Great with a Free Gemini API Key**:
   - You can obtain a **free-tier Gemini API Key** from [Google AI Studio](https://aistudio.google.com/) and paste it into `⚙️ 設定` (Settings) to unlock **30 natural Gemini AI voices**.
   - Supports pasting multiple keys (separated by commas or newlines) for automatic fallback rotation.
3. **Also Works With Zero API Key**:
   - If you prefer not to use an API Key, Cooking Guard works immediately out of the box with its built-in **train-style 3-phrase chime + browser Chinese speech synthesis**.

---

## ✨ Key Features

- **5-Language Support (UI + Voice + Speech Recognition)**:
  - Switch between **Traditional Chinese (`zh-TW`), English (`en`), Japanese (`ja`), Indonesian (`id`), and Vietnamese (`vi`)** inside `⚙️ 設定` (auto-detected on first visit). Synchronizes UI text, default dish presets, spoken reminders, and voice-dismiss keywords.
- **Elder-Friendly UI & Separated Family Settings**:
  - **User View**: Large typography, high contrast, and a single-screen 3-step flow (`Choose Dish` → `Adjust Time` → `Start Guard`) without needing a tiny on-screen keyboard.
  - **Family Settings View (`⚙️ 設定`)**: Dedicated settings page so seniors won't accidentally change advanced options; supports `Large` and `Extra-Large` text modes.
- **Animated Gas Stove & ~30% Brightness Dim Mode**:
  - Shows a live animated gas stove burner during countdown.
  - Supports automatic (`5s / 10s / 30s / off`) or manual (`🌙 螢幕變暗`) dimming to a pure black backdrop with ~30% HUD brightness plus Wake Lock protection; tapping anywhere wakes the screen without triggering buttons underneath.
- **Non-Overlapping Chime + Voice Alerts**:
  - Waits for the entire spoken reminder to finish plus a 2.2-second quiet gap before repeating the next chime cycle, ensuring voice alerts are never cut off mid-sentence.
- **GPS Leave-Home Alert**:
  - Anchors high-accuracy GPS at start with `50m` / `80m` / `150m` thresholds and a **2.5-second anti-drift re-verification** before sounding the alarm.
- **Midway Check-In & Hands-Free Voice Dismiss**:
  - Periodic gentle check-in reminders (configurable `1–60` minutes).
  - Hands-free `zh-TW` voice dismissal (e.g., `"我關火了"`, `"煮好了"`, `"解除警報"`) with built-in echo filtering.

---

## 📖 Quick Usage Guide

1. **Choose Task**: Tap one of the 4 preset cooking cards (`煮湯 / 熱菜`, `燉煮 / 滷味`, `燒開水`, `煎煮 / 炒菜`).
2. **Adjust Duration**: Use **`減 1 分` / `加 1 分`** or quick preset pills (`5 / 10 / 15 / 30 分鐘`) between `1` and `180` minutes.
3. **Start Guard**: Optionally tap **🔊 先聽看看提醒聲音** to test volume, then tap the large **開始看火提醒** button.
4. **Stop or Extend**: Once the stove is off, tap **✅ 我關火了（停止提醒）** (or say `"我關火了"`), or tap **⏱️ ＋5 分鐘** to extend cooking time.
5. **Family Configuration**: Tap **`⚙️ 設定`** in the top-right corner to add a free or paid Gemini API Key (stored locally on your device only), pick from 30 AI voices, set a greeting name, customize task presets, configure GPS sensitivity, and adjust display preferences.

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

## ⚖️ License & Disclaimer

- Released for free under the [MIT License](./LICENSE) (**provided "AS IS", without warranty of any kind**).
- This software is a **secondary convenience aid and open-source educational project only**. Due to mobile OS battery management, browser background suspension, network conditions, and GPS inaccuracy, timely alerts cannot be guaranteed. Users assume all risks, and the authors/contributors shall not be liable for any fire, injury, property damage, or other loss arising from use of this software.
