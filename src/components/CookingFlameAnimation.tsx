import React, { useId } from 'react';
import { useSettings } from '../contexts/SettingsContext';

interface CookingFlameAnimationProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showStatusText?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<CookingFlameAnimationProps['size']>, { box: string; svg: string }> = {
  sm: { box: 'w-24 h-20', svg: 'w-24 h-20' },
  md: { box: 'w-36 h-32', svg: 'w-36 h-32' },
  lg: { box: 'w-48 h-40', svg: 'w-48 h-40' },
  xl: { box: 'w-56 h-48', svg: 'w-56 h-48' },
};

const GAS_JETS: Array<{
  cx: number;
  cy: number;
  scaleX: number;
  scaleY: number;
  rotate: number;
  delay: string;
}> = [
  { cx: 44, cy: 84, scaleX: 0.72, scaleY: 0.76, rotate: -28, delay: '0s' },
  { cx: 56, cy: 78, scaleX: 0.86, scaleY: 0.94, rotate: -14, delay: '0.22s' },
  { cx: 70, cy: 75, scaleX: 1.0, scaleY: 1.08, rotate: -4, delay: '0.45s' },
  { cx: 90, cy: 74, scaleX: 1.12, scaleY: 1.18, rotate: 0, delay: '0.12s' },
  { cx: 110, cy: 75, scaleX: 1.0, scaleY: 1.08, rotate: 4, delay: '0.35s' },
  { cx: 124, cy: 78, scaleX: 0.86, scaleY: 0.94, rotate: 14, delay: '0.58s' },
  { cx: 136, cy: 84, scaleX: 0.72, scaleY: 0.76, rotate: 28, delay: '0.18s' },
];

const CookingFlameAnimation: React.FC<CookingFlameAnimationProps> = ({
  size = 'lg',
  showStatusText = true,
}) => {
  const { t } = useSettings();
  const uid = useId().replace(/:/g, '');
  const blueFlameGradId = `gasBlue-${uid}`;
  const coreFlameGradId = `gasCore-${uid}`;
  const tipFlameGradId = `gasTip-${uid}`;
  const stoveBodyGradId = `stoveBody-${uid}`;
  const burnerGradId = `burnerCap-${uid}`;

  const { box: containerClass, svg: svgClass } = SIZE_CLASSES[size];

  return (
    <div
      className={`relative mx-auto flex items-center justify-center ${containerClass} select-none`}
      aria-hidden="true"
    >
      {/* Ambient Blue + Warm Orange Stove Glow */}
      <div className="absolute inset-x-4 bottom-4 top-2 rounded-full bg-gradient-to-t from-sky-500/25 via-amber-500/20 to-transparent blur-2xl animate-flame-glow" />

      <svg
        viewBox="0 0 180 144"
        className={`relative ${svgClass} drop-shadow-[0_6px_18px_rgba(14,165,233,0.28)] overflow-visible`}
      >
        <defs>
          <linearGradient id={blueFlameGradId} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="35%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
          <linearGradient id={coreFlameGradId} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#bae6fd" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
          <linearGradient id={tipFlameGradId} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
          <linearGradient id={stoveBodyGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id={burnerGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        {/* Rising Heat Sparks / Shimmer */}
        <circle cx="76" cy="24" r="2.2" fill="#fde047" className="animate-flame-spark-1" />
        <circle cx="104" cy="20" r="1.8" fill="#fb923c" className="animate-flame-spark-2" />
        <circle cx="90" cy="14" r="2" fill="#7dd3fc" className="animate-flame-spark-1" style={{ animationDelay: '0.45s' }} />

        {/* Stove Top Deck */}
        <path
          d="M16 114 L32 96 L148 96 L164 114 Z"
          fill={`url(#${stoveBodyGradId})`}
          stroke="#475569"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <rect
          x="16"
          y="114"
          width="148"
          height="18"
          rx="5"
          fill="#1e293b"
          stroke="#475569"
          strokeWidth="1.5"
        />

        {/* Stove Front Knob & Glowing Fire Indicator */}
        <circle cx="140" cy="123" r="5.5" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.4" />
        <line x1="140" y1="123" x2="143.5" y2="119.5" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="38" cy="123" r="3" fill="#ef4444" className="animate-pulse" />
        {showStatusText && (
          <text x="46" y="126.5" fill="#cbd5e1" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
            {t.home.flameActiveLabel}
          </text>
        )}

        {/* Recessed Burner Pan */}
        <ellipse cx="90" cy="100" rx="54" ry="9" fill="#0f172a" stroke="#334155" strokeWidth="1.2" />

        {/* Left & Right Cast-Iron Grates (Unobstructed Center) */}
        <path
          d="M34 100 L44 82 L60 82 L56 88 L48 88 L42 100 Z"
          fill="#475569"
          stroke="#64748b"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M146 100 L136 82 L120 82 L124 88 L132 88 L138 100 Z"
          fill="#475569"
          stroke="#64748b"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        {/* Ring of Animated Gas Jets */}
        {GAS_JETS.map((jet, idx) => (
          <g
            key={idx}
            transform={`translate(${jet.cx}, ${jet.cy}) rotate(${jet.rotate}) scale(${jet.scaleX}, ${jet.scaleY})`}
          >
            <g className="animate-flame-flicker" style={{ animationDelay: jet.delay }}>
              {/* Blue Gas Outer Jet with Warm Orange Tip */}
              <path
                d="M0 -42 C8 -26, 13 -12, 10 0 C7 7, -7 7, -10 0 C-13 -12, -8 -26, 0 -42 Z"
                fill={`url(#${blueFlameGradId})`}
              />
              {/* Warm Orange Flicker Tip */}
              <path
                d="M0 -44 C4 -34, 6 -27, 4 -21 C2 -18, -2 -18, -4 -21 C-6 -27, -4 -34, 0 -44 Z"
                fill={`url(#${tipFlameGradId})`}
                opacity="0.92"
              />
              {/* Bright Cyan/White Gas Core */}
              <path
                className="animate-flame-core"
                style={{ animationDelay: jet.delay }}
                d="M0 -24 C4 -14, 6 -6, 4 0 C2 3, -2 3, -4 0 C-6 -6, -4 -14, 0 -24 Z"
                fill={`url(#${coreFlameGradId})`}
              />
            </g>
          </g>
        ))}

        {/* Gas Burner Crown & Cap (in foreground of flame roots) */}
        <ellipse cx="90" cy="95" rx="34" ry="7.5" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
        <path
          d="M58 94 C58 88, 122 88, 122 94 L126 98 C126 103, 54 103, 54 98 Z"
          fill={`url(#${burnerGradId})`}
          stroke="#94a3b8"
          strokeWidth="1"
        />
        <ellipse cx="90" cy="90" rx="28" ry="4.5" fill="#475569" stroke="#94a3b8" strokeWidth="0.9" />
      </svg>
    </div>
  );
};

export default CookingFlameAnimation;
