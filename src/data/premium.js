// Logic gói Premium — thuần JS, kiểm thử offline được bằng node.
//
// QUAN TRỌNG (ghi rõ cho Bui): bản này CHƯA thu tiền thật. Điểm nối thanh toán
// CH Play đã để sẵn ở hàm purchaseWithGooglePlay() bên dưới — khi Bui có tài khoản
// nhà phát triển Google Play + tạo sản phẩm trong Play Console, chỉ cần nối thư viện
// mua hàng (expo-in-app-purchases / react-native-iap) vào đúng hàm đó. Hiện tại nút
// mua trả về 'not-connected', và có nút "Bật dùng thử" để xem trước trạng thái mở khóa.
//
// Quyền lợi Premium: mở khóa cấp độ 4–8 của lộ trình, truyện, luyện viết nét,
// luyện nghe, thi thử, đua tốc độ, luyện nói. Bản miễn phí: cấp độ 1–3, thẻ học,
// trắc nghiệm, gạch xây chữ, trò chơi lật thẻ, ôn lặp lại SRS, bài học theo bước,
// luyện gõ Pinyin + điền từ, ôn thông minh theo từ hay sai.

export const FREE_LEVELS = 3; // số cấp đầu của lộ trình được dùng miễn phí

export const PREMIUM_PLANS = [
  { id: 'monthly', productId: 'chineasy_premium_monthly', days: 30, priceVnd: 49000 },
  { id: 'yearly', productId: 'chineasy_premium_yearly', days: 365, priceVnd: 399000 },
];

// Các tính năng chỉ dành cho Premium (theo view ở LearnHubScreen).
export const PREMIUM_FEATURES = ['story', 'strokes', 'speed', 'listen', 'exam', 'speak', 'textdeck', 'hsk'];

export function planById(planId) {
  return PREMIUM_PLANS.find((p) => p.id === planId) || null;
}

// Tài khoản có Premium còn hạn không? premiumUntil là chuỗi ISO (hoặc null).
export function isPremium(account, nowIso) {
  if (!account || !account.premiumUntil) return false;
  const now = nowIso ? new Date(nowIso) : new Date();
  const until = new Date(account.premiumUntil);
  return !isNaN(until.getTime()) && until.getTime() > now.getTime();
}

// Kích hoạt/gia hạn Premium cho 1 tài khoản: trả bản ghi tài khoản MỚI (không sửa bản cũ).
// Nếu Premium còn hạn thì cộng thêm ngày vào hạn cũ; hết hạn rồi thì tính từ hôm nay.
export function activatePremium(account, planId, nowIso) {
  const plan = planById(planId);
  if (!account || !plan) return account;
  const now = nowIso ? new Date(nowIso) : new Date();
  const base = isPremium(account, nowIso) ? new Date(account.premiumUntil) : now;
  const until = new Date(base.getTime() + plan.days * 24 * 60 * 60 * 1000);
  return Object.assign({}, account, { premiumUntil: until.toISOString() });
}

// Số ngày Premium còn lại (làm tròn lên), 0 nếu không có/hết hạn.
export function premiumDaysLeft(account, nowIso) {
  if (!isPremium(account, nowIso)) return 0;
  const now = nowIso ? new Date(nowIso) : new Date();
  const ms = new Date(account.premiumUntil).getTime() - now.getTime();
  return Math.ceil(ms / (24 * 60 * 60 * 1000));
}

// Cấp độ thứ index (0-based) có cần Premium không?
export function levelNeedsPremium(levelIndex) {
  return levelIndex >= FREE_LEVELS;
}

// Tính năng (view) có cần Premium không?
export function featureNeedsPremium(view) {
  return PREMIUM_FEATURES.includes(view);
}

// Được dùng tính năng này không?
export function canUseFeature(view, account, nowIso) {
  return !featureNeedsPremium(view) || isPremium(account, nowIso);
}

// ĐIỂM NỐI THANH TOÁN CH PLAY (chưa nối — chưa thu tiền thật).
// Khi nối thật: cài expo-in-app-purchases (hoặc react-native-iap), tạo 2 sản phẩm
// đăng ký trong Play Console đúng productId ở PREMIUM_PLANS, rồi thay thân hàm này
// bằng lời gọi mua hàng + xác thực biên nhận. Trả về {ok:true} khi mua thành công.
export function purchaseWithGooglePlay(planId) {
  const plan = planById(planId);
  if (!plan) return { ok: false, reason: 'unknown-plan' };
  return { ok: false, reason: 'not-connected', productId: plan.productId };
}
