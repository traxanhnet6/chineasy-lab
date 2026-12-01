# Chineasy Lab v1.26

## Tính năng mới v1.26 (sửa crash mở app · gợi nhớ đủ 5 tiếng · video HSK 4–5)

- **Sửa crash "tiếp tục dừng" khi mở app (bản 1.25.0)**: module nhận diện giọng
  nói (expo-speech-recognition) và in phiếu (expo-print) trước đây được nạp ngay
  lúc mở app (App.js → màn Luyện nói / Phiếu luyện viết → src/asr.js, src/print.js).
  Nay cả hai chỉ nạp lười khi người học thật sự dùng tính năng — mở app không còn
  chạm module native. Kèm sửa lỗi treo chờ trong recognizeOnce (nhận diện kết
  thúc không kết quả thì trả lỗi ngay, không đợi hết 10 giây).
- **Gợi nhớ tượng hình đủ 5 tiếng**: thêm bản Trung/Hàn/Nhật tự soạn cho toàn bộ
  4.990 từ (trước 3 tiếng này tạm hiện tiếng Việt).
- **Video bài học HSK 4 + HSK 5** (dựng bằng mã như v1.21, 720p): màn Video bài
  học nay có 10 video (3 Pinyin + 5 HSK + 2 truyện ngắn).
- Test offline: `node test/run-tests.mjs` — 247 PASS.

### Checklist kiểm chứng máy thật (cho Bui — chưa kiểm được từ máy dựng)

1. **Mở app**: cài APK 1.26.0, mở app — phải vào được màn hình chính, không còn
   báo "tiếp tục dừng". Nếu vẫn dừng: chụp màn hình + cho biết hãng/model máy +
   phiên bản Android (Cài đặt → Giới thiệu điện thoại).
2. **ASR chấm phát âm**: vào Thẻ chữ hoặc Luyện nói → bấm nút micro → cấp quyền
   micro khi được hỏi → đọc to một từ tiếng Trung (vd 你好) → app hiện chữ nghe
   được + điểm khớp. Nếu báo lỗi "không nghe được": kiểm tra máy có dịch vụ
   nhận diện giọng nói tiếng Trung (Google app / Bixby) và có mạng hay gói ngôn
   ngữ offline zh-CN.
3. **In phiếu**: vào Phiếu luyện viết → chọn từ → bấm "In phiếu ngay" → hộp
   thoại in của máy hiện lên (chọn máy in hoặc Lưu PDF). Nếu không hiện: thử nút
   Chia sẻ dự phòng.
4. **Video HSK 4–5**: vào Video bài học → mục HSK → mở "HSK 4" và "HSK 5" →
   video phát có tiếng đọc + phụ đề chạy.
5. **Gợi nhớ 5 tiếng**: đổi ngôn ngữ giao diện sang 中文/한국어/日本語 → mở thẻ
   từ bất kỳ → phần gợi nhớ hiện đúng tiếng đã chọn.

## Tính năng mới v1.25 (đủ từ HSK 1–6 · ASR chấm phát âm · đồng bộ · in phiếu)

- **Từ vựng đủ HSK 1–6 theo HSK 2.0**: tổng **4.990 từ** (HSK 1: 150 · HSK 2: 150 ·
  HSK 3: 299 · HSK 4: 583 · HSK 5: 1.308 · HSK 6: 2.500 — HSK 3/4 thấp hơn số
  danh sách vì 69 từ đã gán lại đúng cấp theo danh sách chuẩn), 428 nhóm chủ đề,
  lộ trình 215 cấp. 3.721 từ HSK 5–6 mới đủ nghĩa 5 tiếng tự soạn, ví dụ + gợi nhớ
  theo mẫu, hình SVG quay vòng bộ hình sẵn có; bảng phồn thể bổ sung 644 cặp chữ.
- **ASR chấm phát âm** (expo-speech-recognition): nói tiếng Trung, app nghe và
  chấm theo mức khớp transcript; ghi âm dự phòng vẫn giữ. Chỉ chạy trên bản dựng
  EAS/dev build + máy có dịch vụ nhận diện zh-CN — chưa kiểm chứng máy thật.
- **Đồng bộ nhiều thiết bị** (phía app hoàn thiện): điền Supabase Project URL +
  anon key trong Tiến độ → Đồng bộ, tạo bảng theo SQL gợi ý, bấm Đồng bộ ngay
  (kéo → gộp mới nhất thắng → đẩy). App không tự tạo tài khoản dịch vụ.
