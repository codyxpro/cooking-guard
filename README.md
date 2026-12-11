# 🔥 煮食看火守護 (Cooking Guard)

> **繁體中文說明** | **[English Guide](#english-guide)**

專為**長輩與居家廚房**設計的輕量化 PWA 看火提醒工具。操作直覺大字、使用介面與家屬設定完全分離，不須註冊帳號即可在手機或電腦瀏覽器使用，亦可加入手機主畫面（PWA）單獨部署運作。

> ⚠️ **居家安全提醒（僅作輔助第二道防線）**：瀏覽器在按下電源鍵鎖屏或切換其他 App 時，可能會暫停倒數計時或 GPS 定位；瓦斯安全務必仍以**爐具自動熄火裝置或實體定時器**為主。

---

## ✨ 核心功能（中文版）

- **長輩友善使用介面 × 家屬設定分離**：
  - **使用介面**：大字體、高對比、免打字的三步驟單頁流程（選料理 → 微調時間 → 按下大按鈕開始看火）。
  - **家屬設定介面**：點擊右上角 `⚙️ 設定` 即可調整進階選項，避免長輩日常使用誤觸複雜開關；支援「標準大字」與「特大護眼字體」切換。
- **動態瓦斯爐開火動畫 & 約 30% 低亮度省電暗屏**：
  - 倒數期間即時顯示動態瓦斯爐開火動畫與超大剩餘時間。
  - 支援自動延遲（`5秒 / 10秒 / 30秒 / 關閉`）或手動點擊 `🌙 螢幕變暗`，以純黑底色搭配約 30% 低眩光亮度顯示倒數與爐火，並啟用螢幕防休眠（Wake Lock）；輕觸任意處即可恢復亮度。
- **雙重提示音＋人聲守護（免 API Key 也可運作）**：
  - **免 API Key 模式**：使用 Web Audio 合成之「高鐵啟程三連提示音」搭配瀏覽器中文語音（優先挑選自然人聲）。
  - **Gemini AI 人聲模式**：於設定頁填入 Google Gemini API Key（支援逗號或換行貼上多組 Key 自動輪替備援，並使用 IndexedDB 本機快取），即可解鎖 **30 款 Gemini AI 原生人聲** 與自訂提醒稱呼（例：`媽媽`、`阿嬤`）。
  - **完整播畢再循環**：警報響起時會等整段語音完全唸完並間隔 2.2 秒後才重複下一輪，避免音樂打斷語音。
- **GPS 離家移動警示（防飄移複測）**：
  - 開火時記錄高精 GPS 基準點，提供 `50m`／`80m`／`150m` 三段距離門檻；超出門檻並經 **2.5 秒複測確認**非訊號飄移後立即發出緊急提醒。
- **中途溫馨關切 & 免動手語音解除**：
  - 預設每 `1 分鐘` 輕聲口頭提醒查看火候水量（可自訂 `1～60 分鐘` 或關閉）。
  - 濕手不需碰螢幕，直接說出「**我關火了**」、「**已關火**」、「**煮好了**」或「**解除警報**」即可停止提醒（內建播報回音過濾）。

---

## 📖 操作說明（中文版）

### 一、日常看火操作（長輩使用畫面）
1. **步驟 1 — 選擇料理**：點選「🍲 煮湯 / 熱菜（10分）」、「🥘 燉煮 / 滷味（15分）」、「🫖 燒開水（5分）」或「🍳 煎煮 / 炒菜（8分）」。
2. **步驟 2 — 調整煮食的時間**：使用 **`減 1 分`**／**`加 1 分`** 或快速按鈕（`5 / 10 / 15 / 30 分鐘`）調整時間（`1～180 分鐘`）。
3. **步驟 3 — 開始看火提醒**：
   - 可先按 **「🔊 先聽看看提醒聲音」** 確認手機音量正常。
   - 按下大型橘紅按鈕 **「開始看火提醒」** 即進入倒數畫面並顯示瓦斯爐動畫。
4. **關火解除或延長**：
   - 關好瓦斯爐後，按下綠色大按鈕 **「✅ 我關火了（停止提醒）」**，或直接口頭說出「我關火了」即可解除。
   - 若還需繼續加熱，點選 **「⏱️ ＋5 分鐘」** 即可延長時間。

### 二、家屬／進階設定（點擊右上角 `⚙️ 設定`）
- **提醒人聲與 AI 語音**：貼上 Gemini API Key（僅儲存於該裝置瀏覽器本機）、挑選 30 款 AI 人聲、設定稱呼，並可測試連線與試聽。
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

<a id="english-guide"></a>

# 🔥 Cooking Guard (English Guide)

A lightweight, elder-friendly kitchen safety Progressive Web App (PWA) designed to remind users to check or turn off the stove. It separates the ultra-simple daily user interface from the family/system settings page and works out of the box with no backend or sign-up required.

> ⚠️ **Safety Notice (Secondary Aid Only)**: Locking the phone screen or switching apps may pause browser timers and GPS tracking. Always rely primarily on physical stove auto-shutoff devices or dedicated hardware timers.

---

## ✨ Key Features

- **Elder-Friendly UI & Separated Settings**:
  - **User View**: Large typography, high contrast, and a single-screen 3-step flow (`Choose Dish` → `Adjust Minutes` → `Start Guard`) with no tiny keyboard inputs.
  - **Family Settings View (`⚙️ 設定`)**: Separated into its own page so seniors will not accidentally toggle advanced options; includes `Large` and `Extra-Large` typography options.
- **Animated Gas Stove & ~30% Brightness Dim Mode**:
  - Displays a live animated gas stove burner during countdown.
  - Supports automatic (`5s / 10s / 30s / off`) or manual (`🌙 螢幕變暗`) screen dimming to a pure black backdrop with ~30% HUD brightness plus Wake Lock protection; tap anywhere to wake without triggering buttons underneath.
- **Dual Chime + Voice Alerts (Works Without an API Key)**:
  - **No-Key Mode**: Synthesizes a 3-phrase THSR-inspired departure chime via Web Audio API paired with browser Chinese speech synthesis (prioritizing Natural/Online `zh-TW` voices).
  - **Gemini AI Voice Mode**: Enter one or more Google Gemini API Keys in Settings (with automatic key rotation, multi-model fallback, and local IndexedDB audio caching) to unlock **30 Gemini AI voices** and custom greeting names.
  - **Non-Overlapping Alarm Loop**: Waits for the entire spoken reminder to finish plus a 2.2-second quiet gap before repeating the chime.
- **GPS Leave-Home Alert**:
  - Anchors high-accuracy GPS at start with `50m` / `80m` / `150m` thresholds and a **2.5-second anti-drift re-verification** before triggering the emergency alarm.
- **Midway Check-In & Hands-Free Voice Dismiss**:
  - Gentle periodic check-in reminders (configurable `1–60` minutes).
  - Hands-free `zh-TW` voice dismissal (e.g., `"我關火了"`, `"煮好了"`, `"解除警報"`) with echo filtering.

---

## 📖 Quick Usage Guide

1. **Choose Task**: Tap one of the 4 preset cooking cards (`煮湯 / 熱菜`, `燉煮 / 滷味`, `燒開水`, `煎煮 / 炒菜`).
2. **Adjust Duration**: Use **`減 1 分` / `加 1 分`** or quick preset pills (`5 / 10 / 15 / 30 分鐘`) between `1` and `180` minutes.
3. **Start Guard**: Optionally tap **🔊 先聽看看提醒聲音** to verify device volume, then tap the large **開始看火提醒** button.
4. **Stop or Extend**: Once the stove is off, tap **✅ 我關火了（停止提醒）** (or say `"我關火了"`), or tap **⏱️ ＋5 分鐘** to extend cooking time.
5. **Family Configuration**: Tap **`⚙️ 設定`** in the top-right corner to configure Gemini API Keys (stored locally in the browser), AI voice selection, greeting name, preset tasks, GPS sensitivity, and display preferences.

> Note: Browser Geolocation, Web Speech Recognition, and Screen Wake Lock require HTTPS (or `http://localhost`).

---

## 🛠️ Local Development & Build

```bash
npm install
npm run dev     # Start Vite dev server (port 3001)
npm run build   # Build production bundle to dist/
npm run preview # Preview production build
```
