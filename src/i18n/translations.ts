export type AppLanguage = 'zh-TW' | 'en' | 'ja' | 'id' | 'vi';

export const LANGUAGE_OPTIONS: Array<{
  code: AppLanguage;
  nativeLabel: string;
  flag: string;
  bcp47: string;
  speechRecognitionLang: string;
}> = [
  { code: 'zh-TW', nativeLabel: '繁體中文', flag: '🇹🇼', bcp47: 'zh-TW', speechRecognitionLang: 'zh-TW' },
  { code: 'en', nativeLabel: 'English', flag: '🇺🇸', bcp47: 'en', speechRecognitionLang: 'en-US' },
  { code: 'ja', nativeLabel: '日本語', flag: '🇯🇵', bcp47: 'ja', speechRecognitionLang: 'ja-JP' },
  { code: 'id', nativeLabel: 'Bahasa Indonesia', flag: '🇮🇩', bcp47: 'id', speechRecognitionLang: 'id-ID' },
  { code: 'vi', nativeLabel: 'Tiếng Việt', flag: '🇻🇳', bcp47: 'vi', speechRecognitionLang: 'vi-VN' },
];

export const VALID_LANGUAGES = new Set<AppLanguage>(['zh-TW', 'en', 'ja', 'id', 'vi']);

export const detectDefaultLanguage = (): AppLanguage => {
  if (typeof navigator === 'undefined') return 'zh-TW';
  const langs = [...(navigator.languages || []), navigator.language || ''].map((l) => l.toLowerCase());
  for (const lang of langs) {
    if (lang.startsWith('zh')) return 'zh-TW';
    if (lang.startsWith('ja')) return 'ja';
    if (lang.startsWith('id') || lang.startsWith('in')) return 'id';
    if (lang.startsWith('vi')) return 'vi';
    if (lang.startsWith('en')) return 'en';
  }
  return 'zh-TW';
};

export const getLanguageMeta = (code: AppLanguage) =>
  LANGUAGE_OPTIONS.find((opt) => opt.code === code) || LANGUAGE_OPTIONS[0];