- **In phiếu luyện viết trực tiếp** (expo-print): nút "In phiếu ngay" mở hộp thoại
  in của máy; bản thiếu module thì tự quay về nút Chia sẻ.
- Nghĩa Hàn/Nhật của 576 từ HSK 4 nay là bản dịch thật (trước tạm dùng tiếng Anh).
- Test offline: `node test/run-tests.mjs` — 246 PASS.

Ứng dụng Android học tiếng Trung qua hình ảnh — React Native + Expo.
**Đường học chính Việt → Trung dành cho người Việt** (có thêm tiếng Anh, Trung, Hàn, Nhật).
Mã nguồn, hình minh họa và dữ liệu từ vựng đều tự làm, không dùng tài sản bản quyền của Chineasy.

## Phương pháp học (cốt lõi)

**Cốt lõi của ứng dụng là lặp lại ngắt quãng (SRS):** mọi từ/câu đã học đều vào
lịch ôn ngắt quãng, ứng dụng tự đưa lại đúng lúc sắp quên; màn hình Học thêm hiện
số mục đến hạn ôn hôm nay và nhắc ôn trước khi học mới. Các tính năng khác đều
phục vụ vòng **học → ôn ngắt quãng**. Phương pháp đầy đủ:

- **Nhớ bằng hình tượng hình + câu chuyện (mnemonic):** mỗi chữ gắn với hình vẽ và
  câu gợi nhớ tự soạn, giúp não liên tưởng cấu tạo chữ thay vì học vẹt.
- **Lặp lại ngắt quãng (SRS):** từ đến hạn ôn được nhắc đúng lúc sắp quên, khoảng
  cách ôn giãn dần khi nhớ tốt.
- **Gợi nhớ chủ động (active recall):** luôn tự nhớ/tự đoán trước khi xem đáp án
  (thẻ học, bài học theo bước, trắc nghiệm).
- **Học theo bậc dễ → khó:** lộ trình cấp độ mở khóa dần, có **kiểm tra cuối cấp**
  (đạt 80%) mới qua cấp tiếp.
- **Trộn dạng bài:** nghe, nhìn, nói, viết, gõ — cùng một từ được luyện nhiều giác quan.
- **Phản hồi ngay + ôn từ sai:** biết đúng/sai ngay, từ hay sai được gom vào
  Ôn thông minh và ôn tổng hợp cuối tuần.
- **Mục tiêu nhỏ mỗi ngày:** đặt mục tiêu số từ/ngày, giữ chuỗi ngày học liên tục.

Mọi bài học đều đi theo vòng: **xem hình/câu chuyện → nghe → tự nhớ → luyện →
kiểm tra → ôn lại theo lịch**. (Trong ứng dụng: Hướng dẫn mục 12, đủ 5 tiếng.)

## Tính năng mới v1.24 (36 tính năng học từ đầu đến chuyên sâu — đều miễn phí)

**Lộ trình từ số 0** (7 chặng: Pinyin → chữ cơ bản → câu → đọc → HSK 2–4 →
chuyên sâu) kèm mẹo dễ đọc dễ nhớ; **gia sư hỏi đáp** trả lời từ dữ liệu trong
app; **trò chơi đời sống** (đi chợ, nhà hàng, du lịch); **truyện dài theo cấp
HSK 1–4** + **truyện nhiều chương** đọc mỗi ngày + **truyện tranh** (chạm từ
tra nghĩa ngay); **phiếu in luyện viết** (chia sẻ để in); **nhập thẻ
Anki/Quizlet** vào sổ tay; **thi thử HSK có giờ**; **từ điển tra theo nét/bộ
thủ**; **gõ Pinyin chọn chữ**; **chấm thứ tự nét viết tay**; **báo cáo kiểm
tra cuối tuần**; **đấu trí nhớ 2 người cùng máy**; **phòng học nhóm trên máy**;
**tin ngắn gắn cấp HSK**; **2 bài hát thiếu nhi** mới; **đồng bộ nhiều thiết
bị** (cấu trúc sẵn, chờ tài khoản dịch vụ). **Từ vựng HSK 4 đủ 600 từ chuẩn**
(tổng 1.269 từ); HSK 5 (1.300) + HSK 6 (2.500) đang soạn thêm. Chấm phát âm
hiện dựa trên thời lượng/âm lượng ghi âm — ASR tiếng Trung chưa nối được
(ghi rõ trong app). Test offline: `node test/run-tests.mjs` — 243 PASS.

