import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import { AppLanguage, TRANSLATIONS } from '../i18n/translations';

export const LIVE_MODEL_FALLBACKS = [
  'gemini-3.8-live',
  'gemini-3.1-flash-live-preview',
  'gemini-2.5-flash-native-audio-preview-12-2025',
];

export function parseApiKeys(rawKeys?: string): string[] {
  if (!rawKeys) return [];
  const rawTokens = rawKeys
    .split(/[\s,;，、；|\n\r]+/)
    .map((k) => k.trim())
    .filter((k) => k.length > 0);

  const expanded: string[] = [];
  for (const token of rawTokens) {
    if (token.length >= 60 && (token.match(/AIza/g)?.length ?? 0) >= 2) {
      for (const piece of token.split(/(?=AIza)/)) {
        const cleaned = piece.trim();
        if (cleaned) expanded.push(cleaned);
      }
    } else {
      expanded.push(token);
    }
  }

  return Array.from(new Set(expanded));
}

export function getLiveModelCandidates(preferredModel?: string): string[] {
  const first = preferredModel || 'gemini-3.8-live';
  return [first, ...LIVE_MODEL_FALLBACKS.filter((m) => m !== first)];
}

const createSilentPcmProbeChunk = () => ({
  data: btoa('\0'.repeat(320)),
  mimeType: 'audio/pcm;rate=16000',
});

const probeSingleLiveConnection = (
  apiKey: string,
  model: string,
  lang: AppLanguage,
  timeoutMs = 8000
): Promise<{ ok: true } | { ok: false; reason: string; code?: number }> => {
  const rt = TRANSLATIONS[lang].runtime;
  return new Promise((resolve) => {
    let settled = false;
    let sessionRef: any = null;
    let postSetupTimer: ReturnType<typeof setTimeout> | null = null;

    const finish = (res: { ok: true } | { ok: false; reason: string; code?: number }) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (postSetupTimer) clearTimeout(postSetupTimer);
      try {
        sessionRef?.close?.();
      } catch {
        // ignore
      }
      resolve(res);
    };

    const timer = setTimeout(() => {
      finish({ ok: false, reason: rt.liveTimeout });
    }, timeoutMs);

    try {
      const ai = new GoogleGenAI({ apiKey, apiVersion: 'v1beta' });
      const sessionPromise = ai.live.connect({
        model,
        config: { responseModalities: [Modality.AUDIO] },
        callbacks: {
          onopen: () => {},
          onmessage: (msg: LiveServerMessage) => {
            if (msg.setupComplete && !settled && !postSetupTimer) {
              sessionPromise
                .then((session) => {
                  sessionRef = session;
                  if (settled) return;
                  try {
                    session.sendRealtimeInput({ audio: createSilentPcmProbeChunk() });
                  } catch {
                    // ignore
                  }
                })
                .catch(() => {});
              postSetupTimer = setTimeout(() => finish({ ok: true }), 600);
            }
          },
          onerror: (err: any) => {
            finish({ ok: false, reason: err?.message || err?.toString() || 'WebSocket error' });
          },
          onclose: (e: CloseEvent) => {
            if (!settled) {
              const detail = e.reason ? `${e.reason} (Code ${e.code})` : rt.liveWsClosed(e.code);
              finish({ ok: false, reason: detail, code: e.code });
            }
          },
        },
      });
      sessionPromise
        .then((session) => {
          sessionRef = session;
          if (settled) {
            try {
              session?.close?.();
            } catch {
              // ignore
            }
          }
        })
        .catch((err: any) => finish({ ok: false, reason: err?.message || rt.liveInitFailed }));
    } catch (err: any) {
      finish({ ok: false, reason: err?.message || rt.liveInitFailed });
    }
  });
};

export const testGeminiLiveConnection = async (
  rawApiKey: string,
  preferredModel: string,
  lang: AppLanguage = 'zh-TW'
): Promise<{ success: boolean; workingModel?: string; message: string }> => {
  const rt = TRANSLATIONS[lang].runtime;
  const keys = parseApiKeys(rawApiKey);
  if (keys.length === 0) {
    return { success: false, message: rt.liveNeedKey };
  }

  let lastFailureReason = rt.liveInitFailed;

  for (let kIdx = 0; kIdx < keys.length; kIdx++) {
    const key = keys[kIdx];
    const keyTag = keys.length > 1 ? `Key #${kIdx + 1} (...${key.slice(-4)}) ` : '';
    const primaryResult = await probeSingleLiveConnection(key, preferredModel, lang);
    if (primaryResult.ok) {
      return {
        success: true,
        workingModel: preferredModel,
        message: rt.liveSuccess(keyTag, preferredModel),
      };
    }
    lastFailureReason = 'reason' in primaryResult ? primaryResult.reason : rt.liveInitFailed;
  }

  for (let kIdx = 0; kIdx < keys.length; kIdx++) {
    const key = keys[kIdx];
    const keyTag = keys.length > 1 ? `Key #${kIdx + 1} (...${key.slice(-4)}) ` : '';
    for (const fallback of LIVE_MODEL_FALLBACKS) {
      if (fallback === preferredModel) continue;
      const res = await probeSingleLiveConnection(key, fallback, lang);
      if (res.ok) {
        return {
          success: false,
          workingModel: fallback,
          message: rt.liveFallbackFound(preferredModel, lastFailureReason, keyTag, fallback),
        };
      }
    }
  }

  return {
    success: false,
    message: rt.liveAllFailed(preferredModel, keys.length, lastFailureReason),
  };
};