export interface TranslationBundle {
  defaultAppName: string;
  presets: {
    soup: string;
    stew: string;
    boil: string;
    fry: string;
  };
  distanceOptions: {
    50: { label: string; desc: string };
    80: { label: string; desc: string };
    150: { label: string; desc: string };
  };
  voicePicker: {
    featured: string;
    all: (count: number) => string;
    female: (count: number) => string;
    male: (count: number) => string;
    genderFemale: string;
    genderMale: string;
  };
  home: {
    settingsBtn: string;
    settingsBtnAria: string;
    step1Title: string;
    selectedBadge: (mins: number) => string;
    minutesUnit: string;
    step2Title: string;
    minusOneMin: string;
    minusOneMinAria: string;
    plusOneMin: string;
    plusOneMinAria: string;
    presetMinLabel: (mins: number) => string;
    startTitle: string;
    startCountdown: (mins: number) => string;
    previewLoading: string;
    previewBtn: string;
    voiceSystemTag: string;
    voiceCustomTag: string;
    keepScreenTipPrefix: string;
    keepScreenTipStrong: string;
    keepScreenTipSuffix: string;
    runningBadge: (icon: string, label: string) => string;
    elapsedLabel: (time: string) => string;
    remainingLabel: string;
    pauseVoice: string;
    resumeVoice: string;
    gpsOffNotice: (meters: number) => string;
    stopBtn: string;
    extend5Btn: string;
    dimBtn: string;
    flameActiveLabel: string;
    guideBtn: string;
    guideBtnAria: string;
  };
  guide: {
    title: string;
    subtitle: string;
    closeAria: string;
    closeBtn: string;
    steps: Array<{
      badge: string;
      title: string;
      summary: string;
      bullets: string[];
      tip?: string;
    }>;
    safetyTitle: string;
    safetyBody: string;
  };
  dimOverlay: {
    ariaWake: string;
    statusLabel: (taskLabel: string) => string;
    subtitle: string;
    wakeHint: string;
  };
  alarm: {
    dialogAria: string;
    movedTitle: (meters: number) => string;
    timeoutTitle: string;
    movedBody: (taskLabel: string) => string;
    timeoutBody: (taskLabel: string, elapsed: string) => string;
    stopBtn: string;
    voiceReadyFallback: string;
    extendBtn: string;
  };
  settings: {
    backBtn: string;
    title: string;
    languageSectionTitle: string;
    languageHint: string;
    missingSystemVoiceHint: string;
    voiceSectionTitle: string;
    voiceBadgeAi: string;
    voiceBadgeSystem: string;
    noKeyTitle: string;
    noKeyDesc: string;
    hasKeyDesc: (count: number, voiceText: string, fromEnv: boolean) => string;
    envSuffix: string;
    apiKeyLabel: string;
    apiKeyPlaceholder: string;
    hideKeyAria: string;
    showKeyAria: string;
    clearKeyAria: string;
    liveModelLabel: string;
    testConnBtn: string;
    testingConnBtn: string;
    switchModelBtn: (model: string) => string;
    switchedModelMsg: (model: string) => string;
    pickVoiceTitle: string;
    currentVoiceLabel: (voiceText: string) => string;
    callerLabel: string;
    callerPlaceholder: string;
    noCallerBtn: string;
    previewVoiceBtn: string;
    previewingVoiceBtn: string;
    volumeTitle: string;
    volumeDesc: string;
    volumeSliderAria: string;
    volumePresets: {
      25: string;
      50: string;
      80: string;
      100: string;
    };
    presetsSectionTitle: string;
    resetPresetsBtn: string;
    minShort: string;
    safetySectionTitle: string;
    gpsTitle: (meters: number) => string;
    gpsDesc: string;
    midwayTitle: (mins: number) => string;
    midwayDesc: string;
    customIntervalLabel: string;
    minutesRangeLabel: string;
    voiceDismissTitle: string;
    voiceDismissDescSupported: string;
    voiceDismissDescUnsupported: string;
    autoDimTitle: string;
    autoDimOff: string;
    autoDimSec: (sec: number) => string;
    appearanceSectionTitle: string;
    appNameLabel: string;
    themeLabel: string;
    themeDark: string;
    themeLight: string;
    textSizeLabel: string;
    textSizeLarge: string;
    textSizeXLarge: string;
    doneBtn: string;
    customVoice: {
      title: string;
      badgeCount: (count: number) => string;
      desc: string;
      recordNotSupported: string;
      recordBtn: string;
      stopRecordBtn: (sec: number) => string;
      uploadBtn: string;
      previewBtn: string;
      deleteBtn: string;
      statusRecorded: (sec: string) => string;
      statusUploaded: (name: string, sec: string) => string;
      statusEmpty: string;
      savedNotice: (slotTitle: string) => string;
      micDeniedError: string;
      fileTooLargeError: string;
      invalidAudioError: string;
      saveFailedError: string;
      slots: {
        timeout: { title: string; hint: string };
        moved: { title: string; hint: string };
        midway: { title: string; hint: string };
        dismiss: { title: string; hint: string };
      };
    };
  };
  runtime: {
    voiceUnsupported: string;
    voiceListening: string;
    voiceHeard: (snippet: string) => string;
    voiceMicDenied: string;
    voiceStartFailed: string;
    voicePaused: string;
    voiceNoKeyMode: string;
    voiceLoading: (voiceLabel: string) => string;
    voiceLoaded: (voiceLabel: string) => string;
    voiceLoadingProgress: (voiceLabel: string, loaded: number, total: number) => string;
    voiceNoKeyDouble: string;
    voiceNoSystemVoice: string;
    voiceErrorFallback: (hint: string) => string;
    previewPreparing: string;
    previewAudioBlocked: string;
    previewNoKeyDone: string;
    previewNoSystemVoice: string;
    previewAiFailed: (hint: string) => string;
    previewCachedDone: (voiceLabel: string) => string;
    previewPlayingDone: (voiceLabel: string) => string;
    previewError: string;
    voiceCustomLoaded: string;
    previewCustomDone: string;
    gpsOff: string;
    gpsUnsupported: string;
    gpsAcquiring: string;
    gpsPermissionDenied: string;
    gpsWeakSignal: string;
    gpsLocked: (acc: number, threshold: number) => string;
    gpsCoarse: (acc: number) => string;
    gpsSuspectMove: (dist: number) => string;
    gpsVerifyWeak: (threshold: number) => string;
    gpsConfirmedMoved: (dist: number) => string;
    gpsDriftCleared: (threshold: number) => string;
    gpsGuardActive: (dist: number, threshold: number) => string;
    dismissedByVoice: (spoken: string) => string;
    dismissedByButton: string;
    liveNeedKey: string;
    liveSuccess: (keyTag: string, model: string) => string;
    liveFallbackFound: (model: string, reason: string, keyTag: string, fallback: string) => string;
    liveAllFailed: (model: string, count: number, reason: string) => string;
    liveTimeout: string;
    liveInitFailed: string;
    liveWsClosed: (code: number) => string;
  };
  voicePrompts: {
    systemInstruction: string;
    readPrompt: (text: string) => string;
    ttsPrompt: (text: string) => string;
    timeoutScript: (greeting: string, taskLabel: string) => string;
    movedScript: (greeting: string) => string;
    movedAlarmText: (greeting: string, meters: number) => string;
    timeoutAlarmText: (greeting: string, taskLabel: string) => string;
    midwayScript: (greeting: string, taskLabel: string) => string;
    midwayFallbackText: (greeting: string, taskLabel: string, mins: number) => string;
    dismissScript: (greeting: string) => string;
    previewScript: (greeting: string) => string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, TranslationBundle> = {
  'zh-TW': {
    defaultAppName: '煮食提醒小幫手',
    presets: {
      soup: '煮湯 / 熱菜',
      stew: '燉煮 / 滷味',
      boil: '燒開水',
      fry: '煎煮 / 炒菜',
    },
    distanceOptions: {
      50: { label: '🎯 50m 高靈敏', desc: '透天 / 出門即警示' },
      80: { label: '🏠 80m 標準 (預設)', desc: '公寓大樓防飄移' },
      150: { label: '🛡️ 150m 抗干擾', desc: '訊號差環境防誤報' },
    },
    voicePicker: {
      featured: '🌟 精選推薦',
      all: (count) => `全部 (${count})`,
      female: (count) => `👩 女聲 (${count})`,
      male: (count) => `👨 男聲 (${count})`,
      genderFemale: '女聲',
      genderMale: '男聲',
    },
    home: {
      settingsBtn: '設定',
      settingsBtnAria: '開啟家屬與系統設定',
      step1Title: '請問現在要煮什麼？',
      selectedBadge: (mins) => `✓ ${mins} 分鐘`,
      minutesUnit: '分鐘',
      step2Title: '調整煮食的時間',
      minusOneMin: '減 1 分',
      minusOneMinAria: '減少 1 分鐘',
      plusOneMin: '加 1 分',
      plusOneMinAria: '增加 1 分鐘',
      presetMinLabel: (mins) => `${mins} 分鐘`,
      startTitle: '開始煮食提醒',
      startCountdown: (mins) => `🔥 倒數 ${mins} 分鐘`,
      previewLoading: '⏳ 正在載入聲音...',
      previewBtn: '🔊 先聽看看提醒聲音',
      voiceSystemTag: '系統語音',
      voiceCustomTag: '🎙️ 家屬自錄語音',
      keepScreenTipPrefix: '💡 開始後請',
      keepScreenTipStrong: '勿按電源鍵鎖屏',
      keepScreenTipSuffix: '（螢幕會自動暗屏省電）',
      runningBadge: (icon, label) => `${icon} ${label}・看火中`,
      elapsedLabel: (time) => `已開火 ${time}`,
      remainingLabel: '距離提醒還有',
      pauseVoice: '暫停語音',
      resumeVoice: '開啟語音',
      gpsOffNotice: (meters) => `📍 離家偵測已關閉（可至設定開啟 ≥ ${meters} 公尺防護）`,
      stopBtn: '✅ 我關火了（停止提醒）',
      extend5Btn: '⏱️ ＋5 分鐘',
      dimBtn: '🌙 螢幕變暗',
      flameActiveLabel: '開火中',
      guideBtn: '圖文操作說明',
      guideBtnAria: '開啟圖文並茂的操作說明',
    },
    guide: {
      title: '圖文操作說明',
      subtitle: '專為長輩與家人設計，三步驟輕鬆使用煮食提醒小幫手',
      closeAria: '關閉操作說明',
      closeBtn: '我知道了，開始使用',
      steps: [
        {
          badge: '圖解 1',
          title: '三步驟快速開始煮食守護',
          summary: '首頁只有三大區塊，大按鈕好按不易誤觸：',
          bullets: [
            '步驟 1：點選料理項目（煮湯/熱菜、燉煮/滷味、燒開水、煎煮/炒菜）。',
            '步驟 2：用「減 1 分／加 1 分」或快速分鐘鍵調整時間（1～180 分鐘）。',
            '步驟 3：按下橘紅色大型「開始煮食提醒」按鈕，馬上啟動瓦斯爐動畫與倒數。',
          ],
          tip: '提示：啟動前可先點「🔊 先聽看看提醒聲音」確認手機音量是否夠大聲。',
        },
        {
          badge: '圖解 2',
          title: '動態瓦斯爐 ＆ 省電護眼暗屏',
          summary: '倒數開始後會顯示瓦斯爐藍橘爐火動畫與剩餘時間：',
          bullets: [
            '自動或手動「🌙 螢幕變暗」會把畫面調暗至約 30% 亮度，不刺眼又省電。',
            '畫面會自動啟用防休眠，請勿按下手機側邊電源鍵鎖定螢幕，避免瀏覽器暫停計時。',
            '暗屏期間輕觸螢幕任一處，即可立刻恢復正常亮度操作按鈕。',
          ],
        },
        {
          badge: '圖解 3',
          title: '雙重語音提醒 ＆ 開口免動手關火',
          summary: '煮食時間到或離家過遠時，系統會發出強烈提醒：',
          bullets: [
            '先播放清脆三連提示音，接著完整唸出溫馨人聲提醒，播畢才進入下一輪循環。',
            '關火後請按綠色大按鈕「✅ 我已關閉瓦斯爐（停止提醒）」。',
            '若雙手濕濕的不方便碰螢幕，可直接說「我關火了」或「解除警報」自動停止。',
          ],
        },
        {
          badge: '圖解 4',
          title: 'GPS 離家忘火緊急警報',
          summary: '防止臨時出門拿包裹或散步卻忘了廚房還在開火：',
          bullets: [
            '按下「開始煮食提醒」時，會記錄家中廚房的高精度 GPS 基準點。',
            '若帶著手機離開超過設定距離（預設 80m，可選 50m / 80m / 150m），經 2.5 秒複測確認非訊號飄移後立即急響警報。',
          ],
        },
        {
          badge: '圖解 5',
          title: '🎙️ 家屬自錄台語／家人語音 ＆ 上傳音檔',
          summary: '打開「⚙️ 設定」即可幫長輩準備最親切的台語或家人提醒（免 Key 純本機）：',
          bullets: [
            '提供「時間到、離家忘火、中途關切、關火道別」4 段獨立情境，附台語詞建議。',
            '點擊「🎙️ 錄音」可直接用手機／電腦錄製（最長 30 秒），或點「📁 上傳音檔」匯入 MP3／M4A／WAV（上限 10 MB）。',
            '音檔僅存於本機 IndexedDB 且最優先播放；未設定的情境會自動沿用 AI 或系統語音。',
          ],
        },
        {
          badge: '圖解 6',
          title: '🔊 提醒音量控制 ＆ 即時試聽',
          summary: '可依家中環境噪音量或長輩聽力習慣調整提醒大小聲：',
          bullets: [
            '在「⚙️ 設定」拖曳音量滑桿或點選「25% 輕柔 / 50% 適中 / 80% 宏亮 / 100% 最大」。',
            '最低保留 10% 音量防止誤關成靜音，並同步控制提示音、AI 語音、系統語音與自錄音檔。',
            '調整後可立刻按下方「🔊 試聽目前提醒聲音」確認實際音量。',
          ],
        },
        {
          badge: '圖解 7',
          title: '⚙️ 家屬設定：5 國語言 ＆ 本機免費 AI 語音',
          summary: '點擊右上角「⚙️ 設定」由家人一次設定完成，長輩日常免煩惱：',
          bullets: [
            '支援 繁中 / English / 日本語 / 印尼語 / 越南語 5 國介面與語音同步切換。',
            '免 Key 可直接使用瀏覽器系統語音；貼上免費 Google Gemini API Key 即可解鎖 30 款自然真人語音。',
            'API Key 與所有設定僅儲存於您的手機本機瀏覽器，絕不回傳任何伺服器。',
          ],
        },
        {
          badge: '圖解 8',
          title: '📱 加入手機主畫面（像 App 一樣一鍵開啟）',
          summary: '免去商店下載或註冊帳號，打開瀏覽器即可固定到桌面：',
          bullets: [
            'iPhone (Safari)：點擊底部「分享 ↑」圖示 → 選擇「加入主畫面」。',
            'Android (Chrome)：點擊右上角「⋮」選單 → 選擇「加到主畫面」或「安裝應用程式」。',
          ],
        },
      ],
      safetyTitle: '⚠️ 居家安全提醒（輔助工具）',
      safetyBody:
        '手機鎖屏或系統省電限制可能影響瀏覽器計時與定位。本工具僅作輔助提醒，用火安全仍請務必搭配爐具自動熄火裝置或實體定時器。',
    },
    dimOverlay: {
      ariaWake: '省電暗屏中，點擊螢幕即可喚醒',
      statusLabel: (taskLabel) => `🔥 ${taskLabel} 看火倒數中`,
      subtitle: '🌙 螢幕已調暗至約 30% 亮度（持續倒數與偵測移動，勿按電源鍵鎖屏）',
      wakeHint: '輕觸螢幕任意處恢復正常亮度',
    },
    alarm: {
      dialogAria: '緊急關火提醒',
      movedTitle: (meters) => `偵測到離家移動（約 ${meters} 公尺）！`,
      timeoutTitle: '煮食時間到！請立刻去關火！',
      movedBody: (taskLabel) => `「${taskLabel}」尚未按下關火，請馬上檢查瓦斯爐是否關閉或盡速折返！`,
      timeoutBody: (taskLabel, elapsed) => `廚房的「${taskLabel}」已經煮了 ${elapsed}，沒確認關火前會持續提醒！`,
      stopBtn: '✅ 我已關閉瓦斯爐（停止提醒）',
      voiceReadyFallback: '🎙️ 可直接說「我關火了」或「解除」來停止提醒',
      extendBtn: '⏱️ 人還在現場顧火，再多煮 5 分鐘',
    },
    settings: {
      backBtn: '返回使用畫面',
      title: '家屬與系統設定',
      languageSectionTitle: '介面與語音語言',
      languageHint: '切換後介面文字、語音提醒與聲控關鍵字將同步切換（未自訂之料理名稱亦會自動翻譯）。',
      missingSystemVoiceHint:
        '⚠️ 目前瀏覽器未內建此語言的系統語音包（如電腦版 Chrome 缺少越南語時會唸成字母）。建議填入免費 Gemini API Key 立即啟用標準真人語音，或改用 Microsoft Edge／手機系統語音包。',
      voiceSectionTitle: '提醒人聲與 AI 語音設定',
      voiceBadgeAi: '✨ AI 30款真人聲線啟用中',
      voiceBadgeSystem: '📢 系統內建語音模式',
      noKeyTitle: '為什麼目前聽起來像系統機器音？',
      noKeyDesc:
        '本專案為獨立運作版本，尚未填入免費或付費 Gemini API Key 時，會使用瀏覽器內建語音（不同裝置音質差異較大）。貼上您的 Gemini API Key（僅存於本機，絕不回傳），即可恢復 30 款自然真人語音！',
      hasKeyDesc: (count, voiceText, fromEnv) =>
        `✅ 已偵測 ${count} 組可用 Key${fromEnv ? '（由環境變數提供）' : ''}（僅存於本機），目前選定人聲：${voiceText}`,
      envSuffix: '（由環境變數提供）',
      apiKeyLabel: 'Google Gemini API Key（支援免費申請 Key，貼上即啟用 AI 真人聲線）',
      apiKeyPlaceholder: 'AIza... (支援逗號或換行貼上多組做自動備援)',
      hideKeyAria: '隱藏 Key',
      showKeyAria: '顯示 Key',
      clearKeyAria: '清除 Key',
      liveModelLabel: 'AI 語音模型 (Live API)',
      testConnBtn: '🔌 測試 AI 語音連線',
      testingConnBtn: '⏳ 測試連線中...',
      switchModelBtn: (model) => `一鍵改用 ${model}`,
      switchedModelMsg: (model) => `已自動切換至可用備援模型：${model}`,
      pickVoiceTitle: '選擇提醒人聲（30 款 AI 聲線）',
      currentVoiceLabel: (voiceText) => `目前：${voiceText}`,
      callerLabel: '👤 提醒稱呼：',
      callerPlaceholder: '例：媽媽、阿嬤、爸爸',
      noCallerBtn: '不稱呼',
      previewVoiceBtn: '🔊 試聽目前提醒聲音（三連提示音＋人聲）',
      previewingVoiceBtn: '⏳ 正在載入試聽語音...',
      volumeTitle: '🔊 提醒音量控制',
      volumeDesc: '同時調整提示音與語音提醒大小（最低 10% 確保安全聽見）',
      volumeSliderAria: '調整提醒音量百分比',
      volumePresets: {
        25: '25% 輕柔',
        50: '50% 適中',
        80: '80% 宏亮',
        100: '100% 最大',
      },
      presetsSectionTitle: '料理情境卡片自訂',
      resetPresetsBtn: '重設預設值',
      minShort: '分',
      safetySectionTitle: '安全防護與提醒規則',
      gpsTitle: (meters) => `📍 離家移動警示（≥ ${meters} 公尺複測急響）`,
      gpsDesc: '開火時記錄位置；拿手機離開超過設定距離並經 2.5 秒複測確認即響起警報',
      midwayTitle: (mins) => `🔁 中途溫馨關切（每 ${mins} 分鐘輕聲提醒）`,
      midwayDesc: '燉湯或滷味期間定時口頭叮嚀看一下火候與水量',
      customIntervalLabel: '自訂間隔：',
      minutesRangeLabel: '分鐘（1～60）',
      voiceDismissTitle: '🎙️ 語音聲控解除（說「我關火了 / 解除警報」）',
      voiceDismissDescSupported: '濕手不需碰螢幕，直接說出「我關火了」、「煮好了」或「解除」即可取消提醒',
      voiceDismissDescUnsupported: '此瀏覽器不支援背景語音辨識（建議使用 Chrome / Safari），將僅顯示按鈕解除',
      autoDimTitle: '🌙 自動省電暗屏延遲時間',
      autoDimOff: '關閉',
      autoDimSec: (sec) => `${sec} 秒`,
      appearanceSectionTitle: '畫面外觀與長輩字體設定',
      appNameLabel: '應用程式顯示名稱',
      themeLabel: '畫面外觀主題',
      themeDark: '🌙 深色護眼模式',
      themeLight: '☀️ 亮色清晰模式',
      textSizeLabel: '使用介面字體大小',
      textSizeLarge: '🅰️ 標準大字（推薦）',
      textSizeXLarge: '🔠 特大護眼字體',
      doneBtn: '✅ 完成設定並返回使用畫面',
      customVoice: {
        title: '🎙️ 家屬自錄提醒語音 / 上傳音檔',
        badgeCount: (count) => `已設定 ${count}/4 段`,
        desc: '支援錄製台語、客語或親切提醒，也可上傳手機 MP3 / M4A / WAV 音檔（純存本機，免 Key）。已設定的情境會最優先播放，其餘自動由 AI 或系統語音補齊。',
        recordNotSupported: '此瀏覽器不支援直接錄音，仍可使用「📁 上傳音檔」。',
        recordBtn: '🎙️ 錄音',
        stopRecordBtn: (sec) => `⏹️ 停止 (${sec}s)`,
        uploadBtn: '📁 上傳音檔',
        previewBtn: '▶️ 試聽',
        deleteBtn: '🗑️ 刪除',
        statusRecorded: (sec) => `✅ 已錄製自訂語音（${sec} 秒）`,
        statusUploaded: (name, sec) => `✅ 已上傳「${name}」（${sec} 秒）`,
        statusEmpty: '尚未自訂（使用目前 AI／系統語音）',
        savedNotice: (slotTitle) => `✅ 已儲存「${slotTitle}」本機語音！`,
        micDeniedError: '⚠️ 無法開啟麥克風，請確認瀏覽器麥克風權限或改用上傳音檔。',
        fileTooLargeError: '⚠️ 音檔超過 10 MB，請選擇較短的提醒音檔（建議 30 秒內）。',
        invalidAudioError: '⚠️ 無法解析此音檔格式，請改用 MP3、M4A、WAV 或重新錄音。',
        saveFailedError: '⚠️ 本機儲存失敗，請檢查瀏覽器儲存空間是否已滿。',
        slots: {
          timeout: { title: '⏰ 時間到提醒', hint: '建議台語詞：「阿媽！煮菜時間到啊，緊去關火喔！」' },
          moved: { title: '📍 離家忘火警報', hint: '建議台語詞：「喂！出門忘記關火啊，緊轉去廚房看！」' },
          midway: { title: '🔁 中途溫馨關切', hint: '建議台語詞：「鍋仔還在滾喔，記得看一下火候喔！」' },
          dismiss: { title: '✅ 語音關火道別', hint: '建議台語詞：「好囉！已經關火囉，端鍋仔小心燙喔！」' },
        },
      },
    },
    runtime: {
      voiceUnsupported: '🔇 此瀏覽器不支援語音辨識，請改用綠色按鈕解除',
      voiceListening: '🎙️ 語音解除待命中：可隨時說「我關火了」或「解除警報」',
      voiceHeard: (snippet) => `🎙️ 已聽到：「${snippet}」（請說「我關火了」或「解除」）`,
      voiceMicDenied: '🎙️ 麥克風未授權，目前使用按鈕解除',
      voiceStartFailed: '🎙️ 目前環境無法啟用語音辨識，請改用按鈕解除',
      voicePaused: '🔇 語音聲控解除已暫停（點擊右側可重新開啟）',
      voiceNoKeyMode: '🔔 啟用「列車風格三連提示音＋系統中文語音」守護（免 Key 模式）',
      voiceLoading: (voiceLabel) => `⏳ 正在載入「${voiceLabel}」AI 真人語音中...`,
      voiceLoaded: (voiceLabel) => `🎙️ 已載入「${voiceLabel}」AI 真人語音`,
      voiceLoadingProgress: (voiceLabel, loaded, total) => `🎙️ 正在載入「${voiceLabel}」AI 真人語音 (${loaded}/${total})...`,
      voiceNoKeyDouble: '🔔 啟用「列車風格三連提示音＋系統中文語音」雙重提醒',
      voiceNoSystemVoice: '🔔 此瀏覽器缺少該語系系統語音包（避免唸出亂碼／字母，已僅保留三連提示音；請改用 Edge 或填入免費 Gemini API Key）',
      voiceErrorFallback: (hint) => `🔔 AI 語音暫時連線異常${hint}，已改用「三連提示音＋系統語音」雙重防護`,
      previewPreparing: '⏳ 正在準備試聽三連提示音與語音...',
      previewAudioBlocked: '⚠️ 瀏覽器阻擋音效播放，請檢查靜音鍵或音量',
      previewNoKeyDone: '🔔🔊 未設定 API Key，已播「列車風格三連提示音＋系統中文語音」（可在設定填入免費 Key 啟用真人聲線）',
      previewNoSystemVoice:
        '🔔 此瀏覽器未安裝此語言的系統語音（已播三連提示音；為避免逐字唸字母，請改用 Microsoft Edge 或填入免費 Gemini API Key）',
      previewAiFailed: (hint) => `⚠️ AI 語音連線失敗${hint}，已改播「三連提示音＋系統中文語音」`,
      previewCachedDone: (voiceLabel) => `🔔🎙️ 已播三連提示音＋本機快取「${voiceLabel}」真人語音！`,
      previewPlayingDone: (voiceLabel) => `🔔🎙️ 正在試聽三連提示音＋「${voiceLabel}」真人語音！`,
      previewError: '⚠️ 試聽過程發生錯誤，請檢查網路或裝置音量後重試',
      voiceCustomLoaded: '🎙️ 已載入家屬自錄／上傳語音（純本機優先播放）',
      previewCustomDone: '🔔🎙️ 已播列車提示音＋本機家屬自錄／上傳語音！',
      gpsOff: '📍 已關閉離家移動偵測（僅倒數計時防護）',
      gpsUnsupported: '📍 此裝置不支援瀏覽器 GPS 定位，已僅啟用定時防護',
      gpsAcquiring: '📍 正在取得高精基準座標（需室內外訊號穩定）...',
      gpsPermissionDenied: '📍 未取得定位權限，改為純定時守護模式（安全不中斷）',
      gpsWeakSignal: '📍 目前 GPS 訊號較弱，持續嘗試定位並維持定時防護',
      gpsLocked: (acc, threshold) => `已鎖定基準座標（誤差 ±${acc}m · 移動 ≥ ${threshold}m 二次確認後急響）`,
      gpsCoarse: (acc) => `目前定位精度較粗（±${acc}m），持續偵測高精 GPS 中；計時守護運作中`,
      gpsSuspectMove: (dist) => `🔍 偵測疑似移動約 ${dist}m，2.5 秒後進行防飄移複測...`,
      gpsVerifyWeak: (threshold) => `已鎖定基準座標（移動 ≥ ${threshold}m 急響，剛才複測訊號較弱略過）`,
      gpsConfirmedMoved: (dist) => `🚨 複測確認已移動 ${dist} 公尺！`,
      gpsDriftCleared: (threshold) => `已排除 GPS 訊號飄移，持續守護中（移動 ≥ ${threshold}m 觸發）`,
      gpsGuardActive: (dist, threshold) => `📍 目前距基準點約 ${dist}m（門檻 ${threshold}m · 防飄移運作中）`,
      dismissedByVoice: (spoken) => `✅ 已聽見「${spoken || '關火指令'}」，透過語音確認關閉瓦斯爐並解除守護～端鍋時記得小心燙！`,
      dismissedByButton: '✅ 已確認關閉瓦斯爐，煮食提醒已安全解除！',
      liveNeedKey: '請先輸入 Gemini API Key',
      liveSuccess: (keyTag, model) => `Live API 連線成功！${keyTag}(${model})`,
      liveFallbackFound: (model, reason, keyTag, fallback) =>
        `${model} 無法使用 (${reason})；但備援 ${keyTag}${fallback} 可正常連線，建議切換使用。`,
      liveAllFailed: (model, count, reason) => `Live API (${model}) 在 ${count} 組 Key 上皆連線失敗：${reason}`,
      liveTimeout: '連線逾時 (Timeout)',
      liveInitFailed: '初始化失敗',
      liveWsClosed: (code) => `WebSocket 關閉 (Code ${code})`,
    },
    voicePrompts: {
      systemInstruction:
        '你是溫柔體貼的居家安全守護夥伴。當使用者請你唸出提醒台詞時，請直接用自然、溫暖、富有人情味的台灣國語（zh-TW）真人語氣唸出引號內的內容即可，絕對不要多說「好的」、「沒問題」或任何多餘字句。',
      readPrompt: (text) => `請用親切自然、像家人在廚房旁叮嚀的台灣國語口吻，原原本本唸出以下這句話（勿加開場白或回答）：\n「${text}」`,
      ttsPrompt: (text) => `請用自然溫暖親切的台灣國語語氣朗讀：${text}`,
      timeoutScript: (greeting, taskLabel) =>
        `${greeting}提醒你喔！廚房的${taskLabel}已經到達預定時間了，快點過去檢查爐台火源並確認安全喔！`,
      movedScript: (greeting) =>
        `${greeting}緊急提醒！偵測到你已經拿著手機離開廚房一段距離了，請立刻檢查家中爐火狀況或馬上折返！`,
      movedAlarmText: (greeting, meters) =>
        `${greeting}緊急提醒！偵測到手機移動約 ${meters} 公尺，請立刻檢查家中爐火狀況或折返！`,
      timeoutAlarmText: (greeting, taskLabel) =>
        `${greeting}提醒你！廚房${taskLabel}已經到達預設時間，請立刻確認爐台火源是否安全！`,
      midwayScript: (greeting, taskLabel) =>
        `${greeting}溫馨提醒你，廚房的${taskLabel}還在加熱中，記得偶爾看一眼火候跟水量喔！`,
      midwayFallbackText: (greeting, taskLabel, mins) =>
        `${greeting}溫馨提醒，目前${taskLabel}已經煮 ${mins} 分鐘了，記得偶爾看一眼火候喔。`,
      dismissScript: (greeting) => `${greeting}好的，已經幫你解除煮食提醒囉，端鍋子的時候記得小心燙喔！`,
      previewScript: (greeting) => `${greeting}哈囉！廚房看火交給我幫你一起留意，時間到我會用這個聲音溫柔叫你喔！`,
    },
  },

  en: {
    defaultAppName: 'Cooking Guard',
    presets: {
      soup: 'Soup / Reheat',
      stew: 'Stew / Braise',
      boil: 'Boil Water',
      fry: 'Pan-Fry / Stir-Fry',
    },
    distanceOptions: {
      50: { label: '🎯 50m High', desc: 'Alert right outside door' },
      80: { label: '🏠 80m Standard', desc: 'Anti-drift for apartments' },
      150: { label: '🛡️ 150m Wide', desc: 'Reduces weak-GPS false alerts' },
    },
    voicePicker: {
      featured: '🌟 Featured',
      all: (count) => `All (${count})`,
      female: (count) => `👩 Female (${count})`,
      male: (count) => `👨 Male (${count})`,
      genderFemale: 'Female',
      genderMale: 'Male',
    },
    home: {
      settingsBtn: 'Settings',
      settingsBtnAria: 'Open family and system settings',
      step1Title: 'What are you cooking?',
      selectedBadge: (mins) => `✓ ${mins} min`,
      minutesUnit: 'min',
      step2Title: 'Adjust cooking time',
      minusOneMin: '- 1 min',
      minusOneMinAria: 'Decrease by 1 minute',
      plusOneMin: '+ 1 min',
      plusOneMinAria: 'Increase by 1 minute',
      presetMinLabel: (mins) => `${mins} min`,
      startTitle: 'Start Stove Guard',
      startCountdown: (mins) => `🔥 ${mins} min timer`,
      previewLoading: '⏳ Loading audio...',
      previewBtn: '🔊 Test Reminder Sound',
      voiceSystemTag: 'System Voice',
      voiceCustomTag: '🎙️ Family Voice',
      keepScreenTipPrefix: '💡 Keep ',
      keepScreenTipStrong: 'screen unlocked',
      keepScreenTipSuffix: ' (auto-dims to save battery)',
      runningBadge: (icon, label) => `${icon} ${label} · Guarding`,
      elapsedLabel: (time) => `Elapsed ${time}`,
      remainingLabel: 'Time Remaining',
      pauseVoice: 'Pause Voice',
      resumeVoice: 'Enable Voice',
      gpsOffNotice: (meters) => `📍 Leave-home GPS off (enable ≥ ${meters}m alert in Settings)`,
      stopBtn: '✅ Stove Is Off (Stop Alert)',
      extend5Btn: '⏱️ + 5 min',
      dimBtn: '🌙 Dim Screen',
      flameActiveLabel: 'ON',
      guideBtn: 'User Guide',
      guideBtnAria: 'Open illustrated user guide',
    },
    guide: {
      title: 'Illustrated User Guide',
      subtitle: 'Designed for seniors and families — start guarding your stove in 3 easy steps',
      closeAria: 'Close user guide',
      closeBtn: 'Got It, Start Using',
      steps: [
        {
          badge: 'Step Guide 1',
          title: '3 Simple Steps to Start',
          summary: 'Large, clear buttons keep daily operation mistake-free:',
          bullets: [
            'Step 1: Pick a dish preset (Soup/Reheat, Stew/Braise, Boil Water, Pan-Fry).',
            'Step 2: Adjust minutes using "- 1 min / + 1 min" or preset pills (1–180 min).',
            'Step 3: Tap the large orange "Start Stove Guard" button to launch the flame countdown.',
          ],
          tip: 'Tip: Tap "🔊 Test Reminder Sound" beforehand to verify your phone volume.',
        },
        {
          badge: 'Step Guide 2',
          title: 'Animated Stove & ~30% Dim Mode',
          summary: 'While running, an animated gas burner shows cooking is active:',
          bullets: [
            'Auto or manual "🌙 Dim Screen" lowers brightness to ~30% to prevent glare and save battery.',
            'Wake Lock keeps the screen active — do not press the side power button to lock your phone.',
            'Tap anywhere on the dimmed screen to immediately restore full brightness.',
          ],
        },
        {
          badge: 'Step Guide 3',
          title: 'Chime + Voice Alert & Hands-Free Dismiss',
          summary: 'Alerts repeat clearly until you confirm the stove is off:',
          bullets: [
            'Plays a crisp 3-tone chime followed by a full spoken voice reminder without clipping.',
            'Once the stove is off, tap the green "✅ Stove Is Off" button to stop.',
            'With wet hands, simply say "Stove off" or "Turn off alarm" to dismiss hands-free.',
          ],
        },
        {
          badge: 'Step Guide 4',
          title: 'GPS Leave-Home Emergency Alert',
          summary: 'Catches forgotten burners if you step outside with your phone:',
          bullets: [
            'Records your kitchen GPS location when the guard begins.',
            'If you move beyond the threshold (default 80m; selectable 50m / 80m / 150m), a 2.5s re-check confirms movement and triggers an urgent alarm.',
          ],
        },
        {
          badge: 'Step Guide 5',
          title: '🎙️ Family Voice Recording & Audio Upload',
          summary: 'Prepare warm dialect or family voice clips in "⚙️ Settings" (local-only, no API key needed):',
          bullets: [
            'Customize up to 4 alert slots (Timer Up, Left-Home, Midway Check-In, Voice Dismiss Reply).',
            'Tap "🎙️ Record" for up to 30s in-browser, or tap "📁 Upload Audio" to import MP3 / M4A / WAV files (up to 10 MB).',
            'Saved in local IndexedDB and played with highest priority; unconfigured slots fall back to AI or system speech.',
          ],
        },
        {
          badge: 'Step Guide 6',
          title: '🔊 Reminder Volume Control & Preview',
          summary: 'Match loudness to kitchen noise or hearing preference:',
          bullets: [
            'In "⚙️ Settings", drag the 10%–100% slider or tap quick presets (25% / 50% / 80% / 100%).',
            'A 10% minimum floor prevents accidental muting and scales chimes, AI voices, system TTS, and custom clips together.',
            'Tap the Preview button right below to verify loudness immediately.',
          ],
        },
        {
          badge: 'Step Guide 7',
          title: '⚙️ Family Settings: 5 Languages & Local AI Voices',
          summary: 'Tap "⚙️ Settings" at the top right for family configuration:',
          bullets: [
            'Syncs UI text, alert speech, and voice commands across 5 languages.',
            'Works out-of-the-box with system voice, or paste a free Gemini API Key for 30 natural AI voices.',
            'Your API Key and preferences stay strictly in your browser localStorage — never uploaded.',
          ],
        },
        {
          badge: 'Step Guide 8',
          title: '📱 Add to Phone Home Screen (No App Store Needed)',
          summary: 'Launch directly in full screen like a native app:',
          bullets: [
            'iPhone (Safari): Tap Share (↑) at the bottom → "Add to Home Screen".',
            'Android (Chrome): Tap Menu (⋮) at top right → "Add to Home screen" or "Install app".',
          ],
        },
      ],
      safetyTitle: '⚠️ Safety Notice (Secondary Aid Only)',
      safetyBody:
        'Locking the phone or OS battery savers may pause browser timers/GPS. Always pair this tool with physical stove auto-shutoff hardware or a dedicated kitchen timer.',
    },
    dimOverlay: {
      ariaWake: 'Screen dimmed for battery saving. Tap anywhere to wake.',
      statusLabel: (taskLabel) => `🔥 ${taskLabel} · Guarding`,
      subtitle: '🌙 Dimmed to ~30% brightness (timer & GPS active, do not lock phone)',
      wakeHint: 'Tap anywhere to restore full brightness',
    },
    alarm: {
      dialogAria: 'Urgent Stove Alert',
      movedTitle: (meters) => `Left Home Detected (~${meters}m)!`,
      timeoutTitle: 'Time Is Up! Check the Stove Now!',
      movedBody: (taskLabel) => `Your "${taskLabel}" guard is still active. Please check the stove or return immediately!`,
      timeoutBody: (taskLabel, elapsed) => `"${taskLabel}" has been cooking for ${elapsed}. Confirm stove off to stop alert!`,
      stopBtn: '✅ Stove Is Off (Dismiss)',
      voiceReadyFallback: '🎙️ Say "Stove off", "Turned off", or "Cancel alarm" anytime',
      extendBtn: '⏱️ Still watching stove — add 5 minutes',
    },
    settings: {
      backBtn: 'Back to Guard',
      title: 'Family & System Settings',
      languageSectionTitle: 'Language',
      languageHint: 'Updates UI labels, voice reminders, voice-dismiss keywords, and default dish names.',
      missingSystemVoiceHint:
        '⚠️ This browser has no built-in system voice for the selected language. Add a free Gemini API Key below for natural AI voice, or use Microsoft Edge / mobile OS TTS.',
      voiceSectionTitle: 'Reminder Voice & Gemini AI Audio',
      voiceBadgeAi: '✨ 30 Gemini AI Voices Active',
      voiceBadgeSystem: '📢 Browser System Voice',
      noKeyTitle: 'Why does the voice sound robotic right now?',
      noKeyDesc:
        'Without a Gemini API Key, this app uses your browser’s built-in speech voice. Paste a free or paid Gemini API Key below (stored locally in your browser only—never uploaded) to unlock 30 natural AI human voices!',
      hasKeyDesc: (count, voiceText, fromEnv) =>
        `✅ ${count} Key(s) ready${fromEnv ? ' (from env)' : ''} (local-only). Active voice: ${voiceText}`,
      envSuffix: ' (from env)',
      apiKeyLabel: 'Google Gemini API Key (free tier works; stored locally only)',
      apiKeyPlaceholder: 'AIza... (paste multiple keys separated by commas or newlines)',
      hideKeyAria: 'Hide Key',
      showKeyAria: 'Show Key',
      clearKeyAria: 'Clear Key',
      liveModelLabel: 'AI Voice Model (Live API)',
      testConnBtn: '🔌 Test AI Voice Connection',
      testingConnBtn: '⏳ Testing connection...',
      switchModelBtn: (model) => `Switch to ${model}`,
      switchedModelMsg: (model) => `Switched to working fallback model: ${model}`,
      pickVoiceTitle: 'Choose Reminder Voice (30 AI Voices)',
      currentVoiceLabel: (voiceText) => `Current: ${voiceText}`,
      callerLabel: '👤 Greeting Name:',
      callerPlaceholder: 'e.g., Mom, Grandma, Dad',
      noCallerBtn: 'None',
      previewVoiceBtn: '🔊 Preview Reminder Sound & Voice',
      previewingVoiceBtn: '⏳ Loading preview audio...',
      volumeTitle: '🔊 Reminder Volume',
      volumeDesc: 'Controls both chime and spoken voice loudness (minimum 10% for safety)',
      volumeSliderAria: 'Adjust reminder volume percentage',
      volumePresets: {
        25: '25% Soft',
        50: '50% Medium',
        80: '80% Loud',
        100: '100% Max',
      },
      presetsSectionTitle: 'Customize Cooking Presets',
      resetPresetsBtn: 'Reset Defaults',
      minShort: 'min',
      safetySectionTitle: 'Safety Guard Rules',
      gpsTitle: (meters) => `📍 Leave-Home GPS Alert (≥ ${meters}m verified)`,
      gpsDesc: 'Records stove location at start; alerts after 2.5s anti-drift check if you walk away.',
      midwayTitle: (mins) => `🔁 Midway Check-In (every ${mins} min)`,
      midwayDesc: 'Gentle spoken reminder to glance at the flame and water level.',
      customIntervalLabel: 'Custom interval:',
      minutesRangeLabel: 'min (1–60)',
      voiceDismissTitle: '🎙️ Hands-Free Voice Dismiss ("Stove off / Stop alarm")',
      voiceDismissDescSupported: 'Say "Stove off", "Turned off", or "Cancel alarm" without touching the screen.',
      voiceDismissDescUnsupported: 'Speech recognition is unsupported in this browser (use Chrome/Safari).',
      autoDimTitle: '🌙 Auto-Dim Delay',
      autoDimOff: 'Off',
      autoDimSec: (sec) => `${sec}s`,
      appearanceSectionTitle: 'Appearance & Elder Typography',
      appNameLabel: 'App Display Title',
      themeLabel: 'Theme',
      themeDark: '🌙 Dark Mode',
      themeLight: '☀️ Light Mode',
      textSizeLabel: 'User Screen Text Size',
      textSizeLarge: '🅰️ Large (Default)',
      textSizeXLarge: '🔠 Extra Large',
      doneBtn: '✅ Save & Return',
      customVoice: {
        title: '🎙️ Family Voice Recording / Audio Upload',
        badgeCount: (count) => `${count}/4 set`,
        desc: 'Record dialect/family reminders directly or upload MP3 / M4A / WAV files (stored locally, no API key needed). Configured slots take priority; others fall back to AI or system voice.',
        recordNotSupported: 'In-browser recording is unsupported here, but you can still upload an audio file.',
        recordBtn: '🎙️ Record',
        stopRecordBtn: (sec) => `⏹️ Stop (${sec}s)`,
        uploadBtn: '📁 Upload Audio',
        previewBtn: '▶️ Play',
        deleteBtn: '🗑️ Delete',
        statusRecorded: (sec) => `✅ Recorded clip (${sec}s)`,
        statusUploaded: (name, sec) => `✅ Uploaded "${name}" (${sec}s)`,
        statusEmpty: 'Not set (uses AI / System voice)',
        savedNotice: (slotTitle) => `✅ Saved local voice for "${slotTitle}"!`,
        micDeniedError: '⚠️ Microphone permission denied. Please allow mic access or upload an audio file.',
        fileTooLargeError: '⚠️ File exceeds 10 MB. Please choose a shorter audio clip.',
        invalidAudioError: '⚠️ Unsupported or unreadable audio file. Try MP3, M4A, or WAV.',
        saveFailedError: '⚠️ Failed to save locally. Please check browser storage space.',
        slots: {
          timeout: { title: '⏰ Timer Up Alert', hint: 'Example: "Mom, cooking time is up — please turn off the stove!"' },
          moved: { title: '📍 Left-Home Alert', hint: 'Example: "Wait! You left home with the stove still on!"' },
          midway: { title: '🔁 Midway Check-In', hint: 'Example: "Quick reminder to check the pot and water level."' },
          dismiss: { title: '✅ Voice Dismiss Reply', hint: 'Example: "All set, stove is off! Careful with the hot pot!"' },
        },
      },
    },
    runtime: {
      voiceUnsupported: '🔇 Voice recognition unsupported; please use the green button.',
      voiceListening: '🎙️ Voice dismiss ready: say "Stove off" or "Cancel alarm"',
      voiceHeard: (snippet) => `🎙️ Heard: "${snippet}" (say "Stove off" or "Cancel")`,
      voiceMicDenied: '🎙️ Microphone denied; use the green button to stop.',
      voiceStartFailed: '🎙️ Voice recognition unavailable; use the green button.',
      voicePaused: '🔇 Voice dismiss paused (tap right button to resume)',
      voiceNoKeyMode: '🔔 Train-style 3-chime + System Voice active (No-Key mode)',
      voiceLoading: (voiceLabel) => `⏳ Loading "${voiceLabel}" AI voice...`,
      voiceLoaded: (voiceLabel) => `🎙️ Loaded "${voiceLabel}" AI voice`,
      voiceLoadingProgress: (voiceLabel, loaded, total) => `🎙️ Loading "${voiceLabel}" AI voice (${loaded}/${total})...`,
      voiceNoKeyDouble: '🔔 Train-style 3-chime + System Voice active',
      voiceNoSystemVoice: '🔔 No system voice pack for this language (chime-only active; use Edge or a free Gemini Key for speech)',
      voiceErrorFallback: (hint) => `🔔 AI voice unavailable${hint}; using chime + system voice`,
      previewPreparing: '⏳ Preparing chime & voice preview...',
      previewAudioBlocked: '⚠️ Audio blocked by browser. Check volume or mute switch.',
      previewNoKeyDone: '🔔🔊 No API Key set: played chime + system voice (add a free Gemini Key in Settings for AI voices)',
      previewNoSystemVoice:
        '🔔 Played chime only: this browser lacks a system voice for this language (use Microsoft Edge or add a free Gemini API Key).',
      previewAiFailed: (hint) => `⚠️ AI voice error${hint}; played chime + system voice`,
      previewCachedDone: (voiceLabel) => `🔔🎙️ Played chime + cached "${voiceLabel}" AI voice!`,
      previewPlayingDone: (voiceLabel) => `🔔🎙️ Playing chime + "${voiceLabel}" AI voice!`,
      previewError: '⚠️ Preview failed. Check network or volume and try again.',
      voiceCustomLoaded: '🎙️ Family custom voice loaded (local priority active)',
      previewCustomDone: '🔔🎙️ Played chime + your custom local family voice!',
      gpsOff: '📍 Leave-home GPS alert disabled (timer guard only)',
      gpsUnsupported: '📍 GPS unavailable on this device (timer guard only)',
      gpsAcquiring: '📍 Locking onto initial GPS coordinates...',
      gpsPermissionDenied: '📍 Location permission denied (timer guard remains active)',
      gpsWeakSignal: '📍 Weak GPS signal; retrying while timer guard runs',
      gpsLocked: (acc, threshold) => `GPS locked (±${acc}m · alerts if moved ≥ ${threshold}m)`,
      gpsCoarse: (acc) => `Coarse GPS (±${acc}m); waiting for finer lock while timer runs`,
      gpsSuspectMove: (dist) => `🔍 Movement ~${dist}m detected; verifying in 2.5s...`,
      gpsVerifyWeak: (threshold) => `GPS locked (≥ ${threshold}m; skipped weak verify reading)`,
      gpsConfirmedMoved: (dist) => `🚨 Confirmed moved ${dist}m away!`,
      gpsDriftCleared: (threshold) => `GPS drift cleared; guarding (≥ ${threshold}m)`,
      gpsGuardActive: (dist, threshold) => `📍 ~${dist}m from stove (limit ${threshold}m · anti-drift on)`,
      dismissedByVoice: (spoken) => `✅ Heard "${spoken || 'stove off'}". Stove guard dismissed—watch out for hot pots!`,
      dismissedByButton: '✅ Stove confirmed off. Cooking Guard dismissed safely!',
      liveNeedKey: 'Please enter a Gemini API Key first.',
      liveSuccess: (keyTag, model) => `Live API connected! ${keyTag}(${model})`,
      liveFallbackFound: (model, reason, keyTag, fallback) =>
        `${model} failed (${reason}); fallback ${keyTag}${fallback} works—switch recommended.`,
      liveAllFailed: (model, count, reason) => `Live API (${model}) failed on ${count} key(s): ${reason}`,
      liveTimeout: 'Connection Timeout',
      liveInitFailed: 'Initialization failed',
      liveWsClosed: (code) => `WebSocket closed (Code ${code})`,
    },
    voicePrompts: {
      systemInstruction:
        'You are a warm, caring kitchen safety assistant. Read the text inside the quotes verbatim in natural, gentle spoken English. Do not add "Okay", "Sure", or any extra words.',
      readPrompt: (text) => `Read the following sentence aloud naturally and warmly, verbatim with no intro:\n"${text}"`,
      ttsPrompt: (text) => `Speak warmly and clearly in English: ${text}`,
      timeoutScript: (greeting, taskLabel) =>
        `${greeting}Reminder! Your ${taskLabel} timer is up. Please check the stove and turn off the heat now!`,
      movedScript: (greeting) =>
        `${greeting}Urgent alert! You have walked away from the kitchen with your phone. Please check your stove or return immediately!`,
      movedAlarmText: (greeting, meters) =>
        `${greeting}Urgent alert! You moved about ${meters} meters away. Please check the stove immediately!`,
      timeoutAlarmText: (greeting, taskLabel) =>
        `${greeting}Reminder! Your ${taskLabel} time is up. Please make sure the stove is turned off!`,
      midwayScript: (greeting, taskLabel) =>
        `${greeting}Gentle reminder: your ${taskLabel} is still cooking. Take a quick look at the heat and water level.`,
      midwayFallbackText: (greeting, taskLabel, mins) =>
        `${greeting}Gentle check-in: ${taskLabel} has been cooking for ${mins} minutes. Please check the stove.`,
      dismissScript: (greeting) => `${greeting}Got it! Stove guard is turned off. Be careful with hot pots!`,
      previewScript: (greeting) =>
        `${greeting}Hello! I will help watch the stove with you and remind you warmly when time is up!`,
    },
  },

  ja: {
    defaultAppName: 'コンロ見守りタイマー',
    presets: {
      soup: 'スープ・温め',
      stew: '煮物・煮込み',
      boil: 'お湯を沸かす',
      fry: '焼き・炒め物',
    },
    distanceOptions: {
      50: { label: '🎯 50m 高感度', desc: '玄関を出たらすぐ通知' },
      80: { label: '🏠 80m 標準 (推奨)', desc: '集合住宅の誤差対策' },
      150: { label: '🛡️ 150m 安定', desc: '電波が弱い場所向け' },
    },
    voicePicker: {
      featured: '🌟 おすすめ',
      all: (count) => `すべて (${count})`,
      female: (count) => `👩 女性 (${count})`,
      male: (count) => `👨 男性 (${count})`,
      genderFemale: '女性',
      genderMale: '男性',
    },
    home: {
      settingsBtn: '設定',
      settingsBtnAria: 'ご家族・システム設定を開く',
      step1Title: '何を作りますか？',
      selectedBadge: (mins) => `✓ ${mins}分`,
      minutesUnit: '分',
      step2Title: '調理時間を調整',
      minusOneMin: '1分減らす',
      minusOneMinAria: '1分減らす',
      plusOneMin: '1分増やす',
      plusOneMinAria: '1分増やす',
      presetMinLabel: (mins) => `${mins}分`,
      startTitle: '見守りを開始',
      startCountdown: (mins) => `🔥 タイマー ${mins}分`,
      previewLoading: '⏳ 音声を読み込み中...',
      previewBtn: '🔊 通知音をテスト再生',
      voiceSystemTag: 'システム音声',
      voiceCustomTag: '🎙️ ご家族の録音音声',
      keepScreenTipPrefix: '💡 開始後は',
      keepScreenTipStrong: '電源ボタンで画面ロックしないでください',
      keepScreenTipSuffix: '（自動で暗くなり節電します）',
      runningBadge: (icon, label) => `${icon} ${label}・見守り中`,
      elapsedLabel: (time) => `経過 ${time}`,
      remainingLabel: '残り時間',
      pauseVoice: '音声停止',
      resumeVoice: '音声再開',
      gpsOffNotice: (meters) => `📍 外出検知オフ（設定で ${meters}m 以上を有効化できます）`,
      stopBtn: '✅ 火を止めました（終了）',
      extend5Btn: '⏱️ ＋5分延長',
      dimBtn: '🌙 画面を暗くする',
      flameActiveLabel: '加熱中',
      guideBtn: '使い方ガイド',
      guideBtnAria: '図解付きの操作ガイドを開く',
    },
    guide: {
      title: '図解・使い方ガイド',
      subtitle: 'ご高齢の方にもやさしい3ステップのコンロ見守り',
      closeAria: '使い方ガイドを閉じる',
      closeBtn: '閉じる・使い始める',
      steps: [
        {
          badge: '図解 1',
          title: '3ステップでかんたん開始',
          summary: '大きなボタンで押し間違いを防ぎます：',
          bullets: [
            'ステップ 1：料理カード（スープ・煮物・お湯・焼き物）を選びます。',
            'ステップ 2：「1分減らす／増やす」や時間ボタンで分数を調整（1〜180分）。',
            'ステップ 3：大きなオレンジの「見守りを開始」を押すとコンロアニメが点灯します。',
          ],
          tip: 'ヒント：「🔊 通知音をテスト再生」で事前に音量を確認できます。',
        },
        {
          badge: '図解 2',
          title: 'コンロ炎アニメ＆約30%節電減光',
          summary: '見守り中は炎のアニメーションで加熱状態が一目でわかります：',
          bullets: [
            '自動または手動の「🌙 画面を暗くする」で約30%のやさしい明るさに節電します。',
            '画面消灯防止が動作するため、電源ボタンで画面ロックをしないでください。',
            '暗い画面のどこかをタップするとすぐに元の明るさに戻ります。',
          ],
        },
        {
          badge: '図解 3',
          title: 'チャイム＋音声通知＆声で停止',
          summary: '火を止めるまで分かりやすく繰り返しお知らせします：',
          bullets: [
            'チャイムの後に音声を最後まで読み上げてから次の案内へ進みます。',
            '火を止めたら緑の「✅ 火を止めました（終了）」を押してください。',
            '手が濡れている時は「火を止めた」「解除」と声に出すだけで停止できます。',
          ],
        },
        {
          badge: '図解 4',
          title: 'GPS 外出うっかり検知アラーム',
          summary: 'コンロをつけたまま外出した時の緊急通知：',
          bullets: [
            '開始時にキッチンの GPS 位置を基準として記録します。',
            '設定距離（標準 80m／50m・150m）以上離れると、2.5秒の再確認後に緊急アラームが鳴ります。',
          ],
        },
        {
          badge: '図解 5',
          title: '🎙️ ご家族の録音音声＆音声アップロード',
          summary: '「⚙️ 設定」から親しみやすいご家族の声や方言を登録できます（端末内保存）：',
          bullets: [
            '「タイマー終了・外出検知・途中お声かけ・音声停止応答」の4場面を個別に登録できます。',
            '「🎙️ 録音」（最大30秒）または「📁 音声を追加」（MP3 / M4A / WAV・最大10MB）に対応。',
            '登録済みの音声は最優先で再生され、未登録の場面は AI／システム音声が補完します。',
          ],
        },
        {
          badge: '図解 6',
          title: '🔊 通知音量の調整＆テスト再生',
          summary: 'キッチンの環境や聞こえやすさに合わせて音量を調整できます：',
          bullets: [
            '「⚙️ 設定」のスライダーまたは「25% / 50% / 80% / 100%」ボタンでかんたん調整。',
            '誤って無音にしないよう最低 10% を維持し、チャイムと音声・録音クリップに一括反映します。',
            '設定直下のテスト再生ボタンでその場で音量を確かめられます。',
          ],
        },
        {
          badge: '図解 7',
          title: '⚙️ ご家族設定：5言語対応・ローカル安全設計',
          summary: '右上の「⚙️ 設定」からご家族がまとめて調整できます：',
          bullets: [
            '繁中・英語・日本語・インドネシア語・ベトナム語の5言語を画面と音声で同期切替。',
            '無料の Gemini API Key を入力すると30種類の自然な AI 音声が利用可能（未入力でも動作）。',
            'API Key や設定は端末のブラウザ内のみに保存され、外部サーバーへ送信されません。',
          ],
        },
        {
          badge: '図解 8',
          title: '📱 スマホのホーム画面に追加（アプリ不要）',
          summary: 'ブラウザから1タップで開けるように登録できます：',
          bullets: [
            'iPhone (Safari)：下部の共有ボタン（↑）→「ホーム画面に追加」。',
            'Android (Chrome)：右上のメニュー（⋮）→「ホーム画面に追加」または「アプリをインストール」。',
          ],
        },
      ],
      safetyTitle: '⚠️ 安全上のご注意（補助ツール）',
      safetyBody:
        '画面ロックや省電力機能によりタイマーやGPSが停止する場合があります。必ずコンロの安全装置や市販のキッチンタイマーと併用してください。',
    },
    dimOverlay: {
      ariaWake: '節電暗転中です。画面をタップすると元に戻ります',
      statusLabel: (taskLabel) => `🔥 ${taskLabel} 見守り中`,
      subtitle: '🌙 約30%の低輝度で節電中（ロックせずそのままお待ちください）',
      wakeHint: '画面のどこかをタップして元の明るさに戻す',
    },
    alarm: {
      dialogAria: '緊急コンロ通知',
      movedTitle: (meters) => `家から離れたのを検知（約 ${meters}m）！`,
      timeoutTitle: '時間です！すぐ火を止めてください！',
      movedBody: (taskLabel) => `「${taskLabel}」の見守りが終了していません。コンロの火をすぐ確認してください！`,
      timeoutBody: (taskLabel, elapsed) => `「${taskLabel}」が ${elapsed} 経過しました。消火確認まで鳴り続けます！`,
      stopBtn: '✅ 火を止めました（通知を停止）',
      voiceReadyFallback: '🎙️ 「火を止めた」「解除」と声に出して停止できます',
      extendBtn: '⏱️ まだそばにいます・5分延長',
    },
    settings: {
      backBtn: 'メイン画面へ戻る',
      title: 'ご家族・システム設定',
      languageSectionTitle: '表示と音声の言語',
      languageHint: '画面表示・音声メッセージ・音声解除キーワード・初期料理名が切り替わります。',
      missingSystemVoiceHint:
        '⚠️ このブラウザには選択中の言語の音声パックがありません。下の無料 Gemini API Key を入力するか、Microsoft Edge またはスマホ端末をご利用ください。',
      voiceSectionTitle: '通知ボイス・Gemini AI 音声設定',
      voiceBadgeAi: '✨ AI 30種の音声が有効',
      voiceBadgeSystem: '📢 端末標準音声モード',
      noKeyTitle: '機械音声のように聞こえる理由',
      noKeyDesc:
        'Gemini API Key 未設定時はブラウザ標準の音声を使用します。無料または有料の Gemini API Key を下に貼り付けると（端末内のみ保存・外部送信なし）、30種類の自然な AI ボイスが使えます！',
      hasKeyDesc: (count, voiceText, fromEnv) =>
        `✅ ${count}件のKeyが有効${fromEnv ? '（環境変数）' : ''}（端末内のみ保存）。選択中：${voiceText}`,
      envSuffix: '（環境変数）',
      apiKeyLabel: 'Google Gemini API Key（無料枠でも利用可・端末内のみ保存）',
      apiKeyPlaceholder: 'AIza... (カンマや改行で複数入力可)',
      hideKeyAria: 'Keyを隠す',
      showKeyAria: 'Keyを表示',
      clearKeyAria: 'Keyを消去',
      liveModelLabel: 'AI 音声モデル (Live API)',
      testConnBtn: '🔌 AI 音声接続テスト',
      testingConnBtn: '⏳ 接続テスト中...',
      switchModelBtn: (model) => `${model} に切り替え`,
      switchedModelMsg: (model) => `予備モデルに切り替えました：${model}`,
      pickVoiceTitle: '通知ボイスを選択（30種類）',
      currentVoiceLabel: (voiceText) => `現在：${voiceText}`,
      callerLabel: '👤 呼びかけ名：',
      callerPlaceholder: '例：お母さん、おばあちゃん',
      noCallerBtn: '呼びかけなし',
      previewVoiceBtn: '🔊 チャイムと音声をテスト再生',
      previewingVoiceBtn: '⏳ テスト音声を準備中...',
      volumeTitle: '🔊 通知音量の調整',
      volumeDesc: 'チャイムと音声の両方の音量を調整します（安全のため最低 10%）',
      volumeSliderAria: '通知音量をパーセントで調整',
      volumePresets: {
        25: '25% 控えめ',
        50: '50% 標準',
        80: '80% 大きめ',
        100: '100% 最大',
      },
      presetsSectionTitle: '料理メニューの編集',
      resetPresetsBtn: '初期値に戻す',
      minShort: '分',
      safetySectionTitle: '安全見守りルール',
      gpsTitle: (meters) => `📍 外出アラート（${meters}m 以上で再確認後通知）`,
      gpsDesc: '開始時の位置を記録し、離れて2.5秒後の再測でも距離超過なら警告します。',
      midwayTitle: (mins) => `🔁 途中声かけ（${mins}分ごとに優しく通知）`,
      midwayDesc: '煮込み中などに火加減や水量の確認を音声でお知らせします。',
      customIntervalLabel: '任意の間隔：',
      minutesRangeLabel: '分（1～60）',
      voiceDismissTitle: '🎙️ 音声で解除（「火を止めた」「解除」）',
      voiceDismissDescSupported: '濡れた手で触らず「火を止めた」「解除」と話しかけて停止できます。',
      voiceDismissDescUnsupported: 'このブラウザは音声認識に非対応です（Chrome / Safari 推奨）。',
      autoDimTitle: '🌙 自動節電暗転までの時間',
      autoDimOff: 'オフ',
      autoDimSec: (sec) => `${sec}秒`,
      appearanceSectionTitle: '外観・文字サイズ設定',
      appNameLabel: 'アプリ表示タイトル',
      themeLabel: '画面テーマ',
      themeDark: '🌙 ダークモード',
      themeLight: '☀️ ライトモード',
      textSizeLabel: '文字サイズ',
      textSizeLarge: '🅰️ 大文字（標準）',
      textSizeXLarge: '🔠 特大サイズ',
      doneBtn: '✅ 設定を保存して戻る',
      customVoice: {
        title: '🎙️ ご家族の録音音声 / 音声ファイル追加',
        badgeCount: (count) => `${count}/4 件設定済み`,
        desc: '方言やご家族の声の録音、または MP3 / M4A / WAV ファイルのアップロードに対応（端末内のみ保存・APIキー不要）。設定済みの場面では最優先で再生されます。',
        recordNotSupported: 'このブラウザは録音に非対応ですが、ファイルアップロードは利用できます。',
        recordBtn: '🎙️ 録音',
        stopRecordBtn: (sec) => `⏹️ 停止 (${sec}s)`,
        uploadBtn: '📁 音声を追加',
        previewBtn: '▶️ 試聴',
        deleteBtn: '🗑️ 削除',
        statusRecorded: (sec) => `✅ 録音済み（${sec} 秒）`,
        statusUploaded: (name, sec) => `✅ 追加済み「${name}」（${sec} 秒）`,
        statusEmpty: '未設定（AI／システム音声を使用）',
        savedNotice: (slotTitle) => `✅「${slotTitle}」の音声を端末に保存しました！`,
        micDeniedError: '⚠️ マイクを使用できません。権限をご確認いただくか音声ファイルを追加してください。',
        fileTooLargeError: '⚠️ ファイルサイズが 10 MB を超えています。短い音声をお選びください。',
        invalidAudioError: '⚠️ 音声を読み込めませんでした。MP3 / M4A / WAV 等をお試しください。',
        saveFailedError: '⚠️ 端末への保存に失敗しました。空き容量をご確認ください。',
        slots: {
          timeout: { title: '⏰ タイマー終了通知', hint: '例：「お母さん、時間ですよ！コンロの火を消してね！」' },
          moved: { title: '📍 外出検知アラーム', hint: '例：「コンロをつけたまま外出していますよ！」' },
          midway: { title: '🔁 途中お声かけ', hint: '例：「お鍋の火加減と水分をちょっと見てね！」' },
          dismiss: { title: '✅ 音声停止の応答', hint: '例：「はい、火を止めました。お鍋が熱いので気をつけて！」' },
        },
      },
    },
    runtime: {
      voiceUnsupported: '🔇 音声認識非対応のため緑のボタンで停止してください',
      voiceListening: '🎙️ 音声解除待機中：「火を止めた」または「解除」で停止',
      voiceHeard: (snippet) => `🎙️ 認識：「${snippet}」（「火を止めた」と言ってください）`,
      voiceMicDenied: '🎙️ マイク未許可のためボタンで停止してください',
      voiceStartFailed: '🎙️ 音声認識を開始できませんでした',
      voicePaused: '🔇 音声解除を一時停止中（右のボタンで再開）',
      voiceNoKeyMode: '🔔 列車風3連チャイム＋端末音声で保護中（Keyなし）',
      voiceLoading: (voiceLabel) => `⏳ 「${voiceLabel}」AI音声を読み込み中...`,
      voiceLoaded: (voiceLabel) => `🎙️ 「${voiceLabel}」AI音声を読み込みました`,
      voiceLoadingProgress: (voiceLabel, loaded, total) => `🎙️ 「${voiceLabel}」AI音声を読み込み中 (${loaded}/${total})...`,
      voiceNoKeyDouble: '🔔 列車風3連チャイム＋端末音声で通知',
      voiceNoSystemVoice: '🔔 この言語の端末音声がないためチャイムのみで通知中（無料 Gemini Key または Edge をご利用ください）',
      voiceErrorFallback: (hint) => `🔔 AI音声接続エラー${hint}のため端末音声に切替`,
      previewPreparing: '⏳ チャイムと音声を準備中...',
      previewAudioBlocked: '⚠️ 音声再生がブロックされました。音量をご確認ください',
      previewNoKeyDone: '🔔🔊 Key未設定のためチャイム＋端末音声を再生（設定で無料Keyを入力するとAI音声になります）',
      previewNoSystemVoice:
        '🔔 チャイムのみ再生：このブラウザには該当言語の音声パックがありません（Microsoft Edge または無料 Gemini API Key をご利用ください）。',
      previewAiFailed: (hint) => `⚠️ AI音声失敗${hint}のため端末音声で再生しました`,
      previewCachedDone: (voiceLabel) => `🔔🎙️ チャイム＋キャッシュ済み「${voiceLabel}」を再生！`,
      previewPlayingDone: (voiceLabel) => `🔔🎙️ チャイム＋「${voiceLabel}」をテスト再生中！`,
      previewError: '⚠️ テスト再生に失敗しました。通信や音量をご確認ください',
      voiceCustomLoaded: '🎙️ ご家族の録音・アップロード音声を読み込みました',
      previewCustomDone: '🔔🎙️ チャイム＋ご家族のカスタム音声を再生しました！',
      gpsOff: '📍 外出検知オフ（タイマーのみで保護）',
      gpsUnsupported: '📍 GPS非対応端末（タイマーのみで保護）',
      gpsAcquiring: '📍 基準位置を取得中...',
      gpsPermissionDenied: '📍 位置情報が未許可のためタイマーのみで保護します',
      gpsWeakSignal: '📍 GPS信号が弱いためタイマーを継続しつつ再取得中',
      gpsLocked: (acc, threshold) => `基準位置を固定（精度 ±${acc}m・${threshold}m以上で警告）`,
      gpsCoarse: (acc) => `測位精度が粗いため待機中（±${acc}m・タイマー稼働中）`,
      gpsSuspectMove: (dist) => `🔍 約${dist}mの移動を検知。2.5秒後に再確認します...`,
      gpsVerifyWeak: (threshold) => `基準位置を固定（${threshold}m以上・再確認信号弱のためスキップ）`,
      gpsConfirmedMoved: (dist) => `🚨 ${dist}m の移動を確認しました！`,
      gpsDriftCleared: (threshold) => `GPS誤差を除外し見守り継続中（${threshold}m以上）`,
      gpsGuardActive: (dist, threshold) => `📍 基準点から約 ${dist}m（基準 ${threshold}m）`,
      dismissedByVoice: (spoken) => `✅ 「${spoken || '消火確認'}」を認識し見守りを終了しました。火傷にご注意ください！`,
      dismissedByButton: '✅ 消火を確認し、見守りを安全に終了しました！',
      liveNeedKey: '先に Gemini API Key を入力してください',
      liveSuccess: (keyTag, model) => `Live API 接続成功！${keyTag}(${model})`,
      liveFallbackFound: (model, reason, keyTag, fallback) =>
        `${model} は利用不可 (${reason})。予備 ${keyTag}${fallback} が接続可能です。`,
      liveAllFailed: (model, count, reason) => `Live API (${model}) が ${count} 件のKeyで失敗：${reason}`,
      liveTimeout: '接続タイムアウト',
      liveInitFailed: '初期化失敗',
      liveWsClosed: (code) => `WebSocket 切断 (Code ${code})`,
    },
    voicePrompts: {
      systemInstruction:
        'あなたは優しく思いやりのある家庭の安全見守りパートナーです。引用符内の文章を自然で温かい日本語でそのまま読み上げてください。「はい」「わかりました」など余計な言葉は一切付け加えないでください。',
      readPrompt: (text) => `次の文をそのまま、優しく自然な日本語で読み上げてください（前置き不要）：\n「${text}」`,
      ttsPrompt: (text) => `優しく分かりやすい日本語で読み上げてください：${text}`,
      timeoutScript: (greeting, taskLabel) =>
        `${greeting}お知らせです！${taskLabel}の予定時間になりました。コンロの火をすぐ確認して止めてくださいね。`,
      movedScript: (greeting) =>
        `${greeting}緊急のお知らせです！キッチンから離れたようです。コンロの火をすぐ確認してください！`,
      movedAlarmText: (greeting, meters) =>
        `${greeting}緊急のお知らせです！約${meters}メートル移動しました。コンロの火をすぐ確認してください！`,
      timeoutAlarmText: (greeting, taskLabel) =>
        `${greeting}お知らせです！${taskLabel}の時間になりました。コンロの火を確認してください！`,
      midwayScript: (greeting, taskLabel) =>
        `${greeting}お知らせです。${taskLabel}を加熱中です。ときどき火加減と水加減を見てくださいね。`,
      midwayFallbackText: (greeting, taskLabel, mins) =>
        `${greeting}${taskLabel}を始めて${mins}分経ちました。火加減をご確認ください。`,
      dismissScript: (greeting) => `${greeting}はい、見守りを終了しました。お鍋が熱いので気をつけてくださいね。`,
      previewScript: (greeting) => `${greeting}こんにちは！お料理の見守りはお任せください。時間になったらこの声でお知らせしますね！`,
    },
  },

  id: {
    defaultAppName: 'Penjaga Kompor',
    presets: {
      soup: 'Sup / Panaskan',
      stew: 'Semur / Rebus',
      boil: 'Masak Air',
      fry: 'Goreng / Tumis',
    },
    distanceOptions: {
      50: { label: '🎯 50m Sensitif', desc: 'Peringatan segera saat keluar rumah' },
      80: { label: '🏠 80m Standar', desc: 'Cegah error GPS apartemen' },
      150: { label: '🛡️ 150m Stabil', desc: 'Untuk sinyal GPS lemah' },
    },
    voicePicker: {
      featured: '🌟 Pilihan',
      all: (count) => `Semua (${count})`,
      female: (count) => `👩 Wanita (${count})`,
      male: (count) => `👨 Pria (${count})`,
      genderFemale: 'Wanita',
      genderMale: 'Pria',
    },
    home: {
      settingsBtn: 'Pengaturan',
      settingsBtnAria: 'Buka pengaturan keluarga dan sistem',
      step1Title: 'Sedang memasak apa?',
      selectedBadge: (mins) => `✓ ${mins} mnt`,
      minutesUnit: 'menit',
      step2Title: 'Atur waktu memasak',
      minusOneMin: '- 1 mnt',
      minusOneMinAria: 'Kurangi 1 menit',
      plusOneMin: '+ 1 mnt',
      plusOneMinAria: 'Tambah 1 menit',
      presetMinLabel: (mins) => `${mins} mnt`,
      startTitle: 'Mulai Jaga Kompor',
      startCountdown: (mins) => `🔥 Hitung mundur ${mins} mnt`,
      previewLoading: '⏳ Memuat suara...',
      previewBtn: '🔊 Tes Suara Pengingat',
      voiceSystemTag: 'Suara Sistem',
      voiceCustomTag: '🎙️ Suara Rekaman Keluarga',
      keepScreenTipPrefix: '💡 Jangan ',
      keepScreenTipStrong: 'kunci layar HP',
      keepScreenTipSuffix: ' (layar otomatis redup hemat daya)',
      runningBadge: (icon, label) => `${icon} ${label} · Dijaga`,
      elapsedLabel: (time) => `Berjalan ${time}`,
      remainingLabel: 'Sisa Waktu',
      pauseVoice: 'Jeda Suara',
      resumeVoice: 'Aktifkan Suara',
      gpsOffNotice: (meters) => `📍 Deteksi keluar rumah mati (atur ≥ ${meters}m di Pengaturan)`,
      stopBtn: '✅ Kompor Sudah Mati (Hentikan)',
      extend5Btn: '⏱️ + 5 menit',
      dimBtn: '🌙 Redupkan Layar',
      flameActiveLabel: 'NYALA',
      guideBtn: 'Panduan Bergambar',
      guideBtnAria: 'Buka panduan penggunaan bergambar',
    },
    guide: {
      title: 'Panduan Penggunaan Bergambar',
      subtitle: 'Dirancang ramah lansia & keluarga — jaga kompor dalam 3 langkah mudah',
      closeAria: 'Tutup panduan',
      closeBtn: 'Mengerti, Mulai Gunakan',
      steps: [
        {
          badge: 'Panduan 1',
          title: '3 Langkah Mudah Memulai',
          summary: 'Tombol besar agar mudah ditekan tanpa salah sentuh:',
          bullets: [
            'Langkah 1: Pilih jenis masakan (Sup/Panaskan, Semur, Masak Air, Goreng/Tumis).',
            'Langkah 2: Atur waktu dengan "- 1 mnt / + 1 mnt" atau tombol cepat (1–180 menit).',
            'Langkah 3: Tekan tombol oranye besar "Mulai Jaga Kompor" untuk menyalakan animasi api.',
          ],
          tip: 'Tips: Tekan "🔊 Tes Suara Pengingat" untuk memastikan volume ponsel terdengar jelas.',
        },
        {
          badge: 'Panduan 2',
          title: 'Animasi Api Kompor & Layar Redup ~30%',
          summary: 'Saat aktif, animasi api kompor menandakan masakan sedang dijaga:',
          bullets: [
            'Mode "🌙 Redupkan Layar" otomatis menurunkan kecerahan ke ~30% agar hemat baterai.',
            'Jangan tekan tombol daya untuk mengunci layar agar timer & GPS tetap berjalan.',
            'Ketuk layar di mana saja untuk mengembalikan kecerahan penuh.',
          ],
        },
        {
          badge: 'Panduan 3',
          title: 'Nada + Suara Pengingat & Matikan Pakai Suara',
          summary: 'Alarm berbunyi berulang hingga Anda konfirmasi kompor mati:',
          bullets: [
            'Memainkan nada bel lalu membacakan pesan suara secara penuh tanpa terpotong.',
            'Setelah mematikan kompor, tekan tombol hijau "✅ Kompor Sudah Mati".',
            'Saat tangan basah, cukup ucapkan "Kompor mati" atau "Matikan alarm" untuk menghentikan.',
          ],
        },
        {
          badge: 'Panduan 4',
          title: 'Alarm GPS Saat Keluar Rumah',
          summary: 'Mencegah lupa mematikan kompor saat keluar membawa ponsel:',
          bullets: [
            'Mencatat titik GPS dapur saat penjagaan dimulai.',
            'Jika menjauh melebihi jarak (standar 80m, opsi 50m/150m), sistem memverifikasi ulang 2,5 detik lalu membunyikan alarm darurat.',
          ],
        },
        {
          badge: 'Panduan 5',
          title: '🎙️ Rekam Suara Keluarga & Unggah Audio',
          summary: 'Siapkan rekaman suara keluarga atau bahasa daerah di "⚙️ Pengaturan" (tanpa API Key):',
          bullets: [
            'Tersedia 4 slot khusus (Waktu Habis, Keluar Rumah, Cek Tengah Masak, Balasan Matikan Kompor).',
            'Ketuk "🎙️ Rekam" (maks 30 dtk) atau "📁 Unggah Audio" untuk MP3 / M4A / WAV (maks 10 MB).',
            'Disimpan lokal di IndexedDB dan diputar paling utama; slot kosong memakai suara AI/sistem.',
          ],
        },
        {
          badge: 'Panduan 6',
          title: '🔊 Kontrol Volume Pengingat & Tes Suara',
          summary: 'Sesuaikan kenyaringan suara dengan suasana dapur:',
          bullets: [
            'Di "⚙️ Pengaturan", geser slider 10%–100% atau pilih preset (25% / 50% / 80% / 100%).',
            'Batas minimal 10% menjaga agar tidak bisu dan mengatur nada bel, AI, suara sistem, dan rekaman sekaligus.',
            'Tekan tombol tes di bawahnya untuk langsung mendengar volume terbaru.',
          ],
        },
        {
          badge: 'Panduan 7',
          title: '⚙️ Pengaturan Keluarga: 5 Bahasa & Privasi Lokal',
          summary: 'Ketuk "⚙️ Pengaturan" di kanan atas untuk setelan lengkap:',
          bullets: [
            'Mendukung 5 bahasa (Tionghoa, Inggris, Jepang, Indonesia, Vietnam) secara sinkron.',
            'Bisa langsung memakai suara sistem, atau tempel Gemini API Key gratis untuk 30 suara AI alami.',
            'API Key & preferensi hanya disimpan di browser lokal Anda, tidak pernah dikirim ke server.',
          ],
        },
        {
          badge: 'Panduan 8',
          title: '📱 Tambah ke Layar Utama HP (Tanpa Unduh App)',
          summary: 'Buka satu ketukan seperti aplikasi asli:',
          bullets: [
            'iPhone (Safari): Ketuk ikon Bagikan (↑) → "Tambah ke Layar Utama".',
            'Android (Chrome): Ketuk menu (⋮) → "Tambahkan ke layar utama" atau "Instal aplikasi".',
          ],
        },
      ],
      safetyTitle: '⚠️ Peringatan Keamanan (Alat Bantu)',
      safetyBody:
        'Mengunci layar atau penghemat baterai ponsel dapat menghentikan timer/GPS browser. Tetap gunakan pengaman kompor fisik atau timer dapur.',
    },
    dimOverlay: {
      ariaWake: 'Layar diredupkan untuk hemat baterai. Ketuk di mana saja untuk menyalakan.',
      statusLabel: (taskLabel) => `🔥 ${taskLabel} · Dijaga`,
      subtitle: '🌙 Kecerahan ~30% (timer & GPS aktif, jangan kunci layar)',
      wakeHint: 'Ketuk layar di mana saja untuk kecerahan normal',
    },
    alarm: {
      dialogAria: 'Peringatan Darurat Kompor',
      movedTitle: (meters) => `Terdeteksi Keluar Rumah (~${meters}m)!`,
      timeoutTitle: 'Waktu Habis! Segera Matikan Kompor!',
      movedBody: (taskLabel) => `Penjagaan "${taskLabel}" belum dimatikan. Segera periksa kompor atau kembali sekarang!`,
      timeoutBody: (taskLabel, elapsed) => `"${taskLabel}" sudah dimasak selama ${elapsed}. Konfirmasi kompor mati untuk hentikan alarm!`,
      stopBtn: '✅ Kompor Sudah Mati (Hentikan)',
      voiceReadyFallback: '🎙️ Katakan "Kompor mati" atau "Matikan alarm" kapan saja',
      extendBtn: '⏱️ Masih di dapur — tambah 5 menit',
    },
    settings: {
      backBtn: 'Kembali',
      title: 'Pengaturan Keluarga & Sistem',
      languageSectionTitle: 'Bahasa Aplikasi & Suara',
      languageHint: 'Mengubah teks layar, suara pengingat, kata kunci suara, dan nama menu bawaan.',
      missingSystemVoiceHint:
        '⚠️ Browser ini belum memiliki paket suara bawaan untuk bahasa ini. Tempelkan Gemini API Key gratis di bawah atau gunakan Microsoft Edge / HP.',
      voiceSectionTitle: 'Suara Pengingat & Gemini AI',
      voiceBadgeAi: '✨ 30 Suara AI Aktif',
      voiceBadgeSystem: '📢 Suara Sistem Bawaan',
      noKeyTitle: 'Mengapa suara terdengar seperti robot?',
      noKeyDesc:
        'Tanpa Gemini API Key, aplikasi memakai suara bawaan browser. Tempelkan Gemini API Key gratis/berbayar di bawah (disimpan lokal di HP Anda saja—tidak pernah dikirim keluar) untuk mengaktifkan 30 suara manusia AI!',
      hasKeyDesc: (count, voiceText, fromEnv) =>
        `✅ ${count} Key siap${fromEnv ? ' (dari env)' : ''} (lokal saja). Suara aktif: ${voiceText}`,
      envSuffix: ' (dari env)',
      apiKeyLabel: 'Google Gemini API Key (bisa pakai Key gratis, simpan lokal saja)',
      apiKeyPlaceholder: 'AIza... (bisa tempel banyak Key dipisah koma/baris baru)',
      hideKeyAria: 'Sembunyikan Key',
      showKeyAria: 'Tampilkan Key',
      clearKeyAria: 'Hapus Key',
      liveModelLabel: 'Model Suara AI (Live API)',
      testConnBtn: '🔌 Tes Koneksi Suara AI',
      testingConnBtn: '⏳ Menguji koneksi...',
      switchModelBtn: (model) => `Pakai ${model}`,
      switchedModelMsg: (model) => `Beralih ke model cadangan: ${model}`,
      pickVoiceTitle: 'Pilih Suara Pengingat (30 Suara AI)',
      currentVoiceLabel: (voiceText) => `Aktif: ${voiceText}`,
      callerLabel: '👤 Panggilan:',
      callerPlaceholder: 'cth: Ibu, Nenek, Bapak',
      noCallerBtn: 'Tanpa nama',
      previewVoiceBtn: '🔊 Tes Nada & Suara Sekarang',
      previewingVoiceBtn: '⏳ Memuat suara tes...',
      volumeTitle: '🔊 Volume Pengingat',
      volumeDesc: 'Mengatur kenyaringan nada dan suara pengingat (minimal 10% demi keamanan)',
      volumeSliderAria: 'Atur persentase volume pengingat',
      volumePresets: {
        25: '25% Pelan',
        50: '50% Sedang',
        80: '80% Keras',
        100: '100% Maks',
      },
      presetsSectionTitle: 'Ubah Menu Masakan',
      resetPresetsBtn: 'Reset Bawaan',
      minShort: 'mnt',
      safetySectionTitle: 'Aturan Keamanan',
      gpsTitle: (meters) => `📍 Peringatan Keluar Rumah (≥ ${meters}m terverifikasi)`,
      gpsDesc: 'Mencatat lokasi kompor saat mulai; berbunyi jika menjauh dan terkonfirmasi 2,5 detik kemudian.',
      midwayTitle: (mins) => `🔁 Pengingat Berkala (tiap ${mins} menit)`,
      midwayDesc: 'Mengingatkan dengan lembut untuk mengecek api dan air masakan.',
      customIntervalLabel: 'Interval khusus:',
      minutesRangeLabel: 'menit (1–60)',
      voiceDismissTitle: '🎙️ Hentikan via Suara ("Kompor mati / Matikan alarm")',
      voiceDismissDescSupported: 'Ucapkan "Kompor mati" atau "Matikan alarm" tanpa menyentuh layar.',
      voiceDismissDescUnsupported: 'Browser ini tidak mendukung pengenalan suara (gunakan Chrome/Safari).',
      autoDimTitle: '🌙 Waktu Tunda Redup Otomatis',
      autoDimOff: 'Mati',
      autoDimSec: (sec) => `${sec} dtk`,
      appearanceSectionTitle: 'Tampilan & Ukuran Huruf Lansia',
      appNameLabel: 'Nama Aplikasi',
      themeLabel: 'Tema Layar',
      themeDark: '🌙 Mode Gelap',
      themeLight: '☀️ Mode Terang',
      textSizeLabel: 'Ukuran Teks Utama',
      textSizeLarge: '🅰️ Besar (Standar)',
      textSizeXLarge: '🔠 Sangat Besar',
      doneBtn: '✅ Selesai & Kembali',
      customVoice: {
        title: '🎙️ Rekam Suara Keluarga / Unggah Audio',
        badgeCount: (count) => `${count}/4 terpasang`,
        desc: 'Rekam suara bahasa daerah/keluarga atau unggah MP3 / M4A / WAV (disimpan lokal, tanpa API Key). Slot yang diisi diputar paling utama; lainnya pakai suara AI/sistem.',
        recordNotSupported: 'Browser ini tidak mendukung rekam langsung, silakan unggah file audio.',
        recordBtn: '🎙️ Rekam',
        stopRecordBtn: (sec) => `⏹️ Berhenti (${sec}s)`,
        uploadBtn: '📁 Unggah Audio',
        previewBtn: '▶️ Putar',
        deleteBtn: '🗑️ Hapus',
        statusRecorded: (sec) => `✅ Direkam (${sec} dtk)`,
        statusUploaded: (name, sec) => `✅ Diunggah "${name}" (${sec} dtk)`,
        statusEmpty: 'Belum diisi (pakai suara AI / Sistem)',
        savedNotice: (slotTitle) => `✅ Suara lokal untuk "${slotTitle}" disimpan!`,
        micDeniedError: '⚠️ Izin mikrofon ditolak. Aktifkan izin atau unggah file audio.',
        fileTooLargeError: '⚠️ File lebih dari 10 MB. Pilih klip audio yang lebih pendek.',
        invalidAudioError: '⚠️ Format audio tidak terbaca. Gunakan MP3, M4A, atau WAV.',
        saveFailedError: '⚠️ Gagal menyimpan ke perangkat. Periksa ruang penyimpanan.',
        slots: {
          timeout: { title: '⏰ Waktu Habis', hint: 'Contoh: "Bu, waktunya habis, matikan kompor sekarang!"' },
          moved: { title: '📍 Keluar Rumah', hint: 'Contoh: "Awas, Anda keluar rumah tapi kompor masih nyala!"' },
          midway: { title: '🔁 Cek Tengah Masak', hint: 'Contoh: "Jangan lupa cek api dan air masakannya ya."' },
          dismiss: { title: '✅ Balasan Matikan Kompor', hint: 'Contoh: "Baik, kompor sudah mati. Hati-hati panci panas!"' },
        },
      },
    },
    runtime: {
      voiceUnsupported: '🔇 Pengenalan suara tidak didukung; gunakan tombol hijau.',
      voiceListening: '🎙️ Siap mendengar: katakan "Kompor mati" atau "Matikan alarm"',
      voiceHeard: (snippet) => `🎙️ Terdengar: "${snippet}" (katakan "Kompor mati")`,
      voiceMicDenied: '🎙️ Izin mikrofon ditolak; gunakan tombol hijau.',
      voiceStartFailed: '🎙️ Gagal memulai suara; gunakan tombol hijau.',
      voicePaused: '🔇 Kontrol suara dijeda (ketuk tombol kanan untuk aktifkan)',
      voiceNoKeyMode: '🔔 Nada kereta 3x + Suara Sistem aktif (tanpa Key)',
      voiceLoading: (voiceLabel) => `⏳ Memuat suara AI "${voiceLabel}"...`,
      voiceLoaded: (voiceLabel) => `🎙️ Suara AI "${voiceLabel}" siap`,
      voiceLoadingProgress: (voiceLabel, loaded, total) => `🎙️ Memuat suara AI "${voiceLabel}" (${loaded}/${total})...`,
      voiceNoKeyDouble: '🔔 Nada 3x + Suara Sistem aktif',
      voiceNoSystemVoice: '🔔 Paket suara sistem untuk bahasa ini tidak tersedia (hanya nada aktif; pakai Edge atau Gemini Key gratis)',
      voiceErrorFallback: (hint) => `🔔 Suara AI bermasalah${hint}; beralih ke suara sistem`,
      previewPreparing: '⏳ Menyiapkan tes nada & suara...',
      previewAudioBlocked: '⚠️ Audio diblokir browser. Periksa volume HP.',
      previewNoKeyDone: '🔔🔊 Tanpa API Key: memutar nada + suara sistem (isi Key gratis di Pengaturan untuk suara AI)',
      previewNoSystemVoice:
        '🔔 Hanya memutar nada: browser ini tidak memiliki suara sistem untuk bahasa ini (pakai Microsoft Edge atau Gemini API Key gratis).',
      previewAiFailed: (hint) => `⚠️ Suara AI gagal${hint}; memutar suara sistem`,
      previewCachedDone: (voiceLabel) => `🔔🎙️ Memutar nada + cache lokal "${voiceLabel}"!`,
      previewPlayingDone: (voiceLabel) => `🔔🎙️ Memutar nada + suara AI "${voiceLabel}"!`,
      previewError: '⚠️ Tes suara gagal. Periksa jaringan atau volume.',
      voiceCustomLoaded: '🎙️ Suara rekaman/unggahan keluarga siap (prioritas lokal)',
      previewCustomDone: '🔔🎙️ Memainkan nada + suara rekaman keluarga Anda!',
      gpsOff: '📍 Deteksi keluar rumah dimatikan (hanya timer)',
      gpsUnsupported: '📍 GPS tidak didukung perangkat ini (hanya timer)',
      gpsAcquiring: '📍 Mengunci koordinat GPS awal...',
      gpsPermissionDenied: '📍 Izin lokasi ditolak (penjagaan timer tetap aktif)',
      gpsWeakSignal: '📍 Sinyal GPS lemah; mencoba ulang sementara timer berjalan',
      gpsLocked: (acc, threshold) => `GPS terkunci (±${acc}m · alarm jika menjauh ≥ ${threshold}m)`,
      gpsCoarse: (acc) => `Akurasi GPS kasar (±${acc}m); menunggu sinyal lebih akurat`,
      gpsSuspectMove: (dist) => `🔍 Terdeteksi pindah ~${dist}m, verifikasi dalam 2,5 dtk...`,
      gpsVerifyWeak: (threshold) => `GPS terkunci (≥ ${threshold}m · sinyal verifikasi lemah dilewati)`,
      gpsConfirmedMoved: (dist) => `🚨 Terkonfirmasi menjauh ${dist} meter!`,
      gpsDriftCleared: (threshold) => `Sinyal GPS stabil; penjagaan aktif (≥ ${threshold}m)`,
      gpsGuardActive: (dist, threshold) => `📍 Jarak ~${dist}m dari kompor (batas ${threshold}m)`,
      dismissedByVoice: (spoken) => `✅ Terdengar "${spoken || 'kompor mati'}". Penjagaan dimatikan—hati-hati panci panas!`,
      dismissedByButton: '✅ Kompor dikonfirmasi mati. Penjagaan selesai dengan aman!',
      liveNeedKey: 'Masukkan Gemini API Key terlebih dahulu',
      liveSuccess: (keyTag, model) => `Koneksi Live API berhasil! ${keyTag}(${model})`,
      liveFallbackFound: (model, reason, keyTag, fallback) =>
        `${model} gagal (${reason}); cadangan ${keyTag}${fallback} berfungsi.`,
      liveAllFailed: (model, count, reason) => `Live API (${model}) gagal pada ${count} Key: ${reason}`,
      liveTimeout: 'Waktu koneksi habis',
      liveInitFailed: 'Inisialisasi gagal',
      liveWsClosed: (code) => `WebSocket tertutup (Code ${code})`,
    },
    voicePrompts: {
      systemInstruction:
        'Anda adalah asisten keamanan dapur yang ramah dan penuh perhatian. Bacakan teks di dalam tanda kutip apa adanya dalam bahasa Indonesia yang alami dan hangat tanpa kata tambahan.',
      readPrompt: (text) => `Bacakan kalimat berikut dengan nada ramah dan alami dalam bahasa Indonesia, tanpa kata pembuka:\n"${text}"`,
      ttsPrompt: (text) => `Bacakan dengan hangat dan jelas dalam bahasa Indonesia: ${text}`,
      timeoutScript: (greeting, taskLabel) =>
        `${greeting}Pengingat! Waktu untuk ${taskLabel} sudah habis. Segera periksa dan matikan kompor sekarang!`,
      movedScript: (greeting) =>
        `${greeting}Peringatan darurat! Anda terdeteksi menjauh dari dapur. Segera periksa kompor atau kembali sekarang!`,
      movedAlarmText: (greeting, meters) =>
        `${greeting}Peringatan darurat! Anda menjauh sekitar ${meters} meter. Segera periksa kompor di rumah!`,
      timeoutAlarmText: (greeting, taskLabel) =>
        `${greeting}Pengingat! Waktu ${taskLabel} sudah selesai. Pastikan kompor sudah dimatikan!`,
      midwayScript: (greeting, taskLabel) =>
        `${greeting}Pengingat ringan: ${taskLabel} masih dimasak. Jangan lupa cek api dan airnya ya.`,
      midwayFallbackText: (greeting, taskLabel, mins) =>
        `${greeting}${taskLabel} sudah berjalan ${mins} menit. Jangan lupa cek kompor ya.`,
      dismissScript: (greeting) => `${greeting}Baik, penjagaan kompor dimatikan. Hati-hati memegang panci panas ya!`,
      previewScript: (greeting) =>
        `${greeting}Halo! Saya siap membantu menjaga kompor dan mengingatkan Anda dengan suara ini saat waktunya tiba!`,
    },
  },

  vi: {
    defaultAppName: 'Trông Bếp An Toàn',
    presets: {
      soup: 'Nấu canh / Hâm',
      stew: 'Kho / Ninh hầm',
      boil: 'Đun nước sôi',
      fry: 'Chiên / Xào',
    },
    distanceOptions: {
      50: { label: '🎯 50m Nhạy cao', desc: 'Báo ngay khi vừa ra khỏi cửa' },
      80: { label: '🏠 80m Chuẩn', desc: 'Chống nhiễu GPS chung cư' },
      150: { label: '🛡️ 150m Ổn định', desc: 'Dùng khi sóng GPS yếu' },
    },
    voicePicker: {
      featured: '🌟 Đề xuất',
      all: (count) => `Tất cả (${count})`,
      female: (count) => `👩 Giọng nữ (${count})`,
      male: (count) => `👨 Giọng nam (${count})`,
      genderFemale: 'Nữ',
      genderMale: 'Nam',
    },
    home: {
      settingsBtn: 'Cài đặt',
      settingsBtnAria: 'Mở cài đặt gia đình và hệ thống',
      step1Title: 'Bạn đang nấu món gì?',
      selectedBadge: (mins) => `✓ ${mins} phút`,
      minutesUnit: 'phút',
      step2Title: 'Điều chỉnh thời gian nấu',
      minusOneMin: '- 1 phút',
      minusOneMinAria: 'Giảm 1 phút',
      plusOneMin: '+ 1 phút',
      plusOneMinAria: 'Tăng 1 phút',
      presetMinLabel: (mins) => `${mins} phút`,
      startTitle: 'Bắt đầu trông bếp',
      startCountdown: (mins) => `🔥 Đếm ngược ${mins} phút`,
      previewLoading: '⏳ Đang tải âm thanh...',
      previewBtn: '🔊 Nghe thử âm báo',
      voiceSystemTag: 'Giọng hệ thống',
      voiceCustomTag: '🎙️ Giọng người nhà tự ghi',
      keepScreenTipPrefix: '💡 Vui lòng ',
      keepScreenTipStrong: 'không khóa màn hình',
      keepScreenTipSuffix: ' (tự giảm sáng tiết kiệm pin)',
      runningBadge: (icon, label) => `${icon} ${label} · Đang trông`,
      elapsedLabel: (time) => `Đã nấu ${time}`,
      remainingLabel: 'Thời gian còn lại',
      pauseVoice: 'Tạm dừng thoại',
      resumeVoice: 'Bật giọng nói',
      gpsOffNotice: (meters) => `📍 Đã tắt GPS rời nhà (bật ≥ ${meters}m trong Cài đặt)`,
      stopBtn: '✅ Đã tắt bếp (Dừng báo)',
      extend5Btn: '⏱️ + 5 phút',
      dimBtn: '🌙 Giảm sáng màn hình',
      flameActiveLabel: 'ĐANG BẬT',
      guideBtn: 'Hướng dẫn bằng hình',
      guideBtnAria: 'Mở hướng dẫn sử dụng có hình minh họa',
    },
    guide: {
      title: 'Hướng Dẫn Sử Dụng Chi Tiết',
      subtitle: 'Thiết kế thân thiện cho người lớn tuổi & gia đình với 3 bước đơn giản',
      closeAria: 'Đóng hướng dẫn',
      closeBtn: 'Đã hiểu, Bắt đầu dùng',
      steps: [
        {
          badge: 'Hình 1',
          title: '3 Bước Bắt Đầu Trông Bếp',
          summary: 'Nút bấm lớn rõ ràng, tránh chạm nhầm:',
          bullets: [
            'Bước 1: Chọn món đang nấu (Nấu canh, Kho/Ninh, Đun nước sôi, Chiên/Xào).',
            'Bước 2: Chỉnh phút bằng nút "- 1 phút / + 1 phút" hoặc nút chọn nhanh (1–180 phút).',
            'Bước 3: Bấm nút cam lớn "Bắt đầu trông bếp" để bật hoạt ảnh ngọn lửa và đếm ngược.',
          ],
          tip: 'Mẹo: Bấm "🔊 Nghe thử âm báo" trước để kiểm tra âm lượng điện thoại.',
        },
        {
          badge: 'Hình 2',
          title: 'Ngọn Lửa Bếp Ga & Giảm Sáng ~30%',
          summary: 'Khi đang đếm ngược, bếp lửa hiển thị trực quan trạng thái đun nấu:',
          bullets: [
            'Chế độ "🌙 Giảm sáng màn hình" hạ độ sáng còn ~30% giúp dịu mắt và tiết kiệm pin.',
            'Vui lòng không bấm nút nguồn khóa màn hình để trình duyệt không tạm dừng hẹn giờ.',
            'Chạm nhẹ vào bất kỳ đâu trên màn hình tối để bật sáng trở lại ngay lập tức.',
          ],
        },
        {
          badge: 'Hình 3',
          title: 'Chuông + Giọng Nói & Tắt Bằng Lời Nói',
          summary: 'Hệ thống nhắc liên tục đến khi bạn xác nhận đã tắt bếp:',
          bullets: [
            'Phát chuông 3 âm rồi đọc trọn vẹn lời nhắc trước khi lặp lại chu kỳ mới.',
            'Khi đã tắt bếp, bấm nút xanh "✅ Đã tắt bếp (Dừng báo)".',
            'Nếu tay đang ướt, hãy nói trực tiếp "Đã tắt bếp" hoặc "Tắt báo" để dừng tự động.',
          ],
        },
        {
          badge: 'Hình 4',
          title: 'Cảnh Báo GPS Khi Đi Khỏi Nhà',
          summary: 'Tránh trường hợp ra khỏi nhà mà quên bếp vẫn đang bật:',
          bullets: [
            'Lưu tọa độ GPS tại bếp khi bạn nhấn bắt đầu trông bếp.',
            'Nếu mang điện thoại đi xa hơn mức cài đặt (mặc định 80m; chọn 50m/150m), máy sẽ kiểm tra lại sau 2,5 giây rồi phát báo động khẩn cấp.',
          ],
        },
        {
          badge: 'Hình 5',
          title: '🎙️ Ghi Âm Giọng Người Nhà & Tải File Âm Thanh',
          summary: 'Chuẩn bị giọng nói thân quen hoặc tiếng địa phương trong "⚙️ Cài đặt" (không cần API Key):',
          bullets: [
            'Có 4 mục riêng biệt (Hết giờ, Đi khỏi nhà, Nhắc giữa chừng, Đáp khi tắt bếp).',
            'Bấm "🎙️ Ghi âm" (tối đa 30 giây) hoặc "📁 Tải file lên" cho MP3 / M4A / WAV (tối đa 10 MB).',
            'Lưu cục bộ trong IndexedDB và ưu tiên phát trước; mục chưa cài sẽ dùng giọng AI hoặc hệ thống.',
          ],
        },
        {
          badge: 'Hình 6',
          title: '🔊 Điều Chỉnh Âm Lượng & Nghe Thử Ngay',
          summary: 'Tùy chỉnh độ lớn âm báo phù hợp không gian bếp và thính giác:',
          bullets: [
            'Trong "⚙️ Cài đặt", kéo thanh trượt 10%–100% hoặc chọn nhanh (25% / 50% / 80% / 100%).',
            'Giới hạn tối thiểu 10% tránh tắt tiếng nhầm, đồng bộ cho cả chuông, giọng AI, hệ thống và bản ghi.',
            'Bấm nút nghe thử ngay bên dưới để kiểm tra âm lượng thực tế.',
          ],
        },
        {
          badge: 'Hình 7',
          title: '⚙️ Cài Đặt Gia Đình: 5 Ngôn Ngữ & Bảo Mật Cục Bộ',
          summary: 'Bấm "⚙️ Cài đặt" ở góc trên bên phải để người thân tùy chỉnh:',
          bullets: [
            'Hỗ trợ đồng bộ 5 ngôn ngữ: Tiếng Trung, Anh, Nhật, Indonesia và Tiếng Việt.',
            'Dùng ngay giọng hệ thống hoặc dán Gemini API Key miễn phí để mở 30 giọng AI tự nhiên.',
            'API Key và cài đặt chỉ lưu cục bộ trên trình duyệt của bạn, tuyệt đối không gửi lên máy chủ.',
          ],
        },
        {
          badge: 'Hình 8',
          title: '📱 Thêm Vào Màn Hình Chính Điện Thoại',
          summary: 'Mở nhanh một chạm như ứng dụng mà không cần tải qua App Store:',
          bullets: [
            'iPhone (Safari): Bấm biểu tượng Chia sẻ (↑) → "Thêm vào MH chính".',
            'Android (Chrome): Bấm menu (⋮) → "Thêm vào Màn hình chính" hoặc "Cài đặt ứng dụng".',
          ],
        },
      ],
      safetyTitle: '⚠️ Lưu Ý An Toàn (Công Cụ Hỗ Trợ)',
      safetyBody:
        'Khóa màn hình hoặc chế độ tiết kiệm pin có thể tạm dừng bộ đếm/GPS. Luôn kết hợp thiết bị tự ngắt ga hoặc đồng hồ hẹn giờ vật lý.',
    },
    dimOverlay: {
      ariaWake: 'Màn hình đang giảm sáng tiết kiệm pin. Chạm bất kỳ đâu để sáng lại.',
      statusLabel: (taskLabel) => `🔥 ${taskLabel} · Đang trông`,
      subtitle: '🌙 Đang giảm sáng ~30% (đếm ngược & GPS vẫn chạy, không khóa máy)',
      wakeHint: 'Chạm vào màn hình để khôi phục độ sáng',
    },
    alarm: {
      dialogAria: 'Cảnh báo tắt bếp khẩn cấp',
      movedTitle: (meters) => `Phát hiện rời khỏi nhà (~${meters}m)!`,
      timeoutTitle: 'Hết giờ rồi! Hãy đi tắt bếp ngay!',
      movedBody: (taskLabel) => `Món "${taskLabel}" chưa được xác nhận tắt bếp. Vui lòng kiểm tra bếp hoặc quay lại ngay!`,
      timeoutBody: (taskLabel, elapsed) => `"${taskLabel}" đã nấu ${elapsed}. Hãy xác nhận đã tắt bếp để dừng chuông báo!`,
      stopBtn: '✅ Tôi đã tắt bếp (Dừng báo)',
      voiceReadyFallback: '🎙️ Có thể nói "Đã tắt bếp" hoặc "Tắt chuông" bất kỳ lúc nào',
      extendBtn: '⏱️ Vẫn đang trông bếp — thêm 5 phút',
    },
    settings: {
      backBtn: 'Quay lại màn hình chính',
      title: 'Cài đặt gia đình & hệ thống',
      languageSectionTitle: 'Ngôn ngữ giao diện & giọng nói',
      languageHint: 'Đồng bộ đổi ngôn ngữ hiển thị, lời nhắc giọng nói, từ khóa tắt báo và tên món mặc định.',
      missingSystemVoiceHint:
        '⚠️ Trình duyệt này không có sẵn gói giọng đọc tiếng Việt (Chrome trên máy tính thường thiếu giọng Việt nên dễ đọc từng chữ cái). Hãy dán Gemini API Key miễn phí bên dưới hoặc mở bằng Microsoft Edge (có giọng Hoài My tự nhiên) / điện thoại có TTS tiếng Việt.',
      voiceSectionTitle: 'Giọng nhắc nhở & Gemini AI',
      voiceBadgeAi: '✨ Đang bật 30 giọng AI',
      voiceBadgeSystem: '📢 Giọng hệ thống',
      noKeyTitle: 'Tại sao nghe giống giọng máy?',
      noKeyDesc:
        'Khi chưa nhập Gemini API Key, ứng dụng dùng giọng đọc mặc định của trình duyệt. Hãy dán Gemini API Key miễn phí hoặc trả phí bên dưới (chỉ lưu trên máy bạn, không gửi đi đâu) để bật 30 giọng AI tự nhiên!',
      hasKeyDesc: (count, voiceText, fromEnv) =>
        `✅ Đã có ${count} Key${fromEnv ? ' (từ env)' : ''} (chỉ lưu trên máy). Giọng đang chọn: ${voiceText}`,
      envSuffix: ' (từ env)',
      apiKeyLabel: 'Google Gemini API Key (dùng được Key miễn phí, chỉ lưu trên máy)',
      apiKeyPlaceholder: 'AIza... (dán nhiều Key cách nhau bằng dấu phẩy hoặc xuống dòng)',
      hideKeyAria: 'Ẩn Key',
      showKeyAria: 'Hiện Key',
      clearKeyAria: 'Xóa Key',
      liveModelLabel: 'Mô hình giọng nói AI (Live API)',
      testConnBtn: '🔌 Kiểm tra kết nối AI',
      testingConnBtn: '⏳ Đang kiểm tra...',
      switchModelBtn: (model) => `Chuyển sang ${model}`,
      switchedModelMsg: (model) => `Đã chuyển sang mô hình dự phòng: ${model}`,
      pickVoiceTitle: 'Chọn giọng nhắc nhở (30 giọng AI)',
      currentVoiceLabel: (voiceText) => `Đang chọn: ${voiceText}`,
      callerLabel: '👤 Cách xưng hô:',
      callerPlaceholder: 'VD: Mẹ ơi, Bà ơi, Bố ơi',
      noCallerBtn: 'Không xưng hô',
      previewVoiceBtn: '🔊 Nghe thử chuông & giọng nói',
      previewingVoiceBtn: '⏳ Đang tải âm thanh thử...',
      volumeTitle: '🔊 Điều chỉnh âm lượng nhắc',
      volumeDesc: 'Chỉnh âm lượng cho cả chuông và giọng nói (tối thiểu 10% để đảm bảo an toàn)',
      volumeSliderAria: 'Chỉnh phần trăm âm lượng nhắc',
      volumePresets: {
        25: '25% Nhẹ',
        50: '50% Vừa',
        80: '80% Lớn',
        100: '100% Tối đa',
      },
      presetsSectionTitle: 'Tùy chỉnh món nấu mặc định',
      resetPresetsBtn: 'Khôi phục mặc định',
      minShort: 'phút',
      safetySectionTitle: 'Quy tắc bảo vệ an toàn',
      gpsTitle: (meters) => `📍 Cảnh báo rời khỏi nhà (xác minh ≥ ${meters}m)`,
      gpsDesc: 'Lưu vị trí khi bật bếp; báo động nếu đi xa và xác nhận lại sau 2,5 giây.',
      midwayTitle: (mins) => `🔁 Nhắc nhẹ giữa chừng (mỗi ${mins} phút)`,
      midwayDesc: 'Nhắc nhẹ kiểm tra ngọn lửa và lượng nước trong nồi.',
      customIntervalLabel: 'Khoảng thời gian:',
      minutesRangeLabel: 'phút (1–60)',
      voiceDismissTitle: '🎙️ Tắt báo bằng giọng nói ("Đã tắt bếp / Tắt chuông")',
      voiceDismissDescSupported: 'Không cần chạm màn hình, chỉ cần nói "Đã tắt bếp" hoặc "Tắt chuông".',
      voiceDismissDescUnsupported: 'Trình duyệt không hỗ trợ nhận diện giọng nói (nên dùng Chrome/Safari).',
      autoDimTitle: '🌙 Thời gian chờ tự giảm sáng',
      autoDimOff: 'Tắt',
      autoDimSec: (sec) => `${sec} giây`,
      appearanceSectionTitle: 'Giao diện & Cỡ chữ cho người lớn tuổi',
      appNameLabel: 'Tên hiển thị ứng dụng',
      themeLabel: 'Chủ đề màu sắc',
      themeDark: '🌙 Chế độ tối',
      themeLight: '☀️ Chế độ sáng',
      textSizeLabel: 'Cỡ chữ màn hình chính',
      textSizeLarge: '🅰️ Chữ lớn (Mặc định)',
      textSizeXLarge: '🔠 Chữ cực lớn',
      doneBtn: '✅ Lưu & Quay lại',
      customVoice: {
        title: '🎙️ Ghi Âm Giọng Người Nhà / Tải File Âm Thanh',
        badgeCount: (count) => `Đã cài ${count}/4 mục`,
        desc: 'Ghi âm giọng địa phương/người thân hoặc tải tệp MP3 / M4A / WAV (lưu cục bộ, không cần API Key). Mục đã cài sẽ được ưu tiên phát trước.',
        recordNotSupported: 'Trình duyệt không hỗ trợ ghi trực tiếp, bạn vẫn có thể tải tệp âm thanh lên.',
        recordBtn: '🎙️ Ghi âm',
        stopRecordBtn: (sec) => `⏹️ Dừng (${sec}s)`,
        uploadBtn: '📁 Tải file lên',
        previewBtn: '▶️ Nghe thử',
        deleteBtn: '🗑️ Xóa',
        statusRecorded: (sec) => `✅ Đã ghi âm (${sec} giây)`,
        statusUploaded: (name, sec) => `✅ Đã tải "${name}" (${sec} giây)`,
        statusEmpty: 'Chưa cài (dùng giọng AI / Hệ thống)',
        savedNotice: (slotTitle) => `✅ Đã lưu âm thanh cục bộ cho "${slotTitle}"!`,
        micDeniedError: '⚠️ Không mở được micro. Hãy cấp quyền micro hoặc tải file lên.',
        fileTooLargeError: '⚠️ File vượt quá 10 MB. Vui lòng chọn đoạn âm thanh ngắn hơn.',
        invalidAudioError: '⚠️ Không đọc được định dạng này. Hãy thử MP3, M4A hoặc WAV.',
        saveFailedError: '⚠️ Lưu cục bộ thất bại. Vui lòng kiểm tra bộ nhớ trình duyệt.',
        slots: {
          timeout: { title: '⏰ Báo hết giờ nấu', hint: 'Ví dụ: "Mẹ ơi, hết giờ rồi, tắt bếp ngay nhé!"' },
          moved: { title: '📍 Báo đi khỏi nhà', hint: 'Ví dụ: "Khoan đã! Bạn đi ra ngoài mà bếp vẫn đang bật!"' },
          midway: { title: '🔁 Nhắc nhẹ giữa chừng', hint: 'Ví dụ: "Nhớ xem lại lửa và nước trong nồi nhé!"' },
          dismiss: { title: '✅ Đáp lại khi tắt bếp', hint: 'Ví dụ: "Vâng, đã tắt bếp rồi, cẩn thận bỏng tay nhé!"' },
        },
      },
    },
    runtime: {
      voiceUnsupported: '🔇 Trình duyệt không hỗ trợ giọng nói, hãy dùng nút màu xanh.',
      voiceListening: '🎙️ Đang chờ lệnh: nói "Đã tắt bếp" hoặc "Tắt chuông"',
      voiceHeard: (snippet) => `🎙️ Đã nghe: "${snippet}" (hãy nói "Đã tắt bếp")`,
      voiceMicDenied: '🎙️ Chưa cấp quyền micro, vui lòng dùng nút màu xanh.',
      voiceStartFailed: '🎙️ Không bật được nhận diện giọng nói.',
      voicePaused: '🔇 Đã tạm dừng nhận diện giọng nói (bấm nút bên phải để bật lại)',
      voiceNoKeyMode: '🔔 Chuông tàu 3 hồi + Giọng hệ thống đang bật (không cần Key)',
      voiceLoading: (voiceLabel) => `⏳ Đang tải giọng AI "${voiceLabel}"...`,
      voiceLoaded: (voiceLabel) => `🎙️ Đã tải giọng AI "${voiceLabel}"`,
      voiceLoadingProgress: (voiceLabel, loaded, total) => `🎙️ Đang tải giọng AI "${voiceLabel}" (${loaded}/${total})...`,
      voiceNoKeyDouble: '🔔 Chuông 3 hồi + Giọng hệ thống đang bật',
      voiceNoSystemVoice: '🔔 Trình duyệt thiếu gói giọng Việt (chỉ phát chuông để tránh đọc từng chữ cái; hãy dùng Edge hoặc nhập Gemini API Key miễn phí)',
      voiceErrorFallback: (hint) => `🔔 Lỗi kết nối giọng AI${hint}; đã chuyển sang giọng hệ thống`,
      previewPreparing: '⏳ Đang chuẩn bị chuông và giọng nói...',
      previewAudioBlocked: '⚠️ Trình duyệt chặn âm thanh. Hãy kiểm tra âm lượng.',
      previewNoKeyDone: '🔔🔊 Chưa có API Key: đã phát chuông + giọng hệ thống (nhập Key miễn phí trong Cài đặt để bật giọng AI)',
      previewNoSystemVoice:
        '🔔 Chỉ phát chuông báo: trình duyệt này thiếu gói giọng tiếng Việt (nên không đọc thành từng chữ). Hãy dùng Microsoft Edge hoặc nhập Gemini API Key miễn phí!',
      previewAiFailed: (hint) => `⚠️ Lỗi giọng AI${hint}; đã phát bằng giọng hệ thống`,
      previewCachedDone: (voiceLabel) => `🔔🎙️ Đã phát chuông + giọng "${voiceLabel}" từ bộ nhớ đệm!`,
      previewPlayingDone: (voiceLabel) => `🔔🎙️ Đang phát thử chuông + giọng AI "${voiceLabel}"!`,
      previewError: '⚠️ Lỗi phát thử. Vui lòng kiểm tra mạng hoặc âm lượng.',
      voiceCustomLoaded: '🎙️ Đã tải giọng người nhà tự ghi (ưu tiên cục bộ)',
      previewCustomDone: '🔔🎙️ Đã phát chuông + giọng người nhà tự ghi của bạn!',
      gpsOff: '📍 Đã tắt GPS rời nhà (chỉ dùng hẹn giờ)',
      gpsUnsupported: '📍 Thiết bị không hỗ trợ GPS (chỉ dùng hẹn giờ)',
      gpsAcquiring: '📍 Đang định vị tọa độ GPS ban đầu...',
      gpsPermissionDenied: '📍 Chưa cấp quyền vị trí (hẹn giờ vẫn hoạt động bình thường)',
      gpsWeakSignal: '📍 Sóng GPS yếu, đang thử lại trong khi vẫn đếm ngược',
      gpsLocked: (acc, threshold) => `Đã khóa GPS (±${acc}m · báo khi đi xa ≥ ${threshold}m)`,
      gpsCoarse: (acc) => `GPS chưa chính xác (±${acc}m); đang chờ tín hiệu tốt hơn`,
      gpsSuspectMove: (dist) => `🔍 Phát hiện di chuyển ~${dist}m, kiểm tra lại sau 2,5 giây...`,
      gpsVerifyWeak: (threshold) => `Đã khóa GPS (≥ ${threshold}m · bỏ qua lần đo yếu)`,
      gpsConfirmedMoved: (dist) => `🚨 Xác nhận đã di chuyển ${dist} mét!`,
      gpsDriftCleared: (threshold) => `Đã loại bỏ nhiễu GPS, tiếp tục trông bếp (≥ ${threshold}m)`,
      gpsGuardActive: (dist, threshold) => `📍 Cách bếp khoảng ${dist}m (ngưỡng ${threshold}m)`,
      dismissedByVoice: (spoken) => `✅ Đã nghe "${spoken || 'tắt bếp'}". Đã tắt nhắc nhở—cẩn thận nồi nóng!`,
      dismissedByButton: '✅ Đã xác nhận tắt bếp. Kết thúc trông bếp an toàn!',
      liveNeedKey: 'Vui lòng nhập Gemini API Key trước',
      liveSuccess: (keyTag, model) => `Kết nối Live API thành công! ${keyTag}(${model})`,
      liveFallbackFound: (model, reason, keyTag, fallback) =>
        `${model} không khả dụng (${reason}); mô hình dự phòng ${keyTag}${fallback} hoạt động.`,
      liveAllFailed: (model, count, reason) => `Live API (${model}) thất bại trên ${count} Key: ${reason}`,
      liveTimeout: 'Hết thời gian kết nối',
      liveInitFailed: 'Khởi tạo thất bại',
      liveWsClosed: (code) => `Đóng WebSocket (Code ${code})`,
    },
    voicePrompts: {
      systemInstruction:
        'Bạn là trợ lý an toàn nhà bếp người Việt Nam thân thiện và chu đáo. Hãy đọc trôi chảy, liền mạch từng câu hoàn chỉnh bằng tiếng Việt chuẩn tự nhiên, tuyệt đối không đánh vần từng chữ cái và không thêm lời mở đầu.',
      readPrompt: (text) =>
        `Hãy đọc to, trôi chảy thành câu tiếng Việt tự nhiên và ấm áp (tuyệt đối không đánh vần từng chữ cái, không thêm lời mở đầu):\n"${text}"`,
      ttsPrompt: (text) => `Hãy đọc trôi chảy, rõ ràng và ấm áp bằng tiếng Việt (không đánh vần): ${text}`,
      timeoutScript: (greeting, taskLabel) =>
        `${greeting}Nhắc nhở! Món ${taskLabel} đã hết thời gian hẹn. Hãy kiểm tra và tắt bếp ngay nhé!`,
      movedScript: (greeting) =>
        `${greeting}Cảnh báo khẩn cấp! Bạn đã mang điện thoại đi xa khỏi bếp. Hãy kiểm tra bếp ở nhà ngay lập tức!`,
      movedAlarmText: (greeting, meters) =>
        `${greeting}Cảnh báo khẩn cấp! Bạn đã di chuyển khoảng ${meters} mét. Hãy kiểm tra bếp ngay!`,
      timeoutAlarmText: (greeting, taskLabel) =>
        `${greeting}Nhắc nhở! Đã đến giờ món ${taskLabel}. Hãy chắc chắn bạn đã tắt bếp nhé!`,
      midwayScript: (greeting, taskLabel) =>
        `${greeting}Nhắc nhẹ: món ${taskLabel} vẫn đang nấu. Nhớ để ý lửa và mực nước nhé.`,
      midwayFallbackText: (greeting, taskLabel, mins) =>
        `${greeting}Món ${taskLabel} đã nấu được ${mins} phút, hãy kiểm tra bếp nhé.`,
      dismissScript: (greeting) => `${greeting}Vâng, đã tắt chế độ trông bếp. Cẩn thận kẻo bỏng tay khi nhấc nồi nhé!`,
      previewScript: (greeting) =>
        `${greeting}Xin chào! Tôi sẽ cùng bạn trông bếp và nhắc nhở nhẹ nhàng bằng giọng nói này khi hết giờ!`,
    },
  },
};

const ECHO_PATTERNS: Record<AppLanguage, RegExp> = {
  'zh-TW': /(?:提醒您|緊急提醒|偵測到手機移動|到達預設時間|確認爐台火源|檢查家中爐火|溫馨提醒|已經拿著手機離開廚房|端鍋時?記得小心燙)/,
  en: /(?:timer is up|urgent alert|walked away from the kitchen|check the stove|gentle reminder|watch the stove with you)/i,
  ja: /(?:お知らせです|緊急のお知らせ|キッチンから離れた|火をすぐ確認|加熱中です|見守りはお任せ)/,
  id: /(?:pengingat|peringatan darurat|menjauh dari dapur|periksa kompor|masih dimasak)/i,
  vi: /(?:nhắc nhở|cảnh báo khẩn cấp|đi xa khỏi bếp|kiểm tra bếp|vẫn đang nấu)/i,
};

const NEGATION_PATTERNS: Record<AppLanguage, RegExp> = {
  'zh-TW': /還沒|還未|沒關|未關|不要關|別關|忘記關|沒辦法關|尚未關|先不要|等一下|还没|没关|不要关|别关/,
  en: /\b(?:not yet|haven't|didn't|don't|do not|wait)\b/i,
  ja: /まだ|待って|止めない|消さない|忘れた/,
  id: /\b(?:belum|jangan|tunggu|nanti)\b/i,
  vi: /\b(?:chưa|đừng|khoan|chờ)\b/i,
};

const DISMISS_PATTERNS: Record<AppLanguage, RegExp> = {
  'zh-TW': /(?:已經|我|都|剛|剛剛|剛才|已经|刚)?(?:關火|關瓦斯|瓦斯關|火關|關爐|關好了|關掉了|解除了|煮好了|煮完了|关火|关瓦斯|关好了|关掉了|解除了|煮好了)|解除|(?:關閉|停止|取消|關掉|关闭|关掉)(?:看火|守護|警報|提醒|倒數|計時)/,
  en: /\b(?:stove\s*(?:is\s*)?off|turned?\s*off|turn\s*off|cancel\s*(?:alarm|timer)|stop\s*(?:alarm|timer)|dismiss|i['’]?m\s*done|cooking\s*done)\b/i,
  ja: /火を止め|消した|止めた|切った|解除|キャンセル|ストップ|終わった|できた/,
  id: /\b(?:kompor\s*(?:sudah\s*)?mati|sudah\s*dimatikan|matikan\s*(?:alarm|timer)|hentikan|batalkan|selesai|beres)\b/i,
  vi: /(?:đã\s*tắt\s*bếp|tắt\s*bếp\s*rồi|tắt\s*ga|tắt\s*chuông|hủy\s*báo|dừng\s*lại|xong\s*rồi|nấu\s*xong)/i,
};

const ALARM_SHORT_DISMISS_PATTERNS: Record<AppLanguage, RegExp> = {
  'zh-TW': /(?:^|，|。)(?:我)?(?:關了|關掉|好了|停止|關閉|收到|知道了|可以了|停|安靜|关了|好了|关闭)(?:了|啦|囉|喔)?$/,
  en: /^(?:stop|off|done|ok|okay|cancel|quiet|dismiss)$/i,
  ja: /^(?:止めて|消えた|はい|オーケー|ストップ|終了)$/,
  id: /^(?:mati|berhenti|stop|sudah|oke|selesai)$/i,
  vi: /^(?:tắt|dừng|xong|rồi|ok)$/i,
};

export const isAiAlarmEchoForLang = (rawTranscript: string, lang: AppLanguage): boolean => {
  const cleaned = lang === 'zh-TW' || lang === 'ja' ? rawTranscript.replace(/\s+/g, '') : rawTranscript.trim();
  return ECHO_PATTERNS[lang].test(cleaned) || ECHO_PATTERNS['zh-TW'].test(rawTranscript.replace(/\s+/g, ''));
};

export const isVoiceDismissCommandForLang = (
  rawTranscript: string,
  lang: AppLanguage,
  isAlarmActive = false
): boolean => {
  const cleaned = lang === 'zh-TW' || lang === 'ja' ? rawTranscript.replace(/\s+/g, '') : rawTranscript.trim();
  if (!cleaned) return false;
  if (isAiAlarmEchoForLang(rawTranscript, lang)) return false;
  if (NEGATION_PATTERNS[lang].test(cleaned)) return false;

  if (DISMISS_PATTERNS[lang].test(cleaned)) return true;
  if (lang !== 'zh-TW' && DISMISS_PATTERNS['zh-TW'].test(rawTranscript.replace(/\s+/g, ''))) {
    return true;
  }
  if (isAlarmActive && ALARM_SHORT_DISMISS_PATTERNS[lang].test(cleaned)) {
    return true;
  }
  return false;
};

/** Score SpeechSynthesis voices so Natural/Online voices matching the active language come first. */
export const pickBestSpeechVoice = (
  voices: SpeechSynthesisVoice[],
  appLang: AppLanguage
): SpeechSynthesisVoice | undefined => {
  const prefix = appLang === 'zh-TW' ? 'zh' : appLang;
  const langVoices = voices.filter((v) => {
    const l = v.lang.toLowerCase();
    const n = v.name.toLowerCase();
    if (appLang === 'zh-TW') return l.startsWith('zh') || l.includes('cmn');
    if (appLang === 'id') return l.startsWith('id') || l.startsWith('in') || n.includes('indonesia');
    if (appLang === 'vi') return l.startsWith('vi') || n.includes('viet');
    return l.startsWith(prefix);
  });
  if (langVoices.length === 0) return undefined;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const lang = v.lang.toLowerCase();
    const name = v.name.toLowerCase();
    let score = 0;
    if (appLang === 'zh-TW') {
      if (lang.includes('zh-tw') || lang.includes('zh_tw') || lang.includes('hant-tw')) score += 100;
      else if (lang.includes('zh-hk')) score += 40;
      else score += 20;
    } else if (appLang === 'en') {
      if (lang === 'en-us' || lang === 'en-gb') score += 80;
      else score += 40;
    } else {
      score += 80;
    }

    if (
      /natural|online|neural|hsiaochen|hsiaoyu|yunjhe|google|meijia|sinji|kyoko|nanami|keita|aria|jenny|guy|gadis|ardi|ho[àa]i\s*my|nam\s*minh|linh/.test(
        name
      )
    ) {
      score += 80;
    }
    if (/hanhan|zhiwei|yating|desktop/.test(name)) score -= 50;
    if (!v.localService) score += 15;
    return score;
  };

  return [...langVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
};

/** Returns false only when SpeechSynthesis has enumerated voices and none match `appLang`. */
export const hasSystemVoiceForLang = (appLang: AppLanguage): boolean => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return true;
  return Boolean(pickBestSpeechVoice(voices, appLang));
};
