# Chineasy Lab — tiến độ

## 2026-12-08 — bản 1.37.0: Đàm thoại bằng video (335 test PASS)

- **Nâng phiên bản 1.36.0 → 1.37.0** (package.json, app.json, src/version.js nhất quán; runtimeVersion theo policy appVersion nên đổi theo).
- **Đàm thoại bằng video** (`src/screens/VideoConversationScreen.js` + `src/data/videoconv.js`, mở từ tab Hội thoại): sân khấu hoạt hình trong app, 2 nhân vật + khung cảnh bằng icon SVG tự vẽ; 4 bài hội thoại phân loại theo chức năng (chào hỏi / thương lượng / ước lượng / khác), đủ 20/20 câu có giọng thu sẵn Edge TTS (19 file mp3 mới, manifest `tools/audio-manifest-dialog.json`); phát theo nhịp đúng thứ tự câu + đúng vai; chế độ đóng vai (câu vai mình chờ người học nói, câu vai kia vẫn phát). Khóa i18n đàm thoại video đủ 5 tiếng.
- Test offline 335 PASS / 0 FAIL (324 cũ + 11 cho Đàm thoại bằng video). Chưa kiểm chứng giao diện + phát lại trên máy thật — chờ Bui cài thử APK 1.37.0 (vẫn chờ token Expo).

## 2026-12-08 — bản 1.36.0: giọng đọc thu sẵn cấp 1–3 + Mạng từ (324 test PASS)

- **Nâng phiên bản 1.35.0 → 1.36.0** (package.json, app.json, src/version.js nhất quán; runtimeVersion theo policy appVersion nên đổi theo).
- **Giọng đọc tiếng Trung thu sẵn bằng Edge TTS** (Bui phán 4 giọng "đều ok" ngày 2026-12-08; Kokoro offline đã loại vì "không hay"; VieNeu không đọc được tiếng Trung): 1.839 file mp3 giọng nữ Xiaoxiao cho toàn bộ từ + câu ví dụ cấp HSK 1–3 (manifest: cấp 1: 445 mục, cấp 2: 441 mục, cấp 3: 966 mục; 13 text trùng giữa các cấp nên chung file theo hash), 20,52 MB trên đĩa, đóng gói trong `assets/audio/`, tra theo hash nội dung (`src/data/audio-cache.js`, `src/data/audio-files.js`); `src/speech.js` thử phát file thu sẵn trước, không có file mới rơi về giọng hệ thống; nội dung người học tự gõ luôn dùng giọng hệ thống. Script sinh hàng loạt `tools/generate-audio.py` + manifest `tools/audio-manifest-hsk*.json`. Cấp 4–6 + hội thoại/truyện chưa sinh (đóng gói hết ước tính ~120 MB) — để tải khi cần sau.
- **Mạng từ** (`src/data/word-web.js` + `src/screens/WordWebScreen.js`, mở từ màn Từ điển): từ trung tâm + tối đa 14 từ liên quan từ dữ liệu thật của app (chung chữ Hán, nghĩa gần, cùng chủ đề), không bịa thêm; màu nút theo 3 nhóm cấp (Tiểu học xanh lá, Trung bình xanh dương, Nâng cao cam) khớp ảnh mẫu Bui gửi; bố cục nút không chồng lấn, ổn định. Test Mạng từ đã đăng ký vào `test/run-tests.mjs` (mục 13, sau khối confusables), 38 check; file độc lập `test/word-web.mjs` giữ nguyên.
- Test offline 324 PASS / 0 FAIL (286 cũ + 38 Mạng từ). Chưa kiểm chứng giao diện + phát lại trên máy thật — chờ Bui cài thử APK 1.36.0 (vẫn chờ token Expo).

## 2026-12-08 — bản 1.35.0: cảnh báo HSK 3.0 lên APK (277 test PASS)

- **Nâng phiên bản 1.34.1 → 1.35.0** (package.json, app.json, src/version.js nhất quán; runtimeVersion theo policy appVersion nên đổi theo).
- Đưa lên bản dựng mới: dữ liệu đối chiếu HSK 3.0 đã xác minh từng từ (`src/data/hsk30.js`: chuẩn 2021 khớp 4.479/4.990 từ, thiếu 6.613; đề cương thi 2025 khớp 4.764 từ, thiếu 6.236) + thẻ cảnh báo vàng trong màn Bộ thẻ HSK hiện số thật (đủ 5 tiếng).
- Test offline 277 PASS / 0 FAIL. Chưa kiểm chứng giao diện trên máy thật — chờ Bui cài thử APK 1.35.0.

## 2026-12-08 — đối chiếu từng từ với danh sách HSK 3.0 chính thức (277 test PASS)

- **Số thật sau đối chiếu từng từ theo chữ Hán** (script `.hsk-work/hsk30-match.mjs` + `.hsk-work/hsk2025-match.mjs`; danh sách tham chiếu chỉ để trong `.hsk-work/`, không nhúng vào app): chuẩn GF0025-2021 khớp 4.479/4.990 từ, thiếu 6.613 từ tới cấp 9; đề cương thi 11/2025 (dùng cho kỳ thi 13/12/2026) khớp 4.764 từ, thiếu 6.236 từ. Số lượng từng cấp của cả hai danh sách đã kiểm khớp chính xác với bảng công bố (11.092 và 11.000), đối chiếu chéo qua 3 nguồn độc lập.
- **Ước tính trước sai nhiều:** khớp thật cấp 1–6 cao hơn hẳn ước tính (vd. cấp 3: 1.357 thay vì 300–600) vì bảng tương ứng cấp cũ → mới quá hẹp; nhưng tổng thiếu tệ hơn (6.613 thay vì 6.102) vì 511 từ của app không nằm trong danh sách 2021 — gồm cả 你好, 兔子, 粉色 (điểm lạ có thật của danh sách chính thức). Đề cương 2025 đã đưa trở lại 361 từ trong số đó.
- **Cập nhật `src/data/hsk30.js` + câu chữ cảnh báo 5 tiếng** sang trạng thái đã xác minh; màn Bộ thẻ HSK giờ hiện số thật. Test offline 277 PASS / 0 FAIL (270 cũ + 7 cho HSK 3.0). Chưa kiểm chứng giao diện trên máy thật — số mới sẽ hiện khi dựng bản APK mới.

## 2026-12-08 — bản đồ đối chiếu HSK 3.0 + cảnh báo lỗ hổng trong app (276 test PASS)

- **Bản đồ HSK 3.0** (`src/data/hsk30.js`, logic thuần): chuẩn GF0025-2021 đã kiểm chứng (9 cấp, 11.092 từ; cấp 7–9 chung một danh sách); số từ app theo cấp cũ đo thật từ code (150/150/300/650/1.247/2.493 = 4.990); độ phủ từng cấp mới tính dạng khoảng theo bảng tương ứng gần đúng (cấp cũ → cấp mới), vì số từ rơi vào từng cấp mới là chưa biết. Kết quả: thiếu khoảng 6.102 từ (55%) tới cấp 9; riêng dải cao cấp 7–9 thiếu 5.636 từ.
- **Cảnh báo trong app** (màn Bộ thẻ HSK): thẻ vàng hiện bảng 9 cấp mới (cần bao nhiêu từ · app có khoảng bao nhiêu · thiếu bao nhiêu) + ghi rõ kỳ thi HSK 1–6 mới bắt đầu toàn cầu 13/12/2026 và dòng “chưa xác minh từng từ”. Đủ 5 tiếng (Việt/Anh/Trung/Hàn/Nhật).
- **Giới hạn trung thực:** app chưa đối chiếu từng từ với danh sách từ chính thức của HSK 3.0 — mọi số phủ là ước tính theo số lượng, số khớp thật có thể thấp hơn; đề cương thi 11/2025 (mục tiêu lũy kế 300/500/1.000/2.000/3.600/5.400) mới theo nguồn thứ cấp, chưa đối chiếu văn bản chính thức trên chinesetest.cn. Không bịa từ vựng mới — dữ liệu chỉ có số lượng.
- Test offline 276 PASS / 0 FAIL (270 cũ + 6 mới cho HSK 3.0). Chưa kiểm chứng giao diện trên máy thật — cảnh báo sẽ hiện khi dựng bản APK mới.

## 2026-12-03 — bản 1.32: XP + linh vật Bảo Bảo + nhiệm vụ ngày + ăn mừng + combo (259 test PASS)

Theo phán Bui 17:06 ngày 2026-12-03 "ứng dụng còn quá đơn giản không gây hứng
thú cho người học" (sau khi 1.31.0 sửa gốc crash `False` trong Illustration.js):

- **XP + cấp độ** (src/data/xp.js, logic thuần): XP suy ra từ nhật ký hoạt động
  (từ mới +10, đúng +2, sai +1, phiên +15, đạt mục tiêu ngày +25, nhiệm vụ +20)
  nên người học cũ được cộng cho phần đã học. Cấp theo đường cong 50·L·(L−1).
- **Linh vật Bảo Bảo** (CompanionCard, gấu trúc SVG tự vẽ nguyên bản): 5 giai
  đoạn lớn theo cấp (con non → học giả đội mũ), biểu cảm theo tâm trạng (chuỗi
  ngày + hôm nay đã học chưa), nhún nhẹ khi vui; hiện ở đầu Học thêm + Tiến độ
  cùng thanh XP chạy mượt.
