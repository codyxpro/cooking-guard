import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { useSettings } from './SettingsContext';
import { useWakeLock } from '../hooks/useWakeLock';
import {
  AppLanguage,
  getLanguageMeta,
  hasSystemVoiceForLang,
  isAiAlarmEchoForLang,
  isVoiceDismissCommandForLang,
  pickBestSpeechVoice,
  TRANSLATIONS,
} from '../i18n/translations';
import { base64ToBytes, decodeAudioData } from '../utils/audioUtils';
import {
  CustomVoiceMeta,
  CustomVoiceSlot,
  decodeCustomAudioBuffer,
  deleteCustomVoice,
  getAllCustomVoices,
  getCustomVoice,
  getCustomVoiceMetaMap,
  saveCustomVoice,
  validateAndDecodeAudioBytes,
} from '../utils/customVoiceStorage';
import { getLiveModelCandidates, parseApiKeys } from '../utils/liveHelpers';
import { getCachedVoicePcm, setCachedVoicePcm } from '../utils/voiceAudioCache';
import {
  DEFAULT_COOKING_GUARD_VOICE,
  findVoiceOption,
  getLocalizedVoiceStyle,
  loadCookingGuardVoice,
  saveCookingGuardVoice,
} from '../utils/voices';
import { playThsrDepartureChime } from '../utils/thsrChime';
import RecordingDimOverlay from '../components/RecordingDimOverlay';

const COOKING_DEFAULT_MINS_KEY = 'cooking_guard_default_mins_v1';
const COOKING_SELECTED_TASK_KEY = 'cooking_guard_selected_task_v1';
const COOKING_MOVEMENT_ENABLED_KEY = 'cooking_guard_movement_enabled_v1';
const COOKING_MIDWAY_ENABLED_KEY = 'cooking_guard_midway_enabled_v1';
const COOKING_MIDWAY_MINS_KEY = 'cooking_guard_midway_mins_v1';
const COOKING_DISTANCE_METERS_KEY = 'cooking_guard_distance_m_v1';
const COOKING_VOICE_DISMISS_KEY = 'cooking_guard_voice_dismiss_v1';
const COOKING_CALLER_NAME_KEY = 'cooking_guard_caller_name_v1';
const COOKING_PRESETS_KEY = 'cooking_guard_presets_v1';
const MAX_INITIAL_ACCURACY_METERS = 85;

export type CookTaskPreset = {
  id: 'soup' | 'stew' | 'boil' | 'fry';
  label: string;
  icon: string;
  defaultMinutes: number;
  customLabel?: boolean;
};

export const DEFAULT_COOK_TASK_PRESETS: CookTaskPreset[] = [
  { id: 'soup', label: '煮湯 / 熱菜', icon: '🍲', defaultMinutes: 10 },
  { id: 'stew', label: '燉煮 / 滷味', icon: '🥘', defaultMinutes: 15 },
  { id: 'boil', label: '燒開水', icon: '🫖', defaultMinutes: 5 },
  { id: 'fry', label: '煎煮 / 炒菜', icon: '🍳', defaultMinutes: 8 },
];

const BUILT_IN_PRESET_LABELS_BY_ID: Record<CookTaskPreset['id'], Set<string>> = {
  soup: new Set(Object.values(TRANSLATIONS).map((b) => b.presets.soup)),
  stew: new Set(Object.values(TRANSLATIONS).map((b) => b.presets.stew)),
  boil: new Set(Object.values(TRANSLATIONS).map((b) => b.presets.boil)),
  fry: new Set(Object.values(TRANSLATIONS).map((b) => b.presets.fry)),
};

export type MovementSensitivityMeters = 50 | 80 | 150;

export const MOVEMENT_DISTANCE_OPTIONS: Array<{
  meters: MovementSensitivityMeters;
  label: string;
  desc: string;
}> = [
  { meters: 50, label: '🎯 50m 高靈敏', desc: '透天 / 出門即警示' },
  { meters: 80, label: '🏠 80m 標準 (預設)', desc: '公寓大樓防飄移' },
  { meters: 150, label: '🛡️ 150m 抗干擾', desc: '訊號差環境防誤報' },
];

export type AlarmReason = 'timeout' | 'moved' | null;
type VoiceScriptKey = 'timeout' | 'moved' | 'midway' | 'dismiss' | 'preview';

const loadClampedNumber = (key: string, fallback: number, min: number, max: number): number => {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? Number(raw) : NaN;
    if (Number.isFinite(parsed) && parsed >= min && parsed <= max) {
      return Math.round(parsed);
    }
  } catch {
    // Ignore storage error
  }
  return fallback;
};

const saveClampedNumber = (key: string, value: number, min: number, max: number): number => {
  const clamped = Math.max(min, Math.min(max, Math.round(value)));
  try {
    localStorage.setItem(key, String(clamped));
  } catch {
    // Ignore storage error
  }
  return clamped;
};

const loadTaskPresets = (): CookTaskPreset[] => {
  try {
    const raw = localStorage.getItem(COOKING_PRESETS_KEY);
    if (!raw) return DEFAULT_COOK_TASK_PRESETS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== DEFAULT_COOK_TASK_PRESETS.length) {
      return DEFAULT_COOK_TASK_PRESETS;
    }
    return DEFAULT_COOK_TASK_PRESETS.map((def, idx) => {
      const candidate = parsed[idx];
      const rawLabel = typeof candidate?.label === 'string' ? candidate.label.trim().slice(0, 18) : '';
      const isCustom =
        typeof candidate?.customLabel === 'boolean'
          ? candidate.customLabel
          : Boolean(rawLabel && !BUILT_IN_PRESET_LABELS_BY_ID[def.id].has(rawLabel));
      const label = rawLabel || def.label;
      const mins = Number(candidate?.defaultMinutes);
      const defaultMinutes = Number.isFinite(mins) && mins >= 1 && mins <= 180
        ? Math.round(mins)
        : def.defaultMinutes;
      return { ...def, label, defaultMinutes, customLabel: isCustom };
    });
  } catch {
    return DEFAULT_COOK_TASK_PRESETS;
  }
};

const loadPreferredDistance = (): MovementSensitivityMeters => {
  try {
    const raw = Number(localStorage.getItem(COOKING_DISTANCE_METERS_KEY));
    if (raw === 50 || raw === 80 || raw === 150) return raw;
  } catch {
    // Ignore
  }
  return 80;
};

