# Hướng dẫn dựng APK thật bằng EAS Build

Cấu hình đã sẵn trong dự án: `app.json` (tên app, icon, splash, package `com.chineasylab.app`)
+ `eas.json` (hồ sơ `preview` dựng file APK cài trực tiếp, hồ sơ `production` dựng AAB cho Google Play)
+ thư mục `assets/` (icon.png, adaptive-icon.png, splash.png, favicon.png).

## Các bước còn lại (chủ app tự làm, cần tài khoản Expo của mình)

1. Cài Node.js 18+ trên máy tính, mở thư mục dự án, chạy `npm install`.
2. Cài công cụ dựng: `npm install -g eas-cli`
3. Đăng nhập tài khoản Expo (đã đăng ký bằng GitHub tại expo.dev): `eas login`
   — chọn đăng nhập bằng GitHub khi được hỏi.
4. Liên kết dự án với tài khoản (lần đầu, chỉ chạy một lần): `eas init`
   — lệnh này ghi `projectId` vào `app.json`, từ đó mới dựng được.
5. Dựng APK cài thử trên điện thoại: `eas build --platform android --profile preview`
   — chờ EAS dựng xong trên máy chủ Expo, tải file APK về cài trực tiếp.
6. Bản phát hành Google Play: `eas build --platform android --profile production`

## Ghi chú

- Gói miễn phí của EAS có giới hạn số lượt dựng/tháng và xếp hàng chờ — dựng thử vài lần thì đủ.
- Muốn Muse dựng hộ từ xa: vào expo.dev → Account Settings → Access Tokens → tạo token,
  rồi đưa token qua kênh bảo mật (không dán vào chat thường). Có token là dựng được luôn
  bằng biến môi trường `EXPO_TOKEN`.
- Thử nhanh không cần dựng: cài app Expo Go trên điện thoại, chạy `npx expo start`, quét mã QR.