- **Nhiệm vụ ngày**: 3 nhiệm vụ/ngày chọn xác định theo ngày (học từ mới / trả
  lời câu / trả lời đúng / hoàn thành lượt học), thanh tiến độ từng nhiệm vụ.
- **Ăn mừng toàn màn hình** (Celebration): thẻ bật nảy + giấy màu rơi khi lên
  cấp / đạt mục tiêu ngày / xong hết nhiệm vụ; 3 tiếng mới tự tổng hợp
  (levelup/combo/quest.wav).
- **Combo trắc nghiệm**: chuỗi đúng liên tiếp ≥3 hiện huy hiệu "Combo xN" bật
  nảy, tiếng combo ở x5/x10.
- Chuỗi mới đủ 5 tiếng. Test offline 259 PASS / 0 FAIL. Version 1.32.0.
  Chưa kiểm chứng trên máy thật — chờ Bui cài thử.

## 2026-12-01 — bản 1.26: sửa crash mở app · gợi nhớ đủ 5 tiếng · video HSK 4–5 (247 test PASS)

Theo lệnh Bui 13:27 ngày 2026-12-01 "3 cái cuối trước" + báo khẩn 13:29 APK 1.25.0
cài xong không mở được ("Chineasy Lab tiếp tục dừng"):

- **Sửa crash lúc mở app**: nguyên nhân khả nghi nhất là module nhận diện giọng
  nói expo-speech-recognition 0.3.2 (mới thêm ở v1.25) được nạp ngay lúc khởi
  động — App.js import mọi màn hình, SpeakScreen → src/asr.js require gói ở module
  scope → native module được tạo ngay khi mở app. Đã chuyển cả ASR (src/asr.js)
  và in phiếu (src/print.js) sang nạp lười: chỉ require khi người học dùng tính
  năng. Kèm sửa recognizeOnce: nghe sự kiện 'end' để trả lỗi ngay thay vì treo
  10 giây. Chưa kiểm chứng được trên máy thật từ máy dựng — chờ Bui cài 1.26.0
  (checklist trong README). Nếu vẫn dừng, cần: model máy + phiên bản Android +
  ảnh chụp màn hình (và nếu được, logcat).
- **Gợi nhớ tượng hình zh/ko/ja**: tự soạn cho toàn bộ 4.990 từ (13 lô dịch,
  kiểm khớp 100%: thiếu 0, rỗng 0), gộp vào src/i18n/meanings.js
  (HINTS_ZH/KO/JA), hintOf dùng đúng tiếng, thiếu thì rơi về Việt. Test mới phủ
  zh/ko/ja khác bản Việt.
- **Video HSK 4 + HSK 5**: dựng bằng mã như v1.21 (1280×720, 24fps, ~56 giây,
  10 mốc phụ đề, Piper TTS zh+vi, sprite thầy/học sinh). HSK 4: 饺子 安全 经济
  社会 交通 质量 职业 成功; HSK 5: 爱心 安慰 保险 创造 改革 价值 文明 自由.
  Màn Video bài học nay 10 video. Đã kiểm ffprobe + khung hình mẫu.
- Test offline 247 PASS / 0 FAIL. Version 1.26.0.

## 2026-11-30 — bản 1.25: đủ từ HSK 1–6 (4.990 từ) · ASR chấm phát âm · đồng bộ nhiều thiết bị · in phiếu trực tiếp (246 test PASS)

Theo lệnh Bui 19:21 ngày 2026-11-30 "Mau làm hết tính năng đi" + "Xong build app apk":

- **HSK 5 + HSK 6 đủ theo danh sách HSK 2.0 công khai** (chữ Hán + Pinyin + phồn
  thể từ danh sách chuẩn; nghĩa tự soạn đủ 5 tiếng): thêm 3.721 từ (HSK 5: 1.228,
  HSK 6: 2.493) + gán lại cấp 69 từ cho đúng chuẩn. Tổng app **4.990 từ**, phân bổ
  150/150/299/583/1.308/2.500 (HSK 3/4 thấp hơn số danh sách vì từ thuộc HSK 5–6
  đã chuyển đúng cấp). 311 nhóm chủ đề mới (chia đều 11–12 từ/nhóm, tên đủ 5
  tiếng), lộ trình thêm cấp 60–215 (tổng 215 cấp). Ví dụ + gợi nhớ theo mẫu xoay
  vòng như đợt HSK 4 (giới hạn: câu ví dụ mẫu chung, không phải câu riêng từng từ);
  hình SVG quay vòng bộ hình sẵn có. Bảng phồn thể bổ sung 644 cặp chữ trích từ
  danh sách (đã rà tay loại 35 cặp sai khi áp chung + sửa 3 cặp về dạng chuẩn).
- **ASR chấm phát âm** (expo-speech-recognition 0.3.2): module src/asr.js nạp
  phòng thủ, chấm theo mức khớp transcript (Dice trên ký tự); tích hợp vào thẻ chữ
  + màn Luyện nói, hiện transcript nghe được, giữ ghi âm dự phòng. Giới hạn: chỉ
  chạy bản dựng EAS/dev build (không chạy Expo Go), cần máy có dịch vụ nhận diện
  zh-CN, chưa kiểm chứng trên máy thật.
- **Đồng bộ nhiều thiết bị hoàn thiện phía app**: logic thuần mở rộng
  (validateSyncConfig, dựng yêu cầu Supabase REST đẩy/kéo, quyết định hướng,
  khóa người dùng theo tài khoản app) + tầng gọi mạng src/syncclient.js (kéo →
  gộp mới nhất thắng → đẩy bản gộp → áp về máy) + thẻ Đồng bộ trong màn Tiến độ
  (điền Project URL + anon key, bật/tắt, nút Đồng bộ ngay, SQL tạo bảng gợi ý).
  KHÔNG tự tạo tài khoản dịch vụ — Bui có tài khoản Supabase là bật được.
- **Phiếu luyện viết**: thêm nút "In phiếu ngay" (expo-print, nạp phòng thủ;
  thiếu module thì quay về Chia sẻ).
- **Nghĩa Hàn/Nhật của 576 từ HSK 4**: thay bản tạm tiếng Anh bằng bản dịch thật
  (nghĩa + ví dụ theo mẫu).
- Còn giới hạn (ghi rõ): học nhóm trực tuyến + xếp hạng tuần vẫn trên máy (cần
  máy chủ); gợi nhớ tượng hình chỉ có Việt + Anh (zh/ko/ja tạm hiện tiếng Việt);
  ví dụ HSK 5–6 theo mẫu chung; ASR + in trực tiếp chưa kiểm máy thật.
- Test offline 246 PASS / 0 FAIL. Version 1.25.0.

## 2026-11-30 — bản 1.24: 36 tính năng + lộ trình từ số 0, HSK 4 đủ 600 từ (243 test PASS)

(Chi tiết trong README mục "Tính năng mới v1.24".)

## 2026-11-30 — bản 1.23: Tạo truyện của tôi · Thẻ chữ & logic chữ · Vòng học 4 phần (SRS là cốt lõi, 225 test PASS)

Theo lệnh Bui 18:42 ngày 2026-11-30 "Xem 2 video tạo giao diện chức năng giống"
(video Chineasy Story Builder + video review app Chineasy) và nhấn mạnh 18:46
"Phương pháp học lặp lại ngắt quãng" — làm 3 tính năng KIỂU tương tự bằng nội
dung/hình tự soạn nguyên bản, không chép tài sản Chineasy:

- **Tạo truyện của tôi** (src/data/storybuilder.js + StoryBuilderScreen): chạm
  chữ đã học ghép thành truyện ngắn (4 truyện mẫu tự soạn), đổi chỗ/bỏ chữ,
  xem chữ Hán + Pinyin + nghĩa từng chữ, nghe đọc, lưu theo tài khoản
  (khóa chineasylab.mystories.v1, tối đa 50 truyện, reset tiến độ không xóa).
- **Thẻ chữ & logic chữ** (src/data/charcard.js + CharCardScreen): chữ lớn +
  hình tượng hình + khối "Logic của chữ" (thành phần từ Gạch xây chữ + Bộ thủ
  nâng cao, cấu trúc ghép), nút nghe + luyện nói ghi âm chấm điểm ngay trên thẻ
  (component SpeakPractice dùng chung); bộ thẻ từ đã học xếp từ đến hạn ôn trước.
- **Vòng học 4 phần** (src/data/flow.js + FlowScreen): Học → Ôn → Kiểm tra →
  Luyện nói, mỗi vòng 5 từ. **SRS là cốt lõi**: từ đến hạn ôn học trước (huy
  hiệu ⏰ + dòng nhắc), ôn xong mới học từ mới; kết quả kiểm tra + nói từng từ
  đổi thành mức chấm SRS (sai → 'again' ôn lại ngay, đúng nhưng nói yếu →
  'hard', tốt → 'easy') cập nhật lịch ôn ngay khi xong vòng.
