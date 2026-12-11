import React, { useMemo, useState } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { GEMINI_VOICES, GeminiVoiceOption, getLocalizedVoiceStyle } from '../utils/voices';

type VoiceFilter = 'featured' | 'all' | '女聲' | '男聲';
type AccentTheme = 'primary' | 'amber';

interface VoicePickerGridProps {
  selectedVoice: string;
  onSelect: (voiceName: string) => void;
  accent?: AccentTheme;
  columnsClass?: string;
  maxHeightClass?: string;
  initialFilter?: VoiceFilter;
}

const ACCENT_STYLES: Record<AccentTheme, { activeItem: string; activeTab: string }> = {
  primary: {
    activeItem: 'bg-primary/15 border-primary text-content font-semibold ring-1 ring-primary/30',
    activeTab: 'bg-primary text-white border-primary',
  },
  amber: {
    activeItem: 'bg-amber-500/20 border-amber-500/60 text-amber-900 dark:text-amber-200 font-semibold',
    activeTab: 'bg-amber-600 text-white border-amber-600',
  },
};

const VoicePickerGrid: React.FC<VoicePickerGridProps> = ({
  selectedVoice,
  onSelect,
  accent = 'amber',
  columnsClass = 'grid-cols-2 sm:grid-cols-3',
  maxHeightClass = 'max-h-60',
  initialFilter = 'featured',
}) => {
  const { settings, t } = useSettings();
  const [filter, setFilter] = useState<VoiceFilter>(() => {
    const selected = GEMINI_VOICES.find((v) => v.name === selectedVoice);
    if (initialFilter === 'featured' && selected && !selected.featured) {
      return 'all';
    }
    return initialFilter;
  });

  const filteredVoices = useMemo<GeminiVoiceOption[]>(() => {
    if (filter === 'featured') return GEMINI_VOICES.filter((v) => v.featured);
    if (filter === '女聲') return GEMINI_VOICES.filter((v) => v.gender === '女聲');
    if (filter === '男聲') return GEMINI_VOICES.filter((v) => v.gender === '男聲');
    return GEMINI_VOICES;
  }, [filter]);

  const styles = ACCENT_STYLES[accent];
  const femaleCount = useMemo(() => GEMINI_VOICES.filter((v) => v.gender === '女聲').length, []);
  const maleCount = GEMINI_VOICES.length - femaleCount;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1">
        {([
          { id: 'featured' as VoiceFilter, label: t.voicePicker.featured },
          { id: 'all' as VoiceFilter, label: t.voicePicker.all(GEMINI_VOICES.length) },
          { id: '女聲' as VoiceFilter, label: t.voicePicker.female(femaleCount) },
          { id: '男聲' as VoiceFilter, label: t.voicePicker.male(maleCount) },
        ]).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              filter === tab.id
                ? styles.activeTab
                : 'bg-surface dark:bg-zinc-800/70 border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className={`grid ${columnsClass} gap-2 ${maxHeightClass} overflow-y-auto pr-1 custom-scrollbar`}>
        {filteredVoices.map((v) => {
          const isSelected = selectedVoice === v.name;
          return (
            <button
              key={v.name}
              type="button"
              onClick={() => onSelect(v.name)}
              className={`min-h-[52px] flex items-center gap-2 px-3 py-2 rounded-xl border transition-all text-left min-w-0 ${
                isSelected
                  ? styles.activeItem
                  : 'bg-surface dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700/60 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600'
              }`}
            >
              <span className="text-base shrink-0" aria-hidden="true">{v.gender === '女聲' ? '👩' : '👨'}</span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium truncate">{v.label}</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate">
                  {getLocalizedVoiceStyle(v.style, settings.language)}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default VoicePickerGrid;
