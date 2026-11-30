// Dữ liệu từ vựng Chineasy Lab — tự soạn, không dùng tài sản của Chineasy.
// 160 từ cơ bản, 16 nhóm chủ đề × 10 từ. Song ngữ Trung – Việt: mỗi từ có chữ Hán,
// Pinyin, nghĩa tiếng Việt, câu gợi nhớ tượng hình tiếng Việt và câu ví dụ song ngữ
// (chữ Hán + Pinyin + dịch tiếng Việt).
// icon: khóa minh họa vector tự vẽ (xem src/components/Illustration.js)
// Nghĩa các tiếng khác (Anh/Trung/Hàn/Nhật) ở src/i18n/meanings.js — tiếng Việt là gốc mặc định.

import { MEANINGS as MEANINGS_I18N } from '../i18n/meanings';
import { toTraditional } from './script';

export const TOPICS = [
  { id: 'chao-hoi', name: 'Chào hỏi & cơ bản' },
  { id: 'so-dem', name: 'Số đếm' },
  { id: 'gia-dinh', name: 'Gia đình' },
  { id: 'co-the', name: 'Cơ thể' },
  { id: 'mau-sac', name: 'Màu sắc' },
  { id: 'do-an', name: 'Đồ ăn & uống' },
  { id: 'dong-vat', name: 'Động vật' },
  { id: 'thien-nhien', name: 'Thiên nhiên & thời tiết' },
  { id: 'do-vat', name: 'Đồ vật hằng ngày' },
  { id: 'hanh-dong', name: 'Hành động' },
  { id: 'thoi-gian', name: 'Thời gian' },
  { id: 'truong-hoc', name: 'Trường học' },
  { id: 'giao-thong', name: 'Giao thông' },
  { id: 'nghe-nghiep', name: 'Nghề nghiệp' },
  { id: 'nha-o', name: 'Nhà ở & phòng' },
  { id: 'quan-ao', name: 'Quần áo' },
];