- Chuỗi giao diện mới + Hướng dẫn mục 18 đủ 5 tiếng; 3 tính năng miễn phí.
- Test offline 225 PASS / 0 FAIL; esbuild parse JSX các màn hình mới OK.
- Version 1.23.0 (số tiếp sau v1.22 HSK đã commit). Chưa dựng APK — chờ Bui
  lệnh riêng.

## 2026-11-30 — bản 1.22: đủ từ vựng HSK 1–3 (693 từ, 218 test PASS)

Theo lệnh Bui 16:36 ngày 2026-11-30 "Làm đủ từ của hsk đy": bổ sung đủ danh sách
HSK 2.0 chính thức cho HSK 1 (150), HSK 2 (150), HSK 3 (300) — đối chiếu 2 nguồn
độc lập (thepurelanguage + chill-chinese/MDBG); từ 过 có ở cả HSK2/HSK3 chính thức
nên gắn vào HSK3 để mỗi từ một cấp duy nhất. Thêm 463 từ mới (HSK1 thiếu 87,
HSK2 thiếu 115, HSK3 thiếu 261), tổng app 693 từ / 69 nhóm chủ đề / lộ trình 35 cấp.
Phân bổ: HSK 1: 150 · HSK 2: 150 · HSK 3: 300 · HSK 4: 74 · HSK 5: 19 (93 từ cũ
ngoài danh sách HSK 1–3 gom về cấp 4–5; 18 từ cũ gắn lại cấp cho đúng chuẩn).

- Mỗi từ mới đủ như từ cũ: chữ Hán, Pinyin, nghĩa đủ 5 tiếng, câu ví dụ song ngữ
  (+ dịch Anh/Hàn/Nhật), câu gợi nhớ tượng hình Việt + Anh, minh họa SVG tự vẽ
  (463 hình mới, tổng 691 khóa hình). Nội dung tự soạn nguyên bản.
- 46 nhóm chủ đề mới (Đại từ, Tính từ 1–5, Động từ 1–8, Thể thao, Lượng từ 1–2,
  Số & lượng, Thời gian 2–3, Phương hướng, Địa điểm, Thời tiết & mùa, Đồ vật 2–4,
  Ăn uống 2, Sinh hoạt, Học tập 2, Việc & đời sống, Từ chức năng 1–8, Từ hỏi,
  Cảm xúc & xã hội, Màu sắc 2, Từ khác 1–2) — tên đủ 5 tiếng; lộ trình thêm
  cấp 13–35 (2 nhóm/cấp), tên cấp đủ 5 tiếng.
- Bảng phồn thể bổ sung 94 mục cho chữ mới + 3 đối chiếu theo từ cho 发
  (发现/发电子/发一封 → 發).
- Test offline 218 PASS / 0 FAIL (cập nhật số đếm 693/69/35 + phân bổ HSK mới);
  parse JSX toàn bộ Illustration.js hợp lệ; kiểm lại trên bản giải nén sạch.
- Version 1.22.0 (cây đã ở 1.21.0 sau đợt Video bài học nên bản này là 1.22,
  không giữ số 1.20 như dự kiến ban đầu). Chưa dựng APK — chờ Bui lệnh riêng.
  HSK 4–6 làm đợt sau.

## 2026-11-30 — bản 1.21: Video bài học (8 video dựng bằng mã, 218 test PASS)

Theo lệnh Bui 16:39 ngày 2026-11-30 "Làm cả 3" + 16:40 "Thì ghép vô làm video"
(ghép nhân vật bộ sprite 7000 vào video). Sinh video AI bị chặn khu vực (403)
nên video dựng bằng mã: `tools-video/render.py` (PIL vẽ hình + nhân vật sprite
diễn + Piper TTS offline tiếng Trung/tiếng Việt + ffmpeg xuất MP4 720p).
Màn "Video bài học" (VideoScreen, expo-av) trong Học thêm: danh sách 3 mục,
trình phát phát/tạm dừng + thanh tua + ±10 giây + hiện/ẩn phụ đề, phụ đề theo
mốc thời gian chạm từ tra nghĩa, tiến độ xem lưu theo tài khoản.

- **Pinyin 1: Thanh mẫu** (118s, 2,59 MB) — 23 thanh mẫu theo 6 nhóm + sơ đồ
  miệng/lưỡi; nhân vật: thầy giáo + học sinh.
- **Pinyin 2: Vận mẫu** (107s, 1,89 MB) — 24 vận mẫu 3 nhóm + sơ đồ miệng.
- **Pinyin 3: Thanh điệu** (60s, 1,08 MB) — bảng ma 4 thanh + thanh nhẹ, đường
  cong thanh điệu, 8 âm luyện (ba/shi).
- **HSK 1** (56s, 1,44 MB) — 你好， 谢谢， 我， 水， 猫， 老师， 学校， 中国 + ví dụ.
- **HSK 2** (56s, 1,44 MB) — 眼睛， 红色， 牛奶， 鱼， 雪， 自行车， 房间， 手机.
- **HSK 3** (56s, 1,54 MB) — 爷爷， 太阳， 熊猫， 考试， 旅行， 酒店， 健康， 市场.
- **Truyện: Buổi sáng đi học** (27s, 0,82 MB) — học sinh đeo hòm sách đi học,
  gặp thầy giáo.
- **Truyện: Đi chợ mua táo** (27s, 0,97 MB) — người mua cầm ô hỏi giá, người
  bán cầm bàn tính sau quầy táo, nền chợ gánh rau/gánh đậu phụ.
- Tổng 8 video ≈ 11,8 MB. Đợt sau: HSK 4–5, thêm truyện, thêm bài Pinyin.
- Lưu ý: đợt bổ sung đủ từ HSK 1–3 (giữ v1.20) chạy song song, chưa commit tại
  thời điểm đóng v1.21 — commit v1.21 nằm trực tiếp trên v1.19.

## 2026-11-30 — bản 1.18: đủ 12 tính năng vòng 4 (210 test PASS, đã đóng zip + push GitHub)

Theo lệnh Bui chốt thẻ chọn 15:49 ngày 2026-11-30 "đủ 12 tính năng vòng 4"
(cả 12 đều miễn phí, nội dung tự soạn nguyên bản, giao diện + Hướng dẫn đủ
5 tiếng; riêng bài kiểm tra HSK từng cấp nằm trong màn HSK vốn là Premium):

- **Chính tả câu dài & điền từ hội thoại** (longdict.js + LongDictScreen): câu
  ví dụ ≥8 chữ Hán, chấm theo % ký tự đúng (đạt 80% qua — số tạm); điền từ còn
  thiếu vào câu thoại, 4 lựa chọn ưu tiên cùng nhóm.
- **Học qua tin ngắn tự soạn** (news.js + NewsScreen): 6 bài tin × 5 câu + 3 câu
  hỏi đọc hiểu; chạm từ (tokenizeLine) tra nghĩa + nghe, nghe từng câu.
- **Sổ tay ngữ pháp + bài tập theo cấp** (grammarnotebook.js + GrammarNoteScreen;
  grammar.js thêm trường level 1–3 cho 24 điểm + makeGrammarExercise): tab bài
  tập theo cấp + tab sổ tay CRUD (tối đa 200 mục — số tạm), lưu điểm sai vào sổ.
- **Ghép câu tốc độ theo chủ đề** (sentencerace.js + SentenceRaceScreen): 10 chủ
  đề đời sống, 60 giây (số tạm), điểm gốc 10 + thưởng tốc độ ≤10 (số tạm).
- **Luyện viết đoạn văn ngắn** (writing.js + WritingScreen): 6 đề, từ gợi ý chạm
  nghe/chèn, câu mở đầu mẫu, chấm tham khảo 60 điểm từ gợi ý + 40 điểm độ dài
  (40 chữ Hán trọn điểm — số tạm); nháp lưu theo đề.
- **Kiểm tra định kỳ cuối tuần** (weeklytest.js + WeeklyTestScreen): nghe 5 +
  đọc 10 + viết 5 + nói 3 (số tạm), kỳ hạn 7 ngày (số tạm), điểm từng kỹ năng.
- **Lộ trình HSK 1→3 + bài kiểm tra từng cấp** (hsk.js mở rộng + HskScreen):
  10 câu/cấp, đạt 80% qua (số tạm), mở cấp khi học ≥80% cấp trước hoặc qua
  kiểm tra (số tạm).
- **Từ vựng theo ngành nghề**: +40 từ (Du lịch & tham quan, Kinh doanh, Y tế &
  sức khỏe, Công nghệ & internet) đủ 5 tiếng + 40 hình SVG mới + bảng giản→phồn
  mở rộng; tổng 230 từ / 23 nhóm / lộ trình 12 cấp.
- **Thẻ học hai mặt từ sổ tay** (nbflash.js + NbFlashScreen): lật thẻ tự chấm +
  đố nghĩa (cần ≥4 mục sổ tay).
- **Nhắc ôn thông minh** (smarthour.js + thẻ ở Tiến độ; activity.js ghi giờ học):
  đoán giờ quen thuộc (tối thiểu 3 mẫu — số tạm), mặc định 19:00, định danh
  thông báo riêng không đụng nhắc khác.
- **Thống kê phát âm theo âm tiết** (speakstats.js + SpeakStatsScreen; SpeakScreen
  + WeeklyTestScreen ghi mỗi lần nói): giữ 200 lần gần nhất (số tạm), âm yếu
  dưới 60 điểm (số tạm).
