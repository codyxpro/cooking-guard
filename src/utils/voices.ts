import { AppLanguage, TRANSLATIONS } from '../i18n/translations';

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

const VOICE_STYLE_LABELS: Record<string, Record<Exclude<AppLanguage, 'zh-TW'>, string>> = {
  輕鬆自然: { en: 'Breezy', ja: '自然で軽やか', id: 'Santai alami', vi: 'Tự nhiên nhẹ nhàng' },
  堅定清晰: { en: 'Firm & Clear', ja: 'はっきり堅実', id: 'Tegas & jelas', vi: 'Rõ ràng dứt khoát' },
  明亮開朗: { en: 'Bright', ja: '明るく朗らか', id: 'Cerah ceria', vi: 'Tươi sáng vui vẻ' },
  年輕活力: { en: 'Youthful', ja: '若々しい活力', id: 'Muda energik', vi: 'Trẻ trung năng động' },
  溫暖療癒: { en: 'Warm & Soothing', ja: '温かく癒やし', id: 'Hangat menenangkan', vi: 'Ấm áp dịu dàng' },
  溫柔細膩: { en: 'Gentle', ja: '優しく繊細', id: 'Lembut halus', vi: 'Nhẹ nhàng tinh tế' },
  輕柔舒緩: { en: 'Soft & Calm', ja: '穏やかソフト', id: 'Lembut tenang', vi: 'Êm ái thư thái' },
  成熟穩重: { en: 'Mature', ja: '落ち着き成熟', id: 'Dewasa tenang', vi: 'Trưởng thành điềm đạm' },
  清晰俐落: { en: 'Crisp', ja: '明瞭すっきり', id: 'Jelas ringkas', vi: 'Rõ nét mạch lạc' },
  滑順悅耳: { en: 'Smooth', ja: 'なめらか耳心地', id: 'Halus merdu', vi: 'Mượt mà dễ nghe' },
  隨和自在: { en: 'Easy-going', ja: '気さくで自然', id: 'Ramah santai', vi: 'Dễ gần thoải mái' },
  明快清亮: { en: 'Clear & Lively', ja: '明快クリア', id: 'Jernih ceria', vi: 'Trong trẻo rành mạch' },
  朝氣輕快: { en: 'Upbeat', ja: '元気で軽快', id: 'Semangat ceria', vi: 'Tươi tắn hoạt bát' },
  明朗積極: { en: 'Forward', ja: '明朗前向き', id: 'Positif lugas', vi: 'Rạng rỡ tích cực' },
  輕快朝氣: { en: 'Upbeat', ja: '軽快フレッシュ', id: 'Ceria bersemangat', vi: 'Nhanh nhẹn tươi vui' },
  沉穩資訊: { en: 'Informative', ja: '落ち着いた案内', id: 'Tenang informatif', vi: 'Trầm ổn rõ thông tin' },
  熱血張力: { en: 'Excitable', ja: '力強くエネルギッシュ', id: 'Antusias bertenaga', vi: 'Nhiệt huyết mạnh mẽ' },
  穩重堅定: { en: 'Firm & Steady', ja: '重厚で堅実', id: 'Mantap stabil', vi: 'Vững chãi điềm tĩnh' },
  友善親切: { en: 'Friendly', ja: '親しみやすい', id: 'Ramah akrab', vi: 'Thân thiện gần gũi' },
  博學知性: { en: 'Knowledgeable', ja: '知的で博学', id: 'Cerdas berwawasan', vi: 'Tri thức điềm đạm' },
  字正清晰: { en: 'Clear', ja: '発音明瞭', id: 'Artikulasi jelas', vi: 'Phát âm chuẩn rõ' },
  生動活潑: { en: 'Lively', ja: '生き生き活発', id: 'Hidup lincah', vi: 'Sinh động hoạt bát' },
  圓潤流暢: { en: 'Smooth', ja: 'まろやか流暢', id: 'Halus lancar', vi: 'Tròn vành trôi chảy' },
  溫和平穩: { en: 'Even', ja: '温和で安定', id: 'Lembut stabil', vi: 'Ôn hòa bình ổn' },
  輕鬆親切: { en: 'Easy-going', ja: '気さくで親切', id: 'Santai ramah', vi: 'Thoải mái thân tình' },
  自然隨興: { en: 'Casual', ja: '自然体', id: 'Kasual alami', vi: 'Tự nhiên phóng khoáng' },
  沉實有力: { en: 'Firm & Deep', ja: '落ち着いた力強さ', id: 'Berat berwibawa', vi: 'Trầm ấm có lực' },
  條理播報: { en: 'Informative', ja: '整然とした語り', id: 'Rapi terstruktur', vi: 'Mạch lạc như phát thanh' },
  柔和氣音: { en: 'Breathy', ja: '柔らかな息遣い', id: 'Lembut berbisik', vi: 'Nhẹ nhàng truyền cảm' },
  沙啞磁性: { en: 'Gravelly', ja: '渋く魅力的', id: 'Serak berkarisma', vi: 'Trầm khàn cuốn hút' },
};

export const getLocalizedVoiceStyle = (style: string, lang: AppLanguage): string => {
  if (lang === 'zh-TW') return style;
  return VOICE_STYLE_LABELS[style]?.[lang] || style;
};

export const getLocalizedVoiceGender = (gender: GeminiVoiceOption['gender'], lang: AppLanguage): string => {
  const vp = TRANSLATIONS[lang].voicePicker;
  return gender === '女聲' ? vp.genderFemale : vp.genderMale;
};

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
