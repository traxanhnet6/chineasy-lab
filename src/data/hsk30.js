// Bản đồ đối chiếu HSK 3.0 cho Chineasy Lab — dữ liệu tự soạn, chỉ gồm số lượng
// và kết quả đối chiếu, KHÔNG chứa danh sách từ vựng hay hình ảnh sao chép.
// ĐÃ XÁC MINH TỪNG TỪ ngày 08/12/2026: 5.327 từ của app được đối chiếu theo
// chữ Hán với danh sách chính thức, mỗi từ gán vào cấp mới thấp nhất chứa nó.
// Các con số dưới đây là SỐ THẬT đã khớp, không còn là ước tính.
//
// NGUỒN DANH SÁCH (chỉ dùng để đối chiếu trong .hsk-work/, không nhúng vào app):
// - Chuẩn GF0025-2021 (11.092 từ): ivankra/hsk30 (MIT), file hsk30.csv +
//   hsk30-expanded.csv — dẫn từ văn bản chính thức của Bộ Giáo dục Trung Quốc
//   (moe.gov.cn, PDF quét) qua OCR của elkmovie/hsk30 + hệ thống tra cứu chính
//   thức chinesetest.cn. ĐÃ KIỂM: số từ từng cấp khớp chính xác 500/772/973/
//   1.000/1.071/1.140/5.636 = 11.092; đối chiếu chéo với aifuun/HSK-3.0-Word-List
//   (OCR trực tiếp từ PDF chính thức) cũng cho cùng phân bố từng cấp, và hai
//   nguồn độc lập đều đồng ý về các từ gây ngạc nhiên (vd. 你好 không có trong
//   danh sách chính thức — danh sách chỉ gồm từ đơn, không gồm cụm chào hỏi).
// - Đề cương thi 11/2025 (11.000 từ, dùng cho kỳ thi từ 13/12/2026): ofou/hsk,
//   mirror hệ thống tra cứu chính thức chinesetest.cn/syllabus, file
//   hsk2025-syllabus.csv. ĐÃ KIỂM: số từ từng cấp khớp chính xác
//   300/200/500/1.000/1.600/1.800/5.600 = 11.000.
//
// PHƯƠNG PHÁP KHỚP: khớp chính xác theo chữ Hán giản thể; biến thể trong danh
// sách (vd. "爸爸|爸") tính cả hai dạng; từ xuất hiện ở nhiều cấp (133 dạng
// trùng, do khác nghĩa/từ loại) gán vào cấp thấp nhất. Từ gần giống KHÔNG tính
// là khớp (vd. app có 蓝色 nhưng danh sách chỉ có 蓝; app có 熊猫 nhưng danh
// sách chỉ có 大熊猫) — vì đề thi tính theo đúng mục từ trong danh sách.
// Hạn chế: khớp theo chữ Hán nên không phân biệt đồng âm khác nghĩa; một số ít
// từ khớp có thể khác nghĩa với mục từ trong danh sách.
// Script đối chiếu: .hsk-work/hsk30-match.mjs, .hsk-work/hsk2025-match.mjs;
// kết quả đầy đủ (chỉ gồm id từ CỦA APP): .hsk-work/hsk30-match-result.json,
// .hsk-work/hsk2025-match-result.json.

// Chuẩn GF0025-2021: từ mới từng cấp, lũy kế từ/chữ/ngữ pháp. Cấp 7–9 dùng
// chung một danh sách và một kỳ thi, điểm số quyết định xếp cấp 7, 8 hay 9.
export const HSK30_STANDARD_2021 = [
  { level: 1, band: 'elementary', newWords: 500, cumWords: 500, cumChars: 300, cumGrammar: 48 },
  { level: 2, band: 'elementary', newWords: 772, cumWords: 1272, cumChars: 600, cumGrammar: 129 },
  { level: 3, band: 'elementary', newWords: 973, cumWords: 2245, cumChars: 900, cumGrammar: 210 },
  { level: 4, band: 'intermediate', newWords: 1000, cumWords: 3245, cumChars: 1200, cumGrammar: 286 },
  { level: 5, band: 'intermediate', newWords: 1071, cumWords: 4316, cumChars: 1500, cumGrammar: 357 },
  { level: 6, band: 'intermediate', newWords: 1140, cumWords: 5456, cumChars: 1800, cumGrammar: 424 },
  { level: 7, band: 'advanced', newWords: 5636, cumWords: 11092, cumChars: 3000, cumGrammar: 572, sharedBand: '7-9' },
  { level: 8, band: 'advanced', newWords: 0, cumWords: 11092, cumChars: 3000, cumGrammar: 572, sharedBand: '7-9' },
  { level: 9, band: 'advanced', newWords: 0, cumWords: 11092, cumChars: 3000, cumGrammar: 572, sharedBand: '7-9' },
];

