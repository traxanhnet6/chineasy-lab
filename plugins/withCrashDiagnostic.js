// Plugin chẩn đoán crash v1.30.0 (TẠM THỜI — gỡ sau khi tìm ra gốc crash).
//
// Cài handler bắt exception chưa xử lý ở tầng native trong MainApplication.onCreate:
// - Ghi stack trace đầy đủ ra Android/data/com.chineasylab.app/files/crash-diagnostic.txt
// - Ghi 3 mốc khởi động (boot-marker*.txt) để biết crash xảy ra ở đoạn nào:
//   * không có mốc nào        -> crash trước/trong super.onCreate (ContentProvider...)
//   * chỉ có mốc 1            -> crash trong SoLoader.init / tạo ReactNativeHost
//   * có mốc 3, không có crash-> crash native (SIGSEGV/SIGABRT) sau onCreate (Hermes/Fabric)
//   * có crash-diagnostic.txt -> exception Java/JS, stack trace ghi rõ dòng lỗi
// Thư mục external files đọc được bằng app Files trên Android 11, không cần root/adb.
const { withMainApplication } = require('@expo/config-plugins');

const DIAG_HANDLER = `
    // ===== CHAN DOAN CRASH v1.30.0 (tam thoi) =====
    try {
      val diagDir = getExternalFilesDir(null)
      val prevHandler = Thread.getDefaultUncaughtExceptionHandler()
      Thread.setDefaultUncaughtExceptionHandler { thread, e ->
        try {
          val sw = java.io.StringWriter()
          e.printStackTrace(java.io.PrintWriter(sw))
          java.io.File(diagDir, "crash-diagnostic.txt").writeText(
            "time=" + System.currentTimeMillis() + "\\nthread=" + thread.name + "\\n" + sw.toString()
          )
        } catch (ignored: Exception) {}
        prevHandler?.uncaughtException(thread, e)
      }
      java.io.File(diagDir, "boot-marker.txt").writeText("onCreate-start " + System.currentTimeMillis())
    } catch (ignored: Exception) {}
    // ===== HET CHAN DOAN =====
`;

const MARKER_AFTER_SOLOADER = `
    try { java.io.File(getExternalFilesDir(null), "boot-marker-2.txt").writeText("after-soloader " + System.currentTimeMillis()) } catch (ignored: Exception) {}
`;

const MARKER_END = `
    try { java.io.File(getExternalFilesDir(null), "boot-marker-3.txt").writeText("onCreate-end " + System.currentTimeMillis()) } catch (ignored: Exception) {}
`;

module.exports = function withCrashDiagnostic(config) {
  return withMainApplication(config, (cfg) => {
    let src = cfg.modResults.contents;

    const anchorStart = 'super.onCreate()';
    if (!src.includes(anchorStart)) {
      throw new Error('withCrashDiagnostic: khong tim thay super.onCreate() trong MainApplication — dung build de tranh ship ban khong co chan doan');
    }
    src = src.replace(anchorStart, anchorStart + DIAG_HANDLER);

    const anchorSoloader = 'SoLoader.init(this, false)';
    if (src.includes(anchorSoloader)) {
      src = src.replace(anchorSoloader, anchorSoloader + MARKER_AFTER_SOLOADER);
    }

    const anchorEnd = 'ApplicationLifecycleDispatcher.onApplicationCreate(this)';
    if (src.includes(anchorEnd)) {
      src = src.replace(anchorEnd, anchorEnd + MARKER_END);
    }

    cfg.modResults.contents = src;
    return cfg;
  });
};
