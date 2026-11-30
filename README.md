# Chineasy Lab v1.11

Ứng dụng Android học tiếng Trung qua hình ảnh — React Native + Expo.
**Đường học chính Việt → Trung dành cho người Việt** (có thêm tiếng Anh, Trung, Hàn, Nhật).
Mã nguồn, hình minh họa và dữ liệu từ vựng đều tự làm, không dùng tài sản bản quyền của Chineasy.

## Tính năng v1.11

- **Tài khoản người dùng**: đăng ký / đăng nhập / đăng xuất / xóa tài khoản; mật khẩu lưu
  dạng băm SHA-256 kèm salt (không lưu chữ rõ); **tiến độ học lưu riêng theo từng tài khoản**
  trên máy; chưa đăng nhập thì học với tư cách khách.
  - *Điểm chờ máy chủ:* đồng bộ nhiều thiết bị cần dịch vụ máy chủ (ví dụ Supabase/Firebase)
    bằng tài khoản dịch vụ của chủ app — cấu trúc dữ liệu đã sẵn, chỉ thay tầng lưu trữ.
- **5 thứ tiếng**: Tiếng Việt (mặc định), English (bản tiếng Anh học tiếng Trung đầy đủ),
  中文, 한국어, 日本語 — giao diện + nghĩa + câu ví dụ đổi theo tiếng đã chọn.
- 120 từ vựng cơ bản theo 12 nhóm chủ đề (mỗi nhóm 10 từ): Chào hỏi & cơ bản, Số đếm, Gia đình,
  Cơ thể, Màu sắc, Đồ ăn & uống, Động vật, Thiên nhiên & thời tiết, Đồ vật hằng ngày, Hành động,
  Thời gian, Trường học. Mỗi từ có chữ Hán + Pinyin + nghĩa + câu gợi nhớ tượng hình +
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
- 118 minh họa tượng hình tự vẽ (SVG), phong cách chibi mềm, bảng màu tươi sáng, dấu ấn riêng
  khăn cam sao vàng; các chữ tượng hình cổ điển vẽ gợi lại nét chữ (山 ba đỉnh núi, 水 dòng nước,
  木 cái cây, 看 tay che mắt, 家 mái nhà + con lợn...).
- Bản cao cấp (mô phỏng): chỉ mô phỏng giao diện miễn phí/cao cấp, không thu tiền thật.
- Giao diện: nền kem, nâu chủ đạo, vàng cam điểm nhấn, card bo góc, chữ Hán lớn.

## Cấu trúc

```
App.js                          Màn hình chính + thanh tab + trạng thái tài khoản
src/data/vocab.js               Dữ liệu 120 từ + gợi nhớ + câu ví dụ + tìm kiếm/lọc
src/data/quiz.js                Logic trắc nghiệm 4 lựa chọn + trộn thẻ + từ sai
src/data/accounts.js            Logic tài khoản (băm SHA-256, kiểm tra đăng ký)
src/i18n/                       5 thứ tiếng: giao diện + nghĩa + câu ví dụ + gợi nhớ
src/components/Illustration.js  Minh họa vector tự vẽ (118 hình)
src/screens/                    WordList / Flashcard / Quiz / Progress / Guide / Account
src/storage.js                  Lưu tiến độ theo tài khoản + tài khoản/phiên (AsyncStorage)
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

Kiểm tra: đủ 120 từ/12 nhóm, không trùng id/chữ Hán, tìm kiếm đúng (kể cả gõ không dấu),
lọc đã học/chưa học, trắc nghiệm đủ 4 đáp án + chấm điểm + danh sách từ sai, trộn thẻ,
tài khoản (băm SHA-256 đúng vector chuẩn, đăng ký/đăng nhập, không lộ mật khẩu),
mọi từ có gợi nhớ + câu ví dụ song ngữ, mọi icon đều có hình, chuỗi giao diện đủ 5 tiếng.

## Lộ trình tiếp theo

- Đồng bộ tài khoản qua máy chủ (cần tài khoản dịch vụ của chủ app) + bản cao cấp thật.
- Luyện viết chữ Hán, thứ tự nét.
- Cấp độ, học theo ngày, nhắc học, chuỗi ngày học, thống kê chi tiết.
- Bài nghe (nghe câu, chọn đáp án).
- Gợi nhớ tượng hình cho tiếng Trung/Hàn/Nhật (hiện tạm hiện tiếng Việt).