// Kết quả đối chiếu THẬT với chuẩn GF0025-2021 (08/12/2026).
// matchedIntroduced: số từ app lần đầu xuất hiện ở cấp này.
// matchedCum: số từ app khớp lũy kế tới cấp này. gap: còn thiếu chính xác.
export const HSK30_VERIFIED_MATCH = [
  { level: 1, band: 'elementary', requiredCum: 500, matchedIntroduced: 442, matchedCum: 442, gap: 58, coveragePct: 88.4 },
  { level: 2, band: 'elementary', requiredCum: 1272, matchedIntroduced: 544, matchedCum: 986, gap: 286, coveragePct: 77.5 },
  { level: 3, band: 'elementary', requiredCum: 2245, matchedIntroduced: 662, matchedCum: 1648, gap: 597, coveragePct: 73.4 },
  { level: 4, band: 'intermediate', requiredCum: 3245, matchedIntroduced: 634, matchedCum: 2282, gap: 963, coveragePct: 70.3 },
  { level: 5, band: 'intermediate', requiredCum: 4316, matchedIntroduced: 634, matchedCum: 2916, gap: 1400, coveragePct: 67.6 },
  { level: 6, band: 'intermediate', requiredCum: 5456, matchedIntroduced: 338, matchedCum: 3254, gap: 2202, coveragePct: 59.6 },
  { level: 7, band: 'advanced', requiredCum: 11092, matchedIntroduced: 1554, matchedCum: 4808, gap: 6284, coveragePct: 43.3, sharedBand: '7-9' },
  { level: 8, band: 'advanced', requiredCum: 11092, matchedIntroduced: 0, matchedCum: 4808, gap: 6284, coveragePct: 43.3, sharedBand: '7-9' },
  { level: 9, band: 'advanced', requiredCum: 11092, matchedIntroduced: 0, matchedCum: 4808, gap: 6284, coveragePct: 43.3, sharedBand: '7-9' },
];
export const HSK30_MATCHED_TOTAL = 4808;
export const HSK30_UNMATCHED_TOTAL = 519; // từ app không nằm trong danh sách 2021 (vd. 你好, 兔子, 粉色)