## Tính năng mới v1.23 (Tạo truyện · Thẻ chữ & logic chữ · Vòng học 4 phần — đều miễn phí)

Ba tính năng mới trong Học thêm, học theo kiểu xem hình → nghe → tự nhớ → luyện →
kiểm tra, với **lặp lại ngắt quãng (SRS) làm cốt lõi**:

- **Tạo truyện của tôi** (kiểu Story Builder): chạm các chữ đã học để ghép thành
  truyện ngắn của riêng bạn (có 4 truyện mẫu tự soạn), đổi chỗ/bỏ chữ, xem chữ Hán
  + Pinyin + nghĩa từng chữ, nghe cả truyện đọc, đặt tên và lưu theo tài khoản
  (tối đa 50 truyện) để mở lại bất cứ lúc nào.
- **Thẻ chữ & logic chữ**: mỗi thẻ hiện chữ thật lớn + hình tượng hình + khối
  "Logic của chữ" giải thích chữ gồm những thành phần nào và ghép ra sao
  (dữ liệu Gạch xây chữ + Bộ thủ nâng cao tự soạn), kèm nút nghe và luyện nói
  ghi âm chấm điểm ngay trên thẻ; bộ thẻ "Từ đã học" xếp từ đến hạn ôn trước.
- **Vòng học 4 phần**: mỗi vòng 5 từ đi qua Học (thẻ + logic chữ) → Ôn (lật thẻ)
  → Kiểm tra (trắc nghiệm) → Luyện nói (ghi âm chấm điểm). **Từ đến hạn ôn luôn
  học trước, ôn xong mới học từ mới**; kết quả kiểm tra + nói của từng từ được
  đổi thành mức chấm SRS (sai → ôn lại ngay, đúng nhưng nói yếu → nhớ khó,
  tốt → dễ) để cập nhật lịch ôn.

## Tính năng mới v1.21 (Video bài học — đều miễn phí)

Mục **"Video bài học"** trong Học thêm: 8 video MP4 720p dựng bằng mã
(`tools-video/render.py`: hình vẽ PIL + nhân vật sprite cổ đại diễn + giọng đọc
tổng hợp Piper TTS tiếng Trung/tiếng Việt + ffmpeg), phụ đề chạy theo giọng đọc,
chạm từ trong phụ đề để xem nghĩa + nghe phát âm. Trình phát (expo-av) có
phát/tạm dừng, thanh tua, tua ±10 giây, hiện/ẩn phụ đề; tiến độ xem lưu theo
tài khoản (xem dở xem tiếp đúng chỗ, ≥90% tính đã xem xong).

- **Video Pinyin (3 bài):** thanh mẫu (uốn lưỡi zh/ch/sh/r, bật hơi p/t/k/q/ch),
  vận mẫu, thanh điệu — sơ đồ miệng/lưỡi + âm mẫu từng âm.
- **Video theo cấp HSK (3 bài):** HSK 1, 2, 3 — giới thiệu cấp + 8 từ tiêu biểu
  kèm câu ví dụ.
- **Video truyện ngắn (2 truyện):** Buổi sáng đi học, Đi chợ mua táo — nhân vật
  diễn theo truyện (đi học, gặp thầy, đi chợ hỏi giá, mua táo).
- Nhân vật từ bộ sprite cổ đại tự trích: thầy giáo (thư sinh cầm thước + sách),
  học sinh đọc sách, học sinh đeo hòm sách cầm bút, người mua cầm ô, người bán
  cầm bàn tính, nền chợ gánh rau/gánh đậu phụ.
- Đợt sau: video HSK 4–5, thêm truyện ngắn, thêm bài Pinyin luyện nghe.

## Tính năng mới v1.19 (chia từ vựng theo cấp HSK 1–5 — đều miễn phí)

- **Gắn cấp HSK cho toàn bộ 230 từ** theo danh sách HSK 2.0 (tự đối chiếu):
  HSK 1 có 79 từ, HSK 2 có 31 từ, HSK 3 có 66 từ, HSK 4 có 35 từ, HSK 5 có
  19 từ. Từ chuyên ngành (du lịch, kinh doanh, y tế, công nghệ) nằm ở HSK 3–5;
  vài từ ngoài danh sách HSK 2.0 (tên riêng, từ ghép, từ HSK 6) được gom về cấp
  gần nhất trong ứng dụng.
