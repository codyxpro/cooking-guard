import React, { useState } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { parseApiKeys, testGeminiLiveConnection } from '../utils/liveHelpers';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { settings, updateSettings } = useSettings();
  const [showKey, setShowKey] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; workingModel?: string; message: string } | null>(null);

  if (!isOpen) return null;

  const parsedKeys = parseApiKeys(settings.geminiApiKey);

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
    setIsTesting(true);
    setTestResult(null);
    const res = await testGeminiLiveConnection(settings.geminiApiKey, settings.geminiLiveModel);
    setTestResult(res);
    setIsTesting(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="系統與語音設定"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface border border-zinc-200 dark:border-zinc-700 rounded-2xl p-4 sm:p-5 shadow-2xl space-y-4 max-h-[90dvh] overflow-y-auto custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-zinc-200 dark:border-zinc-800">
          <h2 className="text-base font-bold text-content flex items-center gap-2">
            <span>⚙️</span>
            <span>應用程式設定</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉設定"
            className="p-1.5 rounded-lg text-zinc-500 hover:text-content hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* App Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 block">
            應用程式名稱（可自訂顯示標題）
          </label>
          <input
            type="text"
            maxLength={24}
            value={settings.appName}
            onChange={(e) => updateSettings({ appName: e.target.value })}
            placeholder="煮食看火守護"
            className="w-full bg-background dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm text-content focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Theme */}
        <div className="space-y-1.5">
          <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300 block">
            畫面外觀主題
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => updateSettings({ theme: 'dark' })}
              className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-colors ${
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
              className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-colors ${
                settings.theme === 'light'
                  ? 'bg-amber-500/15 border-amber-500/70 text-content'
                  : 'bg-background border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              ☀️ 亮色清晰模式
            </button>
          </div>
        </div>

        {/* Gemini API Key */}
        <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
              Google Gemini API Key（選填）
            </label>
            {parsedKeys.length > 0 && (
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300">
                已偵測 {parsedKeys.length} 組 Key
              </span>
            )}
          </div>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
            未填 Key 仍可使用「高鐵啟程音＋系統中文語音」守護；填入 API Key 即啟用 30 款 Gemini AI 真人語音（多組可用逗號或換行貼上自動備援）。
          </p>
          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              value={settings.geminiApiKey}
              onChange={(e) => updateSettings({ geminiApiKey: e.target.value })}
              onPaste={handlePasteKeys}
              placeholder="AIza... (可貼上多組做自動輪替備援)"
              className="w-full bg-background dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl pl-3 pr-16 py-2 text-xs font-mono text-content focus:outline-none focus:border-amber-500"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowKey((s) => !s)}
                aria-label={showKey ? '隱藏 Key' : '顯示 Key'}
                className="px-1.5 py-0.5 text-xs text-zinc-500 hover:text-content"
              >
                {showKey ? '🙈' : '👁️'}
              </button>
              {settings.geminiApiKey && (
                <button
                  type="button"
                  onClick={() => updateSettings({ geminiApiKey: '' })}
                  aria-label="清除 Key"
                  className="px-1.5 py-0.5 text-xs text-zinc-500 hover:text-red-500"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Live Model */}
          <div className="space-y-1">
            <label className="text-[11px] text-zinc-500 dark:text-zinc-400 block">
              AI 真人語音模型 (Live API)
            </label>
            <select
              value={settings.geminiLiveModel}
              onChange={(e) => updateSettings({ geminiLiveModel: e.target.value })}
              className="w-full bg-background dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl px-3 py-2 text-xs text-content focus:outline-none focus:border-amber-500"
            >
              <option value="gemini-3.8-live">Gemini 3.8 Live ⚡ 即時語音（推薦）</option>
              <option value="gemini-3.8-live-extended-thinking">Gemini 3.8 Live 🧠 深度推理</option>
              <option value="gemini-3.1-flash-live-preview">Gemini 3.1 Flash Live Preview</option>
              <option value="gemini-2.5-flash-native-audio-preview-12-2025">Gemini 2.5 Flash Native Audio</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleTestLive}
            disabled={isTesting}
            className="w-full py-2 rounded-xl bg-background hover:bg-amber-500/10 border border-zinc-300 dark:border-zinc-700 text-xs font-semibold text-content transition-colors disabled:opacity-50"
          >
            {isTesting ? '⏳ 測試 Gemini Live API 連線中...' : '🔌 測試 AI 語音連線'}
          </button>

          {testResult && (
            <div
              className={`text-xs px-3 py-2 rounded-xl border space-y-1.5 ${
                testResult.success
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                  : 'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-300'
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
                      message: `已自動切換至可用的備援模型：${testResult.workingModel}`,
                    });
                  }}
                  className="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-semibold"
                >
                  一鍵改用 {testResult.workingModel}
                </button>
              )}
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            完成
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