- **Học nhóm gia đình** (family.js + FamilyScreen; storage.loadProfileSummaries):
  bảng điểm mọi hồ sơ trên máy, đổi hồ sơ qua màn tài khoản (không bỏ mật khẩu).
- i18n: +132 khóa × 5 tiếng, Hướng dẫn mục 15 × 5 tiếng; version 1.18.0.
- Kiểm chứng: `node test/run-tests.mjs` **210 PASS / 0 FAIL**; parse JSX sạch
  toàn bộ file mới; kiểm lại trên bản giải nén sạch từ zip. CHƯA dựng APK
  (chờ lệnh riêng của Bui), chưa chạy máy thật.

## 2026-11-30 — bản 1.17: đủ 12 tính năng vòng 3 (đã viết xong mã, CHƯA chạy test)

Theo lệnh Bui 15:08 ngày 2026-11-30 "Làm đủ 12 tính năng vòng 3" (cả 12 đều
miễn phí, nội dung tự soạn nguyên bản, giao diện + Hướng dẫn đủ 5 tiếng):

- **Thẻ ghi nhớ kiểu Anki** (src/data/anki.js + AnkiScreen): hàng đợi từ đến hạn
  + tối đa thẻ mới/ngày, chấm 4 mức Quên/Khó/Nhớ/Dễ hiện khoảng cách dự kiến,
  mức Dễ giãn ×1,3 + 1 ngày; chấm thẻ mới tự đánh dấu đã học.
- **Phim ngắn tự vẽ** (films.js + FilmScreen): 2 phim hoạt hình vẽ trong app
  (ghi rõ không phải video quay thật), phụ đề chạy theo, chạm từ tra nghĩa +
  nghe; xem hết phim ghi lượt học + đưa từ trong phim vào lịch ôn.
- **Nghe chép chính tả** (dictation.js + DictationScreen): 2 chế độ chữ Hán /
  Pinyin, chấm ngay, hiện số ký tự đầu đã đúng.
- **Ghép câu từ mảnh từ** (sentence.js + SentenceScreen): tách câu khớp từ vựng
  dài nhất, mảnh 3–9, chạm theo thứ tự.
- **Từ điển tra nhanh** (dictionary.js + DictionaryScreen): tra chữ/Pinyin/nghĩa
  trên từ vựng + gạch + chữ ghép + sổ tay; chi tiết từ có bộ phận, chữ ghép,
  ghi chú cá nhân.
- **Bộ thủ nâng cao** (radicals.js + RadicalScreen): 40 thành phần mới + 28 chữ
  phức tạp có cấu trúc trái–phải/trên–dưới/bao quanh, xem chữ + trò ghép chữ.
- **Báo cáo tuần** (report.js + ReportScreen): 7 ngày gần nhất + so sánh 7 ngày
  trước (từ mới, độ chính xác, lượt học, ngày đạt mục tiêu, từ hay sai nhất).
- **Chế độ trẻ em** (kids.js + KidsScreen): 5 nhóm gần gũi, hình to ít chữ màu
  tươi, chạm nghe + đố vui chọn hình 3 lựa chọn.
- **Ghi chú cá nhân từng từ** (notes.js; storage KEY_NOTES theo tài khoản): nút
  ✏️ ở danh sách từ + trong từ điển; xóa tiến độ KHÔNG xóa ghi chú, xóa tài
  khoản mới xóa.
- **Xuất tiến độ ra JSON** (export.js; thẻ ở Tiến độ): định dạng
  `chineasy-lab-progress` v1, chia sẻ qua nút Chia sẻ của hệ điều hành.
- **Nhắc ôn từ đến hạn** (duereminder.js; thẻ ở Tiến độ): thông báo cục bộ theo
  giờ chọn, identifier riêng không đụng nhắc học hằng ngày; đặt lại khi mở app.
- **Âm gần giống nhau** (confusables.js + ConfusableScreen): 7 nhóm, 21 cặp từ
  dễ nhầm; xem cặp từ + đố nghe chọn từ.
- **Số tạm chờ Bui phán**: thẻ mới Anki/ngày = 10; ghi chú tối đa 200 ký tự;
  chính tả 8 câu/lượt; ghép câu 8 câu, mảnh 3–9; đố trẻ em 6 câu; mức Dễ của
  Anki giãn ×1,3 + 1 ngày; nội dung thông báo nhắc ôn tính số từ lúc đặt lịch.
- Test offline: đã thêm ~17 kiểm cho 12 tính năng + chuỗi v1.17/Hướng dẫn 14
  đủ 5 tiếng (dự kiến 171 → ~188 PASS) — **CHƯA CHẠY**: bước thực thi (chạy
  suite, đóng zip + kiểm bản giải nén sạch, git push) đang chờ phép rõ ràng.
  Version đã bump 1.17.0 (app.json + package.json). Chưa dựng APK EAS.
- **Giao diện gọn hơn (lệnh Bui 15:20 ngày 2026-11-30)**: bỏ hàng nút chọn
  ngôn ngữ + hàng Dạng chữ ở đầu màn hình chính; chuyển vào thẻ **Cài đặt**
  trong tab Tiến độ (cùng chỗ với âm thanh, nhắc học, nhắc ôn, xuất tiến độ).
  Đầu màn hình chỉ còn tên app + nút tài khoản. Hướng dẫn mục 5 + 11 đã sửa
  theo đủ 5 tiếng.

## 2026-11-30 — bản 1.16: nâng cấp sâu tính năng học + phương pháp học đúng (chờ Bui thử)

Theo phán Bui 13:01 ngày 2026-11-30 "Tính năng học còn khá sơ xài" + các lệnh gộp
13:02–13:14 (tính năng kiểu app mẫu bằng nội dung tự soạn, đủ 24 tính năng gợi ý
2 vòng, tự cập nhật OTA, cốt lõi phương pháp học đúng, màn Luyện phát âm theo ảnh mẫu):

- **Phương pháp học làm cốt lõi** (Hướng dẫn mục 12 đủ 5 tiếng + README): hình
  tượng hình + câu chuyện, SRS, gợi nhớ chủ động, bậc dễ→khó có kiểm tra mở khóa,
  trộn dạng bài, phản hồi ngay + ôn từ sai, mục tiêu nhỏ mỗi ngày; vòng học
  xem hình/câu chuyện → nghe → tự nhớ → luyện → kiểm tra → ôn lại theo lịch.
- **Màn hình mới**: Bài học theo bước, Luyện phát âm (cảnh minh họa chuyển động
  nhẹ + câu tình huống + ghi âm + chấm điểm/tô âm tiết yếu/sóng âm — chấm đơn giản
  trên máy, ghi rõ giới hạn), Gõ Pinyin + điền từ, Ôn thông minh (+ ôn cuối tuần),
  Xếp hạng tuần (trên máy, chưa có máy chủ), Nhận diện chữ viết tay, Hội thoại
  mẫu, Học qua bài hát (karaoke), Sổ tay cá nhân, Học nhanh 5 phút, Thách đấu
  bạn qua mã phòng (bot mô phỏng, chưa có máy chủ), Kiểm tra cuối cấp (đạt 80%
  mới mở cấp tiếp).
- **Mở rộng màn cũ**: truyện có câu hỏi hiểu bài; luyện nghe thêm chế độ câu dài;
  trò chơi thêm ghép cặp chữ–hình tính giờ + độ khó lật thẻ; thẻ học thêm đọc
  chậm từng âm tiết + dấu thanh; Tiến độ thêm thống kê/huy hiệu/mục tiêu ngày/
  nhắc học/nút Tự cập nhật; Học thêm có thẻ Từ của ngày + băng chuỗi ngày.
- **+30 từ đời sống** (Mua sắm, Du lịch, Công việc — tổng 190 từ / 19 nhóm /
  10 cấp, 188 minh họa SVG).
- **Tự cập nhật OTA** (expo-updates): kiểm tra khi mở app + nút "Kiểm tra cập
  nhật" ở Tiến độ; cập nhật nội dung/giao diện qua server không cần cài lại APK,
  đổi thư viện gốc vẫn cần dựng APK mới. Thư viện mới: expo-av (ghi âm),
  expo-notifications (nhắc học), expo-updates (OTA).
- Test offline 171 PASS / 0 FAIL; Babel parse 82 tệp OK. **Đã dựng, chờ Bui thử trên máy thật.**
- **Chốt bổ sung 13:23–13:26**: cốt lõi = lặp lại ngắt quãng (mọi từ đã học vào
  lịch ôn SRS; Học thêm hiện số mục đến hạn hôm nay; học mới có cổng nhắc ôn
  trước); âm thanh đúng (chuông vui) / sai (tiếng trầm nhẹ) tự tổng hợp WAV phát
  ở mọi bài tập qua điểm ghi nhận trả lời chung, có nút bật/tắt ở Tiến độ;
  **khóa Pinyin chặng 0** đầu lộ trình: hoạt hình miệng/lưỡi SVG theo từng âm
  (uốn lưỡi zh/ch/sh/r, bật hơi p/t/k/q/ch, âm môi b/p/m/f...), mô tả vị trí
  lưỡi đủ 5 tiếng, âm mẫu từng âm, bài tập nghe chọn âm + nghe chọn thanh.

