// Video bài học dựng bằng mã (hình + chữ + giọng đọc tổng hợp, nhân vật sprite diễn).
// Tệp MP4 ở assets/videos/<id>.mp4 (720p), ảnh bìa <id>.jpg; mốc phụ đề dưới đây
// sinh tự động từ tools-video/timelines/*.json bằng tools-video/gen-videos.mjs.
// Nội dung tự soạn nguyên bản. Logic thuần JS, kiểm thử offline được.

export const VIDEO_CATEGORIES = ['pinyin', 'hsk', 'story'];

export const VIDEOS = [
 {
  "id": "pinyin-1-thanh-mau",
  "titleVi": "Pinyin 1: Thanh mẫu",
  "titleEn": "Pinyin 1: Initials",
  "category": "pinyin",
  "durationMs": 117958,
  "chars": "Thầy giáo (thu-sinh bang 1 o5) + học sinh (thu-sinh bang 1 o1)",
  "segments": [
   {
    "startMs": 0,
    "endMs": 4200,
    "kind": "title",
    "zh": "",
    "pinyin": "",
    "vi": "Chào bạn! Hôm nay chúng ta học thanh mẫu Pinyin — âm đầu của mỗi âm tiết tiếng Trung.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 4200,
    "endMs": 9914,
    "kind": "group",
    "zh": "",
    "pinyin": "",
    "vi": "Nhóm âm môi: hai môi khép lại rồi bật ra. Chữ p bật hơi mạnh, đặt tờ giấy trước miệng sẽ rung.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 9914,
    "endMs": 13314,
    "kind": "sound",
    "zh": "八",
    "pinyin": "bā",
    "vi": "Như \"b\" trong \"ba\", bật hơi nhẹ.",
    "en": "Like \"b\" in \"ball\", unaspirated.",
    "wordIds": []
   },
   {
    "startMs": 13314,
    "endMs": 16714,
    "kind": "sound",
    "zh": "趴",
    "pinyin": "pā",
    "vi": "Như \"p\" trong \"pa\", bật hơi mạnh.",
    "en": "Like \"p\" in \"park\", strongly aspirated.",
    "wordIds": []
   },
   {
    "startMs": 16714,
    "endMs": 20114,
    "kind": "sound",
    "zh": "妈",
    "pinyin": "mā",
    "vi": "Như \"m\" trong \"mẹ\".",
    "en": "Like \"m\" in \"mom\".",
    "wordIds": []
   },
   {
    "startMs": 20114,
    "endMs": 23514,
    "kind": "sound",
    "zh": "发",
    "pinyin": "fā",
    "vi": "Như \"ph\" trong \"phố\".",
    "en": "Like \"f\" in \"fun\".",
    "wordIds": []
   },
   {
    "startMs": 23514,
    "endMs": 29309,
    "kind": "group",
    "zh": "",
    "pinyin": "",
    "vi": "Nhóm đầu lưỡi: đầu lưỡi chạm lợi trên, ngay sau răng trên, rồi bật ra. Chữ t bật hơi mạnh.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 29309,
    "endMs": 32759,
    "kind": "sound",
    "zh": "搭",
    "pinyin": "dā",
    "vi": "Như \"đ\" trong \"đi\", bật hơi nhẹ.",
    "en": "Like \"d\" in \"dog\", unaspirated.",
    "wordIds": []
   },
   {
    "startMs": 32759,
    "endMs": 36349,
    "kind": "sound",
    "zh": "他",
    "pinyin": "tā",
    "vi": "Như \"th\" trong \"thơ\", bật hơi mạnh.",
    "en": "Like \"t\" in \"top\", strongly aspirated.",
    "wordIds": []
   },
   {
    "startMs": 36349,
    "endMs": 39749,
    "kind": "sound",
    "zh": "那",
    "pinyin": "nā",
    "vi": "Như \"n\" trong \"năm\".",
    "en": "Like \"n\" in \"no\".",
    "wordIds": []
   },
   {
    "startMs": 39749,
    "endMs": 43149,
    "kind": "sound",
    "zh": "拉",
    "pinyin": "lā",
    "vi": "Như \"l\" trong \"lá\".",
    "en": "Like \"l\" in \"love\".",
    "wordIds": []
   },
   {
    "startMs": 43149,
    "endMs": 48712,
    "kind": "group",
    "zh": "",
    "pinyin": "",
    "vi": "Nhóm cuống lưỡi: phần sau của lưỡi nâng lên chạm vòm mềm phía sau. Chữ k bật hơi mạnh.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 48712,
    "endMs": 52127,
    "kind": "sound",
    "zh": "哥",
    "pinyin": "gā",
    "vi": "Như \"g\" trong \"gà\", bật hơi nhẹ.",
    "en": "Like \"g\" in \"go\", unaspirated.",
    "wordIds": []
   },
   {
    "startMs": 52127,
    "endMs": 55543,
    "kind": "sound",
    "zh": "开",
    "pinyin": "kā",
    "vi": "Như \"kh\" trong \"không\", bật hơi mạnh.",
    "en": "Like \"k\" in \"kite\", strongly aspirated.",
    "wordIds": []
   },
   {
    "startMs": 55543,
    "endMs": 59643,
    "kind": "sound",
    "zh": "哈",
    "pinyin": "hā",
    "vi": "Như \"h\" trong \"hoa\", hơi khàn nhẹ ở cổ họng.",
    "en": "Like \"h\" in \"hello\", slightly throaty.",
    "wordIds": []
   },
   {
    "startMs": 59643,
    "endMs": 65856,
    "kind": "group",
    "zh": "",
    "pinyin": "",
    "vi": "Nhóm mặt lưỡi: mặt lưỡi nâng sát vòm cứng phía trước, miệng hơi dẹt như đang cười. Chữ q bật hơi mạnh.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 65856,
    "endMs": 69609,
    "kind": "sound",
    "zh": "鸡",
    "pinyin": "jī",
    "vi": "Như \"ch\" mềm, lưỡi chạm vòm miệng trước.",
    "en": "Like \"j\" in \"jeep\" but softer, tongue forward.",
    "wordIds": []
   },
   {
    "startMs": 69609,
    "endMs": 73895,
    "kind": "sound",
    "zh": "七",
    "pinyin": "qī",
    "vi": "Như \"ch\" bật hơi mạnh, lưỡi ở vòm miệng trước.",
    "en": "Like \"ch\" in \"cheese\", strongly aspirated, tongue forward.",
    "wordIds": []
   },
   {
    "startMs": 73895,
    "endMs": 77589,
    "kind": "sound",
    "zh": "西",
    "pinyin": "xī",
    "vi": "Như \"x\" mềm, lưỡi gần vòm miệng trước.",
    "en": "Like \"sh\" in \"she\" but softer and more forward.",
    "wordIds": []
   },
   {
    "startMs": 77589,
    "endMs": 84058,
    "kind": "group",
    "zh": "",
    "pinyin": "",
    "vi": "Nhóm uốn lưỡi — đặc trưng nhất của tiếng Trung: đầu lưỡi cong ngược lên chạm vòm cứng phía sau. Chữ ch bật hơi mạnh.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 84058,
    "endMs": 87706,
    "kind": "sound",
    "zh": "知",
    "pinyin": "zhī",
    "vi": "Như \"tr\" cong lưỡi, bật hơi nhẹ.",
    "en": "Like \"j\" in \"jump\" with the tongue curled back, unaspirated.",
    "wordIds": []
   },
   {
    "startMs": 87706,
    "endMs": 91272,
    "kind": "sound",
    "zh": "吃",
    "pinyin": "chī",
    "vi": "Như \"tr\" cong lưỡi, bật hơi mạnh.",
    "en": "Like \"ch\" in \"church\" with the tongue curled back, aspirated.",
    "wordIds": []
   },
   {
    "startMs": 91272,
    "endMs": 94955,
    "kind": "sound",
    "zh": "师",
    "pinyin": "shī",
    "vi": "Như \"s\" cong lưỡi (giữa \"s\" và \"sh\").",
    "en": "Like \"sh\" in \"shoe\" with the tongue curled back.",
    "wordIds": []
   },
   {
    "startMs": 94955,
    "endMs": 98355,
    "kind": "sound",
    "zh": "日",
    "pinyin": "rì",
    "vi": "Như \"r\" cong lưỡi, rung nhẹ.",
    "en": "Like a soft \"r\" with the tongue curled back.",
    "wordIds": []
   },
   {
    "startMs": 98355,
    "endMs": 103616,
    "kind": "group",
    "zh": "",
    "pinyin": "",
    "vi": "Nhóm âm răng: đầu lưỡi chạm mặt sau răng trên, không uốn lưỡi. Chữ c bật hơi mạnh.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 103616,
    "endMs": 107194,
    "kind": "sound",
    "zh": "资",
    "pinyin": "zī",
    "vi": "Như \"ch\" đầu lưỡi, bật hơi nhẹ.",
    "en": "Like \"ds\" in \"kids\", unaspirated.",
    "wordIds": []
   },
   {
    "startMs": 107194,
    "endMs": 110958,
    "kind": "sound",
    "zh": "次",
    "pinyin": "cī",
    "vi": "Như \"ch\" đầu lưỡi, bật hơi mạnh.",
    "en": "Like \"ts\" in \"cats\", strongly aspirated.",
    "wordIds": []
   },
   {
    "startMs": 110958,
    "endMs": 114358,
    "kind": "sound",
    "zh": "四",
    "pinyin": "sī",
    "vi": "Như \"x\" trong \"xe\".",
    "en": "Like \"s\" in \"see\".",
    "wordIds": []
   },
   {
    "startMs": 114358,
    "endMs": 117958,
    "kind": "closing",
    "zh": "",
    "pinyin": "",
    "vi": "Luyện tập thêm trong mục Khóa Pinyin của app nhé!",
    "en": "",
    "wordIds": []
   }
  ]
 },
 {
  "id": "pinyin-2-van-mau",
  "titleVi": "Pinyin 2: Vận mẫu",
  "titleEn": "Pinyin 2: Finals",
  "category": "pinyin",
  "durationMs": 107422,
  "chars": "Thầy giáo (thu-sinh bang 1 o5) + học sinh (thu-sinh bang 1 o1)",
  "segments": [
   {
    "startMs": 0,
    "endMs": 4200,
    "kind": "title",
    "zh": "",
    "pinyin": "",
    "vi": "Chào bạn! Bài này chúng ta học vận mẫu — phần âm chính của âm tiết, gồm âm đơn, âm kép và âm mũi.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 4200,
    "endMs": 9600,
    "kind": "group",
    "zh": "",
    "pinyin": "",
    "vi": "Vận mẫu đơn: sáu nguyên âm cơ bản. Chú ý chữ ü: đọc như i nhưng môi tròn như u.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 9600,
    "endMs": 13000,
    "kind": "sound",
    "zh": "八",
    "pinyin": "bā",
    "vi": "Như \"a\" trong \"ba\".",
    "en": "Like \"a\" in \"father\".",
    "wordIds": []
   },
   {
    "startMs": 13000,
    "endMs": 16400,
    "kind": "sound",
    "zh": "波",
    "pinyin": "bō",
    "vi": "Như \"ô\" tròn môi.",
    "en": "Like \"o\" in \"more\", lips rounded.",
    "wordIds": []
   },
   {
    "startMs": 16400,
    "endMs": 19800,
    "kind": "sound",
    "zh": "哥",
    "pinyin": "gē",
    "vi": "Như \"ơ\" trong \"cơm\".",
    "en": "Like \"uh\" in \"duh\".",
    "wordIds": []
   },
   {
    "startMs": 19800,
    "endMs": 25329,
    "kind": "sound",
    "zh": "笔",
    "pinyin": "bǐ",
    "vi": "Như \"i\" trong \"bi\". Sau zh/ch/sh/r/z/c/s thì đọc như \"ư\" ngắn.",
    "en": "Like \"ee\" in \"bee\". After zh/ch/sh/r/z/c/s it sounds like a short buzz.",
    "wordIds": []
   },
   {
    "startMs": 25329,
    "endMs": 28729,
    "kind": "sound",
    "zh": "不",
    "pinyin": "bù",
    "vi": "Như \"u\" trong \"bu\".",
    "en": "Like \"oo\" in \"boot\".",
    "wordIds": []
   },
   {
    "startMs": 28729,
    "endMs": 32129,
    "kind": "sound",
    "zh": "绿",
    "pinyin": "lǜ",
    "vi": "Đọc \"i\" nhưng tròn môi như \"u\".",
    "en": "Say \"ee\" with lips rounded like \"oo\".",
    "wordIds": []
   },
   {
    "startMs": 32129,
    "endMs": 37129,
    "kind": "group",
    "zh": "",
    "pinyin": "",
    "vi": "Vận mẫu kép: hai âm trượt nối nhau, đọc nhanh và liền một hơi.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 37129,
    "endMs": 40529,
    "kind": "sound",
    "zh": "白",
    "pinyin": "bái",
    "vi": "Như \"ai\" trong \"hai\".",
    "en": "Like \"ai\" in \"aisle\".",
    "wordIds": []
   },
   {
    "startMs": 40529,
    "endMs": 43929,
    "kind": "sound",
    "zh": "北",
    "pinyin": "běi",
    "vi": "Như \"ây\" trong \"cây\".",
    "en": "Like \"ay\" in \"say\".",
    "wordIds": []
   },
   {
    "startMs": 43929,
    "endMs": 47329,
    "kind": "sound",
    "zh": "水",
    "pinyin": "shuǐ",
    "vi": "Như \"uây\" đọc nhanh.",
    "en": "Like \"way\" said quickly.",
    "wordIds": []
   },
   {
    "startMs": 47329,
    "endMs": 50729,
    "kind": "sound",
    "zh": "包",
    "pinyin": "bāo",
    "vi": "Như \"ao\" trong \"sao\".",
    "en": "Like \"ow\" in \"cow\".",
    "wordIds": []
   },
   {
    "startMs": 50729,
    "endMs": 54129,
    "kind": "sound",
    "zh": "狗",
    "pinyin": "gǒu",
    "vi": "Như \"âu\" trong \"câu\".",
    "en": "Like \"o\" in \"go\".",
    "wordIds": []
   },
   {
    "startMs": 54129,
    "endMs": 57529,
    "kind": "sound",
    "zh": "六",
    "pinyin": "liù",
    "vi": "Như \"iu\" trong \"kêu\" đọc nhanh.",
    "en": "Like \"yo\" in \"yoga\" said quickly.",
    "wordIds": []
   },
   {
    "startMs": 57529,
    "endMs": 60929,
    "kind": "sound",
    "zh": "谢",
    "pinyin": "xiè",
    "vi": "Như \"iê\" trong \"tiên\".",
    "en": "Like \"ye\" in \"yes\".",
    "wordIds": []
   },
   {
    "startMs": 60929,
    "endMs": 64329,
    "kind": "sound",
    "zh": "月",
    "pinyin": "yuè",
    "vi": "Như \"uyê\" tròn môi.",
    "en": "Like \"ü\" + \"e\" with rounded lips.",
    "wordIds": []
   },
   {
    "startMs": 64329,
    "endMs": 67729,
    "kind": "sound",
    "zh": "二",
    "pinyin": "èr",
    "vi": "Như \"ơ\" cong lưỡi.",
    "en": "Like \"er\" in \"her\" with tongue curled.",
    "wordIds": []
   },
   {
    "startMs": 67729,
    "endMs": 73222,
    "kind": "group",
    "zh": "",
    "pinyin": "",
    "vi": "Vận mẫu mũi: kết thúc bằng âm n hoặc ng. Nghe kỹ sự khác nhau giữa an và ang.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 73222,
    "endMs": 76622,
    "kind": "sound",
    "zh": "三",
    "pinyin": "sān",
    "vi": "Như \"an\" trong \"bàn\".",
    "en": "Like \"an\" in \"pan\".",
    "wordIds": []
   },
   {
    "startMs": 76622,
    "endMs": 80022,
    "kind": "sound",
    "zh": "门",
    "pinyin": "mén",
    "vi": "Như \"ân\" trong \"cân\".",
    "en": "Like \"un\" in \"fun\".",
    "wordIds": []
   },
   {
    "startMs": 80022,
    "endMs": 83422,
    "kind": "sound",
    "zh": "金",
    "pinyin": "jīn",
    "vi": "Như \"in\" trong \"tin\".",
    "en": "Like \"in\" in \"pin\".",
    "wordIds": []
   },
   {
    "startMs": 83422,
    "endMs": 86822,
    "kind": "sound",
    "zh": "轮",
    "pinyin": "lún",
    "vi": "Như \"uân\" đọc nhanh.",
    "en": "Like \"wun\" said quickly.",
    "wordIds": []
   },
   {
    "startMs": 86822,
    "endMs": 90222,
    "kind": "sound",
    "zh": "云",
    "pinyin": "yún",
    "vi": "Như \"uyn\" tròn môi.",
    "en": "Like \"ün\" with rounded lips.",
    "wordIds": []
   },
   {
    "startMs": 90222,
    "endMs": 93622,
    "kind": "sound",
    "zh": "忙",
    "pinyin": "máng",
    "vi": "Như \"ang\" trong \"vàng\".",
    "en": "Like \"ang\" in \"sang\".",
    "wordIds": []
   },
   {
    "startMs": 93622,
    "endMs": 97022,
    "kind": "sound",
    "zh": "朋",
    "pinyin": "péng",
    "vi": "Như \"âng\" trong \"câng\".",
    "en": "Like \"ung\" in \"sung\".",
    "wordIds": []
   },
   {
    "startMs": 97022,
    "endMs": 100422,
    "kind": "sound",
    "zh": "明",
    "pinyin": "míng",
    "vi": "Như \"inh\" trong \"tinh\".",
    "en": "Like \"ing\" in \"sing\".",
    "wordIds": []
   },
   {
    "startMs": 100422,
    "endMs": 103822,
    "kind": "sound",
    "zh": "工",
    "pinyin": "gōng",
    "vi": "Như \"ông\" trong \"công\".",
    "en": "Like \"ong\" in \"song\".",
    "wordIds": []
   },
   {
    "startMs": 103822,
    "endMs": 107422,
    "kind": "closing",
    "zh": "",
    "pinyin": "",
    "vi": "Nghe và đọc theo mỗi ngày một ít, bạn sẽ nhớ rất nhanh!",
    "en": "",
    "wordIds": []
   }
  ]
 },
 {
  "id": "pinyin-3-thanh-dieu",
  "titleVi": "Pinyin 3: Thanh điệu",
  "titleEn": "Pinyin 3: Tones",
  "category": "pinyin",
  "durationMs": 59727,
  "chars": "Thầy giáo (thu-sinh bang 1 o5) + học sinh (thu-sinh bang 1 o1)",
  "segments": [
   {
    "startMs": 0,
    "endMs": 4200,
    "kind": "title",
    "zh": "",
    "pinyin": "",
    "vi": "Chào bạn! Tiếng Trung có bốn thanh điệu và một thanh nhẹ. Cùng một âm ma, đổi thanh là đổi nghĩa!",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 4200,
    "endMs": 9400,
    "kind": "tone",
    "zh": "妈",
    "pinyin": "mā",
    "vi": "Thanh một: cao và bằng, giữ giọng cao đều như đang hát một nốt cao.",
    "en": "mother",
    "wordIds": []
   },
   {
    "startMs": 9400,
    "endMs": 14727,
    "kind": "tone",
    "zh": "麻",
    "pinyin": "má",
    "vi": "Thanh hai: đi lên, như khi hỏi lại ai đó — hả, thật không?",
    "en": "hemp",
    "wordIds": []
   },
   {
    "startMs": 14727,
    "endMs": 19927,
    "kind": "tone",
    "zh": "马",
    "pinyin": "mǎ",
    "vi": "Thanh ba: xuống thấp rồi đi lên, như gật đầu chào.",
    "en": "horse",
    "wordIds": []
   },
   {
    "startMs": 19927,
    "endMs": 25127,
    "kind": "tone",
    "zh": "骂",
    "pinyin": "mà",
    "vi": "Thanh bốn: đi xuống dứt khoát, như ra lệnh ngắn gọn.",
    "en": "to scold",
    "wordIds": []
   },
   {
    "startMs": 25127,
    "endMs": 30327,
    "kind": "tone",
    "zh": "吗",
    "pinyin": "ma",
    "vi": "Thanh nhẹ: ngắn và nhẹ, không nhấn giọng.",
    "en": "question particle",
    "wordIds": []
   },
   {
    "startMs": 30327,
    "endMs": 33727,
    "kind": "group",
    "zh": "",
    "pinyin": "",
    "vi": "Bây giờ nghe và đọc theo tám âm luyện tập nhé!",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 33727,
    "endMs": 36527,
    "kind": "tone",
    "zh": "八",
    "pinyin": "bā",
    "vi": "Thanh 1",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 36527,
    "endMs": 39327,
    "kind": "tone",
    "zh": "拔",
    "pinyin": "bá",
    "vi": "Thanh 2",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 39327,
    "endMs": 42127,
    "kind": "tone",
    "zh": "把",
    "pinyin": "bǎ",
    "vi": "Thanh 3",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 42127,
    "endMs": 44927,
    "kind": "tone",
    "zh": "爸",
    "pinyin": "bà",
    "vi": "Thanh 4",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 44927,
    "endMs": 47727,
    "kind": "tone",
    "zh": "师",
    "pinyin": "shī",
    "vi": "Thanh 1",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 47727,
    "endMs": 50527,
    "kind": "tone",
    "zh": "十",
    "pinyin": "shí",
    "vi": "Thanh 2",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 50527,
    "endMs": 53327,
    "kind": "tone",
    "zh": "史",
    "pinyin": "shǐ",
    "vi": "Thanh 3",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 53327,
    "endMs": 56127,
    "kind": "tone",
    "zh": "是",
    "pinyin": "shì",
    "vi": "Thanh 4",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 56127,
    "endMs": 59727,
    "kind": "closing",
    "zh": "",
    "pinyin": "",
    "vi": "Làm bài tập chọn thanh điệu trong app để kiểm tra nhé!",
    "en": "",
    "wordIds": []
   }
  ]
 },
 {
  "id": "hsk-1",
  "titleVi": "HSK 1: Từ vựng cơ bản",
  "titleEn": "HSK 1: Basic Words",
  "category": "hsk",
  "durationMs": 55800,
  "chars": "Thầy giáo (thu-sinh bang 1 o5) + học sinh (thu-sinh bang 1 o1)",
  "segments": [
   {
    "startMs": 0,
    "endMs": 4200,
    "kind": "title",
    "zh": "",
    "pinyin": "",
    "vi": "Chào bạn! Đây là HSK một — cấp cơ bản nhất. Hôm nay học tám từ tiêu biểu: chào hỏi, cảm ơn, nước, mèo, thầy cô và trường học.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 4200,
    "endMs": 10200,
    "kind": "word",
    "zh": "你好",
    "pinyin": "nǐ hǎo",
    "vi": "Xin chào",
    "en": "",
    "wordIds": [
     "ni-hao"
    ]
   },
   {
    "startMs": 10200,
    "endMs": 16200,
    "kind": "word",
    "zh": "谢谢",
    "pinyin": "xiè xie",
    "vi": "Cảm ơn",
    "en": "",
    "wordIds": [
     "xie-xie"
    ]
   },
   {
    "startMs": 16200,
    "endMs": 22200,
    "kind": "word",
    "zh": "我",
    "pinyin": "wǒ",
    "vi": "Tôi",
    "en": "",
    "wordIds": [
     "wo"
    ]
   },
   {
    "startMs": 22200,
    "endMs": 28200,
    "kind": "word",
    "zh": "水",
    "pinyin": "shuǐ",
    "vi": "Nước",
    "en": "",
    "wordIds": [
     "shui"
    ]
   },
   {
    "startMs": 28200,
    "endMs": 34200,
    "kind": "word",
    "zh": "猫",
    "pinyin": "māo",
    "vi": "Mèo",
    "en": "",
    "wordIds": [
     "mao"
    ]
   },
   {
    "startMs": 34200,
    "endMs": 40200,
    "kind": "word",
    "zh": "老师",
    "pinyin": "lǎo shī",
    "vi": "Giáo viên",
    "en": "",
    "wordIds": [
     "lao-shi"
    ]
   },
   {
    "startMs": 40200,
    "endMs": 46200,
    "kind": "word",
    "zh": "学校",
    "pinyin": "xué xiào",
    "vi": "Trường học",
    "en": "",
    "wordIds": [
     "xue-xiao"
    ]
   },
   {
    "startMs": 46200,
    "endMs": 52200,
    "kind": "word",
    "zh": "中国",
    "pinyin": "zhōng guó",
    "vi": "Trung Quốc",
    "en": "",
    "wordIds": [
     "zhong-guo"
    ]
   },
   {
    "startMs": 52200,
    "endMs": 55800,
    "kind": "closing",
    "zh": "",
    "pinyin": "",
    "vi": "Học tiếp các từ HSK 1 trong app nhé!",
    "en": "",
    "wordIds": []
   }
  ]
 },
 {
  "id": "hsk-2",
  "titleVi": "HSK 2: Từ vựng hằng ngày",
  "titleEn": "HSK 2: Everyday Words",
  "category": "hsk",
  "durationMs": 55800,
  "chars": "Thầy giáo (thu-sinh bang 1 o5) + học sinh (thu-sinh bang 1 o1)",
  "segments": [
   {
    "startMs": 0,
    "endMs": 4200,
    "kind": "title",
    "zh": "",
    "pinyin": "",
    "vi": "Chào bạn! HSK hai mở rộng vốn từ hằng ngày: cơ thể, màu sắc, đồ ăn, đồ vật và đi lại. Cùng học tám từ tiêu biểu nhé!",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 4200,
    "endMs": 10200,
    "kind": "word",
    "zh": "眼睛",
    "pinyin": "yǎn jing",
    "vi": "Mắt",
    "en": "",
    "wordIds": [
     "yan-jing"
    ]
   },
   {
    "startMs": 10200,
    "endMs": 16200,
    "kind": "word",
    "zh": "红色",
    "pinyin": "hóng sè",
    "vi": "Màu đỏ",
    "en": "",
    "wordIds": [
     "hong-se"
    ]
   },
   {
    "startMs": 16200,
    "endMs": 22200,
    "kind": "word",
    "zh": "牛奶",
    "pinyin": "niú nǎi",
    "vi": "Sữa bò",
    "en": "",
    "wordIds": [
     "niu-nai"
    ]
   },
   {
    "startMs": 22200,
    "endMs": 28200,
    "kind": "word",
    "zh": "鱼",
    "pinyin": "yú",
    "vi": "Cá",
    "en": "",
    "wordIds": [
     "yu"
    ]
   },
   {
    "startMs": 28200,
    "endMs": 34200,
    "kind": "word",
    "zh": "雪",
    "pinyin": "xuě",
    "vi": "Tuyết",
    "en": "",
    "wordIds": [
     "xue"
    ]
   },
   {
    "startMs": 34200,
    "endMs": 40200,
    "kind": "word",
    "zh": "自行车",
    "pinyin": "zì xíng chē",
    "vi": "Xe đạp",
    "en": "",
    "wordIds": [
     "zi-xing-che"
    ]
   },
   {
    "startMs": 40200,
    "endMs": 46200,
    "kind": "word",
    "zh": "房间",
    "pinyin": "fáng jiān",
    "vi": "Phòng",
    "en": "",
    "wordIds": [
     "fang-jian"
    ]
   },
   {
    "startMs": 46200,
    "endMs": 52200,
    "kind": "word",
    "zh": "手机",
    "pinyin": "shǒu jī",
    "vi": "Điện thoại di động",
    "en": "",
    "wordIds": [
     "shou-ji"
    ]
   },
   {
    "startMs": 52200,
    "endMs": 55800,
    "kind": "closing",
    "zh": "",
    "pinyin": "",
    "vi": "Học tiếp các từ HSK 2 trong app nhé!",
    "en": "",
    "wordIds": []
   }
  ]
 },
 {
  "id": "hsk-3",
  "titleVi": "HSK 3: Từ vựng mở rộng",
  "titleEn": "HSK 3: Expanding Words",
  "category": "hsk",
  "durationMs": 55800,
  "chars": "Thầy giáo (thu-sinh bang 1 o5) + học sinh (thu-sinh bang 1 o1)",
  "segments": [
   {
    "startMs": 0,
    "endMs": 4200,
    "kind": "title",
    "zh": "",
    "pinyin": "",
    "vi": "Chào bạn! Ở HSK ba, bạn bắt đầu nói được nhiều tình huống hơn: gia đình, thiên nhiên, học tập, du lịch và sức khỏe.",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 4200,
    "endMs": 10200,
    "kind": "word",
    "zh": "爷爷",
    "pinyin": "yé ye",
    "vi": "Ông nội",
    "en": "",
    "wordIds": [
     "ye-ye"
    ]
   },
   {
    "startMs": 10200,
    "endMs": 16200,
    "kind": "word",
    "zh": "太阳",
    "pinyin": "tài yáng",
    "vi": "Mặt trời",
    "en": "",
    "wordIds": [
     "tai-yang"
    ]
   },
   {
    "startMs": 16200,
    "endMs": 22200,
    "kind": "word",
    "zh": "熊猫",
    "pinyin": "xióng māo",
    "vi": "Gấu trúc",
    "en": "",
    "wordIds": [
     "xiong-mao"
    ]
   },
   {
    "startMs": 22200,
    "endMs": 28200,
    "kind": "word",
    "zh": "考试",
    "pinyin": "kǎo shì",
    "vi": "Kỳ thi",
    "en": "",
    "wordIds": [
     "kao-shi"
    ]
   },
   {
    "startMs": 28200,
    "endMs": 34200,
    "kind": "word",
    "zh": "旅行",
    "pinyin": "lǚ xíng",
    "vi": "Du lịch",
    "en": "",
    "wordIds": [
     "lv-xing"
    ]
   },
   {
    "startMs": 34200,
    "endMs": 40200,
    "kind": "word",
    "zh": "酒店",
    "pinyin": "jiǔ diàn",
    "vi": "Khách sạn",
    "en": "",
    "wordIds": [
     "jiu-dian"
    ]
   },
   {
    "startMs": 40200,
    "endMs": 46200,
    "kind": "word",
    "zh": "健康",
    "pinyin": "jiàn kāng",
    "vi": "Sức khỏe / khỏe mạnh",
    "en": "",
    "wordIds": [
     "jian-kang"
    ]
   },
   {
    "startMs": 46200,
    "endMs": 52200,
    "kind": "word",
    "zh": "市场",
    "pinyin": "shì chǎng",
    "vi": "Chợ",
    "en": "",
    "wordIds": [
     "shi-chang"
    ]
   },
   {
    "startMs": 52200,
    "endMs": 55800,
    "kind": "closing",
    "zh": "",
    "pinyin": "",
    "vi": "Học tiếp các từ HSK 3 trong app nhé!",
    "en": "",
    "wordIds": []
   }
  ]
 },
 {
  "id": "hsk-4",
  "titleVi": "HSK 4: Từ vựng trung cấp",
  "titleEn": "HSK 4: Intermediate Words",
  "category": "hsk",
  "durationMs": 55800,
  "chars": "Thầy giáo (thu-sinh bang 1 o5) + học sinh (thu-sinh bang 1 o1)",
  "segments": [
   {
    "startMs": 0,
    "endMs": 4200,
    "kind": "title",
    "zh": "",
    "pinyin": "",
    "vi": "Chào bạn! HSK bốn là cấp trung cấp: bạn nói về xã hội, kinh tế, giao thông, nghề nghiệp và an toàn. Cùng học tám từ tiêu biểu nhé!",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 4200,
    "endMs": 10200,
    "kind": "word",
    "zh": "饺子",
    "pinyin": "jiǎo zi",
    "vi": "Sủi cảo / bánh chẻo",
    "en": "",
    "wordIds": [
     "jiao-zi"
    ]
   },
   {
    "startMs": 10200,
    "endMs": 16200,
    "kind": "word",
    "zh": "安全",
    "pinyin": "ān quán",
    "vi": "An toàn",
    "en": "",
    "wordIds": [
     "an-quan"
    ]
   },
   {
    "startMs": 16200,
    "endMs": 22200,
    "kind": "word",
    "zh": "经济",
    "pinyin": "jīng jì",
    "vi": "Kinh tế",
    "en": "",
    "wordIds": [
     "jing-ji"
    ]
   },
   {
    "startMs": 22200,
    "endMs": 28200,
    "kind": "word",
    "zh": "社会",
    "pinyin": "shè huì",
    "vi": "Xã hội",
    "en": "",
    "wordIds": [
     "she-hui"
    ]
   },
   {
    "startMs": 28200,
    "endMs": 34200,
    "kind": "word",
    "zh": "交通",
    "pinyin": "jiāo tōng",
    "vi": "Giao thông",
    "en": "",
    "wordIds": [
     "jiao-tong"
    ]
   },
   {
    "startMs": 34200,
    "endMs": 40200,
    "kind": "word",
    "zh": "质量",
    "pinyin": "zhì liàng",
    "vi": "Chất lượng",
    "en": "",
    "wordIds": [
     "zhi-liang"
    ]
   },
   {
    "startMs": 40200,
    "endMs": 46200,
    "kind": "word",
    "zh": "职业",
    "pinyin": "zhí yè",
    "vi": "Nghề nghiệp",
    "en": "",
    "wordIds": [
     "zhi-ye"
    ]
   },
   {
    "startMs": 46200,
    "endMs": 52200,
    "kind": "word",
    "zh": "成功",
    "pinyin": "chéng gōng",
    "vi": "Thành công",
    "en": "",
    "wordIds": [
     "cheng-gong"
    ]
   },
   {
    "startMs": 52200,
    "endMs": 55800,
    "kind": "closing",
    "zh": "",
    "pinyin": "",
    "vi": "Học tiếp các từ HSK 4 trong app nhé!",
    "en": "",
    "wordIds": []
   }
  ]
 },
 {
  "id": "hsk-5",
  "titleVi": "HSK 5: Từ vựng nâng cao",
  "titleEn": "HSK 5: Advanced Words",
  "category": "hsk",
  "durationMs": 55800,
  "chars": "Thầy giáo (thu-sinh bang 1 o5) + học sinh (thu-sinh bang 1 o1)",
  "segments": [
   {
    "startMs": 0,
    "endMs": 4200,
    "kind": "title",
    "zh": "",
    "pinyin": "",
    "vi": "Chào bạn! HSK năm là cấp nâng cao: từ vựng trừu tượng về giá trị, văn minh, tự do và sáng tạo. Cùng học tám từ tiêu biểu nhé!",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 4200,
    "endMs": 10200,
    "kind": "word",
    "zh": "爱心",
    "pinyin": "ài xīn",
    "vi": "tình yêu thương; lòng nhân ái",
    "en": "",
    "wordIds": [
     "ai-xin"
    ]
   },
   {
    "startMs": 10200,
    "endMs": 16200,
    "kind": "word",
    "zh": "安慰",
    "pinyin": "ān wèi",
    "vi": "an ủi; dỗ dành",
    "en": "",
    "wordIds": [
     "an-wei"
    ]
   },
   {
    "startMs": 16200,
    "endMs": 22200,
    "kind": "word",
    "zh": "保险",
    "pinyin": "bǎo xiǎn",
    "vi": "bảo hiểm; an toàn",
    "en": "",
    "wordIds": [
     "bao-xian"
    ]
   },
   {
    "startMs": 22200,
    "endMs": 28200,
    "kind": "word",
    "zh": "创造",
    "pinyin": "chuàng zào",
    "vi": "sáng tạo",
    "en": "",
    "wordIds": [
     "chuang-zao"
    ]
   },
   {
    "startMs": 28200,
    "endMs": 34200,
    "kind": "word",
    "zh": "改革",
    "pinyin": "gǎi gé",
    "vi": "cải cách",
    "en": "",
    "wordIds": [
     "gai-ge"
    ]
   },
   {
    "startMs": 34200,
    "endMs": 40200,
    "kind": "word",
    "zh": "价值",
    "pinyin": "jià zhí",
    "vi": "giá trị",
    "en": "",
    "wordIds": [
     "jia-zhi"
    ]
   },
   {
    "startMs": 40200,
    "endMs": 46200,
    "kind": "word",
    "zh": "文明",
    "pinyin": "wén míng",
    "vi": "văn minh",
    "en": "",
    "wordIds": [
     "wen-ming"
    ]
   },
   {
    "startMs": 46200,
    "endMs": 52200,
    "kind": "word",
    "zh": "自由",
    "pinyin": "zì yóu",
    "vi": "tự do",
    "en": "",
    "wordIds": [
     "zi-you"
    ]
   },
   {
    "startMs": 52200,
    "endMs": 55800,
    "kind": "closing",
    "zh": "",
    "pinyin": "",
    "vi": "Học tiếp các từ HSK 5 trong app nhé!",
    "en": "",
    "wordIds": []
   }
  ]
 },
 {
  "id": "truyen-di-hoc",
  "titleVi": "Truyện: Buổi sáng đi học",
  "titleEn": "Story: Going to School in the Morning",
  "category": "story",
  "durationMs": 27400,
  "chars": "Học sinh đeo hòm sách (thu-sinh bang 2 o5) + thầy giáo (thu-sinh bang 1 o5)",
  "segments": [
   {
    "startMs": 0,
    "endMs": 4200,
    "kind": "title",
    "zh": "",
    "pinyin": "",
    "vi": "Cùng xem truyện ngắn: Buổi sáng đi học. Nghe và đọc theo phụ đề nhé!",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 4200,
    "endMs": 7400,
    "kind": "story",
    "zh": "早上，太阳出来了。",
    "pinyin": "Zǎoshang, tàiyáng chūlái le.",
    "vi": "Buổi sáng, mặt trời đã mọc.",
    "en": "In the morning, the sun came out.",
    "wordIds": [
     "zao-shang",
     "tai-yang"
    ]
   },
   {
    "startMs": 7400,
    "endMs": 10800,
    "kind": "story",
    "zh": "我喝牛奶，吃面包。",
    "pinyin": "Wǒ hē niúnǎi, chī miànbāo.",
    "vi": "Tôi uống sữa bò, ăn bánh mì.",
    "en": "I drink milk and eat bread.",
    "wordIds": [
     "wo",
     "he",
     "niu-nai",
     "chi",
     "mian-bao"
    ]
   },
   {
    "startMs": 10800,
    "endMs": 14000,
    "kind": "story",
    "zh": "八点，我去学校。",
    "pinyin": "Bā diǎn, wǒ qù xuéxiào.",
    "vi": "Tám giờ, tôi đi đến trường.",
    "en": "At eight o’clock, I go to school.",
    "wordIds": [
     "ba",
     "dian",
     "wo",
     "xue-xiao"
    ]
   },
   {
    "startMs": 14000,
    "endMs": 17200,
    "kind": "story",
    "zh": "老师说：“你好！”",
    "pinyin": "Lǎoshī shuō: “Nǐ hǎo!”",
    "vi": "Giáo viên nói: “Xin chào!”",
    "en": "The teacher said: “Hello!”",
    "wordIds": [
     "lao-shi",
     "shuo",
     "ni-hao"
    ]
   },
   {
    "startMs": 17200,
    "endMs": 20600,
    "kind": "story",
    "zh": "我学汉语，读课文。",
    "pinyin": "Wǒ xué Hànyǔ, dú kèwén.",
    "vi": "Tôi học tiếng Hán, đọc bài khóa.",
    "en": "I study Chinese and read the text.",
    "wordIds": [
     "wo",
     "han-yu",
     "du",
     "ke"
    ]
   },
   {
    "startMs": 20600,
    "endMs": 23800,
    "kind": "story",
    "zh": "今天我很高兴。",
    "pinyin": "Jīntiān wǒ hěn gāoxìng.",
    "vi": "Hôm nay tôi rất vui.",
    "en": "Today I am very happy.",
    "wordIds": [
     "jin-tian",
     "wo",
     "xin"
    ]
   },
   {
    "startMs": 23800,
    "endMs": 27400,
    "kind": "closing",
    "zh": "",
    "pinyin": "",
    "vi": "Chạm vào từ trong phụ đề để xem nghĩa và nghe phát âm nhé!",
    "en": "",
    "wordIds": []
   }
  ]
 },
 {
  "id": "truyen-di-cho",
  "titleVi": "Truyện: Đi chợ mua táo",
  "titleEn": "Story: Buying Apples at the Market",
  "category": "story",
  "durationMs": 27000,
  "chars": "Người mua cầm ô (dan-gian bang 2 o2) + nữ chủ tiệm cầm bàn tính (nu-nhan bang 1 o6) + bà gánh rau (dan-gian bang 2 o6) + người gánh đậu phụ (dan-gian bang 2 o1) làm nền chợ",
  "segments": [
   {
    "startMs": 0,
    "endMs": 4200,
    "kind": "title",
    "zh": "",
    "pinyin": "",
    "vi": "Cùng xem truyện ngắn: Đi chợ mua táo. Nghe và đọc theo phụ đề nhé!",
    "en": "",
    "wordIds": []
   },
   {
    "startMs": 4200,
    "endMs": 7400,
    "kind": "story",
    "zh": "今天我去市场。",
    "pinyin": "Jīntiān wǒ qù shìchǎng.",
    "vi": "Hôm nay tôi đi chợ.",
    "en": "Today I go to the market.",
    "wordIds": [
     "jin-tian",
     "wo",
     "shi-chang"
    ]
   },
   {
    "startMs": 7400,
    "endMs": 10600,
    "kind": "story",
    "zh": "我想买苹果。",
    "pinyin": "Wǒ xiǎng mǎi píngguǒ.",
    "vi": "Tôi muốn mua táo.",
    "en": "I want to buy apples.",
    "wordIds": [
     "wo",
     "mai-buy",
     "ping-guo"
    ]
   },
   {
    "startMs": 10600,
    "endMs": 13800,
    "kind": "story",
    "zh": "苹果多少钱？",
    "pinyin": "Píngguǒ duōshao qián?",
    "vi": "Táo bao nhiêu tiền?",
    "en": "How much are the apples?",
    "wordIds": [
     "ping-guo",
     "duo-shao",
     "qian"
    ]
   },
   {
    "startMs": 13800,
    "endMs": 17000,
    "kind": "story",
    "zh": "不贵，很便宜。",
    "pinyin": "Bú guì, hěn piányi.",
    "vi": "Không đắt, rất rẻ.",
    "en": "Not expensive, very cheap.",
    "wordIds": [
     "bu",
     "gui",
     "pian-yi"
    ]
   },
   {
    "startMs": 17000,
    "endMs": 20400,
    "kind": "story",
    "zh": "我买三个苹果。",
    "pinyin": "Wǒ mǎi sān gè píngguǒ.",
    "vi": "Tôi mua ba quả táo.",
    "en": "I buy three apples.",
    "wordIds": [
     "wo",
     "mai-buy",
     "san",
     "ping-guo"
    ]
   },
   {
    "startMs": 20400,
    "endMs": 23400,
    "kind": "story",
    "zh": "谢谢，再见！",
    "pinyin": "Xièxie, zàijiàn!",
    "vi": "Cảm ơn, tạm biệt!",
    "en": "Thank you, goodbye!",
    "wordIds": [
     "xie-xie",
     "zai-jian"
    ]
   },
   {
    "startMs": 23400,
    "endMs": 27000,
    "kind": "closing",
    "zh": "",
    "pinyin": "",
    "vi": "Chạm vào từ trong phụ đề để xem nghĩa và nghe phát âm nhé!",
    "en": "",
    "wordIds": []
   }
  ]
 }
];

