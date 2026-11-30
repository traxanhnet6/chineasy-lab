# Chineasy Lab v1.8

Ứng dụng Android học tiếng Trung qua hình ảnh — React Native + Expo.
**Song ngữ Trung – Việt dành cho người Việt.** Mã nguồn, hình minh họa và dữ liệu từ vựng
đều tự làm, không dùng tài sản bản quyền của Chineasy.

## Tính năng v1.8

- **Song ngữ đầy đủ**: giao diện tiếng Việt; mỗi từ có chữ Hán + Pinyin + nghĩa tiếng Việt +
  câu gợi nhớ tượng hình tiếng Việt + **câu ví dụ song ngữ** (chữ Hán + Pinyin + dịch tiếng Việt).
- 120 từ vựng cơ bản theo 12 nhóm chủ đề (mỗi nhóm 10 từ): Chào hỏi & cơ bản, Số đếm, Gia đình,
  Cơ thể, Màu sắc, Đồ ăn & uống, Động vật, Thiên nhiên & thời tiết, Đồ vật hằng ngày, Hành động,
  **Thời gian** (mới), **Trường học** (mới).
- Tìm kiếm theo chữ Hán / Pinyin / nghĩa, **gõ không dấu vẫn tìm được** (gõ "lao shi" ra 老师,
  "meo" ra 猫); lọc theo nhóm chủ đề.
- Thẻ học (flashcard): chạm để lật xem Pinyin + nghĩa + câu gợi nhớ + câu ví dụ, nghe phát âm
  từ và cả câu ví dụ, đánh dấu đã học.
- Trắc nghiệm 4 lựa chọn (10 câu/lượt) với **3 chế độ bài tập**: Chữ Hán → Nghĩa,
  Nghĩa → Chữ Hán, Nghe → Nghĩa; sau mỗi câu có phản hồi đúng/sai kèm câu ví dụ.
- Tab **Hướng dẫn** tiếng Việt trong ứng dụng: cách dùng từng mục + mẹo học.
- Phát âm tiếng Trung bằng Expo Speech (zh-CN).
- Tiến độ học + thống kê trắc nghiệm lưu bằng AsyncStorage.
- 117 minh họa tượng hình tự vẽ (SVG), phong cách chibi mềm, bảng màu tươi sáng, dấu ấn riêng
  khăn cam sao vàng; các chữ tượng hình cổ điển vẽ gợi lại nét chữ (山 ba đỉnh núi, 水 dòng nước,
  木 cái cây, 看 tay che mắt, 家 mái nhà + con lợn...).
- Bản cao cấp (mô phỏng): chỉ mô phỏng giao diện miễn phí/cao cấp, không thu tiền thật.
- Giao diện: nền kem, nâu chủ đạo, vàng cam điểm nhấn, card bo góc, chữ Hán lớn.

## Cấu trúc

```
App.js                          Màn hình chính + thanh tab
src/data/vocab.js               Dữ liệu 120 từ + gợi nhớ + câu ví dụ + tìm kiếm/lọc
src/data/quiz.js                Logic tạo trắc nghiệm 4 lựa chọn (3 chế độ)
src/components/Illustration.js  Minh họa vector tự vẽ (117 hình)
src/screens/                    WordList / Flashcard / Quiz / Progress / Guide
src/storage.js                  Lưu tiến độ bằng AsyncStorage
src/speech.js                   Phát âm Expo Speech (zh-CN)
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
trắc nghiệm đủ 4 đáp án + chấm điểm đúng, mọi từ có gợi nhớ + câu ví dụ song ngữ,
mọi icon đều có hình trong Illustration.js.

## Lộ trình tiếp theo

- Luyện viết chữ Hán, thứ tự nét.
- Cấp độ, học theo ngày, nhắc học, chuỗi ngày học, thống kê chi tiết.
- Bài nghe (nghe câu, chọn đáp án).
- Tài khoản, đồng bộ dữ liệu, backend, bản cao cấp thật + Google Play Billing.
