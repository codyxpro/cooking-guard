import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'dark' | 'light';
export type ElderTextSize = 'large' | 'xlarge';

export interface CookingGuardSettings {
  appName: string;
  theme: ThemeMode;
  elderTextSize: ElderTextSize;
  geminiApiKey: string;
  geminiLiveModel: string;
  autoDimDelay: number;
}

const SETTINGS_STORAGE_KEY = 'cooking_guard_settings_v1';

const DEFAULT_SETTINGS: CookingGuardSettings = {
  appName: '煮食看火守護',
  theme: 'dark',
  elderTextSize: 'large',
  geminiApiKey: '',
  geminiLiveModel: 'gemini-3.8-live',
  autoDimDelay: 10,
};

const VALID_LIVE_MODELS = new Set([
  'gemini-3.8-live',
  'gemini-3.8-live-extended-thinking',
  'gemini-3.1-flash-live-preview',
  'gemini-2.5-flash-native-audio-preview-12-2025',
]);

const loadSettings = (): CookingGuardSettings => {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    const appName = typeof parsed.appName === 'string' && parsed.appName.trim()
      ? parsed.appName.trim()
      : DEFAULT_SETTINGS.appName;
    const theme: ThemeMode = parsed.theme === 'light' ? 'light' : 'dark';
    const elderTextSize: ElderTextSize = parsed.elderTextSize === 'xlarge' ? 'xlarge' : 'large';
    const geminiApiKey = typeof parsed.geminiApiKey === 'string' ? parsed.geminiApiKey : '';
    const geminiLiveModel = typeof parsed.geminiLiveModel === 'string' && VALID_LIVE_MODELS.has(parsed.geminiLiveModel)
      ? parsed.geminiLiveModel
      : DEFAULT_SETTINGS.geminiLiveModel;
    const autoDimDelay = typeof parsed.autoDimDelay === 'number' && parsed.autoDimDelay >= 0
      ? parsed.autoDimDelay
      : DEFAULT_SETTINGS.autoDimDelay;
    return { appName, theme, elderTextSize, geminiApiKey, geminiLiveModel, autoDimDelay };
  } catch {
    return DEFAULT_SETTINGS;
  }
};

interface SettingsContextValue {
  settings: CookingGuardSettings;
  effectiveApiKey: string;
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
      try {
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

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
    const title = settings.appName.trim() || DEFAULT_SETTINGS.appName;
    document.title = title;
  }, [settings.appName]);

  const envApiKey = typeof import.meta.env?.VITE_GEMINI_API_KEY === 'string'
    ? import.meta.env.VITE_GEMINI_API_KEY.trim()
    : '';
  const effectiveApiKey = settings.geminiApiKey.trim() || envApiKey;

  return (
    <SettingsContext.Provider value={{ settings, effectiveApiKey, updateSettings }}>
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