export function videoById(id) {
  return VIDEOS.find((v) => v.id === id) || null;
}

export function videosByCategory(cat) {
  return VIDEOS.filter((v) => v.category === cat);
}

export function videoTitle(video, lang) {
  if (!video) return '';
  return lang === 'en' ? video.titleEn : video.titleVi;
}

// Mốc phụ đề tại thời điểm posMs (ms): đoạn chứa posMs, hoặc null khi ngoài khoảng.
export function segmentAt(video, posMs) {
  if (!video || !Array.isArray(video.segments)) return null;
  const p = Math.max(0, posMs || 0);
  return video.segments.find((s) => p >= s.startMs && p < s.endMs) || null;
}

// Định dạng thời lượng: 75400 -> "1:15"; 3723000 -> "1:02:03".
export function formatDuration(ms) {
  const total = Math.max(0, Math.round((ms || 0) / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const ss = String(s).padStart(2, '0');
  if (h > 0) return h + ':' + String(m).padStart(2, '0') + ':' + ss;
  return m + ':' + ss;
}

// ---------- Tiến độ xem (lưu theo tài khoản ở storage.js) ----------

export const WATCHED_PCT = 90; // xem >= 90% coi như đã xem xong

export function emptyVideoProgress() {
  return {};
}

// Ghi vị trí xem của một video: trả map MỚI, không sửa map cũ.
// posMs/durMs được kẹp trong [0, durMs]; watched giữ nguyên một khi đã đạt.
export function recordVideoProgress(map, videoId, posMs, durMs) {
  const next = Object.assign({}, map || {});
  const dur = Math.max(0, Math.round(durMs || 0));
  const pos = Math.max(0, Math.min(dur || Number.MAX_SAFE_INTEGER, Math.round(posMs || 0)));
  const prev = next[videoId] || {};
  const pct = dur > 0 ? Math.min(100, Math.round((pos / dur) * 100)) : 0;
  next[videoId] = {
    posMs: pos,
    durMs: dur || prev.durMs || 0,
    watched: !!(prev.watched || pct >= WATCHED_PCT),
  };
  return next;
}

export function videoProgressOf(map, videoId) {
  const rec = (map || {})[videoId] || null;
  if (!rec) return { posMs: 0, durMs: 0, pct: 0, watched: false };
  const pct = rec.durMs > 0 ? Math.min(100, Math.round((rec.posMs / rec.durMs) * 100)) : 0;
  return { posMs: rec.posMs || 0, durMs: rec.durMs || 0, pct, watched: !!rec.watched };
}

// Vị trí xem tiếp: chỉ tiếp tục khi đang xem dở (0 < pct < WATCHED_PCT), còn lại phát từ đầu.
export function resumePositionMs(map, videoId) {
  const rec = videoProgressOf(map, videoId);
  if (rec.watched || rec.pct <= 0 || rec.pct >= WATCHED_PCT) return 0;
  return rec.posMs;
}
