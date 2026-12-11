import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import CookingFlameAnimation from './CookingFlameAnimation';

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
      <div className="max-w-md w-full space-y-5 pointer-events-none">
        {variant === 'cooking' ? (
          <div className="flex flex-col items-center gap-4">
            <CookingFlameAnimation size="xl" />
            <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-lg sm:text-xl font-bold text-amber-300/95 tracking-wide">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" aria-hidden="true" />
              <span>{statusLabel}</span>
            </span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2.5 text-zinc-400">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 animate-pulse" />
            <span className="text-lg font-medium tracking-wide">{statusLabel}</span>
          </div>
        )}

        <div className="text-6xl sm:text-7xl font-mono font-bold text-amber-200/95 tabular-nums tracking-wider">
          {durationText}
        </div>

        <p className="text-base text-zinc-400 leading-relaxed">{subtitle}</p>

        <div className="pt-4">
          <span className="inline-block px-5 py-2.5 rounded-full border border-zinc-700 bg-zinc-950/95 text-base font-medium text-zinc-300">
            輕觸螢幕任意處恢復正常亮度
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default RecordingDimOverlay;
