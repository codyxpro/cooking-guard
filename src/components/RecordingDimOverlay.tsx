import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface RecordingDimOverlayProps {
  isActive: boolean;
  delaySeconds: number;
  durationText: string;
  statusLabel: string;
  subtitle?: string;
  autoDimOnDesktop?: boolean;
  manualDimSignal?: number;
  variant?: 'recording' | 'cooking';
}

const RecordingDimOverlay: React.FC<RecordingDimOverlayProps> = ({
  isActive,
  delaySeconds,
  durationText,
  statusLabel,
  subtitle = '🌙 省電低亮度顯示中',
  autoDimOnDesktop = false,
  manualDimSignal = 0,
  variant = 'cooking',
}) => {
  const [isDimmed, setIsDimmed] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const prevManualSignalRef = useRef(manualDimSignal);

  const clearTimer = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  useEffect(() => {
    if (manualDimSignal !== prevManualSignalRef.current) {
      prevManualSignalRef.current = manualDimSignal;
      if (isActive && manualDimSignal > 0) {
        clearTimer();
        setIsDimmed(true);
      }
    }
  }, [manualDimSignal, isActive]);

  useEffect(() => {
    if (!isActive) {
      clearTimer();
      setIsDimmed(false);
      return;
    }

    const isMobileOrTouch =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024;

    if (delaySeconds <= 0 || (!autoDimOnDesktop && !isMobileOrTouch)) {
      clearTimer();
      return;
    }

    const scheduleDim = () => {
      clearTimer();
      timeoutRef.current = window.setTimeout(() => {
        setIsDimmed(true);
      }, delaySeconds * 1000);
    };

    const handleWakeActivity = () => {
      setIsDimmed(false);
      scheduleDim();
    };

    scheduleDim();

    window.addEventListener('pointerdown', handleWakeActivity, { passive: true });
    window.addEventListener('keydown', handleWakeActivity);

    return () => {
      clearTimer();
      window.removeEventListener('pointerdown', handleWakeActivity);
      window.removeEventListener('keydown', handleWakeActivity);
    };
  }, [isActive, delaySeconds, autoDimOnDesktop]);

  if (!isActive || !isDimmed || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      onClick={(e) => {
        e.stopPropagation();
        setIsDimmed(false);
      }}
      onTouchStart={(e) => {
        e.stopPropagation();
        setIsDimmed(false);
      }}
      role="button"
      tabIndex={0}
      aria-label="省電暗屏中，點擊螢幕即可喚醒"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
          setIsDimmed(false);
        }
      }}
      className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center px-6 text-center select-none cursor-pointer animate-fade-in"
    >
      <div className="max-w-xs space-y-5 pointer-events-none">
        {variant === 'cooking' ? (
          <div className="flex flex-col items-center gap-3">
            <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-amber-500/10 border border-amber-500/30 shadow-[0_0_28px_rgba(245,158,11,0.22)]">
              <svg
                viewBox="0 0 64 64"
                className="w-11 h-11 animate-pulse drop-shadow-[0_0_12px_rgba(251,146,60,0.65)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="cookFlameOuter" x1="0.5" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="55%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#dc2626" />
                  </linearGradient>
                </defs>
                <path
                  d="M34 6c2 10-5 17-9 22-4 5-6 9-4 15 1-4 4-7 7-8-1 6 2 11 7 14-2-5 1-9 5-12 4 5 6 11 4 17-2 6-8 10-14 10-10 0-18-8-18-19 0-10 6-18 13-25 5-5 8-9 9-14z"
                  fill="url(#cookFlameOuter)"
                />
                <path
                  d="M32 32c3 4 4 8 2 12-1 3-4 5-7 5-4 0-7-3-7-8 0-4 3-8 6-11 2 2 4 3 6 2z"
                  fill="#fde68a"
                  opacity="0.9"
                />
              </svg>
            </div>
            <span className="text-base font-semibold text-amber-300/90 tracking-wide">
              {statusLabel}
            </span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2.5 text-zinc-400">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 animate-pulse" />
            <span className="text-sm font-medium tracking-wide">{statusLabel}</span>
          </div>
        )}

        <div className="text-5xl font-mono font-bold text-amber-200/90 tabular-nums tracking-wider">
          {durationText}
        </div>

        <p className="text-xs text-zinc-500 leading-relaxed">{subtitle}</p>

        <div className="pt-4">
          <span className="inline-block px-4 py-1.5 rounded-full border border-zinc-800 bg-zinc-950/90 text-xs text-zinc-400">
            輕觸螢幕任意處恢復正常亮度
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default RecordingDimOverlay;