- **Màn Từ vựng lọc theo cấp HSK**: hàng chip HSK 1–5 (kèm số đã học/tổng của
  từng cấp), thanh tiến độ riêng cho cấp đang chọn; nút học thẻ và nút trắc
  nghiệm chạy ngay trên nhóm từ đang lọc (theo cấp HSK + chủ đề + tìm kiếm).
  Mỗi thẻ từ hiện cấp HSK của từ.
- **Lộ trình HSK mở rộng 1 → 5** (mục Học thêm → Bộ thẻ HSK): bài kiểm tra từng
  cấp chạy được ở cả HSK 4 và HSK 5; bài kiểm tra xếp lớp giữ nguyên 3 băng
  HSK 1–3 để gợi ý điểm bắt đầu.

## Tính năng mới v1.18 (12 tính năng vòng 4 — đều miễn phí)

- **Chính tả câu dài & điền từ hội thoại**: nghe câu dài (tối thiểu 8 chữ Hán)
  gõ lại, chấm theo % ký tự đúng (đạt 80% là qua — *số tạm*); điền từ còn thiếu
  vào câu thoại trong hội thoại mẫu (4 lựa chọn).
- **Học qua tin ngắn tự soạn**: 6 bài tin (thời tiết, trường học, thành phố,
  công nghệ, sức khỏe, du lịch) — chạm từ tra nghĩa + nghe, cuối bài 3 câu hỏi
  đọc hiểu.
- **Sổ tay ngữ pháp cá nhân + bài tập theo cấp**: 24 điểm ngữ pháp gắn cấp 1–3,
  bài tập chọn câu đúng theo cấp; sổ tay riêng lưu điểm cần nhớ + ghi chú +
  ví dụ tự đặt (tối đa 200 mục — *số tạm*).
- **Ghép câu tốc độ theo chủ đề đời sống**: chọn 1 trong 10 chủ đề, 60 giây ghép
  câu (*số tạm*), điểm gốc 10 + thưởng tốc độ tối đa 10 (*số tạm*).
- **Luyện viết đoạn văn ngắn**: 6 đề viết với từ gợi ý + câu mở đầu mẫu; chấm
  tham khảo theo số từ gợi ý đã dùng (60 điểm) + độ dài bài (40 điểm, đạt
  40 chữ Hán trọn điểm — *số tạm*).
- **Kiểm tra định kỳ cuối tuần**: bài kiểm tra tổng hợp nghe (5 câu) – đọc
  (10 câu) – viết (5 câu) – nói (3 câu) mỗi 7 ngày (*số tạm*), điểm từng kỹ
  năng + điểm chung.
- **Lộ trình HSK 1 → 3 + bài kiểm tra từng cấp**: 10 câu/cấp, đạt 80% là qua
  (*số tạm*); mở cấp sau khi học đủ 80% từ cấp trước hoặc qua bài kiểm tra.
- **Từ vựng theo ngành nghề**: thêm 4 nhóm mới — Du lịch & tham quan, Kinh
  doanh, Y tế & sức khỏe, Công nghệ & internet (40 từ mới, đủ 5 tiếng, 40 hình
  minh họa mới). Tổng: **230 từ, 23 nhóm, lộ trình 12 cấp**.
- **Thẻ học hai mặt từ sổ tay**: thẻ tự tạo từ sổ tay từ vựng (lật thẻ tự chấm
  nhớ/chưa nhớ + đố nghĩa trắc nghiệm).
- **Nhắc ôn thông minh**: nhật ký hoạt động ghi thêm giờ học; ứng dụng đoán giờ
  học quen thuộc nhất (cần tối thiểu 3 lượt có ghi giờ — *số tạm*) và nhắc đúng
  giờ đó (mặc định 19:00 khi chưa đủ dữ liệu).
- **Thống kê phát âm theo âm tiết**: ghi lại từng lần luyện nói (giữ 200 lần gần
  nhất — *số tạm*), hiện âm tiết + thanh điệu hay sai nhất và các từ chứa âm yếu
  để học lại.
- **Học nhóm gia đình**: bảng điểm chung của mọi hồ sơ trên máy (khách + các tài
  khoản) theo điểm tuần; đổi hồ sơ vẫn phải đăng nhập.