export const VOCAB = [
  // --- Chào hỏi & cơ bản ---
  { id: 'ni-hao', hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'Xin chào', topic: 'chao-hoi', icon: 'wave' },
  { id: 'xie-xie', hanzi: '谢谢', pinyin: 'xiè xie', meaning: 'Cảm ơn', topic: 'chao-hoi', icon: 'thanks' },
  { id: 'zai-jian', hanzi: '再见', pinyin: 'zài jiàn', meaning: 'Tạm biệt', topic: 'chao-hoi', icon: 'wave' },
  { id: 'qing', hanzi: '请', pinyin: 'qǐng', meaning: 'Xin mời / làm ơn', topic: 'chao-hoi', icon: 'hand' },
  { id: 'dui-bu-qi', hanzi: '对不起', pinyin: 'duì bu qǐ', meaning: 'Xin lỗi', topic: 'chao-hoi', icon: 'bow' },
  { id: 'mei-guan-xi', hanzi: '没关系', pinyin: 'méi guān xi', meaning: 'Không sao đâu', topic: 'chao-hoi', icon: 'smile' },
  { id: 'shi', hanzi: '是', pinyin: 'shì', meaning: 'Là / đúng', topic: 'chao-hoi', icon: 'check' },
  { id: 'bu', hanzi: '不', pinyin: 'bù', meaning: 'Không', topic: 'chao-hoi', icon: 'cross' },
  { id: 'wo', hanzi: '我', pinyin: 'wǒ', meaning: 'Tôi', topic: 'chao-hoi', icon: 'person' },
  { id: 'ni', hanzi: '你', pinyin: 'nǐ', meaning: 'Bạn', topic: 'chao-hoi', icon: 'person2' },

  // --- Số đếm ---
  { id: 'yi', hanzi: '一', pinyin: 'yī', meaning: 'Một (1)', topic: 'so-dem', icon: 'num1' },
  { id: 'er', hanzi: '二', pinyin: 'èr', meaning: 'Hai (2)', topic: 'so-dem', icon: 'num2' },
  { id: 'san', hanzi: '三', pinyin: 'sān', meaning: 'Ba (3)', topic: 'so-dem', icon: 'num3' },
  { id: 'si', hanzi: '四', pinyin: 'sì', meaning: 'Bốn (4)', topic: 'so-dem', icon: 'num4' },
  { id: 'wu', hanzi: '五', pinyin: 'wǔ', meaning: 'Năm (5)', topic: 'so-dem', icon: 'num5' },
  { id: 'liu', hanzi: '六', pinyin: 'liù', meaning: 'Sáu (6)', topic: 'so-dem', icon: 'num6' },
  { id: 'qi', hanzi: '七', pinyin: 'qī', meaning: 'Bảy (7)', topic: 'so-dem', icon: 'num7' },
  { id: 'ba', hanzi: '八', pinyin: 'bā', meaning: 'Tám (8)', topic: 'so-dem', icon: 'num8' },
  { id: 'jiu', hanzi: '九', pinyin: 'jiǔ', meaning: 'Chín (9)', topic: 'so-dem', icon: 'num9' },
  { id: 'shi10', hanzi: '十', pinyin: 'shí', meaning: 'Mười (10)', topic: 'so-dem', icon: 'num10' },

  // --- Gia đình ---
  { id: 'ba-ba', hanzi: '爸爸', pinyin: 'bà ba', meaning: 'Bố', topic: 'gia-dinh', icon: 'father' },
  { id: 'ma-ma', hanzi: '妈妈', pinyin: 'mā ma', meaning: 'Mẹ', topic: 'gia-dinh', icon: 'mother' },
  { id: 'ge-ge', hanzi: '哥哥', pinyin: 'gē ge', meaning: 'Anh trai', topic: 'gia-dinh', icon: 'brother' },
  { id: 'jie-jie', hanzi: '姐姐', pinyin: 'jiě jie', meaning: 'Chị gái', topic: 'gia-dinh', icon: 'sister' },
  { id: 'di-di', hanzi: '弟弟', pinyin: 'dì di', meaning: 'Em trai', topic: 'gia-dinh', icon: 'boy' },
  { id: 'mei-mei', hanzi: '妹妹', pinyin: 'mèi mei', meaning: 'Em gái', topic: 'gia-dinh', icon: 'girl' },
  { id: 'ye-ye', hanzi: '爷爷', pinyin: 'yé ye', meaning: 'Ông nội', topic: 'gia-dinh', icon: 'grandpa' },
  { id: 'nai-nai', hanzi: '奶奶', pinyin: 'nǎi nai', meaning: 'Bà nội', topic: 'gia-dinh', icon: 'grandma' },
  { id: 'peng-you', hanzi: '朋友', pinyin: 'péng you', meaning: 'Bạn bè', topic: 'gia-dinh', icon: 'friends' },
  { id: 'jia', hanzi: '家', pinyin: 'jiā', meaning: 'Nhà / gia đình', topic: 'gia-dinh', icon: 'house' },

  // --- Cơ thể ---
  { id: 'tou', hanzi: '头', pinyin: 'tóu', meaning: 'Đầu', topic: 'co-the', icon: 'head' },
  { id: 'yan-jing', hanzi: '眼睛', pinyin: 'yǎn jing', meaning: 'Mắt', topic: 'co-the', icon: 'eye' },
  { id: 'er-duo', hanzi: '耳朵', pinyin: 'ěr duo', meaning: 'Tai', topic: 'co-the', icon: 'ear' },
  { id: 'bi-zi', hanzi: '鼻子', pinyin: 'bí zi', meaning: 'Mũi', topic: 'co-the', icon: 'nose' },
  { id: 'zui', hanzi: '嘴', pinyin: 'zuǐ', meaning: 'Miệng', topic: 'co-the', icon: 'mouth' },
  { id: 'shou', hanzi: '手', pinyin: 'shǒu', meaning: 'Tay', topic: 'co-the', icon: 'hand' },
  { id: 'jiao', hanzi: '脚', pinyin: 'jiǎo', meaning: 'Chân (bàn chân)', topic: 'co-the', icon: 'foot' },
  { id: 'tou-fa', hanzi: '头发', pinyin: 'tóu fa', meaning: 'Tóc', topic: 'co-the', icon: 'hair' },
  { id: 'xin', hanzi: '心', pinyin: 'xīn', meaning: 'Tim / lòng', topic: 'co-the', icon: 'heart' },
  { id: 'shen-ti', hanzi: '身体', pinyin: 'shēn tǐ', meaning: 'Cơ thể', topic: 'co-the', icon: 'body' },

  // --- Màu sắc ---
  { id: 'hong-se', hanzi: '红色', pinyin: 'hóng sè', meaning: 'Màu đỏ', topic: 'mau-sac', icon: 'colorRed' },
  { id: 'lan-se', hanzi: '蓝色', pinyin: 'lán sè', meaning: 'Màu xanh dương', topic: 'mau-sac', icon: 'colorBlue' },
  { id: 'lv-se', hanzi: '绿色', pinyin: 'lǜ sè', meaning: 'Màu xanh lá', topic: 'mau-sac', icon: 'colorGreen' },
  { id: 'huang-se', hanzi: '黄色', pinyin: 'huáng sè', meaning: 'Màu vàng', topic: 'mau-sac', icon: 'colorYellow' },
  { id: 'bai-se', hanzi: '白色', pinyin: 'bái sè', meaning: 'Màu trắng', topic: 'mau-sac', icon: 'colorWhite' },
  { id: 'hei-se', hanzi: '黑色', pinyin: 'hēi sè', meaning: 'Màu đen', topic: 'mau-sac', icon: 'colorBlack' },
  { id: 'fen-se', hanzi: '粉色', pinyin: 'fěn sè', meaning: 'Màu hồng', topic: 'mau-sac', icon: 'colorPink' },
  { id: 'zi-se', hanzi: '紫色', pinyin: 'zǐ sè', meaning: 'Màu tím', topic: 'mau-sac', icon: 'colorPurple' },
  { id: 'cheng-se', hanzi: '橙色', pinyin: 'chéng sè', meaning: 'Màu cam', topic: 'mau-sac', icon: 'colorOrange' },
  { id: 'hui-se', hanzi: '灰色', pinyin: 'huī sè', meaning: 'Màu xám', topic: 'mau-sac', icon: 'colorGray' },

  // --- Đồ ăn & uống ---
  { id: 'shui', hanzi: '水', pinyin: 'shuǐ', meaning: 'Nước', topic: 'do-an', icon: 'water' },
  { id: 'mi-fan', hanzi: '米饭', pinyin: 'mǐ fàn', meaning: 'Cơm', topic: 'do-an', icon: 'rice' },
  { id: 'mian-bao', hanzi: '面包', pinyin: 'miàn bāo', meaning: 'Bánh mì', topic: 'do-an', icon: 'bread' },
  { id: 'niu-nai', hanzi: '牛奶', pinyin: 'niú nǎi', meaning: 'Sữa bò', topic: 'do-an', icon: 'milk' },
  { id: 'ping-guo', hanzi: '苹果', pinyin: 'píng guǒ', meaning: 'Táo', topic: 'do-an', icon: 'apple' },
  { id: 'xiang-jiao', hanzi: '香蕉', pinyin: 'xiāng jiāo', meaning: 'Chuối', topic: 'do-an', icon: 'banana' },
  { id: 'cha', hanzi: '茶', pinyin: 'chá', meaning: 'Trà', topic: 'do-an', icon: 'tea' },
  { id: 'ji-dan', hanzi: '鸡蛋', pinyin: 'jī dàn', meaning: 'Trứng gà', topic: 'do-an', icon: 'egg' },
  { id: 'yu', hanzi: '鱼', pinyin: 'yú', meaning: 'Cá', topic: 'do-an', icon: 'fish' },
  { id: 'rou', hanzi: '肉', pinyin: 'ròu', meaning: 'Thịt', topic: 'do-an', icon: 'meat' },

  // --- Động vật ---
  { id: 'gou', hanzi: '狗', pinyin: 'gǒu', meaning: 'Chó', topic: 'dong-vat', icon: 'dog' },
  { id: 'mao', hanzi: '猫', pinyin: 'māo', meaning: 'Mèo', topic: 'dong-vat', icon: 'cat' },
  { id: 'niao', hanzi: '鸟', pinyin: 'niǎo', meaning: 'Chim', topic: 'dong-vat', icon: 'bird' },
  { id: 'ma', hanzi: '马', pinyin: 'mǎ', meaning: 'Ngựa', topic: 'dong-vat', icon: 'horse' },
  { id: 'niu', hanzi: '牛', pinyin: 'niú', meaning: 'Bò', topic: 'dong-vat', icon: 'cow' },
  { id: 'zhu', hanzi: '猪', pinyin: 'zhū', meaning: 'Lợn (heo)', topic: 'dong-vat', icon: 'pig' },
  { id: 'tu-zi', hanzi: '兔子', pinyin: 'tù zi', meaning: 'Thỏ', topic: 'dong-vat', icon: 'rabbit' },
  { id: 'lao-hu', hanzi: '老虎', pinyin: 'lǎo hǔ', meaning: 'Hổ', topic: 'dong-vat', icon: 'tiger' },
  { id: 'xiong-mao', hanzi: '熊猫', pinyin: 'xióng māo', meaning: 'Gấu trúc', topic: 'dong-vat', icon: 'panda' },
  { id: 'hou-zi', hanzi: '猴子', pinyin: 'hóu zi', meaning: 'Khỉ', topic: 'dong-vat', icon: 'monkey' },

  // --- Thiên nhiên & thời tiết ---
  { id: 'tai-yang', hanzi: '太阳', pinyin: 'tài yáng', meaning: 'Mặt trời', topic: 'thien-nhien', icon: 'sun' },
  { id: 'yue-liang', hanzi: '月亮', pinyin: 'yuè liang', meaning: 'Mặt trăng', topic: 'thien-nhien', icon: 'moon' },
  { id: 'xing-xing', hanzi: '星星', pinyin: 'xīng xing', meaning: 'Ngôi sao', topic: 'thien-nhien', icon: 'star' },
  { id: 'yu-rain', hanzi: '雨', pinyin: 'yǔ', meaning: 'Mưa', topic: 'thien-nhien', icon: 'rain' },
  { id: 'xue', hanzi: '雪', pinyin: 'xuě', meaning: 'Tuyết', topic: 'thien-nhien', icon: 'snow' },
  { id: 'feng', hanzi: '风', pinyin: 'fēng', meaning: 'Gió', topic: 'thien-nhien', icon: 'wind' },
  { id: 'yun', hanzi: '云', pinyin: 'yún', meaning: 'Mây', topic: 'thien-nhien', icon: 'cloud' },
  { id: 'shu', hanzi: '树', pinyin: 'shù', meaning: 'Cây', topic: 'thien-nhien', icon: 'tree' },
  { id: 'hua', hanzi: '花', pinyin: 'huā', meaning: 'Hoa', topic: 'thien-nhien', icon: 'flower' },
  { id: 'shan', hanzi: '山', pinyin: 'shān', meaning: 'Núi', topic: 'thien-nhien', icon: 'mountain' },

  // --- Đồ vật hằng ngày ---
  { id: 'shu-book', hanzi: '书', pinyin: 'shū', meaning: 'Sách', topic: 'do-vat', icon: 'book' },
  { id: 'bi', hanzi: '笔', pinyin: 'bǐ', meaning: 'Bút', topic: 'do-vat', icon: 'pen' },
  { id: 'dian-hua', hanzi: '电话', pinyin: 'diàn huà', meaning: 'Điện thoại', topic: 'do-vat', icon: 'phone' },
  { id: 'dian-nao', hanzi: '电脑', pinyin: 'diàn nǎo', meaning: 'Máy tính', topic: 'do-vat', icon: 'computer' },
  { id: 'zhuo-zi', hanzi: '桌子', pinyin: 'zhuō zi', meaning: 'Bàn', topic: 'do-vat', icon: 'table' },
  { id: 'yi-zi', hanzi: '椅子', pinyin: 'yǐ zi', meaning: 'Ghế', topic: 'do-vat', icon: 'chair' },
  { id: 'men', hanzi: '门', pinyin: 'mén', meaning: 'Cửa', topic: 'do-vat', icon: 'door' },
  { id: 'chuang-hu', hanzi: '窗户', pinyin: 'chuāng hu', meaning: 'Cửa sổ', topic: 'do-vat', icon: 'window' },
  { id: 'yao-shi', hanzi: '钥匙', pinyin: 'yào shi', meaning: 'Chìa khóa', topic: 'do-vat', icon: 'key' },
  { id: 'yu-san', hanzi: '雨伞', pinyin: 'yǔ sǎn', meaning: 'Ô (dù)', topic: 'do-vat', icon: 'umbrella' },

  // --- Hành động ---
  { id: 'chi', hanzi: '吃', pinyin: 'chī', meaning: 'Ăn', topic: 'hanh-dong', icon: 'eat' },
  { id: 'he', hanzi: '喝', pinyin: 'hē', meaning: 'Uống', topic: 'hanh-dong', icon: 'drink' },
  { id: 'kan', hanzi: '看', pinyin: 'kàn', meaning: 'Nhìn / xem', topic: 'hanh-dong', icon: 'look' },
  { id: 'ting', hanzi: '听', pinyin: 'tīng', meaning: 'Nghe', topic: 'hanh-dong', icon: 'listen' },
  { id: 'shuo', hanzi: '说', pinyin: 'shuō', meaning: 'Nói', topic: 'hanh-dong', icon: 'speak' },
  { id: 'xie', hanzi: '写', pinyin: 'xiě', meaning: 'Viết', topic: 'hanh-dong', icon: 'write' },
  { id: 'du', hanzi: '读', pinyin: 'dú', meaning: 'Đọc', topic: 'hanh-dong', icon: 'read' },
  { id: 'zou', hanzi: '走', pinyin: 'zǒu', meaning: 'Đi bộ', topic: 'hanh-dong', icon: 'walk' },
  { id: 'pao', hanzi: '跑', pinyin: 'pǎo', meaning: 'Chạy', topic: 'hanh-dong', icon: 'run' },
  { id: 'shui-jiao', hanzi: '睡觉', pinyin: 'shuì jiào', meaning: 'Ngủ', topic: 'hanh-dong', icon: 'sleep' },

  // --- Thời gian ---
  { id: 'jin-tian', hanzi: '今天', pinyin: 'jīn tiān', meaning: 'Hôm nay', topic: 'thoi-gian', icon: 'today' },
  { id: 'ming-tian', hanzi: '明天', pinyin: 'míng tiān', meaning: 'Ngày mai', topic: 'thoi-gian', icon: 'tomorrow' },
  { id: 'zuo-tian', hanzi: '昨天', pinyin: 'zuó tiān', meaning: 'Hôm qua', topic: 'thoi-gian', icon: 'yesterday' },
  { id: 'zao-shang', hanzi: '早上', pinyin: 'zǎo shang', meaning: 'Buổi sáng', topic: 'thoi-gian', icon: 'morning' },
  { id: 'wan-shang', hanzi: '晚上', pinyin: 'wǎn shang', meaning: 'Buổi tối', topic: 'thoi-gian', icon: 'evening' },
  { id: 'xian-zai', hanzi: '现在', pinyin: 'xiàn zài', meaning: 'Bây giờ', topic: 'thoi-gian', icon: 'nowClock' },
  { id: 'nian', hanzi: '年', pinyin: 'nián', meaning: 'Năm', topic: 'thoi-gian', icon: 'yearCal' },
  { id: 'yue', hanzi: '月', pinyin: 'yuè', meaning: 'Tháng', topic: 'thoi-gian', icon: 'monthCal' },
  { id: 'xing-qi', hanzi: '星期', pinyin: 'xīng qī', meaning: 'Tuần / thứ', topic: 'thoi-gian', icon: 'weekCal' },
  { id: 'dian', hanzi: '点', pinyin: 'diǎn', meaning: 'Giờ (chấm giờ)', topic: 'thoi-gian', icon: 'clock' },

  // --- Trường học ---
  { id: 'lao-shi', hanzi: '老师', pinyin: 'lǎo shī', meaning: 'Giáo viên', topic: 'truong-hoc', icon: 'teacher' },
  { id: 'xue-sheng', hanzi: '学生', pinyin: 'xué sheng', meaning: 'Học sinh', topic: 'truong-hoc', icon: 'student' },
  { id: 'xue-xiao', hanzi: '学校', pinyin: 'xué xiào', meaning: 'Trường học', topic: 'truong-hoc', icon: 'school' },
  { id: 'han-yu', hanzi: '汉语', pinyin: 'hàn yǔ', meaning: 'Tiếng Hán', topic: 'truong-hoc', icon: 'hanyu' },
  { id: 'yue-nan', hanzi: '越南', pinyin: 'yuè nán', meaning: 'Việt Nam', topic: 'truong-hoc', icon: 'vietnam' },
  { id: 'zhong-guo', hanzi: '中国', pinyin: 'zhōng guó', meaning: 'Trung Quốc', topic: 'truong-hoc', icon: 'china' },
  { id: 'ke', hanzi: '课', pinyin: 'kè', meaning: 'Bài học', topic: 'truong-hoc', icon: 'lesson' },
  { id: 'zuo-ye', hanzi: '作业', pinyin: 'zuò yè', meaning: 'Bài tập', topic: 'truong-hoc', icon: 'homework' },
  { id: 'wen-ti', hanzi: '问题', pinyin: 'wèn tí', meaning: 'Câu hỏi / vấn đề', topic: 'truong-hoc', icon: 'question' },
  { id: 'kao-shi', hanzi: '考试', pinyin: 'kǎo shì', meaning: 'Kỳ thi', topic: 'truong-hoc', icon: 'exam' },

  // --- Giao thông ---
  { id: 'che', hanzi: '车', pinyin: 'chē', meaning: 'Xe (ô tô)', topic: 'giao-thong', icon: 'car' },
  { id: 'zi-xing-che', hanzi: '自行车', pinyin: 'zì xíng chē', meaning: 'Xe đạp', topic: 'giao-thong', icon: 'bicycle' },
  { id: 'gong-gong-qi-che', hanzi: '公共汽车', pinyin: 'gōng gòng qì chē', meaning: 'Xe buýt', topic: 'giao-thong', icon: 'bus' },
  { id: 'fei-ji', hanzi: '飞机', pinyin: 'fēi jī', meaning: 'Máy bay', topic: 'giao-thong', icon: 'airplane' },
  { id: 'huo-che', hanzi: '火车', pinyin: 'huǒ chē', meaning: 'Tàu hỏa', topic: 'giao-thong', icon: 'train' },
  { id: 'chuan', hanzi: '船', pinyin: 'chuán', meaning: 'Thuyền', topic: 'giao-thong', icon: 'boat' },
  { id: 'lu', hanzi: '路', pinyin: 'lù', meaning: 'Đường', topic: 'giao-thong', icon: 'road' },
  { id: 'qiao', hanzi: '桥', pinyin: 'qiáo', meaning: 'Cầu', topic: 'giao-thong', icon: 'bridge' },
  { id: 'si-ji', hanzi: '司机', pinyin: 'sī jī', meaning: 'Tài xế', topic: 'giao-thong', icon: 'driver' },
  { id: 'piao', hanzi: '票', pinyin: 'piào', meaning: 'Vé', topic: 'giao-thong', icon: 'ticket' },

  // --- Nghề nghiệp ---
  { id: 'yi-sheng', hanzi: '医生', pinyin: 'yī shēng', meaning: 'Bác sĩ', topic: 'nghe-nghiep', icon: 'doctor' },
  { id: 'hu-shi', hanzi: '护士', pinyin: 'hù shi', meaning: 'Y tá', topic: 'nghe-nghiep', icon: 'nurse' },
  { id: 'jing-cha', hanzi: '警察', pinyin: 'jǐng chá', meaning: 'Cảnh sát', topic: 'nghe-nghiep', icon: 'police' },
  { id: 'nong-min', hanzi: '农民', pinyin: 'nóng mín', meaning: 'Nông dân', topic: 'nghe-nghiep', icon: 'farmer' },
  { id: 'gong-ren', hanzi: '工人', pinyin: 'gōng rén', meaning: 'Công nhân', topic: 'nghe-nghiep', icon: 'worker' },
  { id: 'chu-shi', hanzi: '厨师', pinyin: 'chú shī', meaning: 'Đầu bếp', topic: 'nghe-nghiep', icon: 'cook' },
  { id: 'hua-jia', hanzi: '画家', pinyin: 'huà jiā', meaning: 'Họa sĩ', topic: 'nghe-nghiep', icon: 'painter' },
  { id: 'ge-shou', hanzi: '歌手', pinyin: 'gē shǒu', meaning: 'Ca sĩ', topic: 'nghe-nghiep', icon: 'singer' },
  { id: 'shang-ren', hanzi: '商人', pinyin: 'shāng rén', meaning: 'Thương nhân', topic: 'nghe-nghiep', icon: 'merchant' },
  { id: 'zuo-jia', hanzi: '作家', pinyin: 'zuò jiā', meaning: 'Nhà văn', topic: 'nghe-nghiep', icon: 'writer' },

  // --- Nhà ở & phòng ---
  { id: 'fang-jian', hanzi: '房间', pinyin: 'fáng jiān', meaning: 'Phòng', topic: 'nha-o', icon: 'room' },
  { id: 'chu-fang', hanzi: '厨房', pinyin: 'chú fáng', meaning: 'Nhà bếp', topic: 'nha-o', icon: 'kitchen' },
  { id: 'ke-ting', hanzi: '客厅', pinyin: 'kè tīng', meaning: 'Phòng khách', topic: 'nha-o', icon: 'livingRoom' },
  { id: 'wo-shi', hanzi: '卧室', pinyin: 'wò shì', meaning: 'Phòng ngủ', topic: 'nha-o', icon: 'bedroom' },
  { id: 'chuang', hanzi: '床', pinyin: 'chuáng', meaning: 'Giường', topic: 'nha-o', icon: 'bed' },
  { id: 'deng', hanzi: '灯', pinyin: 'dēng', meaning: 'Đèn', topic: 'nha-o', icon: 'lamp' },
  { id: 'qiang', hanzi: '墙', pinyin: 'qiáng', meaning: 'Tường', topic: 'nha-o', icon: 'wall' },
  { id: 'lou', hanzi: '楼', pinyin: 'lóu', meaning: 'Tòa nhà / lầu', topic: 'nha-o', icon: 'building' },
  { id: 'yuan-zi', hanzi: '院子', pinyin: 'yuàn zi', meaning: 'Sân', topic: 'nha-o', icon: 'yard' },
  { id: 'wei-sheng-jian', hanzi: '卫生间', pinyin: 'wèi shēng jiān', meaning: 'Nhà vệ sinh', topic: 'nha-o', icon: 'bathroom' },

  // --- Quần áo ---
  { id: 'yi-fu', hanzi: '衣服', pinyin: 'yī fu', meaning: 'Quần áo', topic: 'quan-ao', icon: 'clothes' },
  { id: 'ku-zi', hanzi: '裤子', pinyin: 'kù zi', meaning: 'Quần', topic: 'quan-ao', icon: 'pants' },
  { id: 'qun-zi', hanzi: '裙子', pinyin: 'qún zi', meaning: 'Váy', topic: 'quan-ao', icon: 'skirt' },
  { id: 'xie-shoe', hanzi: '鞋', pinyin: 'xié', meaning: 'Giày', topic: 'quan-ao', icon: 'shoes' },
  { id: 'mao-zi', hanzi: '帽子', pinyin: 'mào zi', meaning: 'Mũ', topic: 'quan-ao', icon: 'hat' },
  { id: 'wa-zi', hanzi: '袜子', pinyin: 'wà zi', meaning: 'Tất (vớ)', topic: 'quan-ao', icon: 'socks' },
  { id: 'yan-jing-glasses', hanzi: '眼镜', pinyin: 'yǎn jìng', meaning: 'Kính mắt', topic: 'quan-ao', icon: 'glasses' },
  { id: 'bao', hanzi: '包', pinyin: 'bāo', meaning: 'Túi xách', topic: 'quan-ao', icon: 'bag' },
  { id: 'shou-biao', hanzi: '手表', pinyin: 'shǒu biǎo', meaning: 'Đồng hồ đeo tay', topic: 'quan-ao', icon: 'watch' },
  { id: 'wai-tao', hanzi: '外套', pinyin: 'wài tào', meaning: 'Áo khoác', topic: 'quan-ao', icon: 'coat' },
];

