#!/usr/bin/env python3
# Dựng video bài học Chineasy Lab bằng mã (PIL + Piper TTS + ffmpeg).
# Video: 1280x720 (720p), 24fps. Nhân vật từ bộ sprite 7000 (chibi cổ đại, nền trong suốt),
# diễn bằng chuyển động mã: trượt vào/ra, nhún nhẹ, đi ngang màn hình, lật hướng.
# Chạy: ~/workspace/.tts-venv/bin/python tools-video/render.py [video-id ...]
# Không có tham số = dựng cả 8 video. Đầu ra: assets/videos/<id>.mp4 + <id>.jpg (poster)
# và tools-video/timelines/<id>.json (mốc phụ đề cho app).
import hashlib
import json
import math
import os
import subprocess
import sys
import wave
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
WORK = Path(os.environ.get("VIDEO_WORK", Path.home() / "workspace/.tmp-check/video-work"))
SPRITES = WORK / "sprites"
TTS_CACHE = WORK / "tts-cache"
TIMELINES = ROOT / "tools-video" / "timelines"
OUT = ROOT / "assets" / "videos"
FONT_DIR = Path(os.environ.get("VIDEO_FONT_DIR", Path.home() / "workspace/.tmp-check/fonts"))
PIPER_DIR = Path(os.environ.get("PIPER_DIR", Path.home() / "workspace/.tmp-check/piper"))
PIPER_PY = os.environ.get("PIPER_PY", str(Path.home() / "workspace/.tts-venv/bin/python"))
VOICE_ZH = PIPER_DIR / "zh_CN-huayan-medium.onnx"
VOICE_VI = PIPER_DIR / "vi_VN-vais1000-medium.onnx"

W, H, FPS = 1280, 720, 24
GROUND_Y = 556  # mặt đất (chân nhân vật), phía trên thanh phụ đề

# Bảng màu app (src/theme.js)
BG = (255, 248, 236)
CARD = (255, 255, 255)
BROWN = (107, 66, 38)
BROWN_DARK = (74, 44, 23)
ACCENT = (255, 171, 46)
ACCENT_SOFT = (253, 235, 208)
TEXT = (59, 42, 26)
MUTED = (138, 116, 96)
BORDER = (234, 217, 194)
OK = (47, 168, 79)
SKY = (174, 230, 255)
TONGUE_FILL = (242, 139, 130)
TONGUE_LINE = (199, 80, 74)
LIP = (229, 115, 115)
SKIN = (255, 227, 194)

DATA = json.loads((ROOT / "tools-video" / "data.json").read_text(encoding="utf-8"))
WORDS = {w["id"]: w for w in DATA["words"]}

# ---------- Font ----------
def _font(path, size, index=0):
    return ImageFont.truetype(str(path), size, index=index)

HANZI_B_PATH = FONT_DIR / "NotoSansSC-Bold.otf"
HANZI_R_PATH = FONT_DIR / "NotoSansSC-Regular.otf"
LATIN_R = "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf"
LATIN_B = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
_font_cache = {}

def F(kind, size):
    key = (kind, size)
    if key not in _font_cache:
        if kind == "hanzi_b":
            _font_cache[key] = _font(HANZI_B_PATH, size)
        elif kind == "hanzi":
            _font_cache[key] = _font(HANZI_R_PATH, size)
        elif kind == "latin_b":
            _font_cache[key] = _font(LATIN_B, size)
        else:
            _font_cache[key] = _font(LATIN_R, size)
    return _font_cache[key]

# ---------- TTS (Piper, có đệm theo nội dung) ----------
def tts(text, lang, length_scale=1.0):
    voice = VOICE_ZH if lang == "zh" else VOICE_VI
    key = hashlib.md5(f"{lang}|{length_scale}|{text}".encode("utf-8")).hexdigest()
    out = TTS_CACHE / f"{key}.wav"
    if not out.exists():
        TTS_CACHE.mkdir(parents=True, exist_ok=True)
        cmd = [PIPER_PY, "-m", "piper", "-m", str(voice), "-f", str(out),
               "--length-scale", str(length_scale)]
        r = subprocess.run(cmd, input=text.encode("utf-8"), capture_output=True)
        if r.returncode != 0 or not out.exists():
            raise RuntimeError(f"Piper lỗi ({lang}): {text!r} :: {r.stderr.decode('utf-8', 'ignore')[-300:]}")
    return out

