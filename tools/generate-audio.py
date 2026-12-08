#!/usr/bin/env python3
"""Sinh hàng loạt file mp3 giọng Edge TTS cho Chineasy Lab (phát lại offline).

Đọc danh sách từ tools/extract-audio-list.mjs (JSON: { level, voice, items: [...] }),
mỗi mục { hash, text, voice, kind, wordIds }. Tên file = 16 ký tự đầu của hash
+ '.mp3' (hash = sha256(voice + '\\0' + text), khớp hàm băm trong src/data/audio-cache.js).

Dùng lại đúng client WebSocket tự viết trong
~/workspace/chineasy-tts-trial/edge/run_edge_raw.py (đã vượt proxy máy ảo) —
không viết lại giao thức. Chỉ sinh giọng đã duyệt (mặc định nữ Xiaoxiao).

Chạy (trong repo, dùng venv bền tools/.venv-edge):
  tools/.venv-edge/bin/python tools/generate-audio.py [--list ...] [--limit N]
Chạy lại an toàn: bỏ qua file đã có và hợp lệ, chỉ sinh phần thiếu/lỗi.
Ghi manifest JSON + file src/data/audio-files.js (require tĩnh cho Metro).

Giới hạn tốc độ: ngủ giữa các lần gọi + thử lại tối đa 3 lần (backoff),
để không bị Edge chặn. Không gọi Edge trực tiếp trong app lúc học.
"""
import argparse
import importlib.util
import json
import os
import subprocess
import sys
import time

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EDGE_CLIENT = os.path.join(
    os.path.expanduser("~"), "workspace", "chineasy-tts-trial",
    "edge", "run_edge_raw.py")

DEFAULT_VOICE = "zh-CN-XiaoxiaoNeural"


