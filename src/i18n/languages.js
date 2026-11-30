// Danh mục ngôn ngữ của Chineasy Lab — kiến trúc mở để thêm tiếng mới sau này.
// Đường học chính (mặc định): người Việt học tiếng Trung (Việt → Trung).
// Thêm một tiếng mới = thêm 1 mục vào LANGUAGES + bổ sung bản dịch trong ui.js / meanings.js,
// không phải sửa logic màn hình.

export const LANGUAGES = [
  { code: 'vi', name: 'Tiếng Việt', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'zh', name: '中文', nativeName: '中文', flag: '🇨🇳' },
  { code: 'ko', name: '한국어', nativeName: '한국어', flag: '🇰🇷' },
  { code: 'ja', name: '日本語', nativeName: '日本語', flag: '🇯🇵' },
];

// Ngôn ngữ mặc định: tiếng Việt (ưu tiên người Việt học tiếng Trung).
export const DEFAULT_LANG = 'vi';

export function isSupportedLang(code) {
  return LANGUAGES.some((l) => l.code === code);
}