def wav_dur(path):
    with wave.open(str(path), "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())

def mix_audio(clips, total_s, out_path):
    """clips: [(offset_s, wav_path)] — trộn vào một track 22050Hz mono 16-bit."""
    rate = 22050
    total = int(total_s * rate)
    buf = [0] * total
    for off, p in clips:
        with wave.open(str(p), "rb") as wf:
            assert wf.getframerate() == rate and wf.getnchannels() == 1, (p, wf.getparams())
            frames = wf.readframes(wf.getnframes())
        import struct
        samples = struct.unpack("<%dh" % (len(frames) // 2), frames)
        start = int(off * rate)
        for i, s in enumerate(samples):
            j = start + i
            if 0 <= j < total:
                v = buf[j] + s
                buf[j] = max(-32768, min(32767, v))
    import struct
    with wave.open(str(out_path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(rate)
        wf.writeframes(struct.pack("<%dh" % total, *buf))

# ---------- Nhân vật sprite ----------
_char_cache = {}

def load_char(rel, height=430):
    key = (rel, height)
    if key in _char_cache:
        return _char_cache[key]
    im = Image.open(SPRITES / rel).convert("RGBA")
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    scale = height / im.height
    im = im.resize((max(1, int(im.width * scale)), height), Image.LANCZOS)
    _char_cache[key] = im
    return im

CHAR_TEACHER = "thu-sinh/thusinh-bang-1-o5.png"   # thầy giáo già cầm thước + sách
CHAR_STUDENT = "thu-sinh/thusinh-bang-1-o1.png"   # thư sinh đọc sách
CHAR_SCHOOLKID = "thu-sinh/thusinh-bang-2-o5.png"  # học sinh đeo hòm sách cầm bút
CHAR_BUYER = "dan-gian/dangian-bang-2-o2.png"     # dân thường cầm ô
CHAR_SELLER = "nu-nhan/nunhan-bang-1-o6.png"      # nữ chủ tiệm cầm bàn tính
CHAR_VEG = "dan-gian/dangian-bang-2-o6.png"       # bà gánh rau
CHAR_TOFU = "dan-gian/dangian-bang-2-o1.png"      # người gánh đậu phụ

def paste_char(frame, rel, cx, ground_y=GROUND_Y, height=430, flip=False, bob_t=0.0, bob_amp=6.0):
    im = load_char(rel, height)
    if flip:
        im = ImageOps.mirror(im)
    bob = int(math.sin(bob_t * 2 * math.pi / 1.4) * bob_amp)
    x = int(cx - im.width / 2)
    y = int(ground_y - im.height + bob)
    frame.alpha_composite(im, (x, y))
    return (x, y, im.width, im.height)

# ---------- Vẽ cơ bản ----------
def ease_out(x):
    return 1 - (1 - min(1.0, max(0.0, x))) ** 3

def slide_x(t, t0, dur, x_from, x_to):
    return x_from + (x_to - x_from) * ease_out((t - t0) / dur)

def rrect(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)

def text_center(d, cx, y, s, font, fill):
    d.text((cx, y), s, font=font, fill=fill, anchor="ma")

def wrap_text(s, font, max_w, d):
    words = s.split()
    lines, cur = [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if d.textlength(trial, font=font) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines

def bg_base(sun_y=110, sun_r=52):
    im = Image.new("RGBA", (W, H), BG + (255,))
    d = ImageDraw.Draw(im)
    # trời nhạt phía trên
    for y in range(0, 430):
        t = y / 430
        c = tuple(int(SKY[i] + (BG[i] - SKY[i]) * t) for i in range(3))
        d.line([(0, y), (W, y)], fill=c + (255,))
    # mặt trời + mây
    d.ellipse([W - 210 - sun_r, sun_y - sun_r, W - 210 + sun_r, sun_y + sun_r], fill=(255, 213, 79, 255), outline=ACCENT, width=4)
    for (cx, cy, s) in [(200, 90, 1.0), (520, 64, 0.7), (860, 110, 0.85)]:
        for (dx, dy, r) in [(-52, 6, 30), (0, -8, 40), (52, 6, 30)]:
            d.ellipse([cx + dx * s - r * s, cy + dy * s - r * 0.62 * s, cx + dx * s + r * s, cy + dy * s + r * 0.62 * s], fill=(255, 255, 255, 235))
    # mặt đất
    d.rectangle([0, GROUND_Y, W, H], fill=ACCENT_SOFT + (255,))
    d.line([(0, GROUND_Y), (W, GROUND_Y)], fill=BORDER + (255,), width=3)
    # logo góc trái
    rrect(d, [24, 20, 300, 72], 16, fill=(255, 255, 255, 235), outline=BORDER + (255,), width=2)
    d.text((44, 30), "Chineasy Lab", font=F("latin_b", 30), fill=BROWN_DARK)
    return im

def bg_school():
    im = bg_base()
    d = ImageDraw.Draw(im)
    # nhà trường đơn giản phía trái
    d.rectangle([70, 300, 430, GROUND_Y], fill=(255, 255, 255, 255), outline=BROWN + (255,), width=3)
    d.polygon([(50, 300), (250, 210), (450, 300)], fill=(214, 96, 77, 255), outline=BROWN + (255,))
    d.rectangle([210, 430, 290, GROUND_Y], fill=BROWN + (255,))
    d.rectangle([110, 350, 180, 420], fill=SKY + (255,), outline=BROWN + (255,), width=2)
    d.rectangle([320, 350, 390, 420], fill=SKY + (255,), outline=BROWN + (255,), width=2)
    d.text((250, 318), "学校", font=F("hanzi_b", 40), fill=BROWN_DARK, anchor="ma")
    return im

def bg_market():
    im = bg_base()
    d = ImageDraw.Draw(im)
    # quầy chợ phía phải
    d.rectangle([820, 420, 1230, GROUND_Y], fill=(196, 141, 90, 255), outline=BROWN + (255,), width=3)
    for i in range(6):
        x0 = 800 + i * 75
        col = (214, 96, 77, 255) if i % 2 == 0 else (255, 255, 255, 255)
        d.polygon([(x0, 420), (x0 + 75, 420), (x0 + 62, 356), (x0 + 13, 356)], fill=col, outline=BROWN + (255,))
    d.line([(800, 356), (1250, 356)], fill=BROWN + (255,), width=4)
    # táo trên quầy
    for i, x in enumerate([880, 950, 1020, 1090, 1160]):
        draw_apple(d, x, 404, 22)
    return im

def draw_apple(d, cx, cy, r):
    d.ellipse([cx - r, cy - r * 0.9, cx + r, cy + r * 0.9], fill=(229, 57, 53, 255), outline=(160, 30, 28, 255), width=2)
    d.line([(cx, cy - r * 0.8), (cx + 3, cy - r * 1.25)], fill=BROWN + (255,), width=3)
    d.ellipse([cx + 2, cy - r * 1.45, cx + r * 0.9, cy - r * 1.0], fill=(76, 175, 80, 255))

def subtitle_bar(frame, zh, pinyin, vi):
    d = ImageDraw.Draw(frame)
    box = [90, H - 158, W - 90, H - 18]
    rrect(d, box, 20, fill=BROWN_DARK + (242,))
    y = H - 146
    if zh:
        d.text((W // 2, y), zh, font=F("hanzi_b", 46), fill=(255, 255, 255), anchor="ma")
        y += 56
    if pinyin:
        d.text((W // 2, y), pinyin, font=F("latin_b", 30), fill=ACCENT, anchor="ma")
        y += 38
    if vi:
        d.text((W // 2, y), vi, font=F("latin", 28), fill=(255, 240, 214), anchor="ma")

def title_card(frame, big, small, cx=W // 2, cy=200):
    d = ImageDraw.Draw(frame)
    rrect(d, [cx - 390, cy - 100, cx + 390, cy + 100], 28, fill=(255, 255, 255, 245), outline=BORDER + (255,), width=3)
    d.text((cx, cy - 72), big, font=F("latin_b", 54), fill=BROWN_DARK, anchor="ma")
    if small:
        fs = 30
        while fs > 18 and d.textlength(small, font=F("latin", fs)) > 740:
            fs -= 2
        d.text((cx, cy + 2), small, font=F("latin", fs), fill=MUTED, anchor="ma")

def speech_bubble(frame, cx, cy, text, font_kind="hanzi_b", size=44):
    d = ImageDraw.Draw(frame)
    tw = d.textlength(text, font=F(font_kind, size))
    bw, bh = tw + 56, size + 44
    x0, y0 = cx - bw / 2, cy - bh / 2
    rrect(d, [x0, y0, x0 + bw, y0 + bh], 24, fill=(255, 255, 255, 250), outline=BROWN + (255,), width=3)
    d.polygon([(cx - 12, y0 + bh - 2), (cx + 16, y0 + bh - 2), (cx - 2, y0 + bh + 22)], fill=(255, 255, 255, 250), outline=BROWN + (255,))
    d.text((cx, y0 + 18), text, font=F(font_kind, size), fill=BROWN_DARK, anchor="ma")

def word_chip(frame, cx, cy, hanzi, pinyin, scale=1.0):
    d = ImageDraw.Draw(frame)
    fs_h, fs_p = int(64 * scale), int(28 * scale)
    tw = max(d.textlength(hanzi, font=F("hanzi_b", fs_h)), d.textlength(pinyin, font=F("latin_b", fs_p)))
    bw, bh = tw + 56 * scale, (fs_h + fs_p + 58) * scale
    x0, y0 = cx - bw / 2, cy - bh / 2
    rrect(d, [x0, y0, x0 + bw, y0 + bh], int(20 * scale), fill=(255, 255, 255, 248), outline=ACCENT + (255,), width=3)
    d.text((cx, y0 + 14 * scale), hanzi, font=F("hanzi_b", fs_h), fill=BROWN_DARK, anchor="ma")
    d.text((cx, y0 + 14 * scale + fs_h + 6 * scale), pinyin, font=F("latin_b", fs_p), fill=(216, 118, 20), anchor="ma")

# ---------- Sơ đồ miệng/lưỡi (vẽ lại từ PinyinMouth.js, viewBox 140x100) ----------
def _quad(p0, p1, p2, n=16):
    pts = []
    for i in range(n + 1):
        t = i / n
        x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0]
        y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1]
        pts.append((x, y))
    return pts

TONGUE_PATHS = {
    "labial": [(28, 78), (60, 66), (96, 72), (112, 75), (118, 82), (118, 92), (28, 92)],
    "alveolar": [(28, 78), (46, 58), (62, 52), (96, 46), (118, 60), (118, 92), (28, 92)],
    "velar": [(28, 82), (66, 78), (88, 62), (106, 50), (118, 58), (118, 92), (28, 92)],
    "palatal": [(28, 78), (58, 54), (84, 52), (106, 52), (118, 62), (118, 92), (28, 92)],
    "retroflex": [(28, 80), (50, 62), (66, 58), (84, 54), (92, 42), (98, 34), (104, 40), (110, 46), (112, 58), (118, 92), (28, 92)],
    "dental": [(28, 78), (42, 56), (54, 50), (90, 44), (118, 58), (118, 92), (28, 92)],
    "vowel": [(28, 82), (70, 72), (118, 76), (118, 92), (28, 92)],
}

def _smooth_poly(ctrl):
    """Nội suy đường cong qua các điểm điều khiển (Catmull-Rom đơn giản)."""
    pts = [ctrl[0]]
    for i in range(len(ctrl) - 1):
        p0 = ctrl[max(0, i - 1)]; p1 = ctrl[i]; p2 = ctrl[i + 1]; p3 = ctrl[min(len(ctrl) - 1, i + 2)]
        for j in range(1, 9):
            t = j / 8
            x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t * t + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t ** 3)
            y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t * t + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t ** 3)
            pts.append((x, y))
    return pts

def draw_mouth(frame, cx, cy, scale, tongue, aspirated, t=0.0, round_lips=False):
    """Sơ đồ miệng nhìn nghiêng; (cx,cy) = tâm, scale = px cho 1 đơn vị viewBox."""
    d = ImageDraw.Draw(frame)
    def P(x, y):
        return (cx + (x - 70) * scale, cy + (y - 50) * scale)
    # đầu
    head = _smooth_poly([(14, 8), (8, 50), (20, 96), (120, 96), (134, 50), (126, 8)])
    d.polygon([P(x, y) for x, y in head], fill=SKIN + (255,), outline=BROWN + (255,), width=max(2, int(2 * scale)))
    # vòm miệng
    d.line([P(x, y) for x, y in _quad((30, 34), (70, 22), (112, 34))], fill=BROWN + (255,), width=max(2, int(3 * scale)))
    # răng
    for (x, y, w, h) in [(26, 34, 10, 12), (26, 70, 10, 10)]:
        x0, y0 = P(x, y); x1, y1 = P(x + w, y + h)
        rrect(d, [x0, y0, x1, y1], 4, fill=(255, 255, 255, 255), outline=BROWN + (255,), width=2)
    # lưỡi
    tongue_pts = _smooth_poly(TONGUE_PATHS.get(tongue, TONGUE_PATHS["vowel"]))
    d.polygon([P(x, y) for x, y in tongue_pts], fill=TONGUE_FILL + (255,), outline=TONGUE_LINE + (255,), width=max(2, int(2 * scale)))
    # môi
    gap = 3 if tongue == "labial" else 10
    if round_lips:
        ex, ey = P(16, 52)
        r = 7 * scale
        d.ellipse([ex - r, ey - r * 0.8, ex + r, ey + r * 0.8], fill=LIP + (255,), outline=BROWN + (255,), width=2)
    else:
        for sgn in (-1, 1):
            ex, ey = P(18, 52 + sgn * gap / 2)
            d.ellipse([ex - 7 * scale, ey - 5 * scale, ex + 7 * scale, ey + 5 * scale], fill=LIP + (255,), outline=BROWN + (255,), width=2)
    # mắt
    ex, ey = P(104, 30)
    r = 3.5 * scale
    d.ellipse([ex - r, ey - r, ex + r, ey + r], fill=BROWN_DARK + (255,))
    # vệt hơi bật hơi (chuyển động theo t)
    if aspirated:
        phase = (t % 1.4) / 1.4
        alpha = int(200 * (1 - phase))
        dx = -14 * phase * scale
        for (y0, y1) in [(6, 10), (13, 16), (20, 24)]:
            pts = _quad((32, y0), (16, y0 - 1), (4, y1), 10)
            d.line([(P(x, y)[0] + dx - 30 * scale, P(x, y)[1] - 26 * scale) for x, y in pts],
                   fill=(70, 150, 220, alpha), width=max(2, int(2.4 * scale)))

def draw_tone_curve(frame, cx, cy, w, h, tone, progress=1.0):
    """Đường cao độ thanh điệu: 1 cao bằng, 2 đi lên, 3 xuống-lên, 4 đi xuống, 0 nhẹ."""
    d = ImageDraw.Draw(frame)
    x0, x1 = cx - w / 2, cx + w / 2
    ytop, ybot = cy - h / 2, cy + h / 2
    # khung + vạch ngang mờ
    rrect(d, [x0 - 16, ytop - 16, x1 + 16, ybot + 16], 16, fill=(255, 255, 255, 245), outline=BORDER + (255,), width=2)
    for f in (0.25, 0.5, 0.75):
        y = ytop + h * f
        d.line([(x0, y), (x1, y)], fill=BORDER + (255,), width=1)
    def y_at(fx):
        if tone == 1:
            return ytop + h * 0.12
        if tone == 2:
            return ybot - h * 0.15 - (h * 0.7) * fx
        if tone == 3:
            return ytop + h * 0.35 + h * 0.55 * math.sin(math.pi * min(1.0, fx * 1.15)) - h * 0.25 * max(0.0, fx - 0.7) / 0.3
        if tone == 4:
            return ytop + h * 0.08 + (h * 0.8) * fx
        return ytop + h * 0.45
    n = max(2, int(40 * progress))
    pts = [(x0 + w * (i / 40), y_at(i / 40)) for i in range(n + 1)]
    d.line(pts, fill=(216, 118, 20, 255), width=7)
    ex, ey = pts[-1]
    d.ellipse([ex - 9, ey - 9, ex + 9, ey + 9], fill=(216, 118, 20, 255))

# ---------- Máy render ----------
class Seg:
    def __init__(self, dur, draw, audio=None, subtitle=None, kind=""):
        self.dur = dur
        self.draw = draw          # draw(frame, t_local)
        self.audio = audio or []  # [(offset_s, wav_path)]
        self.subtitle = subtitle  # {zh,pinyin,vi,en,wordIds}
        self.kind = kind

def render_video(vid, title_vi, title_en, category, segments, chars_note):
    total = sum(s.dur for s in segments)
    # âm thanh
    clips = []
    tcur = 0.0
    timeline = []
    for s in segments:
        for off, p in s.audio:
            clips.append((tcur + off, p))
        if s.subtitle:
            timeline.append({
                "startMs": int(round(tcur * 1000)),
                "endMs": int(round((tcur + s.dur) * 1000)),
                "kind": s.kind,
                "zh": s.subtitle.get("zh", ""),
                "pinyin": s.subtitle.get("pinyin", ""),
                "vi": s.subtitle.get("vi", ""),
                "en": s.subtitle.get("en", ""),
                "wordIds": s.subtitle.get("wordIds", []),
            })
        tcur += s.dur
    audio_path = WORK / f"{vid}.wav"
    mix_audio(clips, total, audio_path)
    out_mp4 = OUT / f"{vid}.mp4"
    cmd = ["ffmpeg", "-y", "-v", "error",
           "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           "-i", str(audio_path),
           "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "23", "-preset", "medium",
           "-c:a", "aac", "-b:a", "128k", "-shortest", str(out_mp4)]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    n_frames = int(round(total * FPS))
    poster = None
    seg_bounds = []
    acc = 0.0
    for s in segments:
        seg_bounds.append((acc, acc + s.dur, s))
        acc += s.dur
    for fi in range(n_frames):
        t = fi / FPS
        seg = seg_bounds[-1][2]
        t0 = seg_bounds[-1][0]
        for a, b, s in seg_bounds:
            if a <= t < b:
                seg, t0 = s, a
                break
        frame = Image.new("RGBA", (W, H), BG + (255,))
        seg.draw(frame, t - t0)
        if poster is None and t >= 1.0:
            poster = frame.convert("RGB").copy()
        proc.stdin.write(frame.convert("RGB").tobytes())
    proc.stdin.close()
    proc.wait()
    if proc.returncode != 0:
        raise RuntimeError(f"ffmpeg lỗi khi dựng {vid}")
    if poster is not None:
        poster.save(OUT / f"{vid}.jpg", quality=85)
    audio_path.unlink(missing_ok=True)
    meta = {
        "id": vid, "titleVi": title_vi, "titleEn": title_en, "category": category,
        "durationMs": int(round(total * 1000)), "chars": chars_note,
        "segments": timeline,
    }
    TIMELINES.mkdir(parents=True, exist_ok=True)
    (TIMELINES / f"{vid}.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
    size = out_mp4.stat().st_size
    print(f"OK {vid}: {total:.1f}s, {size/1e6:.2f} MB, {len(timeline)} moc phu de")
    return meta

# ---------- Video Pinyin ----------
INITIAL_GROUPS = [
    ("labial", "Âm môi", ["b", "p", "m", "f"], "Nhóm âm môi: hai môi khép lại rồi bật ra. Chữ p bật hơi mạnh, đặt tờ giấy trước miệng sẽ rung."),
    ("alveolar", "Âm đầu lưỡi", ["d", "t", "n", "l"], "Nhóm đầu lưỡi: đầu lưỡi chạm lợi trên, ngay sau răng trên, rồi bật ra. Chữ t bật hơi mạnh."),
    ("velar", "Âm cuống lưỡi", ["g", "k", "h"], "Nhóm cuống lưỡi: phần sau của lưỡi nâng lên chạm vòm mềm phía sau. Chữ k bật hơi mạnh."),
    ("palatal", "Âm mặt lưỡi", ["j", "q", "x"], "Nhóm mặt lưỡi: mặt lưỡi nâng sát vòm cứng phía trước, miệng hơi dẹt như đang cười. Chữ q bật hơi mạnh."),
    ("retroflex", "Âm uốn lưỡi", ["zh", "ch", "sh", "r"], "Nhóm uốn lưỡi — đặc trưng nhất của tiếng Trung: đầu lưỡi cong ngược lên chạm vòm cứng phía sau. Chữ ch bật hơi mạnh."),
    ("dental", "Âm răng", ["z", "c", "s"], "Nhóm âm răng: đầu lưỡi chạm mặt sau răng trên, không uốn lưỡi. Chữ c bật hơi mạnh."),
]
FINAL_GROUPS = [
    ("Đơn âm", ["a", "o", "e", "i", "u", "ü"], "Vận mẫu đơn: sáu nguyên âm cơ bản. Chú ý chữ ü: đọc như i nhưng môi tròn như u."),
    ("Âm kép", ["ai", "ei", "ui", "ao", "ou", "iu", "ie", "üe", "er"], "Vận mẫu kép: hai âm trượt nối nhau, đọc nhanh và liền một hơi."),
    ("Âm mũi", ["an", "en", "in", "un", "ün", "ang", "eng", "ing", "ong"], "Vận mẫu mũi: kết thúc bằng âm n hoặc ng. Nghe kỹ sự khác nhau giữa an và ang."),
]

def _title_seg(big, small, narration_vi, dur=4.2):
    wav = tts(narration_vi, "vi")
    def draw(frame, t):
        frame.alpha_composite(bg_base())
        title_card(frame, big, small)
        paste_char(frame, CHAR_TEACHER, slide_x(t, 0, 0.6, W + 200, 1105), bob_t=t)
        paste_char(frame, CHAR_STUDENT, slide_x(t, 0.15, 0.6, -200, 175), bob_t=t + 0.4)
    return Seg(dur, draw, audio=[(0.4, wav)], kind="title",
               subtitle={"zh": "", "pinyin": "", "vi": narration_vi, "en": "", "wordIds": []})

def _closing_seg(text_vi, dur=3.6):
    wav = tts(text_vi, "vi")
    def draw(frame, t):
        frame.alpha_composite(bg_base())
        title_card(frame, "Chineasy Lab", text_vi)
        paste_char(frame, CHAR_TEACHER, 470, bob_t=t)
        paste_char(frame, CHAR_STUDENT, 830, bob_t=t + 0.5)
    return Seg(dur, draw, audio=[(0.3, wav)], kind="closing",
               subtitle={"zh": "", "pinyin": "", "vi": text_vi, "en": "", "wordIds": []})

def _sound_seg(item, tongue, aspirated, round_lips=False):
    zh_wav = tts(item["hanzi"], "zh", 1.15)
    vi_wav = tts(item["vi"], "vi")
    dur = max(3.4, 0.5 + wav_dur(zh_wav) + 0.4 + wav_dur(vi_wav) + 0.6)
    def draw(frame, t):
        frame.alpha_composite(bg_base())
        d = ImageDraw.Draw(frame)
        # thẻ âm bên trái
        pop = ease_out(t / 0.35)
        rrect(d, [90, 120, 560, 470], 28, fill=(255, 255, 255, 248), outline=BORDER + (255,), width=3)
        d.text((325, 138), item["pinyin"], font=F("latin_b", 120), fill=BROWN_DARK, anchor="ma")
        d.text((325, 278), f'{item["example"]} · {item["hanzi"]}', font=F("hanzi_b", 62), fill=(216, 118, 20), anchor="ma")
        if aspirated:
            d.text((325, 368), "BẬT HƠI", font=F("latin_b", 34), fill=(70, 150, 220), anchor="ma")
        # sơ đồ miệng bên phải
        rrect(d, [640, 120, 1190, 470], 28, fill=(255, 255, 255, 248), outline=BORDER + (255,), width=3)
        draw_mouth(frame, 915, 295, 3.4, tongue, aspirated, t=t, round_lips=round_lips)
        # học sinh nhỏ góc dưới trái (đứng lệch trái, không che chữ trên thẻ)
        paste_char(frame, CHAR_STUDENT, 105, height=270, bob_t=t)
        subtitle_bar(frame, item["hanzi"], item["example"], item["vi"])
    return Seg(dur, draw, audio=[(0.5, zh_wav), (0.5 + wav_dur(zh_wav) + 0.4, vi_wav)], kind="sound",
               subtitle={"zh": item["hanzi"], "pinyin": item["example"], "vi": item["vi"], "en": item.get("en", ""), "wordIds": []})

def _group_seg(name, desc_vi, tongue, dur=5.0):
    wav = tts(desc_vi, "vi")
    dur = max(dur, wav_dur(wav) + 1.0)
    def draw(frame, t):
        frame.alpha_composite(bg_base())
        d = ImageDraw.Draw(frame)
        rrect(d, [120, 110, 1160, 470], 28, fill=(255, 255, 255, 248), outline=BORDER + (255,), width=3)
        d.text((640, 132), name, font=F("latin_b", 54), fill=BROWN_DARK, anchor="ma")
        draw_mouth(frame, 380, 320, 3.2, tongue, tongue in ("retroflex", "palatal"), t=t)
        lines = wrap_text(desc_vi, F("latin", 32), 560, d)
        y = 240
        for ln in lines[:5]:
            d.text((640, y), ln, font=F("latin", 32), fill=TEXT)
            y += 44
        paste_char(frame, CHAR_TEACHER, 1080, height=340, bob_t=t)
    return Seg(dur, draw, audio=[(0.4, wav)], kind="group",
               subtitle={"zh": "", "pinyin": "", "vi": desc_vi, "en": "", "wordIds": []})

def build_pinyin_initials():
    by_letter = {it["pinyin"]: it for it in DATA["initials"]}
    segs = [_title_seg("Thanh mẫu Pinyin", "Bài 1 · 23 âm đầu",
                       "Chào bạn! Hôm nay chúng ta học thanh mẫu Pinyin — âm đầu của mỗi âm tiết tiếng Trung.")]
    for tongue, name, letters, desc in INITIAL_GROUPS:
        segs.append(_group_seg(name, desc, tongue))
        for letter in letters:
            it = by_letter[letter]
            segs.append(_sound_seg(it, tongue, letter in DATA["aspirated"]))
    segs.append(_closing_seg("Luyện tập thêm trong mục Khóa Pinyin của app nhé!"))
    return render_video("pinyin-1-thanh-mau", "Pinyin 1: Thanh mẫu", "Pinyin 1: Initials", "pinyin", segs,
                        "Thầy giáo (thu-sinh bang 1 o5) + học sinh (thu-sinh bang 1 o1)")

def build_pinyin_finals():
    by_letter = {it["pinyin"]: it for it in DATA["finals"]}
    segs = [_title_seg("Vận mẫu Pinyin", "Bài 2 · 24 âm cuối",
                       "Chào bạn! Bài này chúng ta học vận mẫu — phần âm chính của âm tiết, gồm âm đơn, âm kép và âm mũi.")]
    for name, letters, desc in FINAL_GROUPS:
        segs.append(_group_seg(name, desc, "vowel"))
        for letter in letters:
            it = by_letter[letter]
            segs.append(_sound_seg(it, "vowel", False, round_lips=letter in ("o", "u", "ü", "üe", "ün")))
    segs.append(_closing_seg("Nghe và đọc theo mỗi ngày một ít, bạn sẽ nhớ rất nhanh!"))
    return render_video("pinyin-2-van-mau", "Pinyin 2: Vận mẫu", "Pinyin 2: Finals", "pinyin", segs,
                        "Thầy giáo (thu-sinh bang 1 o5) + học sinh (thu-sinh bang 1 o1)")

TONE_DESC_VI = {
    1: "Thanh một: cao và bằng, giữ giọng cao đều như đang hát một nốt cao.",
    2: "Thanh hai: đi lên, như khi hỏi lại ai đó — hả, thật không?",
    3: "Thanh ba: xuống thấp rồi đi lên, như gật đầu chào.",
    4: "Thanh bốn: đi xuống dứt khoát, như ra lệnh ngắn gọn.",
    0: "Thanh nhẹ: ngắn và nhẹ, không nhấn giọng.",
}

def build_pinyin_tones():
    segs = [_title_seg("Thanh điệu Pinyin", "Bài 3 · Bốn thanh và thanh nhẹ",
                       "Chào bạn! Tiếng Trung có bốn thanh điệu và một thanh nhẹ. Cùng một âm ma, đổi thanh là đổi nghĩa!")]
    for tc in DATA["toneChart"]:
        tone = tc["tone"]
        zh_wav = tts(tc["hanzi"], "zh", 1.15)
        vi_wav = tts(TONE_DESC_VI[tone], "vi")
        dur = max(5.2, 0.5 + wav_dur(zh_wav) + 0.4 + wav_dur(vi_wav) + 0.7)
        def draw(frame, t, tc=tc, tone=tone):
            frame.alpha_composite(bg_base())
            d = ImageDraw.Draw(frame)
            rrect(d, [90, 120, 560, 470], 28, fill=(255, 255, 255, 248), outline=BORDER + (255,), width=3)
            d.text((325, 140), tc["pinyin"], font=F("latin_b", 110), fill=BROWN_DARK, anchor="ma")
            d.text((325, 272), tc["hanzi"], font=F("hanzi_b", 84), fill=(216, 118, 20), anchor="ma")
            d.text((325, 380), tc["vi"], font=F("latin", 34), fill=MUTED, anchor="ma")
            draw_tone_curve(frame, 915, 295, 420, 240, tone, progress=min(1.0, t / 1.6))
            paste_char(frame, CHAR_STUDENT, 105, height=270, bob_t=t)
            subtitle_bar(frame, tc["hanzi"], tc["pinyin"], TONE_DESC_VI[tone])
        segs.append(Seg(dur, draw, audio=[(0.5, zh_wav), (0.5 + wav_dur(zh_wav) + 0.4, vi_wav)], kind="tone",
                        subtitle={"zh": tc["hanzi"], "pinyin": tc["pinyin"], "vi": TONE_DESC_VI[tone], "en": tc.get("en", ""), "wordIds": []}))
    # luyện nhanh: ba + shi
    practice = [b for b in DATA["toneBank"] if b["hanzi"] in ("八", "拔", "把", "爸", "师", "十", "史", "是")]
    intro_wav = tts("Bây giờ nghe và đọc theo tám âm luyện tập nhé!", "vi")
    def draw_intro(frame, t):
        frame.alpha_composite(bg_base())
        title_card(frame, "Luyện tập", "Nghe và đọc theo")
        paste_char(frame, CHAR_TEACHER, 640, bob_t=t)
    segs.append(Seg(max(3.4, wav_dur(intro_wav) + 0.8), draw_intro, audio=[(0.3, intro_wav)], kind="group",
                    subtitle={"zh": "", "pinyin": "", "vi": "Bây giờ nghe và đọc theo tám âm luyện tập nhé!", "en": "", "wordIds": []}))
    for b in practice:
        zh_wav = tts(b["hanzi"], "zh", 1.15)
        dur = max(2.8, wav_dur(zh_wav) + 1.6)
        def draw(frame, t, b=b):
            frame.alpha_composite(bg_base())
            d = ImageDraw.Draw(frame)
            rrect(d, [340, 130, 940, 450], 28, fill=(255, 255, 255, 248), outline=BORDER + (255,), width=3)
            d.text((640, 152), b["hanzi"], font=F("hanzi_b", 130), fill=BROWN_DARK, anchor="ma")
            d.text((640, 310), b["pinyin"], font=F("latin_b", 56), fill=(216, 118, 20), anchor="ma")
            draw_tone_curve(frame, 1060, 290, 300, 180, b["tone"], progress=min(1.0, t / 1.2))
            paste_char(frame, CHAR_STUDENT, 150, height=300, bob_t=t)
            subtitle_bar(frame, b["hanzi"], b["pinyin"], f'Thanh {b["tone"]}')
        segs.append(Seg(dur, draw, audio=[(0.5, zh_wav)], kind="tone",
                        subtitle={"zh": b["hanzi"], "pinyin": b["pinyin"], "vi": f'Thanh {b["tone"]}', "en": "", "wordIds": []}))
    segs.append(_closing_seg("Làm bài tập chọn thanh điệu trong app để kiểm tra nhé!"))
    return render_video("pinyin-3-thanh-dieu", "Pinyin 3: Thanh điệu", "Pinyin 3: Tones", "pinyin", segs,
                        "Thầy giáo (thu-sinh bang 1 o5) + học sinh (thu-sinh bang 1 o1)")

# ---------- Video HSK ----------
HSK_VIDEOS = {
    1: ("HSK 1: Từ vựng cơ bản", "HSK 1: Basic Words",
        "Chào bạn! Đây là HSK một — cấp cơ bản nhất. Hôm nay học tám từ tiêu biểu: chào hỏi, cảm ơn, nước, mèo, thầy cô và trường học.",
        ["ni-hao", "xie-xie", "wo", "shui", "mao", "lao-shi", "xue-xiao", "zhong-guo"]),
    2: ("HSK 2: Từ vựng hằng ngày", "HSK 2: Everyday Words",
        "Chào bạn! HSK hai mở rộng vốn từ hằng ngày: cơ thể, màu sắc, đồ ăn, đồ vật và đi lại. Cùng học tám từ tiêu biểu nhé!",
        ["yan-jing", "hong-se", "niu-nai", "yu", "xue", "zi-xing-che", "fang-jian", "shou-ji"]),
    3: ("HSK 3: Từ vựng mở rộng", "HSK 3: Expanding Words",
        "Chào bạn! Ở HSK ba, bạn bắt đầu nói được nhiều tình huống hơn: gia đình, thiên nhiên, học tập, du lịch và sức khỏe.",
        ["ye-ye", "tai-yang", "xiong-mao", "kao-shi", "lv-xing", "jiu-dian", "jian-kang", "shi-chang"]),
    4: ("HSK 4: Từ vựng trung cấp", "HSK 4: Intermediate Words",
        "Chào bạn! HSK bốn là cấp trung cấp: bạn nói về xã hội, kinh tế, giao thông, nghề nghiệp và an toàn. Cùng học tám từ tiêu biểu nhé!",
        ["jiao-zi", "an-quan", "jing-ji", "she-hui", "jiao-tong", "zhi-liang", "zhi-ye", "cheng-gong"]),
    5: ("HSK 5: Từ vựng nâng cao", "HSK 5: Advanced Words",
        "Chào bạn! HSK năm là cấp nâng cao: từ vựng trừu tượng về giá trị, văn minh, tự do và sáng tạo. Cùng học tám từ tiêu biểu nhé!",
        ["ai-xin", "an-wei", "bao-xian", "chuang-zao", "gai-ge", "jia-zhi", "wen-ming", "zi-you"]),
}

def _word_seg(w, level):
    ex = w["example"]
    zh_word = tts(w["hanzi"], "zh", 1.2)
    zh_ex = tts(ex["zh"], "zh", 1.1) if ex["zh"] else None
    vi_wav = tts(w["meaning"], "vi")
    off2 = 0.5 + wav_dur(zh_word) + 0.35
    off3 = off2 + (wav_dur(zh_ex) + 0.35 if zh_ex else 0)
    dur = max(6.0, off3 + wav_dur(vi_wav) + 0.8)
    audio = [(0.5, zh_word), (off3, vi_wav)]
    if zh_ex:
        audio.append((off2, zh_ex))
    def draw(frame, t, w=w, ex=ex, level=level):
        frame.alpha_composite(bg_base())
        d = ImageDraw.Draw(frame)
        paste_char(frame, CHAR_TEACHER, slide_x(t, 0, 0.5, -160, 215), height=400, bob_t=t)
        paste_char(frame, CHAR_STUDENT, slide_x(t, 0.1, 0.5, W + 160, 1085), height=380, bob_t=t + 0.4)
        pop = ease_out(t / 0.4)
        cw, chh = int(620 * (0.85 + 0.15 * pop)), 330
        x0, y0 = 640 - cw // 2, 120
        rrect(d, [x0, y0, x0 + cw, y0 + chh], 28, fill=(255, 255, 255, 250), outline=ACCENT + (255,), width=4)
        d.text((640, y0 + 14), f"HSK {level}", font=F("latin_b", 28), fill=(216, 118, 20), anchor="ma")
        d.text((640, y0 + 52), w["hanzi"], font=F("hanzi_b", 104), fill=BROWN_DARK, anchor="ma")
        d.text((640, y0 + 176), w["pinyin"], font=F("latin_b", 44), fill=(216, 118, 20), anchor="ma")
        d.text((640, y0 + 236), w["meaning"], font=F("latin", 36), fill=TEXT, anchor="ma")
        if ex["zh"]:
            rrect(d, [330, 466, 950, 540], 16, fill=ACCENT_SOFT + (255,), outline=BORDER + (255,), width=2)
            d.text((640, 476), ex["zh"], font=F("hanzi", 34), fill=BROWN_DARK, anchor="ma")
            d.text((640, 514), ex["pinyin"], font=F("latin", 24), fill=MUTED, anchor="ma")
        subtitle_bar(frame, w["hanzi"], w["pinyin"], w["meaning"])
    return Seg(dur, draw, audio=audio, kind="word",
               subtitle={"zh": w["hanzi"], "pinyin": w["pinyin"], "vi": w["meaning"], "en": "", "wordIds": [w["id"]]})

def build_hsk(level):
    title_vi, title_en, intro, ids = HSK_VIDEOS[level]
    segs = [_title_seg(f"HSK {level}", "Từ vựng tiêu biểu", intro)]
    for wid in ids:
        segs.append(_word_seg(WORDS[wid], level))
    segs.append(_closing_seg(f"Học tiếp các từ HSK {level} trong app nhé!"))
    return render_video(f"hsk-{level}", title_vi, title_en, "hsk", segs,
                        "Thầy giáo (thu-sinh bang 1 o5) + học sinh (thu-sinh bang 1 o1)")

# ---------- Video truyện (nhân vật sprite diễn theo lời đọc) ----------
def _story_line_seg(line, draw_fn):
    zh_wav = tts(line["zh"], "zh", 1.05)
    dur = max(line.get("durMs", 3200) / 1000.0, wav_dur(zh_wav) + 1.4)
    def draw(frame, t, draw_fn=draw_fn, line=line):
        draw_fn(frame, t)
        subtitle_bar(frame, line["zh"], line["pinyin"], line["vi"])
    return Seg(dur, draw, audio=[(0.4, zh_wav)], kind="story",
               subtitle={"zh": line["zh"], "pinyin": line["pinyin"], "vi": line["vi"],
                         "en": line.get("en", ""), "wordIds": line.get("wordIds", [])})

def _seller_behind_stall(frame, t):
    paste_char(frame, CHAR_SELLER, 1025, ground_y=480, height=400, bob_t=t)
    d = ImageDraw.Draw(frame)
    d.rectangle([820, 470, 1230, GROUND_Y], fill=(196, 141, 90, 255), outline=BROWN + (255,), width=3)

def build_story_di_hoc():
    film = next(f for f in DATA["films"] if f["id"] == "di-hoc")
    lines = [ln for sc in film["scenes"] for ln in sc["lines"]]
    segs = [_title_seg("Buổi sáng đi học", "Truyện ngắn · HSK 1",
                       "Cùng xem truyện ngắn: Buổi sáng đi học. Nghe và đọc theo phụ đề nhé!")]

    def d0(frame, t):  # mặt trời mọc, học sinh xuất hiện
        frame.alpha_composite(bg_base(sun_y=int(210 - 100 * ease_out(t / 2.2))))
        paste_char(frame, CHAR_SCHOOLKID, slide_x(t, 0.2, 0.7, -160, 420), bob_t=t)
    segs.append(_story_line_seg(lines[0], d0))

    def d1(frame, t):  # uống sữa ăn bánh mì
        frame.alpha_composite(bg_base())
        paste_char(frame, CHAR_SCHOOLKID, 420, bob_t=t)
        if t > 0.5:
            word_chip(frame, 800, 260, "牛奶", "niú nǎi", scale=ease_out((t - 0.5) / 0.3))
        if t > 1.1:
            word_chip(frame, 800, 430, "面包", "miàn bāo", scale=ease_out((t - 1.1) / 0.3))
    segs.append(_story_line_seg(lines[1], d1))

    def d2(frame, t):  # đi đến trường
        frame.alpha_composite(bg_school())
        x = slide_x(t, 0.2, 2.4, 120, 560)
        paste_char(frame, CHAR_SCHOOLKID, x, bob_t=t * 2.2, bob_amp=9)
    segs.append(_story_line_seg(lines[2], d2))

    def d3(frame, t):  # giáo viên chào
        frame.alpha_composite(bg_school())
        paste_char(frame, CHAR_SCHOOLKID, 520, bob_t=t)
        paste_char(frame, CHAR_TEACHER, slide_x(t, 0.3, 0.6, W + 160, 900), bob_t=t)
        if t > 1.0:
            speech_bubble(frame, 900, 150, "你好！")
    segs.append(_story_line_seg(lines[3], d3))

    def d4(frame, t):  # học tiếng Hán đọc bài khóa
        frame.alpha_composite(bg_school())
        paste_char(frame, CHAR_SCHOOLKID, 520, bob_t=t)
        paste_char(frame, CHAR_TEACHER, 900, bob_t=t + 0.3)
        if t > 0.5:
            word_chip(frame, 210, 250, "汉语", "Hàn yǔ", scale=ease_out((t - 0.5) / 0.3))
        if t > 1.2:
            word_chip(frame, 210, 410, "课文", "kè wén", scale=ease_out((t - 1.2) / 0.3))
    segs.append(_story_line_seg(lines[4], d4))

    def d5(frame, t):  # hôm nay rất vui
        frame.alpha_composite(bg_school())
        paste_char(frame, CHAR_SCHOOLKID, 520, bob_t=t * 1.6, bob_amp=10)
        paste_char(frame, CHAR_TEACHER, 900, bob_t=t * 1.6 + 0.4, bob_amp=10)
    segs.append(_story_line_seg(lines[5], d5))

    segs.append(_closing_seg("Chạm vào từ trong phụ đề để xem nghĩa và nghe phát âm nhé!"))
    return render_video("truyen-di-hoc", "Truyện: Buổi sáng đi học", "Story: Going to School in the Morning",
                        "story", segs,
                        "Học sinh đeo hòm sách (thu-sinh bang 2 o5) + thầy giáo (thu-sinh bang 1 o5)")

def build_story_di_cho():
    film = next(f for f in DATA["films"] if f["id"] == "di-cho")
    lines = [ln for sc in film["scenes"] for ln in sc["lines"]]
    segs = [_title_seg("Đi chợ mua táo", "Truyện ngắn · HSK 1",
                       "Cùng xem truyện ngắn: Đi chợ mua táo. Nghe và đọc theo phụ đề nhé!")]

    def d0(frame, t):  # đi chợ
        frame.alpha_composite(bg_market())
        _seller_behind_stall(frame, t)
        paste_char(frame, CHAR_VEG, 130, height=340, bob_t=t + 0.2)
        paste_char(frame, CHAR_TOFU, 330, height=320, bob_t=t + 0.7)
        x = slide_x(t, 0.2, 2.2, -140, 600)
        paste_char(frame, CHAR_BUYER, x, bob_t=t * 2.2, bob_amp=9)
    segs.append(_story_line_seg(lines[0], d0))

    def d1(frame, t):  # muốn mua táo
        frame.alpha_composite(bg_market())
        _seller_behind_stall(frame, t)
        paste_char(frame, CHAR_BUYER, 600, bob_t=t)
        if t > 0.5:
            word_chip(frame, 330, 250, "苹果", "píng guǒ", scale=ease_out((t - 0.5) / 0.3))
    segs.append(_story_line_seg(lines[1], d1))

    def d2(frame, t):  # hỏi giá
        frame.alpha_composite(bg_market())
        _seller_behind_stall(frame, t)
        paste_char(frame, CHAR_BUYER, 600, bob_t=t)
        if t > 0.6:
            speech_bubble(frame, 600, 140, "多少钱？")
    segs.append(_story_line_seg(lines[2], d2))

    def d3(frame, t):  # không đắt, rất rẻ
        frame.alpha_composite(bg_market())
        _seller_behind_stall(frame, t * 1.5)
        paste_char(frame, CHAR_BUYER, 600, bob_t=t)
        if t > 0.6:
            speech_bubble(frame, 1025, 120, "不贵！")
    segs.append(_story_line_seg(lines[3], d3))

    def d4(frame, t):  # mua ba quả táo
        frame.alpha_composite(bg_market())
        _seller_behind_stall(frame, t)
        paste_char(frame, CHAR_BUYER, 600, bob_t=t)
        d = ImageDraw.Draw(frame)
        # giỏ táo trước mặt người mua
        rrect(d, [690, 470, 830, GROUND_Y], 12, fill=(176, 124, 72, 255), outline=BROWN + (255,), width=3)
        n = 1 + int(min(2, max(0, (t - 0.6) / 0.5)))
        for i in range(n):
            draw_apple(d, 725 + i * 42, 468 - (i % 2) * 10, 24)
    segs.append(_story_line_seg(lines[4], d4))

    def d5(frame, t):  # cảm ơn, tạm biệt
        frame.alpha_composite(bg_market())
        _seller_behind_stall(frame, t * 1.8)
        x = slide_x(t, 0.4, 2.4, 600, -160)
        paste_char(frame, CHAR_BUYER, x, flip=True, bob_t=t * 2.2, bob_amp=9)
        if t > 0.5:
            speech_bubble(frame, 1025, 120, "再见！")
    segs.append(_story_line_seg(lines[5], d5))

    segs.append(_closing_seg("Chạm vào từ trong phụ đề để xem nghĩa và nghe phát âm nhé!"))
    return render_video("truyen-di-cho", "Truyện: Đi chợ mua táo", "Story: Buying Apples at the Market",
                        "story", segs,
                        "Người mua cầm ô (dan-gian bang 2 o2) + nữ chủ tiệm cầm bàn tính (nu-nhan bang 1 o6) + bà gánh rau (dan-gian bang 2 o6) + người gánh đậu phụ (dan-gian bang 2 o1) làm nền chợ")

BUILDERS = {
    "pinyin-1-thanh-mau": build_pinyin_initials,
    "pinyin-2-van-mau": build_pinyin_finals,
    "pinyin-3-thanh-dieu": build_pinyin_tones,
    "hsk-1": lambda: build_hsk(1),
    "hsk-2": lambda: build_hsk(2),
    "hsk-3": lambda: build_hsk(3),
    "hsk-4": lambda: build_hsk(4),
    "hsk-5": lambda: build_hsk(5),
    "truyen-di-hoc": build_story_di_hoc,
    "truyen-di-cho": build_story_di_cho,
}

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    ids = sys.argv[1:] or list(BUILDERS.keys())
    for vid in ids:
        BUILDERS[vid]()
    print("XONG:", ", ".join(ids))
