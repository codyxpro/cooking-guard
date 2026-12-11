import { useRef, useCallback, useEffect } from 'react';

export function useWakeLock(appLabel = '煮食提醒小幫手') {
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);
  const silentAudioRef = useRef<HTMLAudioElement | null>(null);
  const isActiveRef = useRef(false);

  const acquireScreenWakeLock = useCallback(async () => {
    if (!isActiveRef.current || document.visibilityState !== 'visible') return;
    if (!('wakeLock' in navigator) || wakeLockRef.current) return;

    try {
      const lock = await (navigator as any).wakeLock.request('screen');
      if (!isActiveRef.current) {
        lock.release().catch(() => {});
        return;
      }
      wakeLockRef.current = lock;
      lock.addEventListener('release', () => {
        if (wakeLockRef.current === lock) {
          wakeLockRef.current = null;
        }
        if (isActiveRef.current && document.visibilityState === 'visible') {
          acquireScreenWakeLock();
        }
      });
    } catch {
      // Screen Wake Lock unavailable; silent audio fallback remains active
    }
  }, []);

  const handleVisibilityChange = useCallback(() => {
    if (document.visibilityState === 'visible' && isActiveRef.current) {
      acquireScreenWakeLock();
      silentAudioRef.current?.play().catch(() => {});
    }
  }, [acquireScreenWakeLock]);

  const requestWakeLock = useCallback(async () => {
    if (isActiveRef.current) return;
    isActiveRef.current = true;

    try {
      if (!silentAudioRef.current) {
        const audio = new Audio();
        const silentWav = createSilentWav();
        audio.src = URL.createObjectURL(new Blob([silentWav], { type: 'audio/wav' }));
        audio.loop = true;
        audio.setAttribute('playsinline', '');
        audio.volume = 0.001;
        silentAudioRef.current = audio;
      }
      const playPromise = silentAudioRef.current.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.catch(() => {});
      }
    } catch {
      // Ignore silent audio fallback failure
    }

    try {
      if ('mediaSession' in navigator) {
        if (typeof MediaMetadata !== 'undefined') {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: `${appLabel} 倒數計時進行中`,
            artist: appLabel,
          });
        }
        navigator.mediaSession.playbackState = 'playing';
      }
    } catch {
      // Ignore unsupported MediaSession metadata errors
    }

    await acquireScreenWakeLock();

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleVisibilityChange);
    window.addEventListener('pageshow', handleVisibilityChange);
  }, [acquireScreenWakeLock, appLabel, handleVisibilityChange]);

  const releaseWakeLock = useCallback(() => {
    isActiveRef.current = false;

    if (wakeLockRef.current) {
      const lock = wakeLockRef.current;
      wakeLockRef.current = null;
      lock.release().catch(() => {});
    }

    if (silentAudioRef.current) {
      silentAudioRef.current.pause();
      silentAudioRef.current.currentTime = 0;
    }

    try {
      if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'none';
      }
    } catch {
      // Ignore
    }

    document.removeEventListener('visibilitychange', handleVisibilityChange);
    window.removeEventListener('focus', handleVisibilityChange);
    window.removeEventListener('pageshow', handleVisibilityChange);
  }, [handleVisibilityChange]);

  useEffect(() => {
    return () => {
      releaseWakeLock();
      if (silentAudioRef.current) {
        const src = silentAudioRef.current.src;
        silentAudioRef.current = null;
        if (src.startsWith('blob:')) URL.revokeObjectURL(src);
      }
    };
  }, [releaseWakeLock]);

  return { requestWakeLock, releaseWakeLock };
}

function createSilentWav(): ArrayBuffer {
  const sampleRate = 8000;
  const numChannels = 1;
  const bitsPerSample = 16;
  const duration = 2;
  const numSamples = sampleRate * duration;
  const dataSize = numSamples * numChannels * (bitsPerSample / 8);
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * (bitsPerSample / 8), true);
  view.setUint16(32, numChannels * (bitsPerSample / 8), true);
  view.setUint16(34, bitsPerSample, true);
  writeString(view, 36, 'data');
  view.setUint32(40, dataSize, true);

  return buffer;
}

function writeString(view: DataView, offset: number, str: string) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}
