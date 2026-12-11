import React, { useEffect, useRef, useState } from 'react';
import { useCookingGuard } from '../contexts/CookingGuardContext';
import { useSettings } from '../contexts/SettingsContext';
import {
  CUSTOM_VOICE_SLOTS,
  CustomVoiceSlot,
  MAX_RECORD_SECONDS,
  pickSupportedRecorderMimeType,
} from '../utils/customVoiceStorage';

const CustomVoiceRecorderCard: React.FC = () => {
  const { t } = useSettings();
  const {
    customVoices,
    saveCustomVoiceClip,
    deleteCustomVoiceClip,
    previewCustomVoiceSlot,
  } = useCookingGuard();

  const [recordingSlot, setRecordingSlot] = useState<CustomVoiceSlot | null>(null);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [statusMessage, setStatusMessage] = useState<{ text: string; isError: boolean } | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recordTimerRef = useRef<number | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const fileInputRefs = useRef<Partial<Record<CustomVoiceSlot, HTMLInputElement | null>>>({});

  const canRecordInBrowser =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined';

  const stopRecordingHardware = () => {
    if (recordTimerRef.current !== null) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (recordTimerRef.current !== null) {
        window.clearInterval(recordTimerRef.current);
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.onstop = null;
          mediaRecorderRef.current.stop();
        } catch {
          // Ignore unmount stop
        }
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleToggleRecord = async (slot: CustomVoiceSlot) => {
    if (recordingSlot === slot) {
      stopRecordingHardware();
      return;
    }
    if (recordingSlot !== null || !canRecordInBrowser) return;

    setStatusMessage(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = pickSupportedRecorderMimeType();
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);

      mediaStreamRef.current = stream;
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (ev: BlobEvent) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        if (recordTimerRef.current !== null) {
          window.clearInterval(recordTimerRef.current);
          recordTimerRef.current = null;
        }
        stream.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
        mediaRecorderRef.current = null;
        setRecordingSlot(null);
        setRecordSeconds(0);

        const resolvedMime = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: resolvedMime });
        chunksRef.current = [];
        if (blob.size === 0) return;

        void saveCustomVoiceClip(slot, blob, {
          mimeType: resolvedMime,
          fileName: `record-${slot}`,
          sourceType: 'record',
        }).then((res) => {
          const slotTitle = t.settings.customVoice.slots[slot].title;
          if (res.ok) {
            setStatusMessage({ text: t.settings.customVoice.savedNotice(slotTitle), isError: false });
          } else if (res.errorCode === 'FILE_TOO_LARGE') {
            setStatusMessage({ text: t.settings.customVoice.fileTooLargeError, isError: true });
          } else if (res.errorCode === 'SAVE_FAILED') {
            setStatusMessage({ text: t.settings.customVoice.saveFailedError, isError: true });
          } else {
            setStatusMessage({ text: t.settings.customVoice.invalidAudioError, isError: true });
          }
        });
      };

      recorder.start();
      setRecordingSlot(slot);
      setRecordSeconds(0);
      const startedAt = Date.now();
      recordTimerRef.current = window.setInterval(() => {
        const elapsed = Math.floor((Date.now() - startedAt) / 1000);
        setRecordSeconds(elapsed);
        if (elapsed >= MAX_RECORD_SECONDS) {
          stopRecordingHardware();
        }
      }, 250);
    } catch {
      setRecordingSlot(null);
      setStatusMessage({ text: t.settings.customVoice.micDeniedError, isError: true });
    }
  };

  const handleFileChange = async (
    slot: CustomVoiceSlot,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setStatusMessage(null);
    const res = await saveCustomVoiceClip(slot, file, {
      mimeType: file.type || 'audio/mpeg',
      fileName: file.name,
      sourceType: 'upload',
    });

    const slotTitle = t.settings.customVoice.slots[slot].title;
    if (res.ok) {
      setStatusMessage({ text: t.settings.customVoice.savedNotice(slotTitle), isError: false });
    } else if (res.errorCode === 'FILE_TOO_LARGE') {
      setStatusMessage({ text: t.settings.customVoice.fileTooLargeError, isError: true });
    } else if (res.errorCode === 'SAVE_FAILED') {
      setStatusMessage({ text: t.settings.customVoice.saveFailedError, isError: true });
    } else {
      setStatusMessage({ text: t.settings.customVoice.invalidAudioError, isError: true });
    }
  };

  const configuredCount = CUSTOM_VOICE_SLOTS.filter((slot) => Boolean(customVoices[slot])).length;

  return (
    <div className="space-y-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm sm:text-base font-bold text-content">
          {t.settings.customVoice.title}
        </span>
        <span
          className={`text-xs px-2.5 py-0.5 rounded-full border font-semibold ${
            configuredCount > 0
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
              : 'bg-zinc-500/10 border-zinc-400/30 text-zinc-600 dark:text-zinc-400'
          }`}
        >
          {t.settings.customVoice.badgeCount(configuredCount)}
        </span>
      </div>

      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
        {t.settings.customVoice.desc}
      </p>

      {!canRecordInBrowser && (
        <p className="text-xs px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-200">
          {t.settings.customVoice.recordNotSupported}
        </p>
      )}

      {statusMessage && (
        <div
          role={statusMessage.isError ? 'alert' : 'status'}
          className={`text-xs sm:text-sm px-3.5 py-2 rounded-xl border ${
            statusMessage.isError
              ? 'bg-red-500/10 border-red-500/35 text-red-700 dark:text-red-300'
              : 'bg-emerald-500/10 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {CUSTOM_VOICE_SLOTS.map((slot) => {
          const slotCopy = t.settings.customVoice.slots[slot];
          const meta = customVoices[slot];
          const isThisRecording = recordingSlot === slot;
          const isOtherRecording = recordingSlot !== null && recordingSlot !== slot;

          return (
            <div
              key={slot}
              className={`p-3 rounded-2xl border space-y-2 transition-colors ${
                meta
                  ? 'bg-emerald-500/5 border-emerald-500/35'
                  : 'bg-background/70 border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-content">{slotCopy.title}</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-snug">
                  {slotCopy.hint}
                </p>
              </div>

              <p
                className={`text-xs font-semibold truncate ${
                  meta ? 'text-emerald-700 dark:text-emerald-300' : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                {meta
                  ? meta.sourceType === 'upload'
                    ? t.settings.customVoice.statusUploaded(meta.fileName, String(meta.durationSec))
                    : t.settings.customVoice.statusRecorded(String(meta.durationSec))
                  : t.settings.customVoice.statusEmpty}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {canRecordInBrowser && (
                  <button
                    type="button"
                    onClick={() => void handleToggleRecord(slot)}
                    disabled={isOtherRecording}
                    className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors flex items-center gap-1 disabled:opacity-45 ${
                      isThisRecording
                        ? 'bg-red-600 border-red-500 text-white animate-pulse'
                        : 'bg-surface hover:bg-amber-500/15 border-zinc-300 dark:border-zinc-700 text-content'
                    }`}
                  >
                    {isThisRecording
                      ? t.settings.customVoice.stopRecordBtn(recordSeconds)
                      : t.settings.customVoice.recordBtn}
                  </button>
                )}

                <input
                  ref={(el) => {
                    fileInputRefs.current[slot] = el;
                  }}
                  type="file"
                  accept="audio/*,.mp3,.m4a,.wav,.ogg,.aac,.webm"
                  onChange={(e) => void handleFileChange(slot, e)}
                  className="sr-only"
                  aria-label={`${slotCopy.title} ${t.settings.customVoice.uploadBtn}`}
                />
                <button
                  type="button"
                  onClick={() => fileInputRefs.current[slot]?.click()}
                  disabled={recordingSlot !== null}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl bg-surface hover:bg-amber-500/15 border border-zinc-300 dark:border-zinc-700 text-xs font-bold text-content transition-colors disabled:opacity-45"
                >
                  {t.settings.customVoice.uploadBtn}
                </button>

                {meta && (
                  <>
                    <button
                      type="button"
                      onClick={() => void previewCustomVoiceSlot(slot)}
                      disabled={recordingSlot !== null}
                      className="min-h-[40px] px-2.5 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-xs font-bold text-emerald-800 dark:text-emerald-200 transition-colors disabled:opacity-45"
                    >
                      {t.settings.customVoice.previewBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStatusMessage(null);
                        void deleteCustomVoiceClip(slot);
                      }}
                      disabled={recordingSlot !== null}
                      className="min-h-[40px] px-2.5 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/35 text-xs font-bold text-red-700 dark:text-red-300 transition-colors disabled:opacity-45"
                    >
                      {t.settings.customVoice.deleteBtn}
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CustomVoiceRecorderCard;