## 2026-11-30 — bản 1.15: chọn dạng chữ giản thể / phồn thể (chờ Bui thử)

Theo lệnh Bui 12:45 ngày 2026-11-30 "App có thể chọn trung giản thể hay phồn thể
mặc định trung giản thể":

- **Cài đặt dạng chữ** (src/data/script.js + hàng nút "Dạng chữ" ở đầu màn hình):
  Giản thể (mặc định) / Phồn thể, lưu bền theo tài khoản (khóa
  chineasylab.script.v1.<accountId> trong storage.js; khách dùng khóa gốc).
- **Bảng đối chiếu giản→phồn tự soạn** phủ đủ 160 từ vựng + 160 câu ví dụ +
  29 bộ thủ + 17 chữ ghép + 19 chữ luyện viết + truyện: đổi từng chữ, có đối
  chiếu theo từ cho 手表→手錶 và 一只→一隻. Chữ giống nhau hai dạng giữ nguyên.
- Hiển thị theo dạng đã chọn ở: Từ vựng, thẻ học, trắc nghiệm, luyện nghe, thi
  thử, đua tốc độ, trò chơi lật thẻ, ôn lặp lại, gạch xây chữ, truyện, luyện viết
  (chữ + câu ví dụ đổi theo; 19 chữ luyện viết đều viết giống nhau ở hai dạng
  nên nét vẽ giữ nguyên). **Phát âm giữ nguyên chữ gốc zh-CN.** Tìm kiếm gõ
  chữ phồn thể cũng ra từ.
- Chuỗi chọn dạng chữ + mục Hướng dẫn "11. Dạng chữ: Giản thể / Phồn thể" đủ
  5 tiếng. Test offline 129 PASS / 0 FAIL; Babel parse 40 tệp OK.

## 2026-11-30 — bản 1.14: thêm 20 từ + luyện nghe + thi thử + gói Premium (chờ Bui thử)

Theo lệnh Bui 11:45 ngày 2026-11-30 "Làm tiếp liên tục" + lệnh gộp 11:49 thêm tính năng
trả phí:

- **2 nhóm từ mới (20 từ, tổng 160 từ / 16 nhóm)**: Nhà ở & phòng (房间 厨房 客厅 卧室
  床 灯 墙 楼 院子 卫生间) + Quần áo (衣服 裤子 裙子 鞋 帽子 袜子 眼镜 包 手表 外套).
  Mỗi từ đủ: nghĩa + gợi nhớ + câu ví dụ song ngữ (Việt gốc), nghĩa 4 tiếng còn lại,
  bản dịch câu ví dụ en/ko/ja, gợi nhớ tiếng Anh, 20 minh họa SVG mới tự vẽ
  (tổng 158 hình). Lộ trình thêm **Cấp 8 · Nhà ở & quần áo** (tổng 8 cấp).
- **Luyện nghe** (src/data/listening.js + ListenScreen): nghe phát âm chọn chữ Hán
  hoặc Pinyin đúng (2 chế độ, 10 câu/lượt), nghe lại + nghe chậm, từ nghe sai ôn lại
  bằng thẻ học.
- **Thi thử** (src/data/exam.js + ExamScreen): 20 câu trộn 4 loại, không báo đúng/sai
  từng câu, cuối bài chấm điểm + xếp loại Giỏi/Khá/Trung bình/Cần cố gắng + liệt kê
  từ sai để ôn lại.
- **Gói Premium** (src/data/premium.js + PremiumScreen): 2 gói cước (tháng 49.000đ /
  năm 399.000đ), trạng thái Premium theo tài khoản (premiumUntil trong bản ghi tài
  khoản). Miễn phí: cấp 1–3, thẻ học, trắc nghiệm, gạch xây chữ, trò chơi lật thẻ, ôn
  lặp lại. Premium mở khóa: cấp 4–8, truyện, luyện viết nét, luyện nghe, thi thử, đua
  tốc độ (huy hiệu Premium ở Học thêm + khóa ở lộ trình). **Chưa thu tiền thật**: nút
  mua gọi điểm nối CH Play `purchaseWithGooglePlay()` hiện trả "chưa nối" (đã để sẵn
  productId chineasy_premium_monthly/yearly); có nút "Bật Premium dùng thử" kích hoạt
  ngay trên máy để Bui xem trạng thái mở khóa. Nút mô phỏng cũ ở Tiến độ đã thay bằng
  trạng thái thật + nút mở màn hình gói.
- Chuỗi giao diện mới + mục Hướng dẫn "9. Luyện nghe & Thi thử" và "10. Gói Premium"
  đủ 5 tiếng.

Kiểm tra: test offline **121 PASS / 0 FAIL**; Babel parse JSX 39 tệp OK; render 20 hình
mới ra PNG soi đạt (hình rõ nghĩa). Đã đóng gói
`chineasy-lab-v1.14-source-2026-11-30.zip` + ảnh xem trước, đẩy lên GitHub kho riêng.
Chưa chạy trên điện thoại thật; APK thật vẫn cần EAS Build bằng tài khoản Expo của Bui.
Lưu ý: thư mục node_modules trong cây dự án đã biến mất trong lúc làm (không rõ nguyên
nhân) — cần chạy `npm install` lại trước khi build; gói zip nguồn không chứa
node_modules nên không ảnh hưởng.

## 2026-11-30 — bản 1.13: thêm 20 từ + luyện viết nét chữ + đua tốc độ (chờ Bui thử)

Theo lệnh Bui 11:23 ngày 2026-11-30 "Làm tiếp đi": đã đẩy v1.12 lên kho GitHub
traxanhnet6/chineasy-lab (commit 4a9dc39, đối chiếu khớp), rồi phát triển tiếp:

- **2 nhóm từ mới (20 từ, tổng 140 từ / 14 nhóm)**: Giao thông (车 自行车 公共汽车 飞机
  火车 船 路 桥 司机 票) + Nghề nghiệp (医生 护士 警察 农民 工人 厨师 画家 歌手 商人 作家).
  Mỗi từ đủ: nghĩa + gợi nhớ + câu ví dụ song ngữ (Việt gốc), nghĩa 4 tiếng còn lại,
  bản dịch câu ví dụ en/ko/ja, gợi nhớ tiếng Anh, 20 minh họa SVG mới tự vẽ
  (tổng 138 hình). Lộ trình thêm **Cấp 7 · Giao thông & nghề nghiệp** (tổng 7 cấp).
- **Luyện viết nét chữ** (src/data/strokes.js + StrokeScreen): 19 chữ cơ bản, nét vẽ
  giản lược tự soạn theo thứ tự viết chuẩn; chế độ Xem nét (tự chạy/Trước/Sau) +
  Tập viết (chạm nét theo đúng thứ tự, chạm sai đếm lỗi).
- **Đua tốc độ** (src/data/speed.js + SpeedScreen): 30 giây nhìn chữ Hán chọn nghĩa
  đúng, mỗi câu đúng 1 điểm, kỷ lục trong phiên.
- Chuỗi giao diện mới + mục Hướng dẫn "8. Luyện viết nét chữ & Đua tốc độ" đủ 5 tiếng.

Kiểm tra: test offline **102 PASS / 0 FAIL**; esbuild parse JSX toàn bộ tệp sửa OK;
render 20 hình mới ra PNG soi đạt (hình rõ nghĩa). Đã đóng gói
`chineasy-lab-v1.13-source-2026-11-30.zip` + ảnh xem trước, đẩy lên GitHub kho riêng.
Chưa chạy trên điện thoại thật; APK thật vẫn cần tài khoản Expo của Bui + EAS Build
(anh đã đăng ký Expo bằng GitHub traxanhnet6 lúc 10:59, đã đăng nhập thành công 11:22).

## 2026-11-30 — bản 1.2 dựng xong (chờ Bui thử)

Theo lệnh Bui 08:16 ngày 2026-11-30 "Ok làm đy", tiếp nhận dự án từ tài liệu bàn giao ChatGPT
("Chineasy Lab"). Dựng mới toàn bộ cây dự án tại ~/workspace/chineasy-lab/ bằng mã nguồn tự viết,
dữ liệu tự soạn, minh họa vector tự vẽ — không dùng tài sản của Chineasy, không lấy mã từ gói ZIP 1.1
(gói đó không có trên máy này).

Đã làm:
- 100 từ vựng / 10 nhóm chủ đề (src/data/vocab.js): chữ Hán, Pinyin, nghĩa tiếng Việt, khóa icon.
- Tìm kiếm (chữ Hán/Pinyin/nghĩa) + lọc theo nhóm (WordListScreen).
- Flashcard lật thẻ + đánh dấu đã học (FlashcardScreen).
- Quiz 4 lựa chọn 10 câu/lượt + chấm điểm + thống kê lưu AsyncStorage (QuizScreen + src/data/quiz.js).
- Phát âm Expo Speech zh-CN (src/speech.js).
- Tiến độ theo nhóm + Premium Demo mô phỏng (ProgressScreen).
- 97 minh họa vector tự vẽ bằng SVG hình học (src/components/Illustration.js).
- Cấu hình Expo/EAS: package.json, app.json, eas.json, babel.config.js.

