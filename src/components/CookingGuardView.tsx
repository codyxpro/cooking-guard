import React, { useState } from 'react';
import { APP_VERSION } from '../constants/version';
import { useSettings } from '../contexts/SettingsContext';
import {
  formatCountdown,
  useCookingGuard,
} from '../contexts/CookingGuardContext';
import { parseApiKeys } from '../utils/liveHelpers';
import { findVoiceOption } from '../utils/voices';
import CookingFlameAnimation from './CookingFlameAnimation';
import SettingsView from './SettingsView';
import UserGuideDialog from './UserGuideDialog';

const CookingGuardView: React.FC = () => {
  const { settings, effectiveApiKey, t, displayAppName } = useSettings();
  const [viewMode, setViewMode] = useState<'use' | 'settings'>('use');
  const [isGuideOpen, setIsGuideOpen] = useState(false);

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
    customVoices,
    isRunning,
    remainingSeconds,
    elapsedSeconds,
    gpsStatusText,
    voiceStatusText,
    voiceListenStatusText,
    previewVoiceNotice,
    isTestingVoice,
    isDimmed,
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
  const hasCustomVoice = Object.keys(customVoices).length > 0;
  const activeVoiceOption = findVoiceOption(selectedVoiceName);
  const voiceSummary = hasCustomVoice
    ? t.home.voiceCustomTag
    : hasApiKey
      ? activeVoiceOption?.label || selectedVoiceName
      : t.home.voiceSystemTag;

  const totalPlannedSeconds = Math.max(60, targetMinutes * 60);
  const progressPercent = isRunning
    ? Math.min(100, Math.max(0, Math.round((remainingSeconds / totalPlannedSeconds) * 100)))
    : 100;

  const adjustMinutes = (delta: number) => {
    savePreferredMinutes(Math.max(1, Math.min(180, targetMinutes + delta)));
  };

  return (
    <div
      className={`flex flex-col h-full min-h-0 w-full max-w-2xl sm:max-w-3xl mx-auto px-3.5 sm:px-6 pt-[max(0.65rem,env(safe-area-inset-top))] pb-[max(0.6rem,env(safe-area-inset-bottom))] gap-2 sm:gap-3 animate-fade-in ${
        isDimmed ? 'invisible pointer-events-none' : ''
      }`}
    >
      {/* Always-Visible Pinned Top Header */}
      <header className="shrink-0 flex items-center justify-between gap-2 pb-2 sm:pb-2.5 border-b border-zinc-200/80 dark:border-zinc-800/80">
        <h1
          className={`font-extrabold text-content tracking-tight flex items-center gap-2 min-w-0 truncate ${
            isXLarge ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-3xl'
          }`}
        >
          <span aria-hidden="true" className="shrink-0">🔥</span>
          <span className="truncate">{displayAppName}</span>
        </h1>

        {!isRunning && (
          <button
            type="button"
            onClick={() => setViewMode('settings')}
            aria-label={t.home.settingsBtnAria}
            className="min-h-[46px] sm:min-h-[52px] px-4 sm:px-5 py-2 rounded-xl sm:rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/50 text-sm sm:text-lg font-bold text-content transition-colors flex items-center gap-1.5 shadow-sm shrink-0 whitespace-nowrap"
          >
            <span aria-hidden="true">⚙️</span>
            <span>{t.home.settingsBtn}</span>
          </button>
        )}
      </header>

      {/* Main Body (fits in 1 screen, evenly balanced across mobile & desktop) */}
      <div className="flex-1 min-h-0 flex flex-col justify-evenly gap-2.5 sm:gap-3 overflow-y-auto custom-scrollbar">
        {completionMessage && !isRunning && (
          <div
            role="status"
            className={`shrink-0 w-full px-3.5 py-2.5 rounded-2xl bg-emerald-500/15 border-2 border-emerald-500/50 text-emerald-900 dark:text-emerald-200 font-bold text-center leading-snug animate-fade-in-up ${
              isXLarge ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
            }`}
          >
            {completionMessage}
          </div>
        )}

        {!isRunning ? (
          /* Single-Screen Balanced 3-Card Elder-Friendly Home Layout */
          <div className="flex-1 min-h-0 flex flex-col justify-evenly sm:justify-center gap-2 sm:gap-2.5">
            {/* Step 1: Cooking Task Cards */}
            <section className="bg-surface/95 border border-zinc-200 dark:border-zinc-800 rounded-2xl sm:rounded-3xl p-3 sm:p-3.5 shadow-md space-y-2">
              <h2
                className={`font-bold text-content flex items-center gap-2 ${
                  isXLarge ? 'text-lg sm:text-2xl' : 'text-base sm:text-xl'
                }`}
              >
                <span className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-600 text-white text-xs sm:text-sm font-extrabold shrink-0">
                  1
                </span>
                <span>{t.home.step1Title}</span>
              </h2>

              <div className="grid grid-cols-2 gap-2 sm:gap-3">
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
                      className={`min-h-[66px] sm:min-h-[72px] px-3 sm:px-4 py-2 rounded-xl sm:rounded-2xl border-2 text-left transition-all flex items-center gap-2.5 sm:gap-3.5 ${
                        active
                          ? 'bg-amber-500/20 border-amber-500 text-content shadow-sm'
                          : 'bg-background/70 border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-amber-500/50'
                      }`}
                    >
                      <span className={`${isXLarge ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-4xl'} shrink-0`} aria-hidden="true">
                        {task.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`font-extrabold leading-tight truncate ${
                            isXLarge ? 'text-lg sm:text-2xl' : 'text-base sm:text-xl'
                          }`}
                        >
                          {task.label}
                        </p>
                        <p
                          className={`font-semibold mt-0.5 ${
                            active ? 'text-amber-700 dark:text-amber-300' : 'text-zinc-500 dark:text-zinc-400'
                          } ${isXLarge ? 'text-sm sm:text-lg' : 'text-xs sm:text-base'}`}
                        >
                          {active ? t.home.selectedBadge(task.defaultMinutes) : t.home.presetMinLabel(task.defaultMinutes)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 2: Unambiguous Stepper & Presets */}
            <section className="bg-surface/95 border border-zinc-200 dark:border-zinc-800 rounded-2xl sm:rounded-3xl p-3 sm:p-3.5 shadow-md space-y-2">
              <h2
                className={`font-bold text-content flex items-center gap-2 ${
                  isXLarge ? 'text-lg sm:text-2xl' : 'text-base sm:text-xl'
                }`}
              >
                <span className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-600 text-white text-xs sm:text-sm font-extrabold shrink-0">
                  2
                </span>
                <span>{t.home.step2Title}</span>
              </h2>

              <div className="flex items-center justify-between gap-2 sm:gap-4 bg-background/60 border border-zinc-200 dark:border-zinc-800 rounded-xl sm:rounded-2xl p-2 sm:p-2.5">
                <button
                  type="button"
                  onClick={() => adjustMinutes(-1)}
                  disabled={targetMinutes <= 1}
                  aria-label={t.home.minusOneMinAria}
                  className={`min-h-[52px] sm:min-h-[58px] px-4 sm:px-7 py-2 rounded-xl bg-surface hover:bg-amber-500/15 border-2 border-zinc-300 dark:border-zinc-700 hover:border-amber-500/60 font-extrabold text-content transition-colors whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed ${
                    isXLarge ? 'text-lg sm:text-2xl' : 'text-base sm:text-xl'
                  }`}
                >
                  {t.home.minusOneMin}
                </button>

                <div
                  aria-live="polite"
                  className={`font-mono font-extrabold text-amber-600 dark:text-amber-400 tabular-nums text-center px-2 ${
                    isXLarge ? 'text-3xl sm:text-5xl' : 'text-3xl sm:text-5xl'
                  }`}
                >
                  {targetMinutes}{' '}
                  <span className="text-base sm:text-2xl font-sans font-bold">{t.home.minutesUnit}</span>
                </div>

                <button
                  type="button"
                  onClick={() => adjustMinutes(1)}
                  disabled={targetMinutes >= 180}
                  aria-label={t.home.plusOneMinAria}
                  className={`min-h-[52px] sm:min-h-[58px] px-4 sm:px-7 py-2 rounded-xl bg-surface hover:bg-amber-500/15 border-2 border-zinc-300 dark:border-zinc-700 hover:border-amber-500/60 font-extrabold text-content transition-colors whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed ${
                    isXLarge ? 'text-lg sm:text-2xl' : 'text-base sm:text-xl'
                  }`}
                >
                  {t.home.plusOneMin}
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {[5, 10, 15, 30].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => savePreferredMinutes(mins)}
                    className={`min-h-[48px] sm:min-h-[52px] py-2 rounded-xl border-2 font-bold transition-all whitespace-nowrap ${
                      isXLarge ? 'text-base sm:text-xl' : 'text-sm sm:text-lg'
                    } ${
                      targetMinutes === mins
                        ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                        : 'bg-background/60 border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-amber-500/50'
                    }`}
                  >
                    {t.home.presetMinLabel(mins)}
                  </button>
                ))}
              </div>
            </section>

            {/* Step 3: Balanced Card Container for Start & Preview Actions */}
            <section className="bg-surface/95 border border-zinc-200 dark:border-zinc-800 rounded-2xl sm:rounded-3xl p-3 sm:p-3.5 shadow-md space-y-2">
              {previewVoiceNotice && (
                <div
                  role="status"
                  className="px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-center text-sm sm:text-base font-medium leading-snug"
                >
                  {previewVoiceNotice}
                </div>
              )}

              <button
                type="button"
                onClick={handleStartGuard}
                className="w-full min-h-[112px] sm:min-h-[120px] py-3 sm:py-3.5 px-4 sm:px-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-amber-600 to-red-600 hover:from-amber-500 hover:to-red-500 text-white font-extrabold shadow-xl shadow-amber-900/35 border border-amber-400/35 transition-all active:scale-[0.99] flex items-center justify-center gap-4 sm:gap-6"
              >
                <div className="shrink-0 bg-zinc-950/60 border border-white/15 rounded-2xl px-2.5 py-1.5 shadow-inner">
                  <CookingFlameAnimation size="sm" showStatusText={false} />
                </div>
                <div className="text-left min-w-0">
                  <div className={isXLarge ? 'text-2xl sm:text-4xl leading-tight' : 'text-2xl sm:text-3xl leading-tight'}>
                    {t.home.startTitle}
                  </div>
                  <div className={`mt-1 text-amber-100 font-bold ${isXLarge ? 'text-lg sm:text-2xl' : 'text-base sm:text-xl'}`}>
                    {t.home.startCountdown(targetMinutes)}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={handlePreviewVoice}
                disabled={isTestingVoice}
                className={`w-full min-h-[52px] sm:min-h-[56px] py-2 px-4 rounded-xl sm:rounded-2xl bg-background/85 hover:bg-amber-500/10 border-2 border-zinc-300 dark:border-zinc-700 hover:border-amber-500/50 text-content font-bold transition-colors flex flex-wrap items-center justify-center gap-2 disabled:opacity-60 shadow-sm ${
                  isXLarge ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                }`}
              >
                <span>{isTestingVoice ? t.home.previewLoading : t.home.previewBtn}</span>
                <span className="text-xs sm:text-base font-semibold text-zinc-500 dark:text-zinc-400">
                  ({voiceSummary})
                </span>
              </button>

              <p className="text-center text-xs sm:text-sm text-amber-900 dark:text-amber-200/85 leading-snug px-1">
                {t.home.keepScreenTipPrefix}
                <strong>{t.home.keepScreenTipStrong}</strong>
                {t.home.keepScreenTipSuffix}
              </p>
            </section>
          </div>
        ) : (
          /* Single-Screen Elder-Friendly Running Guard Screen */
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div className="w-full bg-surface/95 border-2 border-amber-500/60 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-3.5 sm:space-y-4 animate-fade-in-up">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/15 border border-red-500/45 text-red-700 dark:text-red-300 font-bold ${
                    isXLarge ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" aria-hidden="true" />
                  {t.home.runningBadge(activeTask.icon, activeTask.label)}
                </span>
                <span
                  className={`font-mono font-bold text-zinc-600 dark:text-zinc-300 ${
                    isXLarge ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
                  }`}
                >
                  {t.home.elapsedLabel(formatCountdown(elapsedSeconds))}
                </span>
              </div>

              <div className="text-center space-y-2">
                <CookingFlameAnimation size={isXLarge ? 'lg' : 'md'} />
                <p className={`text-zinc-600 dark:text-zinc-300 font-semibold ${isXLarge ? 'text-lg' : 'text-base'}`}>
                  {t.home.remainingLabel}
                </p>
                <div
                  className={`font-mono font-extrabold text-amber-600 dark:text-amber-400 tabular-nums tracking-wider ${
                    isXLarge ? 'text-6xl sm:text-7xl' : 'text-5xl sm:text-7xl'
                  }`}
                >
                  {formatCountdown(remainingSeconds)}
                </div>
                <div className="w-full h-3 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-red-500 transition-all duration-1000"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Compact Status Indicators */}
              <div className="space-y-1.5">
                {voiceStatusText && (
                  <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/35 text-amber-900 dark:text-amber-200 text-sm sm:text-base font-medium leading-snug">
                    {voiceStatusText}
                  </div>
                )}

                {voiceListenStatusText && (
                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/35 text-emerald-900 dark:text-emerald-200 text-sm sm:text-base font-medium leading-snug">
                    <span className="min-w-0">{voiceListenStatusText}</span>
                    {voiceSupported && (
                      <button
                        type="button"
                        onClick={handleToggleVoiceWhileRunning}
                        className="min-h-[38px] px-3 py-1 rounded-lg bg-background/85 border border-emerald-500/45 text-xs sm:text-sm font-bold shrink-0 hover:bg-emerald-500/20 transition-colors"
                      >
                        {enableVoiceDismiss ? t.home.pauseVoice : t.home.resumeVoice}
                      </button>
                    )}
                  </div>
                )}

                {gpsStatusText && (
                  <div className="px-3 py-2 rounded-xl bg-background/80 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-sm sm:text-base font-medium leading-snug">
                    {enableMovementGuard
                      ? gpsStatusText
                      : t.home.gpsOffNotice(movementDistanceMeters)}
                  </div>
                )}
              </div>

              {/* Stop & Secondary Buttons */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleConfirmStoveOff('button')}
                  className={`w-full min-h-[64px] sm:min-h-[72px] py-3.5 px-4 rounded-2xl sm:rounded-3xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold shadow-xl shadow-emerald-900/25 transition-colors ${
                    isXLarge ? 'text-2xl' : 'text-xl sm:text-2xl'
                  }`}
                >
                  {t.home.stopBtn}
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleExtendMinutes(5)}
                    className={`min-h-[50px] py-2.5 px-3 rounded-xl sm:rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border-2 border-amber-500/45 text-amber-900 dark:text-amber-200 font-bold transition-colors ${
                      isXLarge ? 'text-lg' : 'text-base sm:text-lg'
                    }`}
                  >
                    {t.home.extend5Btn}
                  </button>
                  <button
                    type="button"
                    onClick={triggerManualDim}
                    className={`min-h-[50px] py-2.5 px-3 rounded-xl sm:rounded-2xl bg-background/90 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 font-bold text-content hover:border-amber-500/60 transition-colors ${
                      isXLarge ? 'text-lg' : 'text-base sm:text-lg'
                    }`}
                  >
                    {t.home.dimBtn}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {!isRunning && (
        <footer className="shrink-0 flex items-center justify-between gap-2 pt-1.5 sm:pt-2 border-t border-zinc-200/80 dark:border-zinc-800/80">
          <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-surface/90 border border-zinc-300/80 dark:border-zinc-700/80 text-xs sm:text-sm font-mono font-bold text-zinc-600 dark:text-zinc-300">
            {APP_VERSION}
          </span>
          <button
            type="button"
            onClick={() => setIsGuideOpen(true)}
            aria-label={t.home.guideBtnAria}
            className={`min-h-[40px] sm:min-h-[44px] px-3.5 sm:px-4 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/45 text-content font-bold transition-colors flex items-center gap-1.5 shadow-sm whitespace-nowrap ${
              isXLarge ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
            }`}
          >
            <span aria-hidden="true">📖</span>
            <span>{t.home.guideBtn}</span>
          </button>
        </footer>
      )}

      <UserGuideDialog open={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
};

export default CookingGuardView;