def load_edge_client(path):
    spec = importlib.util.spec_from_file_location("run_edge_raw", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def probe_duration(path):
    """Trả về (duration_giay, dinh_dB, trung_binh_dB) hoặc (0, None, None)."""
    try:
        out = subprocess.run(
            ["ffprobe", "-v", "quiet", "-show_entries",
             "format=duration", "-of", "csv=p=0", path],
            capture_output=True, text=True, timeout=30).stdout.strip()
        dur = float(out) if out else 0.0
    except Exception:
        dur = 0.0
    peak = mean = None
    try:
        out = subprocess.run(
            ["ffmpeg", "-v", "info", "-i", path, "-af", "volumedetect",
             "-vn", "-sn", "-dn", "-f", "null", "-"],
            capture_output=True, text=True, timeout=60).stderr
        for line in out.splitlines():
            if "max_volume:" in line:
                peak = float(line.split("max_volume:")[1].split("dB")[0].strip())
            if "mean_volume:" in line:
                mean = float(line.split("mean_volume:")[1].split("dB")[0].strip())
    except Exception:
        pass
    return dur, peak, mean


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--list", default=os.path.join(REPO, "tools", "audio-list-hsk1.json"))
    ap.add_argument("--out", default=os.path.join(REPO, "assets", "audio"))
    ap.add_argument("--manifest", default=os.path.join(REPO, "tools", "audio-manifest-hsk1.json"))
    ap.add_argument("--files-js", default=os.path.join(REPO, "src", "data", "audio-files.js"))
    ap.add_argument("--edge-client", default=EDGE_CLIENT)
    ap.add_argument("--delay", type=float, default=0.8, help="giây ngủ giữa các lần gọi")
    ap.add_argument("--retries", type=int, default=3)
    ap.add_argument("--limit", type=int, default=0, help="chỉ sinh N mục đầu (thử nhanh)")
    ap.add_argument("--force", action="store_true", help="sinh lại cả file đã có")
    ap.add_argument("--no-files-js", action="store_true")
    args = ap.parse_args()

    with open(args.list, encoding="utf-8") as f:
        spec = json.load(f)
    items = spec["items"]
    if args.limit:
        items = items[:args.limit]
    voice = spec.get("voice", DEFAULT_VOICE)
    os.makedirs(args.out, exist_ok=True)

    edge = load_edge_client(args.edge_client)
    ssl_ctx = edge.make_ssl_ctx()
    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("HTTP_PROXY")

    # Manifest cũ (nếu có) để giữ lại mục đã sinh tốt khi chạy lại.
    old = {}
    if os.path.exists(args.manifest):
        try:
            old = json.load(open(args.manifest, encoding="utf-8")).get("items", {})
        except Exception:
            old = {}

    files = {}
    errors = []
    synth_total = 0.0
    t_start = time.time()
    for i, item in enumerate(items, 1):
        h = item["hash"]
        fname = h[:16] + ".mp3"
        out_path = os.path.join(args.out, fname)
        if h in old and not args.force and os.path.exists(out_path) and os.path.getsize(out_path) > 0:
            files[h] = old[h]
            continue
        ok = False
        last_err = None
        for attempt in range(1, args.retries + 1):
            try:
                t0 = time.time()
                r = await_synth(edge, voice, item["text"], out_path, ssl_ctx, proxy)
                synth_total += time.time() - t0
                ok = True
                break
            except Exception as e:  # noqa: BLE001
                last_err = repr(e)[:300]
                print(f"  retry {attempt}/{args.retries} {h[:8]}: {last_err}"[:300], flush=True)
                time.sleep(2 ** attempt)
        if not ok:
            errors.append({"hash": h, "text": item["text"], "error": last_err})
            print(f"FAIL [{i}/{len(items)}] {item['text']}: {last_err}"[:300], flush=True)
            continue
        dur, peak, mean = probe_duration(out_path)
        size = os.path.getsize(out_path)
        if size <= 0 or dur <= 0:
            errors.append({"hash": h, "text": item["text"],
                           "error": f"file rong hoac khong do duoc (size={size}, dur={dur})"})
            print(f"FAIL [{i}/{len(items)}] {item['text']}: file rong", flush=True)
            continue
        files[h] = {
            "file": fname, "text": item["text"], "voice": voice,
            "kind": item["kind"], "wordIds": item.get("wordIds", []),
            "bytes": size, "durationSec": round(dur, 2),
            "peakDb": peak, "meanDb": mean,
        }
        if i % 25 == 0 or i == len(items):
            print(f"[{i}/{len(items)}] ok={len(files)} fail={len(errors)}", flush=True)
        time.sleep(args.delay)

    total_bytes = sum(v["bytes"] for v in files.values())
    total_sec = sum(v["durationSec"] for v in files.values())
    manifest = {
        "level": spec.get("level"), "voice": voice,
        "generatedAt": time.strftime("%Y-%m-%dT%H:%M:%S+07:00", time.localtime()),
        "outDir": "assets/audio",
        "totalFiles": len(files), "totalBytes": total_bytes,
        "totalAudioSeconds": round(total_sec, 1),
        "synthSeconds": round(synth_total, 1),
        "wallSeconds": round(time.time() - t_start, 1),
        "items": files, "errors": errors,
    }
    with open(args.manifest, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    if not args.no_files_js:
        lines = [
            "// File âm thanh thu sẵn bằng Edge TTS (giọng " + voice + ").",
            "// TỰ SINH bởi tools/generate-audio.py — không sửa tay.",
            "// require tĩnh để Metro đóng gói được vào APK; tra theo hash trong",
            "// src/data/audio-cache.js (hash = sha256(giọng + '\\0' + text)).",
            "export const AUDIO_FILES = {",
        ]
        for h in sorted(files):
            lines.append(f"  '{h[:16]}': require('../../assets/audio/{h[:16]}.mp3'),")
        lines.append("};")
        lines.append("")
        with open(args.files_js, "w", encoding="utf-8") as f:
            f.write("\n".join(lines))

    print(f"Xong: {len(files)} file, {total_bytes} byte "
          f"({total_bytes / 1048576:.2f} MB), {total_sec:.1f}s am thanh, "
          f"{len(errors)} loi, {time.time() - t_start:.0f}s tong")
    if errors:
        print("Loi:")
        for e in errors[:20]:
            print(" -", e["hash"][:8], e["text"], e["error"][:200])


def await_synth(edge, voice, text, out_path, ssl_ctx, proxy):
    """synth_one là coroutine — chạy nó tới xong."""
    import asyncio
    return asyncio.run(edge.synth_one(voice, "batch", text, out_path, ssl_ctx, proxy))


if __name__ == "__main__":
    main()
