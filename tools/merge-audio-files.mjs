// Gộp require tĩnh cho audio-files.js từ mọi manifest cấp đã sinh.
// Chạy: node tools/merge-audio-files.mjs
// generate-audio.py mỗi lần chạy chỉ ghi require của cấp đang sinh,
// nên sau khi sinh thêm cấp phải chạy script này để gộp lại đủ 3 cấp.
// Không sửa tay src/data/audio-files.js.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const voice = 'zh-CN-XiaoxiaoNeural';

const manifests = readdirSync(join(root, 'tools'))
  .filter((f) => /^audio-manifest-(hsk\d+|dialog)\.json$/.test(f))
  .sort();
const files = new Map(); // hash16 -> file
for (const m of manifests) {
  const man = JSON.parse(readFileSync(join(root, 'tools', m), 'utf8'));
  for (const [h, item] of Object.entries(man.items)) {
    files.set(h.slice(0, 16), item.file);
  }
}
const lines = [
  `// File âm thanh thu sẵn bằng Edge TTS (giọng ${voice}).`,
  '// TỰ SINH bởi tools/generate-audio.py + tools/merge-audio-files.mjs — không sửa tay.',
  '// require tĩnh để Metro đóng gói được vào APK; tra theo hash trong',
  "// src/data/audio-cache.js (hash = sha256(giọng + '\\0' + text)).",
  'export const AUDIO_FILES = {',
];
for (const h of [...files.keys()].sort()) {
  lines.push(`  '${h}': require('../../assets/audio/${files.get(h)}'),`);
}
lines.push('};');
lines.push('');
writeFileSync(join(root, 'src', 'data', 'audio-files.js'), lines.join('\n'), 'utf8');
console.log(`Da gop ${files.size} require tu ${manifests.length} manifest: ${manifests.join(', ')}`);