// Gợi nhớ tượng hình: một câu ngắn nối hình vẽ với chữ Hán (tự soạn).
const HINTS = {
  'ni-hao': 'Chữ 好 = 女 (người phụ nữ) + 子 (đứa trẻ): mẹ ôm con là "tốt, chào thân thiện" — 你好. Nhớ: mẹ (女) ôm con (子) là "tốt".',
  'xie-xie': 'Trái tim đập nhịp thay lời cảm ơn. Chữ 心 là quả tim cong với ba chấm nhịp; 谢谢 có bộ 言 (lời nói) — nói lời cảm ơn từ tim.',
  'zai-jian': 'Vẫy tay tạm biệt. Chữ 见 là người quay đầu nhìn lại — hẹn "gặp lại" 再见. Khung nét sau là chữ 好 trong lời chào.',
  'qing': 'Bàn tay mở mời khách. Chữ 请 có bộ 言 (lời nói) + 青 — lời mời lịch sự "xin mời, làm ơn". Khung nét là chữ 手 (bàn tay).',
  'dui-bu-qi': 'Cúi người xin lỗi. Chữ 对 = 又 (bàn tay) + 寸 — tự nhận phần sai về mình: 对不起.',
  'mei-guan-xi': 'Mặt cười hiền: không sao đâu. Chữ 没 có bộ 氵 (nước) — chuyện buồn trôi như nước: 没关系.',
  'shi': 'Dấu tích xanh: đúng rồi. Chữ 是 = 日 (mặt trời) trên 正 (ngay thẳng) — sáng rõ, đúng đắn.',
  'bu': 'Dấu X đỏ: không. Chữ 不 gồm nét ngang trên, nét sổ và hai chấm hai bên — như người lắc đầu nói không.',
  'wo': 'Chỉ tay vào ngực mình: tôi. Chữ 我 có nét sổ móc giữa như người cầm giáo giữ mình — "tôi" 我.',
  'ni': 'Chỉ tay về phía bạn. Chữ 你 có bộ 亻 (người đứng bên trái) — người đối diện là "bạn" 你.',
  'yi': 'Một nét ngang duy nhất — chữ 一 chính là một nét.',
  'er': 'Hai nét ngang, nét dưới dài hơn — chữ 二.',
  'san': 'Ba nét ngang chồng nhau — chữ 三.',
  'si': 'Chữ 四 là khung vuông ôm nét cong bên trong, kèm 4 chấm đếm trên bảng.',
  'wu': 'Chữ 五: nét ngang trên, nét sổ xuống rồi gấp ngang đáy — như số 5 viết tay, kèm 5 chấm.',
  'liu': 'Chữ 六: chấm trên, nét ngang, hai nét phẩy chụm xuống — kèm 6 chấm đếm.',
  'qi': 'Chữ 七: nét ngang bị nét sổ móc cắt qua — kèm 7 chấm đếm.',
  'ba': 'Chữ 八 là hai nét phẩy tách ra hai phía như hai chân bước — kèm 8 chấm đếm.',
  'jiu': 'Chữ 九: nét cong trên ôm nét sổ móc dưới — kèm 9 chấm đếm.',
  'shi10': 'Hai nét bắt chéo thành chữ thập — chữ 十 là mười.',
  'ba-ba': 'Bố đeo kính, có ria. Chữ 爸 = 父 (bố: hai nét phẩy trên) + 巴. Nhớ: hai nét phẩy trên đầu chữ 父 như hai tay bố che chở.',
  'ma-ma': 'Mẹ búi tóc, đeo tạp dề. Chữ 妈 = 女 (phụ nữ) + 马 (ngựa đọc "ma") — mẹ là người phụ nữ trong nhà.',
  'ge-ge': 'Anh trai đội mũ, giơ tay chào. Chữ 哥 gồm hai chữ 可 chồng nhau — anh cả đứng trên, che chở em dưới.',
  'jie-jie': 'Chị gái tóc dài, cài hoa. Chữ 姐 = 女 (phụ nữ) + 且 — chị là người con gái lớn trong nhà.',
  'di-di': 'Em trai nhỏ, ôm quả bóng. Chữ 弟 có nét sổ móc xuyên qua các nét ngang — em nhỏ đi theo sau anh chị.',
  'mei-mei': 'Em gái nhỏ, hai bím tóc thắt nơ đỏ. Chữ 妹 = 女 (phụ nữ) + 未 (chưa lớn) — cô bé chưa trưởng thành.',
  'ye-ye': 'Ông tóc bạc, râu dài, chống gậy. Chữ 爷 = 父 (bố) + 卩 — bố của bố là ông.',
  'nai-nai': 'Bà tóc bạc búi cao, đeo kính. Chữ 奶 = 女 (phụ nữ) + 乃 — bà là người phụ nữ lớn tuổi nhất nhà.',
  'peng-you': 'Hai người khoác vai nhau. Chữ 友 là hai bàn tay nắm lại — bạn bè 朋友.',
  'jia': 'Mái nhà che con lợn bên trong. Chữ 家 = mái nhà 宀 ở trên + con lợn 豕 ở dưới — xưa nhà nào có lợn là ấm no.',
  'tou': 'Cái đầu tròn có tóc, mắt, miệng. Chữ 头 có hai chấm trên chữ 大 (người dang tay) — phần trên cùng của người là đầu.',
  'yan-jing': 'Con mắt hình lá, tròng xanh. Chữ 目 là con mắt đứng: khung dọc với hai nét ngang bên trong. Nhớ: mắt đứng có hai nét ngang là tròng mắt.',
  'er-duo': 'Cái tai nghe sóng âm. Chữ 耳 là cái tai: khung với các nét ngang như vành tai. Nhớ: các nét ngang trong chữ 耳 là vành tai.',
  'bi-zi': 'Cái mũi ngửi mùi thơm. Chữ 鼻 có chữ 自 (tự mình) ở trên — người xưa chỉ vào mũi khi nói "tôi".',
  'zui': 'Cái miệng mở, thấy răng và lưỡi. Chữ 口 là miệng mở hình vuông. Nhớ: miệng há ra thành hình vuông là chữ 口.',
  'shou': 'Bàn tay xòe năm ngón. Chữ 手: nét phẩy trên, hai nét ngang là ngón tay, nét sổ móc là cổ tay.',
  'jiao': 'Bàn chân có ngón. Chữ 脚 có bộ 月 (thân thể) — chân là phần dưới cùng của cơ thể. Nhớ: chữ 足 là bàn chân đặt trên mặt đất.',
  'tou-fa': 'Mái tóc dài buông xuống. Chữ 发 có nét phẩy buông như sợi tóc bay — 头发.',
  'xin': 'Trái tim đập nhịp. Chữ 心 là quả tim cong ôm ba chấm nhịp đập. Nhớ: nét cong dài là thành tim, ba chấm là nhịp đập.',
  'shen-ti': 'Người dang tay dang chân. Chữ 大 là người dang hai tay, hai chân. Nhớ: người dang tay chân chính là chữ 大 trong 身体 (cơ thể).',
  'hong-se': 'Vệt sơn đỏ tươi. Chữ 红 có bộ 纟 (sợi tơ) + 工 — tơ nhuộm đỏ là màu đỏ 红色.',
  'lan-se': 'Vệt sơn xanh dương. Chữ 蓝 có bộ 艹 (cỏ) ở trên — cây chàm cho màu xanh dương 蓝色.',
  'lv-se': 'Vệt sơn xanh lá. Chữ 绿 có bộ 纟 (sợi tơ) — tơ nhuộm xanh lá 绿色.',
  'huang-se': 'Vệt sơn vàng. Chữ 黄 có khung 日 ở giữa — vàng như nắng 黄色.',
  'bai-se': 'Vệt sơn trắng. Chữ 白 là mặt trời 日 thêm nét phẩy trên — sáng trắng 白色.',
  'hei-se': 'Vệt sơn đen. Chữ 黑 có bốn chấm lửa 灬 ở dưới — bị khói hun đen 黑色.',
  'fen-se': 'Vệt sơn hồng phấn. Chữ 粉 có bộ 米 (gạo) + 分 — bột gạo trắng hồng 粉色.',
  'zi-se': 'Vệt sơn tím. Chữ 紫 có bộ 糸 (sợi tơ) ở dưới — tơ nhuộm tím 紫色.',
  'cheng-se': 'Vệt sơn cam. Chữ 橙 có bộ 木 (cây) bên trái — quả cam trên cây 橙色.',
  'hui-se': 'Vệt sơn xám. Chữ 灰 là mái nhà 厂 che ngọn lửa 火 — tro tàn màu xám 灰色.',
  'shui': 'Dòng nước chảy ở giữa, tia nước bắn hai bên. Chữ 水: nét sổ giữa là dòng chảy, bốn nét hai bên là tia nước — hình chính là chữ 水.',
  'mi-fan': 'Bát cơm trắng bốc khói, gắp bằng đũa. Chữ 米 là hạt gạo: nét ngang, nét sổ và bốn chấm gạo bắn ra.',
  'mian-bao': 'Ổ bánh mì vàng nâu. Chữ 面 là khuôn mặt có khung và nét ngang — bột mì làm bánh 面包.',
  'niu-nai': 'Chai sữa có hình bò đốm. Chữ 牛 là con bò: nét sổ xuyên hai nét ngang như đầu bò có sừng.',
  'ping-guo': 'Quả táo đỏ còn lá. Chữ 果 = 日 (quả tròn) trên 木 (cây) — quả trên cây là 苹果.',
  'xiang-jiao': 'Quả chuối cong vàng. Chữ 香 = 禾 (lúa) trên 日 — lúa chín thơm là 香蕉.',
  'cha': 'Tách trà nóng có lá trà. Chữ 茶 có bộ 艹 (cỏ lá) ở trên, người 人 ở giữa, cây 木 ở dưới — lá trên cây hái pha trà.',
  'ji-dan': 'Quả trứng nứt lộ lòng đỏ. Chữ 鸡 có bộ 鸟 (chim) bên phải — trứng của gà 鸡蛋.',
  'yu': 'Con cá bơi, thổi bong bóng. Chữ 鱼: trên là đầu cá, giữa là thân 田, dưới là đuôi nét ngang.',
  'rou': 'Đùi thịt có xương. Chữ 肉 là khung thịt ôm hai nét cong bên trong như thớ thịt.',
  'gou': 'Chó vẫy đuôi, thè lưỡi. Chữ 狗 có bộ 犭 (thú) bên trái — chó là loài thú 狗.',
  'mao': 'Mèo ngồi, đuôi cong, râu dài. Chữ 猫 có bộ 犭 (thú) + 苗 (mầm cây đọc "miao" như tiếng mèo kêu).',
  'niao': 'Chim đậu trên cành. Chữ 鸟: mỏ trên, thân có khung 目, đuôi nét ngang dưới — hình chim nghiêng.',
  'ma': 'Ngựa bờm đen đứng bốn chân. Chữ 马: nét gấp trên là đầu ngựa, nét sổ móc là thân, nét ngang dưới là chân.',
  'niu': 'Bò đốm có sừng, bầu sữa. Chữ 牛: nét sổ xuyên qua hai nét ngang — đầu bò nhìn thẳng, sừng hai bên.',
  'zhu': 'Lợn hồng, đuôi xoăn. Chữ 猪 có bộ 犭 (thú) bên trái — lợn là loài thú nuôi 猪.',
  'tu-zi': 'Thỏ tai dài, răng cửa to. Chữ 兔 có chấm cuối như đuôi thỏ ngắn — 兔子.',
  'lao-hu': 'Hổ vằn đen trên lông cam. Chữ 虎 có bộ 虍 (vằn hổ) ở trên — da hổ có vằn 老虎.',
  'xiong-mao': 'Gấu trúc ôm cây tre. Chữ 熊 có bốn chấm lửa 灬 ở dưới — gấu trúc 熊猫 ăn tre.',
  'hou-zi': 'Khỉ đuôi dài cầm chuối. Chữ 猴 có bộ 犭 (thú) bên trái — khỉ là loài thú leo trèo 猴子.',
  'tai-yang': 'Mặt trời tròn có chấm ở giữa. Chữ 日 là mặt trời hình chữ nhật với nét ngang giữa. Nhớ: nét ngang giữa là tâm mặt trời.',
  'yue-liang': 'Vầng trăng khuyết bên sao nhỏ. Chữ 月 là trăng khuyết với hai nét ngang bên trong. Nhớ: hai nét ngang là bóng mờ trên mặt trăng.',
  'xing-xing': 'Ngôi sao vàng năm cánh. Chữ 星 = 日 (mặt trời) trên 生 (sinh ra) — sao sinh ra từ ánh sáng.',
  'yu-rain': 'Mây ở trên, giọt mưa rơi xuống. Chữ 雨: nét ngang trên là trời, khung dưới ôm bốn chấm mưa — hình chính là chữ 雨.',
  'xue': 'Bông tuyết sáu cánh rơi trên mặt đất trắng. Chữ 雪 có bộ 雨 (mưa) ở trên — mưa lạnh thành tuyết 雪.',
  'feng': 'Gió cuốn lá bay. Chữ 风 là khung gió ôm nét cong bên trong như luồng gió xoáy.',
  'yun': 'Đám mây trắng mỉm cười, mặt trời ló sau. Chữ 云: nét ngang trên, nét cong dưới như mây trôi.',
  'shu': 'Cây có thân, cành, rễ và quả. Chữ 木 là cái cây: nét sổ là thân, nét ngang là cành, hai nét phẩy là rễ — hình chính là chữ 木.',
  'hua': 'Hoa hồng năm cánh, ong bay tới. Chữ 花 có bộ 艹 (cỏ) ở trên — hoa mọc trên cỏ 花.',
  'shan': 'Ba đỉnh núi nhô lên. Chữ 山: ba nét sổ là ba đỉnh núi, nét ngang đáy là chân núi — hình chính là chữ 山.',
  'shu-book': 'Cuốn sách mở, đánh dấu trang đỏ. Chữ 书 có nét sổ móc như gáy sách — 书.',
  'bi': 'Bút chì viết trên giấy. Chữ 笔 = 竹 (tre) ở trên + 毛 (lông) ở dưới — bút lông cán tre ngày xưa.',
  'dian-hua': 'Điện thoại có bong bóng chat. Chữ 话 có bộ 言 (lời nói) — điện thoại để nói chuyện 电话.',
  'dian-nao': 'Màn hình máy tính vẽ núi và mặt trời. Chữ 电 là tia điện: khung trên, nét sổ móc dưới như chớp — 电脑 chạy bằng điện.',
  'zhuo-zi': 'Cái bàn có sách và quả táo. Chữ 桌 có bộ 木 (gỗ) ở dưới — bàn làm bằng gỗ 桌子.',
  'yi-zi': 'Cái ghế tựa lưng. Chữ 椅 có bộ 木 (gỗ) bên trái — ghế làm bằng gỗ 椅子.',
  'men': 'Cửa hai cánh. Chữ 门 là cánh cửa: chấm trên, nét sổ và nét gấp móc. Nhớ: nét sổ là khung cửa, nét gấp móc là cánh cửa.',
  'chuang-hu': 'Cửa sổ nhìn ra mặt trời và mây. Chữ 窗 có bộ 穴 (lỗ) ở trên — cửa sổ là lỗ trên tường 窗户.',
  'yao-shi': 'Chìa khóa vàng. Chữ 钥 có bộ 钅 (kim loại) bên trái — chìa khóa làm bằng kim loại 钥匙.',
  'yu-san': 'Ô đỏ che mưa. Chữ 伞: người 人 ở trên, chữ thập 十 ở dưới — người cầm ô đứng dưới tán ô.',
  'chi': 'Người gắp cơm ăn bằng đũa. Chữ 吃 có bộ 口 (miệng) bên trái — ăn là đưa vào miệng 吃.',
  'he': 'Người uống nước bằng ống hút. Chữ 喝 có bộ 口 (miệng) bên trái — uống cũng qua miệng 喝.',
  'kan': 'Bàn tay che trên mắt để nhìn xa. Chữ 看 = 手 (tay) trên 目 (mắt) — tay che nắng trên mắt để nhìn.',
  'ting': 'Tai nghe nhạc, sóng âm bay tới. Chữ 听 có bộ 口 (miệng) bên trái — nghe người khác nói 听.',
  'shuo': 'Người nói, bong bóng thoại bay ra. Chữ 说 có bộ 言 (lời nói) bên trái — nói là thốt lời 说.',
  'xie': 'Bút viết chữ trên giấy. Chữ 写 có mái che ở trên — ngồi dưới mái nhà viết chữ 写.',
  'du': 'Đeo kính đọc sách. Chữ 读 có bộ 言 (lời nói) bên trái — đọc thành tiếng 读.',
  'zou': 'Người bước đi trên đường. Chữ 走 có bộ 止 (bàn chân) ở dưới — chân bước đi 走.',
  'pao': 'Người chạy, vệt gió sau lưng. Chữ 跑 có bộ 足 (chân) bên trái — chạy bằng chân 跑.',
  'shui-jiao': 'Nằm ngủ dưới chăn, trăng và chữ Z. Chữ 睡 có bộ 目 (mắt) bên trái — nhắm mắt ngủ 睡觉.',
  'jin-tian': 'Tờ lịch có mặt trời, ô hôm nay khoanh đỏ. Chữ 今 là hôm nay, 天 là ngày/trời — 今天 là ngày này, hôm nay.',
  'ming-tian': 'Mặt trời mọc, mũi tên chỉ sang trang lịch mới. Chữ 明 = 日 (mặt trời) + 月 (mặt trăng): qua một ngày đêm là sang ngày mai 明天.',
  'zuo-tian': 'Mặt trời lặn sau núi, trời cam. Chữ 昨 có bộ 日 (ngày) bên trái — ngày đã qua là hôm qua 昨天.',
  'zao-shang': 'Mặt trời mọc sau đồi, chim hót. Chữ 早 = 日 (mặt trời) ở trên — mặt trời vừa lên là buổi sáng 早上.',
  'wan-shang': 'Trăng sao trên mái nhà, cửa sổ sáng đèn. Chữ 晚 có bộ 日 (ngày) — cuối ngày là buổi tối 晚上.',
  'xian-zai': 'Đồng hồ chỉ giờ này, tia sáng lấp lánh. Chữ 现 có bộ 王 (ngọc) — khoảnh khắc hiện tại là bây giờ 现在.',
  'nian': 'Tờ lịch năm có bông lúa vàng. Chữ 年 là người gánh lúa mùa màng — một vụ lúa là một năm.',
  'yue': 'Tờ lịch tháng có mặt trăng khuyết. Chữ 月 là trăng khuyết — một vòng trăng là một tháng.',
  'xing-qi': 'Lịch tuần bảy ô, một ô có ngôi sao. Chữ 星 = 日 + 生 (ngôi sao), 期 là kỳ hạn — một kỳ sao là một tuần 星期.',
  'dian': 'Đồng hồ báo thức chỉ đúng giờ. Chữ 点 có bốn chấm lửa 灬 ở dưới — chấm giờ trên mặt đồng hồ là 点.',
  'lao-shi': 'Thầy đeo kính cầm thước chỉ bảng. Chữ 师 có bộ 巾 (khăn) — người thầy đội khăn ngày xưa là 老师.',
  'xue-sheng': 'Bạn nhỏ đeo ba lô ôm sách. Chữ 学 có bộ 子 (trẻ em) ở dưới — trẻ em đi học là học sinh 学生.',
  'xue-xiao': 'Tòa nhà trường có cờ bay trên nóc. Chữ 校 có bộ 木 (gỗ) — trường xưa dựng bằng gỗ là 学校.',
  'han-yu': 'Bong bóng thoại có chữ 汉 to. Chữ 汉 có bộ 氵 (nước) — tiếng của người Hán là 汉语.',
  'yue-nan': 'Lá cờ đỏ sao vàng của Việt Nam. Chữ 南 là phương nam — Việt Nam nằm ở phương nam.',
  'zhong-guo': 'Lá cờ đỏ của Trung Quốc. Chữ 中 là ở giữa — Trung Quốc là nước ở giữa.',
  'ke': 'Cuốn sách mở, đồng hồ chỉ giờ học. Chữ 课 có bộ 言 (lời nói) — bài học nghe thầy giảng là 课.',
  'zuo-ye': 'Tờ bài tập có bút và dấu tích xanh. Chữ 作 là làm, 业 là việc — việc phải làm là bài tập 作业.',
  'wen-ti': 'Bong bóng thoại có dấu hỏi lớn. Chữ 问 là bộ 口 (miệng) trong 门 (cửa) — mở miệng hỏi là 问题 (câu hỏi).',
  'kao-shi': 'Tờ bài thi có điểm A khoanh đỏ. Chữ 考 là kiểm tra, 试 là thử — kỳ thi là 考试.',
  'che': 'Chiếc xe ô tô đỏ chạy trên đường. Chữ 车 là chiếc xe nhìn từ trên xuống: khung xe, hai bánh hai bên, nét sổ ở giữa là trục xe — hình chính là chữ 车.',
  'zi-xing-che': 'Xe đạp hai bánh, người đạp đi học. 自行 = tự đi: xe đạp phải tự đạp mới đi được — 自行车.',
  'gong-gong-qi-che': 'Xe buýt dài chở nhiều hành khách. 公共 = công cộng: xe chở nhiều người cùng đi là xe buýt 公共汽车.',
  'fei-ji': 'Máy bay bay trên mây. 飞 = bay, 机 = máy: máy biết bay là máy bay 飞机. Chữ 飞 có nét cong như cánh chim đang bay.',
  'huo-che': 'Đoàn tàu chạy trên ray, đầu tàu phun khói. 火 = lửa: tàu ngày xưa chạy bằng hơi nước đun lửa nên gọi là 火车 (tàu hỏa).',
  'chuan': 'Thuyền buồm trôi trên sóng nước. Chữ 船 có bộ 舟 (thuyền) bên trái — thuyền đi trên nước là 船.',
  'lu': 'Con đường uốn lượn qua đồi, có biển chỉ đường. Chữ 路 có bộ 足 (chân) bên trái — đường là nơi bàn chân đi qua: 路.',
  'qiao': 'Cây cầu cong bắc qua sông. Chữ 桥 có bộ 木 (gỗ) bên trái — cầu ngày xưa làm bằng gỗ bắc qua sông: 桥.',
  'si-ji': 'Tài xế đội mũ ngồi sau vô lăng. 司 = quản lý, 机 = máy: người quản lý chiếc máy (xe) là tài xế 司机.',
  'piao': 'Tờ vé có dấu sao vàng. Chữ 票 có chữ 示 (chỉ cho xem) ở dưới — vé là tờ giấy đưa ra cho người ta xem: 票.',
  'yi-sheng': 'Bác sĩ đeo ống nghe khám bệnh. 医 = chữa bệnh, 生 = người: người chữa bệnh là bác sĩ 医生.',
  'hu-shi': 'Y tá đội mũ trắng cầm khay thuốc. 护 = bảo vệ, chăm sóc: người chăm sóc bệnh nhân là y tá 护士.',
  'jing-cha': 'Cảnh sát đội mũ, đeo huy hiệu sao. 警 = cảnh báo, 察 = xem xét: người giữ trật tự là cảnh sát 警察.',
  'nong-min': 'Nông dân đội nón lá gánh lúa. 农 = ruộng đồng, 民 = người dân: người dân làm ruộng là nông dân 农民.',
  'gong-ren': 'Công nhân đội mũ bảo hộ cầm cờ lê. 工 = việc, 人 = người: người làm việc trong nhà máy là công nhân 工人. Chữ 工 là cây thước của thợ.',
  'chu-shi': 'Đầu bếp đội mũ cao cầm muôi, nồi bốc khói. 厨 = nhà bếp, 师 = thầy: thầy trong bếp là đầu bếp 厨师.',
  'hua-jia': 'Họa sĩ cầm cọ vẽ tranh trên giá vẽ. 画 = vẽ, 家 = chuyên gia: người vẽ tranh là họa sĩ 画家.',
  'ge-shou': 'Ca sĩ cầm micro hát, nốt nhạc bay. 歌 = bài hát, 手 = tay (người giỏi việc): người hát hay là ca sĩ 歌手.',
  'shang-ren': 'Thương nhân đứng bên sạp hàng. 商 = buôn bán, 人 = người: người buôn bán là thương nhân 商人.',
  'zuo-jia': 'Nhà văn ngồi viết sách, bút lông trên tay. 作 = sáng tác, 家 = chuyên gia: người sáng tác sách là nhà văn 作家.',
  'fang-jian': 'Căn phòng có cửa sổ và giường nhỏ. Chữ 房 có bộ 户 (cửa) — căn phòng có cửa ra vào là 房间.',
  'chu-fang': 'Bếp có nồi bốc khói, tủ lạnh bên cạnh. Chữ 厨 là nhà bếp — nơi nấu ăn là 厨房.',
  'ke-ting': 'Phòng khách có ghế sô-pha và ti vi. 客 = khách, 厅 = sảnh: sảnh đón khách là phòng khách 客厅.',
  'wo-shi': 'Phòng ngủ có giường và gối. 卧 = nằm, 室 = phòng: phòng để nằm ngủ là phòng ngủ 卧室.',
  'chuang': 'Cái giường có chăn gối. Chữ 床 là khung giường nhìn nghiêng: mái che ở trên, ván giường ở dưới — 床.',
  'deng': 'Đèn bàn tỏa sáng. Chữ 灯 có bộ 火 (lửa) bên trái — đèn thắp lửa cho sáng là 灯.',
  'qiang': 'Bức tường gạch có bức tranh treo. Chữ 墙 có bộ 土 (đất) bên trái — tường xây bằng đất gạch là 墙.',
  'lou': 'Tòa nhà nhiều tầng có cửa sổ. Chữ 楼 có bộ 木 (gỗ) — nhà lầu ngày xưa dựng bằng gỗ là 楼.',
  'yuan-zi': 'Sân có cây và hàng rào. Chữ 院 có bộ 阝 (đất cao) — khoảnh đất trống trước nhà là sân 院子.',
  'wei-sheng-jian': 'Nhà vệ sinh có bồn rửa tay. 卫生 = vệ sinh, 间 = phòng: phòng vệ sinh là 卫生间.',
  'yi-fu': 'Áo và quần treo trên móc. Chữ 衣 là chiếc áo: nét trên là cổ áo, hai nét phẩy là tay áo — quần áo là 衣服.',
  'ku-zi': 'Cái quần dài hai ống. Chữ 裤 có bộ 衤 (vải) bên trái — quần may bằng vải là 裤子.',
  'qun-zi': 'Váy xòe hồng có nơ. Chữ 裙 có bộ 衤 (vải) — váy may bằng vải là 裙子.',
  'xie-shoe': 'Đôi giày thể thao. Chữ 鞋 có bộ 革 (da) bên trái — giày ngày xưa làm bằng da là 鞋.',
  'mao-zi': 'Mũ lưỡi trai đội trên đầu. Chữ 帽 có bộ 巾 (khăn) — mũ đội trên đầu như khăn quấn là 帽子.',
  'wa-zi': 'Đôi tất sọc. Chữ 袜 có bộ 衤 (vải) — tất may bằng vải là 袜子.',
  'yan-jing-glasses': 'Kính mắt hai tròng. 眼 = mắt, 镜 = gương/kính: kính đeo trước mắt là 眼镜.',
  'bao': 'Túi xách có quai. Chữ 包 là vật được gói lại: nét cong ôm trọn bên trong — túi gói đồ là 包.',
  'shou-biao': 'Đồng hồ đeo trên cổ tay. 手 = tay, 表 = mặt số: đồng hồ đeo ở tay là 手表.',
  'wai-tao': 'Áo khoác dày treo trên móc. 外 = bên ngoài, 套 = mặc chồng: áo mặc ngoài cùng là áo khoác 外套.',
};

