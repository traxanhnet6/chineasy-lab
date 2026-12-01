// Phiên bản app hiện tại — nguồn duy nhất, khớp "version" trong app.json/package.json.
// runtimeVersion (app.json) dùng policy "appVersion" nên đổi số này = đổi runtime:
// bản OTA chỉ áp cho APK có cùng runtimeVersion. Sửa nội dung/giao diện muốn phát
// qua OTA cho bản đã cài thì GIỮ nguyên số này và chỉ publish EAS Update.
export const APP_VERSION = '1.29.0';