## Tính năng mới v1.17 (12 tính năng vòng 3 — đều miễn phí)

- **Thẻ ghi nhớ kiểu Anki**: lật thẻ, tự chấm Quên / Nhớ khó / Nhớ / Dễ — nút hiện
  khoảng cách ôn dự kiến, lịch SRS tự giãn; hàng đợi gồm từ đến hạn + tối đa
  10 thẻ mới mỗi ngày *(số tạm, chờ chủ app chốt)*.
- **Phim ngắn tự vẽ**: 2 phim hoạt hình vẽ ngay trong app (cảnh minh họa SVG +
  chuyển động nhẹ — *không phải video quay thật*), phụ đề chạy theo từng dòng,
  chạm vào từ trong phụ đề để xem nghĩa + nghe phát âm.
- **Nghe chép chính tả**: nghe câu ví dụ, gõ lại chữ Hán hoặc Pinyin, chấm ngay
  (bỏ dấu câu khi chấm chữ Hán; Pinyin chấm khoan dung bỏ dấu thanh).
- **Ghép câu từ mảnh từ**: chạm các mảnh theo đúng thứ tự để xếp lại thành câu đúng.
- **Từ điển tra nhanh**: tra chữ / Pinyin / nghĩa trên từ vựng + gạch + chữ ghép +
  sổ tay; màn chi tiết hiện bộ phận trong chữ, chữ ghép và ô ghi chú cá nhân.
- **Bộ thủ nâng cao**: 28 chữ phức tạp ghép từ nhiều thành phần (40 thành phần mới
  + gạch cơ bản), ghi rõ cấu trúc trái–phải / trên–dưới / bao quanh, kèm trò ghép chữ.
- **Báo cáo tuần**: tổng hợp 7 ngày — từ mới, độ chính xác, lượt học, ngày đạt mục
  tiêu, chuỗi ngày, so với 7 ngày trước và các từ hay sai nhất.
- **Chế độ trẻ em**: hình to, ít chữ, màu tươi — chạm hình để nghe + đố vui chọn hình.
- **Ghi chú cá nhân từng từ**: nút ✏️ ở danh sách từ và trong từ điển, lưu theo tài
  khoản (tối đa 200 ký tự/từ — *số tạm*); xóa tiến độ không xóa ghi chú.
- **Xuất tiến độ ra tệp JSON**: ở màn Tiến độ, gom toàn bộ tiến độ của tài khoản
  hiện tại thành tệp JSON để lưu/chia sẻ (định dạng `chineasy-lab-progress` v1).
- **Nhắc ôn từ sắp quên theo giờ**: thông báo cục bộ theo giờ chọn, nội dung ghi số
  từ đến hạn tại lúc đặt lịch (đặt lại mỗi lần mở app).
- **Âm gần giống nhau**: 7 nhóm cặp từ dễ nhầm (zh/ch, n/l, -n/-ng, bật hơi, j/q/x,
  ü/u, cùng âm khác thanh) — xem cặp từ rồi nghe chọn từ đúng.

## Tính năng mới v1.16

- **Bài học theo bước**: mỗi từ đi theo vòng nghe + hình gợi nhớ → chọn nghĩa →
  ghép chữ/chọn Pinyin → viết nét/gõ Pinyin → điền từ vào câu ví dụ.
- **Luyện phát âm**: cảnh minh họa có chuyển động nhẹ + câu theo tình huống
  (chữ Hán + Pinyin + nghĩa) → nghe mẫu → đọc theo (ghi âm) → chấm điểm trên máy
  + tô màu âm tiết yếu + sóng âm. *Giới hạn: máy không nhận diện giọng nói thật —
  điểm dựa trên thời lượng + âm lượng từng âm tiết, chỉ để tham khảo.*
- **Gõ Pinyin + điền từ**: gõ Pinyin khoan dung (không cần dấu thanh) hoặc điền
  từ còn thiếu vào câu ví dụ.
- **Ôn thông minh**: gom từ hay sai nhất + từ đến hạn SRS, kèm ôn tổng hợp cuối tuần.
- **Mục tiêu ngày + chuỗi ngày học** (streak), **thống kê chi tiết** (độ chính xác,
  từ hay sai, 7 ngày gần nhất, huy hiệu thành tích).