VOCAB.forEach((w) => {
  w.hint = HINTS[w.id] || '';
});

// Câu ví dụ song ngữ: mỗi từ một câu ngắn (chữ Hán + Pinyin + dịch tiếng Việt), tự soạn.
const EXAMPLES = {
  // --- Chào hỏi & cơ bản ---
  'ni-hao': { zh: '你好！我是小明。', pinyin: 'Nǐ hǎo! Wǒ shì Xiǎo Míng.', vi: 'Xin chào! Tôi là Tiểu Minh.' },
  'xie-xie': { zh: '谢谢你的帮助。', pinyin: 'Xièxie nǐ de bāngzhù.', vi: 'Cảm ơn sự giúp đỡ của bạn.' },
  'zai-jian': { zh: '再见，明天见！', pinyin: 'Zàijiàn, míngtiān jiàn!', vi: 'Tạm biệt, hẹn gặp ngày mai!' },
  'qing': { zh: '请坐。', pinyin: 'Qǐng zuò.', vi: 'Xin mời ngồi.' },
  'dui-bu-qi': { zh: '对不起，我来晚了。', pinyin: 'Duìbuqǐ, wǒ lái wǎn le.', vi: 'Xin lỗi, tôi đến muộn rồi.' },
  'mei-guan-xi': { zh: '没关系，不用担心。', pinyin: 'Méi guānxi, búyòng dānxīn.', vi: 'Không sao đâu, đừng lo.' },
  'shi': { zh: '他是我的老师。', pinyin: 'Tā shì wǒ de lǎoshī.', vi: 'Anh ấy là giáo viên của tôi.' },
  'bu': { zh: '我不喝咖啡。', pinyin: 'Wǒ bù hē kāfēi.', vi: 'Tôi không uống cà phê.' },
  'wo': { zh: '我是越南人。', pinyin: 'Wǒ shì Yuènán rén.', vi: 'Tôi là người Việt Nam.' },
  'ni': { zh: '你好吗？', pinyin: 'Nǐ hǎo ma?', vi: 'Bạn khỏe không?' },
  // --- Số đếm ---
  'yi': { zh: '我有一个苹果。', pinyin: 'Wǒ yǒu yí gè píngguǒ.', vi: 'Tôi có một quả táo.' },
  'er': { zh: '这是第二课。', pinyin: 'Zhè shì dì èr kè.', vi: 'Đây là bài học thứ hai.' },
  'san': { zh: '我家有三口人。', pinyin: 'Wǒ jiā yǒu sān kǒu rén.', vi: 'Nhà tôi có ba người.' },
  'si': { zh: '四个学生来了。', pinyin: 'Sì gè xuésheng lái le.', vi: 'Bốn học sinh đã đến.' },
  'wu': { zh: '我五点起床。', pinyin: 'Wǒ wǔ diǎn qǐchuáng.', vi: 'Tôi dậy lúc năm giờ.' },
  'liu': { zh: '今天星期六。', pinyin: 'Jīntiān xīngqī liù.', vi: 'Hôm nay là thứ Bảy.' },
  'qi': { zh: '一星期有七天。', pinyin: 'Yí xīngqī yǒu qī tiān.', vi: 'Một tuần có bảy ngày.' },
  'ba': { zh: '我八点上课。', pinyin: 'Wǒ bā diǎn shàngkè.', vi: 'Tôi vào học lúc tám giờ.' },
  'jiu': { zh: '九月开学。', pinyin: 'Jiǔ yuè kāixué.', vi: 'Tháng chín khai giảng.' },
  'shi10': { zh: '十个朋友一起吃饭。', pinyin: 'Shí gè péngyou yìqǐ chīfàn.', vi: 'Mười người bạn cùng ăn cơm.' },
  // --- Gia đình ---
  'ba-ba': { zh: '爸爸在看书。', pinyin: 'Bàba zài kàn shū.', vi: 'Bố đang đọc sách.' },
  'ma-ma': { zh: '妈妈做饭很好吃。', pinyin: 'Māma zuò fàn hěn hǎochī.', vi: 'Mẹ nấu cơm rất ngon.' },
  'ge-ge': { zh: '哥哥比我大。', pinyin: 'Gēge bǐ wǒ dà.', vi: 'Anh trai lớn hơn tôi.' },
  'jie-jie': { zh: '姐姐很漂亮。', pinyin: 'Jiějie hěn piàoliang.', vi: 'Chị gái rất xinh đẹp.' },
  'di-di': { zh: '弟弟喜欢踢足球。', pinyin: 'Dìdi xǐhuan tī zúqiú.', vi: 'Em trai thích đá bóng.' },
  'mei-mei': { zh: '妹妹在唱歌。', pinyin: 'Mèimei zài chànggē.', vi: 'Em gái đang hát.' },
  'ye-ye': { zh: '爷爷喜欢喝茶。', pinyin: 'Yéye xǐhuan hē chá.', vi: 'Ông nội thích uống trà.' },
  'nai-nai': { zh: '奶奶身体很好。', pinyin: 'Nǎinai shēntǐ hěn hǎo.', vi: 'Bà nội sức khỏe rất tốt.' },
  'peng-you': { zh: '他是我的好朋友。', pinyin: 'Tā shì wǒ de hǎo péngyou.', vi: 'Cậu ấy là bạn tốt của tôi.' },
  'jia': { zh: '我家在河内。', pinyin: 'Wǒ jiā zài Hénèi.', vi: 'Nhà tôi ở Hà Nội.' },
  // --- Cơ thể ---
  'tou': { zh: '我的头有点儿疼。', pinyin: 'Wǒ de tóu yǒudiǎnr téng.', vi: 'Đầu tôi hơi đau.' },
  'yan-jing': { zh: '她的眼睛很大。', pinyin: 'Tā de yǎnjing hěn dà.', vi: 'Mắt của cô ấy rất to.' },
  'er-duo': { zh: '兔子的耳朵很长。', pinyin: 'Tùzi de ěrduo hěn cháng.', vi: 'Tai của thỏ rất dài.' },
  'bi-zi': { zh: '小狗的鼻子很灵。', pinyin: 'Xiǎogǒu de bízi hěn líng.', vi: 'Mũi của chó con rất thính.' },
  'zui': { zh: '他张开嘴说话。', pinyin: 'Tā zhāngkāi zuǐ shuōhuà.', vi: 'Anh ấy mở miệng nói chuyện.' },
  'shou': { zh: '请洗手。', pinyin: 'Qǐng xǐ shǒu.', vi: 'Xin hãy rửa tay.' },
  'jiao': { zh: '我的脚很累。', pinyin: 'Wǒ de jiǎo hěn lèi.', vi: 'Chân tôi rất mệt.' },
  'tou-fa': { zh: '妈妈的头发很长。', pinyin: 'Māma de tóufa hěn cháng.', vi: 'Tóc của mẹ rất dài.' },
  'xin': { zh: '我心里很高兴。', pinyin: 'Wǒ xīnli hěn gāoxìng.', vi: 'Trong lòng tôi rất vui.' },
  'shen-ti': { zh: '运动对身体好。', pinyin: 'Yùndòng duì shēntǐ hǎo.', vi: 'Vận động tốt cho cơ thể.' },
  // --- Màu sắc ---
  'hong-se': { zh: '我喜欢红色。', pinyin: 'Wǒ xǐhuan hóngsè.', vi: 'Tôi thích màu đỏ.' },
  'lan-se': { zh: '天空是蓝色的。', pinyin: 'Tiānkōng shì lánsè de.', vi: 'Bầu trời màu xanh dương.' },
  'lv-se': { zh: '树叶是绿色的。', pinyin: 'Shùyè shì lǜsè de.', vi: 'Lá cây màu xanh lá.' },
  'huang-se': { zh: '香蕉是黄色的。', pinyin: 'Xiāngjiāo shì huángsè de.', vi: 'Chuối màu vàng.' },
  'bai-se': { zh: '雪是白色的。', pinyin: 'Xuě shì báisè de.', vi: 'Tuyết màu trắng.' },
  'hei-se': { zh: '猫是黑色的。', pinyin: 'Māo shì hēisè de.', vi: 'Con mèo màu đen.' },
  'fen-se': { zh: '她穿粉色的衣服。', pinyin: 'Tā chuān fěnsè de yīfu.', vi: 'Cô ấy mặc áo màu hồng.' },
  'zi-se': { zh: '葡萄是紫色的。', pinyin: 'Pútáo shì zǐsè de.', vi: 'Nho màu tím.' },
  'cheng-se': { zh: '橙子是橙色的。', pinyin: 'Chéngzi shì chéngsè de.', vi: 'Quả cam màu cam.' },
  'hui-se': { zh: '老鼠是灰色的。', pinyin: 'Lǎoshǔ shì huīsè de.', vi: 'Chuột màu xám.' },
  // --- Đồ ăn & uống ---
  'shui': { zh: '我想喝水。', pinyin: 'Wǒ xiǎng hē shuǐ.', vi: 'Tôi muốn uống nước.' },
  'mi-fan': { zh: '我每天吃米饭。', pinyin: 'Wǒ měitiān chī mǐfàn.', vi: 'Tôi ăn cơm mỗi ngày.' },
  'mian-bao': { zh: '早上我吃面包。', pinyin: 'Zǎoshang wǒ chī miànbāo.', vi: 'Buổi sáng tôi ăn bánh mì.' },
  'niu-nai': { zh: '孩子喝牛奶。', pinyin: 'Háizi hē niúnǎi.', vi: 'Trẻ con uống sữa bò.' },
  'ping-guo': { zh: '苹果很好吃。', pinyin: 'Píngguǒ hěn hǎochī.', vi: 'Táo rất ngon.' },
  'xiang-jiao': { zh: '猴子喜欢吃香蕉。', pinyin: 'Hóuzi xǐhuan chī xiāngjiāo.', vi: 'Khỉ thích ăn chuối.' },
  'cha': { zh: '爷爷喝茶。', pinyin: 'Yéye hē chá.', vi: 'Ông nội uống trà.' },
  'ji-dan': { zh: '我吃了一个鸡蛋。', pinyin: 'Wǒ chī le yí gè jīdàn.', vi: 'Tôi đã ăn một quả trứng gà.' },
  'yu': { zh: '猫喜欢吃鱼。', pinyin: 'Māo xǐhuan chī yú.', vi: 'Mèo thích ăn cá.' },
  'rou': { zh: '我不吃肉。', pinyin: 'Wǒ bù chī ròu.', vi: 'Tôi không ăn thịt.' },
  // --- Động vật ---
  'gou': { zh: '小狗很可爱。', pinyin: 'Xiǎogǒu hěn kě\'ài.', vi: 'Chó con rất đáng yêu.' },
  'mao': { zh: '猫在睡觉。', pinyin: 'Māo zài shuìjiào.', vi: 'Mèo đang ngủ.' },
  'niao': { zh: '鸟在天上飞。', pinyin: 'Niǎo zài tiān shàng fēi.', vi: 'Chim bay trên trời.' },
  'ma': { zh: '马跑得很快。', pinyin: 'Mǎ pǎo de hěn kuài.', vi: 'Ngựa chạy rất nhanh.' },
  'niu': { zh: '牛吃草。', pinyin: 'Niú chī cǎo.', vi: 'Bò ăn cỏ.' },
  'zhu': { zh: '猪很胖。', pinyin: 'Zhū hěn pàng.', vi: 'Lợn rất béo.' },
  'tu-zi': { zh: '兔子吃胡萝卜。', pinyin: 'Tùzi chī húluóbo.', vi: 'Thỏ ăn cà rốt.' },
  'lao-hu': { zh: '老虎是森林之王。', pinyin: 'Lǎohǔ shì sēnlín zhī wáng.', vi: 'Hổ là chúa tể rừng xanh.' },
  'xiong-mao': { zh: '熊猫喜欢吃竹子。', pinyin: 'Xióngmāo xǐhuan chī zhúzi.', vi: 'Gấu trúc thích ăn tre.' },
  'hou-zi': { zh: '猴子会爬树。', pinyin: 'Hóuzi huì pá shù.', vi: 'Khỉ biết leo cây.' },
  // --- Thiên nhiên & thời tiết ---
  'tai-yang': { zh: '太阳出来了。', pinyin: 'Tàiyáng chūlái le.', vi: 'Mặt trời đã mọc rồi.' },
  'yue-liang': { zh: '月亮很圆。', pinyin: 'Yuèliang hěn yuán.', vi: 'Mặt trăng rất tròn.' },
  'xing-xing': { zh: '天上有星星。', pinyin: 'Tiān shàng yǒu xīngxing.', vi: 'Trên trời có ngôi sao.' },
  'yu-rain': { zh: '下雨了。', pinyin: 'Xià yǔ le.', vi: 'Trời mưa rồi.' },
  'xue': { zh: '冬天会下雪。', pinyin: 'Dōngtiān huì xià xuě.', vi: 'Mùa đông sẽ có tuyết rơi.' },
  'feng': { zh: '今天风很大。', pinyin: 'Jīntiān fēng hěn dà.', vi: 'Hôm nay gió rất to.' },
  'yun': { zh: '天上有白云。', pinyin: 'Tiān shàng yǒu báiyún.', vi: 'Trên trời có mây trắng.' },
  'shu': { zh: '树下很凉快。', pinyin: 'Shù xià hěn liángkuai.', vi: 'Dưới gốc cây rất mát.' },
  'hua': { zh: '花很漂亮。', pinyin: 'Huā hěn piàoliang.', vi: 'Hoa rất đẹp.' },
  'shan': { zh: '山很高。', pinyin: 'Shān hěn gāo.', vi: 'Núi rất cao.' },
  // --- Đồ vật hằng ngày ---
  'shu-book': { zh: '这是我的书。', pinyin: 'Zhè shì wǒ de shū.', vi: 'Đây là sách của tôi.' },
  'bi': { zh: '我用笔写字。', pinyin: 'Wǒ yòng bǐ xiězì.', vi: 'Tôi dùng bút viết chữ.' },
  'dian-hua': { zh: '我打电话给妈妈。', pinyin: 'Wǒ dǎ diànhuà gěi māma.', vi: 'Tôi gọi điện cho mẹ.' },
  'dian-nao': { zh: '他用电脑学习。', pinyin: 'Tā yòng diànnǎo xuéxí.', vi: 'Anh ấy dùng máy tính để học.' },
  'zhuo-zi': { zh: '书在桌子上。', pinyin: 'Shū zài zhuōzi shàng.', vi: 'Sách ở trên bàn.' },
  'yi-zi': { zh: '请坐在椅子上。', pinyin: 'Qǐng zuò zài yǐzi shàng.', vi: 'Xin mời ngồi lên ghế.' },
  'men': { zh: '请关门。', pinyin: 'Qǐng guān mén.', vi: 'Xin hãy đóng cửa.' },
  'chuang-hu': { zh: '打开窗户吧。', pinyin: 'Dǎkāi chuānghu ba.', vi: 'Hãy mở cửa sổ ra đi.' },
  'yao-shi': { zh: '我的钥匙在哪儿？', pinyin: 'Wǒ de yàoshi zài nǎr?', vi: 'Chìa khóa của tôi ở đâu?' },
  'yu-san': { zh: '下雨要带雨伞。', pinyin: 'Xià yǔ yào dài yǔsǎn.', vi: 'Trời mưa phải mang ô.' },
  // --- Hành động ---
  'chi': { zh: '我们一起吃饭吧。', pinyin: 'Wǒmen yìqǐ chīfàn ba.', vi: 'Chúng ta cùng ăn cơm nhé.' },
  'he': { zh: '他喝了一杯茶。', pinyin: 'Tā hē le yì bēi chá.', vi: 'Anh ấy đã uống một tách trà.' },
  'kan': { zh: '我看电视。', pinyin: 'Wǒ kàn diànshì.', vi: 'Tôi xem ti vi.' },
  'ting': { zh: '我听音乐。', pinyin: 'Wǒ tīng yīnyuè.', vi: 'Tôi nghe nhạc.' },
  'shuo': { zh: '请说汉语。', pinyin: 'Qǐng shuō Hànyǔ.', vi: 'Xin hãy nói tiếng Hán.' },
  'xie': { zh: '我写汉字。', pinyin: 'Wǒ xiě Hànzì.', vi: 'Tôi viết chữ Hán.' },
  'du': { zh: '她读课文。', pinyin: 'Tā dú kèwén.', vi: 'Cô ấy đọc bài khóa.' },
  'zou': { zh: '我们走路去学校。', pinyin: 'Wǒmen zǒulù qù xuéxiào.', vi: 'Chúng ta đi bộ đến trường.' },
  'pao': { zh: '他跑得很快。', pinyin: 'Tā pǎo de hěn kuài.', vi: 'Anh ấy chạy rất nhanh.' },
  'shui-jiao': { zh: '我十点睡觉。', pinyin: 'Wǒ shí diǎn shuìjiào.', vi: 'Tôi ngủ lúc mười giờ.' },
  // --- Thời gian ---
  'jin-tian': { zh: '今天天气很好。', pinyin: 'Jīntiān tiānqì hěn hǎo.', vi: 'Hôm nay thời tiết rất đẹp.' },
  'ming-tian': { zh: '明天见！', pinyin: 'Míngtiān jiàn!', vi: 'Hẹn gặp ngày mai!' },
  'zuo-tian': { zh: '昨天我去学校了。', pinyin: 'Zuótiān wǒ qù xuéxiào le.', vi: 'Hôm qua tôi đã đến trường.' },
  'zao-shang': { zh: '早上好！', pinyin: 'Zǎoshang hǎo!', vi: 'Chào buổi sáng!' },
  'wan-shang': { zh: '晚上我看书。', pinyin: 'Wǎnshang wǒ kàn shū.', vi: 'Buổi tối tôi đọc sách.' },
  'xian-zai': { zh: '现在几点？', pinyin: 'Xiànzài jǐ diǎn?', vi: 'Bây giờ mấy giờ?' },
  'nian': { zh: '一年有十二个月。', pinyin: 'Yì nián yǒu shí\'èr gè yuè.', vi: 'Một năm có mười hai tháng.' },
  'yue': { zh: '这个月有三十天。', pinyin: 'Zhè gè yuè yǒu sānshí tiān.', vi: 'Tháng này có ba mươi ngày.' },
  'xing-qi': { zh: '一个星期有七天。', pinyin: 'Yí gè xīngqī yǒu qī tiān.', vi: 'Một tuần có bảy ngày.' },
  'dian': { zh: '现在三点。', pinyin: 'Xiànzài sān diǎn.', vi: 'Bây giờ là ba giờ.' },
  // --- Trường học ---
  'lao-shi': { zh: '老师教我们汉语。', pinyin: 'Lǎoshī jiāo wǒmen Hànyǔ.', vi: 'Giáo viên dạy chúng tôi tiếng Hán.' },
  'xue-sheng': { zh: '我是学生。', pinyin: 'Wǒ shì xuésheng.', vi: 'Tôi là học sinh.' },
  'xue-xiao': { zh: '学校很大。', pinyin: 'Xuéxiào hěn dà.', vi: 'Trường học rất lớn.' },
  'han-yu': { zh: '我学习汉语。', pinyin: 'Wǒ xuéxí Hànyǔ.', vi: 'Tôi học tiếng Hán.' },
  'yue-nan': { zh: '我是越南人。', pinyin: 'Wǒ shì Yuènán rén.', vi: 'Tôi là người Việt Nam.' },
  'zhong-guo': { zh: '中国很大。', pinyin: 'Zhōngguó hěn dà.', vi: 'Trung Quốc rất lớn.' },
  'ke': { zh: '这是第一课。', pinyin: 'Zhè shì dì yī kè.', vi: 'Đây là bài học thứ nhất.' },
  'zuo-ye': { zh: '我做作业。', pinyin: 'Wǒ zuò zuòyè.', vi: 'Tôi làm bài tập.' },
  'wen-ti': { zh: '我有一个问题。', pinyin: 'Wǒ yǒu yí gè wèntí.', vi: 'Tôi có một câu hỏi.' },
  'kao-shi': { zh: '明天有考试。', pinyin: 'Míngtiān yǒu kǎoshì.', vi: 'Ngày mai có kỳ thi.' },
  // --- Giao thông ---
  'che': { zh: '爸爸开车去上班。', pinyin: 'Bàba kāi chē qù shàngbān.', vi: 'Bố lái xe đi làm.' },
  'zi-xing-che': { zh: '我骑自行车去学校。', pinyin: 'Wǒ qí zìxíngchē qù xuéxiào.', vi: 'Tôi đạp xe đi học.' },
  'gong-gong-qi-che': { zh: '我坐公共汽车回家。', pinyin: 'Wǒ zuò gōnggòng qìchē huí jiā.', vi: 'Tôi đi xe buýt về nhà.' },
  'fei-ji': { zh: '飞机在天上飞。', pinyin: 'Fēijī zài tiān shàng fēi.', vi: 'Máy bay đang bay trên trời.' },
  'huo-che': { zh: '火车很快。', pinyin: 'Huǒchē hěn kuài.', vi: 'Tàu hỏa rất nhanh.' },
  'chuan': { zh: '小船在河上。', pinyin: 'Xiǎo chuán zài hé shàng.', vi: 'Thuyền nhỏ ở trên sông.' },
  'lu': { zh: '这条路很长。', pinyin: 'Zhè tiáo lù hěn cháng.', vi: 'Con đường này rất dài.' },
  'qiao': { zh: '桥在河上。', pinyin: 'Qiáo zài hé shàng.', vi: 'Cầu ở trên sông.' },
  'si-ji': { zh: '司机开车很慢。', pinyin: 'Sījī kāi chē hěn màn.', vi: 'Tài xế lái xe rất chậm.' },
  'piao': { zh: '我买了两张票。', pinyin: 'Wǒ mǎi le liǎng zhāng piào.', vi: 'Tôi đã mua hai vé.' },
  // --- Nghề nghiệp ---
  'yi-sheng': { zh: '医生在医院工作。', pinyin: 'Yīshēng zài yīyuàn gōngzuò.', vi: 'Bác sĩ làm việc ở bệnh viện.' },
  'hu-shi': { zh: '护士很友好。', pinyin: 'Hùshi hěn yǒuhǎo.', vi: 'Y tá rất thân thiện.' },
  'jing-cha': { zh: '警察在路上。', pinyin: 'Jǐngchá zài lù shàng.', vi: 'Cảnh sát ở trên đường.' },
  'nong-min': { zh: '农民在种地。', pinyin: 'Nóngmín zài zhòng dì.', vi: 'Nông dân đang trồng trọt.' },
  'gong-ren': { zh: '工人在工厂工作。', pinyin: 'Gōngrén zài gōngchǎng gōngzuò.', vi: 'Công nhân làm việc trong nhà máy.' },
  'chu-shi': { zh: '厨师做饭很好吃。', pinyin: 'Chúshī zuò fàn hěn hǎochī.', vi: 'Đầu bếp nấu ăn rất ngon.' },
  'hua-jia': { zh: '画家画了一只猫。', pinyin: 'Huàjiā huà le yì zhī māo.', vi: 'Họa sĩ đã vẽ một con mèo.' },
  'ge-shou': { zh: '歌手在唱歌。', pinyin: 'Gēshǒu zài chànggē.', vi: 'Ca sĩ đang hát.' },
  'shang-ren': { zh: '商人在卖东西。', pinyin: 'Shāngrén zài mài dōngxi.', vi: 'Thương nhân đang bán hàng.' },
  'zuo-jia': { zh: '作家写了一本书。', pinyin: 'Zuòjiā xiě le yì běn shū.', vi: 'Nhà văn đã viết một cuốn sách.' },
  // --- Nhà ở & phòng ---
  'fang-jian': { zh: '这是我的房间。', pinyin: 'Zhè shì wǒ de fángjiān.', vi: 'Đây là phòng của tôi.' },
  'chu-fang': { zh: '妈妈在厨房做饭。', pinyin: 'Māma zài chúfáng zuò fàn.', vi: 'Mẹ đang nấu cơm trong bếp.' },
  'ke-ting': { zh: '客厅里有电视。', pinyin: 'Kètīng lǐ yǒu diànshì.', vi: 'Trong phòng khách có ti vi.' },
  'wo-shi': { zh: '我的卧室很小。', pinyin: 'Wǒ de wòshì hěn xiǎo.', vi: 'Phòng ngủ của tôi rất nhỏ.' },
  'chuang': { zh: '床上有一只猫。', pinyin: 'Chuáng shàng yǒu yì zhī māo.', vi: 'Trên giường có một con mèo.' },
  'deng': { zh: '请开灯。', pinyin: 'Qǐng kāi dēng.', vi: 'Xin hãy bật đèn.' },
  'qiang': { zh: '墙上有一幅画。', pinyin: 'Qiáng shàng yǒu yì fú huà.', vi: 'Trên tường có một bức tranh.' },
  'lou': { zh: '这座楼很高。', pinyin: 'Zhè zuò lóu hěn gāo.', vi: 'Tòa nhà này rất cao.' },
  'yuan-zi': { zh: '院子里有花。', pinyin: 'Yuànzi lǐ yǒu huā.', vi: 'Trong sân có hoa.' },
  'wei-sheng-jian': { zh: '卫生间在哪儿？', pinyin: 'Wèishēngjiān zài nǎr?', vi: 'Nhà vệ sinh ở đâu?' },
  // --- Quần áo ---
  'yi-fu': { zh: '这件衣服很漂亮。', pinyin: 'Zhè jiàn yīfu hěn piàoliang.', vi: 'Bộ quần áo này rất đẹp.' },
  'ku-zi': { zh: '这条裤子太长了。', pinyin: 'Zhè tiáo kùzi tài cháng le.', vi: 'Cái quần này dài quá.' },
  'qun-zi': { zh: '她穿红裙子。', pinyin: 'Tā chuān hóng qúnzi.', vi: 'Cô ấy mặc váy đỏ.' },
  'xie-shoe': { zh: '我的鞋是新的。', pinyin: 'Wǒ de xié shì xīn de.', vi: 'Giày của tôi là giày mới.' },
  'mao-zi': { zh: '他戴了一顶帽子。', pinyin: 'Tā dài le yì dǐng màozi.', vi: 'Anh ấy đội một chiếc mũ.' },
  'wa-zi': { zh: '袜子在床上。', pinyin: 'Wàzi zài chuáng shàng.', vi: 'Tất ở trên giường.' },
  'yan-jing-glasses': { zh: '爸爸戴眼镜看书。', pinyin: 'Bàba dài yǎnjìng kàn shū.', vi: 'Bố đeo kính đọc sách.' },
  'bao': { zh: '包里有一本书。', pinyin: 'Bāo lǐ yǒu yì běn shū.', vi: 'Trong túi có một cuốn sách.' },
  'shou-biao': { zh: '现在几点？看手表。', pinyin: 'Xiànzài jǐ diǎn? Kàn shǒubiǎo.', vi: 'Bây giờ mấy giờ? Xem đồng hồ đeo tay.' },
  'wai-tao': { zh: '天冷，穿外套吧。', pinyin: 'Tiān lěng, chuān wàitào ba.', vi: 'Trời lạnh, mặc áo khoác vào nhé.' },
};