// Đề cương thi mới 11/2025: mục tiêu từ lũy kế các cấp (đã kiểm chứng số lượng
// từng cấp theo bảng công bố: 300/500/1.000/2.000/3.600/5.400/11.000).
export const HSK30_SYLLABUS_2025_CUM = { 1: 300, 2: 500, 3: 1000, 4: 2000, 5: 3600, 6: 5400, 9: 11000 };
export const HSK30_SYLLABUS_2025_VERIFIED = true;
// Kết quả đối chiếu THẬT với đề cương thi 11/2025 (08/12/2026) — đây là danh
// sách dùng cho kỳ thi thực tế từ 13/12/2026.
export const HSK30_SYLLABUS_2025_MATCH = [
  { level: 1, requiredCum: 300, matchedIntroduced: 295, matchedCum: 295, gap: 5, coveragePct: 98.3 },
  { level: 2, requiredCum: 500, matchedIntroduced: 191, matchedCum: 486, gap: 14, coveragePct: 97.2 },
  { level: 3, requiredCum: 1000, matchedIntroduced: 489, matchedCum: 975, gap: 25, coveragePct: 97.5 },
  { level: 4, requiredCum: 2000, matchedIntroduced: 607, matchedCum: 1582, gap: 418, coveragePct: 79.1 },
  { level: 5, requiredCum: 3600, matchedIntroduced: 937, matchedCum: 2519, gap: 1081, coveragePct: 70 },
  { level: 6, requiredCum: 5400, matchedIntroduced: 934, matchedCum: 3453, gap: 1947, coveragePct: 63.9 },
  { level: 7, requiredCum: 11000, matchedIntroduced: 1645, matchedCum: 5098, gap: 5902, coveragePct: 46.3, sharedBand: '7-9' },
  { level: 8, requiredCum: 11000, matchedIntroduced: 0, matchedCum: 5098, gap: 5902, coveragePct: 46.3, sharedBand: '7-9' },
  { level: 9, requiredCum: 11000, matchedIntroduced: 0, matchedCum: 5098, gap: 5902, coveragePct: 46.3, sharedBand: '7-9' },
];
export const HSK30_MATCHED_TOTAL_2025 = 5098;
export const HSK30_UNMATCHED_TOTAL_2025 = 229;
export const HSK30_EXAM_ROLLOUT_DATE = '2026-12-13';
export const HSK30_VERIFIED_DATE = '2026-12-08';

// Số từ của app theo hệ 6 cấp cũ — PHÂN BỔ THẬT theo HSK_LEVELS sau khi bổ sung
// 337 từ HSK 3.0 cấp 1–3 (08/12/2026): HSK 1: 228, HSK 2: 223, HSK 3: 485,
// HSK 4: 583, HSK 5: 1.308, HSK 6: 2.500. (Trước khi bổ sung: 150/150/299/
// 583/1.308/2.500 = 4.990; con số 150/150/300/650/1.247/2.493 ghi trước đây
// là xấp xỉ theo nhóm chủ đề, đã sửa cho đúng.) Mục tiêu HSK 2.0:
// 150/150/300/600/1.300/2.500.
export const APP_OLD_COUNTS = { 1: 228, 2: 223, 3: 485, 4: 583, 5: 1308, 6: 2500 };
export const APP_TOTAL_WORDS = 5327;
export const APP_OLD_TARGETS = { 1: 150, 2: 150, 3: 300, 4: 600, 5: 1300, 6: 2500 };

// Độ phủ THẬT từng cấp mới theo chuẩn GF0025-2021 (đã xác minh từng từ).
// Giữ nguyên hình dạng hàng như trước để màn HSK dùng lại không cần sửa:
// appMin = appMax = số từ khớp lũy kế; gapMin = gapMax = số còn thiếu.
export function hsk30Coverage() {
  return HSK30_VERIFIED_MATCH.map((r) => ({
    level: r.level,
    band: r.band,
    sharedBand: r.sharedBand || null,
    required: r.requiredCum,
    requiredChars: HSK30_STANDARD_2021[r.level - 1].cumChars,
    requiredGrammar: HSK30_STANDARD_2021[r.level - 1].cumGrammar,
    appMin: r.matchedCum,
    appMax: r.matchedCum,
    gapMin: r.gap,
    gapMax: r.gap,
    coveragePct: r.coveragePct,
    requiredVerified: true,
    coverageVerified: true,
  }));
}

export const HSK30_COVERAGE = hsk30Coverage();

// Tóm tắt lỗ hổng theo chuẩn 2021 (số thật đã xác minh từng từ).
export function hsk30Summary() {
  return {
    appWords: APP_TOTAL_WORDS,
    matchedWords: HSK30_MATCHED_TOTAL,
    unmatchedWords: HSK30_UNMATCHED_TOTAL,
    requiredTotal: 11092,
    gapTotal: 6284,
    gapPct: 57,
    examRolloutDate: HSK30_EXAM_ROLLOUT_DATE,
    verifiedDate: HSK30_VERIFIED_DATE,
    wordLevelVerified: true,
    matchedTotal2025: HSK30_MATCHED_TOTAL_2025,
    unmatchedTotal2025: HSK30_UNMATCHED_TOTAL_2025,
    gapTotal2025: 5902,
  };
}
