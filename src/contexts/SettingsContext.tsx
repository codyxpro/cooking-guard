import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AppLanguage,
  detectDefaultLanguage,
  getLanguageMeta,
  TRANSLATIONS,
  TranslationBundle,
  VALID_LANGUAGES,
} from '../i18n/translations';

export type ThemeMode = 'dark' | 'light';
export type ElderTextSize = 'large' | 'xlarge';

export interface CookingGuardSettings {
  appName: string;
  theme: ThemeMode;
  elderTextSize: ElderTextSize;
  language: AppLanguage;
  geminiApiKey: string;
  geminiLiveModel: string;
  autoDimDelay: number;
  alertVolume: number;
}

const SETTINGS_STORAGE_KEY = 'cooking_guard_settings_v1';

const BUILT_IN_APP_NAMES = new Set([
  ...Object.values(TRANSLATIONS).map((bundle) => bundle.defaultAppName),
  '煮食看火守護',
  '看火守護',
]);

const DEFAULT_SETTINGS: CookingGuardSettings = {
  appName: '',
  theme: 'dark',
  elderTextSize: 'large',
  language: 'zh-TW',
  geminiApiKey: '',
  geminiLiveModel: 'gemini-3.8-live',
  autoDimDelay: 10,
  alertVolume: 100,
};

const VALID_LIVE_MODELS = new Set([
  'gemini-3.8-live',
  'gemini-3.8-live-extended-thinking',
  'gemini-3.1-flash-live-preview',
  'gemini-2.5-flash-native-audio-preview-12-2025',
]);

const loadSettings = (): CookingGuardSettings => {
  const detectedLang = detectDefaultLanguage();
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS, language: detectedLang };
    const parsed = JSON.parse(raw);
    const language: AppLanguage =
      typeof parsed.language === 'string' && VALID_LANGUAGES.has(parsed.language as AppLanguage)
        ? (parsed.language as AppLanguage)
        : detectedLang;
    const rawAppName = typeof parsed.appName === 'string' ? parsed.appName.trim() : '';
    const appName = rawAppName && !BUILT_IN_APP_NAMES.has(rawAppName) ? rawAppName : '';
    const theme: ThemeMode = parsed.theme === 'light' ? 'light' : 'dark';
    const elderTextSize: ElderTextSize = parsed.elderTextSize === 'xlarge' ? 'xlarge' : 'large';
    const geminiApiKey = typeof parsed.geminiApiKey === 'string' ? parsed.geminiApiKey : '';
    const geminiLiveModel =
      typeof parsed.geminiLiveModel === 'string' && VALID_LIVE_MODELS.has(parsed.geminiLiveModel)
        ? parsed.geminiLiveModel
        : DEFAULT_SETTINGS.geminiLiveModel;
    const autoDimDelay =
      typeof parsed.autoDimDelay === 'number' && parsed.autoDimDelay >= 0
        ? parsed.autoDimDelay
        : DEFAULT_SETTINGS.autoDimDelay;
    const alertVolume =
      typeof parsed.alertVolume === 'number' && Number.isFinite(parsed.alertVolume)
        ? Math.max(10, Math.min(100, Math.round(parsed.alertVolume)))
        : DEFAULT_SETTINGS.alertVolume;
    return { appName, theme, elderTextSize, language, geminiApiKey, geminiLiveModel, autoDimDelay, alertVolume };
  } catch {
    return { ...DEFAULT_SETTINGS, language: detectedLang };
  }
};

interface SettingsContextValue {
  settings: CookingGuardSettings;
  effectiveApiKey: string;
  t: TranslationBundle;
  displayAppName: string;
  updateSettings: (patch: Partial<CookingGuardSettings>) => void;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<CookingGuardSettings>(() => loadSettings());

  const updateSettings = (patch: Partial<CookingGuardSettings>) => {
    setSettings((prev) => {
      const next: CookingGuardSettings = {
        ...prev,
        ...patch,
      };
      if (typeof patch.alertVolume === 'number' && Number.isFinite(patch.alertVolume)) {
        next.alertVolume = Math.max(10, Math.min(100, Math.round(patch.alertVolume)));
      }
      try {
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const t = TRANSLATIONS[settings.language] || TRANSLATIONS['zh-TW'];
  const trimmedAppName = settings.appName.trim();
  const displayAppName =
    trimmedAppName && !BUILT_IN_APP_NAMES.has(trimmedAppName)
      ? trimmedAppName
      : t.defaultAppName;

  useEffect(() => {
    const html = document.documentElement;
    if (settings.theme === 'light') {
      html.classList.remove('dark');
      html.classList.add('light');
    } else {
      html.classList.remove('light');
      html.classList.add('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', settings.theme === 'light' ? '#f8fafc' : '#0b1622');
    }
  }, [settings.theme]);

  useEffect(() => {
    document.documentElement.lang = getLanguageMeta(settings.language).bcp47;
    document.title = displayAppName;
  }, [settings.language, displayAppName]);

  const envApiKey = typeof import.meta.env?.VITE_GEMINI_API_KEY === 'string'
    ? import.meta.env.VITE_GEMINI_API_KEY.trim()
    : '';
  const effectiveApiKey = settings.geminiApiKey.trim() || envApiKey;

  return (
    <SettingsContext.Provider value={{ settings, effectiveApiKey, t, displayAppName, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = (): SettingsContextValue => {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return ctx;
};