const getSpeechRecognitionConstructor = (): (new () => any) | null => {
  if (typeof window === 'undefined') return null;
  return (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition || null;
};

const loadPreferredVoiceDismiss = (): boolean => {
  try {
    const raw = localStorage.getItem(COOKING_VOICE_DISMISS_KEY);
    if (raw === 'false') return false;
  } catch {
    // Ignore
  }
  return true;
};

const loadPreferredMidwayEnabled = (): boolean => {
  try {
    const raw = localStorage.getItem(COOKING_MIDWAY_ENABLED_KEY);
    if (raw === 'false') return false;
  } catch {
    // Ignore
  }
  return true;
};

const loadPreferredMovementEnabled = (): boolean => {
  try {
    const raw = localStorage.getItem(COOKING_MOVEMENT_ENABLED_KEY);
    if (raw === 'false') return false;
  } catch {
    // Ignore
  }
  return true;
};

const loadPreferredSelectedTask = (presets: CookTaskPreset[]): string => {
  try {
    const raw = localStorage.getItem(COOKING_SELECTED_TASK_KEY);
    if (raw && presets.some((p) => p.id === raw)) return raw;
  } catch {
    // Ignore
  }
  return presets[0]?.id || 'soup';
};

const loadCookingCallerName = (): string => {
  try {
    const raw = localStorage.getItem(COOKING_CALLER_NAME_KEY);
    return typeof raw === 'string' ? raw : '';
  } catch {
    return '';
  }
};

const concatUint8Chunks = (chunks: Uint8Array[]): Uint8Array => {
  const total = chunks.reduce((acc, c) => acc + c.byteLength, 0);
  const evenTotal = total - (total % 2);
  const merged = new Uint8Array(evenTotal);
  let offset = 0;
  for (const chunk of chunks) {
    const remaining = evenTotal - offset;
    if (remaining <= 0) break;
    const slice = chunk.byteLength > remaining ? chunk.subarray(0, remaining) : chunk;
    merged.set(slice, offset);
    offset += slice.byteLength;
  }
  return merged;
};

const synthesizeBatchWithGeminiLive = (params: {
  apiKey: string;
  modelName: string;
  voiceName: string;
  systemInstruction: string;
  readPrompt: (text: string) => string;
  items: Array<{ key: VoiceScriptKey; text: string }>;
  isCancelled: () => boolean;
  onClipReady?: (key: VoiceScriptKey, pcm: Uint8Array) => void;
}): Promise<{ pcmByKey: Map<VoiceScriptKey, Uint8Array>; errorReason?: string }> => {
  const { apiKey, modelName, voiceName, systemInstruction, readPrompt, items, isCancelled, onClipReady } = params;
  return new Promise((resolve) => {
    const pcmByKey = new Map<VoiceScriptKey, Uint8Array>();
    if (items.length === 0 || isCancelled()) {
      resolve({ pcmByKey });
      return;
    }

    let settled = false;
    let startedSending = false;
    let currentIndex = 0;
    let completedTurnIndex = -1;
    let currentChunks: Uint8Array[] = [];
    let sessionObj: any = null;
    let sessionPromiseRef: Promise<any> | null = null;
    let connectTimer: number | null = null;
    let turnTimer: number | null = null;
    let setupTimer: number | null = null;
    let flushTimer: number | null = null;

    const clearAllTimers = () => {
      if (connectTimer !== null) {
        window.clearTimeout(connectTimer);
        connectTimer = null;
      }
      if (turnTimer !== null) {
        window.clearTimeout(turnTimer);
        turnTimer = null;
      }
      if (setupTimer !== null) {
        window.clearTimeout(setupTimer);
        setupTimer = null;
      }
      if (flushTimer !== null) {
        window.clearTimeout(flushTimer);
        flushTimer = null;
      }
    };

    const finish = (errorReason?: string) => {
      if (settled) return;
      settled = true;
      clearAllTimers();
      try {
        sessionObj?.close?.();
      } catch {
        // Ignore
      }
      sessionObj = null;
      resolve({ pcmByKey, errorReason });
    };

    const completeCurrentTurn = () => {
      if (settled || completedTurnIndex === currentIndex) return;
      completedTurnIndex = currentIndex;
      if (turnTimer !== null) {
        window.clearTimeout(turnTimer);
        turnTimer = null;
      }
      if (flushTimer !== null) {
        window.clearTimeout(flushTimer);
        flushTimer = null;
      }

      const merged = concatUint8Chunks(currentChunks);
      const currentItem = items[currentIndex];
      if (currentItem && merged.byteLength >= 3200) {
        pcmByKey.set(currentItem.key, merged);
        onClipReady?.(currentItem.key, merged);
      }
      if (currentIndex + 1 < items.length) {
        void sendTurnAt(currentIndex + 1);
      } else {
        finish();
      }
    };

    const sendTurnAt = async (idx: number) => {
      if (settled || isCancelled() || idx >= items.length) {
        finish();
        return;
      }
      if (!sessionObj && sessionPromiseRef) {
        try {
          sessionObj = await sessionPromiseRef;
        } catch (err: any) {
          finish(err?.message || 'Live Session 等待逾時');
          return;
        }
      }
      if (settled || isCancelled() || !sessionObj) {
        finish('Live Session 尚未就緒');
        return;
      }

      currentIndex = idx;
      currentChunks = [];
      if (turnTimer !== null) window.clearTimeout(turnTimer);
      turnTimer = window.setTimeout(() => {
        finish(`模型 ${modelName} 語音生成逾時`);
      }, 12000);

      try {
        await sessionObj.sendClientContent({
          turns: [
            {
              role: 'user',
              parts: [
                {
                  text: readPrompt(items[idx].text),
                },
              ],
            },
          ],
          turnComplete: true,
        });
      } catch (err: any) {
        finish(err?.message || '發送語音合成指令失敗');
      }
    };

    connectTimer = window.setTimeout(() => {
      if (!startedSending && !settled) {
        finish(`模型 ${modelName} 握手逾時`);
      }
    }, 7000);

    try {
      const ai = new GoogleGenAI({ apiKey, apiVersion: 'v1beta' });
      sessionPromiseRef = ai.live.connect({
        model: modelName,
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName } },
          },
          systemInstruction,
        },
        callbacks: {
          onopen: async () => {
            try {
              if (sessionPromiseRef) {
                sessionObj = await sessionPromiseRef;
              }
            } catch (err: any) {
              finish(err?.message || 'Live Session 建立失敗');
              return;
            }
            if (settled || isCancelled()) {
              finish();
              return;
            }
            setupTimer = window.setTimeout(() => {
              if (!startedSending && !settled) {
                startedSending = true;
                if (connectTimer !== null) {
                  window.clearTimeout(connectTimer);
                  connectTimer = null;
                }
                void sendTurnAt(0);
              }
            }, 600);
          },
          onmessage: (message: LiveServerMessage) => {
            if (settled) return;
            if (isCancelled()) {
              finish();
              return;
            }
            if (message.setupComplete && !startedSending) {
              if (setupTimer !== null) {
                window.clearTimeout(setupTimer);
                setupTimer = null;
              }
              if (connectTimer !== null) {
                window.clearTimeout(connectTimer);
                connectTimer = null;
              }
              startedSending = true;
              void sendTurnAt(0);
            }

            const parts = message.serverContent?.modelTurn?.parts;
            if (parts && parts.length > 0) {
              for (const part of parts) {
                if (part.inlineData?.data) {
                  currentChunks.push(base64ToBytes(part.inlineData.data));
                }
              }
            }

            if (message.serverContent?.turnComplete) {
              completeCurrentTurn();
            } else if (message.serverContent?.generationComplete && currentChunks.length > 0 && flushTimer === null) {
              flushTimer = window.setTimeout(() => {
                completeCurrentTurn();
              }, 200);
            }
          },
          onerror: (e: any) => {
            finish(e?.message || 'WebSocket 連線異常');
          },
          onclose: (e: CloseEvent) => {
            if (settled) return;
            if (currentChunks.length > 0 && completedTurnIndex !== currentIndex) {
              const merged = concatUint8Chunks(currentChunks);
              const currentItem = items[currentIndex];
              if (currentItem && merged.byteLength >= 3200) {
                pcmByKey.set(currentItem.key, merged);
                onClipReady?.(currentItem.key, merged);
              }
            }
            if (pcmByKey.size >= items.length) {
              finish();
            } else {
              finish(e?.reason || `連線關閉 (Code ${e?.code || 0})`);
            }
          },
        },
      });
      sessionPromiseRef
        .then((sess) => {
          sessionObj = sess;
          if (settled) {
            try {
              sess?.close?.();
            } catch {
              // Ignore
            }
          }
        })
        .catch((err: any) => {
          finish(err?.message || 'Live API 無法開啟連線');
        });
    } catch (err: any) {
      finish(err?.message || '建立 Live API 連線失敗');
    }
  });
};