- **Truyện tương tác**: 6 truyện có câu hỏi hiểu bài cuối truyện.
- **Xếp hạng tuần** (tính trên máy, chưa có máy chủ), **Từ của ngày**.
- **3 nhóm đời sống mới** (mua sắm, du lịch, công việc — tổng 190 từ / 19 nhóm,
  lộ trình 10 cấp).
- **Nhận diện chữ viết tay**: viết chữ lên khung, app chấm độ giống nét mẫu trên máy.
- **Nhắc học hằng ngày** (thông báo cục bộ), **hội thoại mẫu** theo tình huống,
  **học qua bài hát** (lời chạy theo), **ghép cặp chữ–hình tính giờ + lật thẻ theo
  độ khó**, **nghe câu dài chọn câu đúng**, **sổ tay từ vựng cá nhân**,
  **học nhanh 5 phút**, **kiểm tra cuối cấp**, **thách đấu bạn qua mã phòng**
  (đối thủ mô phỏng trên máy, chưa có máy chủ), **phát âm chậm từng âm tiết + dấu thanh**.
- **Tự cập nhật app (OTA)**: nút "Kiểm tra cập nhật" ở Tiến độ + tự kiểm tra khi
  mở app; cập nhật nội dung/giao diện qua server không cần cài lại APK.
  *Đổi thư viện gốc vẫn cần dựng APK mới.*

## Tính năng v1.13

- **Tab "Học thêm" — 7 cách học kiểu Chineasy (nội dung tự soạn):**
  - **Lộ trình theo cấp độ**: 7 cấp (mỗi cấp 2 nhóm, 20 từ), học đủ 80% cấp trước mới
    mở cấp sau; thanh tiến độ từng cấp, chạm cấp đã mở để học thẻ của cấp đó.
  - **Học qua câu chuyện**: 6 truyện ngắn tự soạn nối các từ đã học; đọc từng câu
    (chữ Hán + Pinyin + bản dịch), nghe cả câu, chạm vào từng từ để nghe + xem nghĩa.
  - **Gạch xây chữ**: 29 gạch thành phần/bộ thủ (女, 木, 口, 日...) kèm nghĩa và các từ
    chứa gạch; 17 chữ ghép kèm ghi chú cách ghép (好 = 女+子, 明 = 日+月...); trò chơi
    ghép chữ: cho các gạch, chọn chữ ghép đúng.
  - **Trò chơi lật thẻ nhớ cặp**: lật tìm cặp thẻ chữ Hán + nghĩa giống nhau
    (6 cặp = 12 thẻ), đếm số lần lật, ưu tiên từ đã học.
  - **Ôn lặp lại (SRS)**: lịch lặp lại ngắt quãng kiểu SM-2 rút gọn — chấm
    Quên / Nhớ khó / Dễ sau mỗi thẻ, ứng dụng hẹn ngày ôn lại ngay trước khi quên;
    lịch ôn lưu riêng theo từng tài khoản.
  - **Luyện viết nét chữ** (mới v1.13): 19 chữ cơ bản (一 二 三 十 人 大 天 山 木 日 月
    口 手 心 女 子 好 明 水), xem các nét hiện theo đúng thứ tự viết (tự chạy hoặc
    Trước/Sau), rồi tự chạm các nét theo đúng thứ tự — chạm sai bị đếm lỗi.
  - **Đua tốc độ** (mới v1.13): 30 giây nhìn chữ Hán chọn nghĩa đúng càng nhanh càng
    tốt, mỗi câu đúng 1 điểm, có kỷ lục trong phiên chơi.
- **Tài khoản người dùng**: đăng ký / đăng nhập / đăng xuất / xóa tài khoản; mật khẩu lưu
  dạng băm SHA-256 kèm salt (không lưu chữ rõ); **tiến độ học lưu riêng theo từng tài khoản**
  trên máy; chưa đăng nhập thì học với tư cách khách.
  - *Điểm chờ máy chủ:* đồng bộ nhiều thiết bị cần dịch vụ máy chủ (ví dụ Supabase/Firebase)
    bằng tài khoản dịch vụ của chủ app — cấu trúc dữ liệu đã sẵn, chỉ thay tầng lưu trữ.
- **5 thứ tiếng**: Tiếng Việt (mặc định), English (bản tiếng Anh học tiếng Trung đầy đủ),
  中文, 한국어, 日本語 — giao diện + nghĩa + câu ví dụ đổi theo tiếng đã chọn.
