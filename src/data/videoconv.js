// Đàm thoại bằng video — phân loại bài hội thoại theo chức năng giao tiếp.
// Lưới danh mục học theo ảnh mẫu Bui gửi 08/12/2026 (màn "Đàm thoại" của app khác:
// 希望 Hope, 推荐 Recommend, 商量 Consult, 描述 Description, 估计 Estimation,
// 解释 Explain...). Chỉ học BỐ CỤC lưới danh mục — không sao chép giao diện/hình
// trong ảnh mẫu. App hiện chỉ có 4 bài hội thoại tự soạn (src/data/dialogs.js),
// nên chỉ 2 nhóm trong ảnh mẫu có bài thật; các nhóm còn lại chưa có bài —
// KHÔNG bịa bài mới, nhóm nào không xếp được thì vào "Khác".
// Giọng đọc: Xiaoxiao nữ cho mọi câu (giọng nam Yunxi chưa dùng được vì dữ liệu
// hội thoại chỉ đánh dấu vai A/B, không ghi giới tính người nói).
import { DIALOGS } from './dialogs';

// Nhóm chức năng có bài thật trong app (màu nền thẻ theo tinh thần ảnh mẫu:
// xanh lá / xanh dương / cam nhạt / tím nhạt).
export const VIDEO_CONV_FUNCTIONS = [
  { id: 'greeting', zh: '问候', vi: 'Chào hỏi', en: 'Greetings', ko: '인사', ja: 'あいさつ', color: '#BDE8C0' },
  { id: 'consult', zh: '商量', vi: 'Thương lượng', en: 'Consulting', ko: '상의', ja: '相談', color: '#C4E6F5' },
  { id: 'estimation', zh: '估计', vi: 'Ước lượng giá', en: 'Estimating', ko: '추정', ja: '見積もり', color: '#FADFC9' },
  { id: 'other', zh: '其他', vi: 'Khác', en: 'Other', ko: '기타', ja: 'その他', color: '#E8E0F5' },
];

// Chức năng trong ảnh mẫu chưa có bài nào trong app (hiện ghi chú, không hiện lưới rỗng).
export const UNCOVERED_SAMPLE_FUNCTIONS = [
  { id: 'hope', zh: '希望', vi: 'Hy vọng', en: 'Hope', ko: '희망', ja: '希望' },
  { id: 'recommend', zh: '推荐', vi: 'Giới thiệu', en: 'Recommend', ko: '추천', ja: 'おすすめ' },
  { id: 'description', zh: '描述', vi: 'Miêu tả', en: 'Description', ko: '묘사', ja: '説明' },
  { id: 'explain', zh: '解释', vi: 'Giải thích', en: 'Explain', ko: '설명', ja: '解説' },
];

// Ánh xạ bài → chức năng (rà tay theo nội dung từng bài):
// - chao-hoi (Chào hỏi làm quen): nhóm riêng "Chào hỏi", dữ liệu có.
// - hoi-duong (Hỏi đường): hỏi ý kiến người khác → Thương lượng.
// - goi-mon (Gọi món ăn): không khớp nhóm nào trong ảnh mẫu → Khác.
// - mua-sam (Mua sắm hỏi giá): hỏi giá + mặc cả = ước lượng giá trị → Ước lượng giá.
export const DIALOG_FUNCTION = {
  'chao-hoi': 'greeting',
  'hoi-duong': 'consult',
  'goi-mon': 'other',
  'mua-sam': 'estimation',
};

export function dialogFunction(dialogId) {
  return DIALOG_FUNCTION[dialogId] || 'other';
}

export function functionLabel(fn, lang) {
  if (!fn) return '';
  if (lang === 'en') return fn.en;
  if (lang === 'zh') return fn.zh;
  if (lang === 'ko') return fn.ko;
  if (lang === 'ja') return fn.ja;
  return fn.vi;
}

export function dialogsByFunction(fnId) {
  return DIALOGS.filter((d) => dialogFunction(d.id) === fnId);
}

// Chỉ trả về nhóm có bài thật (không hiện nhóm rỗng).
export function videoConvCategories() {
  return VIDEO_CONV_FUNCTIONS
    .map((fn) => ({ ...fn, dialogs: dialogsByFunction(fn.id) }))
    .filter((c) => c.dialogs.length > 0);
}

// Sân khấu video: 2 nhân vật + khung cảnh, dùng icon SVG tự vẽ sẵn của app
// (src/components/Illustration.js — phong cách chibi mềm, khăn cam sao vàng).
export const DIALOG_STAGE = {
  'chao-hoi': { charA: 'boy', charB: 'girl', scene: 'house', bg: '#FFF4DB' },
  'hoi-duong': { charA: 'boy', charB: 'person', scene: 'school', bg: '#DFF3FF' },
  'goi-mon': { charA: 'boy', charB: 'cook', scene: 'eat', bg: '#FFE8D6' },
  'mua-sam': { charA: 'girl', charB: 'merchant', scene: 'shop', bg: '#F3E8FF' },
};

export function dialogStage(dialogId) {
  return DIALOG_STAGE[dialogId] || { charA: 'boy', charB: 'girl', scene: 'house', bg: '#FFF4DB' };
}

// Trình tự phát của một bài: mỗi bước là một câu thoại.
// - kind 'play': phát giọng đọc (file thu sẵn, chưa có thì giọng hệ thống).
// - kind 'user': chế độ đóng vai — câu của vai người học KHÔNG tự phát,
//   chờ người học tự nói rồi bấm Tiếp tục mới sang câu sau.
// rolePlay: null (nghe cả hai vai) | 'A' | 'B' (người học đóng vai đó).
export function buildPlaySteps(dialog, rolePlay) {
  if (!dialog || !Array.isArray(dialog.lines)) return [];
  return dialog.lines.map((line, i) => ({
    lineIndex: i,
    role: line.role,
    zh: line.zh,
    kind: rolePlay && line.role === rolePlay ? 'user' : 'play',
  }));
}
