import React, { useEffect, useRef } from 'react';
import { APP_VERSION } from '../constants/version';
import { useSettings } from '../contexts/SettingsContext';

interface UserGuideDialogProps {
  open: boolean;
  onClose: () => void;
}

const StepIllustration: React.FC<{ stepIndex: number }> = ({ stepIndex }) => {
  switch (stepIndex) {
    case 0:
      // 3-step home flow wireframe
      return (
        <svg
          viewBox="0 0 240 148"
          className="w-full h-36 sm:h-40 rounded-2xl bg-slate-950 border border-amber-500/35 p-2 shadow-inner"
          aria-hidden="true"
        >
          {/* Step 1 box */}
          <rect x="12" y="10" width="216" height="36" rx="8" fill="#132238" stroke="#f59e0b" strokeWidth="1.5" />
          <circle cx="26" cy="28" r="8" fill="#d97706" />
          <text x="26" y="32" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">1</text>
          <rect x="42" y="18" width="80" height="20" rx="5" fill="#f59e0b" fillOpacity="0.22" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="82" y="32" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="bold">🍲 10m</text>
          <rect x="130" y="18" width="86" height="20" rx="5" fill="#0b1622" stroke="#475569" strokeWidth="1" />
          <text x="173" y="32" textAnchor="middle" fill="#cbd5e1" fontSize="10">🫖 5m</text>

          {/* Step 2 box */}
          <rect x="12" y="54" width="216" height="36" rx="8" fill="#132238" stroke="#475569" strokeWidth="1.2" />
          <circle cx="26" cy="72" r="8" fill="#d97706" />
          <text x="26" y="76" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">2</text>
          <rect x="44" y="61" width="38" height="22" rx="5" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
          <text x="63" y="76" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="bold">- 1</text>
          <text x="126" y="77" textAnchor="middle" fill="#fbbf24" fontSize="16" fontWeight="bold" fontFamily="monospace">10 m</text>
          <rect x="170" y="61" width="44" height="22" rx="5" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
          <text x="192" y="76" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="bold">+ 1</text>

          {/* Step 3 CTA */}
          <defs>
            <linearGradient id="guideCtaGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#dc2626" />
            </linearGradient>
          </defs>
          <rect x="12" y="98" width="216" height="40" rx="10" fill="url(#guideCtaGrad)" />
          <circle cx="38" cy="118" r="12" fill="#0f172a" fillOpacity="0.65" />
          <path d="M38 110 C43 115, 43 123, 38 126 C33 123, 33 115, 38 110 Z" fill="#fb923c" />
          <path d="M38 115 C40.5 118, 40.5 123, 38 125 C35.5 123, 35.5 118, 38 115 Z" fill="#fef08a" />
          <text x="132" y="122" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">START / 開始煮食提醒</text>
        </svg>
      );

    case 1:
      // Animated stove & 30% dim screen illustration
      return (
        <svg
          viewBox="0 0 240 148"
          className="w-full h-36 sm:h-40 rounded-2xl bg-black border border-amber-500/35 p-2 shadow-inner"
          aria-hidden="true"
        >
          {/* Dimmed phone frame */}
          <rect x="20" y="12" width="118" height="124" rx="14" fill="#070a10" stroke="#334155" strokeWidth="1.5" />
          {/* Burner grate */}
          <ellipse cx="79" cy="64" rx="30" ry="9" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
          {/* Blue gas jets + orange tip */}
          <path d="M56 62 C55 46, 63 40, 65 56 C69 34, 77 32, 79 54 C81 32, 89 34, 93 56 C95 40, 103 46, 102 62 Z" fill="#38bdf8" fillOpacity="0.85" />
          <path d="M68 58 C71 38, 87 38, 90 58 C84 52, 74 52, 68 58 Z" fill="#f97316" fillOpacity="0.9" />
          <text x="79" y="96" textAnchor="middle" fill="#eab308" fontSize="18" fontWeight="bold" fontFamily="monospace">04:54</text>
          <text x="79" y="114" textAnchor="middle" fill="#94a3b8" fontSize="8.5">TAP TO WAKE</text>

          {/* 30% brightness badge & do-not-lock warning */}
          <rect x="150" y="20" width="76" height="44" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="188" y="39" textAnchor="middle" fill="#fbbf24" fontSize="15" fontWeight="bold">🌙 30%</text>
          <text x="188" y="54" textAnchor="middle" fill="#cbd5e1" fontSize="9">LOW GLARE</text>

          <rect x="150" y="76" width="76" height="50" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="1.2" />
          <circle cx="188" cy="96" r="10" fill="none" stroke="#f87171" strokeWidth="2" />
          <line x1="181" y1="89" x2="195" y2="103" stroke="#f87171" strokeWidth="2" />
          <text x="188" y="118" textAnchor="middle" fill="#fecaca" fontSize="8.5" fontWeight="bold">NO LOCK</text>
        </svg>
      );

    case 2:
      // Chime + Voice + Hands-free dismiss illustration
      return (
        <svg
          viewBox="0 0 240 148"
          className="w-full h-36 sm:h-40 rounded-2xl bg-slate-950 border border-emerald-500/35 p-2 shadow-inner"
          aria-hidden="true"
        >
          {/* Alert bell / sound waves */}
          <circle cx="52" cy="48" r="22" fill="#dc2626" fillOpacity="0.2" stroke="#ef4444" strokeWidth="1.5" />
          <path d="M52 34 C45 34, 41 40, 41 48 L38 54 L66 54 L63 48 C63 40, 59 34, 52 34 Z" fill="#f87171" />
          <circle cx="52" cy="57" r="3" fill="#fca5a5" />
          <path d="M78 39 Q86 48 78 57" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
          <path d="M84 34 Q95 48 84 62" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />

          {/* Speech bubble */}
          <rect x="104" y="22" width="122" height="44" rx="12" fill="#0f766e" fillOpacity="0.35" stroke="#2dd4bf" strokeWidth="1.5" />
          <text x="165" y="42" textAnchor="middle" fill="#ccfbf1" fontSize="11.5" fontWeight="bold">🎙️ &ldquo;我關火了&rdquo;</text>
          <text x="165" y="57" textAnchor="middle" fill="#99f6e4" fontSize="9">Stove off / 火を止めた</text>

          {/* Green confirm button */}
          <rect x="24" y="90" width="192" height="42" rx="12" fill="#059669" />
          <circle cx="54" cy="111" r="11" fill="#ffffff" fillOpacity="0.22" />
          <path d="M49 111 L53 115 L60 107" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="132" y="115" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">STOP ALARM / 停止提醒</text>
        </svg>
      );

    case 3:
      // GPS Leave-Home Alert illustration
      return (
        <svg
          viewBox="0 0 240 148"
          className="w-full h-36 sm:h-40 rounded-2xl bg-slate-950 border border-sky-500/35 p-2 shadow-inner"
          aria-hidden="true"
        >
          {/* Safety radius circles */}
          <circle cx="84" cy="76" r="56" fill="#0284c7" fillOpacity="0.08" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="84" cy="76" r="32" fill="#0284c7" fillOpacity="0.14" stroke="#38bdf8" strokeWidth="1" />
          {/* Kitchen house icon in center */}
          <path d="M84 54 L66 70 L70 70 L70 88 L98 88 L98 70 L102 70 Z" fill="#f59e0b" />
          <rect x="79" y="75" width="10" height="13" rx="1.5" fill="#0f172a" />
          <text x="84" y="102" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontWeight="bold">80m GPS</text>

          {/* Arrow moving outside radius */}
          <line x1="126" y1="68" x2="168" y2="56" stroke="#f87171" strokeWidth="2" strokeDasharray="3 3" />
          <polygon points="166,52 174,55 168,61" fill="#f87171" />

          {/* Alert phone outside boundary */}
          <rect x="176" y="34" width="42" height="72" rx="8" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
          <circle cx="197" cy="64" r="12" fill="#ef4444" />
          <text x="197" y="69" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="bold">!</text>
          <text x="197" y="92" textAnchor="middle" fill="#fecaca" fontSize="8.5" fontWeight="bold">ALERT</text>
        </svg>
      );

    case 4:
      // Family voice recording & audio file upload (Taigi / dialect / local) illustration
      return (
        <svg
          viewBox="0 0 240 148"
          className="w-full h-36 sm:h-40 rounded-2xl bg-slate-950 border border-emerald-500/35 p-2 shadow-inner"
          aria-hidden="true"
        >
          {/* Left card: Record mic */}
          <rect x="14" y="14" width="102" height="72" rx="10" fill="#132238" stroke="#ef4444" strokeWidth="1.4" />
          <circle cx="40" cy="40" r="13" fill="#dc2626" fillOpacity="0.25" stroke="#ef4444" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="5.5" fill="#ef4444" />
          <text x="80" y="38" textAnchor="middle" fill="#fecaca" fontSize="10.5" fontWeight="bold">REC 00:05</text>
          <text x="80" y="52" textAnchor="middle" fill="#94a3b8" fontSize="8.5">台語 / Family</text>
          <rect x="24" y="62" width="82" height="16" rx="5" fill="#064e3b" />
          <text x="65" y="73" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontWeight="bold">🎙️ 錄製聲音</text>

          {/* Right card: Upload file */}
          <rect x="124" y="14" width="102" height="72" rx="10" fill="#132238" stroke="#f59e0b" strokeWidth="1.4" />
          <rect x="132" y="25" width="86" height="24" rx="6" fill="#1e293b" stroke="#fbbf24" strokeWidth="1" />
          <text x="175" y="41" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="bold">📁 .MP3 / WAV</text>
          <rect x="134" y="62" width="82" height="16" rx="5" fill="#78350f" />
          <text x="175" y="73" textAnchor="middle" fill="#fef3c7" fontSize="8.5" fontWeight="bold">📤 上傳音檔</text>

          {/* Bottom priority bar */}
          <rect x="14" y="96" width="212" height="38" rx="10" fill="#064e3b" fillOpacity="0.45" stroke="#10b981" strokeWidth="1.5" />
          <text x="120" y="113" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="bold">1️⃣ LOCAL CUSTOM VOICE FIRST</text>
          <text x="120" y="126" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">IndexedDB Local-Only · Zero API Key Needed</text>
        </svg>
      );

    case 5:
      // Reminder Volume Control illustration
      return (
        <svg
          viewBox="0 0 240 148"
          className="w-full h-36 sm:h-40 rounded-2xl bg-slate-950 border border-amber-500/35 p-2 shadow-inner"
          aria-hidden="true"
        >
          {/* Volume header + badge */}
          <rect x="14" y="14" width="212" height="84" rx="12" fill="#132238" stroke="#475569" strokeWidth="1.2" />
          <text x="64" y="34" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="bold">🔊 VOLUME</text>
          <rect x="168" y="21" width="46" height="19" rx="6" fill="#78350f" stroke="#f59e0b" strokeWidth="1" />
          <text x="191" y="34" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="bold" fontFamily="monospace">80%</text>

          {/* Slider track + thumb */}
          <rect x="26" y="48" width="188" height="8" rx="4" fill="#334155" />
          <rect x="26" y="48" width="144" height="8" rx="4" fill="#f59e0b" />
          <circle cx="170" cy="52" r="9" fill="#fbbf24" stroke="#ffffff" strokeWidth="2" />

          {/* Preset pills */}
          <rect x="24" y="68" width="42" height="20" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="1" />
          <text x="45" y="81" textAnchor="middle" fill="#cbd5e1" fontSize="9">25%</text>
          <rect x="72" y="68" width="42" height="20" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="1" />
          <text x="93" y="81" textAnchor="middle" fill="#cbd5e1" fontSize="9">50%</text>
          <rect x="120" y="68" width="44" height="20" rx="5" fill="#d97706" />
          <text x="142" y="81" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">80%</text>
          <rect x="170" y="68" width="46" height="20" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="1" />
          <text x="193" y="81" textAnchor="middle" fill="#cbd5e1" fontSize="9">100%</text>

          {/* Bottom preview CTA */}
          <rect x="14" y="106" width="212" height="28" rx="9" fill="#78350f" fillOpacity="0.65" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="120" y="124" textAnchor="middle" fill="#fef3c7" fontSize="10" fontWeight="bold">🔊 Chime + Voice Preview · Min 10% Safety</text>
        </svg>
      );

    case 6:
      // 5 Languages & Local-only Key Privacy illustration
      return (
        <svg
          viewBox="0 0 240 148"
          className="w-full h-36 sm:h-40 rounded-2xl bg-slate-950 border border-amber-500/35 p-2 shadow-inner"
          aria-hidden="true"
        >
          {/* Language pills */}
          <rect x="16" y="16" width="64" height="26" rx="7" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="48" y="33" textAnchor="middle" fill="#fef3c7" fontSize="10" fontWeight="bold">繁體中文</text>
          <rect x="88" y="16" width="64" height="26" rx="7" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
          <text x="120" y="33" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">English</text>
          <rect x="160" y="16" width="64" height="26" rx="7" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
          <text x="192" y="33" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">日本語</text>

          <rect x="44" y="48" width="72" height="24" rx="7" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
          <text x="80" y="64" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">Indonesia</text>
          <rect x="124" y="48" width="72" height="24" rx="7" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
          <text x="160" y="64" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">Tiếng Việt</text>

          {/* Local-only lock & AI voice bars */}
          <rect x="16" y="84" width="208" height="48" rx="10" fill="#064e3b" fillOpacity="0.35" stroke="#10b981" strokeWidth="1.5" />
          <text x="86" y="105" textAnchor="middle" fill="#a7f3d0" fontSize="10.5" fontWeight="bold">🔒 LOCAL-ONLY KEY</text>
          <text x="86" y="121" textAnchor="middle" fill="#6ee7b7" fontSize="9">30 AI Voices / System TTS</text>
          {/* Voice equalizer bars */}
          <rect x="168" y="102" width="5" height="16" rx="2" fill="#34d399" />
          <rect x="177" y="94" width="5" height="28" rx="2" fill="#34d399" />
          <rect x="186" y="99" width="5" height="20" rx="2" fill="#34d399" />
          <rect x="195" y="91" width="5" height="32" rx="2" fill="#34d399" />
          <rect x="204" y="100" width="5" height="18" rx="2" fill="#34d399" />
        </svg>
      );

    default:
      // Add to Phone Home Screen (iOS + Android) illustration
      return (
        <svg
          viewBox="0 0 240 148"
          className="w-full h-36 sm:h-40 rounded-2xl bg-slate-950 border border-violet-400/35 p-2 shadow-inner"
          aria-hidden="true"
        >
          {/* iPhone card */}
          <rect x="14" y="14" width="100" height="120" rx="12" fill="#132238" stroke="#60a5fa" strokeWidth="1.4" />
          <text x="64" y="34" textAnchor="middle" fill="#93c5fd" fontSize="10.5" fontWeight="bold">iPhone Safari</text>
          <rect x="30" y="44" width="68" height="28" rx="7" fill="#1e293b" stroke="#3b82f6" strokeWidth="1" />
          <text x="64" y="62" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontWeight="bold">Share ↑</text>
          <text x="64" y="88" textAnchor="middle" fill="#94a3b8" fontSize="12">↓</text>
          <rect x="24" y="96" width="80" height="26" rx="7" fill="#2563eb" />
          <text x="64" y="113" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">+ Home Screen</text>

          {/* Android card */}
          <rect x="126" y="14" width="100" height="120" rx="12" fill="#132238" stroke="#34d399" strokeWidth="1.4" />
          <text x="176" y="34" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontWeight="bold">Android Chrome</text>
          <rect x="142" y="44" width="68" height="28" rx="7" fill="#1e293b" stroke="#10b981" strokeWidth="1" />
          <text x="176" y="62" textAnchor="middle" fill="#d1fae5" fontSize="11" fontWeight="bold">Menu ⋮</text>
          <text x="176" y="88" textAnchor="middle" fill="#94a3b8" fontSize="12">↓</text>
          <rect x="136" y="96" width="80" height="26" rx="7" fill="#059669" />
          <text x="176" y="113" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">Install / Add App</text>
        </svg>
      );
  }
};

