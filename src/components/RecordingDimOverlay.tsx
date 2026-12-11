import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSettings } from '../contexts/SettingsContext';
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
  onDimChange?: (dimmed: boolean) => void;
}

const RecordingDimOverlay: React.FC<RecordingDimOverlayProps> = ({
  isActive,
  delaySeconds,
  durationText,
  statusLabel,
  subtitle = '🌙 螢幕已調暗至約 30% 亮度',
  autoDimOnDesktop = false,
  manualDimSignal = 0,
  variant = 'cooking',
  onDimChange,
}) => {
  const { t } = useSettings();
  const [isDimmed, setIsDimmed] = useState(false);
  const isDimmedRef = useRef(false);
  isDimmedRef.current = isDimmed;

  useEffect(() => {
    onDimChange?.(Boolean(isActive && isDimmed));
  }, [isActive, isDimmed, onDimChange]);
  const timeoutRef = useRef<number | null>(null);
  const scheduleDimRef = useRef<() => void>(() => {});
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
      scheduleDimRef.current = () => {};
      setIsDimmed(false);
      return;
    }

    const isMobileOrTouch =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024;

    if (delaySeconds <= 0 || (!autoDimOnDesktop && !isMobileOrTouch)) {
      clearTimer();
      scheduleDimRef.current = () => {};
      return;
    }

    const scheduleDim = () => {
      clearTimer();
      timeoutRef.current = window.setTimeout(() => {
        setIsDimmed(true);
      }, delaySeconds * 1000);
    };
    scheduleDimRef.current = scheduleDim;

    const handleWakeActivity = () => {
      if (isDimmedRef.current) return;
      scheduleDim();
    };

    const handleKeyWake = () => {
      setIsDimmed(false);
      scheduleDim();
    };

    scheduleDim();

    window.addEventListener('pointerdown', handleWakeActivity, { passive: true });
    window.addEventListener('keydown', handleKeyWake);

    return () => {
      clearTimer();
      scheduleDimRef.current = () => {};
      window.removeEventListener('pointerdown', handleWakeActivity);
      window.removeEventListener('keydown', handleKeyWake);
    };
  }, [isActive, delaySeconds, autoDimOnDesktop]);

  const wakeFromDim = () => {
    setIsDimmed(false);
    scheduleDimRef.current();
  };

  if (!isActive || !isDimmed || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        wakeFromDim();
      }}
      role="button"
      tabIndex={0}
      aria-label={t.dimOverlay.ariaWake}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
          e.preventDefault();
          wakeFromDim();
        }
      }}
      style={{ backgroundColor: '#000000' }}
      className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center px-6 text-center select-none cursor-pointer"
    >
      <div className="max-w-md w-full space-y-5 pointer-events-none opacity-35 brightness-90 animate-fade-in">
        {variant === 'cooking' ? (
          <div className="flex flex-col items-center gap-4">
            <CookingFlameAnimation size="xl" />
            <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-lg sm:text-xl font-bold text-amber-300 tracking-wide">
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

        <div className="text-6xl sm:text-7xl font-mono font-bold text-amber-200 tabular-nums tracking-wider">
          {durationText}
        </div>

        <p className="text-base text-zinc-300 leading-relaxed">{subtitle}</p>

        <div className="pt-4">
          <span className="inline-block px-5 py-2.5 rounded-full border border-zinc-700 bg-zinc-950/95 text-base font-medium text-zinc-200">
            {t.dimOverlay.wakeHint}
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default RecordingDimOverlay;
