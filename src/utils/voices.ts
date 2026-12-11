export interface GeminiVoiceOption {
  name: string;
  label: string;
  gender: '女聲' | '男聲';
  style: string;
  featured?: boolean;
}

export const GEMINI_VOICES: GeminiVoiceOption[] = [
  // Female voices (14)
  { name: 'Aoede', label: 'Aoede', gender: '女聲', style: '輕鬆自然', featured: true },
  { name: 'Kore', label: 'Kore', gender: '女聲', style: '堅定清晰', featured: true },
  { name: 'Zephyr', label: 'Zephyr', gender: '女聲', style: '明亮開朗', featured: true },
  { name: 'Leda', label: 'Leda', gender: '女聲', style: '年輕活力', featured: true },
  { name: 'Sulafat', label: 'Sulafat', gender: '女聲', style: '溫暖療癒', featured: true },
  { name: 'Vindemiatrix', label: 'Vindemiatrix', gender: '女聲', style: '溫柔細膩', featured: true },
  { name: 'Achernar', label: 'Achernar', gender: '女聲', style: '輕柔舒緩' },
  { name: 'Gacrux', label: 'Gacrux', gender: '女聲', style: '成熟穩重' },
  { name: 'Erinome', label: 'Erinome', gender: '女聲', style: '清晰俐落' },
  { name: 'Despina', label: 'Despina', gender: '女聲', style: '滑順悅耳' },
  { name: 'Callirrhoe', label: 'Callirrhoe', gender: '女聲', style: '隨和自在' },
  { name: 'Autonoe', label: 'Autonoe', gender: '女聲', style: '明快清亮' },
  { name: 'Laomedeia', label: 'Laomedeia', gender: '女聲', style: '朝氣輕快' },
  { name: 'Pulcherrima', label: 'Pulcherrima', gender: '女聲', style: '明朗積極' },

  // Male voices (16)
  { name: 'Puck', label: 'Puck', gender: '男聲', style: '輕快朝氣', featured: true },
  { name: 'Charon', label: 'Charon', gender: '男聲', style: '沉穩資訊', featured: true },
  { name: 'Fenrir', label: 'Fenrir', gender: '男聲', style: '熱血張力', featured: true },
  { name: 'Orus', label: 'Orus', gender: '男聲', style: '穩重堅定', featured: true },
  { name: 'Achird', label: 'Achird', gender: '男聲', style: '友善親切', featured: true },
  { name: 'Sadaltager', label: 'Sadaltager', gender: '男聲', style: '博學知性', featured: true },
  { name: 'Iapetus', label: 'Iapetus', gender: '男聲', style: '字正清晰' },
  { name: 'Sadachbia', label: 'Sadachbia', gender: '男聲', style: '生動活潑' },
  { name: 'Algieba', label: 'Algieba', gender: '男聲', style: '圓潤流暢' },
  { name: 'Schedar', label: 'Schedar', gender: '男聲', style: '溫和平穩' },
  { name: 'Umbriel', label: 'Umbriel', gender: '男聲', style: '輕鬆親切' },
  { name: 'Zubenelgenubi', label: 'Zubenelgenubi', gender: '男聲', style: '自然隨興' },
  { name: 'Alnilam', label: 'Alnilam', gender: '男聲', style: '沉實有力' },
  { name: 'Rasalgethi', label: 'Rasalgethi', gender: '男聲', style: '條理播報' },
  { name: 'Enceladus', label: 'Enceladus', gender: '男聲', style: '柔和氣音' },
  { name: 'Algenib', label: 'Algenib', gender: '男聲', style: '沙啞磁性' },
];

export const DEFAULT_COOKING_GUARD_VOICE = 'Sulafat';
const COOKING_GUARD_VOICE_KEY = 'cooking_guard_voice_v1';

export const findVoiceOption = (name?: string): GeminiVoiceOption | undefined =>
  GEMINI_VOICES.find((v) => v.name === name);

export function loadCookingGuardVoice(): string {
  try {
    const saved = localStorage.getItem(COOKING_GUARD_VOICE_KEY);
    if (saved && findVoiceOption(saved)) return saved;
  } catch {
    // Ignore
  }
  return DEFAULT_COOKING_GUARD_VOICE;
}

export function saveCookingGuardVoice(voiceName: string): void {
  try {
    localStorage.setItem(COOKING_GUARD_VOICE_KEY, voiceName || DEFAULT_COOKING_GUARD_VOICE);
  } catch {
    // Ignore
  }
}