const getDistanceMeters = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const formatCountdown = (totalSeconds: number): string => {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return h > 0
    ? `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
    : `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

interface CookingGuardContextValue {
  taskPresets: CookTaskPreset[];
  updateTaskPreset: (id: string, label: string, defaultMinutes: number) => void;
  resetTaskPresets: () => void;
  selectedTaskId: string;
  setSelectedTaskId: (id: string) => void;
  activeTask: CookTaskPreset;
  targetMinutes: number;
  savePreferredMinutes: (mins: number) => void;
  enableMovementGuard: boolean;
  setEnableMovementGuard: (enabled: boolean) => void;
  movementDistanceMeters: MovementSensitivityMeters;
  savePreferredDistance: (meters: MovementSensitivityMeters) => void;
  enableMidwayCheckIn: boolean;
  setEnableMidwayCheckIn: (enabled: boolean) => void;
  midwayIntervalMinutes: number;
  savePreferredMidwayMinutes: (mins: number) => void;
  voiceSupported: boolean;
  enableVoiceDismiss: boolean;
  savePreferredVoiceDismiss: (enabled: boolean) => void;
  selectedVoiceName: string;
  saveSelectedVoiceName: (voiceName: string) => void;
  callerName: string;
  saveCallerName: (name: string) => void;
  customVoices: Partial<Record<CustomVoiceSlot, CustomVoiceMeta>>;
  saveCustomVoiceClip: (
    slot: CustomVoiceSlot,
    source: Blob | ArrayBuffer,
    meta: { mimeType: string; fileName: string; sourceType: 'record' | 'upload' }
  ) => Promise<{ ok: boolean; errorCode?: 'FILE_TOO_LARGE' | 'INVALID_AUDIO' | 'SAVE_FAILED'; durationSec?: number }>;
  deleteCustomVoiceClip: (slot: CustomVoiceSlot) => Promise<void>;
  previewCustomVoiceSlot: (slot: CustomVoiceSlot) => Promise<void>;
  isRunning: boolean;
  remainingSeconds: number;
  elapsedSeconds: number;
  alarmReason: AlarmReason;
  movedDistanceMeters: number | null;
  gpsStatusText: string;
  voiceStatusText: string;
  voiceListenStatusText: string;
  previewVoiceNotice: string;
  isTestingVoice: boolean;
  isDimmed: boolean;
  completionMessage: string | null;
  triggerManualDim: () => void;
  handlePreviewVoice: () => Promise<void>;
  handleStartGuard: () => void;
  handleConfirmStoveOff: (source?: 'button' | 'voice', spokenText?: string) => void;
  handleExtendMinutes: (extraMinutes?: number) => void;
  handleToggleVoiceWhileRunning: () => void;
}

const CookingGuardContext = createContext<CookingGuardContextValue | undefined>(undefined);

export const useCookingGuard = (): CookingGuardContextValue => {
  const ctx = useContext(CookingGuardContext);
  if (!ctx) {
    throw new Error('useCookingGuard must be used within CookingGuardProvider');
  }
  return ctx;
};

export const CookingGuardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { settings, effectiveApiKey, t, displayAppName } = useSettings();
  const { requestWakeLock, releaseWakeLock } = useWakeLock(displayAppName);

  const [rawTaskPresets, setRawTaskPresets] = useState<CookTaskPreset[]>(() => loadTaskPresets());
  const taskPresets = useMemo<CookTaskPreset[]>(
    () =>
      rawTaskPresets.map((item) => ({
        ...item,
        label: item.customLabel ? item.label : t.presets[item.id] || item.label,
      })),
    [rawTaskPresets, t]
  );
  const [selectedTaskId, setSelectedTaskIdState] = useState<string>(() => loadPreferredSelectedTask(loadTaskPresets()));
  const [targetMinutes, setTargetMinutes] = useState<number>(() =>
    loadClampedNumber(COOKING_DEFAULT_MINS_KEY, 10, 1, 180)
  );
  const [enableMovementGuard, setEnableMovementGuardState] = useState<boolean>(() => loadPreferredMovementEnabled());
  const [movementDistanceMeters, setMovementDistanceMeters] = useState<MovementSensitivityMeters>(() =>
    loadPreferredDistance()
  );
  const [enableMidwayCheckIn, setEnableMidwayCheckInState] = useState<boolean>(() => loadPreferredMidwayEnabled());
  const [midwayIntervalMinutes, setMidwayIntervalMinutes] = useState<number>(() =>
    loadClampedNumber(COOKING_MIDWAY_MINS_KEY, 1, 1, 60)
  );
  const [voiceSupported] = useState<boolean>(() => getSpeechRecognitionConstructor() !== null);
  const [enableVoiceDismiss, setEnableVoiceDismiss] = useState<boolean>(
    () => loadPreferredVoiceDismiss() && getSpeechRecognitionConstructor() !== null
  );
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>(() => loadCookingGuardVoice());
  const [callerName, setCallerName] = useState<string>(() => loadCookingCallerName());
  const [customVoices, setCustomVoices] = useState<Partial<Record<CustomVoiceSlot, CustomVoiceMeta>>>({});

  useEffect(() => {
    void getCustomVoiceMetaMap().then((metaMap) => {
      setCustomVoices(metaMap);
    });
  }, []);

  const [isRunning, setIsRunning] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [manualDimSignal, setManualDimSignal] = useState(0);
  const [alarmReason, setAlarmReason] = useState<AlarmReason>(null);
  const [movedDistanceMeters, setMovedDistanceMeters] = useState<number | null>(null);
  const [gpsStatusText, setGpsStatusText] = useState<string>('');
  const [voiceStatusText, setVoiceStatusText] = useState<string>('');
  const [voiceListenStatusText, setVoiceListenStatusText] = useState<string>('');
  const [previewVoiceNotice, setPreviewVoiceNotice] = useState<string>('');
  const [isTestingVoice, setIsTestingVoice] = useState<boolean>(false);
  const [isDimmed, setIsDimmed] = useState<boolean>(false);
  const [completionMessage, setCompletionMessage] = useState<string | null>(null);

  const isRunningRef = useRef(false);
  const alarmReasonRef = useRef<AlarmReason>(null);
  const selectedVoiceNameRef = useRef(selectedVoiceName);
  const callerNameRef = useRef(callerName);
  const languageRef = useRef<AppLanguage>(settings.language);
  const tRef = useRef(t);
  const volumeRatioRef = useRef<number>(
    Math.max(0.1, Math.min(1, (settings.alertVolume ?? 100) / 100))
  );
  isRunningRef.current = isRunning;
  alarmReasonRef.current = alarmReason;
  selectedVoiceNameRef.current = selectedVoiceName;
  callerNameRef.current = callerName;
  languageRef.current = settings.language;
  tRef.current = t;
  volumeRatioRef.current = Math.max(0.1, Math.min(1, (settings.alertVolume ?? 100) / 100));

  useEffect(() => {
    setPreviewVoiceNotice('');
  }, [settings.language]);

  const startedAtRef = useRef<number>(0);
  const endAtRef = useRef<number>(0);
  const lastMidwayAtRef = useRef<number>(0);
  const timerIntervalRef = useRef<number | null>(null);
  const alarmLoopRef = useRef<number | null>(null);
  const alarmEpochRef = useRef<number>(0);
  const voiceDelayTimeoutRef = useRef<number | null>(null);
  const voiceFinishSafetyTimerRef = useRef<number | null>(null);
  const geoWatchIdRef = useRef<number | null>(null);
  const driftVerifyTimeoutRef = useRef<number | null>(null);
  const homeCoordsRef = useRef<{ lat: number; lon: number; accuracy: number } | null>(null);

  const recognitionRef = useRef<any>(null);
  const recognitionRestartTimerRef = useRef<number | null>(null);
  const shouldKeepListeningRef = useRef<boolean>(false);
  const suppressVoiceUntilRef = useRef<number>(0);
  const confirmDismissRef = useRef<(source?: 'button' | 'voice', spokenText?: string) => void>(() => {});

  const audioCtxRef = useRef<AudioContext | null>(null);
  const silentGainRef = useRef<GainNode | null>(null);
  const silentOscRef = useRef<OscillatorNode | null>(null);
  const activeVoiceSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const preloadEpochRef = useRef<number>(0);
  const voiceBuffersRef = useRef<{
    timeout: AudioBuffer | null;
    moved: AudioBuffer | null;
    midway: AudioBuffer | null;
    dismiss: AudioBuffer | null;
  }>({ timeout: null, moved: null, midway: null, dismiss: null });

  const activeTask = taskPresets.find((pt) => pt.id === selectedTaskId) || taskPresets[0];

  const updateTaskPreset = (id: string, label: string, defaultMinutes: number) => {
    const typedId = id as CookTaskPreset['id'];
    const localizedDefault = t.presets[typedId] || DEFAULT_COOK_TASK_PRESETS.find((d) => d.id === id)?.label || '';
    const trimmed = label.trim().slice(0, 18);
    const isCustom = Boolean(trimmed && !BUILT_IN_PRESET_LABELS_BY_ID[typedId]?.has(trimmed));
    const cleanLabel = trimmed || localizedDefault;
    const clampedMins = Math.max(1, Math.min(180, Math.round(defaultMinutes || 5)));
    setRawTaskPresets((prev) => {
      const next = prev.map((pt) =>
        pt.id === id ? { ...pt, label: cleanLabel, defaultMinutes: clampedMins, customLabel: isCustom } : pt
      );
      try {
        localStorage.setItem(COOKING_PRESETS_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
    if (selectedTaskId === id) {
      savePreferredMinutes(clampedMins);
    }
  };

  const resetTaskPresets = () => {
    setRawTaskPresets(DEFAULT_COOK_TASK_PRESETS);
    try {
      localStorage.removeItem(COOKING_PRESETS_KEY);
    } catch {
      // Ignore
    }
    const matched = DEFAULT_COOK_TASK_PRESETS.find((pt) => pt.id === selectedTaskId);
    if (matched) {
      savePreferredMinutes(matched.defaultMinutes);
    }
  };

  const savePreferredMinutes = (mins: number) => {
    setTargetMinutes(saveClampedNumber(COOKING_DEFAULT_MINS_KEY, mins, 1, 180));
  };

  const setSelectedTaskId = useCallback((id: string) => {
    setSelectedTaskIdState(id);
    try {
      localStorage.setItem(COOKING_SELECTED_TASK_KEY, id);
    } catch {
      // Ignore
    }
  }, []);

  const setEnableMovementGuard = useCallback((enabled: boolean) => {
    setEnableMovementGuardState(enabled);
    try {
      localStorage.setItem(COOKING_MOVEMENT_ENABLED_KEY, String(enabled));
    } catch {
      // Ignore
    }
  }, []);

  const setEnableMidwayCheckIn = useCallback((enabled: boolean) => {
    setEnableMidwayCheckInState(enabled);
    try {
      localStorage.setItem(COOKING_MIDWAY_ENABLED_KEY, String(enabled));
    } catch {
      // Ignore
    }
  }, []);

  const savePreferredMidwayMinutes = (mins: number) => {
    setMidwayIntervalMinutes(saveClampedNumber(COOKING_MIDWAY_MINS_KEY, mins, 1, 60));
  };

  const savePreferredDistance = (meters: MovementSensitivityMeters) => {
    setMovementDistanceMeters(meters);
    try {
      localStorage.setItem(COOKING_DISTANCE_METERS_KEY, String(meters));
    } catch {
      // Ignore
    }
  };

  const saveSelectedVoiceName = (voiceName: string) => {
    const next = voiceName || DEFAULT_COOKING_GUARD_VOICE;
    setSelectedVoiceName(next);
    saveCookingGuardVoice(next);
    setPreviewVoiceNotice('');
  };

  const saveCallerName = (name: string) => {
    setCallerName(name);
    try {
      localStorage.setItem(COOKING_CALLER_NAME_KEY, name);
    } catch {
      // Ignore
    }
    setPreviewVoiceNotice('');
  };

  const resolveGreetingPrefix = (): string => {
    const clean = callerNameRef.current.trim();
    if (!clean) return '';
    return languageRef.current === 'zh-TW' || languageRef.current === 'ja' ? `${clean}、` : `${clean}, `;
  };

  const savePreferredVoiceDismiss = (enabled: boolean) => {
    setEnableVoiceDismiss(enabled);
    try {
      localStorage.setItem(COOKING_VOICE_DISMISS_KEY, String(enabled));
    } catch {
      // Ignore
    }
  };

  const triggerManualDim = () => {
    setManualDimSignal((s) => s + 1);
  };

  const stopVoiceDismissListener = useCallback(() => {
    shouldKeepListeningRef.current = false;
    if (recognitionRestartTimerRef.current !== null) {
      window.clearTimeout(recognitionRestartTimerRef.current);
      recognitionRestartTimerRef.current = null;
    }
    const rec = recognitionRef.current;
    if (rec) {
      recognitionRef.current = null;
      rec.onstart = null;
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      try {
        rec.abort();
      } catch {
        // Ignore
      }
    }
  }, []);

  const startVoiceDismissListener = useCallback(() => {
    const RecognitionCtor = getSpeechRecognitionConstructor();
    if (!RecognitionCtor) {
      setVoiceListenStatusText(tRef.current.runtime.voiceUnsupported);
      return;
    }

    stopVoiceDismissListener();
    shouldKeepListeningRef.current = true;

    const launch = () => {
      if (!shouldKeepListeningRef.current) return;
      try {
        const activeLang = languageRef.current;
        const rec = new RecognitionCtor();
        rec.lang = getLanguageMeta(activeLang).speechRecognitionLang;
        rec.continuous = true;
        rec.interimResults = true;
        rec.maxAlternatives = 3;

        rec.onstart = () => {
          if (shouldKeepListeningRef.current) {
            setVoiceListenStatusText(tRef.current.runtime.voiceListening);
          }
        };

        rec.onresult = (event: any) => {
          if (!shouldKeepListeningRef.current) return;
          if (Date.now() < suppressVoiceUntilRef.current) return;

          const results = event.results;
          if (!results) return;
          let latestSnippet = '';
          for (let i = event.resultIndex || 0; i < results.length; i += 1) {
            const result = results[i];
            for (let j = 0; j < result.length; j += 1) {
              const transcript = String(result[j]?.transcript || '').trim();
              if (!transcript) continue;
              if (!latestSnippet) latestSnippet = transcript;
              if (isVoiceDismissCommandForLang(transcript, languageRef.current, alarmReasonRef.current !== null)) {
                confirmDismissRef.current('voice', transcript);
                return;
              }
            }
          }
          if (latestSnippet && !isAiAlarmEchoForLang(latestSnippet, languageRef.current)) {
            setVoiceListenStatusText(tRef.current.runtime.voiceHeard(latestSnippet.slice(0, 20)));
          }
        };

        rec.onerror = (event: any) => {
          const errCode = event?.error;
          if (errCode === 'not-allowed' || errCode === 'service-not-allowed' || errCode === 'audio-capture') {
            shouldKeepListeningRef.current = false;
            setVoiceListenStatusText(tRef.current.runtime.voiceMicDenied);
          }
        };

        rec.onend = () => {
          if (recognitionRef.current === rec) {
            recognitionRef.current = null;
          }
          if (shouldKeepListeningRef.current) {
            recognitionRestartTimerRef.current = window.setTimeout(() => {
              recognitionRestartTimerRef.current = null;
              launch();
            }, 280);
          }
        };

        recognitionRef.current = rec;
        rec.start();
      } catch {
        shouldKeepListeningRef.current = false;
        setVoiceListenStatusText(tRef.current.runtime.voiceStartFailed);
      }
    };

    launch();
  }, [stopVoiceDismissListener]);

  const stopVoicePlayback = useCallback(() => {
    if (voiceDelayTimeoutRef.current !== null) {
      window.clearTimeout(voiceDelayTimeoutRef.current);
      voiceDelayTimeoutRef.current = null;
    }
    if (voiceFinishSafetyTimerRef.current !== null) {
      window.clearTimeout(voiceFinishSafetyTimerRef.current);
      voiceFinishSafetyTimerRef.current = null;
    }
    if (activeVoiceSourceRef.current) {
      try {
        activeVoiceSourceRef.current.onended = null;
        activeVoiceSourceRef.current.stop();
        activeVoiceSourceRef.current.disconnect();
      } catch {
        // Ignore
      }
      activeVoiceSourceRef.current = null;
    }
    if (activeUtteranceRef.current) {
      activeUtteranceRef.current.onend = null;
      activeUtteranceRef.current.onerror = null;
      activeUtteranceRef.current = null;
    }
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const warmVoices = () => {
      try {
        window.speechSynthesis.getVoices();
      } catch {
        // Ignore
      }
    };
    warmVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', warmVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', warmVoices);
    };
  }, []);

  const speakSystemFallback = useCallback((text: string, allowWhileIdle = true, onDone?: () => void) => {
    let finished = false;
    const finishOnce = () => {
      if (finished) return;
      finished = true;
      if (voiceFinishSafetyTimerRef.current !== null) {
        window.clearTimeout(voiceFinishSafetyTimerRef.current);
        voiceFinishSafetyTimerRef.current = null;
      }
      onDone?.();
    };

    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        finishOnce();
        return;
      }
      if (!allowWhileIdle && isRunningRef.current) {
        finishOnce();
        return;
      }
      window.speechSynthesis.cancel();
      const activeLang = languageRef.current;
      const voices = window.speechSynthesis.getVoices();
      const matchedVoice = pickBestSpeechVoice(voices, activeLang);
      // Avoid feeding non-matching scripts (e.g. Vietnamese diacritics) into a Chinese/English voice,
      // which causes browsers like desktop Chrome to spell out individual letters.
      if (voices.length > 0 && !matchedVoice) {
        finishOnce();
        return;
      }
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = getLanguageMeta(activeLang).speechRecognitionLang;
      utter.rate = 0.94;
      utter.pitch = 1.02;
      utter.volume = volumeRatioRef.current;
      if (matchedVoice) utter.voice = matchedVoice;
      if (onDone) {
        utter.onend = finishOnce;
        utter.onerror = finishOnce;
        voiceFinishSafetyTimerRef.current = window.setTimeout(
          finishOnce,
          Math.max(4500, text.length * 360)
        );
      }
      activeUtteranceRef.current = utter;
      window.speechSynthesis.speak(utter);
    } catch {
      finishOnce();
    }
  }, []);

  const playVoiceAlert = useCallback(
    (kind: 'timeout' | 'moved' | 'midway', fallbackText: string, delayAfterSirenMs = 0, onFinished?: () => void) => {
      stopVoicePlayback();
      suppressVoiceUntilRef.current = Math.max(suppressVoiceUntilRef.current, Date.now() + 300);

      const runPlayback = () => {
        const cachedBuffer = voiceBuffersRef.current[kind];
        const ctx = audioCtxRef.current;
        if (cachedBuffer && ctx && (ctx.state as AudioContextState) !== 'closed') {
          try {
            if (ctx.state === 'suspended') {
              void ctx.resume();
            }
            const source = ctx.createBufferSource();
            const gain = ctx.createGain();
            source.buffer = cachedBuffer;
            gain.gain.value = 1.25 * volumeRatioRef.current;
            source.connect(gain);
            gain.connect(ctx.destination);

            let finished = false;
            const finishOnce = () => {
              if (finished) return;
              finished = true;
              if (voiceFinishSafetyTimerRef.current !== null) {
                window.clearTimeout(voiceFinishSafetyTimerRef.current);
                voiceFinishSafetyTimerRef.current = null;
              }
              if (activeVoiceSourceRef.current === source) {
                activeVoiceSourceRef.current = null;
              }
              onFinished?.();
            };

            source.onended = finishOnce;
            if (onFinished) {
              const durationMs = Math.ceil((cachedBuffer.duration || 4) * 1000) + 1500;
              voiceFinishSafetyTimerRef.current = window.setTimeout(finishOnce, durationMs);
            }
            activeVoiceSourceRef.current = source;
            source.start();
            return;
          } catch {
            // Fall through to system speech synthesis
          }
        }
        speakSystemFallback(fallbackText, true, onFinished);
      };

      if (delayAfterSirenMs > 0) {
        voiceDelayTimeoutRef.current = window.setTimeout(() => {
          voiceDelayTimeoutRef.current = null;
          runPlayback();
        }, delayAfterSirenMs);
      } else {
        runPlayback();
      }
    },
    [speakSystemFallback, stopVoicePlayback]
  );

  const fetchGeminiVoicePcm = useCallback(
    async (
      items: Array<{ key: VoiceScriptKey; text: string }>,
      isCancelled: () => boolean,
      onClipReady?: (key: VoiceScriptKey, pcm: Uint8Array) => void
    ): Promise<{
      pcmByKey: Map<VoiceScriptKey, Uint8Array>;
      voiceLabel: string;
      lastError?: string;
      hasApiKey: boolean;
      fromCacheOnly: boolean;
    }> => {
      const activeLang = languageRef.current;
      const bundle = tRef.current;
      const activeVoiceName = selectedVoiceNameRef.current || DEFAULT_COOKING_GUARD_VOICE;
      const voiceOption = findVoiceOption(activeVoiceName);
      const voiceLabel = voiceOption
        ? `${voiceOption.label}・${getLocalizedVoiceStyle(voiceOption.style, activeLang)}`
        : activeVoiceName;

      const itemTextByKey = new Map<VoiceScriptKey, string>();
      items.forEach((item) => itemTextByKey.set(item.key, item.text));

      const pcmByKey = new Map<VoiceScriptKey, Uint8Array>();
      const missingItems: Array<{ key: VoiceScriptKey; text: string }> = [];

      const cachedEntries = await Promise.all(
        items.map(async (item) => ({
          item,
          cached: await getCachedVoicePcm(`${activeVoiceName}::${item.text}`),
        }))
      );
      if (isCancelled()) {
        return { pcmByKey, voiceLabel, hasApiKey: true, fromCacheOnly: false };
      }

      for (const { item, cached } of cachedEntries) {
        if (cached) {
          pcmByKey.set(item.key, cached);
          onClipReady?.(item.key, cached);
        } else {
          missingItems.push(item);
        }
      }

      const persistAndEmit = (key: VoiceScriptKey, pcm: Uint8Array) => {
        pcmByKey.set(key, pcm);
        const text = itemTextByKey.get(key);
        if (text) {
          void setCachedVoicePcm(`${activeVoiceName}::${text}`, pcm);
        }
        onClipReady?.(key, pcm);
      };

      const apiKeys = parseApiKeys(effectiveApiKey);
      if (missingItems.length === 0) {
        return { pcmByKey, voiceLabel, hasApiKey: true, fromCacheOnly: true };
      }
      if (apiKeys.length === 0) {
        return { pcmByKey, voiceLabel, hasApiKey: false, fromCacheOnly: false };
      }

      const liveCandidates = getLiveModelCandidates(settings.geminiLiveModel);
      let lastError = '';

      for (const key of apiKeys) {
        for (const modelName of liveCandidates) {
          if (isCancelled() || missingItems.length === 0) break;
          const batchRes = await synthesizeBatchWithGeminiLive({
            apiKey: key,
            modelName,
            voiceName: activeVoiceName,
            systemInstruction: bundle.voicePrompts.systemInstruction,
            readPrompt: bundle.voicePrompts.readPrompt,
            items: [...missingItems],
            isCancelled,
            onClipReady: persistAndEmit,
          });
          batchRes.pcmByKey.forEach((pcm, k) => {
            if (!pcmByKey.has(k)) {
              persistAndEmit(k, pcm);
            }
          });
          for (let idx = missingItems.length - 1; idx >= 0; idx -= 1) {
            if (pcmByKey.has(missingItems[idx].key)) {
              missingItems.splice(idx, 1);
            }
          }
          if (missingItems.length === 0) {
            return { pcmByKey, voiceLabel, hasApiKey: true, fromCacheOnly: false };
          }
          if (batchRes.errorReason) {
            lastError = `${modelName}: ${batchRes.errorReason}`;
          }
        }
        if (isCancelled() || missingItems.length === 0) break;
      }

      const ttsBackupModels = ['gemini-2.5-flash-preview-tts', 'gemini-3.1-flash-tts-preview'];
      if (!isCancelled() && missingItems.length > 0) {
        for (const item of [...missingItems]) {
          let done = false;
          for (const key of apiKeys) {
            for (const ttsModel of ttsBackupModels) {
              if (isCancelled()) break;
              try {
                const ai = new GoogleGenAI({ apiKey: key });
                const response = await ai.models.generateContent({
                  model: ttsModel,
                  contents: [
                    {
                      role: 'user',
                      parts: [{ text: bundle.voicePrompts.ttsPrompt(item.text) }],
                    },
                  ],
                  config: {
                    responseModalities: ['AUDIO'],
                    speechConfig: {
                      voiceConfig: { prebuiltVoiceConfig: { voiceName: activeVoiceName } },
                    },
                  },
                });
                const parts = response.candidates?.[0]?.content?.parts;
                const b64 = parts?.find((p: any) => p?.inlineData?.data)?.inlineData?.data;
                if (b64) {
                  persistAndEmit(item.key, base64ToBytes(b64));
                  done = true;
                  break;
                }
              } catch (err: any) {
                lastError = `${ttsModel}: ${err?.message || '合成失敗'}`;
              }
            }
            if (done || isCancelled()) break;
          }
        }
      }

      return { pcmByKey, voiceLabel, lastError, hasApiKey: true, fromCacheOnly: false };
    },
    [effectiveApiKey, settings.geminiLiveModel]
  );

  const preloadVoices = useCallback(
    async (
      ctx: AudioContext,
      taskLabel: string,
      withMovementGuard: boolean,
      withMidway: boolean,
      withVoiceDismiss: boolean
    ) => {
      const epoch = ++preloadEpochRef.current;
      const activeLang = languageRef.current;
      const bundle = tRef.current;
      const activeVoiceName = selectedVoiceNameRef.current || DEFAULT_COOKING_GUARD_VOICE;
      const voiceOption = findVoiceOption(activeVoiceName);
      const voiceLabel = voiceOption
        ? `${voiceOption.label}・${getLocalizedVoiceStyle(voiceOption.style, activeLang)}`
        : activeVoiceName;
      const greeting = resolveGreetingPrefix();

      const scriptMap: Array<{ key: VoiceScriptKey; text: string }> = [
        {
          key: 'timeout',
          text: bundle.voicePrompts.timeoutScript(greeting, taskLabel),
        },
      ];

      if (withMovementGuard) {
        scriptMap.push({
          key: 'moved',
          text: bundle.voicePrompts.movedScript(greeting),
        });
      }

      if (withMidway) {
        scriptMap.push({
          key: 'midway',
          text: bundle.voicePrompts.midwayScript(greeting, taskLabel),
        });
      }

      if (withVoiceDismiss) {
        scriptMap.push({
          key: 'dismiss',
          text: bundle.voicePrompts.dismissScript(greeting),
        });
      }

      const isCancelled = () => preloadEpochRef.current !== epoch || (ctx.state as AudioContextState) === 'closed';

      // Prioritize family-recorded / uploaded custom clips stored locally in IndexedDB
      const customRecords = await getAllCustomVoices();
      if (isCancelled()) return;
      const customSlotSet = new Set<CustomVoiceSlot>();
      for (const rec of customRecords) {
        if (!scriptMap.some((item) => item.key === rec.slot)) continue;
        try {
          const decoded = await decodeCustomAudioBuffer(ctx, rec.audioBufferData);
          if (isCancelled()) return;
          voiceBuffersRef.current[rec.slot] = decoded;
          customSlotSet.add(rec.slot);
        } catch {
          // Ignore corrupted custom clip and allow fallback
        }
      }

      const remainingScriptMap = scriptMap.filter(
        (item) => !customSlotSet.has(item.key as CustomVoiceSlot)
      );

      if (remainingScriptMap.length === 0) {
        setVoiceStatusText(bundle.runtime.voiceCustomLoaded);
        return;
      }

      if (parseApiKeys(effectiveApiKey).length === 0) {
        setVoiceStatusText(
          customSlotSet.size > 0
            ? bundle.runtime.voiceCustomLoaded
            : hasSystemVoiceForLang(activeLang)
              ? bundle.runtime.voiceNoKeyMode
              : bundle.runtime.voiceNoSystemVoice
        );
        return;
      }

      setVoiceStatusText(bundle.runtime.voiceLoading(voiceLabel));
      let loadedCount = customSlotSet.size;

      const handleClipReady = (key: VoiceScriptKey, pcm: Uint8Array) => {
        if (key !== 'timeout' && key !== 'moved' && key !== 'midway' && key !== 'dismiss') return;
        void decodeAudioData(pcm, ctx, 24000, 1)
          .then((buffer) => {
            if (isCancelled()) return;
            if (!voiceBuffersRef.current[key]) {
              loadedCount += 1;
            }
            voiceBuffersRef.current[key] = buffer;
            if (loadedCount === scriptMap.length) {
              setVoiceStatusText(bundle.runtime.voiceLoaded(voiceLabel));
            } else {
              setVoiceStatusText(bundle.runtime.voiceLoadingProgress(voiceLabel, loadedCount, scriptMap.length));
            }
          })
          .catch(() => {});
      };

      try {
        const res = await fetchGeminiVoicePcm(remainingScriptMap, isCancelled, handleClipReady);
        if (isCancelled()) return;
        if (!res.hasApiKey) {
          setVoiceStatusText(
            customSlotSet.size > 0
              ? bundle.runtime.voiceCustomLoaded
              : hasSystemVoiceForLang(activeLang)
                ? bundle.runtime.voiceNoKeyDouble
                : bundle.runtime.voiceNoSystemVoice
          );
          return;
        }
        if (res.pcmByKey.size === 0) {
          const hint = res.lastError ? ` (${res.lastError.slice(0, 42)})` : '';
          setVoiceStatusText(
            customSlotSet.size > 0
              ? bundle.runtime.voiceCustomLoaded
              : hasSystemVoiceForLang(activeLang)
                ? bundle.runtime.voiceErrorFallback(hint)
                : bundle.runtime.voiceNoSystemVoice
          );
        }
      } catch {
        if (!isCancelled()) {
          setVoiceStatusText(
            customSlotSet.size > 0
              ? bundle.runtime.voiceCustomLoaded
              : hasSystemVoiceForLang(activeLang)
                ? bundle.runtime.voiceNoKeyDouble
                : bundle.runtime.voiceNoSystemVoice
          );
        }
      }
    },
    [fetchGeminiVoicePcm, effectiveApiKey]
  );

  const handlePreviewVoice = async () => {
    if (isTestingVoice) return;
    const bundle = tRef.current;
    setIsTestingVoice(true);
    setPreviewVoiceNotice(bundle.runtime.previewPreparing);

    let previewCtx: AudioContext | null = null;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      previewCtx = new AudioCtx();
      if (previewCtx.state === 'suspended') {
        await previewCtx.resume();
      }
    } catch {
      setPreviewVoiceNotice(bundle.runtime.previewAudioBlocked);
      setIsTestingVoice(false);
      return;
    }

    const greeting = resolveGreetingPrefix();
    const previewText = bundle.voicePrompts.previewScript(greeting);

    try {
      const preferredCustomSlot = (['timeout', 'moved', 'midway', 'dismiss'] as const).find((s) =>
        Boolean(customVoices[s])
      );
      if (preferredCustomSlot) {
        const customRec = await getCustomVoice(preferredCustomSlot);
        if (customRec) {
          const buf = await decodeCustomAudioBuffer(previewCtx, customRec.audioBufferData);
          const chimeDelayMs = playThsrDepartureChime(previewCtx, {
            gentle: true,
            repeats: 3,
            volume: volumeRatioRef.current,
          });
          const source = previewCtx.createBufferSource();
          const gain = previewCtx.createGain();
          source.buffer = buf;
          gain.gain.value = 1.25 * volumeRatioRef.current;
          source.connect(gain);
          gain.connect(previewCtx.destination);
          source.onended = () => {
            if (previewCtx && (previewCtx.state as AudioContextState) !== 'closed') {
              void previewCtx.close().catch(() => {});
            }
          };
          source.start(previewCtx.currentTime + chimeDelayMs / 1000);
          setPreviewVoiceNotice(bundle.runtime.previewCustomDone);
          setIsTestingVoice(false);
          return;
        }
      }

      const res = await fetchGeminiVoicePcm(
        [{ key: 'preview', text: previewText }],
        () => !previewCtx || (previewCtx.state as AudioContextState) === 'closed'
      );

      if (!res.hasApiKey) {
        const hasVoice = hasSystemVoiceForLang(languageRef.current);
        const chimeDelayMs = playThsrDepartureChime(previewCtx, {
          gentle: true,
          repeats: 3,
          volume: volumeRatioRef.current,
        });
        if (hasVoice) {
          window.setTimeout(() => {
            speakSystemFallback(previewText, true);
          }, chimeDelayMs);
        }
        window.setTimeout(() => {
          if (previewCtx && (previewCtx.state as AudioContextState) !== 'closed') {
            void previewCtx.close().catch(() => {});
          }
        }, chimeDelayMs + 950);
        setPreviewVoiceNotice(
          hasVoice ? bundle.runtime.previewNoKeyDone : bundle.runtime.previewNoSystemVoice
        );
        setIsTestingVoice(false);
        return;
      }

      const pcm = res.pcmByKey.get('preview');
      if (!pcm) {
        const hasVoice = hasSystemVoiceForLang(languageRef.current);
        const errHint = res.lastError ? ` (${res.lastError.slice(0, 48)})` : '';
        const chimeDelayMs = playThsrDepartureChime(previewCtx, {
          gentle: true,
          repeats: 3,
          volume: volumeRatioRef.current,
        });
        if (hasVoice) {
          window.setTimeout(() => {
            speakSystemFallback(previewText, true);
          }, chimeDelayMs);
        }
        window.setTimeout(() => {
          if (previewCtx && (previewCtx.state as AudioContextState) !== 'closed') {
            void previewCtx.close().catch(() => {});
          }
        }, chimeDelayMs + 950);
        setPreviewVoiceNotice(
          hasVoice ? bundle.runtime.previewAiFailed(errHint) : bundle.runtime.previewNoSystemVoice
        );
        setIsTestingVoice(false);
        return;
      }

      const buf = await decodeAudioData(pcm, previewCtx, 24000, 1);
      const chimeDelayMs = playThsrDepartureChime(previewCtx, {
        gentle: true,
        repeats: 3,
        volume: volumeRatioRef.current,
      });
      const source = previewCtx.createBufferSource();
      const gain = previewCtx.createGain();
      source.buffer = buf;
      gain.gain.value = 1.25 * volumeRatioRef.current;
      source.connect(gain);
      gain.connect(previewCtx.destination);
      source.onended = () => {
        if (previewCtx && (previewCtx.state as AudioContextState) !== 'closed') {
          void previewCtx.close().catch(() => {});
        }
      };
      source.start(previewCtx.currentTime + chimeDelayMs / 1000);
      setPreviewVoiceNotice(
        res.fromCacheOnly
          ? bundle.runtime.previewCachedDone(res.voiceLabel)
          : bundle.runtime.previewPlayingDone(res.voiceLabel)
      );
    } catch {
      if (previewCtx && (previewCtx.state as AudioContextState) !== 'closed') {
        void previewCtx.close().catch(() => {});
      }
      setPreviewVoiceNotice(bundle.runtime.previewError);
    } finally {
      setIsTestingVoice(false);
    }
  };

  const saveCustomVoiceClip = useCallback(
    async (
      slot: CustomVoiceSlot,
      source: Blob | ArrayBuffer,
      meta: { mimeType: string; fileName: string; sourceType: 'record' | 'upload' }
    ): Promise<{
      ok: boolean;
      errorCode?: 'FILE_TOO_LARGE' | 'INVALID_AUDIO' | 'SAVE_FAILED';
      durationSec?: number;
    }> => {
      let rawBuffer: ArrayBuffer;
      try {
        rawBuffer = source instanceof ArrayBuffer ? source : await source.arrayBuffer();
      } catch {
        return { ok: false, errorCode: 'INVALID_AUDIO' };
      }

      let durationSec: number;
      try {
        durationSec = await validateAndDecodeAudioBytes(rawBuffer);
      } catch (err: any) {
        if (err?.message === 'FILE_TOO_LARGE') {
          return { ok: false, errorCode: 'FILE_TOO_LARGE' };
        }
        return { ok: false, errorCode: 'INVALID_AUDIO' };
      }

      const record = {
        slot,
        audioBufferData: rawBuffer,
        mimeType: meta.mimeType || 'audio/webm',
        fileName: meta.fileName || `${slot}.audio`,
        durationSec,
        sourceType: meta.sourceType,
        updatedAt: Date.now(),
      };
      const saved = await saveCustomVoice(record);
      if (!saved) {
        return { ok: false, errorCode: 'SAVE_FAILED' };
      }

      setCustomVoices((prev) => ({
        ...prev,
        [slot]: {
          slot,
          fileName: record.fileName,
          durationSec: record.durationSec,
          sourceType: record.sourceType,
          mimeType: record.mimeType,
          updatedAt: record.updatedAt,
        },
      }));
      return { ok: true, durationSec };
    },
    []
  );

  const deleteCustomVoiceClip = useCallback(async (slot: CustomVoiceSlot) => {
    await deleteCustomVoice(slot);
    setCustomVoices((prev) => {
      const next = { ...prev };
      delete next[slot];
      return next;
    });
  }, []);

  const previewCustomVoiceSlot = useCallback(async (slot: CustomVoiceSlot) => {
    const rec = await getCustomVoice(slot);
    if (!rec) return;

    let ctx: AudioContext | null = null;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      const buf = await decodeCustomAudioBuffer(ctx, rec.audioBufferData);
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      source.buffer = buf;
      gain.gain.value = 1.25 * volumeRatioRef.current;
      source.connect(gain);
      gain.connect(ctx.destination);
      source.onended = () => {
        if (ctx && (ctx.state as AudioContextState) !== 'closed') {
          void ctx.close().catch(() => {});
        }
      };
      source.start();
    } catch {
      if (ctx && (ctx.state as AudioContextState) !== 'closed') {
        void ctx.close().catch(() => {});
      }
    }
  }, []);

  const playSirenBurst = useCallback((gentle = false): number => {
    try {
      const ctx = audioCtxRef.current || new (window.AudioContext || (window as any).webkitAudioContext)();
      audioCtxRef.current = ctx;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const chimeMs = playThsrDepartureChime(ctx, {
        gentle,
        repeats: 3,
        volume: volumeRatioRef.current,
      });
      suppressVoiceUntilRef.current = Math.max(suppressVoiceUntilRef.current, Date.now() + 300);

      if (!gentle && typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate([350, 120, 350, 120, 500]);
      }
      return chimeMs;
    } catch {
      return 2650;
    }
  }, []);

  const stopAlarmLoop = useCallback(() => {
    alarmEpochRef.current += 1;
    if (alarmLoopRef.current !== null) {
      window.clearTimeout(alarmLoopRef.current);
      alarmLoopRef.current = null;
    }
    stopVoicePlayback();
  }, [stopVoicePlayback]);

  const triggerEmergencyAlarm = useCallback(
    (reason: 'timeout' | 'moved', distanceM?: number) => {
      setAlarmReason((prev) => (prev === 'moved' ? prev : reason));
      if (typeof distanceM === 'number') {
        setMovedDistanceMeters(Math.round(distanceM));
      }

      stopAlarmLoop();
      const epoch = ++alarmEpochRef.current;

      const bundle = tRef.current;
      const greeting = resolveGreetingPrefix();
      const voiceText =
        reason === 'moved'
          ? bundle.voicePrompts.movedAlarmText(greeting, Math.round(distanceM || movementDistanceMeters))
          : bundle.voicePrompts.timeoutAlarmText(greeting, activeTask.label);

      const runCycle = () => {
        if (alarmEpochRef.current !== epoch || !isRunningRef.current) return;
        const chimeDelayMs = playSirenBurst(false);
        playVoiceAlert(reason, voiceText, chimeDelayMs, () => {
          if (alarmEpochRef.current !== epoch || !isRunningRef.current) return;
          alarmLoopRef.current = window.setTimeout(runCycle, 2200);
        });
      };

      runCycle();
    },
    [activeTask.label, movementDistanceMeters, playSirenBurst, playVoiceAlert, stopAlarmLoop]
  );

  const teardownHardware = useCallback(
    (preserveAudioCtxForGoodbye = false) => {
      preloadEpochRef.current += 1;
      voiceBuffersRef.current = { timeout: null, moved: null, midway: null, dismiss: null };
      stopVoiceDismissListener();

      if (timerIntervalRef.current !== null) {
        window.clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
      if (driftVerifyTimeoutRef.current !== null) {
        window.clearTimeout(driftVerifyTimeoutRef.current);
        driftVerifyTimeoutRef.current = null;
      }
      if (geoWatchIdRef.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(geoWatchIdRef.current);
        geoWatchIdRef.current = null;
      }
      homeCoordsRef.current = null;
      stopAlarmLoop();

      if (silentOscRef.current) {
        try {
          silentOscRef.current.stop();
          silentOscRef.current.disconnect();
        } catch {
          // Ignore
        }
        silentOscRef.current = null;
      }
      if (silentGainRef.current) {
        try {
          silentGainRef.current.disconnect();
        } catch {
          // Ignore
        }
        silentGainRef.current = null;
      }
      if (!preserveAudioCtxForGoodbye && audioCtxRef.current && (audioCtxRef.current.state as AudioContextState) !== 'closed') {
        void audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      releaseWakeLock();
    },
    [releaseWakeLock, stopAlarmLoop, stopVoiceDismissListener]
  );

  useEffect(() => {
    return () => {
      teardownHardware();
    };
  }, [teardownHardware]);

  const evaluateGpsReading = useCallback(
    (pos: GeolocationPosition) => {
      const { latitude, longitude, accuracy } = pos.coords;
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return;

      const maxAcceptAcc = movementDistanceMeters <= 80 ? 70 : 120;

      const rt = tRef.current.runtime;

      if (!homeCoordsRef.current) {
        if (accuracy <= MAX_INITIAL_ACCURACY_METERS) {
          homeCoordsRef.current = { lat: latitude, lon: longitude, accuracy };
          setGpsStatusText(rt.gpsLocked(Math.round(accuracy), movementDistanceMeters));
        } else {
          setGpsStatusText(rt.gpsCoarse(Math.round(accuracy)));
        }
        return;
      }

      if (accuracy > maxAcceptAcc) return;

      const dist = getDistanceMeters(homeCoordsRef.current.lat, homeCoordsRef.current.lon, latitude, longitude);

      if (dist < Math.min(35, movementDistanceMeters * 0.5) && accuracy < homeCoordsRef.current.accuracy) {
        homeCoordsRef.current = { lat: latitude, lon: longitude, accuracy };
      }

      const safeThreshold = Math.max(
        movementDistanceMeters,
        (accuracy + homeCoordsRef.current.accuracy) * 0.75
      );

      if (dist >= safeThreshold && driftVerifyTimeoutRef.current === null && navigator.geolocation) {
        setGpsStatusText(rt.gpsSuspectMove(Math.round(dist)));
        driftVerifyTimeoutRef.current = window.setTimeout(() => {
          driftVerifyTimeoutRef.current = null;
          if (!homeCoordsRef.current || !navigator.geolocation) return;

          navigator.geolocation.getCurrentPosition(
            (verifyPos) => {
              if (!homeCoordsRef.current) return;
              const { latitude: lat2, longitude: lon2, accuracy: acc2 } = verifyPos.coords;
              if (acc2 > maxAcceptAcc) {
                setGpsStatusText(tRef.current.runtime.gpsVerifyWeak(movementDistanceMeters));
                return;
              }
              const dist2 = getDistanceMeters(
                homeCoordsRef.current.lat,
                homeCoordsRef.current.lon,
                lat2,
                lon2
              );
              const threshold2 = Math.max(
                movementDistanceMeters,
                (acc2 + homeCoordsRef.current.accuracy) * 0.75
              );
              if (dist2 >= threshold2) {
                setGpsStatusText(tRef.current.runtime.gpsConfirmedMoved(Math.round(dist2)));
                triggerEmergencyAlarm('moved', dist2);
              } else {
                setGpsStatusText(tRef.current.runtime.gpsDriftCleared(movementDistanceMeters));
              }
            },
            () => {
              setGpsStatusText(tRef.current.runtime.gpsLocked(Math.round(homeCoordsRef.current?.accuracy || 0), movementDistanceMeters));
            },
            { enableHighAccuracy: true, maximumAge: 0, timeout: 5000 }
          );
        }, 2500);
      } else if (dist < safeThreshold && driftVerifyTimeoutRef.current === null) {
        setGpsStatusText(rt.gpsGuardActive(Math.round(dist), movementDistanceMeters));
      }
    },
    [movementDistanceMeters, triggerEmergencyAlarm]
  );

  const startMovementWatch = useCallback(() => {
    const rt = tRef.current.runtime;
    if (!enableMovementGuard) {
      setGpsStatusText(rt.gpsOff);
      return;
    }
    if (!('geolocation' in navigator)) {
      setGpsStatusText(rt.gpsUnsupported);
      return;
    }

    setGpsStatusText(rt.gpsAcquiring);
    geoWatchIdRef.current = navigator.geolocation.watchPosition(
      evaluateGpsReading,
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setGpsStatusText(tRef.current.runtime.gpsPermissionDenied);
        } else {
          setGpsStatusText(tRef.current.runtime.gpsWeakSignal);
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 4000,
        timeout: 12000,
      }
    );
  }, [enableMovementGuard, evaluateGpsReading]);

  const startCountdownTick = useCallback(
    (taskLabel: string, intervalMins: number, withMidway: boolean) => {
      if (timerIntervalRef.current !== null) {
        window.clearInterval(timerIntervalRef.current);
      }
      timerIntervalRef.current = window.setInterval(() => {
        const cur = Date.now();
        const remSec = Math.ceil((endAtRef.current - cur) / 1000);
        const elSec = Math.floor((cur - startedAtRef.current) / 1000);
        setElapsedSeconds(elSec);

        if (remSec <= 0) {
          setRemainingSeconds(0);
          if (timerIntervalRef.current !== null) {
            window.clearInterval(timerIntervalRef.current);
            timerIntervalRef.current = null;
          }
          triggerEmergencyAlarm('timeout');
          return;
        }

        setRemainingSeconds(remSec);

        if (withMidway && cur - lastMidwayAtRef.current >= intervalMins * 60 * 1000) {
          lastMidwayAtRef.current = cur;
          const chimeDelayMs = playSirenBurst(true);
          const greeting = resolveGreetingPrefix();
          playVoiceAlert(
            'midway',
            tRef.current.voicePrompts.midwayFallbackText(greeting, taskLabel, Math.round(elSec / 60)),
            chimeDelayMs
          );
        }
      }, 1000);
    },
    [playSirenBurst, playVoiceAlert, triggerEmergencyAlarm]
  );

  const handleStartGuard = () => {
    teardownHardware();
    setCompletionMessage(null);
    setAlarmReason(null);
    setMovedDistanceMeters(null);
    setVoiceStatusText('');
    setPreviewVoiceNotice('');

    let createdCtx: AudioContext | null = null;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      createdCtx = ctx;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      gain.gain.value = 0.0001;
      osc.frequency.value = 440;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      silentOscRef.current = osc;
      silentGainRef.current = gain;
    } catch {
      // Fallback handled in playSirenBurst / speakSystemFallback
    }

    requestWakeLock();

    const now = Date.now();
    const totalMs = targetMinutes * 60 * 1000;
    startedAtRef.current = now;
    endAtRef.current = now + totalMs;
    lastMidwayAtRef.current = now;

    setIsRunning(true);
    setRemainingSeconds(targetMinutes * 60);
    setElapsedSeconds(0);
    setVoiceListenStatusText('');

    if (createdCtx) {
      void preloadVoices(
        createdCtx,
        activeTask.label,
        enableMovementGuard,
        enableMidwayCheckIn,
        enableVoiceDismiss
      );
    } else {
      setVoiceStatusText(tRef.current.runtime.voiceNoKeyDouble);
    }

    if (enableVoiceDismiss) {
      startVoiceDismissListener();
    }

    startMovementWatch();
    startCountdownTick(activeTask.label, midwayIntervalMinutes, enableMidwayCheckIn);
  };

  useEffect(() => {
    if (!isRunning) return;
    const onVisibility = () => {
      if (document.visibilityState !== 'visible') return;
      requestWakeLock();
      const cur = Date.now();
      const remSec = Math.ceil((endAtRef.current - cur) / 1000);
      setElapsedSeconds(Math.floor((cur - startedAtRef.current) / 1000));
      if (remSec <= 0) {
        setRemainingSeconds(0);
        triggerEmergencyAlarm('timeout');
      } else {
        setRemainingSeconds(remSec);
      }
      if (enableMovementGuard && homeCoordsRef.current && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          evaluateGpsReading,
          () => {},
          { enableHighAccuracy: true, maximumAge: 0, timeout: 6000 }
        );
      }
      if (enableVoiceDismiss && shouldKeepListeningRef.current && !recognitionRef.current) {
        startVoiceDismissListener();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [enableMovementGuard, enableVoiceDismiss, evaluateGpsReading, isRunning, requestWakeLock, startVoiceDismissListener, triggerEmergencyAlarm]);

  const handleConfirmStoveOff = useCallback(
    (source: 'button' | 'voice' = 'button', spokenText?: string) => {
      const dismissBuffer = source === 'voice' ? voiceBuffersRef.current.dismiss : null;
      const activeCtx = audioCtxRef.current;
      const canPlayAiGoodbye = Boolean(
        dismissBuffer && activeCtx && (activeCtx.state as AudioContextState) !== 'closed'
      );

      teardownHardware(canPlayAiGoodbye);
      setIsRunning(false);
      setAlarmReason(null);
      setMovedDistanceMeters(null);
      setRemainingSeconds(0);
      setGpsStatusText('');
      setVoiceStatusText('');
      setVoiceListenStatusText('');

      if (source === 'voice') {
        const bundle = tRef.current;
        setCompletionMessage(bundle.runtime.dismissedByVoice(spokenText || ''));
        if (canPlayAiGoodbye && dismissBuffer && activeCtx) {
          try {
            if (activeCtx.state === 'suspended') {
              void activeCtx.resume();
            }
            const src = activeCtx.createBufferSource();
            const gain = activeCtx.createGain();
            src.buffer = dismissBuffer;
            gain.gain.value = 1.25 * volumeRatioRef.current;
            src.connect(gain);
            gain.connect(activeCtx.destination);
            audioCtxRef.current = null;
            src.onended = () => {
              if ((activeCtx.state as AudioContextState) !== 'closed') {
                void activeCtx.close().catch(() => {});
              }
            };
            src.start();
            return;
          } catch {
            if ((activeCtx.state as AudioContextState) !== 'closed') {
              void activeCtx.close().catch(() => {});
            }
            audioCtxRef.current = null;
          }
        }
        const greeting = resolveGreetingPrefix();
        speakSystemFallback(bundle.voicePrompts.dismissScript(greeting), true);
      } else {
        setCompletionMessage(tRef.current.runtime.dismissedByButton);
      }
    },
    [speakSystemFallback, teardownHardware]
  );

  confirmDismissRef.current = handleConfirmStoveOff;

  const handleToggleVoiceWhileRunning = useCallback(() => {
    if (!voiceSupported) return;
    if (enableVoiceDismiss) {
      savePreferredVoiceDismiss(false);
      stopVoiceDismissListener();
      setVoiceListenStatusText(tRef.current.runtime.voicePaused);
    } else {
      savePreferredVoiceDismiss(true);
      startVoiceDismissListener();
    }
  }, [enableVoiceDismiss, startVoiceDismissListener, stopVoiceDismissListener, voiceSupported]);

  const handleExtendMinutes = (extraMinutes = 5) => {
    stopAlarmLoop();
    setAlarmReason(null);
    const now = Date.now();
    const base = Math.max(now, endAtRef.current);
    endAtRef.current = base + extraMinutes * 60 * 1000;
    const remSec = Math.ceil((endAtRef.current - now) / 1000);
    setRemainingSeconds(remSec);
    if (enableMovementGuard && homeCoordsRef.current) {
      homeCoordsRef.current = null;
    }

    if (timerIntervalRef.current === null) {
      startCountdownTick(activeTask.label, midwayIntervalMinutes, enableMidwayCheckIn);
    }
  };

  const dimDelay = settings.autoDimDelay ?? 10;

  return (
    <CookingGuardContext.Provider
      value={{
        taskPresets,
        updateTaskPreset,
        resetTaskPresets,
        selectedTaskId,
        setSelectedTaskId,
        activeTask,
        targetMinutes,
        savePreferredMinutes,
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
        customVoices,
        saveCustomVoiceClip,
        deleteCustomVoiceClip,
        previewCustomVoiceSlot,
        isRunning,
        remainingSeconds,
        elapsedSeconds,
        alarmReason,
        movedDistanceMeters,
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
      }}
    >
      {children}

      {/* Global Emergency Full-Screen Bright Alert Modal (Elder-friendly large text & buttons) */}
      {alarmReason && typeof document !== 'undefined' && createPortal(
        <div
          role="alertdialog"
          aria-modal="true"
          aria-label={t.alarm.dialogAria}
          className="fixed inset-0 z-[1000] bg-red-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in"
        >
          <div className="w-full max-w-lg bg-zinc-950 border-4 border-red-500 rounded-3xl p-6 sm:p-8 text-center space-y-6 shadow-[0_0_50px_rgba(239,68,68,0.6)]">
            <div className="w-24 h-24 mx-auto rounded-full bg-red-500/20 border-2 border-red-500 flex items-center justify-center text-5xl animate-bounce" aria-hidden="true">
              🚨
            </div>
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-red-400 leading-snug">
                {alarmReason === 'moved'
                  ? t.alarm.movedTitle(movedDistanceMeters ?? movementDistanceMeters)
                  : t.alarm.timeoutTitle}
              </h2>
              <p className="text-lg sm:text-xl text-zinc-100 leading-relaxed">
                {alarmReason === 'moved'
                  ? t.alarm.movedBody(activeTask.label)
                  : t.alarm.timeoutBody(activeTask.label, formatCountdown(elapsedSeconds))}
              </p>
            </div>
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => handleConfirmStoveOff('button')}
                className="w-full min-h-[68px] py-4 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xl sm:text-2xl shadow-lg transition-colors"
              >
                {t.alarm.stopBtn}
              </button>
              {enableVoiceDismiss && voiceSupported && (
                <p className="text-base sm:text-lg text-emerald-300 bg-emerald-500/15 border border-emerald-500/40 rounded-2xl py-2.5 px-4 font-medium">
                  {voiceListenStatusText || t.alarm.voiceReadyFallback}
                </p>
              )}
              <button
                type="button"
                onClick={() => handleExtendMinutes(5)}
                className="w-full min-h-[56px] py-3.5 px-4 rounded-2xl bg-zinc-800 hover:bg-zinc-700 border-2 border-zinc-600 text-zinc-100 text-lg font-bold transition-colors"
              >
                {t.alarm.extendBtn}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* OLED Auto-Dim Overlay */}
      <RecordingDimOverlay
        isActive={isRunning && !alarmReason}
        delaySeconds={dimDelay}
        durationText={formatCountdown(remainingSeconds)}
        statusLabel={t.dimOverlay.statusLabel(activeTask.label)}
        subtitle={t.dimOverlay.subtitle}
        autoDimOnDesktop={true}
        manualDimSignal={manualDimSignal}
        variant="cooking"
        onDimChange={setIsDimmed}
      />
    </CookingGuardContext.Provider>
  );
};