- 140 từ vựng cơ bản theo 14 nhóm chủ đề (mỗi nhóm 10 từ): Chào hỏi & cơ bản, Số đếm, Gia đình,
  Cơ thể, Màu sắc, Đồ ăn & uống, Động vật, Thiên nhiên & thời tiết, Đồ vật hằng ngày, Hành động,
  Thời gian, Trường học, Giao thông, Nghề nghiệp. Mỗi từ có chữ Hán + Pinyin + nghĩa + câu gợi nhớ tượng hình +
  **câu ví dụ song ngữ** (chữ Hán + Pinyin + bản dịch).
- Tìm kiếm theo chữ Hán / Pinyin / nghĩa mọi tiếng, **gõ không dấu vẫn tìm được** (gõ "lao shi"
  ra 老师, "meo" ra 猫); lọc theo nhóm chủ đề và theo trạng thái **Tất cả / Chưa học / Đã học**.
- Thẻ học (flashcard): chạm để lật xem Pinyin + nghĩa + câu gợi nhớ + câu ví dụ, nghe phát âm
  từ (thường + chậm) và cả câu ví dụ, **trộn thẻ**, đánh dấu đã học, hiện tiến độ trong bộ thẻ.
- Trắc nghiệm 4 lựa chọn (10 câu/lượt) với **3 chế độ bài tập**: Chữ Hán → Nghĩa,
  Nghĩa → Chữ Hán, Nghe → Nghĩa; sau mỗi câu có phản hồi đúng/sai kèm câu ví dụ;
  cuối lượt **liệt kê các từ sai** và ôn lại bằng thẻ học.
- Tab **Hướng dẫn** trong ứng dụng (5 thứ tiếng): cách dùng từng mục + mẹo học.
- Phát âm tiếng Trung bằng Expo Speech (zh-CN), có chế độ nghe chậm.
- Tiến độ học + thống kê trắc nghiệm lưu bằng AsyncStorage theo từng tài khoản;
  có nút **Xóa tiến độ học** (có xác nhận).
- 138 minh họa tượng hình tự vẽ (SVG), phong cách chibi mềm, bảng màu tươi sáng, dấu ấn riêng
  khăn cam sao vàng; các chữ tượng hình cổ điển vẽ gợi lại nét chữ (山 ba đỉnh núi, 水 dòng nước,
  木 cái cây, 看 tay che mắt, 家 mái nhà + con lợn...).
- Bản cao cấp (mô phỏng): chỉ mô phỏng giao diện miễn phí/cao cấp, không thu tiền thật.
- Giao diện: nền kem, nâu chủ đạo, vàng cam điểm nhấn, card bo góc, chữ Hán lớn.

## Cấu trúc

```
App.js                          Màn hình chính + thanh tab + trạng thái tài khoản
src/data/vocab.js               Dữ liệu 140 từ + gợi nhớ + câu ví dụ + tìm kiếm/lọc
src/data/quiz.js                Logic trắc nghiệm 4 lựa chọn + trộn thẻ + từ sai
src/data/stories.js             6 truyện ngắn tự soạn nối các từ đã học
src/data/blocks.js              29 gạch xây chữ (bộ thủ) + 17 chữ ghép + trò ghép chữ
src/data/game.js                Trò chơi lật thẻ nhớ cặp
src/data/path.js                Lộ trình 7 cấp độ, mở khóa theo tiến độ
src/data/srs.js                 Ôn lặp lại ngắt quãng (SM-2 rút gọn)
src/data/strokes.js             Luyện viết nét chữ: 19 chữ, nét vẽ theo thứ tự viết
src/data/speed.js               Trò chơi đua tốc độ 30 giây
src/data/accounts.js            Logic tài khoản (băm SHA-256, kiểm tra đăng ký)
src/data/anki.js                Thẻ ghi nhớ kiểu Anki (chấm 4 mức, giới hạn thẻ mới/ngày)
src/data/films.js               Phim ngắn hoạt hình tự vẽ + phụ đề bấm từ
src/data/dictation.js           Nghe chép chính tả (chữ Hán / Pinyin)
src/data/sentence.js            Trò ghép câu từ mảnh từ
src/data/dictionary.js          Từ điển tra nhanh (từ vựng + gạch + chữ ghép + sổ tay)
src/data/radicals.js            Bộ thủ nâng cao: chữ phức tạp + cấu trúc + trò ghép
src/data/report.js              Báo cáo tuần (7 ngày + so sánh tuần trước)
src/data/kids.js                Chế độ trẻ em (hình to, màu tươi)
src/data/notes.js               Ghi chú cá nhân từng từ
src/data/export.js              Xuất tiến độ ra JSON
src/data/duereminder.js         Nhắc ôn từ đến hạn theo giờ
src/data/confusables.js         Nhóm từ âm gần giống nhau (cặp dễ nhầm)
src/i18n/                       5 thứ tiếng: giao diện + nghĩa + câu ví dụ + gợi nhớ
src/components/Illustration.js  Minh họa vector tự vẽ (138 hình)
src/screens/                    WordList / Flashcard / LearnHub / Path / Story / Blocks /
                                Game / Review / Stroke / Speed / Quiz / Progress / Guide / Account
src/storage.js                  Lưu tiến độ + lịch ôn theo tài khoản (AsyncStorage)
src/speech.js                   Phát âm Expo Speech (zh-CN, thường + chậm)
src/theme.js                    Bảng màu
test/run-tests.mjs              Kiểm thử offline (node test/run-tests.mjs)
```