Kiểm tra trên máy này:
- node test/run-tests.mjs: 20 PASS / 0 FAIL.
- node --check: vocab/quiz/storage/theme/speech/babel đều OK; JSON config hợp lệ.
- esbuild parse JSX: App.js + 5 file màn hình/component OK.
- Đối chiếu icon: 97 icon dùng trong dữ liệu đều có trong Illustration.js.

Chưa làm được trên máy này: build APK thật (cần tài khoản Expo của Bui + EAS Build),
chưa chạy thử trên điện thoại thật (phát âm zh-CN phụ thuộc giọng TTS của máy).
Đã đóng gói mã nguồn ZIP kèm README hướng dẫn build.

## 2026-11-30 — bản 1.3: minh họa tượng hình (chờ Bui thử)

Theo lệnh Bui 08:20 ngày 2026-11-30 "Tạo các ảnh tương tự nó": nâng minh họa lên kiểu tượng hình
(chữ Hán gắn với hình vật dễ nhớ) nhưng tự vẽ nguyên bản toàn bộ, không chép hình của Chineasy.

Đã làm:
- Vẽ lại toàn bộ 97 minh họa (src/components/Illustration.js): cảnh đầy đủ trên nền kem + mặt đất;
  động vật toàn thân (chó/mèo/chim/ngựa/bò/lợn/thỏ/hổ/gấu trúc/khỉ), người có thân + tay chân làm
  đúng hành động (ăn/uống/nhìn/nghe/nói/đọc/đi/chạy/ngủ), gia đình phân biệt bằng tóc/kính/râu/gậy.
- Chữ tượng hình cổ điển vẽ gợi lại nét chữ: 山 ba đỉnh núi, 水 dòng nước + tia bắn, 木 cây có cành rễ,
  人/大 người dang tay, 看 tay che trên mắt, 家 mái nhà + con lợn, 日 mặt trời chấm giữa, 月 trăng khuyết,
  雨 mây + giọt mưa, 口 miệng mở, 目 mắt, 一二三 nét ngang trên bảng gỗ, 十 nét chéo, số 4–9 kèm chấm đếm.
- Thêm câu gợi nhớ tượng hình cho đủ 100 từ (trường `hint` trong src/data/vocab.js),
  hiện ở mặt sau flashcard (FlashcardScreen).
- Test bổ sung: mọi từ có hint + mọi icon đều có hình trong Illustration.js.
- Nâng version 1.3.0 (package.json + app.json).

Kiểm tra trên máy này:
- node test/run-tests.mjs: 23 PASS / 0 FAIL.
- esbuild parse JSX: Illustration.js + FlashcardScreen.js OK.
- Render thử toàn bộ hình ra PNG (stub react-native-svg + cairosvg) và soi bằng mắt:
  đã sửa 3 chỗ sau khi soi — bow (dáng cúi người), cow (đầu nối thân, chân đậm hơn),
  chấm đếm số (nằm gọn trong khung bảng).

Chưa làm được trên máy này: build APK thật (cần tài khoản Expo của Bui + EAS Build),
chưa chạy thử trên điện thoại thật.

## 2026-11-30 — bản 1.4: vẽ lại minh họa đẹp hơn (chờ Bui thử)

Theo phán Bui 08:26 ngày 2026-11-30 "Không vẽ đẹp hơn được à": vẽ lại toàn bộ 97 minh họa
(src/components/Illustration.js) theo phong cách "chibi mềm", vẫn tự vẽ nguyên bản,
không chép hình của Chineasy.

Đã làm:
- Khung cảnh mới: nền bo góc gradient trời kem→đào (bản xanh cho thời tiết/nước, bản đêm
  xanh chàm cho trăng/sao/ngủ), mây trắng, sao lấp lánh, đồi cỏ xanh gradient có cỏ + hoa,
  bóng đổ mềm dưới nhân vật/vật.
- Nhân vật chibi: đầu to tròn, mắt long lanh có điểm sáng, má hồng, tóc có vệt sáng,
  áo/quần/giày rõ ràng, tay màu da đậm hơn cho nổi trên nền kem; gia đình phân biệt bằng
  tóc búi/kính/râu/gậy/mũ lưỡi trai/nơ.
- Động vật đầu to: chó có vòng cổ + chuông, mèo cam có vằn + ria, bò đốm có chuông,
  hổ có vằn, gấu trúc ôm tre, khỉ cầm chuối, thỏ có cà rốt...
- Đồ vật/vật thể dùng gradient (mặt trời, tim, táo, bảng số gỗ), điểm sáng trắng,
  viền nâu mảnh hơn (2,2–2,6) cho nét mềm.
- walk/run vẽ lại dáng chibi (thân áo + chân bước/chạy) thay người que.
- Nâng version 1.4.0 (package.json + app.json).

Kiểm tra trên máy này:
- node test/run-tests.mjs: 23 PASS / 0 FAIL.
- esbuild parse JSX Illustration.js OK.
- Render thử toàn bộ 97 hình ra PNG (stub react-native-svg + esbuild + cairosvg) và soi
  bằng mắt 2 tờ: đã sửa sau khi soi — tay person2 bị tóc che trông rời (bỏ vòng tròn bàn
  tay), chân walk dạng đứng tấn, chấm đếm số tràn mép bảng, bầu vú bò, đầu bow, mũi thêm
  nền da, xương thịt thêm viền, màu tay đậm hơn toàn cục.

Chưa làm được trên máy này: build APK thật (cần tài khoản Expo của Bui + EAS Build),
chưa chạy thử trên điện thoại thật.

## 2026-11-30 — bản 1.5: sửa màu sắc + dấu ấn riêng (chờ Bui thử)

Theo lệnh Bui 08:47 ngày 2026-11-30 "Sửa màu sắc" và 08:49 "thêm chi tiết riêng của mình
vào minh họa": chỉnh bảng màu tươi sáng, hài hòa, đồng nhất + thêm dấu ấn riêng cho từng
hình, vẫn tự vẽ nguyên bản, không chép hình/dữ liệu của Chineasy.

