import React, { useState } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import {
  formatCountdown,
  useCookingGuard,
} from '../contexts/CookingGuardContext';
import { parseApiKeys } from '../utils/liveHelpers';
import { findVoiceOption } from '../utils/voices';
import CookingFlameAnimation from './CookingFlameAnimation';
import SettingsView from './SettingsView';

const CookingGuardView: React.FC = () => {
  const { settings, effectiveApiKey } = useSettings();
  const [viewMode, setViewMode] = useState<'use' | 'settings'>('use');

  const {
    taskPresets,
    selectedTaskId,
    setSelectedTaskId,
    activeTask,
    targetMinutes,
    savePreferredMinutes,
    enableMovementGuard,
    movementDistanceMeters,
    voiceSupported,
    enableVoiceDismiss,
    selectedVoiceName,
    isRunning,
    remainingSeconds,
    elapsedSeconds,
    gpsStatusText,
    voiceStatusText,
    voiceListenStatusText,
    previewVoiceNotice,
    isTestingVoice,
    completionMessage,
    triggerManualDim,
    handlePreviewVoice,
    handleStartGuard,
    handleConfirmStoveOff,
    handleExtendMinutes,
    handleToggleVoiceWhileRunning,
  } = useCookingGuard();

  if (viewMode === 'settings') {
    return <SettingsView onBack={() => setViewMode('use')} />;
  }

  const isXLarge = settings.elderTextSize === 'xlarge';
  const hasApiKey = parseApiKeys(effectiveApiKey).length > 0;
  const activeVoiceOption = findVoiceOption(selectedVoiceName);
  const voiceSummary = hasApiKey
    ? `AI 真人語音：${activeVoiceOption?.label || selectedVoiceName}`
    : '系統語音（未設 Key）';

  const totalPlannedSeconds = Math.max(60, targetMinutes * 60);
  const progressPercent = isRunning
    ? Math.min(100, Math.max(0, Math.round((remainingSeconds / totalPlannedSeconds) * 100)))
    : 100;

  const adjustMinutes = (delta: number) => {
    savePreferredMinutes(Math.max(1, Math.min(180, targetMinutes + delta)));
  };

  return (
    <div className="flex flex-col h-full min-h-0 w-full max-w-2xl mx-auto px-4 sm:px-6 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] gap-4 overflow-y-auto custom-scrollbar animate-fade-in">
      {/* Simple Header */}
      <header className="shrink-0 flex items-center justify-between gap-3 pb-3 border-b border-zinc-200/80 dark:border-zinc-800/80">
        <h1
          className={`font-extrabold text-content tracking-tight flex items-center gap-2 min-w-0 text-balance ${
            isXLarge ? 'text-2xl sm:text-4xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          <span aria-hidden="true">🔥</span>
          <span className="break-words">{settings.appName || '煮食看火守護'}</span>
        </h1>

        {!isRunning && (
          <button
            type="button"
            onClick={() => setViewMode('settings')}
            className="min-h-[48px] px-4 py-2 rounded-2xl bg-surface/95 hover:bg-amber-500/15 border border-zinc-300 dark:border-zinc-700 text-base sm:text-lg font-bold text-content transition-colors flex items-center gap-1.5 shadow-sm shrink-0"
          >
            <span aria-hidden="true">⚙️</span>
            <span>設定</span>
          </button>
        )}
      </header>

      {completionMessage && !isRunning && (
        <div
          role="status"
          className={`shrink-0 w-full px-4 py-3.5 rounded-2xl bg-emerald-500/15 border-2 border-emerald-500/50 text-emerald-900 dark:text-emerald-200 font-bold text-center leading-relaxed animate-fade-in-up ${
            isXLarge ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
          }`}
        >
          {completionMessage}
        </div>
      )}

      {!isRunning ? (
        /* Elder-Friendly Idle Screen: 3 Simple Steps */
        <div className="flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* Step 1: Choose Cooking Task */}
            <section className="bg-surface/95 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 sm:p-5 shadow-lg space-y-3">
              <h2
                className={`font-bold text-content flex items-center gap-2 ${
                  isXLarge ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                }`}
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-600 text-white text-sm font-extrabold shrink-0">
                  1
                </span>
                <span>請問現在要煮什麼？</span>
              </h2>

              <div className="grid grid-cols-2 gap-3">
                {taskPresets.map((task) => {
                  const active = selectedTaskId === task.id;
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => {
                        setSelectedTaskId(task.id);
                        savePreferredMinutes(task.defaultMinutes);
                      }}
                      aria-pressed={active}
                      className={`min-h-[92px] p-3.5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between gap-1.5 ${
                        active
                          ? 'bg-amber-500/20 border-amber-500 text-content shadow-md'
                          : 'bg-background/70 border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-amber-500/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <span className={isXLarge ? 'text-4xl' : 'text-3xl'} aria-hidden="true">
                          {task.icon}
                        </span>
                        {active && (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-600 text-white text-xs sm:text-sm font-bold shrink-0">
                            ✓ 已選
                          </span>
                        )}
                      </div>
                      <div>
                        <p
                          className={`font-extrabold leading-snug ${
                            isXLarge ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                          }`}
                        >
                          {task.label}
                        </p>
                        <p
                          className={`text-zinc-600 dark:text-zinc-400 font-semibold mt-0.5 ${
                            isXLarge ? 'text-lg' : 'text-base'
                          }`}
                        >
                          {task.defaultMinutes} 分鐘
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 2: Big Tap-to-Adjust Timer */}
            <section className="bg-surface/95 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 sm:p-5 shadow-lg space-y-3.5">
              <h2
                className={`font-bold text-content flex items-center gap-2 ${
                  isXLarge ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                }`}
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-600 text-white text-sm font-extrabold shrink-0">
                  2
                </span>
                <span>多久後提醒我？</span>
              </h2>

              {/* Unambiguous Stepper Flanking the Time Readout */}
              <div className="flex items-center justify-between gap-2 sm:gap-3 bg-background/60 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-2.5 sm:p-3">
                <button
                  type="button"
                  onClick={() => adjustMinutes(-1)}
                  disabled={targetMinutes <= 1}
                  aria-label="減少 1 分鐘"
                  className={`min-h-[56px] px-4 sm:px-5 py-2.5 rounded-xl bg-surface hover:bg-amber-500/15 border-2 border-zinc-300 dark:border-zinc-700 hover:border-amber-500/60 font-extrabold text-content transition-colors whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed ${
                    isXLarge ? 'text-xl' : 'text-lg'
                  }`}
                >
                  減 1 分
                </button>

                <div
                  aria-live="polite"
                  className={`font-mono font-extrabold text-amber-600 dark:text-amber-400 tabular-nums text-center px-2 ${
                    isXLarge ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl'
                  }`}
                >
                  {targetMinutes}{' '}
                  <span className="text-lg sm:text-2xl font-sans font-bold">分鐘</span>
                </div>

                <button
                  type="button"
                  onClick={() => adjustMinutes(1)}
                  disabled={targetMinutes >= 180}
                  aria-label="增加 1 分鐘"
                  className={`min-h-[56px] px-4 sm:px-5 py-2.5 rounded-xl bg-surface hover:bg-amber-500/15 border-2 border-zinc-300 dark:border-zinc-700 hover:border-amber-500/60 font-extrabold text-content transition-colors whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed ${
                    isXLarge ? 'text-xl' : 'text-lg'
                  }`}
                >
                  加 1 分
                </button>
              </div>

              {/* Quick Common Presets */}
              <div className="grid grid-cols-4 gap-2">
                {[5, 10, 15, 30].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => savePreferredMinutes(mins)}
                    className={`min-h-[48px] py-2 rounded-xl border-2 font-bold transition-all whitespace-nowrap ${
                      isXLarge ? 'text-lg' : 'text-base'
                    } ${
                      targetMinutes === mins
                        ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                        : 'bg-background/60 border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-amber-500/50'
                    }`}
                  >
                    {mins} 分鐘
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* Step 3: Dominant Start Action */}
          <section className="shrink-0 space-y-3 pt-1">
            {previewVoiceNotice && (
              <div
                role="status"
                className={`px-4 py-3 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-center font-medium leading-relaxed ${
                  isXLarge ? 'text-lg' : 'text-base'
                }`}
              >
                {previewVoiceNotice}
              </div>
            )}

            <button
              type="button"
              onClick={handleStartGuard}
              className={`w-full min-h-[80px] py-5 px-5 rounded-3xl bg-gradient-to-r from-amber-600 to-red-600 hover:from-amber-500 hover:to-red-500 text-white font-extrabold shadow-xl shadow-amber-900/30 transition-all active:scale-[0.99] flex items-center justify-center gap-3 ${
                isXLarge ? 'text-2xl sm:text-3xl' : 'text-2xl'
              }`}
            >
              <span aria-hidden="true">🔥</span>
              <span>開始看火提醒（{targetMinutes} 分鐘）</span>
            </button>

            <button
              type="button"
              onClick={handlePreviewVoice}
              disabled={isTestingVoice}
              className={`w-full min-h-[56px] py-3 px-4 rounded-2xl bg-surface/95 hover:bg-amber-500/10 border-2 border-zinc-300 dark:border-zinc-700 text-content font-bold transition-colors flex flex-wrap items-center justify-center gap-2 disabled:opacity-60 shadow-sm ${
                isXLarge ? 'text-xl' : 'text-lg'
              }`}
            >
              <span>{isTestingVoice ? '⏳ 正在載入聲音...' : '🔊 先聽看看提醒聲音'}</span>
              <span className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">
                （{voiceSummary}）
              </span>
            </button>

            <p
              className={`text-center text-amber-900 dark:text-amber-200/90 bg-amber-500/10 border border-amber-500/30 rounded-2xl px-4 py-2.5 leading-relaxed ${
                isXLarge ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
              }`}
            >
              💡 開始後請<strong>勿按電源鍵鎖屏</strong>（螢幕會自動變暗省電），煮好或要出門請記得關火。
            </p>
          </section>
        </div>
      ) : (
        /* Elder-Friendly Running Guard Screen */
        <div className="flex-1 flex items-center justify-center py-2">
          <div className="w-full bg-surface/95 border-2 border-amber-500/60 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-5 animate-fade-in-up">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-red-500/15 border border-red-500/45 text-red-700 dark:text-red-300 font-bold ${
                  isXLarge ? 'text-xl' : 'text-lg'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" aria-hidden="true" />
                {activeTask.icon} {activeTask.label}・看火中
              </span>
              <span
                className={`font-mono font-bold text-zinc-600 dark:text-zinc-300 ${
                  isXLarge ? 'text-lg' : 'text-base'
                }`}
              >
                已開火 {formatCountdown(elapsedSeconds)}
              </span>
            </div>

            <div className="text-center py-2 space-y-3">
              <CookingFlameAnimation size={isXLarge ? 'xl' : 'lg'} />
              <p className={`text-zinc-600 dark:text-zinc-300 font-semibold ${isXLarge ? 'text-xl' : 'text-lg'}`}>
                距離提醒還有
              </p>
              <div
                className={`font-mono font-extrabold text-amber-600 dark:text-amber-400 tabular-nums tracking-wider ${
                  isXLarge ? 'text-7xl sm:text-8xl' : 'text-6xl sm:text-7xl'
                }`}
              >
                {formatCountdown(remainingSeconds)}
              </div>
              <div className="w-full h-3.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-red-500 transition-all duration-1000"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Simplified, Large-Print Status Cards */}
            <div className="space-y-2">
              {voiceStatusText && (
                <div
                  className={`px-4 py-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/35 text-amber-900 dark:text-amber-200 font-medium leading-snug ${
                    isXLarge ? 'text-lg' : 'text-base'
                  }`}
                >
                  {voiceStatusText}
                </div>
              )}

              {voiceListenStatusText && (
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/35 text-emerald-900 dark:text-emerald-200 font-medium leading-snug ${
                    isXLarge ? 'text-lg' : 'text-base'
                  }`}
                >
                  <span>{voiceListenStatusText}</span>
                  {voiceSupported && (
                    <button
                      type="button"
                      onClick={handleToggleVoiceWhileRunning}
                      className="min-h-[40px] px-3 py-1 rounded-xl bg-background/85 border border-emerald-500/45 text-sm font-bold shrink-0 hover:bg-emerald-500/20 transition-colors"
                    >
                      {enableVoiceDismiss ? '暫停語音' : '開啟語音'}
                    </button>
                  )}
                </div>
              )}

              {gpsStatusText && (
                <div
                  className={`px-4 py-2.5 rounded-2xl bg-background/80 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium leading-snug ${
                    isXLarge ? 'text-lg' : 'text-base'
                  }`}
                >
                  {enableMovementGuard
                    ? gpsStatusText
                    : `📍 離家偵測已關閉（可至設定開啟 ≥ ${movementDistanceMeters} 公尺防護）`}
                </div>
              )}
            </div>

            {/* Huge Stop Action + Clear Secondary Actions */}
            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={() => handleConfirmStoveOff('button')}
                className={`w-full min-h-[76px] py-5 px-5 rounded-3xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold shadow-xl shadow-emerald-900/25 transition-colors ${
                  isXLarge ? 'text-2xl sm:text-3xl' : 'text-2xl'
                }`}
              >
                ✅ 我關火了（停止提醒）
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleExtendMinutes(5)}
                  className={`min-h-[58px] py-3.5 px-3 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border-2 border-amber-500/45 text-amber-900 dark:text-amber-200 font-bold transition-colors ${
                    isXLarge ? 'text-xl' : 'text-lg'
                  }`}
                >
                  ⏱️ ＋5 分鐘
                </button>
                <button
                  type="button"
                  onClick={triggerManualDim}
                  className={`min-h-[58px] py-3.5 px-3 rounded-2xl bg-background/90 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 font-bold text-content hover:border-amber-500/60 transition-colors ${
                    isXLarge ? 'text-xl' : 'text-lg'
                  }`}
                >
                  🌙 螢幕變暗
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CookingGuardView;