## Chạy thử bằng Expo Go (nhanh nhất)

1. Cài Node.js 18+ trên máy tính, cài app **Expo Go** trên điện thoại Android.
2. Trong thư mục dự án: `npm install`
3. `npx expo start` rồi quét mã QR bằng Expo Go.

## Build APK bằng EAS (cần tài khoản Expo miễn phí)

1. Đăng ký tài khoản tại https://expo.dev
2. `npm install -g eas-cli`
3. `eas login`
4. `eas build:configure` (lần đầu)
5. `eas build --platform android --profile preview` → tải file APK về cài thử.
6. Bản phát hành Google Play: `eas build --platform android --profile production`

## Kiểm thử offline (không cần điện thoại)

```
node test/run-tests.mjs
```

Kiểm tra: đủ 140 từ/14 nhóm, không trùng id/chữ Hán, tìm kiếm đúng (kể cả gõ không dấu),
lọc đã học/chưa học, trắc nghiệm đủ 4 đáp án + chấm điểm + danh sách từ sai, trộn thẻ,
tài khoản (băm SHA-256 đúng vector chuẩn, đăng ký/đăng nhập, không lộ mật khẩu),
truyện (mọi từ trong truyện tồn tại), gạch xây chữ + trò ghép chữ, trò lật thẻ,
lộ trình 7 cấp phủ đủ 140 từ + mở khóa 80%, ôn lặp lại SRS (chấm Quên/Khó/Dễ, đến hạn),
luyện viết nét chữ (nét SVG hợp lệ, chạm đúng thứ tự), đua tốc độ (câu hỏi + chấm điểm),
mọi từ có gợi nhớ + câu ví dụ song ngữ, mọi icon đều có hình, chuỗi giao diện đủ 5 tiếng.

## Lộ trình tiếp theo

- Đồng bộ tài khoản qua máy chủ (cần tài khoản dịch vụ của chủ app) + bản cao cấp thật.
- Học theo ngày, nhắc học, chuỗi ngày học, thống kê chi tiết.
- Bài nghe (nghe câu, chọn đáp án).
- Gợi nhớ tượng hình cho tiếng Trung/Hàn/Nhật (hiện tạm hiện tiếng Việt).

## Tự cập nhật qua app (OTA — EAS Update)

- Cấu hình: `app.json` → `updates.url = https://u.expo.dev/<projectId>`, `runtimeVersion.policy = "appVersion"`; `eas.json` gắn channel `preview` (APK) / `production` (AAB).
- Trong app: tab **Tiến độ** → thẻ **Tự cập nhật** (ngay dưới Cài đặt) hiện phiên bản hiện tại + kênh/runtime; bấm **Kiểm tra cập nhật** để tải và áp dụng bản mới. Mở app cũng tự kiểm tra một lần.
- Phát hành bản OTA: push `main` sẽ chạy workflow `.eas/workflows/publish-update.yml` (channel `preview`); hoặc chạy tay `eas update --channel preview`.
- Giới hạn: OTA chỉ đổi nội dung/giao diện (JS) cho APK có **cùng runtimeVersion** (tức cùng số `version`). Đổi thư viện gốc (native) hoặc đổi số phiên bản thì phải dựng + cài APK mới. Muốn bản sửa JS tới được máy đã cài thì giữ nguyên `version` và chỉ publish EAS Update.