Đã làm:
- Bảng màu mới trong src/components/Illustration.js (thay 229 lượt xuất hiện màu theo
  84 ánh xạ): hằng số chính tươi hơn (AMB #FFAB2E, RED #FF6B57, BLUE #4FB3F5,
  GREEN #4FD06E, SKIN #FFE7CC, WOOD #D69A58...), gradient nền sáng sạch hơn
  (trời #FFFDF8/#FFF4DB/#FFE8BD, đất cỏ #D9F7B2/#84DE82, trời xanh/đêm sáng hơn),
  màu cứng rải rác gom về họ màu chung (tay #F6C48F gần màu da mặt, quần #5E8FD8,
  áo bố #33608F...), núi đổi sang xanh xám tươi (#A9BFD4, bóng #8CA6BE).
- Đồng bộ src/theme.js: accent #FFAB2E, ok #2FA84F.
- Dấu ấn riêng (70 chi tiết chèn mới, hàm star5/sigStar + khăn quàng nhân vật chính):
  - Nhân vật chính (wave/body/person/eat/drink/look/speak/walk/run) quàng khăn cam
    có đuôi + tua + huy hiệu sao vàng — dấu ấn nhận diện xuyên suốt bộ hình.
  - Sao dấu ấn trên bảng số gỗ, vệt màu, sách, bút, điện thoại, máy tính, cửa sổ,
    bảng viết, bong bóng nói, nhẫn tay, lắc chân, kẹp tóc, bông tai, huy hiệu áo cúi chào.
  - Động vật: chó thẻ sao ở vòng cổ, mèo vòng cổ đỏ + thẻ cá, chim nốt nhạc, ngựa sao
    trên yên, bò/lợn hoa cài tai, thỏ kẹp sao trên tai, hổ lá trên đầu, gấu trúc mầm tre
    trên đầu, khỉ mũ lá, cá bong bóng trái tim.
  - Đồ ăn: táo có sâu xanh nhỏ, chuối dán sao, bánh mì hạt mè, sữa dán sao, cơm hoa
    cà rốt, trà lát chanh, trứng lá thơm, thịt lá thơm, nước có cá nhảy.
  - Thiên nhiên: mặt trời/mây có chim bay, trăng mũ ngủ tím, sao ruy băng hồng, mưa
    cầu vồng nhỏ, tuyết người tuyết nhỏ, gió diều đỏ, cây nhà chim, hoa bọ rùa, núi
    cờ đỏ + nhà nhỏ dưới chân, nhà có ống khói.
  - Đồ vật: ghế đệm hồng, cửa vòng hoa, bàn lọ hoa, chìa khóa móc trái tim, ô chấm bi,
    ngủ có gấu bông.
- Nâng version 1.5.0 (package.json + app.json).

Kiểm tra trên máy này:
- node test/run-tests.mjs: 23 PASS / 0 FAIL.
- esbuild parse JSX: toàn bộ src + App.js OK.
- Render thử toàn bộ 97 hình ra PNG (stub react-native-svg + esbuild + cairosvg) và soi
  bằng mắt 2 tờ + zoom 8 hình: đã sửa sau khi soi — khăn quàng ban đầu trông giống yếm
  (làm mỏng + đuôi khăn + tua rõ hơn), nốt nhạc icon "mouth" sát mép phải (dời lên trên),
  sao bảng số chèn nhầm vào biểu thức điều kiện (đã sửa vị trí).

Chưa làm được trên máy này: build APK thật (cần tài khoản Expo của Bui + EAS Build),
chưa chạy thử trên điện thoại thật.

## 2026-11-30 — bản 1.6: hình trực quan gợi cấu tạo chữ (chờ Bui thử)

Theo lệnh Bui 09:06 ngày 2026-11-30 "Hình ảnh trực quan dễ liên tưởng đến chữ viết":
thêm khung nét chữ vào toàn bộ 97 minh họa, giữ phong cách chibi mềm + bảng màu tươi
+ dấu ấn khăn cam sao vàng của bản 1.5, vẫn tự vẽ nguyên bản, không chép hình Chineasy.

Đã làm:
- Hệ thống khung nét chữ (hàm glyphTrace trong src/components/Illustration.js): phía sau
  vật chính của mỗi hình là bộ xương nét giản lược của chữ Hán (bộ thủ + nét chính, nét mềm
  có viền sáng trắng), cộng một lớp nét mờ phủ trên vật chính như giấy can để hình nào vật
  chính che kín khung nét phía sau vẫn đọc được cấu tạo chữ. Nền đêm dùng nét sáng vàng nhạt.
- 87 icon có khung nét riêng (hằng số GLYPH_*): chữ tượng hình vật chính tự là nét chữ
  (山 ba đỉnh, 水 dòng giữa + tia bắn, 木 thân + cành + rễ, 日 khung + nét giữa, 月 trăng khuyết
  hai nét ngang, 雨 khung + bốn chấm mưa, 口 miệng vuông, 目 mắt khung hai nét ngang, 耳 khung tai,
  心 tim cong ba chấm, 大 người dang tay, 门 cánh cửa, 看 tay trên mắt, 家 mái nhà + lợn...);
  chữ ghép hiện bộ thủ chính (女/亻/犭/纟/艹/木/口/言/足/钅...) kèm phần còn lại giản lược.
- Số 4–9 trên bảng gỗ: thay số Ả Rập bằng nét chữ Hán trắng (四/五/六/七/八/九) kèm chấm đếm.
- Viết lại toàn bộ 100 câu gợi nhớ (trường hint trong src/data/vocab.js) theo cấu tạo chữ:
  mỗi câu chỉ rõ bộ thủ/nét chính trong hình nối với chữ Hán.
- Nâng version 1.6.0 (package.json + app.json).

Kiểm tra trên máy này:
- node test/run-tests.mjs: 23 PASS / 0 FAIL.
- esbuild parse JSX: App.js + Illustration.js + 4 file màn hình OK.
- Render thử toàn bộ 97 hình ra PNG (stub react-native-svg + esbuild + cairosvg) và soi
  bằng mắt 2 tờ + zoom 10 hình: đã sửa sau khi soi — tăng độ đậm khung nét phía sau
  (0,38 → 0,45) và thêm lớp nét mờ phủ trên vật cho ~16 hình vật chính che kín khung nét
  (check/cross/smile/cloud/book/bread/computer/phone/egg/hair/head/milk/friends/rabbit/write/foot).

Chưa làm được trên máy này: build APK thật (cần tài khoản Expo của Bui + EAS Build),
chưa chạy thử trên điện thoại thật.

## Bản 1.7 (2026-11-30) — bỏ khung nét chữ gây rối mắt

Theo phán Bui 09:58 ngày 2026-11-30 "Làm lại rối mắt": bỏ hẳn hệ thống khung nét chữ
của bản 1.6 (hàm glyphTrace + 87 hằng số GLYPH_* + lớp nét mờ phủ trên vật chính).
Liên tưởng chữ giờ do vật chính tự gợi cấu tạo chữ một cách sạch sẽ, không chồng nét
lên vật (山 ba đỉnh núi, 水 dòng nước, 木 cây, 日 mặt trời, 月 trăng khuyết, 雨 mưa,
口 miệng, 目 mắt, 心 tim, 门 cửa, 看 tay che mắt, 家 mái nhà, 大 người dang tay...),
bố cục thoáng, ít chi tiết thừa. Giữ phong cách chibi mềm + bảng màu tươi + dấu ấn
khăn cam sao vàng của bản 1.5, vẫn tự vẽ nguyên bản, không chép hình Chineasy.
11 câu gợi nhớ nhắc "khung nét phía sau" đã viết lại theo vật chính. Nâng version 1.7.0.

Kiểm tra trên máy này:
- node test/run-tests.mjs: xem kết quả chạy kèm bản 1.7.
- Render thử toàn bộ 97 hình ra PNG và soi bằng mắt 2 tờ: không còn nét phủ rối,
  vật chính rõ, thoáng.

Chưa làm được trên máy này: build APK thật (cần tài khoản Expo của Bui + EAS Build),
chưa chạy thử trên điện thoại thật.

## 2026-11-30 — bản 1.8: song ngữ tiếng Việt đầy đủ + mở rộng nội dung (chờ Bui thử)

Theo lệnh Bui 10:04 ngày 2026-11-30 "Tạo song ngữ cả tiếng việt vì tôi là người việt"
và "Tiếp tục tạo tiếp": Việt hóa toàn bộ giao diện + mở rộng nội dung/tính năng trong
cùng bản dựng, giữ minh họa bản 1.7.

Đã làm:
- Việt hóa giao diện: tab "Quiz" → "Trắc nghiệm", "Premium Demo (mô phỏng)" →
  "Bản cao cấp (mô phỏng)", nút "Học flashcard nhóm này" → "Học thẻ nhóm này",
  phụ đề đầu app "Song ngữ Trung – Việt · v1.8".
- Thêm tab Hướng dẫn (src/screens/GuideScreen.js): hướng dẫn tiếng Việt cách dùng
  từng mục (Từ vựng/Thẻ học/Trắc nghiệm/Tiến độ) + mẹo học + lưu ý phát âm zh-CN.
- Câu ví dụ song ngữ cho đủ 120 từ (trường `example` {zh, pinyin, vi} trong
  src/data/vocab.js): hiện ở thẻ từ trong danh sách, mặt sau thẻ học (kèm nút nghe
  câu ví dụ) và phần phản hồi sau mỗi câu trắc nghiệm.
- Thêm 2 nhóm chủ đề mới (20 từ + 20 câu gợi nhớ + 20 câu ví dụ + 20 minh họa mới):
  Thời gian (今天/明天/昨天/早上/晚上/现在/年/月/星期/点 — lịch, đồng hồ, mặt trời mọc/lặn)
  và Trường học (老师/学生/学校/汉语/越南/中国/课/作业/问题/考试 — thầy trò, trường,
  cờ Việt Nam + Trung Quốc, bài học/bài tập/câu hỏi/kỳ thi). Tổng: 120 từ, 117 hình.
- Bài tập trắc nghiệm 3 chế độ (QuizScreen + src/data/quiz.js): Chữ Hán → Nghĩa,
  Nghĩa → Chữ Hán, Nghe → Nghĩa (tự phát âm khi câu hiện ra, chữ Hán hiện sau khi trả lời);
  đáp án mang đủ chữ Hán + Pinyin + nghĩa; phản hồi đúng/sai kèm câu ví dụ.
- Tìm kiếm bỏ dấu: gõ Pinyin không dấu thanh ("lao shi" ra 老师, "lv" ra lǜ) và
  nghĩa không dấu ("meo" ra 猫) vẫn tìm được.
- Nâng version 1.8.0 (package.json + app.json); README cập nhật theo v1.8.

Kiểm tra trên máy này:
- node test/run-tests.mjs: 28 PASS / 0 FAIL (thêm kiểm tra: 120 từ/12 nhóm,
  mọi từ có câu ví dụ song ngữ + câu ví dụ chứa chữ Hán của từ, đáp án quiz đủ
  chữ Hán/Pinyin/nghĩa, tìm kiếm không dấu).
- esbuild parse JSX: App.js + Illustration.js + 5 file màn hình + dữ liệu OK.

Chưa làm được trên máy này: build APK thật (cần tài khoản Expo của Bui + EAS Build),
chưa chạy thử trên điện thoại thật (phát âm zh-CN phụ thuộc giọng TTS của máy).

## 2026-11-30 — Bản 1.9: rà hình theo nghĩa tiếng Việt
- Theo phán Bui 10:22 ngày 2026-11-30 "Tạo hình phải giống nghĩa nhìn hiểu ngay": render toàn bộ 117 hình ra PNG, soi từng tờ đối chiếu nghĩa tiếng Việt của từng từ.
- Vẽ lại 22 hình chưa rõ nghĩa (vẫn tự vẽ nguyên bản, giữ chibi mềm + khăn cam sao vàng): cơ thể (dang tay + tim trên ngực + vòng nét đứt), xin lỗi (chắp tay + giọt mồ hôi), không sao (giơ ngón cái), tôi (chỉ vào ngực) / bạn (chỉ về phía trước), mẹ (bế em bé), anh trai/chị gái (đứng cạnh em nhỏ), bạn bè (đập tay thay trái tim), nhà (lợn nhỏ rõ ràng cạnh cửa), tóc (tóc buông dài + lược), bánh mì (baguette), sữa bò (mặt bò có tai + sừng), máy tính (thêm bàn phím + chuột), ghế (tựa lưng 2 thanh ngang), 10 màu (vệt sơn nhỏ giọt, bỏ cọ giống bom), bông tuyết 6 cánh, nhìn (che tay trên mắt), viết (tay cầm bút), hôm qua (lịch + mũi tên ngược + mặt trời lặn), chữ 汉 vẽ bằng nét thay SvgText (không còn ô vuông khi thiếu font).
- Thêm icon mới "thanks" (cảm ơn: chắp tay + trái tim) cho 谢谢, tách khỏi icon tim của 心. Tổng 118 hình / 120 từ.
- Version 1.9.0; test offline 28 PASS / 0 FAIL; render thử soi lại 2 tờ + zoom 22 hình đã sửa — đạt.

## 2026-11-30 — Bản 1.10: 5 thứ tiếng, ưu tiên Việt → Trung
- Theo lệnh Bui 10:25 (5 thứ tiếng gồm tiếng Việt) + 10:26 (ưu tiên người Việt học tiếng Trung; có bản tiếng Anh học tiếng Trung): chọn 5 tiếng **Việt (vi, mặc định), Anh (en), Trung (zh), Hàn (ko), Nhật (ja)**.
- Kiến trúc i18n mới ở `src/i18n/`: `languages.js` (danh sách tiếng + mặc định vi — thêm tiếng mới chỉ cần khai báo ở đây), `ui.js` (chuỗi giao diện + tên 12 nhóm chủ đề + Hướng dẫn 8 mục × 5 tiếng), `meanings.js` (nghĩa 120 từ × en/zh/ko/ja, bản dịch câu ví dụ en/ko/ja — tiếng Trung dùng chính câu chữ Hán, gợi nhớ tiếng Anh đủ 120 từ), `index.js` (t/meaningOf/exampleOf/hintOf/topicName — thiếu khóa tự rơi về tiếng Việt).
- Đường học chính Việt → Trung: mở app lần đầu là giao diện + nghĩa + gợi nhớ tiếng Việt. Chọn English thì giao diện + nghĩa + gợi nhớ + câu ví dụ chuyển sang tiếng Anh để học tiếng Trung; zh/ko/ja có giao diện + nghĩa + câu ví dụ (gợi nhớ tạm hiện tiếng Việt, phát triển sau). Chữ Hán + Pinyin + phát âm zh-CN luôn giữ nguyên.
- Nút chọn ngôn ngữ ở đầu màn hình (lưu lựa chọn trên máy). Trắc nghiệm đáp án theo tiếng đang chọn. Tìm kiếm tìm được bằng nghĩa mọi tiếng (gõ "cat" hay "고양이" đều ra 猫).
- Version 1.10.0; test offline 35 PASS / 0 FAIL (thêm 7 kiểm tra i18n); esbuild parse JSX toàn bộ file OK. Gói mã nguồn: chineasy-lab-v1.10-source-2026-11-30.zip. Đã dựng, chờ Bui thử trên máy thật (Expo Go / EAS Build như các bản trước).

## 2026-11-30 — Bản 1.11: hoàn thiện chức năng + tài khoản người dùng
- Theo lệnh Bui 10:49 ngày 2026-11-30 "Ok các chức năng có trong app và bắt đầu làm"
  + lệnh 10:51 "có data để lưu trữ tài khoản người dùng": rà toàn bộ chức năng,
  hoàn thiện phần còn thiếu và thêm tài khoản.
- Hoàn thiện chức năng:
  - Từ vựng: lọc theo trạng thái Tất cả / Chưa học / Đã học (filterByLearned) +
    hiện số từ + thông báo khi không có kết quả.
  - Thẻ học: nút Trộn thẻ (shuffleWords), nút Nghe chậm (tốc độ 0.5), hiện số từ
    đã học trong bộ thẻ đang xem.
  - Trắc nghiệm: màn kết quả liệt kê các từ sai (chữ Hán + Pinyin + nghĩa + nút nghe)
    và nút "Ôn các từ sai bằng thẻ học"; đúng hết hiện lời khen. Sửa deps của
    useEffect phát âm chế độ Nghe.
  - Tiến độ: nút Xóa tiến độ học (có hộp xác nhận) — xóa từ đã học + điểm trắc nghiệm
    của tài khoản hiện tại.
- Tài khoản người dùng (src/data/accounts.js + src/screens/AccountScreen.js):
  đăng ký/đăng nhập/đăng xuất/xóa tài khoản; mật khẩu lưu dạng băm SHA-256 kèm salt
  riêng từng tài khoản (không lưu chữ rõ); tiến độ học lưu theo khóa riêng từng
  tài khoản trong AsyncStorage, khách (chưa đăng nhập) giữ khóa cũ tương thích bản trước.
  Nút tài khoản ở đầu màn hình; hồ sơ hiện tên, ngày tham gia, tiến độ của tài khoản.
  Chuỗi giao diện tài khoản đủ 5 thứ tiếng + mục Hướng dẫn "6. Tài khoản" cả 5 tiếng.
- ĐIỂM CHỜ MÁY CHỦ: tài khoản + tiến độ hiện lưu ngay trên máy. Muốn đồng bộ nhiều
  thiết bị / đăng nhập qua mạng cần dịch vụ máy chủ (ví dụ Supabase/Firebase) bằng
  tài khoản dịch vụ của Bui — khi có, chỉ thay tầng lưu trữ ở src/storage.js bằng
  lời gọi API, cấu trúc bản ghi tài khoản giữ nguyên.
- Version 1.11.0; test offline 60 PASS / 0 FAIL (thêm 16 kiểm tra lọc/trộn/từ sai/
  tài khoản/SHA-256 + khóa giao diện mới đủ 5 tiếng); esbuild parse JSX toàn bộ OK;
  render lại 118 hình ra PNG soi 4 tờ — đạt. Đã dựng, chờ Bui thử trên máy thật.

## 2026-11-30 — bản 1.12: chức năng học kiểu Chineasy (chờ Bui thử)

Theo lệnh Bui 10:55 ngày 2026-11-30 "Chức năng làm giống chineasy": bổ sung 5 cách học
đặc trưng của kiểu Chineasy bằng nội dung tự soạn nguyên bản (không chép nội dung/hình
của Chineasy). Tab mới "Học thêm" gồm:

- **Lộ trình học theo cấp độ** (src/data/path.js + PathScreen): 6 cấp, mỗi cấp 2 nhóm
  chủ đề (20 từ); học đủ 80% cấp trước mới mở cấp sau; thanh tiến độ từng cấp, huy hiệu
  cấp đang học; chạm cấp đã mở để học thẻ của cấp đó.
- **Học qua câu chuyện** (src/data/stories.js + StoryScreen): 6 truyện ngắn tự soạn
  (Buổi sáng của Tiểu Minh, Con mèo nhỏ, Đi chợ với mẹ, Ngày mưa, Gia đình tôi,
  Ở trường học), mỗi truyện 6 câu chữ Hán + Pinyin + dịch Việt/Anh, nối các từ trong
  bộ 120 từ; đọc từng câu, nghe cả câu, chạm vào từng từ để nghe + xem nghĩa + hình.
- **Gạch xây chữ** (src/data/blocks.js + BlocksScreen): 29 gạch thành phần/bộ thủ
  (女, 木, 口, 日, 月, 氵, 言, 犭, 艹, 钅, 目, 心, 亻...) kèm nghĩa Việt/Anh và các từ
  chứa gạch đó; 17 chữ ghép (好 = 女+子, 明 = 日+月, 看 = 手+目, 家 = 宀+豕...) kèm
  ghi chú cách ghép; trò chơi ghép chữ: cho các gạch, chọn chữ ghép đúng trong 4 lựa chọn.
- **Trò chơi lật thẻ nhớ cặp** (src/data/game.js + GameScreen): lật tìm cặp thẻ chữ Hán
  + nghĩa của cùng một từ (6 cặp = 12 thẻ), đếm số lần lật + số cặp đã khớp, thắng
  hiện lời khen; ưu tiên từ đã học khi đủ 6 từ.
- **Ôn lặp lại SRS** (src/data/srs.js + ReviewScreen): lịch lặp lại ngắt quãng kiểu
  SM-2 rút gọn — chấm Quên / Nhớ khó / Dễ sau mỗi thẻ, hệ số dễ 1,3–2,8, khoảng ôn
  1 → 3 → nhân hệ số dễ; hàng đợi gồm từ đến hạn + từ mới; lịch ôn lưu theo từng
  tài khoản (khóa chineasylab.srs.v1), xóa tiến độ/xóa tài khoản cũng xóa lịch ôn;
  huy hiệu số từ đến hạn hiện ở mục Ôn lặp lại trong tab Học thêm.
- Chuỗi giao diện mới đủ 5 thứ tiếng + mục Hướng dẫn "7. Học thêm" cả 5 tiếng.
- Version 1.12.0; test offline 88 PASS / 0 FAIL (thêm 28 kiểm tra truyện/gạch/trò chơi/
  lộ trình/SRS + khóa giao diện mới đủ 5 tiếng); esbuild parse JSX toàn bộ OK.
  Đã dựng, chờ Bui thử trên máy thật.