VOCAB.forEach((w) => {
  w.example = EXAMPLES[w.id] || { zh: '', pinyin: '', vi: '' };
  // Nghĩa các tiếng khác để tìm kiếm đa ngữ (hiển thị qua src/i18n)
  w.meaningsI18n = Object.keys(MEANINGS_I18N)
    .map((lang) => MEANINGS_I18N[lang][w.id])
    .filter(Boolean);
});

export function wordsByTopic(topicId) {
  if (!topicId || topicId === 'all') return VOCAB.slice();
  return VOCAB.filter((w) => w.topic === topicId);
}

// Lọc theo trạng thái đã học: mode 'all' | 'unlearned' | 'learned'.
// learned: map {id: true} từ AsyncStorage.
export function filterByLearned(words, learned, mode) {
  if (!mode || mode === 'all') return words.slice();
  const map = learned || {};
  return words.filter((w) => (mode === 'learned' ? !!map[w.id] : !map[w.id]));
}

// Bỏ dấu thanh/dấu tiếng Việt để tìm kiếm dễ hơn (gõ "lao shi" ra 老师, "meo" ra Mèo).
function stripMarks(s) {
  return (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd');
}

export function searchWords(query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return VOCAB.slice();
  const qn = stripMarks(q);
  const qnNoSpace = qn.replace(/\s+/g, '');
  const qv = qnNoSpace.replace(/v/g, 'u'); // gõ "lv" thay cho "lü"
  return VOCAB.filter((w) => {
    if (w.hanzi.includes(q)) return true;
    if (toTraditional(w.hanzi).includes(q)) return true; // tìm được cả bằng chữ phồn thể
    const pin = stripMarks(w.pinyin);
    const pinNoSpace = pin.replace(/\s+/g, '');
    if (pin.includes(qn) || pinNoSpace.includes(qnNoSpace) || pinNoSpace.includes(qv)) return true;
    if (w.meaning.toLowerCase().includes(q) || stripMarks(w.meaning).includes(qn)) return true;
    // Nghĩa các tiếng khác (Anh/Trung/Hàn/Nhật) cũng tìm được
    if (w.meaningsI18n) {
      for (const m of w.meaningsI18n) {
        if (m.toLowerCase().includes(q) || stripMarks(m).includes(qn)) return true;
      }
    }
    return false;
  });
}
