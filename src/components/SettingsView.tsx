import React, { useState } from 'react';
import { ElderTextSize, useSettings } from '../contexts/SettingsContext';
import {
  MOVEMENT_DISTANCE_OPTIONS,
  useCookingGuard,
} from '../contexts/CookingGuardContext';
import { parseApiKeys, testGeminiLiveConnection } from '../utils/liveHelpers';
import { findVoiceOption } from '../utils/voices';
import VoicePickerGrid from './VoicePickerGrid';

interface SettingsViewProps {
  onBack: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ onBack }) => {
  const { settings, effectiveApiKey, updateSettings } = useSettings();
  const {
    taskPresets,
    updateTaskPreset,
    resetTaskPresets,
    enableMovementGuard,
    setEnableMovementGuard,
    movementDistanceMeters,
    savePreferredDistance,
    enableMidwayCheckIn,
    setEnableMidwayCheckIn,
    midwayIntervalMinutes,
    savePreferredMidwayMinutes,
    voiceSupported,
    enableVoiceDismiss,
    savePreferredVoiceDismiss,
    selectedVoiceName,
    saveSelectedVoiceName,
    callerName,
    saveCallerName,
    previewVoiceNotice,
    isTestingVoice,
    handlePreviewVoice,
  } = useCookingGuard();

  const [showKey, setShowKey] = useState(false);
  const [isTestingConn, setIsTestingConn] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    workingModel?: string;
    message: string;
  } | null>(null);

  const parsedUserKeys = parseApiKeys(settings.geminiApiKey);
  const effectiveKeys = parseApiKeys(effectiveApiKey);
  const hasApiKey = effectiveKeys.length > 0;
  const usingEnvKeyOnly = parsedUserKeys.length === 0 && hasApiKey;
  const dimDelay = settings.autoDimDelay ?? 10;

  const activeVoiceOption = findVoiceOption(selectedVoiceName);
  const activeVoiceText = activeVoiceOption
    ? `${activeVoiceOption.label}（${activeVoiceOption.gender}・${activeVoiceOption.style}）`
    : selectedVoiceName;

  const handlePasteKeys = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData?.getData('text');
    if (!pasted || !/[\r\n]/.test(pasted)) return;
    e.preventDefault();
    const normalized = parseApiKeys(pasted).join(', ');
    const el = e.currentTarget;
    const start = el.selectionStart ?? settings.geminiApiKey.length;
    const end = el.selectionEnd ?? settings.geminiApiKey.length;
    const merged = [
      settings.geminiApiKey.slice(0, start),
      normalized,
      settings.geminiApiKey.slice(end),
    ].join('');
    updateSettings({ geminiApiKey: merged });
  };

  const handleTestLive = async () => {
    setIsTestingConn(true);
    setTestResult(null);
    const res = await testGeminiLiveConnection(effectiveApiKey, settings.geminiLiveModel);
    setTestResult(res);
    setIsTestingConn(false);
  };

  return (
    <div className="flex flex-col h-full min-h-0 w-full max-w-3xl mx-auto px-3.5 sm:px-6 pt-[max(0.65rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] animate-fade-in">
      {/* Always-Visible Pinned Settings Header */}
      <header className="shrink-0 flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-zinc-200 dark:border-zinc-800">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-surface hover:bg-amber-500/15 border border-zinc-300 dark:border-zinc-700 text-sm sm:text-base font-bold text-content transition-colors flex items-center gap-1.5 shadow-sm shrink-0 whitespace-nowrap"
        >
          <span aria-hidden="true">←</span>
          <span>返回使用畫面</span>
        </button>
        <h1 className="text-lg sm:text-2xl font-extrabold text-content flex items-center gap-1.5 truncate">
          <span aria-hidden="true">⚙️</span>
          <span className="truncate">家屬與系統設定</span>
        </h1>
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar space-y-5 pb-6">
        {/* Section 1: Voice & Gemini API */}
        <section className="bg-surface/95 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 sm:p-5 shadow-md space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-content flex items-center gap-2">
              <span aria-hidden="true">🗣️</span>
              <span>提醒人聲與 AI 語音設定</span>
            </h2>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${
                hasApiKey
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300'
                  : 'bg-zinc-500/10 border-zinc-400/40 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {hasApiKey ? '✨ AI 30款真人聲線啟用中' : '📢 系統內建語音模式'}
            </span>
          </div>

          {!hasApiKey ? (
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/35 text-sm text-amber-900 dark:text-amber-200 leading-relaxed space-y-1">
              <p className="font-bold">為什麼目前聽起來像系統機器音？</p>
              <p>
                本專案為獨立運作版本，尚未填入 <strong>Gemini API Key</strong> 時，會使用瀏覽器內建中文語音（不同手機／電腦音質差異較大）。請在下方填入您的 Gemini API Key，即可恢復 <strong>30 款自然真人語音</strong>！
              </p>
            </div>
          ) : (
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/35 text-sm text-emerald-800 dark:text-emerald-200">
              ✅ 已偵測 {effectiveKeys.length} 組可用 Key{usingEnvKeyOnly ? '（由環境變數提供）' : ''}，目前選定人聲：<strong>{activeVoiceText}</strong>
            </div>
          )}

          {/* API Key Input */}
          <div className="space-y-2">
            <label htmlFor="gemini-api-key-input" className="text-sm font-bold text-content block">
              Google Gemini API Key（貼上即可恢復 AI 真人聲線）
            </label>
            <div className="relative">
              <input
                id="gemini-api-key-input"
                type={showKey ? 'text' : 'password'}
                value={settings.geminiApiKey}
                onChange={(e) => updateSettings({ geminiApiKey: e.target.value })}
                onPaste={handlePasteKeys}
                placeholder="AIza... (支援逗號或換行貼上多組做自動備援)"
                className="w-full min-h-[48px] bg-background dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl pl-3.5 pr-20 py-2.5 text-sm font-mono text-content focus:outline-none focus:border-amber-500"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowKey((s) => !s)}
                  aria-label={showKey ? '隱藏 Key' : '顯示 Key'}
                  className="min-h-[36px] min-w-[36px] px-2 text-sm text-zinc-500 hover:text-content rounded-lg"
                >
                  {showKey ? '🙈' : '👁️'}
                </button>
                {settings.geminiApiKey && (
                  <button
                    type="button"
                    onClick={() => updateSettings({ geminiApiKey: '' })}
                    aria-label="清除 Key"
                    className="min-h-[36px] min-w-[36px] px-2 text-sm text-zinc-500 hover:text-red-500 rounded-lg"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div>
                <label htmlFor="gemini-live-model" className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 block mb-1">
                  AI 語音模型 (Live API)
                </label>
                <select
                  id="gemini-live-model"
                  value={settings.geminiLiveModel}
                  onChange={(e) => updateSettings({ geminiLiveModel: e.target.value })}
                  className="w-full min-h-[44px] bg-background dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm text-content focus:outline-none focus:border-amber-500"
                >
                  <option value="gemini-3.8-live">Gemini 3.8 Live ⚡ 即時語音（推薦）</option>
                  <option value="gemini-3.8-live-extended-thinking">Gemini 3.8 Live 🧠 深度推理</option>
                  <option value="gemini-3.1-flash-live-preview">Gemini 3.1 Flash Live Preview</option>
                  <option value="gemini-2.5-flash-native-audio-preview-12-2025">Gemini 2.5 Flash Native Audio</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleTestLive}
                  disabled={isTestingConn}
                  className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-background hover:bg-amber-500/10 border border-zinc-300 dark:border-zinc-700 text-sm font-bold text-content transition-colors disabled:opacity-50"
                >
                  {isTestingConn ? '⏳ 測試連線中...' : '🔌 測試 AI 語音連線'}
                </button>
              </div>
            </div>

            {testResult && (
              <div
                className={`text-sm px-3.5 py-2.5 rounded-xl border space-y-2 ${
                  testResult.success
                    ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                    : 'bg-red-500/10 border-red-500/35 text-red-700 dark:text-red-300'
                }`}
              >
                <div>{testResult.message}</div>
                {!testResult.success && testResult.workingModel && (
                  <button
                    type="button"
                    onClick={() => {
                      updateSettings({ geminiLiveModel: testResult.workingModel });
                      setTestResult({
                        success: true,
                        message: `已自動切換至可用備援模型：${testResult.workingModel}`,
                      });
                    }}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-bold"
                  >
                    一鍵改用 {testResult.workingModel}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 30 Voices Grid */}
          <div className="space-y-2 pt-3 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-content">選擇提醒人聲（30 款 AI 聲線）</span>
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                目前：{activeVoiceText}
              </span>
            </div>
            <VoicePickerGrid
              selectedVoice={selectedVoiceName}
              onSelect={(voiceName) => saveSelectedVoiceName(voiceName)}
              accent="amber"
              columnsClass="grid-cols-2 sm:grid-cols-3"
              maxHeightClass="max-h-60"
            />
          </div>

          {/* Caller Name & Voice Preview */}
          <div className="space-y-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="caller-name-input" className="text-sm font-bold text-content shrink-0">
                👤 提醒稱呼：
              </label>
              <input
                id="caller-name-input"
                type="text"
                maxLength={16}
                value={callerName}
                onChange={(e) => saveCallerName(e.target.value)}
                placeholder="例：媽媽、阿嬤、爸爸"
                className="min-w-0 flex-1 min-h-[44px] bg-background dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm text-content placeholder:text-zinc-500 focus:outline-none focus:border-amber-500"
              />
              <button
                type="button"
                onClick={() => saveCallerName('')}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-sm border font-semibold transition-colors ${
                  callerName.trim() === ''
                    ? 'bg-amber-500/15 border-amber-500/70 text-amber-800 dark:text-amber-200'
                    : 'bg-background border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                不稱呼
              </button>
            </div>

            <button
              type="button"
              onClick={handlePreviewVoice}
              disabled={isTestingVoice}
              className="w-full min-h-[50px] px-4 py-2.5 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/45 text-amber-900 dark:text-amber-200 text-base font-bold transition-colors disabled:opacity-60"
            >
              {isTestingVoice ? '⏳ 正在載入試聽語音...' : '🔊 試聽目前提醒聲音（三連提示音＋人聲）'}
            </button>

            {previewVoiceNotice && (
              <div className="text-sm px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200">
                {previewVoiceNotice}
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Cooking Presets */}
        <section className="bg-surface/95 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 sm:p-5 shadow-md space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-content flex items-center gap-2">
              <span aria-hidden="true">🍲</span>
              <span>料理情境卡片自訂</span>
            </h2>
            <button
              type="button"
              onClick={resetTaskPresets}
              className="min-h-[38px] px-3 py-1 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:border-amber-500/50"
            >
              重設預設值
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {taskPresets.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-background/80 border border-zinc-200 dark:border-zinc-700"
              >
                <span className="text-2xl shrink-0" aria-hidden="true">{task.icon}</span>
                <input
                  type="text"
                  maxLength={12}
                  value={task.label}
                  onChange={(e) => updateTaskPreset(task.id, e.target.value, task.defaultMinutes)}
                  aria-label={`${task.label} 名稱`}
                  className="min-w-0 flex-1 min-h-[40px] bg-transparent border-b border-zinc-300 dark:border-zinc-700 px-1 py-1 text-base font-medium text-content focus:outline-none focus:border-amber-500"
                />
                <input
                  type="number"
                  min={1}
                  max={180}
                  value={task.defaultMinutes}
                  onChange={(e) => updateTaskPreset(task.id, task.label, Number(e.target.value) || 1)}
                  aria-label={`${task.label} 預設分鐘`}
                  className="w-16 min-h-[40px] bg-background dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-2 py-1 text-base font-mono font-bold text-content text-center focus:outline-none focus:border-amber-500"
                />
                <span className="text-sm text-zinc-500 shrink-0">分</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Safety Guard Rules */}
        <section className="bg-surface/95 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 sm:p-5 shadow-md space-y-4">
          <h2 className="text-lg font-bold text-content flex items-center gap-2">
            <span aria-hidden="true">🛡️</span>
            <span>安全防護與提醒規則</span>
          </h2>

          {/* GPS Movement Guard */}
          <div className="p-3.5 rounded-2xl bg-background/70 border border-zinc-200 dark:border-zinc-800 space-y-3">
            <label htmlFor="setting-movement-guard" className="flex items-start justify-between gap-3 cursor-pointer">
              <div className="min-w-0">
                <p className="text-base font-bold text-content">
                  📍 離家移動警示（&ge; {movementDistanceMeters} 公尺複測急響）
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5 leading-snug">
                  開火時記錄位置；拿手機離開超過設定距離並經 2.5 秒複測確認即響起警報
                </p>
              </div>
              <input
                id="setting-movement-guard"
                type="checkbox"
                checked={enableMovementGuard}
                onChange={(e) => setEnableMovementGuard(e.target.checked)}
                className="w-6 h-6 mt-0.5 accent-amber-600 cursor-pointer shrink-0"
              />
            </label>

            {enableMovementGuard && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {MOVEMENT_DISTANCE_OPTIONS.map((opt) => {
                  const selected = movementDistanceMeters === opt.meters;
                  return (
                    <button
                      key={opt.meters}
                      type="button"
                      onClick={() => savePreferredDistance(opt.meters)}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        selected
                          ? 'bg-amber-500/15 border-amber-500/70 text-content font-bold'
                          : 'bg-background border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-amber-500/40'
                      }`}
                    >
                      <p className="text-sm leading-tight">{opt.label}</p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Midway Check-In */}
          <div className="p-3.5 rounded-2xl bg-background/70 border border-zinc-200 dark:border-zinc-800 space-y-3">
            <label htmlFor="setting-midway-checkin" className="flex items-start justify-between gap-3 cursor-pointer">
              <div className="min-w-0">
                <p className="text-base font-bold text-content">
                  🔁 中途溫馨關切（每 {midwayIntervalMinutes} 分鐘輕聲提醒）
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5 leading-snug">
                  燉湯或滷味期間定時口頭叮嚀看一下火候與水量
                </p>
              </div>
              <input
                id="setting-midway-checkin"
                type="checkbox"
                checked={enableMidwayCheckIn}
                onChange={(e) => setEnableMidwayCheckIn(e.target.checked)}
                className="w-6 h-6 mt-0.5 accent-amber-600 cursor-pointer shrink-0"
              />
            </label>

            <div className={`space-y-2 transition-opacity ${enableMidwayCheckIn ? 'opacity-100' : 'opacity-65'}`}>
              <div className="grid grid-cols-5 gap-1.5">
                {[1, 2, 3, 5, 10].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => {
                      savePreferredMidwayMinutes(mins);
                      setEnableMidwayCheckIn(true);
                    }}
                    className={`min-h-[44px] py-1.5 rounded-xl border text-sm font-bold whitespace-nowrap transition-all ${
                      midwayIntervalMinutes === mins && enableMidwayCheckIn
                        ? 'bg-amber-500/20 border-amber-500/75 text-content'
                        : 'bg-background border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {mins}分
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="midway-custom-mins" className="text-sm text-zinc-600 dark:text-zinc-400">
                  自訂間隔：
                </label>
                <input
                  id="midway-custom-mins"
                  type="number"
                  min={1}
                  max={60}
                  value={midwayIntervalMinutes}
                  onChange={(e) => {
                    savePreferredMidwayMinutes(Number(e.target.value) || 1);
                    setEnableMidwayCheckIn(true);
                  }}
                  className="w-20 min-h-[44px] bg-background dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-2.5 py-1 text-base font-mono text-content text-center focus:outline-none focus:border-amber-500"
                />
                <span className="text-sm text-zinc-500">分鐘（1～60）</span>
              </div>
            </div>
          </div>

          {/* Voice Dismiss */}
          <label
            htmlFor="setting-voice-dismiss"
            className={`flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-background/70 border border-zinc-200 dark:border-zinc-800 ${
              voiceSupported ? 'cursor-pointer' : 'opacity-65 cursor-not-allowed'
            }`}
          >
            <div className="min-w-0">
              <p className="text-base font-bold text-content">
                🎙️ 語音聲控解除（說「我關火了 / 解除警報」）
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5 leading-snug">
                {voiceSupported
                  ? '濕手不需碰螢幕，直接說出「我關火了」、「煮好了」或「解除」即可取消提醒'
                  : '此瀏覽器不支援背景語音辨識（建議使用 Chrome / Safari），將僅顯示按鈕解除'}
              </p>
            </div>
            <input
              id="setting-voice-dismiss"
              type="checkbox"
              checked={enableVoiceDismiss}
              disabled={!voiceSupported}
              onChange={(e) => savePreferredVoiceDismiss(e.target.checked)}
              className="w-6 h-6 mt-0.5 accent-amber-600 cursor-pointer shrink-0 disabled:cursor-not-allowed"
            />
          </label>

          {/* Auto-Dim */}
          <div className="p-3.5 rounded-2xl bg-background/70 border border-zinc-200 dark:border-zinc-800 space-y-2">
            <span className="text-base font-bold text-content block">🌙 自動省電暗屏延遲時間</span>
            <div className="grid grid-cols-4 gap-2">
              {([5, 10, 30, 0] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => updateSettings({ autoDimDelay: sec })}
                  className={`min-h-[44px] px-2 py-2 rounded-xl text-sm font-bold border transition-colors ${
                    dimDelay === sec
                      ? 'bg-amber-500/20 border-amber-500 text-content'
                      : 'bg-background border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {sec === 0 ? '關閉' : `${sec} 秒`}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Display & Elder Typography */}
        <section className="bg-surface/95 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 sm:p-5 shadow-md space-y-4">
          <h2 className="text-lg font-bold text-content flex items-center gap-2">
            <span aria-hidden="true">🎨</span>
            <span>畫面外觀與長輩字體設定</span>
          </h2>

          <div className="space-y-1.5">
            <label htmlFor="settings-app-name" className="text-sm font-bold text-content block">
              應用程式顯示名稱
            </label>
            <input
              id="settings-app-name"
              type="text"
              maxLength={24}
              value={settings.appName}
              onChange={(e) => updateSettings({ appName: e.target.value })}
              placeholder="煮食看火守護"
              className="w-full min-h-[46px] bg-background dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-3.5 py-2 text-base text-content focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-sm font-bold text-content block">畫面外觀主題</span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => updateSettings({ theme: 'dark' })}
                className={`min-h-[48px] py-2.5 px-3 rounded-xl border text-sm font-bold transition-colors ${
                  settings.theme === 'dark'
                    ? 'bg-amber-500/15 border-amber-500/70 text-content'
                    : 'bg-background border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                🌙 深色護眼模式
              </button>
              <button
                type="button"
                onClick={() => updateSettings({ theme: 'light' })}
                className={`min-h-[48px] py-2.5 px-3 rounded-xl border text-sm font-bold transition-colors ${
                  settings.theme === 'light'
                    ? 'bg-amber-500/15 border-amber-500/70 text-content'
                    : 'bg-background border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                ☀️ 亮色清晰模式
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-sm font-bold text-content block">使用介面字體大小</span>
            <div className="grid grid-cols-2 gap-2.5">
              {([
                { id: 'large' as ElderTextSize, label: '🅰️ 標準大字（推薦）' },
                { id: 'xlarge' as ElderTextSize, label: '🔠 特大護眼字體' },
              ]).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateSettings({ elderTextSize: opt.id })}
                  className={`min-h-[48px] py-2.5 px-3 rounded-xl border text-sm font-bold transition-colors ${
                    settings.elderTextSize === opt.id
                      ? 'bg-amber-500/15 border-amber-500/70 text-content'
                      : 'bg-background border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <button
          type="button"
          onClick={onBack}
          className="w-full min-h-[58px] py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white text-lg font-extrabold shadow-lg transition-colors"
        >
          ✅ 完成設定並返回使用畫面
        </button>
      </div>
    </div>
  );
};

export default SettingsView;
