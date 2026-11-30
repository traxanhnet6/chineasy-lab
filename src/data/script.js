// Dạng chữ Hán: giản thể (mặc định) / phồn thể.
// Dữ liệu gốc của app viết bằng chữ giản thể; khi người học chọn phồn thể,
// tầng hiển thị đổi từng chữ qua bảng đối chiếu giản→phồn tự soạn dưới đây
// (phủ đủ 190 từ vựng + câu ví dụ + bộ thủ + chữ ghép + chữ luyện viết + truyện).
// Chữ nào giống nhau ở hai dạng thì không có trong bảng (giữ nguyên).
// Phát âm luôn dùng chữ gốc giản thể (zh-CN) — không đổi theo dạng chữ.

export const SCRIPT_OPTIONS = [
  { id: 'simplified', labelKey: 'scriptSimplified' },
  { id: 'traditional', labelKey: 'scriptTraditional' },
];

export const DEFAULT_SCRIPT = 'simplified';

export function isSupportedScript(id) {
  return SCRIPT_OPTIONS.some((o) => o.id === id);
}

// Đối chiếu theo từ (ưu tiên hơn từng chữ) cho các trường hợp chữ giản dùng chung
// một ký tự nhưng phồn thể tách riêng theo nghĩa.
const WORD_OVERRIDES = {
  '手表': '手錶', // đồng hồ đeo tay (表 = mặt ngoài thì vẫn là 表)
  '老板': '老闆', // ông chủ (板 = tấm bảng thì vẫn là 板)
  '一只': '一隻', // lượng từ cho con vật (只 = chỉ/thôi thì vẫn là 只)
  '发烧': '發燒', // sốt (发 = tóc thì vẫn là 髮)
};

// Bảng đối chiếu giản → phồn từng chữ (tự soạn theo chuẩn phồn thể thông dụng).
const SIMP_TO_TRAD = {
  '谢': '謝', '见': '見', '请': '請', '对': '對', '没': '沒', '关': '關', '系': '係',
  '妈': '媽', '爷': '爺', '头': '頭', '脚': '腳', '发': '髮', '体': '體',
  '红': '紅', '蓝': '藍', '绿': '綠', '黄': '黃',
  '饭': '飯', '面': '麵', '苹': '蘋', '鸡': '雞', '鱼': '魚', '猫': '貓',
  '鸟': '鳥', '马': '馬', '猪': '豬',
  '阳': '陽', '风': '風', '云': '雲', '树': '樹',
  '书': '書', '笔': '筆', '电': '電', '话': '話', '脑': '腦',
  '门': '門', '户': '戶', '钥': '鑰', '伞': '傘',
  '听': '聽', '说': '說', '写': '寫', '读': '讀', '觉': '覺',
  '现': '現', '点': '點', '师': '師', '汉': '漢', '语': '語',
  '国': '國', '课': '課', '问': '問', '题': '題', '试': '試',
  '车': '車', '飞': '飛', '机': '機', '桥': '橋',
  '医': '醫', '护': '護', '农': '農', '厨': '廚', '画': '畫',
  '间': '間', '厅': '廳', '卧': '臥', '灯': '燈', '墙': '牆', '楼': '樓', '卫': '衛',
  '裤': '褲', '袜': '襪', '镜': '鏡',
  '来': '來', '个': '個', '这': '這', '开': '開', '欢': '歡', '帮': '幫',
  '内': '內', '儿': '兒', '长': '長', '灵': '靈', '张': '張', '里': '裡',
  '兴': '興', '运': '運', '动': '動', '叶': '葉', '爱': '愛',
  '萝': '蘿', '卜': '蔔', '会': '會', '圆': '圓', '凉': '涼',
  '给': '給', '习': '習', '带': '帶', '们': '們', '视': '視', '乐': '樂',
  '气': '氣', '几': '幾', '骑': '騎', '条': '條', '买': '買', '两': '兩',
  '种': '種', '厂': '廠', '卖': '賣', '东': '東', '顶': '頂',
  '担': '擔', '吗': '嗎', '热': '熱',
  '钱': '錢', '贵': '貴', '场': '場', '图': '圖', '边': '邊',
  '参': '參', '观': '觀', '议': '議', '办': '辦', '资': '資',
  // Từ ngành nghề v1.18 (du lịch, kinh doanh, y tế, công nghệ)
  '导': '導', '游': '遊', '纪': '紀', '滩': '灘', '馆': '館',
  '订': '訂', '单': '單', '价': '價', '银': '銀', '经': '經',
  '产': '產', '广': '廣', '谈': '談', '赚': '賺',
  '药': '藥', '针': '針', '检': '檢', '烧': '燒',
  '网': '網', '络': '絡', '软': '軟', '码': '碼', '邮': '郵',
  '数': '數', '据': '據', '载': '載',
  '时': '時', '过': '過', '进': '進', '远': '遠', '员': '員',
  '务': '務', '备': '備', '记': '記', '录': '錄', '认': '認',
  '识': '識', '讲': '講', '许': '許', '论': '論', '设': '設',
  '访': '訪', '证': '證', '评': '評', '词': '詞', '译': '譯',
  '诚': '誠', '误': '誤', '诺': '諾', '谁': '誰', '调': '調',
  '费': '費', '贴': '貼', '贸': '貿', '贺': '賀', '购': '購',
  '贯': '貫', '赛': '賽', '赞': '贊', '赠': '贈', '赢': '贏',
  // Bộ thủ dạng giản → dạng phồn
  '纟': '糸', '艹': '艸', '钅': '金',
};

// Đổi một chuỗi chữ Hán giản thể sang phồn thể (chữ không có trong bảng giữ nguyên).
export function toTraditional(text) {
  if (!text) return text;
  let out = String(text);
  for (const simp of Object.keys(WORD_OVERRIDES)) {
    out = out.split(simp).join(WORD_OVERRIDES[simp]);
  }
  return out.replace(/[\u4E00-\u9FFF\u3400-\u4DBF]/g, (ch) => SIMP_TO_TRAD[ch] || ch);
}

// Hiển thị chữ Hán theo dạng chữ đã chọn: giản thể = nguyên văn, phồn thể = đã đổi.
export function displayHanzi(text, script) {
  if (!text) return text;
  return script === 'traditional' ? toTraditional(text) : text;
}

// Chữ Hán của một từ vựng theo dạng chữ đã chọn.
export function hanziOf(word, script) {
  return word ? displayHanzi(word.hanzi, script) : '';
}