const UserGuideDialog: React.FC<UserGuideDialogProps> = ({ open, onClose }) => {
  const { settings, t } = useSettings();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);
  const isXLarge = settings.elderTextSize === 'xlarge';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Progressive fallback for browsers that lack native <dialog closedby="any"> (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="guide-dialog-title"
      onClose={onClose}
      className="m-auto w-[calc(100%-1.5rem)] max-w-3xl max-h-[88dvh] rounded-3xl bg-surface text-content border border-zinc-300 dark:border-zinc-700 shadow-2xl p-0 backdrop:bg-black/75 backdrop:backdrop-blur-sm overflow-hidden"
    >
      <div className="flex flex-col max-h-[88dvh]">
        {/* Sticky Header */}
        <header className="shrink-0 flex items-start justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-zinc-200 dark:border-zinc-800 bg-surface">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1
                id="guide-dialog-title"
                className={`font-extrabold text-content flex items-center gap-2 ${
                  isXLarge ? 'text-xl sm:text-2xl' : 'text-lg sm:text-2xl'
                }`}
              >
                <span aria-hidden="true">📖</span>
                <span>{t.guide.title}</span>
              </h1>
              <span className="px-2 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-700 dark:text-amber-300 text-xs sm:text-sm font-mono font-bold">
                {APP_VERSION}
              </span>
            </div>
            <p className={`mt-1 text-zinc-600 dark:text-zinc-300 ${isXLarge ? 'text-base sm:text-lg' : 'text-xs sm:text-sm'}`}>
              {t.guide.subtitle}
            </p>
          </div>

          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label={t.guide.closeAria}
            className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-background hover:bg-amber-500/15 border border-zinc-300 dark:border-zinc-700 text-lg font-bold text-content transition-colors flex items-center justify-center shrink-0"
          >
            ✕
          </button>
        </header>

        {/* Illustrated Guide Cards */}
        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-4 sm:px-6 py-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {t.guide.steps.map((step, index) => (
              <article
                key={step.badge}
                className="bg-background/70 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-3.5 sm:p-4 flex flex-col gap-3 shadow-sm"
              >
                <StepIllustration stepIndex={index} />

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-600 text-white text-xs font-extrabold shrink-0">
                      {step.badge}
                    </span>
                    <h2
                      className={`font-extrabold text-content leading-snug ${
                        isXLarge ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                      }`}
                    >
                      {step.title}
                    </h2>
                  </div>

                  <p className={`font-semibold text-zinc-700 dark:text-zinc-300 ${isXLarge ? 'text-base' : 'text-sm'}`}>
                    {step.summary}
                  </p>

                  <ul
                    className={`list-disc pl-5 space-y-1 text-zinc-700 dark:text-zinc-300 leading-relaxed ${
                      isXLarge ? 'text-base' : 'text-sm'
                    }`}
                  >
                    {step.bullets.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>

                  {step.tip && (
                    <p className="mt-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-900 dark:text-amber-200 text-xs sm:text-sm font-medium">
                      {step.tip}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Safety Notice */}
          <aside className="rounded-2xl bg-red-500/10 border border-red-500/35 px-4 py-3 space-y-1">
            <h2 className="text-sm sm:text-base font-extrabold text-red-700 dark:text-red-300">
              {t.guide.safetyTitle}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {t.guide.safetyBody}
            </p>
          </aside>
        </div>

        {/* Sticky Footer */}
        <footer className="shrink-0 px-4 sm:px-6 py-3 border-t border-zinc-200 dark:border-zinc-800 bg-surface flex justify-end">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className={`w-full sm:w-auto min-h-[48px] px-6 py-2.5 rounded-2xl bg-gradient-to-r from-amber-600 to-red-600 hover:from-amber-500 hover:to-red-500 text-white font-extrabold shadow-md transition-all ${
              isXLarge ? 'text-lg' : 'text-base'
            }`}
          >
            {t.guide.closeBtn}
          </button>
        </footer>
      </div>
    </dialog>
  );
};

export default UserGuideDialog;
