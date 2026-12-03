import React from 'react';
import Svg, {
  Circle, Defs, Ellipse, G, Line, LinearGradient, Path, Polygon,
  RadialGradient, Rect, Stop, Text as SvgText,
} from 'react-native-svg';

// Minh họa TƯỢNG HÌNH tự vẽ nguyên bản bằng SVG (không dùng hình ảnh của Chineasy).
// Bản 1.9 — rà toàn bộ 117 hình theo nghĩa tiếng Việt của từng từ (phán Bui 2026-11-30
// "tạo hình phải giống nghĩa nhìn hiểu ngay"): vẽ lại các hình chưa rõ nghĩa —
// cơ thể dang tay có tim trên ngực, xin lỗi chắp tay + giọt mồ hôi, không sao giơ ngón cái,
// tôi chỉ vào ngực / bạn chỉ về phía trước, mẹ bế em bé, anh/chị đứng cạnh em nhỏ,
// bạn bè đập tay, nhà có lợn rõ ràng, tóc buông dài + lược, bánh mì baguette,
// mặt bò trên chai sữa, máy tính có bàn phím + chuột, ghế tựa rõ ràng, bông tuyết 6 cánh,
// nhìn che tay trên mắt, viết tay cầm bút, hôm qua lịch lật ngược + mặt trời lặn,
// chữ 汉 vẽ bằng nét (không phụ thuộc font), thêm icon "cảm ơn" chắp tay + tim.
// Giữ phong cách "chibi mềm" + bảng màu tươi sáng của bản 1.5/1.7.
// Với các chữ tượng hình cổ điển, vật chính tự nó là nét chữ (山 ba đỉnh núi, 水 dòng nước,
// 木 cái cây, 人/大 người dang tay, 看 tay che mắt, 家 mái nhà + con lợn, 日 mặt trời có nét giữa,
// 月 trăng khuyết, 雨 mây + giọt mưa, 口 miệng vuông, 目 mắt hai nét ngang, 一二三 nét ngang, 十 nét chéo...).
// Dấu ấn riêng giữ nguyên: nhân vật chính quàng khăn cam có huy hiệu sao vàng.
// Khung vẽ 100×100. Bảng màu: nền kem, nâu chủ đạo, vàng cam điểm nhấn.

const INK = '#6B4226';   // viền nâu
const INKD = '#4A2C17';  // nâu đậm
const AMB = '#FFAB2E';   // vàng cam
const AMBD = '#E88F00';
const SKIN = '#FFE7CC';
const BLUSH = '#FFAE9A';
const RED = '#FF6B57';
const REDD = '#E14B38';
const BLUE = '#4FB3F5';
const BLUED = '#2E94D8';
const GREEN = '#4FD06E';
const GREEND = '#2FA84F';
const YEL = '#FFDC66';
const PINK = '#FFA3C2';
const PINKD = '#F76FA8';
const PURPLE = '#B294F0';
const ORANGE = '#FF9E45';
const WOOD = '#D69A58';
const WOODD = '#A86E36';
const HAIR = '#4A2C17';
const GRAY = '#D3D8DE';

// ---------- Gradient dùng chung (định nghĩa giống nhau ở mọi icon) ----------
function defs() {
  return (
    <Defs>
      <RadialGradient id="sky" cx="50%" cy="36%" r="78%">
        <Stop offset="0%" stopColor="#FFFDF8" />
        <Stop offset="62%" stopColor="#FFF4DB" />
        <Stop offset="100%" stopColor="#FFE8BD" />
      </RadialGradient>
      <RadialGradient id="skyBlue" cx="50%" cy="34%" r="80%">
        <Stop offset="0%" stopColor="#EFFBFF" />
        <Stop offset="100%" stopColor="#A8DEFF" />
      </RadialGradient>
      <RadialGradient id="skyNight" cx="50%" cy="32%" r="82%">
        <Stop offset="0%" stopColor="#647AC4" />
        <Stop offset="100%" stopColor="#33478A" />
      </RadialGradient>
      <LinearGradient id="gnd" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0%" stopColor="#D9F7B2" />
        <Stop offset="100%" stopColor="#84DE82" />
      </LinearGradient>
      <LinearGradient id="gndNight" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0%" stopColor="#557A63" />
        <Stop offset="100%" stopColor="#3A5446" />
      </LinearGradient>
      <LinearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0%" stopColor="#ECB978" />
        <Stop offset="100%" stopColor="#C08A48" />
      </LinearGradient>
      <LinearGradient id="panel" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0%" stopColor="#FFD46B" />
        <Stop offset="100%" stopColor="#FAA821" />
      </LinearGradient>
      <RadialGradient id="sunG" cx="42%" cy="38%" r="72%">
        <Stop offset="0%" stopColor="#FFF3B8" />
        <Stop offset="100%" stopColor="#FFBC33" />
      </RadialGradient>
      <RadialGradient id="heartG" cx="38%" cy="30%" r="80%">
        <Stop offset="0%" stopColor="#FF9580" />
        <Stop offset="100%" stopColor="#F0503C" />
      </RadialGradient>
      <RadialGradient id="appleG" cx="36%" cy="28%" r="82%">
        <Stop offset="0%" stopColor="#FF9580" />
        <Stop offset="100%" stopColor="#E84536" />
      </RadialGradient>
    </Defs>
  );
}

// ---------- Chi tiết trang trí ----------
function spark(x, y, s, color) {
  const c = color || AMB;
  return (
    <Path
      d={`M${x} ${y - s} Q${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y} Q${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s} Q${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y} Q${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s} Z`}
      fill={c} opacity="0.85"
    />
  );
}

function cloud(x, y, s, opacity) {
  return (
    <G opacity={opacity || 0.95}>
      <Ellipse cx={x} cy={y} rx={11 * s} ry={6.5 * s} fill="#FFFFFF" />
      <Ellipse cx={x - 8 * s} cy={y + 2 * s} rx={8 * s} ry={5 * s} fill="#FFFFFF" />
      <Ellipse cx={x + 8 * s} cy={y + 2 * s} rx={8 * s} ry={5 * s} fill="#FFFFFF" />
    </G>
  );
}

function tuft(x, y, c) {
  return (
    <Path
      d={`M${x} ${y} Q${x - 3} ${y - 6} ${x - 5} ${y - 7} M${x + 2} ${y} Q${x + 2} ${y - 7} ${x + 3} ${y - 9} M${x + 4} ${y} Q${x + 7} ${y - 5} ${x + 9} ${y - 6}`}
      fill="none" stroke={c || GREEND} strokeWidth="1.8" strokeLinecap="round"
    />
  );
}

function miniFlower(x, y, c) {
  return (
    <G>
      <Circle cx={x} cy={y - 2.4} r="1.9" fill={c || PINK} />
      <Circle cx={x - 2.3} cy={y} r="1.9" fill={c || PINK} />
      <Circle cx={x + 2.3} cy={y} r="1.9" fill={c || PINK} />
      <Circle cx={x} cy={y} r="1.4" fill={YEL} />
    </G>
  );
}

function shadow(cx, cy, rx) {
  return <Ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.22} fill="#4A2C17" opacity="0.10" />;
}

// Mắt long lanh + má hồng dùng chung
function eyes(cx, cy, gap, closed) {
  if (closed) {
    return (
      <G fill="none" stroke={INKD} strokeWidth="2.2" strokeLinecap="round">
        <Path d={`M${cx - gap - 3} ${cy} Q${cx - gap} ${cy - 3} ${cx - gap + 3} ${cy}`} />
        <Path d={`M${cx + gap - 3} ${cy} Q${cx + gap} ${cy - 3} ${cx + gap + 3} ${cy}`} />
      </G>
    );
  }
  return (
    <G>
      <Ellipse cx={cx - gap} cy={cy} rx="2" ry="2.9" fill={INKD} />
      <Ellipse cx={cx + gap} cy={cy} rx="2" ry="2.9" fill={INKD} />
      <Circle cx={cx - gap + 0.7} cy={cy - 1} r="0.85" fill="#FFFFFF" />
      <Circle cx={cx + gap + 0.7} cy={cy - 1} r="0.85" fill="#FFFFFF" />
    </G>
  );
}

function blush(cx, cy, gap) {
  return (
    <G fill={BLUSH} opacity="0.85">
      <Ellipse cx={cx - gap} cy={cy} rx="3.4" ry="2.1" />
      <Ellipse cx={cx + gap} cy={cy} rx="3.4" ry="2.1" />
    </G>
  );
}

// Ngôi sao 5 cánh — dấu ấn riêng của bộ hình Chineasy Lab (tự vẽ nguyên bản)
function star5(x, y, r, fill) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const ang = (Math.PI / 5) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.48;
    pts.push(`${(x + rad * Math.cos(ang)).toFixed(1)},${(y + rad * Math.sin(ang)).toFixed(1)}`);
  }
  return <Polygon points={pts.join(' ')} fill={fill || AMB} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />;
}

function sigStar(x, y, r) {
  return star5(x, y, r || 4.5, AMB);
}


// ---------- Khung cảnh ----------
function scene(children, opts) {
  const o = opts || {};
  const skyId = o.night ? 'skyNight' : o.blue ? 'skyBlue' : 'sky';
  const gndId = o.night ? 'gndNight' : 'gnd';
  const grassC = o.night ? '#8FB89C' : GREEND;
  return (
    <>
      {defs()}
      <Rect x="3" y="3" width="94" height="94" rx="21" fill={`url(#${skyId})`} />
      {o.night ? (
        <G fill="#FFECA6">
          <Circle cx="18" cy="18" r="1.6" />
          <Circle cx="82" cy="14" r="1.9" />
          <Circle cx="70" cy="30" r="1.3" />
          <Circle cx="28" cy="34" r="1.2" />
          {spark(86, 34, 3.4, '#FFECA6')}
          {spark(14, 44, 2.8, '#FFECA6')}
        </G>
      ) : (
        <G>
          {cloud(20, 15, 0.75, 0.9)}
          {cloud(81, 12, 0.6, 0.8)}
          {spark(88, 30, 3.2)}
          {spark(12, 38, 2.6)}
        </G>
      )}
      {o.ground === false ? null : (
        <G>
          <Path d="M3 78 Q26 70 50 76 Q74 82 97 74 L97 97 L3 97 Z" fill={`url(#${gndId})`} />
          {tuft(14, 86, grassC)}
          {tuft(84, 88, grassC)}
          {miniFlower(22, 90)}
          {miniFlower(76, 92, '#FFFFFF')}
        </G>
      )}
      {o.shadow ? shadow(o.shadow[0], o.shadow[1], o.shadow[2]) : null}
      {children}
    </>
  );
}

// ---------- Nhân vật chibi ----------
// Vẽ trong tọa độ chuẩn: đầu tâm (50,29) r15, chân chạm y=88. Đặt vị trí bằng x/scale.
function kid(o) {
  const opts = o || {};
  const x = opts.x || 50;
  const s = opts.s || 1;
  const shirt = opts.shirt || AMB;
  const pants = opts.pants || '#5E8FD8';
  const shoes = opts.shoes || RED;
  const hairC = opts.hairC || HAIR;
  const face = opts.face || 'smile';
  const hair = opts.hair || 'boy';
  const transform = `translate(${x} 88) scale(${s}) translate(-50 -88)`;

  const hairEl = (() => {
    switch (hair) {
      case 'girl':
        return (
          <G>
            <Path d="M34 34 Q30 12 50 11 Q70 12 66 34 Q68 52 62 56 Q66 34 50 26 Q34 34 38 56 Q32 52 34 34 Z" fill={hairC} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <Path d="M40 20 Q48 14 56 19" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.35" />
            <G>
              <Ellipse cx="63" cy="17" rx="4.6" ry="3" fill={PINKD} stroke={INK} strokeWidth="1.6" transform="rotate(-24 63 17)" />
              <Ellipse cx="69" cy="20" rx="4.6" ry="3" fill={PINKD} stroke={INK} strokeWidth="1.6" transform="rotate(24 69 20)" />
              <Circle cx="66" cy="18.5" r="1.8" fill={YEL} stroke={INK} strokeWidth="1.2" />
            </G>
          </G>
        );
      case 'bun':
        return (
          <G>
            <Circle cx="50" cy="11" r="6" fill={hairC} stroke={INK} strokeWidth="2.2" />
            <Path d="M35 30 Q36 13 50 13 Q64 13 65 30 Q58 21 50 21 Q42 21 35 30 Z" fill={hairC} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <Path d="M41 19 Q47 15 53 18" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.35" />
          </G>
        );
      case 'cap':
        return (
          <G>
            <Path d="M35 28 Q36 13 50 13 Q64 13 65 28 L65 25 Q50 18 35 25 Z" fill={hairC} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <Path d="M33 27 Q50 20 67 27 Q50 31 33 27 Z" fill={opts.capC || BLUED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="50" cy="13" r="2.4" fill={opts.capC || BLUED} stroke={INK} strokeWidth="1.5" />
          </G>
        );
      case 'graybun':
        return (
          <G>
            <Circle cx="50" cy="11" r="6" fill={GRAY} stroke={INK} strokeWidth="2.2" />
            <Path d="M35 30 Q36 13 50 13 Q64 13 65 30 Q58 21 50 21 Q42 21 35 30 Z" fill={GRAY} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          </G>
        );
      case 'bald':
        return (
          <G fill="none" stroke={hairC} strokeWidth="2" strokeLinecap="round">
            <Path d="M42 15 Q44 11 47 13" />
            <Path d="M52 13 Q55 11 57 15" />
          </G>
        );
      default: // boy
        return (
          <G>
            <Path d="M35 29 Q36 12 50 12 Q64 12 65 29 Q60 19 50 19 Q40 19 35 29 Z" fill={hairC} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <Path d="M41 18 Q47 13.5 54 17" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.35" />
          </G>
        );
    }
  })();

  const mouthEl = (() => {
    if (face === 'open') return <Ellipse cx="50" cy="37.5" rx="3" ry="3.6" fill="#96332A" stroke={INK} strokeWidth="1.4" />;
    if (face === 'o') return <Circle cx="50" cy="37.5" r="2.4" fill="#96332A" stroke={INK} strokeWidth="1.3" />;
    return <Path d="M46 36 Q50 39.6 54 36" fill="none" stroke={INKD} strokeWidth="2.1" strokeLinecap="round" />;
  })();

  return (
    <G transform={transform}>
      {/* chân + giày */}
      <Rect x="40" y="64" width="8.5" height="17" rx="4" fill={pants} stroke={INK} strokeWidth="2.2" />
      <Rect x="51.5" y="64" width="8.5" height="17" rx="4" fill={pants} stroke={INK} strokeWidth="2.2" />
      <Ellipse cx="43" cy="83" rx="7" ry="4" fill={shoes} stroke={INK} strokeWidth="2.2" />
      <Ellipse cx="57" cy="83" rx="7" ry="4" fill={shoes} stroke={INK} strokeWidth="2.2" />
      {/* thân áo */}
      <Path d="M36 68 Q33 46 50 44 Q67 46 64 68 Q50 72 36 68 Z" fill={shirt} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M44 45 Q50 48.5 56 45" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      {opts.scarf ? (
        <G>
          <Path d="M38 46 Q50 51 62 46 L62 52 Q50 57 38 52 Z" fill={ORANGE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <Path d="M56 51 L62 68 L54 70 L52 54 Z" fill={ORANGE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <Path d="M55.5 69.5 L55.5 72 M58.5 69 L58.5 71.5 M61 68.5 L61 71" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
          {star5(50, 49.5, 2.8, YEL)}
        </G>
      ) : null}
      {opts.belly ? <Ellipse cx="50" cy="59" rx="7" ry="6" fill="#FFFFFF" opacity="0.35" /> : null}
      {/* tay (vẽ sau thân để vai nối liền) */}
      {opts.arms}
      {/* đầu */}
      <Circle cx="35.6" cy="31" r="3.6" fill={SKIN} stroke={INK} strokeWidth="2" />
      <Circle cx="64.4" cy="31" r="3.6" fill={SKIN} stroke={INK} strokeWidth="2" />
      <Circle cx="50" cy="29" r="15.5" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      {eyes(50, 30, 5.6, face === 'happy')}
      {blush(50, 35.5, 9.6)}
      {mouthEl}
      {hairEl}
      {opts.extra}
    </G>
  );
}

// Tay mặc định: hai tay xuôi
function armsDown(skin) {
  return (
    <G fill="none" stroke={skin || SKIN} strokeWidth="5.5" strokeLinecap="round">
      <Path d="M37 50 Q31 58 30 66" />
      <Path d="M63 50 Q69 58 70 66" />
    </G>
  );
}

// Nét chữ Hán của số 4-9, vẽ trong bảng số gỗ (khung 100x100, thu nhỏ khi vẽ)
const NUM_GLYPH = {
  4: ['M32 22 L68 22 L68 74 L32 74 Z', 'M44 34 L44 62 Q44 68 54 62', 'M56 40 Q60 52 56 64'],
  5: ['M28 26 L72 26', 'M50 26 L50 50 L68 50 L68 74 L30 74'],
  6: ['M50 16 L50 26', 'M28 30 L72 30', 'M50 30 Q44 48 32 62', 'M50 30 Q56 48 68 62', 'M38 62 Q34 72 28 78', 'M62 62 Q66 72 72 78'],
  7: ['M26 34 L74 34', 'M52 22 Q50 48 38 72 Q36 80 46 78'],
  8: ['M42 30 Q38 52 28 74', 'M58 30 Q62 52 72 74'],
  9: ['M30 28 Q50 22 70 28 Q62 44 50 50', 'M52 34 Q52 58 42 74 Q40 82 50 80'],
};

// Bảng số gỗ
function numSign(n, dots) {
  const strokes = [];
  if (n <= 3) {
    for (let i = 0; i < n; i++) {
      const y = 40 + i * 13;
      strokes.push(<Line key={i} x1="31" y1={y} x2="69" y2={y} stroke="#FFFFFF" strokeWidth="7.5" strokeLinecap="round" />);
    }
  }
  return scene(
    <G>
      <Rect x="17" y="16" width="66" height="62" rx="12" fill="url(#wood)" stroke={INK} strokeWidth="2.6" />
      <Circle cx="25" cy="24" r="2.2" fill={WOODD} />
      <Circle cx="75" cy="24" r="2.2" fill={WOODD} />
      <Circle cx="25" cy="70" r="2.2" fill={WOODD} />
      <Circle cx="75" cy="70" r="2.2" fill={WOODD} />
      <Rect x="24" y="23" width="52" height="48" rx="9" fill="url(#panel)" stroke={AMBD} strokeWidth="2" />
      {sigStar(79, 19, 4.5)}
      {n <= 3 ? strokes : (
        <G>
          <G transform="translate(25 17) scale(0.5)">
            {NUM_GLYPH[n].map((d, i) => (
              <Path key={'s' + i} d={d} fill="none" stroke={AMBD} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" transform="translate(0 3)" />
            ))}
            {NUM_GLYPH[n].map((d, i) => (
              <Path key={'w' + i} d={d} fill="none" stroke="#FFFFFF" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
            ))}
          </G>
          {dots}
        </G>
      )}
    </G>,
    { shadow: [50, 84, 26] }
  );
}

function countDots(n) {
  const pos = [[34, 62], [42, 62], [50, 62], [58, 62], [66, 62], [34, 68], [42, 68], [50, 68], [58, 68], [66, 68]];
  return pos.slice(0, n).map((p, i) => (
    <Circle key={i} cx={p[0]} cy={p[1]} r="2.9" fill={INKD} stroke="#FFFFFF" strokeWidth="1.1" />
  ));
}

// Vệt màu (bảng màu + cọ)
function paintBlob(hex, dark) {
  return scene(
    <G>
      <Path d="M50 20 Q76 22 79 46 Q82 68 62 77 Q42 86 29 71 Q15 56 24 38 Q33 21 50 20 Z" fill={hex} stroke={dark || INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Ellipse cx="38" cy="38" rx="8" ry="11" fill="#FFFFFF" opacity="0.4" transform="rotate(-18 38 38)" />
      <Circle cx="82" cy="74" r="5" fill={hex} stroke={dark || INK} strokeWidth="2" />
      <Circle cx="17" cy="68" r="4" fill={hex} stroke={dark || INK} strokeWidth="2" />
      {sigStar(63, 64, 4.2)}
      <Path d="M40 78 Q40 88 44 88 Q48 88 47 78 M58 80 Q58 87 61 87 Q64 87 63 79" fill={hex} stroke={dark || INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="84" cy="38" r="3.4" fill={hex} stroke={dark || INK} strokeWidth="1.8" />
    </G>,
    { shadow: [50, 86, 24] }
  );
}

// Bộ xương nét chữ Hán cho từng icon (tự vẽ giản lược, nguyên bản)

const ICONS = {
  // ---------- Chào hỏi & cơ bản ----------
  wave: scene(
    kid({
      shirt: AMB, face: 'happy', scarf: true,
      arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M62 48 Q76 38 78 20" />
          <Path d="M38 50 Q31 58 30 66" />
        </G>
      ),
      extra: (
        <G fill="none" stroke={AMBD} strokeWidth="3" strokeLinecap="round">
          <Path d="M84 14 Q89 20 87 29" />
          <Path d="M74 8 Q83 11 86 19" />
        </G>
      ),
    }),
    {shadow: [50, 88, 20] }
  ),
  heart: scene(
    <G>
      <Path d="M50 84 C20 62 13 42 26 29 C36 19 50 27 50 40 C50 27 64 19 74 29 C87 42 80 62 50 84 Z" fill="url(#heartG)" stroke={REDD} strokeWidth="2.6" strokeLinejoin="round" />
      <Ellipse cx="33" cy="38" rx="6" ry="9" fill="#FFFFFF" opacity="0.45" transform="rotate(-24 33 38)" />
      <Path d="M28 52 L41 52 L46 41 L53 62 L58 52 L72 52" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {spark(16, 20, 4)}
      {spark(84, 18, 3.4)}
      {spark(88, 62, 2.8)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  thanks: scene(
    <G>
      {kid({
        shirt: PINKD, pants: '#5E8FD8', shoes: '#FFFFFF', scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q42 60 48 62" />
            <Path d="M62 50 Q58 60 52 62" />
          </G>
        ),
      })}
      <Path d="M50 8 C44 2 37 6 39 12 C40 16 45 18 50 22 C55 18 60 16 61 12 C63 6 56 2 50 8 Z" fill="url(#heartG)" stroke={REDD} strokeWidth="1.8" strokeLinejoin="round" />
      {spark(16, 26, 3)}
      {spark(84, 26, 3)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  hand: scene(
    <G>
      <Path d="M35 86 L34 50 Q34 40 41 41 L42 27 Q49 25 50 35 L50 23 Q57 22 58 33 L58 28 Q65 28 64 40 L60 58 Q75 47 78 58 Q80 75 64 84 Q47 92 35 86 Z" fill={SKIN} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M42 46 L42 60 M50 42 L50 60 M58 44 L57 60" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
      <Ellipse cx="46" cy="70" rx="8" ry="6" fill="#FFE2C0" opacity="0.7" />
      {star5(54, 41, 3, YEL)}
      {spark(20, 26, 3.2)}
      {spark(84, 30, 2.8)}
    </G>,
    {shadow: [52, 90, 20] }
  ),
  bow: scene(
    <G>
      <Rect x="40" y="64" width="8.5" height="17" rx="4" fill="#5E8FD8" stroke={INK} strokeWidth="2.2" />
      <Rect x="52" y="64" width="8.5" height="17" rx="4" fill="#5E8FD8" stroke={INK} strokeWidth="2.2" />
      <Ellipse cx="43" cy="83" rx="7" ry="4" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Ellipse cx="57" cy="83" rx="7" ry="4" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Path d="M40 68 Q42 46 60 36 L72 48 Q58 64 50 70 Z" fill={AMB} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M56 50 Q48 62 47 70 M62 56 Q56 64 52 70" fill="none" stroke="#F6C48F" strokeWidth="5.5" strokeLinecap="round" />
      <Circle cx="49" cy="71" r="4" fill={SKIN} stroke={INK} strokeWidth="1.8" />
      <Path d="M88 20 C88 20 83 27 83 30 Q83 35 88 35 Q93 35 93 30 C93 27 88 20 88 20 Z" fill={BLUE} stroke={BLUED} strokeWidth="1.8" />
      <Circle cx="70" cy="38" r="14" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M56 35 Q58 22 71 22 Q84 22 84 35 Q77 27 70 27 Q62 27 56 35 Z" fill={HAIR} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M66 39 Q69 37 72 39 M76 39 Q79 37 82 39" fill="none" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
      <Ellipse cx="59" cy="43" rx="3" ry="2" fill={BLUSH} opacity="0.85" />
      <Path d="M90 52 Q94 58 92 64" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      {star5(52, 52, 3.4, YEL)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  smile: scene(
    <G>
      {kid({
        shirt: GREEN, pants: '#5E8FD8', shoes: RED, scarf: true, face: 'happy',
        arms: (
          <G>
            <Path d="M38 50 Q31 58 30 66" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
            <Path d="M62 48 Q73 44 74 33" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
            <Path d="M70 36 Q70 27 74 24 Q78 22 78 28 L78 31 L84 31 Q87 31 86 35 L84 42 Q83 45 79 45 L74 45 Q70 45 70 40 Z" fill={SKIN} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          </G>
        ),
      })}
      {spark(14, 22, 3.4)}
      {spark(88, 62, 3)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  check: scene(
    <G>
      <Circle cx="50" cy="50" r="33" fill={GREEN} stroke={GREEND} strokeWidth="2.6" />
      <Ellipse cx="36" cy="34" rx="9" ry="6" fill="#FFFFFF" opacity="0.35" transform="rotate(-24 36 34)" />
      <Path d="M31 51 L45 65 L71 35" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      {spark(15, 24, 3.2, GREEND)}
      {spark(86, 26, 2.8, GREEND)}
      {sigStar(76, 72, 4)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  cross: scene(
    <G>
      <Circle cx="50" cy="50" r="33" fill={RED} stroke={REDD} strokeWidth="2.6" />
      <Ellipse cx="36" cy="34" rx="9" ry="6" fill="#FFFFFF" opacity="0.35" transform="rotate(-24 36 34)" />
      <Path d="M36 36 L64 64 M64 36 L36 64" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      {star5(72, 70, 3.6, '#FFFFFF')}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  person: scene(
    kid({
      shirt: BLUE, pants: '#8A6A45', shoes: '#FFFFFF', scarf: true,
      arms: (
        <G>
          <Path d="M63 49 Q72 55 63 60" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
          <Path d="M63 60 Q58 56 57 60 Q57 64 62 64 L66 64 Q69 64 68 59 Q67 56 63 60 Z" fill={SKIN} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <Path d="M38 50 Q31 58 30 66" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
        </G>
      ),
      extra: <Circle cx="54" cy="60" r="7" fill="none" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.75" strokeDasharray="4 3.4" />,
    }),
    {shadow: [50, 88, 20] }
  ),
  person2: scene(
    kid({
      shirt: GREEN, pants: '#5E8FD8', shoes: AMB, hair: 'girl', hairC: '#4A3320',
      arms: (
        <G>
          <Path d="M62 50 Q73 53 78 58" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
          <Path d="M78 58 L88 58 M84 54 L90 58 L84 62" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M38 50 Q31 58 30 66" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
        </G>
      ),
    }),
    {shadow: [50, 88, 20] }
  ),

  // ---------- Gia đình ----------
  father: scene(
    kid({
      shirt: '#33608F', pants: '#5A4736', shoes: INKD, arms: armsDown(),
      extra: (
        <G>
          <Rect x="37.5" y="25" width="10" height="9" rx="3.5" fill="none" stroke={INKD} strokeWidth="2" />
          <Rect x="52.5" y="25" width="10" height="9" rx="3.5" fill="none" stroke={INKD} strokeWidth="2" />
          <Line x1="47.5" y1="28" x2="52.5" y2="28" stroke={INKD} strokeWidth="2" />
          <Path d="M44 35 Q50 38 56 35" fill="none" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
        </G>
      ),
    }),
    {shadow: [50, 88, 20] }
  ),
  mother: scene(
    kid({
      shirt: PINKD, pants: '#9E7BD8', shoes: '#FFFFFF', hair: 'bun', hairC: '#9A6233',
      arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M38 50 Q36 62 44 66" />
          <Path d="M62 50 Q64 62 56 66" />
        </G>
      ),
      extra: (
        <G>
          <Path d="M40 56 Q50 50 60 56 L58 68 Q50 72 42 68 Z" fill="#C9ECFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <Circle cx="50" cy="53" r="5.5" fill={SKIN} stroke={INK} strokeWidth="1.8" />
          <Path d="M47 52 Q48.5 50.5 50 52 M50 52 Q51.5 50.5 53 52" fill="none" stroke={INKD} strokeWidth="1.4" strokeLinecap="round" />
          <Path d="M45 62 Q50 65 55 62" fill="none" stroke={BLUED} strokeWidth="1.8" strokeLinecap="round" />
        </G>
      ),
    }),
    {shadow: [50, 88, 20] }
  ),
  brother: scene(
    <G>
      {kid({
        x: 36, s: 1.02, shirt: BLUE, pants: '#8A6A45', shoes: '#FFFFFF', hair: 'cap', capC: '#33608F',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q31 58 30 66" />
            <Path d="M62 48 Q76 50 84 58" />
          </G>
        ),
      })}
      {kid({
        x: 72, s: 0.6, shirt: GREEN, pants: AMB, shoes: '#FFFFFF',
        arms: armsDown(),
      })}
    </G>,
    {shadow: [50, 88, 30] }
  ),
  sister: scene(
    <G>
      {kid({
        x: 36, s: 1.02, shirt: RED, pants: '#FFDC66', shoes: '#FFFFFF', hair: 'girl', hairC: '#4A3320',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q31 58 30 66" />
            <Path d="M62 50 Q72 56 78 62" />
          </G>
        ),
        extra: <Circle cx="50" cy="55" r="3.4" fill="#FFFFFF" opacity="0.85" />,
      })}
      {kid({
        x: 72, s: 0.6, shirt: PURPLE, pants: PINK, shoes: '#FFFFFF', hair: 'girl', hairC: '#4A3320',
        arms: armsDown(),
      })}
    </G>,
    {shadow: [50, 88, 30] }
  ),
  boy: scene(
    kid({
      shirt: GREEN, pants: AMB, shoes: '#FFFFFF', s: 0.84,
      arms: armsDown(),
      extra: (
        <G>
          <Circle cx="74" cy="80" r="8.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <Polygon points="74,74 79,78 77,84 71,84 69,78" fill={INKD} />
          <Path d="M74 74 L74 71 M79 78 L82 76 M69 78 L66 76" stroke={INK} strokeWidth="1.6" />
        </G>
      ),
    }),
    {shadow: [48, 88, 20] }
  ),
  girl: scene(
    kid({
      shirt: PURPLE, pants: PINK, shoes: '#FFFFFF', s: 0.84, hair: 'girl', hairC: '#4A3320',
      arms: armsDown(),
    }),
    {shadow: [50, 88, 20] }
  ),
  grandpa: scene(
    kid({
      shirt: '#9B8468', pants: '#6E5744', shoes: INKD, hair: 'bald', hairC: GRAY,
      arms: (
        <G>
          <Path d="M38 50 Q31 58 30 66" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
          <Path d="M62 50 Q71 55 73 62" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
          <Path d="M74 58 L74 86" stroke="#9A6233" strokeWidth="4" strokeLinecap="round" />
          <Path d="M74 58 Q80 56 79 51" fill="none" stroke="#9A6233" strokeWidth="4" strokeLinecap="round" />
        </G>
      ),
      extra: (
        <G>
          <Path d="M41 36 Q50 44 59 36 L56 52 Q50 56 44 52 Z" fill={GRAY} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <Path d="M39 24 Q43 22 46 24 M54 24 Q57 22 61 24" fill="none" stroke={GRAY} strokeWidth="2.6" strokeLinecap="round" />
        </G>
      ),
    }),
    {shadow: [50, 88, 20] }
  ),
  grandma: scene(
    kid({
      shirt: WOOD, pants: '#8A6BA8', shoes: INKD, hair: 'graybun', arms: armsDown(),
      extra: (
        <G fill="none" stroke={INKD} strokeWidth="1.9">
          <Circle cx="44.4" cy="30" r="4.6" />
          <Circle cx="55.6" cy="30" r="4.6" />
          <Line x1="49" y1="29" x2="51" y2="29" />
        </G>
      ),
    }),
    {shadow: [50, 88, 20] }
  ),
  friends: scene(
    <G>
      {kid({
        x: 32, s: 0.92, shirt: BLUE, pants: '#8A6A45', shoes: '#FFFFFF',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q31 58 30 66" />
            <Path d="M62 46 Q72 36 72 22" />
          </G>
        ),
      })}
      {kid({
        x: 68, s: 0.92, shirt: RED, pants: '#FFDC66', shoes: '#FFFFFF', hair: 'girl', hairC: '#4A3320',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 46 Q28 36 28 22" />
            <Path d="M62 50 Q69 58 70 66" />
          </G>
        ),
      })}
      {spark(50, 16, 5)}
      {spark(40, 26, 2.8)}
      {spark(60, 26, 2.8)}
    </G>,
    {shadow: [50, 88, 30] }
  ),
  house: scene(
    <G>
      <Polygon points="50,8 90,40 10,40" fill={RED} stroke={REDD} strokeWidth="2.6" strokeLinejoin="round" />
      <Polygon points="50,8 90,40 76,40 50,18" fill="#FFFFFF" opacity="0.18" />
      <Rect x="21" y="40" width="58" height="44" fill="#FFF6E0" stroke={INK} strokeWidth="2.6" />
      <Rect x="28" y="50" width="15" height="13" rx="2" fill="#C9ECFF" stroke={INK} strokeWidth="2" />
      <Rect x="57" y="50" width="15" height="13" rx="2" fill="#C9ECFF" stroke={INK} strokeWidth="2" />
      <Line x1="35.5" y1="50" x2="35.5" y2="63" stroke={INK} strokeWidth="1.6" />
      <Line x1="64.5" y1="50" x2="64.5" y2="63" stroke={INK} strokeWidth="1.6" />
      <Rect x="42" y="60" width="16" height="24" rx="2" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <Circle cx="54.5" cy="72" r="1.8" fill={YEL} stroke={INK} strokeWidth="1" />
      {/* con lợn nhỏ đứng cạnh cửa = chữ 家 (mái nhà + lợn) */}
      <G>
        <Ellipse cx="31" cy="74" rx="8" ry="6" fill="#FBD0DC" stroke={INK} strokeWidth="1.8" />
        <Circle cx="38" cy="70" r="4.6" fill="#FBD0DC" stroke={INK} strokeWidth="1.8" />
        <Ellipse cx="40.5" cy="71.5" rx="2.4" ry="1.8" fill={PINKD} stroke={INK} strokeWidth="1.2" />
        <Circle cx="37" cy="68.5" r="0.9" fill={INKD} />
        <Path d="M24 71 Q20 68 21 65" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <Path d="M27 79 L27 82 M35 79 L35 82" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      </G>
      <Circle cx="15" cy="30" r="9" fill={GREEN} stroke={GREEND} strokeWidth="2" />
      <Rect x="66" y="12" width="8" height="12" fill="#9A6233" stroke={INK} strokeWidth="2" />
      <Circle cx="70" cy="8" r="2.6" fill="#FFFFFF" opacity="0.85" />
      <Circle cx="74" cy="4.5" r="1.9" fill="#FFFFFF" opacity="0.7" />
      <Rect x="13.4" y="36" width="3.6" height="10" fill="#9A6233" />
      <Circle cx="13" cy="28" r="1.8" fill={RED} />
      <Circle cx="18" cy="33" r="1.8" fill={RED} />
    </G>,
    {shadow: [50, 88, 34] }
  ),

  // ---------- Cơ thể ----------
  head: scene(
    <G>
      <Circle cx="50" cy="50" r="30" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <Path d="M21 48 Q21 17 50 16 Q79 17 79 48 L68 30 Q50 21 32 30 Z" fill={HAIR} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M34 26 Q44 19 54 22" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
      {eyes(50, 50, 10, false)}
      {blush(50, 58, 17)}
      <Path d="M50 53 L47.5 60 Q50 62 52.5 60" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M43 66 Q50 71 57 66" fill="none" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M38 42 Q42 40 45 42 M55 42 Q58 40 62 42" fill="none" stroke={INKD} strokeWidth="2.2" strokeLinecap="round" />
      {star5(68, 30, 4, YEL)}
    </G>,
    {shadow: [50, 86, 24] }
  ),
  eye: scene(
    <G>
      <Path d="M8 50 Q50 12 92 50 Q50 88 8 50 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <Circle cx="50" cy="50" r="15.5" fill={BLUE} stroke={BLUED} strokeWidth="2.6" />
      <Circle cx="50" cy="50" r="7.5" fill="#1A1A1A" />
      <Circle cx="55.5" cy="44" r="3.2" fill="#FFFFFF" />
      <Circle cx="44.5" cy="55" r="1.6" fill="#FFFFFF" opacity="0.8" />
      <Path d="M26 28 L21 18 M50 21 L50 10 M74 28 L79 18" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M16 62 Q50 80 84 62" fill="none" stroke={PINKD} strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
      {spark(90, 30, 3)}
      {spark(10, 70, 2.6)}
    </G>,
    {shadow: [50, 88, 28] }
  ),
  ear: scene(
    <G>
      <Path d="M34 24 Q70 13 74 47 Q77 78 52 86 Q35 91 32 69 Q29 50 45 45 Q59 41 53 31" fill={SKIN} stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M43 60 Q52 57 54 47" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" opacity="0.6" />
      <Ellipse cx="44" cy="34" rx="6" ry="10" fill="#FFE2C0" opacity="0.7" transform="rotate(-16 44 34)" />
      <Path d="M83 36 Q90 48 83 60 M90 28 Q100 48 90 68" fill="none" stroke={AMB} strokeWidth="3.6" strokeLinecap="round" />
      {star5(52, 84, 3.6, YEL)}
    </G>,
    {shadow: [50, 90, 20] }
  ),
  nose: scene(
    <G>
      <Ellipse cx="52" cy="46" rx="17" ry="30" fill={SKIN} opacity="0.55" transform="rotate(10 52 46)" />
      <Path d="M60 12 Q47 40 40 61 Q36 76 49 78 L65 78 Q72 78 69 68" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <Circle cx="52" cy="71" r="2.6" fill={INKD} />
      <Ellipse cx="56" cy="34" rx="3" ry="9" fill="#FFE2C0" opacity="0.8" transform="rotate(14 56 34)" />
      <Path d="M24 28 Q17 35 24 42 M76 22 Q83 29 76 36" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      {spark(80, 58, 3)}
      {spark(18, 60, 2.6)}
      {miniFlower(82, 70, PINKD)}
    </G>,
    {shadow: [52, 86, 18] }
  ),
  mouth: scene(
    <G>
      <Ellipse cx="50" cy="52" rx="31" ry="21" fill="#96332A" stroke={INK} strokeWidth="2.6" />
      <Path d="M23 45 Q50 35 77 45 L75 54 Q50 45 25 54 Z" fill="#FFFFFF" />
      <Ellipse cx="50" cy="63" rx="13" ry="6.5" fill={PINKD} />
      <Path d="M18 50 Q50 32 82 50 Q50 68 18 50" fill="none" stroke={RED} strokeWidth="5.5" strokeLinecap="round" />
      <Ellipse cx="36" cy="40" rx="6" ry="2.6" fill="#FFFFFF" opacity="0.5" transform="rotate(-14 36 40)" />
      <G fill={INKD}>
        <Ellipse cx="82" cy="26" rx="3.4" ry="2.6" transform="rotate(-20 82 26)" />
        <Path d="M85 25 L85 11 Q90 12 91 16 L91 12 Q90 8 85 7 Z" />
      </G>
    </G>,
    {shadow: [50, 80, 26] }
  ),
  foot: scene(
    <G>
      <Path d="M38 10 Q59 8 61 33 L63 56 Q84 58 86 71 Q88 85 69 85 L40 85 Q27 85 29 67 L36 35 Z" fill={SKIN} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="78" cy="66" r="4.2" fill={SKIN} stroke={INK} strokeWidth="2" />
      <Circle cx="84" cy="73" r="3.4" fill={SKIN} stroke={INK} strokeWidth="2" />
      <Path d="M43 78 Q52 71 61 78" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
      <Ellipse cx="46" cy="30" rx="4" ry="10" fill="#FFE2C0" opacity="0.7" transform="rotate(8 46 30)" />
      {star5(47, 52, 3.4, YEL)}
    </G>,
    {shadow: [54, 89, 22] }
  ),
  hair: scene(
    <G>
      <Path d="M22 60 Q8 18 50 8 Q92 18 78 60 Q88 86 66 84 Q78 48 50 34 Q22 48 34 84 Q12 86 22 60 Z" fill={HAIR} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M28 30 Q24 52 30 72 M72 30 Q76 52 70 72 M36 20 Q30 44 36 66 M64 20 Q70 44 64 66" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.28" />
      <Circle cx="50" cy="58" r="19" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <Path d="M31 54 Q34 36 50 35 Q66 36 69 54 Q60 44 50 44 Q40 44 31 54 Z" fill={HAIR} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {eyes(50, 58, 6, false)}
      {blush(50, 64, 11)}
      <Path d="M46 68 Q50 71 54 68" fill="none" stroke={INKD} strokeWidth="2.2" strokeLinecap="round" />
      <G transform="rotate(24 80 26)">
        <Rect x="74" y="16" width="12" height="5" rx="2.4" fill={AMB} stroke={INK} strokeWidth="1.8" />
        <Path d="M76 21 L76 28 M79.5 21 L79.5 28 M83 21 L83 28" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      </G>
      <G>
        <Ellipse cx="24" cy="18" rx="4.6" ry="3" fill={YEL} stroke={INK} strokeWidth="1.6" transform="rotate(-24 24 18)" />
        <Ellipse cx="30" cy="21" rx="4.6" ry="3" fill={YEL} stroke={INK} strokeWidth="1.6" transform="rotate(24 30 21)" />
        <Circle cx="27" cy="19.5" r="1.8" fill={AMB} stroke={INK} strokeWidth="1.2" />
      </G>
      {star5(86, 66, 3.8, YEL)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  body: scene(
    <G>
      <Circle cx="50" cy="50" r="42" fill="none" stroke={AMBD} strokeWidth="2.4" strokeDasharray="6 5" opacity="0.65" />
      {kid({
        shirt: AMB, pants: '#5E8FD8', shoes: RED, scarf: true,
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 49 Q26 47 19 47" />
            <Path d="M62 49 Q74 47 81 47" />
          </G>
        ),
        extra: <Path d="M50 59 C46 54 41 57 42.5 61 C43.5 64 47 65.5 50 68 C53 65.5 56.5 64 57.5 61 C59 57 54 54 50 59 Z" fill="url(#heartG)" stroke={REDD} strokeWidth="1.6" strokeLinejoin="round" />,
      })}
    </G>,
    {shadow: [50, 88, 24] }
  ),

  // ---------- Số đếm ----------
  num1: numSign(1),
  num2: numSign(2),
  num3: numSign(3),
  num4: numSign(4, countDots(4)),
  num5: numSign(5, countDots(5)),
  num6: numSign(6, countDots(6)),
  num7: numSign(7, countDots(7)),
  num8: numSign(8, countDots(8)),
  num9: numSign(9, countDots(9)),
  num10: scene(
    <G>
      <Rect x="17" y="16" width="66" height="62" rx="12" fill="url(#wood)" stroke={INK} strokeWidth="2.6" />
      <Circle cx="25" cy="24" r="2.2" fill={WOODD} />
      <Circle cx="75" cy="24" r="2.2" fill={WOODD} />
      <Circle cx="25" cy="70" r="2.2" fill={WOODD} />
      <Circle cx="75" cy="70" r="2.2" fill={WOODD} />
      <Rect x="24" y="23" width="52" height="48" rx="9" fill="url(#panel)" stroke={AMBD} strokeWidth="2" />
      <Path d="M50 32 L50 64 M33 48 L67 48" stroke={AMBD} strokeWidth="9" strokeLinecap="round" opacity="0.45" transform="translate(0 1.6)" />
      {sigStar(79, 19, 4.5)}
      <Path d="M50 32 L50 64 M33 48 L67 48" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
    </G>,
    { shadow: [50, 84, 26] }
  ),

  // ---------- Màu sắc ----------
  colorRed: paintBlob(RED, REDD),
  colorBlue: paintBlob(BLUE, BLUED),
  colorGreen: paintBlob(GREEN, GREEND),
  colorYellow: paintBlob(YEL, AMBD),
  colorWhite: paintBlob('#FFFFFF', '#D3D8DE'),
  colorBlack: paintBlob('#424242', '#1A1A1A'),
  colorPink: paintBlob(PINK, PINKD),
  colorPurple: paintBlob(PURPLE, '#8A6FD0'),
  colorOrange: paintBlob(ORANGE, '#E87E1E'),
  colorGray: paintBlob('#C6CBD2', '#98A0AA'),

  // ---------- Đồ ăn & uống ----------
  water: scene(
    <G>
      <Path d="M50 8 L50 72" stroke={BLUE} strokeWidth="7.5" strokeLinecap="round" />
      <Path d="M50 22 Q33 28 31 45 M50 22 Q67 28 69 45 M50 42 Q35 48 33 63 M50 42 Q65 48 67 63" fill="none" stroke={BLUE} strokeWidth="5.5" strokeLinecap="round" />
      <Path d="M14 80 Q24 73 34 80 Q44 87 54 80 Q64 73 74 80 Q82 85 88 79" fill="none" stroke={BLUED} strokeWidth="4" strokeLinecap="round" />
      <Path d="M20 14 C20 14 12 26 12 32 Q12 41 20 41 Q28 41 28 32 C28 26 20 14 20 14 Z" fill={BLUE} stroke={BLUED} strokeWidth="2" />
      <Ellipse cx="17.5" cy="31" rx="2" ry="3.4" fill="#FFFFFF" opacity="0.6" transform="rotate(-14 17.5 31)" />
      <Path d="M82 18 C82 18 76 27 76 31 Q76 38 82 38 Q88 38 88 31 C88 27 82 18 82 18 Z" fill={BLUE} stroke={BLUED} strokeWidth="2" />
      <G>
        <Path d="M60 74 Q68 66 76 74 Q68 81 60 74 Z" fill={ORANGE} stroke={INK} strokeWidth="1.6" />
        <Polygon points="76,74 82,69 82,79" fill={ORANGE} stroke={INK} strokeWidth="1.6" />
        <Circle cx="65" cy="73" r="1.2" fill={INKD} />
      </G>
    </G>,
    {blue: true, ground: false }
  ),
  rice: scene(
    <G>
      <Path d="M14 56 Q50 44 86 56 L78 79 Q50 91 22 79 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M14 56 Q50 44 86 56 L84 63 Q50 52 16 63 Z" fill={BLUE} opacity="0.85" />
      <Path d="M23 54 Q31 36 44 47 Q50 29 59 45 Q69 32 77 54 Q50 62 23 54 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Ellipse cx="38" cy="46" rx="4" ry="2.4" fill="#F1F4F7" />
      <Ellipse cx="58" cy="43" rx="4" ry="2.4" fill="#F1F4F7" />
      <Line x1="36" y1="8" x2="55" y2="44" stroke={INKD} strokeWidth="4" strokeLinecap="round" />
      <Line x1="53" y1="6" x2="65" y2="42" stroke={INKD} strokeWidth="4" strokeLinecap="round" />
      <Path d="M28 26 Q33 17 28 9 M74 28 Q79 19 74 11" fill="none" stroke="#C3D9E8" strokeWidth="3.2" strokeLinecap="round" />
      {miniFlower(50, 42, ORANGE)}
    </G>,
    {shadow: [50, 90, 28] }
  ),
  bread: scene(
    <G transform="rotate(-16 50 52)">
      <Path d="M10 52 Q10 34 30 32 L72 32 Q90 34 90 52 Q90 70 72 72 L30 72 Q10 70 10 52 Z" fill="#F6C98C" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M10 52 Q10 34 30 32 L72 32 Q90 34 90 52 Q50 42 10 52 Z" fill="#F0B26B" opacity="0.55" />
      <Path d="M28 46 Q34 40 40 46 M46 46 Q52 40 58 46 M64 46 Q70 40 76 46" fill="none" stroke={WOODD} strokeWidth="4" strokeLinecap="round" />
      <Ellipse cx="30" cy="40" rx="8" ry="3.4" fill="#FFFFFF" opacity="0.4" transform="rotate(-8 30 40)" />
      <G fill="#FFF3D6">
        <Ellipse cx="36" cy="58" rx="2.4" ry="1.5" transform="rotate(-20 36 58)" />
        <Ellipse cx="54" cy="60" rx="2.4" ry="1.5" transform="rotate(15 54 60)" />
        <Ellipse cx="68" cy="57" rx="2.4" ry="1.5" transform="rotate(-10 68 57)" />
      </G>
    </G>,
    {shadow: [50, 88, 28] }
  ),
  milk: scene(
    <G>
      <Rect x="34" y="28" width="32" height="58" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="40" y="15" width="20" height="13" rx="2" fill={RED} stroke={REDD} strokeWidth="2.4" />
      <Path d="M34 44 L66 44" stroke="#F1F4F7" strokeWidth="3" />
      <Ellipse cx="50" cy="61" rx="12" ry="13" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Ellipse cx="37.5" cy="54" rx="4" ry="2.6" fill="#FBD0DC" stroke={INK} strokeWidth="1.4" transform="rotate(-24 37.5 54)" />
      <Ellipse cx="62.5" cy="54" rx="4" ry="2.6" fill="#FBD0DC" stroke={INK} strokeWidth="1.4" transform="rotate(24 62.5 54)" />
      <Path d="M41 50 Q39 45 42 43 M59 50 Q61 45 58 43" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <Circle cx="45" cy="57" r="1.8" fill={INKD} />
      <Circle cx="55" cy="57" r="1.8" fill={INKD} />
      <Circle cx="52" cy="51" r="2.8" fill="#2B2B2B" />
      <Ellipse cx="50" cy="68" rx="6" ry="4" fill="#FBD0DC" stroke={INK} strokeWidth="1.4" />
      <Circle cx="47.8" cy="68" r="1.1" fill={INKD} />
      <Circle cx="52.2" cy="68" r="1.1" fill={INKD} />
      <Ellipse cx="41" cy="38" rx="2.6" ry="6" fill="#FFFFFF" opacity="0.9" />
      {sigStar(60, 35, 3.2)}
      {spark(78, 24, 3)}
    </G>,
    {shadow: [50, 90, 18] }
  ),
  apple: scene(
    <G>
      <Path d="M50 38 Q29 24 24 51 Q19 80 50 88 Q81 80 76 51 Q71 24 50 38 Z" fill="url(#appleG)" stroke={REDD} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 36 Q52 20 65 14" fill="none" stroke="#9A6233" strokeWidth="5" strokeLinecap="round" />
      <Ellipse cx="69" cy="20" rx="11" ry="5.5" fill={GREEN} stroke={GREEND} strokeWidth="2" transform="rotate(-28 69 20)" />
      <Path d="M60 24 Q69 20 78 17" fill="none" stroke={GREEND} strokeWidth="1.8" />
      <Ellipse cx="37" cy="54" rx="5" ry="10" fill="#FFFFFF" opacity="0.5" transform="rotate(-15 37 54)" />
      <G>
        <Path d="M60 72 Q68 64 74 70 Q70 77 62 76 Q58 76 60 72 Z" fill={GREEN} stroke={GREEND} strokeWidth="1.8" />
        <Circle cx="65" cy="70.5" r="1" fill={INKD} />
        <Circle cx="70" cy="70.5" r="1" fill={INKD} />
      </G>
    </G>,
    {shadow: [50, 90, 24] }
  ),
  banana: scene(
    <G>
      <Path d="M20 18 Q24 74 82 84 Q57 91 35 70 Q18 48 20 18 Z" fill={YEL} stroke={AMBD} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M29 29 Q38 68 74 78" fill="none" stroke="#ECB54A" strokeWidth="3.2" strokeLinecap="round" />
      <Path d="M20 18 Q18 9 26 7 L32 14 Q26 16 26 23 Z" fill="#9A6233" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Ellipse cx="33" cy="40" rx="3" ry="9" fill="#FFFFFF" opacity="0.5" transform="rotate(14 33 40)" />
      {sigStar(52, 66, 4)}
    </G>,
    {shadow: [50, 90, 26] }
  ),
  tea: scene(
    <G>
      <Ellipse cx="48" cy="84" rx="27" ry="5" fill="#F1F4F7" stroke={INK} strokeWidth="2" />
      <Path d="M20 42 L76 42 L68 74 Q48 83 28 74 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M76 48 Q92 50 84 64 Q80 71 68 69" fill="none" stroke={INK} strokeWidth="3" />
      <Path d="M24 49 L72 49 L68 71 Q48 79 28 71 Z" fill="#E5A84E" />
      <Ellipse cx="42" cy="58" rx="6.5" ry="3.2" fill={GREEN} transform="rotate(-25 42 58)" />
      <Ellipse cx="56" cy="63" rx="6.5" ry="3.2" fill={GREEN} transform="rotate(20 56 63)" />
      <Path d="M38 32 Q43 23 38 13 M56 32 Q61 23 56 13" fill="none" stroke="#C3D9E8" strokeWidth="3.2" strokeLinecap="round" />
      <G>
        <Circle cx="70" cy="44" r="6" fill={YEL} stroke={AMBD} strokeWidth="1.8" />
        <Path d="M70 39 L70 49 M65 44 L75 44 M66.5 40.5 L73.5 47.5 M73.5 40.5 L66.5 47.5" stroke="#FFFFFF" strokeWidth="1.4" />
      </G>
    </G>,
    {shadow: [48, 90, 26] }
  ),
  egg: scene(
    <G>
      <Path d="M18 60 Q13 37 33 30 L42 39 L50 29 L59 39 L68 30 Q87 37 82 60 Q78 81 50 82 Q22 81 18 60 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="50" cy="60" r="13.5" fill={AMB} stroke={AMBD} strokeWidth="2.6" />
      <Circle cx="45" cy="54.5" r="3.6" fill="#FFFFFF" opacity="0.65" />
      <Ellipse cx="31" cy="66" rx="5" ry="8" fill="#F7FAFC" transform="rotate(-16 31 66)" />
      <Ellipse cx="68" cy="48" rx="5" ry="2.6" fill={GREEN} transform="rotate(-30 68 48)" />
      {spark(78, 30, 2.8)}
    </G>,
    {shadow: [50, 88, 26] }
  ),
  fish: scene(
    <G>
      <Path d="M10 52 Q37 24 69 52 Q37 80 10 52 Z" fill={BLUE} stroke={BLUED} strokeWidth="2.6" strokeLinejoin="round" />
      <Polygon points="69,52 90,30 90,74" fill={BLUED} stroke={BLUED} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M22 62 Q40 72 62 58 Q40 78 22 62 Z" fill="#FFFFFF" opacity="0.35" />
      <Path d="M37 39 Q45 52 37 65 M49 37 Q57 52 49 67" fill="none" stroke={BLUED} strokeWidth="2.6" />
      <Path d="M40 34 Q48 26 58 30 Q50 38 40 34 Z" fill={BLUED} stroke={BLUED} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="27" cy="47" r="4.6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Circle cx="27" cy="47" r="2.1" fill={INKD} />
      <Circle cx="28" cy="45.8" r="0.9" fill="#FFFFFF" />
      <Path d="M13 55 Q16 57 19 55" fill="none" stroke={BLUED} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="16" cy="28" r="4.2" fill="none" stroke={BLUE} strokeWidth="2.4" />
      <Circle cx="27" cy="17" r="3" fill="none" stroke={BLUE} strokeWidth="2.4" />
      <Circle cx="84" cy="20" r="2.4" fill="none" stroke={BLUE} strokeWidth="2" />
      <Path d="M38 10 C34 6 29 9 30.5 13 C31.5 16 35 18 38 20 C41 18 44.5 16 45.5 13 C47 9 42 6 38 10 Z" fill="none" stroke={BLUE} strokeWidth="2" />
    </G>,
    {blue: true, ground: false }
  ),
  meat: scene(
    <G>
      <Ellipse cx="41" cy="41" rx="28" ry="21.5" fill="#F79B8C" stroke={REDD} strokeWidth="2.6" transform="rotate(-32 41 41)" />
      <Ellipse cx="36" cy="38" rx="12.5" ry="8.5" fill="#FBC4B8" transform="rotate(-32 36 38)" />
      <Ellipse cx="31" cy="33" rx="5" ry="3.4" fill="#FFFFFF" opacity="0.5" transform="rotate(-32 31 33)" />
      <Path d="M57 55 L76 74" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      <Path d="M57 55 L76 74" stroke="#F9EEDC" strokeWidth="8" strokeLinecap="round" />
      <Circle cx="79" cy="71" r="6.4" fill="#F9EEDC" stroke={INK} strokeWidth="2.4" />
      <Circle cx="72" cy="79" r="5.8" fill="#F9EEDC" stroke={INK} strokeWidth="2.4" />
      <Ellipse cx="30" cy="28" rx="6" ry="3" fill={GREEN} transform="rotate(-30 30 28)" />
      {spark(78, 30, 2.8)}
    </G>,
    {shadow: [48, 88, 26] }
  ),

  // ---------- Động vật (chibi đầu to) ----------
  dog: scene(
    <G>
      <Path d="M22 56 Q10 48 13 34" fill="none" stroke="#E3AB63" strokeWidth="6.5" strokeLinecap="round" />
      <Ellipse cx="46" cy="62" rx="25" ry="15" fill="#F0BC7A" stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="46" cy="66" rx="15" ry="9" fill="#F9E3C0" />
      <Rect x="29" y="70" width="7.5" height="13" rx="3.5" fill="#E3AB63" stroke={INK} strokeWidth="2" />
      <Rect x="57" y="70" width="7.5" height="13" rx="3.5" fill="#E3AB63" stroke={INK} strokeWidth="2" />
      <Circle cx="72" cy="40" r="17" fill="#F0BC7A" stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="58" cy="30" rx="6.5" ry="13" fill="#C08A48" stroke={INK} strokeWidth="2.2" transform="rotate(20 58 30)" />
      <Ellipse cx="84" cy="50" rx="9" ry="6.5" fill="#F9E3C0" stroke={INK} strokeWidth="2" />
      <Ellipse cx="89" cy="46.5" rx="3.6" ry="2.8" fill={INKD} />
      {eyes(70, 38, 6, false)}
      {blush(72, 46, 11)}
      <Path d="M82 55 Q87 60 83 66 Q80 60 82 55 Z" fill={PINKD} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M60 52 Q72 57 84 52" fill="none" stroke={RED} strokeWidth="4" strokeLinecap="round" />
      {star5(72, 57, 3.2, YEL)}
    </G>,
    {shadow: [48, 88, 28] }
  ),
  cat: scene(
    <G>
      <Path d="M72 80 Q90 78 88 58 Q87 47 79 44" fill="none" stroke={ORANGE} strokeWidth="7.5" strokeLinecap="round" />
      <Path d="M86 52 L90 54 M84 64 L88 65" stroke="#E87E1E" strokeWidth="3" strokeLinecap="round" />
      <Ellipse cx="46" cy="68" rx="22" ry="16.5" fill={AMB} stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="46" cy="72" rx="12" ry="9.5" fill="#FFEDC9" />
      <Ellipse cx="33" cy="82" rx="7" ry="3.6" fill={AMB} stroke={INK} strokeWidth="2" />
      <Ellipse cx="59" cy="82" rx="7" ry="3.6" fill={AMB} stroke={INK} strokeWidth="2" />
      <Polygon points="25,34 29,13 45,25" fill={ORANGE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Polygon points="63,34 59,13 43,25" fill={ORANGE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Polygon points="30,30 32.5,19 41,26" fill="#FBD0DC" />
      <Polygon points="58,30 55.5,19 47,26" fill="#FBD0DC" />
      <Circle cx="44" cy="43" r="20" fill={AMB} stroke={INK} strokeWidth="2.6" />
      <Path d="M36 27 L38 33 M44 25 L44 31 M52 27 L50 33" stroke="#E87E1E" strokeWidth="2.6" strokeLinecap="round" />
      {eyes(44, 42, 7, false)}
      {blush(44, 49, 12.5)}
      <Polygon points="41,48 47,48 44,52" fill={PINKD} />
      <Path d="M44 52 Q44 55 41 55.5 M44 52 Q44 55 47 55.5" fill="none" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M12 45 L27 47 M12 54 L27 52 M76 45 L61 47 M76 54 L61 52" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <Path d="M33 59 Q44 64 55 59" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" />
      <G>
        <Path d="M40 67 Q44 63 48 67 Q44 71 40 67 Z" fill={BLUE} stroke={INK} strokeWidth="1.4" />
        <Polygon points="48,67 52,64.5 52,69.5" fill={BLUE} stroke={INK} strokeWidth="1.4" />
        <Circle cx="42.5" cy="66.5" r="0.8" fill={INKD} />
      </G>
    </G>,
    {shadow: [48, 88, 26] }
  ),
  bird: scene(
    <G>
      <Path d="M6 80 Q50 71 94 80" stroke="#9A6233" strokeWidth="6" strokeLinecap="round" fill="none" />
      <Ellipse cx="83" cy="70" rx="8" ry="4" fill={GREEN} transform="rotate(-25 83 70)" />
      <Ellipse cx="17" cy="72" rx="7" ry="3.6" fill={GREEN} transform="rotate(20 17 72)" />
      <Ellipse cx="45" cy="55" rx="24" ry="16.5" fill={BLUE} stroke={BLUED} strokeWidth="2.6" transform="rotate(-12 45 55)" />
      <Ellipse cx="47" cy="60" rx="14" ry="9" fill="#E4F6FF" transform="rotate(-12 47 60)" />
      <Circle cx="66" cy="38" r="13" fill={BLUE} stroke={BLUED} strokeWidth="2.6" />
      <Path d="M60 27 Q63 20 69 19" fill="none" stroke={BLUED} strokeWidth="3" strokeLinecap="round" />
      <Polygon points="78,38 93,42.5 78,48" fill={AMB} stroke={AMBD} strokeWidth="2" strokeLinejoin="round" />
      {eyes(66, 37, 4.5, false)}
      {blush(66, 43, 8.5)}
      <Path d="M37 48 Q54 41 59 56 Q44 65 37 48 Z" fill={BLUED} stroke={BLUED} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M23 59 L8 68 L23 70 Z" fill={BLUED} stroke={BLUED} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M43 69 L43 77 M54 69 L54 77" stroke={AMB} strokeWidth="3.6" strokeLinecap="round" />
      <Path d="M38 77 L48 77 M49 77 L59 77" stroke={AMB} strokeWidth="3" strokeLinecap="round" />
      <G fill={INKD}>
        <Ellipse cx="15" cy="24" rx="3.2" ry="2.4" transform="rotate(-20 15 24)" />
        <Path d="M18 23 L18 10 Q23 11 24 15 L24 11 Q23 7 18 6 Z" />
      </G>
    </G>,
    {blue: true, shadow: [48, 86, 26] }
  ),
  horse: scene(
    <G>
      <Path d="M17 48 Q8 63 12 80" fill="none" stroke={INKD} strokeWidth="6.5" strokeLinecap="round" />
      <Ellipse cx="47" cy="55" rx="27" ry="14.5" fill="#D69A58" stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="47" cy="59" rx="16" ry="8.5" fill="#F0BC7A" />
      <Rect x="27" y="62" width="7.5" height="21" rx="3.5" fill="#C08A48" stroke={INK} strokeWidth="2" />
      <Rect x="38" y="64" width="7.5" height="19" rx="3.5" fill="#C08A48" stroke={INK} strokeWidth="2" />
      <Rect x="56" y="64" width="7.5" height="19" rx="3.5" fill="#C08A48" stroke={INK} strokeWidth="2" />
      <Rect x="66" y="62" width="7.5" height="21" rx="3.5" fill="#C08A48" stroke={INK} strokeWidth="2" />
      <Rect x="26" y="79" width="9.5" height="5" rx="2" fill={INKD} />
      <Rect x="65" y="79" width="9.5" height="5" rx="2" fill={INKD} />
      <Path d="M65 48 Q68 27 81 20 L93 27 L86 41 Q78 45 73 56 Z" fill="#D69A58" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M67 45 Q62 24 73 13 L80 24 Q71 31 71 47 Z" fill={INKD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Polygon points="76,20 79,10 85,18" fill="#D69A58" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {eyes(82, 29, 3.5, false)}
      <Circle cx="89" cy="35" r="1.9" fill={INKD} />
      <Ellipse cx="87" cy="38" rx="5" ry="4" fill="#F0BC7A" />
      <Path d="M36 44 Q47 40 58 44 L56 54 Q47 57 38 54 Z" fill={RED} stroke={REDD} strokeWidth="2" strokeLinejoin="round" />
      {star5(47, 49, 3.4, '#FFFFFF')}
    </G>,
    {shadow: [48, 88, 30] }
  ),
  cow: scene(
    <G>
      <Path d="M17 48 Q11 64 15 77" fill="none" stroke="#A8AFB6" strokeWidth="5.5" strokeLinecap="round" />
      <Circle cx="15" cy="79" r="4" fill={INKD} />
      <Rect x="27" y="62" width="7.5" height="21" rx="3.5" fill="#F1F4F7" stroke={INK} strokeWidth="2" />
      <Rect x="38" y="64" width="7.5" height="19" rx="3.5" fill="#F1F4F7" stroke={INK} strokeWidth="2" />
      <Rect x="53" y="64" width="7.5" height="19" rx="3.5" fill="#F1F4F7" stroke={INK} strokeWidth="2" />
      <Rect x="63" y="62" width="7.5" height="21" rx="3.5" fill="#F1F4F7" stroke={INK} strokeWidth="2" />
      <Ellipse cx="45" cy="54" rx="27" ry="15.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="34" cy="49" rx="9.5" ry="6.5" fill="#424242" />
      <Ellipse cx="55" cy="60" rx="7.5" ry="5.5" fill="#424242" />
      <Ellipse cx="51" cy="66" rx="8" ry="4.2" fill="#FBD0DC" stroke={INK} strokeWidth="2" />
      <Path d="M63 46 L75 42 L77 57 L65 59 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M66 36 Q59 25 68 20 M90 36 Q97 25 88 20" fill="none" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
      <Ellipse cx="64" cy="42" rx="6.5" ry="4.2" fill="#FBD0DC" stroke={INK} strokeWidth="2" />
      <Ellipse cx="92" cy="42" rx="6.5" ry="4.2" fill="#FBD0DC" stroke={INK} strokeWidth="2" />
      <Ellipse cx="78" cy="45" rx="13.5" ry="12.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      {eyes(78, 43, 5, false)}
      {blush(78, 50, 9.5)}
      <Ellipse cx="78" cy="54" rx="8.5" ry="5.8" fill="#FBD0DC" stroke={INK} strokeWidth="2" />
      <Circle cx="74.5" cy="54" r="1.8" fill={INKD} />
      <Circle cx="81.5" cy="54" r="1.8" fill={INKD} />
      <Circle cx="78" cy="65" r="3" fill={YEL} stroke={INK} strokeWidth="1.6" />
      {miniFlower(63, 36, PINKD)}
    </G>,
    {shadow: [48, 88, 30] }
  ),
  pig: scene(
    <G>
      <Path d="M15 52 Q6 48 10 39 Q14 32 19 39" fill="none" stroke={PINKD} strokeWidth="4.2" strokeLinecap="round" />
      <Ellipse cx="45" cy="57" rx="27" ry="16.5" fill="#FBD8E4" stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="45" cy="62" rx="16" ry="9" fill="#FEE9F2" />
      <Rect x="28" y="67" width="7.5" height="15" rx="3.5" fill="#F9B3CD" stroke={INK} strokeWidth="2" />
      <Rect x="55" y="67" width="7.5" height="15" rx="3.5" fill="#F9B3CD" stroke={INK} strokeWidth="2" />
      <Circle cx="73" cy="45" r="16" fill="#FBD8E4" stroke={INK} strokeWidth="2.6" />
      <Polygon points="62,34 64,20 76,29" fill="#FBD8E4" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Polygon points="65,31 66,24 73,29" fill={PINKD} />
      {eyes(71, 42, 5.5, false)}
      {blush(73, 49, 10)}
      <Ellipse cx="82" cy="51" rx="8.5" ry="6.5" fill={PINKD} stroke={INK} strokeWidth="2" />
      <Circle cx="79" cy="51" r="1.9" fill={INKD} />
      <Circle cx="85" cy="51" r="1.9" fill={INKD} />
      {miniFlower(68, 22, PINKD)}
    </G>,
    {shadow: [48, 88, 28] }
  ),
  rabbit: scene(
    <G>
      <Ellipse cx="35" cy="20" rx="7" ry="17" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" transform="rotate(-8 35 20)" />
      <Ellipse cx="59" cy="20" rx="7" ry="17" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" transform="rotate(8 59 20)" />
      <Ellipse cx="35" cy="22" rx="3" ry="11" fill="#FBD0DC" transform="rotate(-8 35 22)" />
      <Ellipse cx="59" cy="22" rx="3" ry="11" fill="#FBD0DC" transform="rotate(8 59 22)" />
      <Ellipse cx="47" cy="68" rx="22" ry="17" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="47" cy="72" rx="12" ry="9" fill="#F7FAFC" />
      <Circle cx="47" cy="45" r="17" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      {eyes(47, 43, 6.5, false)}
      {blush(47, 50, 11.5)}
      <Polygon points="44,49 50,49 47,53" fill={PINKD} />
      <Rect x="44" y="54" width="6" height="6.5" rx="1.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      <Ellipse cx="29" cy="82" rx="10.5" ry="4.2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Ellipse cx="65" cy="82" rx="10.5" ry="4.2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Circle cx="70" cy="65" r="6.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <G transform="translate(76 78) rotate(24)">
      {star5(60, 13, 3.4, YEL)}
        <Polygon points="0,0 7,-3 7,3" fill={ORANGE} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <Path d="M7 -1 Q12 -5 13 -8 M7 1 Q12 2 14 0" fill="none" stroke={GREEN} strokeWidth="2.4" strokeLinecap="round" />
      </G>
    </G>,
    {shadow: [47, 88, 26] }
  ),
  tiger: scene(
    <G>
      <Path d="M15 54 Q6 41 12 27" fill="none" stroke={ORANGE} strokeWidth="6.5" strokeLinecap="round" />
      <Path d="M10 36 L15 38 M9 46 L14 47" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Ellipse cx="45" cy="59" rx="26" ry="14.5" fill={ORANGE} stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="45" cy="63" rx="15" ry="8.5" fill="#FFEDC9" />
      <Path d="M33 47 L35 57 M45 45 L47 55 M57 47 L59 57" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      <Rect x="28" y="66" width="7.5" height="17" rx="3.5" fill={ORANGE} stroke={INK} strokeWidth="2" />
      <Rect x="56" y="66" width="7.5" height="17" rx="3.5" fill={ORANGE} stroke={INK} strokeWidth="2" />
      <Circle cx="75" cy="41" r="17" fill={ORANGE} stroke={INK} strokeWidth="2.6" />
      <Circle cx="62" cy="28" r="6.5" fill={ORANGE} stroke={INK} strokeWidth="2.4" />
      <Circle cx="88" cy="28" r="6.5" fill={ORANGE} stroke={INK} strokeWidth="2.4" />
      <Circle cx="62" cy="28" r="3" fill="#FFEDC9" />
      <Circle cx="88" cy="28" r="3" fill="#FFEDC9" />
      <Path d="M67 26 L69 34 M75 24 L75 32 M83 26 L81 34" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      {eyes(75, 41, 6, false)}
      {blush(75, 48, 11)}
      <Ellipse cx="75" cy="51" rx="8.5" ry="5.8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Polygon points="71.5,48 78.5,48 75,52.5" fill={INKD} />
      <Path d="M75 52.5 Q75 55 72 55.5 M75 52.5 Q75 55 78 55.5" fill="none" stroke={INKD} strokeWidth="1.7" strokeLinecap="round" />
      <Ellipse cx="75" cy="21" rx="6" ry="3" fill={GREEN} transform="rotate(-15 75 21)" />
    </G>,
    {shadow: [48, 88, 28] }
  ),
  panda: scene(
    <G>
      <Ellipse cx="48" cy="66" rx="24" ry="19" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="48" cy="70" rx="13" ry="10" fill="#F7FAFC" />
      <Ellipse cx="29" cy="81" rx="9.5" ry="5" fill="#2B2B2B" />
      <Ellipse cx="67" cy="81" rx="9.5" ry="5" fill="#2B2B2B" />
      <Circle cx="27" cy="25" r="9.5" fill="#2B2B2B" />
      <Circle cx="69" cy="25" r="9.5" fill="#2B2B2B" />
      <Circle cx="48" cy="42" r="22" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="38.5" cy="40" rx="5.8" ry="8" fill="#2B2B2B" transform="rotate(-18 38.5 40)" />
      <Ellipse cx="57.5" cy="40" rx="5.8" ry="8" fill="#2B2B2B" transform="rotate(18 57.5 40)" />
      <Circle cx="38.5" cy="39" r="2.1" fill="#FFFFFF" />
      <Circle cx="57.5" cy="39" r="2.1" fill="#FFFFFF" />
      {blush(48, 50, 13)}
      <Ellipse cx="48" cy="49" rx="4.2" ry="3.2" fill="#2B2B2B" />
      <Path d="M48 52 Q48 55 45 55.5 M48 52 Q48 55 51 55.5" fill="none" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M71 86 L79 42" stroke={GREEN} strokeWidth="6.5" strokeLinecap="round" />
      <Path d="M79 42 Q89 38 91 30 M78 54 Q87 52 90 45" fill="none" stroke={GREEN} strokeWidth="4.2" strokeLinecap="round" />
      <Ellipse cx="67" cy="63" rx="7" ry="10.5" fill="#2B2B2B" transform="rotate(-30 67 63)" />
      <Path d="M48 19 Q52 12 58 11 M48 19 Q44 12 38 11" fill="none" stroke={GREEN} strokeWidth="3" strokeLinecap="round" />
      <Ellipse cx="59" cy="11" rx="4.5" ry="2.2" fill={GREEN} transform="rotate(-20 59 11)" />
      <Ellipse cx="37" cy="11" rx="4.5" ry="2.2" fill={GREEN} transform="rotate(20 37 11)" />
    </G>,
    {shadow: [48, 88, 26] }
  ),
  monkey: scene(
    <G>
      <Path d="M21 68 Q4 64 6 44 Q7 31 17 33" fill="none" stroke="#C08A48" strokeWidth="5.5" strokeLinecap="round" />
      <Ellipse cx="46" cy="64" rx="19" ry="16.5" fill="#D69A58" stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="46" cy="67" rx="11" ry="10.5" fill="#F9E3C0" />
      <Path d="M34 76 L27 85 M58 76 L65 85" stroke="#C08A48" strokeWidth="6.5" strokeLinecap="round" />
      <Circle cx="27" cy="37" r="8.5" fill="#F0BC7A" stroke={INK} strokeWidth="2.4" />
      <Circle cx="65" cy="37" r="8.5" fill="#F0BC7A" stroke={INK} strokeWidth="2.4" />
      <Circle cx="27" cy="37" r="4" fill="#F9E3C0" />
      <Circle cx="65" cy="37" r="4" fill="#F9E3C0" />
      <Circle cx="46" cy="39" r="18.5" fill="#D69A58" stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="46" cy="43" rx="13.5" ry="11.5" fill="#F9E3C0" />
      {eyes(46, 39, 6, false)}
      {blush(46, 46, 10.5)}
      <Path d="M40 49 Q46 54.5 52 49" fill="none" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M62 57 Q77 59 81 48 Q77 67 62 65 Z" fill={YEL} stroke={AMBD} strokeWidth="2.2" strokeLinejoin="round" />
      <Ellipse cx="46" cy="19" rx="10" ry="4.5" fill={GREEN} stroke={GREEND} strokeWidth="1.8" transform="rotate(-8 46 19)" />
    </G>,
    {shadow: [46, 88, 24] }
  ),

  // ---------- Thiên nhiên & thời tiết ----------
  sun: scene(
    <G>
      <Path d="M50 6 L50 19 M50 81 L50 94 M6 50 L19 50 M81 50 L94 50 M19 19 L28 28 M72 72 L81 81 M81 19 L72 28 M28 72 L19 81" stroke={AMB} strokeWidth="5.5" strokeLinecap="round" />
      <Circle cx="50" cy="50" r="22.5" fill="url(#sunG)" stroke={AMBD} strokeWidth="2.6" />
      <Ellipse cx="41" cy="39" rx="6" ry="4" fill="#FFFFFF" opacity="0.55" transform="rotate(-24 41 39)" />
      <Circle cx="50" cy="50" r="5" fill={AMB} stroke={AMBD} strokeWidth="1.8" opacity="0.0" />
      {eyes(50, 47, 7, true)}
      {blush(50, 54, 12)}
      <Path d="M44 56 Q50 61 56 56" fill="none" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M78 14 Q82 10 86 14 Q90 10 94 14" fill="none" stroke={INKD} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {blue: true, ground: false }
  ),
  moon: scene(
    <G>
      <Path d="M69 10 Q33 25 33 51 Q33 79 69 90 Q50 73 50 50 Q50 27 69 10 Z" fill={YEL} stroke={AMBD} strokeWidth="2.6" strokeLinejoin="round" />
      <Ellipse cx="44" cy="34" rx="4" ry="8" fill="#FFFFFF" opacity="0.5" transform="rotate(-18 44 34)" />
      <Polygon points="77,20 80.5,29 90,29 82.5,34.5 85,44 77,38.5 69,44 71.5,34.5 64,29 73.5,29" fill={AMB} stroke={AMBD} strokeWidth="1.6" strokeLinejoin="round" />
      <Circle cx="84" cy="62" r="2.6" fill="#FFECA6" />
      <Circle cx="72" cy="77" r="2.1" fill="#FFECA6" />
      <Path d="M40 52 Q43 55 47 53" fill="none" stroke={AMBD} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <Path d="M66 14 Q78 2 90 6 L80 16 Q72 20 66 14 Z" fill={PURPLE} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Circle cx="90" cy="6" r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
    </G>,
    {night: true, ground: false }
  ),
  star: scene(
    <G>
      <Polygon points="50,8 61.5,37 92,37 67.5,56.5 77,87 50,68.5 23,87 32.5,56.5 8,37 38.5,37" fill="url(#sunG)" stroke={AMBD} strokeWidth="2.6" strokeLinejoin="round" />
      <Ellipse cx="40" cy="34" rx="6" ry="3.6" fill="#FFFFFF" opacity="0.55" transform="rotate(-20 40 34)" />
      {eyes(50, 49, 6.5, false)}
      {blush(50, 56, 11)}
      <Path d="M44 57 Q50 62 56 57" fill="none" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
      {spark(14, 16, 3.4)}
      {spark(87, 14, 3)}
      {spark(90, 74, 2.6)}
      <Path d="M30 76 Q18 84 10 80 Q18 74 16 66 Q24 68 30 76 Z" fill={PINKD} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </G>,
    {night: true, ground: false }
  ),
  rain: scene(
    <G>
      <Path d="M27 50 Q14 50 14 37 Q14 24 29 22 Q34 9 51 9 Q68 9 72 24 Q86 26 84 39 Q82 50 69 50 Z" fill="#D3E8F5" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Ellipse cx="36" cy="24" rx="9" ry="5" fill="#FFFFFF" opacity="0.7" transform="rotate(-14 36 24)" />
      <Path d="M30 60 L25 75 M46 60 L41 75 M62 60 L57 75 M75 60 L70 75" stroke={BLUE} strokeWidth="5.5" strokeLinecap="round" />
      <Ellipse cx="48" cy="86" rx="27" ry="5.5" fill={BLUE} opacity="0.5" />
      <Ellipse cx="48" cy="85" rx="14" ry="3" fill="#FFFFFF" opacity="0.35" />
      <Path d="M64 84 Q76 68 88 84" fill="none" stroke={RED} strokeWidth="3" />
      <Path d="M67 84 Q76 72 85 84" fill="none" stroke={AMB} strokeWidth="3" />
      <Path d="M70 84 Q76 76 82 84" fill="none" stroke={BLUE} strokeWidth="3" />
    </G>,
    {blue: true, ground: false }
  ),
  snow: scene(
    <G>
      <G stroke={BLUE} strokeWidth="4.6" strokeLinecap="round" fill="none">
        <Path d="M50 10 L50 66 M50 18 L42 26 M50 18 L58 26 M50 30 L41 38 M50 30 L59 38 M50 58 L42 50 M50 58 L58 50" />
        <Path d="M24 25 L76 51 M31 22 L33 32 M31 22 L40 27 M40 28 L42 38 M40 28 L49 33 M69 54 L67 44 M69 54 L60 49 M60 48 L58 38 M60 48 L51 43" />
        <Path d="M76 25 L24 51 M69 22 L67 32 M69 22 L60 27 M60 28 L58 38 M60 28 L51 33 M31 54 L33 44 M31 54 L40 49 M40 48 L42 38 M40 48 L49 43" />
      </G>
      <Circle cx="50" cy="38" r="5" fill="#FFFFFF" stroke={BLUE} strokeWidth="2.4" />
      <Path d="M10 88 Q29 79 50 85 Q71 91 90 85 L90 95 L10 95 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Circle cx="14" cy="16" r="2.4" fill={BLUE} opacity="0.7" />
      <Circle cx="86" cy="14" r="2.8" fill={BLUE} opacity="0.7" />
      <Circle cx="88" cy="68" r="2.2" fill={BLUE} opacity="0.7" />
      <Circle cx="12" cy="60" r="2" fill={BLUE} opacity="0.7" />
      <G>
        <Circle cx="20" cy="84" r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
        <Circle cx="20" cy="74" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
        <Circle cx="18.6" cy="73" r="0.8" fill={INKD} />
        <Circle cx="21.4" cy="73" r="0.8" fill={INKD} />
        <Polygon points="20,75 25,76.2 20,77.4" fill={ORANGE} />
        <Path d="M15.5 79 Q20 81.5 24.5 79" fill="none" stroke={RED} strokeWidth="2.2" />
      </G>
    </G>,
    {blue: true, ground: false }
  ),
  wind: scene(
    <G>
      <Path d="M10 32 L55 32 Q72 32 69 19 Q66 7 52 13 M10 53 L69 53 Q86 53 82 68 Q78 80 63 74 M10 69 L43 69" fill="none" stroke={BLUE} strokeWidth="5.5" strokeLinecap="round" />
      <Ellipse cx="80" cy="27" rx="8.5" ry="4.2" fill={GREEN} transform="rotate(-30 80 27)" />
      <Path d="M74 30 Q80 27 86 25" fill="none" stroke={GREEND} strokeWidth="1.6" />
      <Ellipse cx="28" cy="84" rx="7.5" ry="3.8" fill={GREEN} transform="rotate(20 28 84)" />
      <Ellipse cx="62" cy="40" rx="6" ry="3" fill={GREEN} transform="rotate(-12 62 40)" />
      <G>
        <Polygon points="82,8 90,16 82,26 74,16" fill={RED} stroke={REDD} strokeWidth="1.8" strokeLinejoin="round" />
        <Path d="M82 26 Q78 34 82 40 Q86 46 82 52" fill="none" stroke={INK} strokeWidth="1.6" />
        <Polygon points="80,34 84,34 82,38" fill={YEL} />
        <Polygon points="80,44 84,44 82,48" fill={BLUE} />
      </G>
    </G>,
    {blue: true, ground: false }
  ),
  cloud: scene(
    <G>
      <Circle cx="73" cy="27" r="13.5" fill="url(#sunG)" stroke={AMBD} strokeWidth="2.4" />
      <Path d="M27 74 Q12 74 12 57 Q12 41 30 38 Q37 20 57 20 Q76 20 80 38 Q92 42 90 57 Q88 74 72 74 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Ellipse cx="36" cy="36" rx="9" ry="5" fill="#F7FAFC" transform="rotate(-12 36 36)" />
      {eyes(50, 55, 8.5, true)}
      {blush(50, 62, 15)}
      <Path d="M44 63 Q50 68 56 63" fill="none" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M14 20 Q17 16 20 20 Q23 16 26 20" fill="none" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {blue: true, shadow: [50, 84, 28] }
  ),
  tree: scene(
    <G>
      <Path d="M50 86 L50 42 M50 58 Q35 52 28 39 M50 51 Q65 45 72 32 M50 67 Q39 65 32 56 M50 62 Q61 60 68 51" stroke="#9A6233" strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <Path d="M50 86 Q41 92 32 92 M50 86 Q59 92 68 92" stroke="#9A6233" strokeWidth="4.2" strokeLinecap="round" fill="none" />
      <Circle cx="50" cy="28" r="18" fill={GREEN} stroke={GREEND} strokeWidth="2.6" />
      <Circle cx="29" cy="41" r="12.5" fill={GREEN} stroke={GREEND} strokeWidth="2.6" />
      <Circle cx="71" cy="41" r="12.5" fill={GREEN} stroke={GREEND} strokeWidth="2.6" />
      <Ellipse cx="42" cy="22" rx="7" ry="4.4" fill="#FFFFFF" opacity="0.4" transform="rotate(-20 42 22)" />
      <Circle cx="41" cy="27" r="4.2" fill={RED} stroke={REDD} strokeWidth="1.6" />
      <Circle cx="61" cy="35" r="4.2" fill={RED} stroke={REDD} strokeWidth="1.6" />
      <Circle cx="31" cy="44" r="3.6" fill={RED} stroke={REDD} strokeWidth="1.6" />
      <Circle cx="52" cy="42" r="3.6" fill={RED} stroke={REDD} strokeWidth="1.6" />
      <Circle cx="39.8" cy="25.6" r="1.2" fill="#FFFFFF" opacity="0.7" />
      <Circle cx="59.8" cy="33.6" r="1.2" fill="#FFFFFF" opacity="0.7" />
      <G>
        <Rect x="66" y="44" width="11" height="10" rx="1.5" fill="url(#wood)" stroke={INK} strokeWidth="1.8" />
        <Polygon points="64,45 71.5,38 79,45" fill={RED} stroke={REDD} strokeWidth="1.6" strokeLinejoin="round" />
        <Circle cx="71.5" cy="49" r="2.2" fill={INKD} />
      </G>
    </G>,
    {shadow: [50, 90, 26] }
  ),
  flower: scene(
    <G>
      <Circle cx="50" cy="22" r="10.5" fill={PINK} stroke={PINKD} strokeWidth="2.4" />
      <Circle cx="31" cy="35" r="10.5" fill={PINK} stroke={PINKD} strokeWidth="2.4" />
      <Circle cx="69" cy="35" r="10.5" fill={PINK} stroke={PINKD} strokeWidth="2.4" />
      <Circle cx="38" cy="52" r="10.5" fill={PINK} stroke={PINKD} strokeWidth="2.4" />
      <Circle cx="62" cy="52" r="10.5" fill={PINK} stroke={PINKD} strokeWidth="2.4" />
      <Ellipse cx="44" cy="18" rx="4" ry="2.4" fill="#FFFFFF" opacity="0.5" transform="rotate(-20 44 18)" />
      <Circle cx="50" cy="37" r="9.5" fill={YEL} stroke={AMBD} strokeWidth="2.4" />
      {eyes(50, 36, 3.4, false)}
      <Path d="M46.5 41 Q50 44 53.5 41" fill="none" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
      <Path d="M50 55 L50 87 M50 72 Q36 68 34 56 M50 79 Q64 75 66 63" fill="none" stroke={GREEND} strokeWidth="4.2" strokeLinecap="round" />
      <Ellipse cx="36" cy="63" rx="6" ry="3.4" fill={GREEN} transform="rotate(-30 36 63)" />
      <Ellipse cx="64" cy="70" rx="6" ry="3.4" fill={GREEN} transform="rotate(30 64 70)" />
      <Ellipse cx="83" cy="21" rx="7.5" ry="5.2" fill={YEL} stroke={AMBD} strokeWidth="2" transform="rotate(-20 83 21)" />
      <Path d="M81 17 L83 25 M87 18 L88 24" stroke={INKD} strokeWidth="2" />
      <Ellipse cx="81" cy="13" rx="5.5" ry="3.2" fill="#FFFFFF" opacity="0.9" transform="rotate(-30 81 13)" />
      <Circle cx="88" cy="20" r="1.4" fill={INKD} />
      <G>
        <Ellipse cx="64" cy="68" rx="4.2" ry="3.4" fill={RED} stroke={INK} strokeWidth="1.4" transform="rotate(30 64 68)" />
        <Path d="M62 65 L66 71" stroke={INKD} strokeWidth="1.4" />
        <Circle cx="63" cy="67" r="0.8" fill={INKD} />
        <Circle cx="65.5" cy="69.5" r="0.8" fill={INKD} />
      </G>
    </G>,
    {shadow: [50, 90, 20] }
  ),
  mountain: scene(
    <G>
      <Circle cx="81" cy="18" r="9.5" fill="url(#sunG)" stroke={AMBD} strokeWidth="2.2" />
      <Polygon points="4,88 30,32 46,57 58,24 72,51 84,36 97,88" fill="#A9BFD4" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Polygon points="58,24 72,51 84,36 97,88 70,88" fill="#8CA6BE" opacity="0.65" />
      <Polygon points="30,32 38,45 30,50.5 22,45" fill="#FFFFFF" />
      <Polygon points="58,24 66,38 58,43.5 50,38" fill="#FFFFFF" />
      <Path d="M16 72 Q23 65 30 72 M68 76 Q75 69 82 76" fill="none" stroke={GREEND} strokeWidth="3.2" strokeLinecap="round" />
      <G fill={GREEND}>
        <Polygon points="20,84 24,74 28,84" />
        <Polygon points="76,84 80,74 84,84" />
      <Path d="M58 24 L58 13" stroke={INK} strokeWidth="2.2" />
      <Polygon points="58,13 67,16 58,19" fill={RED} stroke={REDD} strokeWidth="1.4" strokeLinejoin="round" />
      <G>
        <Rect x="46" y="78" width="9" height="8" fill="#FFF6E0" stroke={INK} strokeWidth="1.6" />
        <Polygon points="44,79 50.5,73 57,79" fill={RED} stroke={REDD} strokeWidth="1.4" strokeLinejoin="round" />
        <Rect x="48.8" y="81" width="3" height="5" fill="#9A6233" />
      </G>
      </G>
    </G>,
    {blue: true, ground: false }
  ),

  // ---------- Đồ vật hằng ngày ----------
  book: scene(
    <G>
      <Path d="M50 22 Q32 10 14 18 L14 79 Q32 71 50 83 Q68 71 86 79 L86 18 Q68 10 50 22 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 22 Q32 10 14 18 L14 79 Q32 71 50 83 Z" fill="#F7FAFC" />
      <Line x1="50" y1="22" x2="50" y2="83" stroke={INK} strokeWidth="2.6" />
      <Path d="M22 33 L42 29 M22 45 L42 41 M22 57 L42 53 M58 29 L78 33 M58 41 L78 45 M58 53 L78 57" stroke="#C3D9E8" strokeWidth="3.6" strokeLinecap="round" />
      <Polygon points="50,83 43,70 57,70" fill={RED} stroke={REDD} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M14 79 Q32 71 50 83 Q68 71 86 79 L86 84 Q68 76 50 88 Q32 76 14 84 Z" fill={RED} stroke={REDD} strokeWidth="2" strokeLinejoin="round" />
      {star5(50, 74, 3.4, YEL)}
    </G>,
    {shadow: [50, 90, 30] }
  ),
  pen: scene(
    <G>
      <Rect x="14" y="56" width="60" height="30" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Path d="M22 68 L48 68 M22 78 L40 78" stroke="#C3D9E8" strokeWidth="3.6" strokeLinecap="round" />
      <Polygon points="63,10 87,34 44,77 25,81 29,62" fill={AMB} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Polygon points="63,10 87,34 74,47 51,24" fill="#FFD46B" />
      <Polygon points="25,81 29,62 44,77" fill={INKD} />
      <Path d="M57 20 L74 37" stroke={INK} strokeWidth="2.4" />
      <Rect x="60" y="13" width="9" height="9" rx="2" fill={PINKD} stroke={INK} strokeWidth="1.8" transform="rotate(45 64.5 17.5)" />
      {sigStar(64, 72, 3.6)}
    </G>,
    {shadow: [48, 90, 28] }
  ),
  phone: scene(
    <G>
      <Rect x="32" y="8" width="36" height="80" rx="8" fill="#424242" stroke={INK} strokeWidth="2.6" />
      <Rect x="37" y="18" width="26" height="56" rx="3" fill="#E4F6FF" />
      <Path d="M41 28 L59 28 L59 39 L47 39 L41 45 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M43 52 L59 52 L59 63 L49 63 L43 68 Z" fill={AMB} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Circle cx="50" cy="80" r="3.2" fill="#FFFFFF" />
      <Rect x="44" y="12" width="12" height="3" rx="1.5" fill="#6B6B6B" />
      <Path d="M77 24 Q84 33 77 42 M83 18 Q93 33 83 48" fill="none" stroke={AMB} strokeWidth="3.2" strokeLinecap="round" />
      {star5(59, 23, 3, YEL)}
    </G>,
    {shadow: [50, 90, 18] }
  ),
  computer: scene(
    <G>
      <Rect x="16" y="10" width="68" height="42" rx="6" fill="#424242" stroke={INK} strokeWidth="2.6" />
      <Rect x="21" y="15" width="58" height="32" rx="3" fill="#E4F6FF" />
      <Circle cx="50" cy="26" r="7" fill="url(#sunG)" stroke={AMBD} strokeWidth="2" />
      <Path d="M24 43 Q36 34 48 43 Q60 34 76 43 L76 47 L24 47 Z" fill={GREEN} />
      <Ellipse cx="34" cy="23" rx="5.5" ry="3" fill="#FFFFFF" />
      <Rect x="43" y="52" width="14" height="7" fill={INK} />
      <Path d="M24 74 L76 74 L82 86 L18 86 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M30 78 L70 78 M28 82 L72 82" stroke="#C3D9E8" strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M38 75.5 L38 84 M48 75.5 L48 84 M58 75.5 L58 84 M66 75.5 L66 84" stroke="#C3D9E8" strokeWidth="2" strokeLinecap="round" />
      <Ellipse cx="88" cy="80" rx="6" ry="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M88 74 L88 79" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M84 74 Q80 66 84 60" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {star5(81, 14, 3.2, YEL)}
    </G>,
    {shadow: [50, 90, 30] }
  ),
  table: scene(
    <G>
      <Rect x="10" y="36" width="80" height="12" rx="4" fill="url(#wood)" stroke={INK} strokeWidth="2.6" />
      <Rect x="19" y="48" width="9.5" height="38" rx="2" fill="#9A6233" stroke={INK} strokeWidth="2.4" />
      <Rect x="71.5" y="48" width="9.5" height="38" rx="2" fill="#9A6233" stroke={INK} strokeWidth="2.4" />
      <Path d="M33 36 L33 25 L53 25 L53 36" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M37 30 L49 30" stroke="#C3D9E8" strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="67" cy="27" r="7.5" fill="url(#appleG)" stroke={REDD} strokeWidth="2" />
      <Path d="M67 20 Q69 14 75 12" fill="none" stroke="#9A6233" strokeWidth="3" strokeLinecap="round" />
      <Ellipse cx="64.5" cy="24.5" rx="1.8" ry="3" fill="#FFFFFF" opacity="0.55" transform="rotate(-16 64.5 24.5)" />
      <G>
        <Path d="M17 36 L19 27 L25 27 L27 36 Z" fill={BLUE} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <Path d="M22 27 L22 20" stroke={GREEND} strokeWidth="2" />
        <Circle cx="22" cy="17" r="3.4" fill={PINK} stroke={PINKD} strokeWidth="1.4" />
        <Circle cx="22" cy="17" r="1.2" fill={YEL} />
      </G>
    </G>,
    {shadow: [50, 89, 34] }
  ),
  chair: scene(
    <G>
      <Rect x="27" y="8" width="8" height="44" rx="3.5" fill="url(#wood)" stroke={INK} strokeWidth="2.4" />
      <Rect x="63" y="8" width="8" height="44" rx="3.5" fill="url(#wood)" stroke={INK} strokeWidth="2.4" />
      <Rect x="27" y="14" width="44" height="8" rx="4" fill="url(#wood)" stroke={INK} strokeWidth="2.2" />
      <Rect x="27" y="28" width="44" height="8" rx="4" fill="url(#wood)" stroke={INK} strokeWidth="2.2" />
      <Rect x="21" y="50" width="56" height="11" rx="4" fill="url(#wood)" stroke={INK} strokeWidth="2.6" />
      <Rect x="25" y="61" width="8.5" height="26" rx="2" fill="#9A6233" stroke={INK} strokeWidth="2.2" />
      <Rect x="64.5" y="61" width="8.5" height="26" rx="2" fill="#9A6233" stroke={INK} strokeWidth="2.2" />
      <Path d="M25 74 L73 74" stroke="#9A6233" strokeWidth="4" strokeLinecap="round" />
      <Rect x="24" y="42" width="50" height="9" rx="4.5" fill={PINK} stroke={PINKD} strokeWidth="2" />
      {star5(49, 46.5, 2.8, '#FFFFFF')}
    </G>,
    {shadow: [49, 90, 26] }
  ),
  door: scene(
    <G>
      <Rect x="23" y="8" width="54" height="80" rx="3" fill="#9A6233" stroke={INK} strokeWidth="2.6" />
      <Rect x="28.5" y="13" width="19.5" height="70" rx="2" fill="url(#wood)" stroke={INK} strokeWidth="2" />
      <Rect x="52" y="13" width="19.5" height="70" rx="2" fill="url(#wood)" stroke={INK} strokeWidth="2" />
      <Rect x="32.5" y="20" width="11.5" height="20" rx="2" fill="none" stroke={INK} strokeWidth="1.8" />
      <Rect x="56" y="20" width="11.5" height="20" rx="2" fill="none" stroke={INK} strokeWidth="1.8" />
      <Rect x="32.5" y="50" width="11.5" height="24" rx="2" fill="none" stroke={INK} strokeWidth="1.8" />
      <Rect x="56" y="50" width="11.5" height="24" rx="2" fill="none" stroke={INK} strokeWidth="1.8" />
      <Circle cx="45.5" cy="47" r="3.6" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Circle cx="54.5" cy="47" r="3.6" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Path d="M31 16 L31 80" stroke="#FFFFFF" strokeWidth="2" opacity="0.3" strokeLinecap="round" />
      <G>
        <Circle cx="38" cy="30" r="7" fill="none" stroke={GREEND} strokeWidth="3.4" />
        <Circle cx="33" cy="25" r="1.6" fill={RED} />
        <Circle cx="43" cy="25" r="1.6" fill={RED} />
        <Circle cx="38" cy="37" r="1.6" fill={RED} />
        {star5(38, 30, 2.6, YEL)}
      </G>
    </G>,
    {shadow: [50, 90, 24] }
  ),
  window: scene(
    <G>
      <Rect x="17" y="12" width="66" height="66" rx="5" fill="#E4F6FF" stroke={INK} strokeWidth="2.8" />
      <Line x1="50" y1="12" x2="50" y2="78" stroke={INK} strokeWidth="3" />
      <Line x1="17" y1="45" x2="83" y2="45" stroke={INK} strokeWidth="3" />
      <Circle cx="33" cy="28" r="7.5" fill="url(#sunG)" stroke={AMBD} strokeWidth="2" />
      <Ellipse cx="66" cy="33" rx="9" ry="5" fill="#FFFFFF" />
      <Ellipse cx="60" cy="35" rx="6.5" ry="4" fill="#FFFFFF" />
      <Path d="M55 68 Q63 57 74 63 Q79 69 74 73 L57 73 Q52 72 55 68 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M22 70 Q30 62 38 68" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
      <Rect x="13" y="78" width="74" height="7.5" rx="3.5" fill="url(#wood)" stroke={INK} strokeWidth="2.2" />
      <G>
        <Path d="M19 78 L21 70 L29 70 L31 78 Z" fill={ORANGE} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <Path d="M25 70 Q21 64 17 65 M25 70 Q25 62 29 60 M25 70 Q29 65 33 66" fill="none" stroke={GREEND} strokeWidth="2.2" strokeLinecap="round" />
      </G>
    </G>,
    {blue: true, shadow: [50, 89, 30] }
  ),
  key: scene(
    <G>
      <Circle cx="29" cy="31" r="17.5" fill="none" stroke={AMB} strokeWidth="8.5" />
      <Circle cx="29" cy="31" r="17.5" fill="none" stroke={AMBD} strokeWidth="8.5" opacity="0.35" strokeDasharray="30 80" />
      <Path d="M41 43 L79 81 M63 65 L78 57 M71 73 L86 65" stroke={AMB} strokeWidth="8.5" strokeLinecap="round" />
      <Circle cx="29" cy="31" r="5" fill="#FFF9EC" stroke={INK} strokeWidth="2" />
      {spark(14, 64, 3.4)}
      {spark(88, 26, 3)}
      {spark(70, 88, 2.6)}
      <Path d="M29 48 L29 54" stroke={AMBD} strokeWidth="2" />
      <Path d="M29 62 C24 57 20 60 21 64 C22 67 26 69 29 71 C32 69 36 67 37 64 C38 60 34 57 29 62 Z" fill={RED} stroke={REDD} strokeWidth="1.6" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  umbrella: scene(
    <G>
      <Path d="M28 10 L24 23 M50 6 L49 19 M72 10 L75 23" stroke={BLUE} strokeWidth="4.2" strokeLinecap="round" />
      <Path d="M10 55 Q16 18 50 16 Q84 18 90 55 Q77 43 63.5 55 Q50 43 36.5 55 Q23 43 10 55 Z" fill={RED} stroke={REDD} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 16 L50 55 M30 22 Q35 39 36.5 55 M70 22 Q65 39 63.5 55" fill="none" stroke={REDD} strokeWidth="2.4" />
      <Ellipse cx="34" cy="28" rx="8" ry="4" fill="#FFFFFF" opacity="0.4" transform="rotate(-22 34 28)" />
      <Path d="M50 55 L50 79 Q50 90 38 88" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />
      <Circle cx="50" cy="14" r="3" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Path d="M16 70 L13 79 M84 70 L87 79" stroke={BLUE} strokeWidth="3.6" strokeLinecap="round" />
      <G fill="#FFFFFF" opacity="0.85">
        <Circle cx="30" cy="38" r="3" />
        <Circle cx="50" cy="30" r="3.4" />
        <Circle cx="70" cy="38" r="3" />
        <Circle cx="40" cy="46" r="2.6" />
        <Circle cx="60" cy="46" r="2.6" />
      </G>
    </G>,
    {blue: true, shadow: [50, 90, 28] }
  ),

  // ---------- Hành động ----------
  eat: scene(
    <G>
      {kid({
        x: 38, s: 0.94, shirt: AMB, pants: '#5E8FD8', shoes: RED, scarf: true,
        arms: <Path d="M62 48 Q74 50 79 58" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />,
        face: 'open',
      })}
      <Path d="M56 64 Q74 57 90 64 L85 79 Q71 86 58 79 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M62 62 Q66 54 72 60 Q78 53 84 62 Q73 66 62 62 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Line x1="68" y1="32" x2="80" y2="58" stroke={INKD} strokeWidth="3.6" strokeLinecap="round" />
      <Line x1="78" y1="30" x2="86" y2="56" stroke={INKD} strokeWidth="3.6" strokeLinecap="round" />
      <Path d="M56 44 Q52 37 56 30" fill="none" stroke="#C3D9E8" strokeWidth="2.8" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 28] }
  ),
  drink: scene(
    <G>
      {kid({
        x: 38, s: 0.94, shirt: BLUE, pants: '#8A6A45', shoes: '#FFFFFF', scarf: true,
        arms: <Path d="M62 48 Q72 44 76 36" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />,
        face: 'o',
      })}
      <Path d="M57 24 L79 24 L75 48 L61 48 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M59.5 31 L76.5 31 L75 48 L61 48 Z" fill={BLUE} />
      <Ellipse cx="68" cy="31" rx="8.5" ry="2.2" fill="#E4F6FF" />
      <Line x1="73" y1="10" x2="69" y2="26" stroke={RED} strokeWidth="4.2" strokeLinecap="round" />
      <Circle cx="65" cy="38" r="2" fill="#FFFFFF" opacity="0.7" />
      <Circle cx="70" cy="43" r="1.5" fill="#FFFFFF" opacity="0.7" />
    </G>,
    {shadow: [48, 88, 26] }
  ),
  look: scene(
    <G>
      {kid({
        shirt: GREEN, pants: '#5E8FD8', shoes: '#FFFFFF', scarf: true,
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q74 38 68 24" />
            <Path d="M38 50 Q31 58 30 66" />
          </G>
        ),
        extra: (
          <G>
            <Path d="M34 24 L66 24" stroke={SKIN} strokeWidth="7" strokeLinecap="round" />
            <Path d="M34 24 L66 24" stroke={INK} strokeWidth="7" strokeLinecap="round" opacity="0.18" transform="translate(0 1.4)" />
          </G>
        ),
      })}
      <Circle cx="86" cy="16" r="6.5" fill="url(#sunG)" stroke={AMBD} strokeWidth="2" />
      <Path d="M70 34 L84 30 M72 42 L84 40" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      {spark(14, 16, 3)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  listen: scene(
    <G>
      <Path d="M35 22 Q72 11 76 46 Q79 79 52 87 Q34 92 31 69 Q28 49 45 44 Q60 40 53 29" fill={SKIN} stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      <Path d="M43 61 Q52 58 54 47" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" opacity="0.6" />
      <Ellipse cx="43" cy="33" rx="6" ry="10" fill="#FFE2C0" opacity="0.7" transform="rotate(-16 43 33)" />
      <Path d="M84 34 Q91 48 84 62 M91 26 Q102 48 91 70" fill="none" stroke={AMB} strokeWidth="4" strokeLinecap="round" />
      <Path d="M14 24 L14 39 M14 24 Q21 20 25 24 L25 37" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <Circle cx="11" cy="41" r="4.2" fill={INK} />
      <Circle cx="22" cy="39" r="4.2" fill={INK} />
      {star5(52, 85, 3.6, YEL)}
    </G>,
    {shadow: [52, 90, 20] }
  ),
  speak: scene(
    <G>
      {kid({
        x: 32, s: 0.94, shirt: AMB, pants: '#5E8FD8', shoes: RED, scarf: true,
        arms: armsDown(), face: 'open',
      })}
      <Path d="M52 18 L90 18 L90 50 L65 50 L54 63 L54 50 L52 50 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="62" cy="34" r="3.6" fill={INK} />
      <Circle cx="71" cy="34" r="3.6" fill={INK} />
      <Circle cx="80" cy="34" r="3.6" fill={INK} />
      {sigStar(86, 23, 3.2)}
    </G>,
    {shadow: [44, 88, 26] }
  ),
  write: scene(
    <G>
      <Rect x="14" y="12" width="52" height="72" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="14" y="12" width="52" height="12" rx="5" fill={PINK} opacity="0.7" />
      <Path d="M24 36 L56 36 M24 49 L56 49" stroke="#C3D9E8" strokeWidth="4" strokeLinecap="round" />
      <Path d="M24 62 Q32 57 38 62 Q44 67 50 62" fill="none" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Polygon points="72,28 88,44 56,76 48,78 50,70" fill={AMB} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Polygon points="48,78 50,70 56,76" fill={INKD} />
      <Path d="M66 34 L80 48" stroke={INK} strokeWidth="2.4" />
      <Circle cx="62" cy="58" r="8" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M57 54 Q62 50 67 54" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
      {spark(88, 18, 3)}
      {sigStar(60, 18, 3.6)}
    </G>,
    {shadow: [44, 88, 28] }
  ),
  read: scene(
    <G>
      {kid({
        x: 50, s: 0.9, shirt: '#9E7BD8', pants: '#5E8FD8', shoes: '#FFFFFF',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 48 Q27 54 24 64" />
            <Path d="M62 48 Q73 54 76 64" />
          </G>
        ),
        extra: (
          <G fill="none" stroke={INKD} strokeWidth="1.9">
            <Circle cx="44.4" cy="30" r="4.6" />
            <Circle cx="55.6" cy="30" r="4.6" />
            <Line x1="49" y1="29" x2="51" y2="29" />
          </G>
        ),
      })}
      <Path d="M50 58 Q32 48 14 54 L14 86 Q32 80 50 90 Q68 80 86 86 L86 54 Q68 48 50 58 Z" fill="#FFF6E0" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Line x1="50" y1="58" x2="50" y2="90" stroke={INK} strokeWidth="2.4" />
      <Path d="M22 65 L42 61 M22 74 L42 70 M58 61 L78 65 M58 70 L78 74" stroke="#C3D9E8" strokeWidth="3" strokeLinecap="round" />
      {star5(50, 80, 3.2, YEL)}
    </G>,
    {shadow: [50, 92, 30] }
  ),
  walk: scene(
    <G>
      {/* chân bước đi: một chân trước, một chân sau */}
      <Path d="M46 58 L34 71 L31 84" fill="none" stroke="#5E8FD8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M46 58 L58 67 L65 81" fill="none" stroke="#5E8FD8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <Ellipse cx="29" cy="85" rx="6.5" ry="3.6" fill={RED} stroke={INK} strokeWidth="2" />
      <Ellipse cx="67" cy="83" rx="6.5" ry="3.6" fill={RED} stroke={INK} strokeWidth="2" />
      {/* thân áo */}
      <Path d="M36 62 Q34 40 50 38 Q66 40 64 62 Q50 66 36 62 Z" fill={AMB} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* tay vung ngược chiều chân */}
      <Path d="M38 44 Q30 52 29 60 M62 44 Q69 48 71 55" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
      {/* đầu */}
      <Circle cx="50" cy="24" r="14.5" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M36 21 Q37 8 50 8 Q63 8 64 21 Q59 13 50 13 Q41 13 36 21 Z" fill={HAIR} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {eyes(50, 25, 5.2, false)}
      {blush(50, 30, 9)}
      <Path d="M46.5 31.5 Q50 34.5 53.5 31.5" fill="none" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
      <Path d="M8 88 L92 88" stroke={INK} strokeWidth="2.6" strokeLinecap="round" opacity="0.45" />
      <Path d="M12 76 L22 76 M76 72 L86 72" stroke="#C3D9E8" strokeWidth="3" strokeLinecap="round" />
      <Path d="M40 39 Q50 43 60 39 L60 44 Q50 48 40 44 Z" fill={ORANGE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M42 42 Q32 46 26 42 Q34 38 42 38 Z" fill={ORANGE} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {star5(50, 41.5, 2.4, YEL)}
    </G>,
    {ground: false, shadow: [48, 90, 26] }
  ),
  run: scene(
    <G>
      {/* chân chạy */}
      <Path d="M48 56 L28 50 L14 60" fill="none" stroke="#5E8FD8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M48 56 L64 66 L80 80" fill="none" stroke="#5E8FD8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <Ellipse cx="12" cy="62" rx="6.5" ry="3.6" fill={AMB} stroke={INK} strokeWidth="2" transform="rotate(-18 12 62)" />
      <Ellipse cx="82" cy="82" rx="6.5" ry="3.6" fill={AMB} stroke={INK} strokeWidth="2" />
      {/* thân áo nghiêng về trước */}
      <Path d="M38 60 Q40 36 58 34 Q70 38 64 58 Q50 64 38 60 Z" fill={RED} stroke={REDD} strokeWidth="2.4" strokeLinejoin="round" />
      {/* tay co */}
      <Path d="M56 40 Q68 44 72 52 M44 42 Q34 48 32 56" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
      {/* đầu */}
      <Circle cx="58" cy="21" r="14.5" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M44 18 Q45 5 58 5 Q71 5 72 18 Q67 10 58 10 Q49 10 44 18 Z" fill={HAIR} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {eyes(58, 22, 5.2, false)}
      {blush(58, 27, 9)}
      <Ellipse cx="58" cy="29" rx="2.6" ry="3.2" fill="#96332A" stroke={INK} strokeWidth="1.3" />
      <Path d="M4 30 L20 30 M2 44 L16 44 M6 58 L18 58" stroke={AMB} strokeWidth="4" strokeLinecap="round" />
      <Path d="M48 35 Q58 39 68 35 L68 40 Q58 44 48 40 Z" fill={ORANGE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M50 38 Q38 40 30 34 Q40 32 50 32 Z" fill={ORANGE} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {star5(58, 37.5, 2.4, YEL)}
      <Path d="M8 88 L92 88" stroke={INK} strokeWidth="2.6" strokeLinecap="round" opacity="0.45" />
    </G>,
    {ground: false, shadow: [48, 90, 26] }
  ),
  sleep: scene(
    <G>
      <Path d="M73 8 Q48 19 48 40 Q48 59 71 65 Q57 55 57 38 Q57 21 73 8 Z" fill={YEL} stroke={AMBD} strokeWidth="2.4" strokeLinejoin="round" />
      <SvgText x="77" y="27" fontSize="17" fontWeight="bold" fill="#FFECA6">Z</SvgText>
      <SvgText x="85" y="16" fontSize="12" fontWeight="bold" fill="#FFECA6">Z</SvgText>
      <Rect x="10" y="62" width="78" height="13" rx="5" fill="url(#wood)" stroke={INK} strokeWidth="2.4" />
      <Rect x="10" y="44" width="11" height="34" rx="3.5" fill="#9A6233" stroke={INK} strokeWidth="2.4" />
      <Rect x="19" y="52" width="26" height="13" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Circle cx="32" cy="57" r="8.5" fill={SKIN} stroke={INK} strokeWidth="2" />
      <Path d="M24 53 Q32 45 40 53 L40 49 Q32 43 24 49 Z" fill={HAIR} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M28 57 Q30 55 32 57 M34 57 Q36 55 38 57" fill="none" stroke={INKD} strokeWidth="1.7" strokeLinecap="round" />
      <Ellipse cx="26" cy="61" rx="2.4" ry="1.5" fill={BLUSH} opacity="0.85" />
      <Path d="M40 57 Q63 50 86 59 L86 75 L40 75 Z" fill={BLUE} stroke={BLUED} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M46 64 Q57 59 66 64 M69 62 Q77 59 83 63" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
      <Circle cx="58" cy="67" r="2" fill="#FFFFFF" opacity="0.7" />
      <Circle cx="74" cy="68" r="1.6" fill="#FFFFFF" opacity="0.7" />
      <G>
        <Circle cx="79" cy="58" r="4.5" fill="#C08A48" stroke={INK} strokeWidth="1.6" />
        <Circle cx="75.5" cy="54" r="2" fill="#C08A48" stroke={INK} strokeWidth="1.2" />
        <Circle cx="82.5" cy="54" r="2" fill="#C08A48" stroke={INK} strokeWidth="1.2" />
        <Ellipse cx="79" cy="65" rx="4.5" ry="4" fill="#C08A48" stroke={INK} strokeWidth="1.6" />
        <Circle cx="77.5" cy="57.5" r="0.7" fill={INKD} />
        <Circle cx="80.5" cy="57.5" r="0.7" fill={INKD} />
      </G>
    </G>,
    {night: true, shadow: [48, 82, 34] }
  ),

  // ---------- Thời gian ----------
  today: scene(
    <G>
      <Rect x="22" y="18" width="56" height="58" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M22 27 Q22 18 31 18 L69 18 Q78 18 78 27 L78 34 L22 34 Z" fill={RED} stroke={REDD} strokeWidth="2" strokeLinejoin="round" />
      <Rect x="34" y="12" width="6" height="14" rx="3" fill={INKD} />
      <Rect x="60" y="12" width="6" height="14" rx="3" fill={INKD} />
      <Circle cx="50" cy="56" r="13" fill="url(#sunG)" stroke={AMBD} strokeWidth="2.4" />
      <Circle cx="50" cy="56" r="18.5" fill="none" stroke={RED} strokeWidth="3.4" />
      <Circle cx="33" cy="45" r="2.4" fill={GRAY} />
      <Circle cx="67" cy="45" r="2.4" fill={GRAY} />
      <Circle cx="33" cy="68" r="2.4" fill={GRAY} />
      <Circle cx="67" cy="68" r="2.4" fill={GRAY} />
      {sigStar(82, 80, 4)}
    </G>,
    {shadow: [50, 82, 28] }
  ),
  tomorrow: scene(
    <G>
      <Rect x="30" y="20" width="48" height="52" rx="8" fill="#F3E7CF" stroke={INK} strokeWidth="2.2" transform="rotate(6 54 46)" />
      <Rect x="16" y="18" width="52" height="56" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M16 27 Q16 18 25 18 L59 18 Q68 18 68 27 L68 33 L16 33 Z" fill={BLUE} stroke={BLUED} strokeWidth="2" strokeLinejoin="round" />
      <Rect x="27" y="12" width="6" height="13" rx="3" fill={INKD} />
      <Rect x="51" y="12" width="6" height="13" rx="3" fill={INKD} />
      <Path d="M30 60 A12 12 0 0 1 54 60 Z" fill="url(#sunG)" stroke={AMBD} strokeWidth="2.2" strokeLinejoin="round" />
      <Line x1="24" y1="60" x2="60" y2="60" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M42 40 L42 34 M31 44 L27 39 M53 44 L57 39" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M72 46 L86 46 M80 39 L87 46 L80 53" fill="none" stroke={REDD} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [48, 80, 30] }
  ),
  yesterday: scene(
    <G>
      <Rect x="22" y="18" width="56" height="58" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M22 27 Q22 18 31 18 L69 18 Q78 18 78 27 L78 34 L22 34 Z" fill={PURPLE} stroke="#8A6FD0" strokeWidth="2" strokeLinejoin="round" />
      <Rect x="34" y="12" width="6" height="14" rx="3" fill={INKD} />
      <Rect x="60" y="12" width="6" height="14" rx="3" fill={INKD} />
      <Path d="M36 66 A14 14 0 0 1 64 66 Z" fill="#FF9E45" stroke={AMBD} strokeWidth="2.4" strokeLinejoin="round" />
      <Line x1="28" y1="66" x2="72" y2="66" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M50 42 L50 48 M36 46 L33 51 M64 46 L67 51" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M28 46 L14 46 M20 39 L13 46 L20 53" fill="none" stroke={REDD} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="33" cy="42" r="2.2" fill={GRAY} />
      <Circle cx="67" cy="42" r="2.2" fill={GRAY} />
      {sigStar(84, 80, 4)}
    </G>,
    {shadow: [50, 82, 28] }
  ),
  morning: scene(
    <G>
      <Path d="M28 66 A22 22 0 0 1 72 66 Z" fill="url(#sunG)" stroke={AMBD} strokeWidth="2.6" strokeLinejoin="round" />
      <Ellipse cx="41" cy="52" rx="6" ry="4" fill="#FFFFFF" opacity="0.5" transform="rotate(-20 41 52)" />
      <Path d="M50 34 L50 26 M33 40 L27 34 M67 40 L73 34 M24 52 L16 50 M76 52 L84 50" stroke={AMBD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M14 66 Q50 58 86 66 L86 72 L14 72 Z" fill="#84DE82" stroke={GREEND} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M20 30 Q24 26 28 30 M72 24 Q76 20 80 24" fill="none" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
      {miniFlower(26, 78)}
      {miniFlower(74, 79, '#FFFFFF')}
    </G>,
    {shadow: [50, 84, 30] }
  ),
  evening: scene(
    <G>
      <Path d="M74 10 Q58 18 58 32 Q58 44 72 48 Q62 40 62 28 Q62 17 74 10 Z" fill={YEL} stroke={AMBD} strokeWidth="2" strokeLinejoin="round" />
      <Rect x="24" y="48" width="44" height="32" rx="3" fill="#FFF3D6" stroke={INK} strokeWidth="2.4" />
      <Path d="M18 50 L46 32 L74 50 Z" fill={REDD} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Rect x="42" y="62" width="10" height="18" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Rect x="29" y="56" width="9" height="9" rx="1.5" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Rect x="55" y="56" width="9" height="9" rx="1.5" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Line x1="33.5" y1="56" x2="33.5" y2="65" stroke={INK} strokeWidth="1.2" />
      <Line x1="59.5" y1="56" x2="59.5" y2="65" stroke={INK} strokeWidth="1.2" />
      {spark(16, 24, 3, '#FFECA6')}
      {spark(88, 52, 2.6, '#FFECA6')}
    </G>,
    {night: true, shadow: [46, 84, 30] }
  ),
  nowClock: scene(
    <G>
      <Circle cx="50" cy="52" r="30" fill="#FFFFFF" stroke={AMB} strokeWidth="5" />
      <Circle cx="50" cy="52" r="30" fill="none" stroke={INK} strokeWidth="1.6" opacity="0.35" />
      <Circle cx="50" cy="29" r="2.2" fill={INKD} />
      <Circle cx="73" cy="52" r="2.2" fill={INKD} />
      <Circle cx="50" cy="75" r="2.2" fill={INKD} />
      <Circle cx="27" cy="52" r="2.2" fill={INKD} />
      <Line x1="50" y1="52" x2="50" y2="36" stroke={INKD} strokeWidth="4" strokeLinecap="round" />
      <Line x1="50" y1="52" x2="63" y2="58" stroke={INKD} strokeWidth="4" strokeLinecap="round" />
      <Line x1="50" y1="52" x2="40" y2="40" stroke={RED} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="50" cy="52" r="3.4" fill={RED} stroke="#FFFFFF" strokeWidth="1.4" />
      {spark(16, 20, 4)}
      {spark(85, 18, 3.4)}
      {spark(88, 74, 3)}
      {sigStar(14, 72, 4)}
    </G>,
    {shadow: [50, 86, 26] }
  ),
  yearCal: scene(
    <G>
      <Rect x="20" y="16" width="60" height="62" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M20 25 Q20 16 29 16 L71 16 Q80 16 80 25 L80 32 L20 32 Z" fill={GREEN} stroke={GREEND} strokeWidth="2" strokeLinejoin="round" />
      <Rect x="32" y="10" width="6" height="13" rx="3" fill={INKD} />
      <Rect x="62" y="10" width="6" height="13" rx="3" fill={INKD} />
      <Path d="M50 70 L50 44" stroke={AMBD} strokeWidth="3" strokeLinecap="round" />
      <Ellipse cx="43" cy="48" rx="4" ry="6.5" fill={YEL} stroke={AMBD} strokeWidth="1.8" transform="rotate(-24 43 48)" />
      <Ellipse cx="57" cy="48" rx="4" ry="6.5" fill={YEL} stroke={AMBD} strokeWidth="1.8" transform="rotate(24 57 48)" />
      <Ellipse cx="44" cy="57" rx="4" ry="6.5" fill={YEL} stroke={AMBD} strokeWidth="1.8" transform="rotate(-24 44 57)" />
      <Ellipse cx="56" cy="57" rx="4" ry="6.5" fill={YEL} stroke={AMBD} strokeWidth="1.8" transform="rotate(24 56 57)" />
      <Ellipse cx="50" cy="41" rx="4" ry="7" fill={YEL} stroke={AMBD} strokeWidth="1.8" />
      <Path d="M50 70 Q40 64 36 70 M50 70 Q60 64 64 70" fill="none" stroke={GREEND} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 82, 28] }
  ),
  monthCal: scene(
    <G>
      <Rect x="20" y="16" width="60" height="62" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M20 25 Q20 16 29 16 L71 16 Q80 16 80 25 L80 32 L20 32 Z" fill={PURPLE} stroke="#8A6FD0" strokeWidth="2" strokeLinejoin="round" />
      <Rect x="32" y="10" width="6" height="13" rx="3" fill={INKD} />
      <Rect x="62" y="10" width="6" height="13" rx="3" fill={INKD} />
      <Path d="M62 40 Q46 46 46 58 Q46 68 60 71 Q52 64 52 56 Q52 47 62 40 Z" fill={YEL} stroke={AMBD} strokeWidth="2.2" strokeLinejoin="round" />
      {star5(66, 46, 3.6, AMB)}
      <Circle cx="36" cy="66" r="2.2" fill={GRAY} />
      <Circle cx="66" cy="66" r="2.2" fill={GRAY} />
    </G>,
    {shadow: [50, 82, 28] }
  ),
  weekCal: scene(
    <G>
      <Rect x="14" y="18" width="72" height="56" rx="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M14 27 Q14 18 23 18 L77 18 Q86 18 86 27 L86 33 L14 33 Z" fill={BLUE} stroke={BLUED} strokeWidth="2" strokeLinejoin="round" />
      <Rect x="26" y="12" width="6" height="13" rx="3" fill={INKD} />
      <Rect x="68" y="12" width="6" height="13" rx="3" fill={INKD} />
      {[0, 1, 2, 3].map((i) => (
        <Rect key={'a' + i} x={20 + i * 16} y="40" width="12" height="12" rx="3" fill="#EFF6FF" stroke={GRAY} strokeWidth="1.6" />
      ))}
      {[0, 1, 2].map((i) => (
        <Rect key={'b' + i} x={20 + i * 16} y="56" width="12" height="12" rx="3" fill="#EFF6FF" stroke={GRAY} strokeWidth="1.6" />
      ))}
      <Rect x="68" y="56" width="12" height="12" rx="3" fill="#FFF3D6" stroke={AMBD} strokeWidth="1.8" />
      {star5(74, 62, 4, AMB)}
      <Circle cx="26" cy="46" r="1.8" fill={BLUED} />
      <Circle cx="42" cy="46" r="1.8" fill={BLUED} />
      <Circle cx="58" cy="46" r="1.8" fill={BLUED} />
    </G>,
    {shadow: [50, 80, 32] }
  ),
  clock: scene(
    <G>
      <Ellipse cx="28" cy="20" rx="9" ry="6" fill={AMB} stroke={INK} strokeWidth="2.2" transform="rotate(-30 28 20)" />
      <Ellipse cx="72" cy="20" rx="9" ry="6" fill={AMB} stroke={INK} strokeWidth="2.2" transform="rotate(30 72 20)" />
      <Circle cx="50" cy="54" r="29" fill="#FFFFFF" stroke={REDD} strokeWidth="5" />
      <Circle cx="50" cy="31" r="2.2" fill={INKD} />
      <Circle cx="73" cy="54" r="2.2" fill={INKD} />
      <Circle cx="50" cy="77" r="2.2" fill={INKD} />
      <Circle cx="27" cy="54" r="2.2" fill={INKD} />
      <Line x1="50" y1="54" x2="50" y2="38" stroke={INKD} strokeWidth="4.4" strokeLinecap="round" />
      <Line x1="50" y1="54" x2="66" y2="54" stroke={INKD} strokeWidth="4.4" strokeLinecap="round" />
      <Circle cx="50" cy="54" r="3.6" fill={REDD} stroke="#FFFFFF" strokeWidth="1.4" />
      <Path d="M34 80 L30 88 M66 80 L70 88" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      {sigStar(84, 44, 4)}
    </G>,
    {shadow: [50, 90, 26] }
  ),

  // ---------- Trường học ----------
  teacher: scene(
    <G>
      <Rect x="8" y="10" width="84" height="52" rx="6" fill="#3E7C59" stroke={INK} strokeWidth="2.4" />
      <Path d="M16 24 L44 24 M16 34 L38 34 M16 44 L48 44" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
      <Rect x="66" y="56" width="14" height="4" rx="2" fill="#FFFFFF" opacity="0.9" />
      {kid({
        shirt: '#33608F', pants: '#5A4736', shoes: INKD, x: 50, s: 0.92,
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q31 58 30 66" />
            <Path d="M62 48 Q72 40 76 30" />
          </G>
        ),
        extra: (
          <G>
            <Rect x="37.5" y="25" width="10" height="9" rx="3.5" fill="none" stroke={INKD} strokeWidth="2" />
            <Rect x="52.5" y="25" width="10" height="9" rx="3.5" fill="none" stroke={INKD} strokeWidth="2" />
            <Line x1="47.5" y1="28" x2="52.5" y2="28" stroke={INKD} strokeWidth="2" />
            <Line x1="76" y1="30" x2="88" y2="16" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
            {star5(50, 52, 2.8, YEL)}
          </G>
        ),
      })}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  student: scene(
    kid({
      shirt: GREEN, pants: '#5E8FD8', shoes: '#FFFFFF', hair: 'cap', capC: REDD, scarf: true,
      arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M38 50 Q34 58 36 64" />
          <Path d="M62 50 Q66 58 64 64" />
        </G>
      ),
      extra: (
        <G>
          <Rect x="27" y="44" width="9" height="20" rx="4" fill={PURPLE} stroke={INK} strokeWidth="2" />
          <Rect x="64" y="44" width="9" height="20" rx="4" fill={PURPLE} stroke={INK} strokeWidth="2" />
          <Path d="M36 58 L50 62 L64 58 L64 72 L50 76 L36 72 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <Line x1="50" y1="62" x2="50" y2="76" stroke={INK} strokeWidth="1.8" />
          <Path d="M40 64 L46 65.5 M54 65.5 L60 64 M40 68 L46 69.5 M54 69.5 L60 68" stroke={GRAY} strokeWidth="1.8" strokeLinecap="round" />
        </G>
      ),
    }),
    {shadow: [50, 88, 20] }
  ),
  school: scene(
    <G>
      <Line x1="50" y1="6" x2="50" y2="20" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M50 6 L64 10 L50 15 Z" fill={RED} stroke={REDD} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M14 34 L50 18 L86 34 Z" fill={REDD} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Rect x="20" y="34" width="60" height="46" rx="3" fill="#FFF3D6" stroke={INK} strokeWidth="2.4" />
      <Circle cx="50" cy="44" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Line x1="50" y1="44" x2="50" y2="40" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <Line x1="50" y1="44" x2="53.5" y2="44" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <Rect x="43" y="60" width="14" height="20" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Circle cx="54" cy="70" r="1.6" fill={INKD} />
      <Rect x="26" y="54" width="11" height="11" rx="2" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <Rect x="63" y="54" width="11" height="11" rx="2" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <Line x1="31.5" y1="54" x2="31.5" y2="65" stroke={INK} strokeWidth="1.2" />
      <Line x1="68.5" y1="54" x2="68.5" y2="65" stroke={INK} strokeWidth="1.2" />
      {sigStar(84, 68, 3.6)}
    </G>,
    {shadow: [50, 84, 34] }
  ),
  hanyu: scene(
    <G>
      <Path d="M14 18 Q14 12 22 12 L78 12 Q86 12 86 20 L86 52 Q86 60 78 60 L44 60 L30 74 L32 60 L22 60 Q14 60 14 52 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <G fill="none" stroke={INKD} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round">
        <Path d="M30 22 L34 28" />
        <Path d="M31 34 L35 40" />
        <Path d="M28 48 Q34 46 39 42" />
        <Path d="M44 24 L74 24 Q70 36 62 42" />
        <Path d="M62 24 Q58 42 44 50" />
        <Path d="M62 36 Q70 44 76 48" />
      </G>
      <Circle cx="24" cy="22" r="2" fill={AMB} />
      <Circle cx="76" cy="22" r="2" fill={AMB} />
      {sigStar(84, 78, 4.2)}
      {spark(14, 82, 3)}
    </G>,
    {shadow: [50, 82, 30] }
  ),
  vietnam: scene(
    <G>
      <Line x1="24" y1="10" x2="24" y2="88" stroke={INKD} strokeWidth="3.6" strokeLinecap="round" />
      <Circle cx="24" cy="9" r="3.4" fill={AMB} stroke={INK} strokeWidth="1.6" />
      <Path d="M24 14 Q52 8 84 16 L84 52 Q52 44 24 50 Z" fill="#E84536" stroke={REDD} strokeWidth="2.4" strokeLinejoin="round" />
      {star5(54, 31, 11, YEL)}
      <Path d="M24 84 L34 84 L29 78 Z" fill={INKD} />
    </G>,
    {shadow: [48, 90, 28] }
  ),
  china: scene(
    <G>
      <Line x1="24" y1="10" x2="24" y2="88" stroke={INKD} strokeWidth="3.6" strokeLinecap="round" />
      <Circle cx="24" cy="9" r="3.4" fill={AMB} stroke={INK} strokeWidth="1.6" />
      <Path d="M24 14 Q52 8 84 16 L84 52 Q52 44 24 50 Z" fill="#E84536" stroke={REDD} strokeWidth="2.4" strokeLinejoin="round" />
      {star5(38, 28, 7, YEL)}
      {star5(52, 20, 3.2, YEL)}
      {star5(57, 27, 3.2, YEL)}
      {star5(57, 36, 3.2, YEL)}
      {star5(52, 43, 3.2, YEL)}
      <Path d="M24 84 L34 84 L29 78 Z" fill={INKD} />
    </G>,
    {shadow: [48, 90, 28] }
  ),
  lesson: scene(
    <G>
      <Path d="M50 30 Q34 22 18 28 L18 72 Q34 66 50 74 Q66 66 82 72 L82 28 Q66 22 50 30 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Line x1="50" y1="30" x2="50" y2="74" stroke={INK} strokeWidth="2" />
      <Path d="M25 38 Q35 34 44 37 M25 48 Q35 44 44 47 M25 58 Q35 54 44 57" fill="none" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M56 37 Q65 34 75 38 M56 47 Q65 44 75 48 M56 57 Q65 54 75 58" fill="none" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M18 28 Q34 22 50 30 Q66 22 82 28 L82 22 Q66 16 50 24 Q34 16 18 22 Z" fill={BLUE} stroke={BLUED} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="76" cy="72" r="11" fill="#FFFFFF" stroke={AMB} strokeWidth="3.4" />
      <Line x1="76" y1="72" x2="76" y2="65" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Line x1="76" y1="72" x2="81" y2="74" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="76" cy="72" r="1.8" fill={REDD} />
    </G>,
    {shadow: [50, 82, 32] }
  ),
  homework: scene(
    <G>
      <Rect x="24" y="14" width="48" height="62" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M32 28 L64 28 M32 38 L64 38 M32 48 L56 48" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="58" cy="62" r="9" fill={GREEN} stroke={GREEND} strokeWidth="2.2" />
      <Path d="M53 62 L57 66 L64 57" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M66 78 L86 58 L92 64 L72 84 L62 86 Z" fill={YEL} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M66 78 L72 84 L62 86 Z" fill={SKIN} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M86 58 L92 64 L88 68 L82 62 Z" fill={PINK} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {sigStar(20, 20, 4)}
    </G>,
    {shadow: [50, 82, 28] }
  ),
  question: scene(
    <G>
      <Path d="M14 18 Q14 12 22 12 L78 12 Q86 12 86 20 L86 52 Q86 60 78 60 L44 60 L30 74 L32 60 L22 60 Q14 60 14 52 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <SvgText x="50" y="52" fontSize="42" fontWeight="bold" fill={AMBD} textAnchor="middle">?</SvgText>
      {spark(16, 84, 3.2)}
      {spark(86, 80, 2.8)}
      {sigStar(88, 30, 3.6)}
    </G>,
    {shadow: [50, 82, 30] }
  ),
  exam: scene(
    <G>
      <Rect x="24" y="12" width="48" height="64" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M32 24 L64 24 M32 33 L64 33 M32 42 L56 42" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="56" cy="60" r="13" fill="none" stroke={REDD} strokeWidth="3.2" />
      <SvgText x="56" y="67" fontSize="17" fontWeight="bold" fill={REDD} textAnchor="middle">A+</SvgText>
      <Path d="M66 78 L86 58 L92 64 L72 84 L62 86 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M66 78 L72 84 L62 86 Z" fill={SKIN} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M86 58 L92 64 L88 68 L82 62 Z" fill={PINK} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {sigStar(18, 18, 4)}
    </G>,
    {shadow: [50, 82, 28] }
  ),

  // ---------- Giao thông (mới v1.13) ----------
  car: scene(
    <G>
      <Path d="M14 66 Q12 52 26 50 L34 36 Q36 32 42 32 L62 32 Q68 32 72 38 L78 50 Q88 52 87 62 Q87 68 80 68 L20 68 Q14 68 14 66 Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M38 48 L44 37 L58 37 L58 48 Z M62 48 L62 37 L68 37 L74 48 Z" fill="#CDEFFB" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="30" cy="68" r="8" fill={INKD} stroke={INK} strokeWidth="2.2" />
      <Circle cx="70" cy="68" r="8" fill={INKD} stroke={INK} strokeWidth="2.2" />
      <Circle cx="30" cy="68" r="3.4" fill={GRAY} />
      <Circle cx="70" cy="68" r="3.4" fill={GRAY} />
      <Ellipse cx="83" cy="57" rx="3.4" ry="2.6" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Path d="M16 78 L84 78" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="6 5" />
      {sigStar(50, 56, 4)}
      {spark(18, 24, 3)}
      {spark(84, 20, 2.6)}
    </G>,
    {shadow: [50, 80, 32] }
  ),
  bicycle: scene(
    <G fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <Circle cx="28" cy="70" r="13" stroke={BLUED} strokeWidth="3.4" />
      <Circle cx="74" cy="70" r="13" stroke={BLUED} strokeWidth="3.4" />
      <Path d="M28 70 L46 48 L66 48 L74 70 M46 48 L52 70 L28 70 M52 70 L66 48" stroke={REDD} strokeWidth="3.4" />
      <Path d="M40 44 L52 44" stroke={INK} strokeWidth="3.4" />
      <Path d="M66 48 L70 38 M64 36 L76 38" stroke={INK} strokeWidth="3.2" />
    </G>,
    {shadow: [50, 86, 30] }
  ),
  bus: scene(
    <G>
      <Rect x="12" y="28" width="76" height="38" rx="8" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Rect x="18" y="35" width="13" height="11" rx="2.5" fill="#CDEFFB" stroke={INK} strokeWidth="1.8" />
      <Rect x="35" y="35" width="13" height="11" rx="2.5" fill="#CDEFFB" stroke={INK} strokeWidth="1.8" />
      <Rect x="52" y="35" width="13" height="11" rx="2.5" fill="#CDEFFB" stroke={INK} strokeWidth="1.8" />
      <Rect x="69" y="35" width="13" height="11" rx="2.5" fill="#CDEFFB" stroke={INK} strokeWidth="1.8" />
      <Path d="M12 54 L88 54" stroke={INK} strokeWidth="2.2" />
      <Rect x="74" y="56" width="8" height="10" rx="1.5" fill={BLUED} stroke={INK} strokeWidth="1.8" />
      <Circle cx="28" cy="68" r="7.5" fill={INKD} stroke={INK} strokeWidth="2.2" />
      <Circle cx="68" cy="68" r="7.5" fill={INKD} stroke={INK} strokeWidth="2.2" />
      <Circle cx="28" cy="68" r="3" fill={GRAY} />
      <Circle cx="68" cy="68" r="3" fill={GRAY} />
      <Ellipse cx="16" cy="60" rx="2.6" ry="2" fill={YEL} stroke={INK} strokeWidth="1.4" />
      {sigStar(46, 60, 3.6)}
      {spark(20, 16, 3)}
    </G>,
    {shadow: [50, 78, 34] }
  ),
  airplane: scene(
    <G>
      <Path d="M12 58 Q30 44 58 42 L84 40 Q92 40 90 48 Q88 56 76 58 L30 62 Q16 63 12 58 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M44 56 L30 76 Q28 80 34 79 L52 60 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M16 52 L10 36 Q9 32 14 34 L26 44 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="76" cy="49" r="2.4" fill={BLUED} />
      <Circle cx="66" cy="50" r="2.4" fill={BLUED} />
      <Circle cx="56" cy="51" r="2.4" fill={BLUED} />
      <Circle cx="46" cy="52" r="2.4" fill={BLUED} />
      <Path d="M82 44 Q86 46 85 50" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {cloud(22, 78, 0.8, 0.9)}
      {cloud(78, 80, 0.7, 0.9)}
      {sigStar(34, 54, 3.4)}
      {spark(88, 22, 3)}
    </G>,
    {shadow: [50, 86, 30] }
  ),
  train: scene(
    <G>
      <Rect x="10" y="42" width="34" height="24" rx="4" fill={GREEN} stroke={INK} strokeWidth="2.6" />
      <Rect x="48" y="42" width="42" height="24" rx="4" fill={AMB} stroke={INK} strokeWidth="2.6" />
      <Rect x="16" y="48" width="9" height="8" rx="2" fill="#CDEFFB" stroke={INK} strokeWidth="1.8" />
      <Rect x="29" y="48" width="9" height="8" rx="2" fill="#CDEFFB" stroke={INK} strokeWidth="1.8" />
      <Rect x="55" y="48" width="9" height="8" rx="2" fill="#CDEFFB" stroke={INK} strokeWidth="1.8" />
      <Rect x="68" y="48" width="9" height="8" rx="2" fill="#CDEFFB" stroke={INK} strokeWidth="1.8" />
      <Rect x="80" y="30" width="8" height="14" rx="2" fill={INKD} stroke={INK} strokeWidth="2" />
      <Circle cx="84" cy="24" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" opacity="0.95" />
      <Circle cx="76" cy="17" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" opacity="0.9" />
      <Circle cx="20" cy="70" r="6" fill={INKD} stroke={INK} strokeWidth="2" />
      <Circle cx="36" cy="70" r="6" fill={INKD} stroke={INK} strokeWidth="2" />
      <Circle cx="58" cy="70" r="6" fill={INKD} stroke={INK} strokeWidth="2" />
      <Circle cx="78" cy="70" r="6" fill={INKD} stroke={INK} strokeWidth="2" />
      <Path d="M8 78 L92 78 M14 74 L14 82 M28 74 L28 82 M42 74 L42 82 M56 74 L56 82 M70 74 L70 82 M84 74 L84 82" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {sigStar(66, 61, 3.4)}
    </G>,
    {shadow: [50, 84, 34] }
  ),
  boat: scene(
    <G>
      <Path d="M50 14 L50 58" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M53 18 L53 54 L74 54 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M47 26 L47 54 L30 54 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 14 L60 18 L50 22 Z" fill={YEL} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M18 60 L82 60 L74 76 Q50 82 26 76 Z" fill={WOOD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M14 84 Q22 79 30 84 Q38 89 46 84 Q54 79 62 84 Q70 89 78 84 Q84 80 88 84" fill="none" stroke={BLUED} strokeWidth="3" strokeLinecap="round" />
      {sigStar(50, 68, 3.6)}
      {spark(84, 20, 3)}
    </G>,
    {shadow: [50, 90, 30] }
  ),
  road: scene(
    <G>
      <Path d="M38 88 L47 40 Q49 30 44 22 L56 22 Q51 30 53 40 L62 88 Z" fill="#9AA5B1" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 84 L50 76 M50 68 L50 60 M50 52 L50 45 M50 38 L50 32" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <Path d="M70 30 L70 58" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M70 30 L86 34 L70 40 Z" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M16 62 Q24 54 32 62 M12 76 Q20 68 28 76" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
      {miniFlower(20, 44, PINKD)}
      {miniFlower(82, 66, AMB)}
      {sigStar(78, 36, 3)}
      {spark(16, 22, 3)}
    </G>,
    {shadow: [50, 90, 28] }
  ),
  bridge: scene(
    <G>
      <Path d="M8 62 Q50 34 92 62" fill="none" stroke={WOODD} strokeWidth="6" strokeLinecap="round" />
      <Path d="M8 62 L92 62" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M24 52 L24 62 M38 44 L38 62 M50 42 L50 62 M62 44 L62 62 M76 52 L76 62" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M14 74 Q22 69 30 74 Q38 79 46 74 Q54 69 62 74 Q70 79 78 74 Q84 70 88 74" fill="none" stroke={BLUED} strokeWidth="3" strokeLinecap="round" />
      <Path d="M20 84 Q28 79 36 84 Q44 89 52 84 Q60 79 68 84 Q76 89 84 84" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="30" r="6" fill={YEL} stroke={INK} strokeWidth="2" />
      {spark(16, 24, 3)}
      {spark(86, 22, 2.6)}
    </G>,
    {shadow: [50, 90, 30] }
  ),
  driver: scene(
    <G>
      {kid({
        shirt: BLUE, pants: '#5E8FD8', shoes: INKD, hair: 'cap', capC: BLUED, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="5.5" strokeLinecap="round">
            <Path d="M38 52 Q42 60 45 63" />
            <Path d="M62 52 Q58 60 55 63" />
          </G>
        ),
      })}
      <Circle cx="50" cy="66" r="11" fill="none" stroke={INKD} strokeWidth="3.4" />
      <Path d="M41 62 L59 62 M50 62 L50 75" stroke={INKD} strokeWidth="2.8" strokeLinecap="round" />
      <Circle cx="50" cy="66" r="3" fill={YEL} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  ticket: scene(
    <G>
      <Path d="M16 34 Q16 28 22 28 L78 28 Q84 28 84 34 L84 44 Q78 48 84 52 L84 62 Q84 68 78 68 L22 68 Q16 68 16 62 L16 52 Q22 48 16 44 Z" fill={YEL} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M62 30 L62 66" stroke={INK} strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
      {star5(38, 48, 9, AMB)}
      <Path d="M70 42 L78 42 M70 50 L78 50 M70 58 L78 58" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      {spark(14, 20, 3)}
      {spark(88, 22, 2.6)}
    </G>,
    {shadow: [50, 76, 30] }
  ),

  // ---------- Nghề nghiệp (mới v1.13) ----------
  doctor: scene(
    <G>
      {kid({
        shirt: '#FFFFFF', pants: '#5E8FD8', shoes: INKD, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="5.5" strokeLinecap="round">
            <Path d="M38 52 Q34 60 33 66" />
            <Path d="M62 52 Q68 58 70 62" />
          </G>
        ),
        extra: (
          <G>
            <Path d="M44 46 Q42 58 50 60 Q58 58 56 46" fill="none" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
            <Circle cx="50" cy="62" r="3.4" fill={GRAY} stroke={INK} strokeWidth="1.8" />
            <Path d="M59 50 L65 50 M62 47 L62 53" stroke={REDD} strokeWidth="2.6" strokeLinecap="round" />
          </G>
        ),
      })}
      <Rect x="66" y="60" width="16" height="12" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M74 63 L74 69 M71 66 L77 66" stroke={REDD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  nurse: scene(
    <G>
      {kid({
        shirt: PINK, pants: '#FFFFFF', shoes: RED, hair: 'girl', face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="5.5" strokeLinecap="round">
            <Path d="M38 52 Q44 58 48 59" />
            <Path d="M62 52 Q58 58 54 59" />
          </G>
        ),
        extra: (
          <G>
            <Path d="M42 14 L58 14 L56 8 Q50 5 44 8 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <Path d="M50 8.5 L50 13 M47.5 10.8 L52.5 10.8" stroke={REDD} strokeWidth="2" strokeLinecap="round" />
          </G>
        ),
      })}
      <Rect x="38" y="59" width="24" height="5" rx="2.5" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Rect x="46" y="50" width="7" height="9" rx="2" fill={BLUE} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  police: scene(
    <G>
      {kid({
        shirt: BLUED, pants: INKD, shoes: INKD, hair: 'cap', capC: INKD, face: 'smile',
        arms: armsDown(),
        extra: (
          <G>
            {star5(58, 54, 4, YEL)}
            <Path d="M40 63 L60 63" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
            <Rect x="47" y="61" width="6" height="4.4" rx="1.4" fill={YEL} stroke={INK} strokeWidth="1.4" />
          </G>
        ),
      })}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  farmer: scene(
    <G>
      {kid({
        shirt: GREEN, pants: '#8A6D4B', shoes: WOODD, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="5.5" strokeLinecap="round">
            <Path d="M38 52 Q42 58 46 60" />
            <Path d="M62 52 Q58 58 54 60" />
          </G>
        ),
        extra: (
          <G>
            <Path d="M30 22 L50 10 L70 22 Q50 28 30 22 Z" fill={YEL} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          </G>
        ),
      })}
      <G stroke={AMBD} strokeWidth="2.4" strokeLinecap="round">
        <Path d="M46 62 L50 76" />
        <Path d="M54 62 L50 76" />
        <Path d="M50 62 L50 76" />
      </G>
      <Ellipse cx="46" cy="58" rx="3" ry="5" fill={YEL} stroke={INK} strokeWidth="1.6" transform="rotate(-16 46 58)" />
      <Ellipse cx="54" cy="58" rx="3" ry="5" fill={YEL} stroke={INK} strokeWidth="1.6" transform="rotate(16 54 58)" />
      <Ellipse cx="50" cy="56" rx="3" ry="5.4" fill={YEL} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  worker: scene(
    <G>
      {kid({
        shirt: ORANGE, pants: '#5E8FD8', shoes: WOODD, face: 'smile',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="5.5" strokeLinecap="round">
            <Path d="M38 52 Q33 58 32 64" />
            <Path d="M62 52 Q70 56 72 60" />
          </G>
        ),
        extra: (
          <G>
            <Path d="M36 24 Q38 10 50 10 Q62 10 64 24 L68 24 L68 28 L32 28 L32 24 Z" fill={YEL} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <Path d="M42 52 L58 52 L58 66 L42 66 Z" fill="#FFFFFF" opacity="0.4" />
          </G>
        ),
      })}
      <Path d="M72 60 L82 72 M78 66 L86 62 L84 70 L76 72" fill="none" stroke={GRAY} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  cook: scene(
    <G>
      {kid({
        shirt: '#FFFFFF', pants: INKD, shoes: INKD, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="5.5" strokeLinecap="round">
            <Path d="M38 52 Q34 58 34 64" />
            <Path d="M62 52 Q68 56 69 60" />
          </G>
        ),
        extra: (
          <G>
            <Rect x="40" y="14" width="20" height="10" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <Circle cx="44" cy="12" r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <Circle cx="56" cy="12" r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <Path d="M46 50 L54 50 L56 64 L44 64 Z" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          </G>
        ),
      })}
      <Path d="M69 60 L78 72" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Ellipse cx="80" cy="74" rx="4.4" ry="3.4" fill={GRAY} stroke={INK} strokeWidth="1.8" transform="rotate(40 80 74)" />
      <Path d="M22 66 Q20 60 24 56 M28 66 Q26 60 30 56" fill="none" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  painter: scene(
    <G>
      {kid({
        shirt: PURPLE, pants: '#5E8FD8', shoes: RED, hair: 'girl', face: 'happy', x: 38, s: 0.92,
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="5.5" strokeLinecap="round">
            <Path d="M38 52 Q32 56 28 58" />
            <Path d="M62 52 Q70 50 76 46" />
          </G>
        ),
      })}
      <Path d="M66 84 L72 52 L78 84 M72 52 L72 40" stroke={WOODD} strokeWidth="3" strokeLinecap="round" fill="none" />
      <Rect x="60" y="24" width="26" height="22" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Circle cx="73" cy="33" r="4.4" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Path d="M63 44 Q68 36 73 42 Q78 36 83 44" fill="none" stroke={GREEND} strokeWidth="2.4" strokeLinecap="round" />
      <Ellipse cx="22" cy="62" rx="8" ry="6.4" fill={WOOD} stroke={INK} strokeWidth="2" transform="rotate(-18 22 62)" />
      <Circle cx="18" cy="60" r="1.9" fill={RED} />
      <Circle cx="24" cy="59" r="1.9" fill={BLUE} />
      <Circle cx="22" cy="65" r="1.9" fill={GREEN} />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  singer: scene(
    <G>
      {kid({
        shirt: PINKD, pants: PURPLE, shoes: RED, hair: 'girl', face: 'open',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="5.5" strokeLinecap="round">
            <Path d="M38 52 Q32 56 30 62" />
            <Path d="M62 52 Q60 44 56 40" />
          </G>
        ),
      })}
      <Path d="M54 42 L48 54" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="55" cy="40" r="4.6" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Path d="M76 30 Q76 20 84 20 M76 30 Q84 28 84 20" fill="none" stroke={BLUED} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="74" cy="31" r="2.8" fill={BLUED} />
      <Circle cx="82" cy="21" r="2.8" fill={BLUED} />
      <Path d="M18 44 Q18 36 24 36" fill="none" stroke={PINKD} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="16" cy="45" r="2.6" fill={PINKD} />
      {spark(88, 48, 2.6)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  merchant: scene(
    <G>
      {kid({
        shirt: AMB, pants: '#5E8FD8', shoes: WOODD, face: 'happy', y: 0,
        arms: armsDown(),
      })}
      <Path d="M14 58 L86 58 L82 68 L18 68 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M26 58 L24 68 M40 58 L39 68 M54 58 L54 68 M68 58 L69 68" stroke="#FFFFFF" strokeWidth="3.4" />
      <Rect x="20" y="68" width="60" height="14" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.4" />
      <Circle cx="32" cy="64" r="4" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Circle cx="44" cy="64" r="4" fill={GREEN} stroke={INK} strokeWidth="1.8" />
      <Circle cx="56" cy="64" r="4" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Circle cx="68" cy="64" r="4" fill={ORANGE} stroke={INK} strokeWidth="1.8" />
      {sigStar(50, 75, 3.4)}
    </G>,
    {shadow: [50, 86, 28] }
  ),
  writer: scene(
    <G>
      {kid({
        shirt: '#FFFFFF', pants: INKD, shoes: INKD, face: 'smile', x: 42, s: 0.94,
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="5.5" strokeLinecap="round">
            <Path d="M38 52 Q42 58 46 60" />
            <Path d="M62 52 Q60 58 58 61" />
          </G>
        ),
      })}
      <Path d="M36 64 Q46 60 56 64 L56 76 Q46 72 36 76 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M46 62 L46 74 M40 67 L44 66 M48 66 L52 67" stroke={GRAY} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M58 61 L64 50" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M64 50 L68 46 L66 54 Z" fill={YEL} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Rect x="70" y="68" width="16" height="5" rx="2" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <Rect x="72" y="63" width="14" height="5" rx="2" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Rect x="74" y="58" width="12" height="5" rx="2" fill={GREEN} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 24] }
  ),

  // ---------- Nhà ở & phòng (mới v1.14) ----------
  room: scene(
    <G>
      <Rect x="18" y="26" width="64" height="52" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="24" y="32" width="22" height="20" rx="3" fill="#BFE8FF" stroke={INK} strokeWidth="2.2" />
      <Path d="M35 32 L35 52 M24 42 L46 42" stroke={INK} strokeWidth="2" />
      <Rect x="52" y="58" width="24" height="8" rx="3" fill={PINK} stroke={INK} strokeWidth="2" />
      <Rect x="52" y="52" width="24" height="7" rx="3" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Path d="M56 66 L56 72 M72 66 L72 72" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="58" cy="38" r="3" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M58 41 L58 48" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Path d="M24 72 L76 72" stroke={WOODD} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 80, 32] }
  ),
  kitchen: scene(
    <G>
      <Rect x="20" y="34" width="34" height="40" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="24" y="38" width="12" height="10" rx="2" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Rect x="40" y="38" width="10" height="10" rx="2" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Path d="M26 58 L48 58" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M28 48 Q26 42 30 38 Q34 42 32 48" fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" />
      <Rect x="60" y="26" width="20" height="48" rx="4" fill="#DFF3FF" stroke={INK} strokeWidth="2.6" />
      <Path d="M60 42 L80 42" stroke={INK} strokeWidth="2.2" />
      <Path d="M76 34 L76 38 M76 48 L76 54" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M34 32 Q32 26 36 24 Q40 26 38 32" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.55" />
    </G>,
    {shadow: [50, 78, 32] }
  ),
  livingRoom: scene(
    <G>
      <Rect x="28" y="26" width="44" height="30" rx="4" fill={INKD} stroke={INK} strokeWidth="2.6" />
      <Rect x="33" y="31" width="34" height="20" rx="2" fill="#BFE8FF" />
      <Path d="M38 44 L48 36 L56 42 L62 38" fill="none" stroke={GREEND} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="58" cy="36" r="3" fill={YEL} />
      <Path d="M50 56 L50 62 M40 62 L60 62" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M22 74 Q20 62 30 62 L70 62 Q80 62 78 74 L76 78 L24 78 Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M30 68 L70 68" stroke={REDD} strokeWidth="2.2" strokeLinecap="round" />
      <Rect x="32" y="63" width="12" height="8" rx="3" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Rect x="56" y="63" width="12" height="8" rx="3" fill={YEL} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 82, 32] }
  ),
  bedroom: scene(
    <G>
      <Path d="M16 78 L16 52 Q16 46 22 46 L30 46 L30 78" fill={WOOD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Rect x="28" y="58" width="56" height="14" rx="5" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Rect x="30" y="50" width="22" height="12" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M52 62 Q64 56 84 62" fill="none" stroke={BLUED} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M20 78 L84 78" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="72" cy="34" r="6" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <Path d="M66 40 L78 40 L76 46 L68 46 Z" fill={ORANGE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M72 46 L72 56 M66 56 L78 56" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {night: true, shadow: [50, 82, 34] }
  ),
  bed: scene(
    <G>
      <Path d="M14 80 L14 48 Q14 42 20 42 L28 42 L28 80" fill={WOOD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Rect x="26" y="60" width="60" height="14" rx="5" fill={PINK} stroke={INK} strokeWidth="2.6" />
      <Rect x="28" y="50" width="24" height="13" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M54 64 Q68 58 86 64" fill="none" stroke={PINKD} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M14 80 L86 80" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M22 80 L22 86 M80 80 L80 86" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      {spark(82, 30, 3.2)}
    </G>,
    {shadow: [50, 88, 36] }
  ),
  lamp: scene(
    <G>
      <Path d="M36 24 L64 24 L72 46 L28 46 Z" fill={YEL} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 46 L50 70" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M38 74 Q50 68 62 74 L62 78 L38 78 Z" fill={INKD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="50" cy="38" r="5" fill="#FFF3B8" />
      <G stroke={AMB} strokeWidth="2.4" strokeLinecap="round">
        <Path d="M20 30 L26 34" />
        <Path d="M80 30 L74 34" />
        <Path d="M18 48 L26 46" />
        <Path d="M82 48 L74 46" />
      </G>
      {spark(18, 20, 3)}
      {spark(84, 18, 2.6)}
    </G>,
    {shadow: [50, 82, 26] }
  ),
  wall: scene(
    <G>
      <Rect x="14" y="24" width="72" height="54" rx="3" fill="#F2C9A0" stroke={INK} strokeWidth="2.6" />
      <Path d="M14 38 L86 38 M14 52 L86 52 M14 66 L86 66" stroke={WOODD} strokeWidth="2" />
      <Path d="M32 24 L32 38 M56 24 L56 38 M44 38 L44 52 M68 38 L68 52 M32 52 L32 66 M56 52 L56 66 M44 66 L44 78 M68 66 L68 78" stroke={WOODD} strokeWidth="2" />
      <Rect x="38" y="32" width="24" height="20" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Path d="M42 46 L50 38 L56 44 L60 40" fill="none" stroke={GREEND} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="46" cy="37" r="2.6" fill={YEL} />
      <Path d="M50 32 L50 28" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 82, 34] }
  ),
  building: scene(
    <G>
      <Rect x="30" y="16" width="40" height="64" rx="3" fill="#FFE3B3" stroke={INK} strokeWidth="2.6" />
      <Path d="M26 16 L74 16" stroke={REDD} strokeWidth="4" strokeLinecap="round" />
      <G fill="#BFE8FF" stroke={INK} strokeWidth="1.8">
        <Rect x="37" y="24" width="9" height="9" rx="1.5" />
        <Rect x="54" y="24" width="9" height="9" rx="1.5" />
        <Rect x="37" y="38" width="9" height="9" rx="1.5" />
        <Rect x="54" y="38" width="9" height="9" rx="1.5" />
        <Rect x="37" y="52" width="9" height="9" rx="1.5" />
        <Rect x="54" y="52" width="9" height="9" rx="1.5" />
      </G>
      <Rect x="45" y="66" width="10" height="14" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Path d="M20 80 L80 80" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="24" cy="70" r="5" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Circle cx="77" cy="70" r="5" fill={GREEN} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 84, 30] }
  ),
  yard: scene(
    <G>
      <Path d="M10 66 L90 66" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
      <G stroke={WOODD} strokeWidth="3" strokeLinecap="round">
        <Path d="M16 56 L16 72" />
        <Path d="M28 56 L28 72" />
        <Path d="M40 56 L40 72" />
        <Path d="M60 56 L60 72" />
        <Path d="M72 56 L72 72" />
        <Path d="M84 56 L84 72" />
      </G>
      <Path d="M10 60 L90 60" stroke={WOODD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M50 56 L50 40" stroke={WOODD} strokeWidth="4" strokeLinecap="round" />
      <Circle cx="50" cy="32" r="13" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Circle cx="40" cy="38" r="8" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <Circle cx="60" cy="38" r="8" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <Circle cx="46" cy="30" r="2.4" fill={RED} />
      <Circle cx="55" cy="36" r="2.4" fill={RED} />
      {miniFlower(26, 82)}
      {miniFlower(74, 84, '#FFFFFF')}
    </G>,
    {shadow: [50, 86, 34] }
  ),
  bathroom: scene(
    <G>
      <Rect x="30" y="16" width="40" height="34" rx="4" fill="#DFF3FF" stroke={INK} strokeWidth="2.6" />
      <Path d="M38 42 L48 26 M46 44 L56 28" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <Path d="M44 56 Q44 62 50 62 Q56 62 56 56 L56 52" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M50 62 L50 66" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M24 70 Q24 66 30 66 L70 66 Q76 66 76 70 Q76 80 62 80 L38 80 Q24 80 24 70 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M44 80 L44 86 M56 80 L56 86" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="72" cy="58" r="3" fill={BLUE} opacity="0.7" />
      <Circle cx="28" cy="60" r="2.4" fill={BLUE} opacity="0.7" />
    </G>,
    {shadow: [50, 90, 30] }
  ),

  // ---------- Quần áo (mới v1.14) ----------
  clothes: scene(
    <G>
      <Path d="M50 12 L50 20" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M50 20 L28 34 L72 34 Z" fill="none" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M36 34 L28 46 L38 50 L38 74 L62 74 L62 50 L72 46 L64 34 Q50 42 36 34 Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M38 66 L62 66" stroke={REDD} strokeWidth="2.2" strokeLinecap="round" />
      {star5(50, 56, 5, YEL)}
      <Path d="M30 84 L70 84" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 28] }
  ),
  pants: scene(
    <G>
      <Path d="M36 20 L64 20 L68 78 L56 78 L50 44 L44 78 L32 78 Z" fill="#5E8FD8" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Rect x="36" y="20" width="28" height="8" fill="#3D6FB5" stroke={INK} strokeWidth="2.2" />
      <Path d="M50 28 L50 36" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Path d="M38 36 Q44 40 46 36 M62 36 Q56 40 54 36" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Path d="M34 72 L43 72 M57 72 L66 72" stroke="#3D6FB5" strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 84, 24] }
  ),
  skirt: scene(
    <G>
      <Path d="M38 22 L62 22 L76 70 Q50 80 24 70 Z" fill={PINK} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Rect x="38" y="22" width="24" height="7" fill={PINKD} stroke={INK} strokeWidth="2.2" />
      <Path d="M42 30 L36 68 M50 30 L50 72 M58 30 L64 68" stroke={PINKD} strokeWidth="2" strokeLinecap="round" />
      <Path d="M44 25 L38 19 M56 25 L62 19" stroke={REDD} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="50" cy="25" r="3" fill={REDD} stroke={INK} strokeWidth="1.6" />
      {miniFlower(30, 84)}
      {miniFlower(70, 86, '#FFFFFF')}
    </G>,
    {shadow: [50, 82, 28] }
  ),
  shoes: scene(
    <G>
      <Path d="M14 66 Q14 58 24 56 L40 50 Q52 46 58 54 L58 66 Q58 70 52 70 L20 70 Q14 70 14 66 Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M14 70 L58 70 L58 75 L14 75 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M32 54 L40 58 M38 51 L46 55 M44 49 L51 53" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M42 76 Q42 70 50 68 L64 63 Q76 60 82 67 L82 76 Q82 80 76 80 L48 80 Q42 80 42 76 Z" fill={BLUE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M42 80 L82 80 L82 85 L42 85 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M58 66 L66 70 M64 64 L71 68" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 89, 34] }
  ),
  hat: scene(
    <G>
      <Path d="M28 56 Q30 30 50 28 Q70 30 72 56 Z" fill={BLUE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M20 56 L80 56 Q86 56 86 62 Q86 67 80 67 L20 67 Q14 67 14 62 Q14 56 20 56 Z" fill={BLUED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="50" cy="27" r="4" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M50 31 L50 56" stroke={BLUED} strokeWidth="2" strokeLinecap="round" />
      {star5(50, 45, 5, YEL)}
      {spark(16, 24, 2.8)}
      {spark(86, 22, 3)}
    </G>,
    {shadow: [50, 74, 30] }
  ),
  socks: scene(
    <G>
      <Path d="M34 18 L50 18 L50 44 Q50 52 58 58 Q66 64 62 72 Q58 80 48 78 L34 72 Q28 70 28 62 L28 18 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M28 26 L50 26 M28 32 L50 32" stroke={RED} strokeWidth="3" strokeLinecap="round" />
      <Path d="M58 18 L72 18 L72 40 Q72 47 79 52 Q86 57 83 64 Q80 71 71 69 L59 64 Q54 62 54 55 L54 18 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M54 25 L72 25 M54 30 L72 30" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <Path d="M34 68 Q40 74 48 74" fill="none" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [52, 84, 30] }
  ),
  glasses: scene(
    <G>
      <Circle cx="33" cy="52" r="14" fill="#DFF3FF" stroke={INKD} strokeWidth="3.2" />
      <Circle cx="67" cy="52" r="14" fill="#DFF3FF" stroke={INKD} strokeWidth="3.2" />
      <Path d="M47 50 Q50 45 53 50" fill="none" stroke={INKD} strokeWidth="3.2" strokeLinecap="round" />
      <Path d="M19 50 L10 44 M81 50 L90 44" stroke={INKD} strokeWidth="3.2" strokeLinecap="round" />
      <Path d="M27 58 L36 46 M61 58 L70 46" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      <Circle cx="33" cy="52" r="3" fill={INKD} />
      <Circle cx="67" cy="52" r="3" fill={INKD} />
      {spark(16, 24, 3)}
      {spark(84, 22, 2.6)}
    </G>,
    {shadow: [50, 74, 32] }
  ),
  bag: scene(
    <G>
      <Path d="M38 34 Q38 20 50 20 Q62 20 62 34" fill="none" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M26 36 L74 36 L78 72 Q78 78 72 78 L28 78 Q22 78 22 72 Z" fill={PINK} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M26 46 L74 46" stroke={PINKD} strokeWidth="2.4" strokeLinecap="round" />
      <Rect x="44" y="42" width="12" height="9" rx="3" fill={YEL} stroke={INK} strokeWidth="2" />
      {star5(50, 64, 6, '#FFFFFF')}
      {spark(16, 26, 2.8)}
      {spark(86, 24, 3)}
    </G>,
    {shadow: [50, 84, 30] }
  ),
  watch: scene(
    <G>
      <Path d="M42 12 L58 12 L56 32 L44 32 Z" fill={WOOD} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M44 68 L56 68 L58 88 L42 88 Z" fill={WOOD} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="50" cy="50" r="20" fill="#FFFFFF" stroke={INKD} strokeWidth="3.4" />
      <Circle cx="50" cy="50" r="16" fill="#FFF8EC" stroke={GRAY} strokeWidth="1.6" />
      <Path d="M50 50 L50 39 M50 50 L58 55" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="50" r="2.6" fill={REDD} />
      <G fill={INKD}>
        <Circle cx="50" cy="37" r="1.6" />
        <Circle cx="63" cy="50" r="1.6" />
        <Circle cx="50" cy="63" r="1.6" />
        <Circle cx="37" cy="50" r="1.6" />
      </G>
      <Rect x="70" y="46" width="5" height="8" rx="2" fill={GRAY} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 92, 24] }
  ),
  coat: scene(
    <G>
      <Path d="M50 12 L50 20" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M50 20 L28 34 L72 34 Z" fill="none" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M40 34 L30 44 L38 50 L38 80 L62 80 L62 50 L70 44 L60 34 L50 44 Z" fill={PURPLE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 44 L50 80" stroke="#8A6FD6" strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="50" cy="54" r="2.2" fill={YEL} stroke={INK} strokeWidth="1.4" />
      <Circle cx="50" cy="64" r="2.2" fill={YEL} stroke={INK} strokeWidth="1.4" />
      <Circle cx="50" cy="74" r="2.2" fill={YEL} stroke={INK} strokeWidth="1.4" />
      <Path d="M38 74 L62 74" stroke="#8A6FD6" strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M42 38 L50 46 L58 38" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 86, 28] }
  ),

  // ---------- Mua sắm ----------
  buyBag: scene(
    <G>
      <Path d="M28 38 L72 38 L76 82 Q76 87 70 87 L30 87 Q24 87 24 82 Z" fill={ORANGE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M40 38 Q40 24 50 24 Q60 24 60 38" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="62" r="11" fill={YEL} stroke={INK} strokeWidth="2.4" />
      <SvgText x="50" y="67" fontSize="13" fontWeight="bold" fill={INKD} textAnchor="middle">¥</SvgText>
      {spark(18, 30, 3)}
      {spark(84, 34, 2.6)}
    </G>,
    {shadow: [50, 90, 26] }
  ),
  sellStall: scene(
    <G>
      <Path d="M16 34 L84 34 L78 22 L22 22 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M30 34 L28 22 M50 34 L50 22 M70 34 L72 22" stroke="#FFFFFF" strokeWidth="2.4" />
      <Rect x="22" y="52" width="56" height="8" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <Path d="M26 60 L26 84 M74 60 L74 84" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="36" cy="46" r="6" fill={RED} stroke={INK} strokeWidth="2" />
      <Circle cx="50" cy="44" r="6" fill={ORANGE} stroke={INK} strokeWidth="2" />
      <Circle cx="64" cy="46" r="6" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Path d="M36 40 Q38 34 42 34 M50 38 Q52 32 56 32 M64 40 Q66 34 70 34" fill="none" stroke={GREEND} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 28] }
  ),
  coin: scene(
    <G>
      <Circle cx="50" cy="52" r="28" fill={YEL} stroke={INK} strokeWidth="2.8" />
      <Circle cx="50" cy="52" r="21" fill="none" stroke={AMBD} strokeWidth="2.2" strokeDasharray="4 3" />
      <SvgText x="50" y="60" fontSize="20" fontWeight="bold" fill={INKD} textAnchor="middle">¥</SvgText>
      <Circle cx="24" cy="76" r="9" fill={AMB} stroke={INK} strokeWidth="2.2" />
      <Circle cx="78" cy="78" r="8" fill={AMB} stroke={INK} strokeWidth="2.2" />
      {spark(80, 26, 3.2)}
      {spark(18, 30, 2.6)}
    </G>,
    {shadow: [50, 86, 26] }
  ),
  tagUp: scene(
    <G>
      <Path d="M26 30 L58 30 L78 50 L52 76 L26 50 Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="36" cy="40" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <SvgText x="52" y="62" fontSize="17" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">¥¥</SvgText>
      <Path d="M74 30 L74 16 M68 22 L74 15 L80 22" fill="none" stroke={REDD} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 84, 24] }
  ),
  tagDown: scene(
    <G>
      <Path d="M26 30 L58 30 L78 50 L52 76 L26 50 Z" fill={GREEN} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="36" cy="40" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <SvgText x="52" y="62" fontSize="17" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">¥</SvgText>
      <Path d="M74 44 L74 58 M68 52 L74 59 L80 52" fill="none" stroke={GREEND} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 84, 24] }
  ),
  shop: scene(
    <G>
      <Path d="M18 38 L82 38 L76 24 L24 24 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M32 38 L31 24 M50 38 L50 24 M68 38 L69 24" stroke="#FFFFFF" strokeWidth="2.4" />
      <Rect x="24" y="38" width="52" height="44" fill="#FFF3D6" stroke={INK} strokeWidth="2.4" />
      <Rect x="32" y="50" width="16" height="14" fill={BLUE} stroke={INK} strokeWidth="2" opacity="0.75" />
      <Rect x="56" y="50" width="12" height="32" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Circle cx="65" cy="67" r="1.8" fill={INKD} />
    </G>,
    {shadow: [50, 86, 28] }
  ),
  market: scene(
    <G>
      <Path d="M14 36 L86 36 L78 20 L22 20 Z" fill={GREEN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M32 36 L30 20 M50 36 L50 20 M68 36 L70 20" stroke="#FFFFFF" strokeWidth="2.4" />
      <Rect x="20" y="56" width="60" height="7" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <Path d="M24 63 L24 84 M76 63 L76 84" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M28 56 L32 44 L42 44 L44 56 Z" fill={WOOD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="33" cy="42" r="4.5" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Circle cx="40" cy="42" r="4.5" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Path d="M56 56 L60 44 L72 44 L74 56 Z" fill={WOOD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="62" cy="42" r="4.5" fill={ORANGE} stroke={INK} strokeWidth="1.8" />
      <Circle cx="69" cy="42" r="4.5" fill={ORANGE} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 30] }
  ),
  howMuch: scene(
    <G>
      <Path d="M24 26 L62 26 L82 46 L56 74 L24 46 Z" fill={PURPLE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="34" cy="36" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <SvgText x="54" y="60" fontSize="22" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">?</SvgText>
      <Circle cx="78" cy="72" r="9" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <SvgText x="78" y="77" fontSize="11" fontWeight="bold" fill={INKD} textAnchor="middle">¥</SvgText>
    </G>,
    {shadow: [50, 82, 24] }
  ),
  shirtTag: scene(
    <G>
      <Path d="M40 24 L26 32 L32 44 L38 40 L38 78 L62 78 L62 40 L68 44 L74 32 L60 24 Q50 32 40 24 Z" fill={BLUE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M60 44 L76 50 L72 64 L58 58 Z" fill={YEL} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="63" cy="50" r="2" fill={INKD} />
      <Path d="M58 44 Q64 40 66 46" fill="none" stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 84, 26] }
  ),
  creditCard: scene(
    <G>
      <Rect x="14" y="30" width="72" height="44" rx="8" fill={BLUED} stroke={INK} strokeWidth="2.6" />
      <Rect x="14" y="40" width="72" height="9" fill={INKD} />
      <Rect x="22" y="56" width="14" height="10" rx="2" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M44 60 L74 60 M44 67 L64 67" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      {sigStar(76, 33, 3.4)}
    </G>,
    {shadow: [50, 80, 28] }
  ),

  // ---------- Du lịch ----------
  travel: scene(
    <G>
      <Rect x="26" y="40" width="48" height="38" rx="7" fill={RED} stroke={INK} strokeWidth="2.6" />
      <Path d="M42 40 L42 32 Q42 26 48 26 L52 26 Q58 26 58 32 L58 40" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M26 56 L74 56" stroke={REDD} strokeWidth="3" />
      <Rect x="46" y="52" width="8" height="9" rx="2" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M76 30 L88 22 L84 34 L90 36 L82 42 L84 48 L78 44 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="34" cy="82" r="3" fill={INKD} />
      <Circle cx="66" cy="82" r="3" fill={INKD} />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  planeTicket: scene(
    <G>
      <Path d="M14 36 Q14 30 20 30 L80 30 Q86 30 86 36 L86 46 Q80 46 80 52 Q80 58 86 58 L86 66 Q86 72 80 72 L20 72 Q14 72 14 66 L14 58 Q20 58 20 52 Q20 46 14 46 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M62 32 L62 70" stroke={GRAY} strokeWidth="2" strokeDasharray="4 3" />
      <Path d="M28 46 L46 38 L44 48 L50 50 L40 56 L42 62 L36 58 Z" fill={BLUE} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M68 44 L80 44 M68 52 L80 52 M68 60 L76 60" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 78, 28] }
  ),
  hotel: scene(
    <G>
      <Rect x="28" y="18" width="44" height="64" fill="#FFE9C9" stroke={INK} strokeWidth="2.6" />
      <Rect x="24" y="12" width="52" height="10" rx="3" fill={REDD} stroke={INK} strokeWidth="2.2" />
      <SvgText x="50" y="20" fontSize="9" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">HOTEL</SvgText>
      <Rect x="34" y="30" width="8" height="8" fill={BLUE} stroke={INK} strokeWidth="1.6" />
      <Rect x="58" y="30" width="8" height="8" fill={BLUE} stroke={INK} strokeWidth="1.6" />
      <Rect x="34" y="44" width="8" height="8" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Rect x="58" y="44" width="8" height="8" fill={BLUE} stroke={INK} strokeWidth="1.6" />
      <Rect x="44" y="62" width="12" height="20" fill={WOOD} stroke={INK} strokeWidth="2" />
      {star5(50, 54, 3.4, YEL)}
    </G>,
    {shadow: [50, 86, 26] }
  ),
  map: scene(
    <G>
      <Path d="M18 28 L38 22 L62 30 L82 24 L82 72 L62 78 L38 70 L18 76 Z" fill="#FFF3D6" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M38 22 L38 70 M62 30 L62 78" stroke={GRAY} strokeWidth="2" />
      <Path d="M26 62 Q40 44 52 52 Q64 60 74 40" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 6" />
      <Path d="M74 32 Q80 38 74 48 Q68 38 74 32 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="74" cy="38" r="2.6" fill="#FFFFFF" />
      <Circle cx="28" cy="64" r="3.4" fill={BLUED} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 82, 28] }
  ),
  passport: scene(
    <G>
      <Rect x="30" y="16" width="40" height="58" rx="6" fill="#3E5FA8" stroke={INK} strokeWidth="2.6" />
      <Circle cx="50" cy="42" r="11" fill="none" stroke={YEL} strokeWidth="2.4" />
      <Path d="M39 42 L61 42 M50 31 Q56 42 50 53 Q44 42 50 31" fill="none" stroke={YEL} strokeWidth="1.8" />
      <Path d="M40 62 L60 62 M43 68 L57 68" stroke={YEL} strokeWidth="2.4" strokeLinecap="round" />
      {spark(78, 30, 3)}
    </G>,
    {shadow: [50, 80, 22] }
  ),
  luggage: scene(
    <G>
      <Rect x="24" y="34" width="52" height="42" rx="8" fill={PURPLE} stroke={INK} strokeWidth="2.6" />
      <Path d="M42 34 L42 28 Q42 22 48 22 L52 22 Q58 22 58 28 L58 34" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M24 50 L76 50" stroke="#8A6FD6" strokeWidth="3" />
      <Rect x="45" y="46" width="10" height="9" rx="2" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M66 56 L80 60 L76 70 L64 66 Z" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="34" cy="80" r="3.4" fill={INKD} />
      <Circle cx="66" cy="80" r="3.4" fill={INKD} />
    </G>,
    {shadow: [50, 86, 28] }
  ),
  photo: scene(
    <G>
      <Rect x="18" y="24" width="64" height="48" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="24" y="30" width="52" height="30" fill={BLUE} opacity="0.55" />
      <Circle cx="66" cy="38" r="5" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M24 60 L40 44 L50 54 L58 46 L76 60 Z" fill={GREEN} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="36" cy="66" r="2" fill={INKD} />
      <Path d="M44 66 L64 66" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 78, 28] }
  ),
  seaside: scene(
    <G>
      <Circle cx="72" cy="26" r="10" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <Path d="M72 10 L72 6 M86 26 L90 26 M58 26 L54 26 M83 15 L86 12 M61 15 L58 12" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M14 58 Q24 50 34 58 Q44 66 54 58 Q64 50 74 58 Q82 64 88 58 L88 72 Q78 80 68 72 Q58 64 48 72 Q38 80 28 72 Q20 66 14 72 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M18 44 Q30 30 46 38 L40 48 Q28 42 18 44 Z" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M30 42 L26 60" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M14 78 Q30 72 50 78 Q70 84 88 78 L88 88 L14 88 Z" fill="#FFE3A3" stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 90, 30] }
  ),
  city: scene(
    <G>
      <Rect x="14" y="38" width="18" height="44" fill="#B8C7E8" stroke={INK} strokeWidth="2.4" />
      <Rect x="36" y="22" width="22" height="60" fill="#FFE9C9" stroke={INK} strokeWidth="2.4" />
      <Rect x="62" y="32" width="20" height="50" fill="#F6C6D8" stroke={INK} strokeWidth="2.4" />
      <Path d="M19 46 L27 46 M19 56 L27 56 M19 66 L27 66 M42 32 L52 32 M42 44 L52 44 M42 56 L52 56 M42 68 L52 68 M68 42 L76 42 M68 54 L76 54 M68 66 L76 66" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="47" cy="16" r="3" fill={RED} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 86, 30] }
  ),
  visit: scene(
    <G>
      <Path d="M30 30 L44 30 L46 58 Q46 64 40 64 L36 64 Q30 64 30 58 Z" fill={BLUED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M56 30 L70 30 L70 58 Q70 64 64 64 L60 64 Q54 64 54 58 Z" fill={BLUED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Rect x="44" y="36" width="12" height="8" rx="3" fill={INKD} />
      <Circle cx="38" cy="56" r="5" fill="#BFE6FF" stroke={INK} strokeWidth="1.8" />
      <Circle cx="62" cy="56" r="5" fill="#BFE6FF" stroke={INK} strokeWidth="1.8" />
      <Path d="M38 64 Q40 76 50 76 Q60 76 62 64" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {spark(84, 26, 3)}
      {spark(16, 26, 2.6)}
    </G>,
    {shadow: [50, 82, 26] }
  ),

  // ---------- Công việc ----------
  briefcase: scene(
    <G>
      <Rect x="18" y="36" width="64" height="40" rx="8" fill={WOOD} stroke={INK} strokeWidth="2.6" />
      <Path d="M40 36 L40 30 Q40 24 46 24 L54 24 Q60 24 60 30 L60 36" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M18 54 L82 54" stroke={WOODD} strokeWidth="3" />
      <Rect x="44" y="49" width="12" height="10" rx="2" fill={YEL} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 80, 28] }
  ),
  company: scene(
    <G>
      <Rect x="24" y="16" width="52" height="66" fill="#D8E6F7" stroke={INK} strokeWidth="2.6" />
      <Rect x="20" y="10" width="60" height="10" rx="3" fill={BLUED} stroke={INK} strokeWidth="2.2" />
      <Path d="M32 30 L42 30 M58 30 L68 30 M32 42 L42 42 M58 42 L68 42 M32 54 L42 54 M58 54 L68 54" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Rect x="44" y="64" width="12" height="18" fill={WOOD} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 86, 28] }
  ),
  boss: scene(
    <G>
      <Circle cx="50" cy="28" r="13" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M37 24 Q40 13 50 13 Q60 13 63 24 Q56 19 50 20 Q44 19 37 24 Z" fill={HAIR} />
      {eyes(50, 29, 5)}
      <Path d="M45 36 Q50 39 55 36" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Path d="M34 84 L36 52 Q37 43 50 43 Q63 43 64 52 L66 84 Z" fill="#3E5FA8" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M44 44 L50 54 L56 44 L50 48 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M50 48 L47 62 L50 68 L53 62 Z" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {sigStar(38, 60, 3.4)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  colleague: scene(
    <G>
      <Circle cx="34" cy="32" r="11" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M23 28 Q26 19 34 19 Q42 19 45 28 Q38 24 34 24 Q30 24 23 28 Z" fill={HAIR} />
      {eyes(34, 33, 4.4)}
      <Path d="M30 39 Q34 41 38 39" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M22 82 L24 54 Q25 46 34 46 Q43 46 44 54 L46 82 Z" fill={AMB} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="66" cy="32" r="11" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M55 28 Q58 19 66 19 Q74 19 77 28 Q70 24 66 24 Q62 24 55 28 Z" fill={HAIR} />
      {eyes(66, 33, 4.4)}
      <Path d="M62 39 Q66 41 70 39" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M54 82 L56 54 Q57 46 66 46 Q75 46 76 54 L78 82 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M44 58 Q50 62 56 58" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 86, 30] }
  ),
  meeting: scene(
    <G>
      <Rect x="16" y="54" width="68" height="8" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <Path d="M24 62 L24 80 M76 62 L76 80" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="30" cy="36" r="9" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M21 33 Q24 25 30 25 Q36 25 39 33 Q34 29 30 30 Q26 29 21 33 Z" fill={HAIR} />
      {eyes(30, 37, 3.8)}
      <Path d="M21 54 L23 44 Q24 39 30 39 Q36 39 37 44 L39 54 Z" fill={AMB} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="70" cy="36" r="9" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M61 33 Q64 25 70 25 Q76 25 79 33 Q74 29 70 30 Q66 29 61 33 Z" fill={HAIR} />
      {eyes(70, 37, 3.8)}
      <Path d="M61 54 L63 44 Q64 39 70 39 Q76 39 77 44 L79 54 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M42 28 Q50 20 58 28" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M46 36 Q50 32 54 36" fill="none" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 84, 30] }
  ),
  office: scene(
    <G>
      <Rect x="20" y="60" width="60" height="7" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <Path d="M26 67 L26 82 M74 67 L74 82" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Rect x="32" y="30" width="36" height="24" rx="3" fill={INKD} stroke={INK} strokeWidth="2.4" />
      <Rect x="35" y="33" width="30" height="18" fill="#BFE6FF" />
      <Path d="M50 54 L50 60 M42 60 L58 60" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Rect x="38" y="38" width="10" height="3" fill="#FFFFFF" />
      <Rect x="38" y="44" width="16" height="3" fill="#FFFFFF" />
      <Path d="M72 48 L72 60 M66 60 L78 60" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M66 48 Q72 40 78 48" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 86, 28] }
  ),
  busy: scene(
    <G>
      <Circle cx="50" cy="50" r="27" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      <Path d="M50 50 L50 34 M50 50 L64 56" stroke={REDD} strokeWidth="3.4" strokeLinecap="round" />
      <Circle cx="50" cy="50" r="3" fill={INKD} />
      <Path d="M50 26 L50 30 M50 70 L50 74 M26 50 L30 50 M70 50 L74 50" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M78 24 Q84 30 82 38 M84 36 Q88 40 87 46" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M20 24 Q14 30 16 38" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 82, 24] }
  ),
  rest: scene(
    <G>
      <Path d="M66 84 L66 44" stroke={WOODD} strokeWidth="5" strokeLinecap="round" />
      <Circle cx="66" cy="32" r="17" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Circle cx="52" cy="40" r="11" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <Circle cx="80" cy="40" r="11" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <Circle cx="42" cy="50" r="9" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M34 47 Q36 39 42 39 Q48 39 50 47 Q45 43 42 44 Q39 43 34 47 Z" fill={HAIR} />
      <Path d="M38 52 Q40 54 42 52 M44 52 Q46 54 48 52" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M34 84 L36 62 Q37 55 44 56 Q50 57 54 62 L62 72" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M36 62 Q44 58 52 62 L54 74 L38 74 Z" fill={AMB} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <SvgText x="26" y="34" fontSize="12" fontWeight="bold" fill={BLUED}>Z</SvgText>
      <SvgText x="20" y="24" fontSize="9" fontWeight="bold" fill={BLUED}>z</SvgText>
    </G>,
    {shadow: [50, 88, 28] }
  ),
  salary: scene(
    <G>
      <Rect x="16" y="32" width="68" height="40" rx="6" fill="#FFF3D6" stroke={INK} strokeWidth="2.6" />
      <Path d="M16 36 L50 58 L84 36" fill="none" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="50" cy="58" r="11" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <SvgText x="50" y="63" fontSize="12" fontWeight="bold" fill={INKD} textAnchor="middle">¥</SvgText>
      {spark(84, 24, 3)}
    </G>,
    {shadow: [50, 78, 28] }
  ),
  goWork: scene(
    <G>
      <Circle cx="26" cy="26" r="10" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <Path d="M26 10 L26 6 M40 26 L44 26 M12 26 L8 26 M36 16 L39 13 M16 16 L13 13" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      <Rect x="38" y="42" width="44" height="30" rx="6" fill={WOOD} stroke={INK} strokeWidth="2.6" />
      <Path d="M54 42 L54 36 Q54 31 59 31 L61 31 Q66 31 66 36 L66 42" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <Path d="M38 56 L82 56" stroke={WOODD} strokeWidth="3" />
      <Rect x="56" y="52" width="9" height="8" rx="2" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M14 78 Q34 72 54 78 Q72 83 88 78" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="5 4" />
    </G>,
    {shadow: [56, 76, 26] }
  ),
  // ---------- Từ ngành nghề v1.18: du lịch & tham quan ----------
  airport: scene(
    <G>
      <Rect x="42" y="34" width="16" height="40" rx="3" fill={GRAY} stroke={INK} strokeWidth="2.4" />
      <Rect x="38" y="24" width="24" height="12" rx="4" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Path d="M50 24 L50 14" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="50" cy="12" r="3.4" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Rect x="46" y="44" width="8" height="8" rx="1.6" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Rect x="46" y="56" width="8" height="8" rx="1.6" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Path d="M14 74 L86 74" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M20 74 L28 66 L36 74 M64 74 L72 66 L80 74" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      {spark(20, 20, 3)}
    </G>,
    {shadow: [50, 80, 28] }
  ),
  station: scene(
    <G>
      <Rect x="16" y="30" width="68" height="34" rx="8" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Rect x="22" y="38" width="16" height="12" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="42" y="38" width="16" height="12" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="62" y="38" width="16" height="12" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Circle cx="30" cy="58" r="3.6" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Circle cx="70" cy="58" r="3.6" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M14 72 L86 72" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M24 72 L20 82 M50 72 L50 82 M76 72 L80 82" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Rect x="34" y="12" width="32" height="12" rx="6" fill={AMB} stroke={INK} strokeWidth="2.2" />
      <Circle cx="50" cy="18" r="3.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 86, 30] }
  ),
  guideFlag: scene(
    <G>
      <Path d="M38 82 L38 16" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M38 16 L72 24 L38 34 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {star5(50, 24, 5, '#FFFFFF')}
      <Circle cx="66" cy="52" r="8" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M58 50 Q66 42 74 50 L74 46 Q66 38 58 46 Z" fill={AMB} stroke={INK} strokeWidth="2" />
      <Path d="M58 62 Q66 58 74 62 L76 80 L56 80 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M58 64 L48 56" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {spark(20, 30, 2.8)}
    </G>,
    {shadow: [52, 86, 26] }
  ),
  gateTicket: scene(
    <G>
      <Path d="M22 78 L22 34 Q50 20 78 34 L78 78" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <Path d="M22 78 L22 34 Q50 20 78 34 L78 78" fill="none" stroke={RED} strokeWidth="2.6" strokeLinecap="round" />
      <Rect x="36" y="44" width="28" height="20" rx="4" fill={YEL} stroke={INK} strokeWidth="2.4" />
      <Path d="M56 44 L56 64" stroke={INK} strokeWidth="2" strokeDasharray="3 3" />
      <Circle cx="45" cy="54" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      {star5(50, 28, 4.5, AMB)}
      <Path d="M14 80 L86 80" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 84, 28] }
  ),
  scenic: scene(
    <G>
      <Path d="M12 72 L38 34 L54 56 L66 40 L88 72 Z" fill={GREEN} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M32 42 L38 34 L44 42 L40 46 L36 46 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Circle cx="74" cy="24" r="8" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <Path d="M12 74 Q30 68 50 74 Q70 80 88 74" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <Path d="M50 56 L50 46" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M50 46 L60 49 L50 52 Z" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {spark(18, 20, 2.8)}
    </G>,
    {shadow: [50, 80, 30] }
  ),
  souvenir: scene(
    <G>
      <Rect x="26" y="42" width="48" height="36" rx="5" fill={PINK} stroke={INK} strokeWidth="2.6" />
      <Rect x="22" y="34" width="56" height="12" rx="5" fill={PINKD} stroke={INK} strokeWidth="2.6" />
      <Path d="M50 34 L50 78" stroke={YEL} strokeWidth="5" />
      <Path d="M50 34 Q40 22 34 28 Q30 34 40 34 Q46 34 50 34 Q54 34 60 34 Q70 34 66 28 Q60 22 50 34" fill="none" stroke={YEL} strokeWidth="3.4" strokeLinecap="round" />
      {star5(36, 60, 4.5, '#FFFFFF')}
      {spark(80, 24, 3)}
      {spark(16, 52, 2.4)}
    </G>,
    {shadow: [50, 82, 26] }
  ),
  camera: scene(
    <G>
      <Rect x="16" y="36" width="68" height="40" rx="8" fill={GRAY} stroke={INK} strokeWidth="2.6" />
      <Rect x="38" y="28" width="24" height="10" rx="4" fill={INKD} stroke={INK} strokeWidth="2" />
      <Circle cx="50" cy="56" r="13" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Circle cx="50" cy="56" r="7" fill={BLUED} stroke={INK} strokeWidth="2" />
      <Circle cx="46" cy="52" r="2.4" fill="#FFFFFF" />
      <Circle cx="74" cy="44" r="3" fill={RED} stroke={INK} strokeWidth="1.6" />
      <Rect x="22" y="42" width="10" height="6" rx="2" fill={YEL} stroke={INK} strokeWidth="1.6" />
      {spark(84, 22, 3)}
    </G>,
    {shadow: [50, 80, 28] }
  ),
  beach: scene(
    <G>
      <Path d="M10 70 Q30 58 50 66 Q70 74 90 64 L90 84 Q50 92 10 84 Z" fill={YEL} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 64 L50 34" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M26 36 Q50 18 74 36 Q62 30 50 36 Q38 30 26 36 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 36 L50 24" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M14 52 Q22 46 30 52 M70 50 Q78 44 86 50" fill="none" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="32" cy="76" r="4" fill={PINK} stroke={INK} strokeWidth="1.8" />
      {star5(68, 78, 4, ORANGE)}
    </G>,
    {shadow: [50, 88, 30] }
  ),
  waterfall: scene(
    <G>
      <Path d="M20 20 L42 20 L42 66 L20 66 Z" fill={GRAY} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M58 20 L80 20 L80 66 L58 66 Z" fill={GRAY} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M42 20 L58 20 L58 62 Q50 68 42 62 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M47 26 L47 54 M53 26 L53 54" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <Ellipse cx="50" cy="74" rx="26" ry="8" fill={BLUE} stroke={INK} strokeWidth="2.2" />
      <Path d="M36 72 Q42 68 48 72 M54 72 Q60 68 66 72" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <Circle cx="28" cy="28" r="3" fill={GREEN} stroke={INK} strokeWidth="1.6" />
      <Circle cx="72" cy="30" r="3" fill={GREEN} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 84, 28] }
  ),
  museum: scene(
    <G>
      <Path d="M14 34 L50 16 L86 34 Z" fill={AMB} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="50" cy="27" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      <Rect x="18" y="36" width="64" height="8" rx="2" fill={GRAY} stroke={INK} strokeWidth="2.2" />
      <Rect x="24" y="46" width="8" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="40" y="46" width="8" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="56" y="46" width="8" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="72" y="46" width="8" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="16" y="70" width="68" height="8" rx="2" fill={GRAY} stroke={INK} strokeWidth="2.2" />
      <Path d="M10 82 L90 82" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 86, 30] }
  ),
  // ---------- Kinh doanh ----------
  contract: scene(
    <G>
      <Rect x="28" y="14" width="44" height="62" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M36 28 L64 28 M36 38 L64 38 M36 48 L56 48" stroke={GRAY} strokeWidth="3" strokeLinecap="round" />
      <Path d="M36 64 Q42 58 46 64 Q50 70 54 62" fill="none" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="62" cy="66" r="8" fill={RED} stroke={INK} strokeWidth="2.2" />
      {star5(62, 66, 3.6, '#FFFFFF')}
      {spark(18, 24, 2.8)}
    </G>,
    {shadow: [50, 80, 24] }
  ),
  client: scene(
    <G>
      <Circle cx="50" cy="30" r="11" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M40 28 Q50 18 60 28 L60 24 Q50 15 40 24 Z" fill={HAIR} stroke={INK} strokeWidth="1.8" />
      <Path d="M36 76 L38 50 Q50 44 62 50 L64 76 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 48 L46 58 L50 66 L54 58 Z" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Rect x="62" y="58" width="20" height="14" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <Path d="M68 58 L68 54 Q68 51 71 51 L73 51 Q76 51 76 54 L76 58" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {spark(20, 20, 2.8)}
    </G>,
    {shadow: [50, 80, 26] }
  ),
  order: scene(
    <G>
      <Rect x="28" y="16" width="44" height="60" rx="6" fill={WOOD} stroke={INK} strokeWidth="2.6" />
      <Rect x="34" y="24" width="32" height="44" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="42" y="10" width="16" height="10" rx="4" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Path d="M39 36 L43 40 L50 32" fill="none" stroke={GREEN} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M39 48 L43 52 L50 44" fill="none" stroke={GREEN} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M53 36 L61 36 M53 48 L61 48 M39 60 L61 60" stroke={GRAY} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 80, 24] }
  ),
  priceTag: scene(
    <G>
      <Path d="M24 24 L56 24 L80 48 L56 72 L24 72 Z" fill={YEL} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="34" cy="34" r="4.4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <SvgText x="52" y="58" fontSize="22" fontWeight="bold" fill={INKD} textAnchor="middle">¥</SvgText>
      <Path d="M34 30 Q26 16 18 20" fill="none" stroke={RED} strokeWidth="2.6" strokeLinecap="round" />
      {spark(80, 20, 3)}
    </G>,
    {shadow: [50, 78, 26] }
  ),
  bank: scene(
    <G>
      <Path d="M14 32 L50 14 L86 32 Z" fill={BLUE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <SvgText x="50" y="29" fontSize="13" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">¥</SvgText>
      <Rect x="18" y="34" width="64" height="7" rx="2" fill={GRAY} stroke={INK} strokeWidth="2.2" />
      <Rect x="24" y="43" width="8" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="40" y="43" width="8" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="56" y="43" width="8" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="72" y="43" width="8" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="16" y="67" width="68" height="7" rx="2" fill={GRAY} stroke={INK} strokeWidth="2.2" />
      <Circle cx="82" cy="80" r="7" fill={YEL} stroke={INK} strokeWidth="2" />
      <SvgText x="82" y="84" fontSize="9" fontWeight="bold" fill={INKD} textAnchor="middle">¥</SvgText>
    </G>,
    {shadow: [50, 82, 30] }
  ),
  manager: scene(
    <G>
      <Circle cx="38" cy="28" r="10" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M29 26 Q38 17 47 26 L47 22 Q38 14 29 22 Z" fill={HAIR} stroke={INK} strokeWidth="1.8" />
      <Path d="M26 74 L28 48 Q38 42 48 48 L50 74 Z" fill={PURPLE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M38 46 L35 55 L38 62 L41 55 Z" fill={YEL} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Rect x="52" y="34" width="34" height="28" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Path d="M57 55 L64 46 L70 50 L79 40" fill="none" stroke={GREEN} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M74 40 L79 40 L79 45" fill="none" stroke={GREEN} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M48 54 L56 50" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 80, 28] }
  ),
  product: scene(
    <G>
      <Path d="M50 18 L80 30 L80 58 L50 70 L20 58 L20 30 Z" fill={WOOD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M20 30 L50 42 L80 30 M50 42 L50 70" fill="none" stroke={WOODD} strokeWidth="2.4" />
      <Path d="M35 24 L65 36" stroke={WOODD} strokeWidth="2" />
      {star5(50, 56, 6, YEL)}
      {spark(16, 16, 3)}
      {spark(86, 70, 2.6)}
    </G>,
    {shadow: [50, 74, 28] }
  ),
  ad: scene(
    <G>
      <Path d="M22 44 L62 30 L62 64 L22 56 Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M62 30 Q74 47 62 64" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Rect x="28" y="54" width="10" height="20" rx="4" fill={INKD} stroke={INK} strokeWidth="2.2" />
      <Path d="M74 38 Q80 47 74 56 M80 32 Q89 47 80 62" fill="none" stroke={AMBD} strokeWidth="2.8" strokeLinecap="round" />
      {star5(42, 47, 5, '#FFFFFF')}
    </G>,
    {shadow: [46, 78, 26] }
  ),
  negotiate: scene(
    <G>
      <Path d="M14 26 Q14 18 22 18 L44 18 Q52 18 52 26 L52 40 Q52 48 44 48 L28 48 L20 58 L20 48 Q14 48 14 40 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M86 52 Q86 44 78 44 L56 44 Q48 44 48 52 L48 66 Q48 74 56 74 L72 74 L80 84 L80 74 Q86 74 86 66 Z" fill={AMB} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="24" cy="33" r="2.6" fill="#FFFFFF" />
      <Circle cx="33" cy="33" r="2.6" fill="#FFFFFF" />
      <Circle cx="42" cy="33" r="2.6" fill="#FFFFFF" />
      <Circle cx="58" cy="59" r="2.6" fill="#FFFFFF" />
      <Circle cx="67" cy="59" r="2.6" fill="#FFFFFF" />
      <Circle cx="76" cy="59" r="2.6" fill="#FFFFFF" />
      {spark(50, 14, 2.8)}
    </G>,
    {shadow: [50, 88, 28] }
  ),
  earn: scene(
    <G>
      <Circle cx="44" cy="52" r="22" fill={YEL} stroke={INK} strokeWidth="2.8" />
      <Circle cx="44" cy="52" r="16" fill="none" stroke={AMBD} strokeWidth="2.2" strokeDasharray="4 3" />
      <SvgText x="44" y="59" fontSize="17" fontWeight="bold" fill={INKD} textAnchor="middle">¥</SvgText>
      <Path d="M62 66 L84 40" stroke={GREEN} strokeWidth="4" strokeLinecap="round" />
      <Path d="M74 38 L85 38 L85 49" fill="none" stroke={GREEN} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="24" cy="76" r="7" fill={AMB} stroke={INK} strokeWidth="2" />
      {spark(20, 24, 3)}
    </G>,
    {shadow: [50, 80, 28] }
  ),
  // ---------- Y tế & sức khỏe ----------
  hospital: scene(
    <G>
      <Rect x="26" y="22" width="48" height="54" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="26" y="22" width="48" height="12" rx="5" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Path d="M46 44 L54 44 L54 50 L60 50 L60 58 L54 58 L54 64 L46 64 L46 58 L40 58 L40 50 L46 50 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Rect x="32" y="40" width="7" height="7" rx="1.6" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Rect x="61" y="40" width="7" height="7" rx="1.6" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Rect x="44" y="66" width="12" height="10" rx="2" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Path d="M14 80 L86 80" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 84, 28] }
  ),
  cold: scene(
    <G>
      <Circle cx="50" cy="48" r="20" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <Path d="M30 44 Q50 26 70 44 L70 38 Q50 22 30 38 Z" fill={HAIR} stroke={INK} strokeWidth="2" />
      <Path d="M40 48 Q43 45 46 48 M54 48 Q57 45 60 48" fill="none" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Ellipse cx="50" cy="58" rx="4" ry="3" fill={PINK} stroke={INK} strokeWidth="1.8" />
      <Rect x="56" y="56" width="20" height="14" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M60 63 L72 63" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M78 34 Q84 30 88 34 M80 42 Q87 39 90 43" fill="none" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M34 66 Q38 72 44 74" fill="none" stroke={BLUED} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 74, 24] }
  ),
  fever: scene(
    <G>
      <Path d="M42 14 Q42 10 46 10 L54 10 Q58 10 58 14 L58 56 Q64 60 64 68 Q64 80 50 80 Q36 80 36 68 Q36 60 42 56 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M47 66 L47 30 L53 30 L53 66" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Circle cx="50" cy="68" r="7" fill={RED} stroke={INK} strokeWidth="2" />
      <Path d="M60 22 L68 22 M60 32 L68 32 M60 42 L68 42" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M24 30 Q18 38 24 44 M76 30 Q82 38 76 44" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      {spark(84, 62, 2.8)}
    </G>,
    {shadow: [50, 84, 22] }
  ),
  pill: scene(
    <G>
      <Rect x="30" y="30" width="26" height="44" rx="6" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Rect x="36" y="20" width="14" height="10" rx="3" fill={INKD} stroke={INK} strokeWidth="2" />
      <Rect x="34" y="44" width="18" height="18" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Path d="M41 48 L45 48 L45 52 L49 52 L49 56 L45 56 L45 60 L41 60 L41 56 L37 56 L37 52 L41 52 Z" fill={RED} />
      <Path d="M62 58 L82 42 Q88 37 93 43 Q98 49 92 54 L72 70 Q66 75 61 69 Q56 63 62 58 Z" fill={PINK} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" transform="rotate(-8 76 56)" />
      <Path d="M72 50 L82 62" stroke={INK} strokeWidth="2.2" transform="rotate(-8 76 56)" />
      <Circle cx="68" cy="78" r="6" fill={YEL} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 80, 26] }
  ),
  syringe: scene(
    <G>
      <Path d="M28 68 L62 34" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M34 62 L54 42 L64 52 L44 72 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M58 38 L70 50" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M64 32 L76 44" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M70 26 L82 38" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M28 68 L18 78" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M40 56 L50 66 M46 50 L56 60" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      <Circle cx="22" cy="30" r="4" fill={RED} stroke={INK} strokeWidth="1.8" />
      {spark(86, 66, 2.8)}
    </G>,
    {shadow: [50, 82, 26] }
  ),
  checkup: scene(
    <G>
      <Rect x="26" y="16" width="48" height="62" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="40" y="10" width="20" height="10" rx="4" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Path d="M46 30 L54 30 L54 35 L59 35 L59 41 L54 41 L54 46 L46 46 L46 41 L41 41 L41 35 L46 35 Z" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M33 58 L41 58 L45 50 L51 64 L55 58 L67 58" fill="none" stroke={GREEN} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M33 68 L67 68" stroke={GRAY} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 82, 24] }
  ),
  tooth: scene(
    <G>
      <Path d="M34 24 Q28 24 27 34 Q26 44 30 54 Q33 62 34 72 Q35 80 39 80 Q43 80 44 70 Q45 62 50 62 Q55 62 56 70 Q57 80 61 80 Q65 80 66 72 Q67 62 70 54 Q74 44 73 34 Q72 24 66 24 Q58 24 50 28 Q42 24 34 24 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M36 40 Q40 36 44 40" fill="none" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
      {spark(20, 20, 3)}
      {spark(82, 30, 2.6)}
      <Path d="M70 62 L84 48" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
      <Path d="M84 48 L88 42 M80 52 L86 44" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 84, 24] }
  ),
  sick: scene(
    <G>
      <Rect x="14" y="56" width="72" height="18" rx="8" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Rect x="18" y="46" width="22" height="14" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Circle cx="34" cy="50" r="10" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M30 48 L34 52 M34 48 L30 52 M38 48 L42 52 M42 48 L38 52" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <Rect x="26" y="36" width="16" height="7" rx="3" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <Path d="M44 56 Q60 50 84 58 L84 70 Q60 74 44 70 Z" fill={PINK} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M20 74 L20 82 M80 74 L80 82" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M64 30 Q60 24 64 18 Q68 24 64 30" fill={BLUE} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 86, 30] }
  ),
  headache: scene(
    <G>
      <Circle cx="50" cy="50" r="20" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <Path d="M30 46 Q50 28 70 46 L70 40 Q50 24 30 40 Z" fill={HAIR} stroke={INK} strokeWidth="2" />
      <Path d="M39 52 Q42 49 45 52 M55 52 Q58 49 61 52" fill="none" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M44 64 Q50 60 56 64" fill="none" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M18 34 L26 44 L20 46 L28 58" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M82 34 L74 44 L80 46 L72 58" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M50 18 L46 26 L52 28 L48 36" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 76, 24] }
  ),
  health: scene(
    <G>
      <Path d="M50 78 Q22 58 26 38 Q29 24 44 26 Q50 27 50 34 Q50 27 56 26 Q71 24 74 38 Q78 58 50 78 Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M34 48 L43 48 L47 40 L53 55 L57 48 L66 48" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M66 20 Q74 14 80 20 Q74 26 66 20" fill={GREEN} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {spark(18, 24, 3)}
      {spark(84, 66, 2.6)}
    </G>,
    {shadow: [50, 82, 26] }
  ),
  // ---------- Công nghệ & internet ----------
  mobile: scene(
    <G>
      <Rect x="32" y="12" width="36" height="68" rx="8" fill={INKD} stroke={INK} strokeWidth="2.6" />
      <Rect x="37" y="20" width="26" height="46" rx="3" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <Circle cx="50" cy="72" r="3" fill="#FFFFFF" />
      <Rect x="41" y="26" width="8" height="8" rx="2" fill={YEL} />
      <Rect x="52" y="26" width="8" height="8" rx="2" fill={PINK} />
      <Rect x="41" y="38" width="8" height="8" rx="2" fill={GREEN} />
      <Rect x="52" y="38" width="8" height="8" rx="2" fill={ORANGE} />
      <Path d="M42 54 L58 54 M42 60 L54 60" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      {spark(80, 22, 3)}
    </G>,
    {shadow: [50, 84, 22] }
  ),
  wifi: scene(
    <G>
      <Circle cx="50" cy="52" r="24" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Path d="M28 44 Q50 36 72 44 M28 60 Q50 68 72 60 M50 28 Q40 52 50 76 Q60 52 50 28" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
      <Path d="M32 26 Q50 14 68 26 M38 33 Q50 25 62 33" fill="none" stroke={AMBD} strokeWidth="3.4" strokeLinecap="round" />
      <Circle cx="50" cy="40" r="3.4" fill={AMBD} stroke={INK} strokeWidth="1.6" />
      {spark(16, 66, 2.6)}
      {spark(84, 70, 2.6)}
    </G>,
    {shadow: [50, 80, 26] }
  ),
  software: scene(
    <G>
      <Rect x="18" y="22" width="64" height="48" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="18" y="22" width="64" height="12" rx="6" fill={PURPLE} stroke={INK} strokeWidth="2.4" />
      <Circle cx="26" cy="28" r="2.4" fill="#FFFFFF" />
      <Circle cx="34" cy="28" r="2.4" fill="#FFFFFF" />
      <Rect x="26" y="42" width="12" height="12" rx="3" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <Rect x="44" y="42" width="12" height="12" rx="3" fill={PINK} stroke={INK} strokeWidth="1.8" />
      <Rect x="62" y="42" width="12" height="12" rx="3" fill={GREEN} stroke={INK} strokeWidth="1.8" />
      <Rect x="26" y="58" width="12" height="8" rx="2" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Rect x="44" y="58" width="12" height="8" rx="2" fill={ORANGE} stroke={INK} strokeWidth="1.6" />
      <Rect x="62" y="58" width="12" height="8" rx="2" fill={GRAY} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 74, 28] }
  ),
  password: scene(
    <G>
      <Rect x="28" y="42" width="44" height="34" rx="8" fill={AMB} stroke={INK} strokeWidth="2.6" />
      <Path d="M38 42 L38 32 Q38 20 50 20 Q62 20 62 32 L62 42" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <Circle cx="50" cy="56" r="5" fill={INKD} />
      <Path d="M50 59 L50 67" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      <Circle cx="34" cy="30" r="2.4" fill={INKD} />
      <Circle cx="42" cy="26" r="2.4" fill={INKD} />
      <Circle cx="58" cy="26" r="2.4" fill={INKD} />
      <Circle cx="66" cy="30" r="2.4" fill={INKD} />
      {spark(84, 58, 2.8)}
    </G>,
    {shadow: [50, 80, 26] }
  ),
  email: scene(
    <G>
      <Rect x="14" y="28" width="72" height="44" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M16 32 L50 56 L84 32" fill="none" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M16 70 L38 50 M84 70 L62 50" stroke={GRAY} strokeWidth="2.2" />
      <Circle cx="78" cy="24" r="9" fill={RED} stroke={INK} strokeWidth="2.2" />
      <SvgText x="78" y="29" fontSize="12" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">1</SvgText>
      {spark(14, 16, 2.6)}
    </G>,
    {shadow: [50, 76, 30] }
  ),
  website: scene(
    <G>
      <Rect x="14" y="20" width="72" height="52" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="14" y="20" width="72" height="13" rx="6" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Circle cx="22" cy="26.5" r="2.4" fill="#FFFFFF" />
      <Circle cx="30" cy="26.5" r="2.4" fill="#FFFFFF" />
      <Rect x="40" y="23" width="40" height="7" rx="3.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      <Circle cx="36" cy="52" r="9" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <Path d="M28 48 Q36 44 44 48 M28 56 Q36 60 44 56 M36 43 Q31 52 36 61 Q41 52 36 43" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
      <Path d="M52 44 L76 44 M52 52 L76 52 M52 60 L68 60" stroke={GRAY} strokeWidth="2.8" strokeLinecap="round" />
    </G>,
    {shadow: [50, 76, 30] }
  ),
  code: scene(
    <G>
      <Rect x="14" y="22" width="72" height="48" rx="7" fill={INKD} stroke={INK} strokeWidth="2.6" />
      <Path d="M34 38 L24 46 L34 54" fill="none" stroke={GREEN} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M66 38 L76 46 L66 54" fill="none" stroke={GREEN} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M54 34 L46 58" stroke={YEL} strokeWidth="3.4" strokeLinecap="round" />
      <Circle cx="22" cy="30" r="2.2" fill={RED} />
      <Circle cx="29" cy="30" r="2.2" fill={YEL} />
      <Circle cx="36" cy="30" r="2.2" fill={GREEN} />
    </G>,
    {shadow: [50, 74, 30] }
  ),
  data: scene(
    <G>
      <Path d="M18 78 L82 78 M18 78 L18 18" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <Rect x="26" y="54" width="10" height="24" rx="2" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Rect x="42" y="42" width="10" height="36" rx="2" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Rect x="58" y="30" width="10" height="48" rx="2" fill={AMB} stroke={INK} strokeWidth="2" />
      <Rect x="74" y="48" width="10" height="30" rx="2" fill={PINK} stroke={INK} strokeWidth="2" transform="translate(-8 0)" />
      <Path d="M28 48 L46 36 L62 26 L78 34" fill="none" stroke={RED} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="28" cy="48" r="2.6" fill={RED} stroke={INK} strokeWidth="1.4" />
      <Circle cx="46" cy="36" r="2.6" fill={RED} stroke={INK} strokeWidth="1.4" />
      <Circle cx="62" cy="26" r="2.6" fill={RED} stroke={INK} strokeWidth="1.4" />
    </G>,
    {shadow: [50, 84, 28] }
  ),
  charge: scene(
    <G>
      <Rect x="18" y="34" width="56" height="30" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="76" y="43" width="8" height="12" rx="3" fill={INKD} stroke={INK} strokeWidth="2" />
      <Rect x="23" y="39" width="34" height="20" rx="4" fill={GREEN} stroke={INK} strokeWidth="1.8" />
      <Path d="M52 28 L42 48 L50 48 L44 66 L62 44 L53 44 Z" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M30 74 Q40 80 52 74" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {spark(84, 24, 3)}
    </G>,
    {shadow: [50, 70, 28] }
  ),
  download: scene(
    <G>
      <Path d="M50 14 L50 48" stroke={BLUE} strokeWidth="6" strokeLinecap="round" />
      <Path d="M36 38 L50 52 L64 38" fill="none" stroke={BLUE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M20 62 L20 78 Q20 84 26 84 L74 84 Q80 84 80 78 L80 62" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <Path d="M20 74 L80 74" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Rect x="38" y="56" width="24" height="12" rx="3" fill={YEL} stroke={INK} strokeWidth="2" />
      {spark(18, 24, 2.8)}
      {spark(84, 30, 2.8)}
    </G>,
    {shadow: [50, 88, 28] }
  ),  // ---------- HSK 1–3 bổ sung (v1.20) ----------
  sonBoy: scene(
    <G>
      {kid({
        shirt: BLUE, scarf: true, face: 'happy', hair: 'boy', s: 0.8, arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 58 71 66" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Path d="M36 22 Q50 10 64 22 L64 26 L36 26 Z" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="74" cy="34" r="8" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <Path d="M70 30 L78 38 M78 30 L70 38" stroke={INKD} strokeWidth="1.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  daughterGirl: scene(
    <G>
      {kid({
        shirt: PINK, scarf: true, face: 'happy', hair: 'girl', s: 0.8, arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 58 71 66" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Path d="M60 14 Q68 8 72 14 Q68 20 60 18 Z" fill={PINKD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M60 14 Q52 8 48 14 Q52 20 60 18 Z" fill={PINKD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="60" cy="16" r="3" fill={YEL} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  humanFigure: scene(
    <G>
      <Circle cx="50" cy="22" r="11" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M50 33 L50 58" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M50 58 L36 84 M50 58 L64 84" stroke={INK} strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <Path d="M50 40 L34 52 M50 40 L66 52" stroke={INK} strokeWidth="3" strokeLinecap="round" fill="none" />
      {eyes(50, 22, 6)}
      <Path d="M46 27 Q50 30 54 27" fill="none" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  hePoint: scene(
    <G>
      {kid({
        shirt: GREEN, scarf: true, face: 'happy', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q76 46 84 40" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Path d="M84 34 L92 38 L84 42 Z" fill={AMB} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  shePoint: scene(
    <G>
      {kid({
        shirt: PURPLE, scarf: true, face: 'happy', hair: 'girl', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q76 46 84 40" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Path d="M84 34 L92 38 L84 42 Z" fill={PINKD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  classmatePair: scene(
    <G>
      <Rect x="14" y="62" width="72" height="8" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <Circle cx="32" cy="36" r="12" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Circle cx="68" cy="36" r="12" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M20 62 L24 48 L40 48 L44 62 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M56 62 L60 48 L76 48 L80 62 Z" fill={PINK} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M20 30 Q32 20 44 30 L44 26 Q32 18 20 26 Z" fill={HAIR} />
      <Path d="M56 30 Q68 20 80 30 L80 26 Q68 18 56 26 Z" fill={HAIR} />
      <Rect x="42" y="52" width="16" height="10" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      {eyes(32, 37, 5)}
      {eyes(68, 37, 5)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  weGroup: scene(
    <G>
      <Circle cx="28" cy="34" r="11" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Circle cx="50" cy="28" r="12" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Circle cx="72" cy="34" r="11" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M17 80 L20 46 L36 46 L39 80 Z" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M38 84 L41 40 L59 40 L62 84 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M61 80 L64 46 L80 46 L83 80 Z" fill={ORANGE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M39 48 Q30 44 24 46 M61 48 Q70 44 76 46" fill="none" stroke="#F6C48F" strokeWidth="5" strokeLinecap="round" />
      {eyes(50, 29, 5)}
      {eyes(28, 35, 5)}
      {eyes(72, 35, 5)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  misterMan: scene(
    <G>
      {kid({
        shirt: INKD, scarf: true, face: 'happy', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 58 71 66" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Rect x="34" y="8" width="32" height="8" rx="3" fill={INKD} stroke={INK} strokeWidth="2" />
      <Rect x="40" y="2" width="20" height="8" rx="2" fill={INKD} stroke={INK} strokeWidth="2" />
      <Circle cx="44" cy="29" r="5" fill="none" stroke={INKD} strokeWidth="2" />
      <Circle cx="56" cy="29" r="5" fill="none" stroke={INKD} strokeWidth="2" />
      <Path d="M49 29 L51 29" stroke={INKD} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  missLady: scene(
    <G>
      {kid({
        shirt: RED, scarf: true, face: 'happy', hair: 'bun', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 58 71 66" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Path d="M36 62 L50 50 L64 62 L70 84 L30 84 Z" fill={PINK} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="74" cy="30" r="5" fill={PINKD} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  everyoneCrowd: scene(
    <G>
      <Circle cx="22" cy="40" r="10" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Circle cx="40" cy="32" r="11" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Circle cx="60" cy="32" r="11" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Circle cx="78" cy="40" r="10" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M12 82 L15 52 L29 52 L32 82 Z" fill={GREEN} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M29 86 L32 44 L48 44 L51 86 Z" fill={BLUE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M49 86 L52 44 L68 44 L71 86 Z" fill={ORANGE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M68 82 L71 52 L85 52 L88 82 Z" fill={PURPLE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M15 54 Q8 44 8 36 M85 54 Q92 44 92 36" fill="none" stroke="#F6C48F" strokeWidth="5" strokeLinecap="round" />
      {eyes(40, 33, 5)}
      {eyes(60, 33, 5)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  bigSize: scene(
    <G>
      {kid({
        shirt: ORANGE, scarf: true, face: 'happy', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q24 40 18 30" />
            <Path d="M62 50 Q76 40 82 30" />
          </G>
        ),
      })}
      <Circle cx="50" cy="70" r="14" fill="url(#appleG)" stroke={INK} strokeWidth="2.4" />
      <Path d="M50 56 Q52 50 56 48" fill="none" stroke={WOODD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M56 48 Q62 46 63 51 Q58 54 56 48 Z" fill={GREEN} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  manyDots: scene(
    <G>
      {star5(30, 32, 9, YEL)}
      {star5(50, 24, 11, AMB)}
      {star5(70, 32, 9, YEL)}
      {star5(24, 54, 8, AMB)}
      {star5(42, 50, 10, YEL)}
      {star5(62, 52, 9, AMB)}
      {star5(78, 56, 8, YEL)}
      {star5(34, 74, 9, AMB)}
      {star5(54, 72, 10, YEL)}
      {star5(70, 76, 8, AMB)}
      {spark(50, 40, 6, PINKD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  gladJump: scene(
    <G>
      {kid({
        shirt: YEL, scarf: true, face: 'happy', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q26 38 24 28" />
            <Path d="M62 50 Q74 38 76 28" />
          </G>
        ),
      })}
      {spark(16, 20, 5, AMBD)}
      {spark(84, 20, 5, PINKD)}
      {spark(50, 8, 5, AMBD)}
      <Path d="M20 86 Q50 80 80 86" fill="none" stroke={GREEND} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  goodThumb: scene(
    <G>
      {kid({
        shirt: GREEN, scarf: true, face: 'happy', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q74 44 78 34" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Path d="M72 34 L72 20 Q72 14 78 14 Q84 14 84 20 L84 34 Q90 34 90 40 L90 44 Q90 50 84 50 L72 50 Z" fill={SKIN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {sigStar(24, 26, 6)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  coldShiver: scene(
    <G>
      {kid({
        shirt: BLUE, scarf: true, face: 'o', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 52 Q46 60 54 58" />
            <Path d="M62 52 Q54 60 46 58" />
          </G>
        ),
      })}
      <Path d="M34 24 Q50 8 66 24 L66 28 L34 28 Z" fill={BLUED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="50" cy="10" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Path d="M16 20 L16 32 M11 23 L21 29 M21 23 L11 29" stroke={BLUED} strokeWidth="2" strokeLinecap="round" />
      <Path d="M84 30 L84 42 M79 33 L89 39 M89 33 L79 39" stroke={BLUED} strokeWidth="2" strokeLinecap="round" />
      <Path d="M44 36 Q50 38 56 36" fill="none" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  prettySparkle: scene(
    <G>
      {kid({
        shirt: PINK, scarf: true, face: 'happy', hair: 'girl', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 58 71 66" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      {spark(18, 24, 5, PINKD)}
      {spark(82, 20, 5, AMBD)}
      {spark(80, 52, 4, PINKD)}
      {spark(20, 56, 4, AMBD)}
      <Path d="M38 64 L50 52 L62 64 L68 84 L32 84 Z" fill={PINK} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {blush(50, 33, 9)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  hotSunFace: scene(
    <G>
      {kid({
        shirt: RED, scarf: true, face: 'open', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q74 42 78 34" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Circle cx="82" cy="16" r="9" fill={AMB} stroke={INK} strokeWidth="2.2" />
      <Path d="M82 2 L82 5 M68 16 L71 16 M93 16 L96 16 M72 6 L74 9 M92 6 L90 9" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M72 28 L84 22 L86 30 L74 36 Z" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M34 30 Q32 36 35 38 Q38 36 36 30 Z" fill={BLUE} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  fewDots: scene(
    <G>
      {star5(38, 44, 11, YEL)}
      {star5(64, 58, 9, AMB)}
      <Circle cx="50" cy="78" r="3" fill={GRAY} stroke={INK} strokeWidth="1.6" />
      <Path d="M24 24 Q50 16 76 24" fill="none" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 5" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  smallSize: scene(
    <G>
      <Path d="M18 70 Q50 30 84 62 Q60 84 30 80 Q20 78 18 70 Z" fill={GREEN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M24 72 Q50 56 78 64" fill="none" stroke={GREEND} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="48" cy="60" r="5" fill={INKD} stroke={INK} strokeWidth="1.8" />
      <Circle cx="57" cy="56" r="4" fill={INKD} stroke={INK} strokeWidth="1.8" />
      <Circle cx="40" cy="64" r="4" fill={INKD} stroke={INK} strokeWidth="1.8" />
      <Path d="M46 64 L42 72 M50 65 L50 73 M54 62 L58 70" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M58 52 Q62 46 66 46" fill="none" stroke={INKD} strokeWidth="1.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  tiredSweat: scene(
    <G>
      {kid({
        shirt: GRAY, scarf: true, face: 'o', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 52 Q32 62 32 70" />
            <Path d="M62 52 Q68 62 68 70" />
          </G>
        ),
      })}
      <Path d="M66 22 Q63 29 67 31 Q71 29 68 22 Z" fill={BLUE} stroke={INK} strokeWidth="1.6" />
      <Path d="M30 26 Q27 33 31 35 Q35 33 32 26 Z" fill={BLUE} stroke={INK} strokeWidth="1.6" />
      <Path d="M44 38 Q50 34 56 38" fill="none" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M70 44 Q76 48 70 52" fill="none" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  longRibbon: scene(
    <G>
      <Path d="M10 44 Q30 32 50 44 Q70 56 90 44 L90 58 Q70 70 50 58 Q30 46 10 58 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M10 51 Q30 39 50 51 Q70 63 90 51" fill="none" stroke={REDD} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="14" cy="51" r="5" fill={YEL} stroke={INK} strokeWidth="2" />
      <Circle cx="86" cy="51" r="5" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M14 70 L86 70" stroke={INKD} strokeWidth="2" strokeLinecap="round" strokeDasharray="5 4" />
      <Path d="M14 64 L14 76 M86 64 L86 76" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  wrongCross: scene(
    <G>
      <Circle cx="50" cy="50" r="30" fill="#FFFFFF" stroke={REDD} strokeWidth="3" />
      <Path d="M36 36 L64 64 M64 36 L36 64" stroke={RED} strokeWidth="7" strokeLinecap="round" />
      <Path d="M50 84 Q50 90 56 88" fill="none" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  tallFigure: scene(
    <G>
      <Rect x="74" y="14" width="10" height="70" rx="3" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <Path d="M74 26 L80 26 M74 38 L80 38 M74 50 L80 50 M74 62 L80 62" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <Circle cx="42" cy="20" r="11" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M42 31 L42 62" stroke={BLUE} strokeWidth="9" strokeLinecap="round" />
      <Path d="M42 62 L34 84 M42 62 L50 84" stroke={INKD} strokeWidth="5" strokeLinecap="round" fill="none" />
      <Path d="M42 38 L28 48 M42 38 L56 48" stroke="#F6C48F" strokeWidth="5" strokeLinecap="round" fill="none" />
      {eyes(42, 21, 5)}
      <Path d="M56 20 L72 20" stroke={REDD} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 3" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  deliciousYum: scene(
    <G>
      {kid({
        shirt: ORANGE, scarf: true, face: 'happy', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q72 48 76 42" />
            <Path d="M38 50 Q44 44 46 40" />
          </G>
        ),
      })}
      <Circle cx="48" cy="38" r="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M44 32 Q48 30 52 32" fill="none" stroke={GRAY} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M74 44 L74 32 Q74 27 79 27 Q84 27 84 32 L84 44 Q89 44 89 49 L89 52 Q89 57 84 57 L74 57 Z" fill={SKIN} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {spark(24, 26, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  nearArrow: scene(
    <G>
      <Path d="M14 52 L26 38 L38 52 L38 74 L14 74 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M62 52 L74 38 L86 52 L86 74 L62 74 Z" fill={ORANGE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Rect x="22" y="58" width="8" height="16" fill={INKD} />
      <Rect x="70" y="58" width="8" height="16" fill={INKD} />
      <Path d="M42 44 L58 44" stroke={REDD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M42 44 L47 40 M42 44 L47 48 M58 44 L53 40 M58 44 L53 48" stroke={REDD} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <Circle cx="26" cy="30" r="4" fill={YEL} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  fastBolt: scene(
    <G>
      <Path d="M56 10 L30 54 L46 54 L40 90 L72 42 L54 42 Z" fill={YEL} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M12 30 L26 30 M8 48 L24 48 M14 66 L28 66" stroke={BLUED} strokeWidth="3" strokeLinecap="round" />
      <Path d="M74 24 L88 24 M78 70 L92 70" stroke={BLUED} strokeWidth="3" strokeLinecap="round" />
      {spark(80, 46, 5, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  joyfulDance: scene(
    <G>
      {kid({
        shirt: PINKD, scarf: true, face: 'happy', hair: 'girl', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q26 42 24 32" />
            <Path d="M62 50 Q74 42 76 32" />
          </G>
        ),
      })}
      <Path d="M18 22 L18 34 M18 22 Q24 20 26 24" fill="none" stroke={INKD} strokeWidth="2.2" strokeLinecap="round" />
      <Circle cx="15" cy="35" r="3.4" fill={INKD} />
      <Path d="M82 18 L82 30 M82 18 Q88 16 90 20" fill="none" stroke={INKD} strokeWidth="2.2" strokeLinecap="round" />
      <Circle cx="79" cy="31" r="3.4" fill={INKD} />
      {spark(50, 10, 4, PINKD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  slowTurtle: scene(
    <G>
      <Path d="M24 62 Q24 40 50 40 Q76 40 76 62 Q76 68 68 68 L32 68 Q24 68 24 62 Z" fill={GREEN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M38 48 Q50 44 62 48 M36 58 Q50 54 64 58" fill="none" stroke={GREEND} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="82" cy="54" r="9" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      {eyes(82, 53, 4)}
      <Path d="M32 68 L28 78 M68 68 L72 78" stroke={INKD} strokeWidth="4" strokeLinecap="round" />
      <Circle cx="18" cy="20" r="8" fill={AMB} stroke={INK} strokeWidth="2.2" />
      <Path d="M8 84 Q50 78 92 84" fill="none" stroke={GREEND} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  newTag: scene(
    <G>
      <Path d="M36 24 L22 34 L30 46 L36 42 L36 80 L64 80 L64 42 L70 46 L78 34 L64 24 Q50 32 36 24 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M64 30 L82 22 L90 30 L72 44 L64 38 Z" fill={YEL} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="82" cy="28" r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      {spark(24, 20, 5, AMBD)}
      {spark(78, 58, 4, PINKD)}
      {sigStar(50, 58, 6)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  farMountain: scene(
    <G>
      <Path d="M58 44 L72 24 L86 44 Z" fill={GRAY} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M66 34 L72 24 L78 34 L74 37 L72 34 L69 37 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M8 88 Q30 60 46 50 Q58 42 70 44" fill="none" stroke={WOODD} strokeWidth="4" strokeLinecap="round" />
      <Path d="M14 84 Q32 62 46 52" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="4 4" />
      <Path d="M14 52 L22 40 L30 52 L30 66 L14 66 Z" fill={ORANGE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="18" cy="16" r="7" fill={AMB} stroke={INK} strokeWidth="2" />
      <Path d="M36 44 Q42 38 48 44" fill="none" stroke={BLUED} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  shortFigure: scene(
    <G>
      <Rect x="74" y="14" width="10" height="70" rx="3" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <Path d="M74 26 L80 26 M74 38 L80 38 M74 50 L80 50 M74 62 L80 62" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <Circle cx="42" cy="48" r="11" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M42 59 L42 74" stroke={GREEN} strokeWidth="9" strokeLinecap="round" />
      <Path d="M42 74 L36 84 M42 74 L48 84" stroke={INKD} strokeWidth="5" strokeLinecap="round" fill="none" />
      <Path d="M42 62 L30 68 M42 62 L54 68" stroke="#F6C48F" strokeWidth="5" strokeLinecap="round" fill="none" />
      {eyes(42, 49, 5)}
      <Path d="M56 48 L72 48" stroke={REDD} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 3" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  shortRibbon: scene(
    <G>
      <Path d="M32 44 Q50 36 68 44 L68 58 Q50 66 32 58 Z" fill={PURPLE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="34" cy="51" r="4" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Circle cx="66" cy="51" r="4" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M32 72 L68 72" stroke={INKD} strokeWidth="2" strokeLinecap="round" strokeDasharray="5 4" />
      <Path d="M32 66 L32 78 M68 66 L68 78" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
      <Path d="M20 30 Q26 24 32 30 M68 30 Q74 24 80 30" fill="none" stroke={GRAY} strokeWidth="2" strokeLinecap="round" strokeDasharray="3 4" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  hungryBelly: scene(
    <G>
      {kid({
        shirt: GREEN, scarf: true, face: 'o', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 54 Q44 62 48 64" />
            <Path d="M62 54 Q56 62 52 64" />
          </G>
        ),
      })}
      <Path d="M72 14 Q84 10 86 20 Q88 30 78 32 L74 40 L68 34 L74 28 Q68 20 72 14 Z" fill={ORANGE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="66" cy="38" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      <Path d="M40 66 Q50 62 60 66" fill="none" stroke={GREEND} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M42 72 Q50 68 58 72" fill="none" stroke={GREEND} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  cleanSparkle: scene(
    <G>
      <Path d="M36 24 L22 34 L30 46 L36 42 L36 80 L64 80 L64 42 L70 46 L78 34 L64 24 Q50 32 36 24 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="20" cy="24" r="6" fill={BLUE} stroke={INK} strokeWidth="1.8" opacity="0.7" />
      <Circle cx="82" cy="34" r="5" fill={BLUE} stroke={INK} strokeWidth="1.8" opacity="0.7" />
      <Circle cx="76" cy="64" r="4" fill={BLUE} stroke={INK} strokeWidth="1.6" opacity="0.7" />
      {spark(28, 56, 5, AMBD)}
      {spark(58, 16, 4, PINKD)}
      {sigStar(50, 58, 6)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  thirstyDrink: scene(
    <G>
      {kid({
        shirt: BLUE, scarf: true, face: 'open', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 44 70 38" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Path d="M64 24 L78 24 L76 40 L66 40 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M65 30 L77 30" stroke={BLUED} strokeWidth="2" strokeLinecap="round" />
      <Path d="M46 38 Q50 44 54 38 Q50 41 46 38 Z" fill={PINKD} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M70 16 Q67 21 70 23 Q73 21 70 16 Z" fill={BLUE} stroke={INK} strokeWidth="1.4" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  fatBelly: scene(
    <G>
      {kid({
        shirt: ORANGE, scarf: true, face: 'happy', hair: 'boy', belly: 1.4, arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 58 71 66" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Ellipse cx="50" cy="62" rx="17" ry="13" fill={ORANGE} stroke={INK} strokeWidth="2.2" />
      {blush(50, 34, 10)}
      <Path d="M38 60 Q50 56 62 60" fill="none" stroke={AMBD} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  thinFigure: scene(
    <G>
      <Circle cx="50" cy="20" r="11" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      <Path d="M42 34 L58 34 L60 66 L40 66 Z" fill={PURPLE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M42 38 L30 54 M58 38 L70 54" stroke="#F6C48F" strokeWidth="4" strokeLinecap="round" fill="none" />
      <Path d="M45 66 L43 84 M55 66 L57 84" stroke={INKD} strokeWidth="4" strokeLinecap="round" fill="none" />
      {eyes(50, 21, 5)}
      <Path d="M46 27 Q50 25 54 27" fill="none" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M44 48 Q50 50 56 48" fill="none" stroke={INKD} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="3 3" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  comfyRest: scene(
    <G>
      <Path d="M10 30 L10 84 M90 30 L90 84" stroke={WOODD} strokeWidth="5" strokeLinecap="round" />
      <Path d="M10 36 Q50 72 90 36 L90 44 Q50 78 10 44 Z" fill={GREEN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="38" cy="46" r="10" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M46 50 Q62 56 76 48" fill="none" stroke={BLUE} strokeWidth="8" strokeLinecap="round" />
      <Path d="M32 44 Q36 42 40 44" fill="none" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M20 20 Q30 14 40 20 M56 16 Q66 10 76 16" fill="none" stroke={BLUED} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M10 30 L4 22 M90 30 L96 22" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  hurtPain: scene(
    <G>
      {kid({
        shirt: RED, scarf: true, face: 'o', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q32 38 36 28" />
            <Path d="M62 50 Q68 38 64 28" />
          </G>
        ),
      })}
      <Path d="M22 16 L28 24 L22 30 M78 16 L72 24 L78 30" fill="none" stroke={RED} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M46 37 Q50 34 54 37" fill="none" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M40 24 L46 26 M60 24 L54 26" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  sweetCandy: scene(
    <G>
      <Circle cx="50" cy="46" r="20" fill={PINK} stroke={INK} strokeWidth="2.6" />
      <Path d="M50 32 Q60 38 56 46 Q52 54 44 50 Q38 46 42 38" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M30 46 L16 36 L18 56 Z M70 46 L84 36 L82 56 Z" fill={PINKD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M50 66 L50 86" stroke={WOODD} strokeWidth="4" strokeLinecap="round" />
      <Path d="M28 20 Q32 14 36 20 Q32 26 28 20 Z" fill={RED} stroke={INK} strokeWidth="1.6" />
      <Path d="M68 16 Q72 10 76 16 Q72 22 68 16 Z" fill={RED} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  quietShh: scene(
    <G>
      {kid({
        shirt: PURPLE, scarf: true, face: 'smile', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q56 42 52 38" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Path d="M50 44 L50 34" stroke="#F6C48F" strokeWidth="5" strokeLinecap="round" />
      <Path d="M82 12 Q74 20 82 28 Q76 30 72 24 Q68 16 74 10 Q78 7 82 12 Z" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {star5(18, 18, 5, YEL)}
      <Path d="M14 44 Q18 40 22 44" fill="none" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {night: true, shadow: [50, 88, 20] }
  ),
  smartBulb: scene(
    <G>
      {kid({
        shirt: YEL, scarf: true, face: 'happy', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 58 71 66" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Circle cx="50" cy="6" r="7" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M47 12 L53 12 L52 16 L48 16 Z" fill={GRAY} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M38 2 L40 5 M62 2 L60 5 M50 -2 L50 0" stroke={AMBD} strokeWidth="2" strokeLinecap="round" />
      <Rect x="66" y="44" width="16" height="22" rx="2" fill={BLUE} stroke={INK} strokeWidth="2" transform="rotate(10 74 55)" />
      <Path d="M70 50 L79 52 M70 55 L79 57" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  simpleCheck: scene(
    <G>
      <Circle cx="50" cy="50" r="30" fill="#FFFFFF" stroke={GREEND} strokeWidth="3" />
      <Path d="M34 50 L46 62 L68 38" fill="none" stroke={GREEN} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      {spark(22, 22, 4, GREEND)}
      {spark(80, 78, 4, GREEND)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  oldBook: scene(
    <G>
      <Path d="M50 30 Q36 22 22 28 L22 74 Q36 68 50 76 Q64 68 78 74 L78 28 Q64 22 50 30 Z" fill="#FFF3D6" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 30 L50 76" stroke={INK} strokeWidth="2" />
      <Path d="M28 38 Q38 34 46 38 M28 48 Q38 44 46 48 M54 38 Q62 34 72 38 M54 48 Q62 44 72 48" fill="none" stroke={GRAY} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M22 28 L14 20 M22 34 L13 30 M27 27 L22 17" stroke={GRAY} strokeWidth="1.6" strokeLinecap="round" />
      <Path d="M14 20 Q20 26 27 27 M13 30 Q20 33 22 34" fill="none" stroke={GRAY} strokeWidth="1.4" />
      <Path d="M64 62 Q70 58 74 62" fill="none" stroke={WOODD} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  cuteCat: scene(
    <G>
      <Circle cx="50" cy="52" r="24" fill={ORANGE} stroke={INK} strokeWidth="2.6" />
      <Path d="M32 36 L28 18 L44 28 Z M68 36 L72 18 L56 28 Z" fill={ORANGE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M33 32 L31 23 L40 28 Z M67 32 L69 23 L60 28 Z" fill={PINK} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Circle cx="42" cy="50" r="3.4" fill={INKD} />
      <Circle cx="58" cy="50" r="3.4" fill={INKD} />
      <Path d="M47 58 Q50 61 53 58" fill="none" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      {blush(50, 58, 13)}
      <Path d="M26 52 L14 50 M27 58 L16 60 M74 52 L86 50 M73 58 L84 60" stroke={INKD} strokeWidth="1.6" strokeLinecap="round" />
      <Path d="M82 20 Q86 14 90 20 Q86 26 82 20 Z" fill={RED} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  hardPuzzle: scene(
    <G>
      <Path d="M20 30 L42 30 L42 38 Q46 34 50 38 Q54 42 50 46 L50 54 L20 54 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M52 30 L80 30 L80 54 L58 54 L58 46 Q54 42 58 38 Q62 34 58 30 Z" fill={GREEN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" opacity="0.45" />
      <Path d="M20 56 L50 56 L50 82 L20 82 Z" fill={ORANGE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M58 62 L80 62 L80 82 L58 82 Z" fill="none" stroke={GRAY} strokeWidth="2.2" strokeDasharray="5 4" strokeLinejoin="round" />
      <Path d="M64 68 Q69 64 69 69 Q69 73 65 74" fill="none" stroke={REDD} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="66" cy="78" r="2" fill={REDD} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  youngSprout: scene(
    <G>
      <Path d="M50 84 L50 46" stroke={GREEND} strokeWidth="4" strokeLinecap="round" />
      <Path d="M50 52 Q32 52 26 34 Q44 32 50 46 Z" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M50 46 Q68 46 74 28 Q56 26 50 40 Z" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M50 40 Q46 26 50 16 Q56 26 52 38 Z" fill={GREEND} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M28 84 Q50 78 72 84 L72 90 L28 90 Z" fill={WOOD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="82" cy="16" r="7" fill={AMB} stroke={INK} strokeWidth="2" />
      {spark(20, 22, 4, GREEND)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  strangeFace: scene(
    <G>
      <Circle cx="50" cy="50" r="28" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <Circle cx="40" cy="44" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Circle cx="40" cy="44" r="2.6" fill={INKD} />
      <Circle cx="62" cy="46" r="3" fill={INKD} />
      <Path d="M38 66 Q46 60 54 66 Q60 70 64 64" fill="none" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M32 30 Q38 24 44 28 M58 30 Q64 26 68 30" fill="none" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
      <Path d="M78 24 Q84 18 84 26 Q84 32 79 33" fill="none" stroke={PURPLE} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="79" cy="38" r="2" fill={PURPLE} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  warmHeart: scene(
    <G>
      {kid({
        shirt: RED, scarf: true, face: 'happy', hair: 'boy', arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q74 40 76 30" />
            <Path d="M38 50 Q30 58 29 66" />
          </G>
        ),
      })}
      <Path d="M76 14 Q82 6 88 14 Q94 22 76 34 Q58 22 64 14 Q70 6 76 14 Z" fill="url(#heartG)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M70 6 Q72 2 74 5 M82 5 Q84 1 86 4" fill="none" stroke={ORANGE} strokeWidth="2.2" strokeLinecap="round" />
      {spark(20, 22, 4, REDD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  easyPath: scene(
    <G>
      <Path d="M10 30 Q40 44 62 62 Q78 74 92 78 L92 90 L10 90 Z" fill={GREEN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M16 40 Q42 52 64 68" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 5" />
      <Circle cx="34" cy="36" r="9" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M38 44 L52 54" stroke={BLUE} strokeWidth="7" strokeLinecap="round" />
      <Path d="M52 54 L62 58 M52 54 L58 64" stroke={INKD} strokeWidth="4" strokeLinecap="round" fill="none" />
      {eyes(34, 37, 4)}
      <Circle cx="86" cy="20" r="7" fill={AMB} stroke={INK} strokeWidth="2" />
      {spark(62, 30, 4, GREEND)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  scaredFace: scene(
    <G>
      {kid({ shirt: PURPLE, scarf: true, face: 'o', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M38 50 Q32 38 38 28" />
          <Path d="M62 50 Q68 38 62 28" />
        </G>
      )})}
      <Path d="M22 22 L28 28 M78 22 L72 28" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M30 62 Q28 70 33 72 M70 62 Q72 70 67 72" fill="none" stroke={BLUED} strokeWidth="2.4" strokeLinecap="round" />
      {cloud(22, 16, 0.7, 0.7)}
      {cloud(80, 14, 0.6, 0.7)}
    </G>,
    {night: true, shadow: [50, 88, 20] }
  ),
  brokenDevice: scene(
    <G>
      <Rect x="34" y="22" width="32" height="52" rx="6" fill={INKD} stroke={INK} strokeWidth="2.6" />
      <Rect x="39" y="28" width="22" height="34" rx="3" fill="#FFFFFF" />
      <Path d="M42 30 L52 42 L47 50 L58 62" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M38 70 L62 70 M46 76 L54 76" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M70 30 L80 40 M80 30 L70 40" stroke={REDD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M20 36 L28 42 M24 52 L30 56" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  satisfiedFace: scene(
    <G>
      {kid({ shirt: GREEN, scarf: true, face: 'happy', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M62 50 Q74 46 76 36" />
          <Path d="M38 50 Q31 58 30 66" />
        </G>
      )})}
      <Path d="M76 36 Q74 26 80 24 Q86 28 82 38 L88 38 Q90 48 84 52 L74 52" fill={SKIN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {spark(24, 24, 1, AMB)}
      {spark(82, 62, 0.8, AMB)}
      {sigStar(22, 52, 5)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  sadTear: scene(
    <G>
      {kid({ shirt: BLUE, scarf: true, face: 'o', arms: armsDown() })}
      <Path d="M40 36 Q38 44 43 46 Q48 44 46 36 Q43 32 40 36" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <Path d="M56 36 Q54 44 59 46 Q64 44 62 36 Q59 32 56 36" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      {cloud(50, 12, 1, 0.9)}
      <Path d="M34 20 L32 28 M50 22 L48 30 M66 20 L64 28" stroke={BLUED} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {blue: true, shadow: [50, 88, 20] }
  ),
  seriousStudy: scene(
    <G>
      {kid({ shirt: AMB, scarf: true, face: 'smile', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M62 50 Q70 58 68 66" />
          <Path d="M38 50 Q30 58 32 66" />
        </G>
      )})}
      <Circle cx="43" cy="29" r="7" fill="none" stroke={INKD} strokeWidth="2" />
      <Circle cx="57" cy="29" r="7" fill="none" stroke={INKD} strokeWidth="2" />
      <Path d="M50 29 L50 29 M36 29 L33 27 M64 29 L67 27" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
      <Rect x="28" y="68" width="44" height="16" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Path d="M34 74 L66 74 M34 79 L58 79" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
      <Path d="M68 66 L76 58 L79 61 L71 69 Z" fill={YEL} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  specialStarSpotlight: scene(
    <G>
      <Path d="M38 8 L62 8 L84 78 L16 78 Z" fill={YEL} opacity="0.35" />
      <Rect x="36" y="4" width="28" height="8" rx="3" fill={INKD} stroke={INK} strokeWidth="2" />
      {star5(50, 48, 18, AMB)}
      <Path d="M50 34 L53 43 L62 43 L55 49 L57 58 L50 53 L43 58 L45 49 L38 43 L47 43 Z" fill="#FFFFFF" opacity="0.85" />
      {star5(20, 36, 6, GRAY)}
      {star5(82, 34, 6, GRAY)}
      {star5(24, 66, 5, GRAY)}
      {star5(78, 66, 5, GRAY)}
      {spark(50, 72, 1, AMB)}
    </G>,
    {night: true, shadow: [50, 86, 24] }
  ),
  freshVegetable: scene(
    <G>
      <Path d="M22 52 Q36 36 58 42 Q74 46 80 52 Q74 58 58 62 Q36 68 22 52 Z" fill={BLUE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M22 52 L12 42 L14 52 L12 62 Z" fill={BLUED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="68" cy="50" r="3" fill={INKD} />
      <Path d="M46 44 Q50 52 46 60" fill="none" stroke={INK} strokeWidth="2" />
      <Path d="M28 76 Q34 64 44 68 Q52 60 60 68 Q68 62 74 74 Q60 84 28 76 Z" fill={GREEN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M36 70 Q38 76 34 78 M58 68 Q60 74 56 77" fill="none" stroke={GREEND} strokeWidth="1.8" />
      <Path d="M32 30 Q30 36 35 37 Q40 36 38 30 Q35 26 32 30 M62 26 Q60 32 65 33 Q70 32 68 26 Q65 22 62 26" fill={BLUE} stroke={INK} strokeWidth="1.6" />
      {spark(82, 28, 0.9, AMB)}
    </G>,
    {shadow: [50, 88, 26] }
  ),
  anxiousClock: scene(
    <G>
      {kid({ x: 38, shirt: RED, scarf: true, face: 'o', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M50 50 Q58 44 60 36" />
          <Path d="M26 50 Q20 58 21 66" />
        </G>
      )})}
      <Circle cx="76" cy="30" r="15" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M76 30 L76 20 M76 30 L84 34" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="76" cy="30" r="2.4" fill={REDD} />
      <Path d="M20 30 Q18 36 23 37 Q28 36 26 30 Q23 26 20 30" fill={BLUE} stroke={INK} strokeWidth="1.6" />
      <Path d="M28 82 L24 88 M46 82 L50 88" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M64 58 L72 52 M68 66 L76 62" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [42, 88, 20] }
  ),
  importantFlag: scene(
    <G>
      <Path d="M14 82 L38 40 L56 66 L68 48 L88 82 Z" fill={GREEN} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M38 40 L46 54 L32 56 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M38 40 L38 18" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M38 18 L60 23 L38 30 Z" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {sigStar(49, 24, 4)}
      {spark(70, 22, 1, AMB)}
      {spark(22, 20, 0.8, AMB)}
      <Circle cx="82" cy="18" r="7" fill={YEL} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 86, 28] }
  ),
  mainHighlight: scene(
    <G>
      <Circle cx="50" cy="52" r="22" fill={AMB} stroke={INK} strokeWidth="2.6" />
      <Circle cx="50" cy="52" r="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M50 30 L50 44 M50 60 L50 74 M28 52 L42 52 M58 52 L72 52 M35 37 L45 47 M55 57 L65 67 M65 37 L55 47 M45 57 L35 67" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="18" cy="28" r="9" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Circle cx="84" cy="28" r="9" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Circle cx="18" cy="78" r="9" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Circle cx="84" cy="78" r="9" fill={GRAY} stroke={INK} strokeWidth="2" />
      {spark(50, 16, 1, AMB)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  returnArrow: scene(
    <G>
      <Path d="M28 48 L50 30 L72 48 L72 76 L28 76 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M24 50 L50 28 L76 50" fill="none" stroke={REDD} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x="43" y="58" width="14" height="18" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Path d="M78 34 Q88 22 76 14 Q64 8 56 16" fill="none" stroke={BLUED} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M50 12 L56 16 L50 22 Z" fill={BLUED} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {spark(84, 62, 0.8, AMB)}
    </G>,
    {shadow: [50, 84, 26] }
  ),
  callingName: scene(
    <G>
      {kid({ x: 38, shirt: BLUE, scarf: true, face: 'open', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M50 50 Q60 42 62 34" />
          <Path d="M26 50 Q20 58 21 66" />
        </G>
      )})}
      <Path d="M58 30 Q66 24 74 28" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M62 36 Q74 32 82 38" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M64 22 Q78 14 90 22" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Rect x="66" y="52" width="26" height="16" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M72 68 L68 76 L78 68" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {spark(88, 50, 0.7, AMB)}
    </G>,
    {shadow: [38, 88, 20] }
  ),
  openDoorAction: scene(
    <G>
      <Rect x="30" y="16" width="40" height="68" rx="4" fill={WOOD} stroke={INK} strokeWidth="2.6" />
      <Path d="M30 16 L14 24 L14 84 L30 84 Z" fill={WOODD} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M38 26 L62 26 L62 50 L38 50 Z M38 58 L62 58 L62 76 L38 76 Z" fill="none" stroke={INK} strokeWidth="1.8" opacity="0.5" />
      <Circle cx="64" cy="52" r="3.4" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M76 30 L88 26 M78 44 L92 44 M76 58 L88 62" stroke={AMB} strokeWidth="2.6" strokeLinecap="round" />
      {spark(86, 74, 0.8, AMB)}
    </G>,
    {shadow: [50, 88, 26] }
  ),
  seeEyes: scene(
    <G>
      <Path d="M16 50 Q50 26 84 50 Q50 74 16 50 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <Circle cx="50" cy="50" r="13" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Circle cx="50" cy="50" r="6" fill={INKD} />
      <Circle cx="54" cy="46" r="2.6" fill="#FFFFFF" />
      <Path d="M28 34 L24 28 M50 30 L50 22 M72 34 L76 28" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {star5(84, 20, 7, AMB)}
      <Path d="M70 26 L62 36" stroke={AMBD} strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
      {spark(16, 20, 0.8, AMB)}
    </G>,
    {shadow: [50, 84, 26] }
  ),
  comeArrow: scene(
    <G>
      <Path d="M56 44 L76 30 L96 44 L96 74 L56 74 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M52 46 L76 28 L100 46" fill="none" stroke={REDD} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x="69" y="56" width="14" height="18" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Path d="M12 56 L44 56" stroke={GREEND} strokeWidth="4" strokeLinecap="round" />
      <Path d="M36 48 L46 56 L36 64 Z" fill={GREEND} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {kid({ x: 24, s: 0.85, shirt: GREEN, scarf: true, face: 'happy', arms: armsDown() })}
    </G>,
    {shadow: [50, 86, 28] }
  ),
  goArrow: scene(
    <G>
      {kid({ x: 30, shirt: RED, scarf: true, face: 'smile', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M42 50 Q50 56 52 64" />
          <Path d="M18 50 Q12 58 13 66" />
        </G>
      )})}
      <Rect x="48" y="62" width="18" height="14" rx="3" fill={BLUE} stroke={INK} strokeWidth="2.2" />
      <Path d="M54 62 Q57 56 60 62" fill="none" stroke={INK} strokeWidth="2" />
      <Path d="M56 30 L86 30" stroke={REDD} strokeWidth="4" strokeLinecap="round" />
      <Path d="M78 22 L90 30 L78 38 Z" fill={REDD} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M10 82 L34 82 M58 82 L88 82" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="5 4" />
    </G>,
    {shadow: [30, 88, 20] }
  ),
  knowPerson: scene(
    <G>
      {kid({ x: 32, s: 0.9, shirt: BLUE, scarf: true, face: 'happy', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M43 50 Q50 54 54 52" />
          <Path d="M21 50 Q15 58 16 66" />
        </G>
      )})}
      {kid({ x: 70, s: 0.9, shirt: PINK, hair: 'girl', face: 'happy', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M59 50 Q54 54 50 52" />
          <Path d="M81 50 Q87 58 86 66" />
        </G>
      )})}
      <Rect x="18" y="6" width="24" height="11" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="58" y="6" width="24" height="11" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Path d="M23 11 L37 11 M63 11 L77 11" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
      {spark(51, 28, 0.8, AMB)}
    </G>,
    {shadow: [50, 88, 28] }
  ),
  liveHouseKid: scene(
    <G>
      <Path d="M18 52 L50 28 L82 52 L82 80 L18 80 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M14 54 L50 26 L86 54" fill="none" stroke={REDD} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x="62" y="32" width="9" height="16" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Path d="M66 26 Q62 20 66 14 Q70 20 66 26" fill="none" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
      <Rect x="24" y="60" width="14" height="12" rx="2" fill={BLUE} stroke={INK} strokeWidth="2" />
      {kid({ x: 56, s: 0.8, shirt: AMB, scarf: true, face: 'happy', arms: armsDown() })}
      <Path d="M20 86 L80 86" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 28] }
  ),
  doAction: scene(
    <G>
      {kid({ x: 36, shirt: ORANGE, scarf: true, face: 'smile', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M48 50 Q58 42 62 32" />
          <Path d="M24 50 Q18 58 19 66" />
        </G>
      )})}
      <Path d="M62 32 L72 22 L78 28 L68 38 Z" fill={GRAY} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M64 34 L56 48" stroke={WOODD} strokeWidth="3.4" strokeLinecap="round" />
      <Rect x="58" y="58" width="30" height="8" rx="2" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <Path d="M62 66 L62 80 M84 66 L84 80" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M52 52 L56 48 M80 50 L84 46" stroke={AMB} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [40, 88, 22] }
  ),
  sitChairKid: scene(
    <G>
      <Rect x="30" y="30" width="10" height="34" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.4" />
      <Rect x="30" y="60" width="38" height="8" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.4" />
      <Path d="M36 68 L36 84 M62 68 L62 84" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      {kid({ x: 52, s: 0.9, shirt: GREEN, scarf: true, face: 'smile', arms: armsDown() })}
      <Path d="M44 72 L44 82 M60 72 L60 82" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      {spark(82, 28, 0.8, AMB)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  loveHeartHands: scene(
    <G>
      <Path d="M50 72 C20 54 22 28 38 24 C46 22 50 30 50 34 C50 30 54 22 62 24 C78 28 80 54 50 72 Z" fill="url(#heartG)" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M34 34 Q38 30 42 32" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <Path d="M18 76 Q30 64 42 68 L42 80 Q28 84 18 76 Z M82 76 Q70 64 58 68 L58 80 Q72 84 82 76 Z" fill={SKIN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {spark(20, 22, 0.9, PINKD)}
      {spark(82, 20, 0.9, PINKD)}
      {spark(50, 12, 0.8, AMB)}
    </G>,
    {shadow: [50, 86, 24] }
  ),
  phoneCall: scene(
    <G>
      {kid({ shirt: BLUE, scarf: true, face: 'happy', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M62 48 Q74 40 74 30" />
          <Path d="M38 50 Q31 58 30 66" />
        </G>
      )})}
      <Rect x="68" y="18" width="11" height="19" rx="3" fill={INKD} stroke={INK} strokeWidth="2" transform="rotate(14 73 27)" />
      <Path d="M84 22 Q90 28 84 34 M89 18 Q98 28 89 38" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  helloWavePhone: scene(
    <G>
      {kid({ x: 38, shirt: AMB, scarf: true, face: 'open', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M50 48 Q60 40 60 30" />
          <Path d="M26 50 Q18 42 16 34" />
        </G>
      )})}
      <Rect x="54" y="18" width="11" height="19" rx="3" fill={INKD} stroke={INK} strokeWidth="2" transform="rotate(12 59 27)" />
      <Rect x="66" y="10" width="28" height="18" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M72 28 L68 36 L78 28" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M72 19 L88 19 M75 24 L85 24" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
      <Path d="M14 26 Q10 20 14 16 M18 30 Q13 24 17 18" fill="none" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [38, 88, 20] }
  ),
  thinkBubble: scene(
    <G>
      {kid({ x: 36, shirt: PURPLE, scarf: true, face: 'smile', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M48 50 Q52 42 48 36" />
          <Path d="M24 50 Q18 58 19 66" />
        </G>
      )})}
      <Circle cx="58" cy="30" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      <Circle cx="66" cy="22" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      <Path d="M72 8 Q90 8 90 24 Q90 40 76 40 Q62 40 62 24 Q62 10 72 8 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M76 32 C66 28 66 16 73 16 C75 16 76 18 76 19 C76 18 77 16 79 16 C86 16 86 28 76 32 Z" fill="url(#appleG)" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M76 16 Q76 12 79 10" fill="none" stroke={GREEND} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [36, 88, 20] }
  ),
  likeHeart: scene(
    <G>
      {kid({ x: 36, shirt: PINK, hair: 'girl', scarf: true, face: 'happy', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M48 50 Q58 54 62 60" />
          <Path d="M24 50 Q18 58 19 66" />
        </G>
      )})}
      <Circle cx="72" cy="62" r="16" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M72 70 C62 63 63 53 68 52 C70 51 72 54 72 56 C72 54 74 51 76 52 C81 53 82 63 72 70 Z" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M60 54 Q72 60 84 54 M62 74 Q72 68 82 74" fill="none" stroke={INK} strokeWidth="1.6" opacity="0.5" />
      {spark(86, 34, 0.9, PINKD)}
      {spark(20, 24, 0.8, AMB)}
    </G>,
    {shadow: [40, 88, 24] }
  ),
  studyBookKid: scene(
    <G>
      {kid({ shirt: BLUE, scarf: true, face: 'smile', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M62 50 Q70 58 68 66" />
          <Path d="M38 50 Q30 58 32 66" />
        </G>
      )})}
      <Path d="M24 64 Q37 58 50 64 Q63 58 76 64 L76 80 Q63 74 50 80 Q37 74 24 80 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 64 L50 80" stroke={INK} strokeWidth="2" />
      <Path d="M30 68 L44 66 M30 73 L44 71 M56 66 L70 68 M56 71 L70 73" stroke={GRAY} strokeWidth="1.8" strokeLinecap="round" />
      {spark(22, 26, 0.9, AMB)}
      {spark(80, 24, 0.9, AMB)}
      {star5(84, 44, 5, AMB)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  exitArrow: scene(
    <G>
      <Rect x="22" y="16" width="36" height="68" rx="4" fill={WOOD} stroke={INK} strokeWidth="2.6" />
      <Rect x="28" y="24" width="24" height="22" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" opacity="0.7" />
      <Circle cx="52" cy="52" r="3" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Path d="M58 50 L84 50" stroke={GREEND} strokeWidth="5" strokeLinecap="round" />
      <Path d="M76 40 L90 50 L76 60 Z" fill={GREEND} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M16 84 L88 84" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="5 4" />
      {spark(88, 24, 0.8, AMB)}
    </G>,
    {shadow: [50, 88, 26] }
  ),
  waitClockKid: scene(
    <G>
      {kid({ x: 34, shirt: AMB, scarf: true, face: 'smile', arms: armsDown() })}
      <Rect x="16" y="66" width="36" height="7" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <Path d="M20 73 L20 84 M48 73 L48 84" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M66 22 L86 22 L80 42 L86 62 L66 62 L72 42 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M70 28 L82 28 L78 38 Z M72 58 L80 58 L76 48 Z" fill={YEL} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <Path d="M76 38 L76 48" stroke={AMBD} strokeWidth="2" strokeDasharray="2 2" />
      <Rect x="63" y="18" width="26" height="6" rx="3" fill={WOODD} stroke={INK} strokeWidth="1.8" />
      <Rect x="63" y="62" width="26" height="6" rx="3" fill={WOODD} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [40, 88, 24] }
  ),
  enterArrow: scene(
    <G>
      <Rect x="52" y="16" width="36" height="68" rx="4" fill={WOOD} stroke={INK} strokeWidth="2.6" />
      <Rect x="58" y="24" width="24" height="22" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" opacity="0.7" />
      <Circle cx="60" cy="52" r="3" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Path d="M14 50 L42 50" stroke={BLUED} strokeWidth="5" strokeLinecap="round" />
      <Path d="M34 40 L48 50 L34 60 Z" fill={BLUED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M12 84 L88 84" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="5 4" />
      {spark(20, 24, 0.8, AMB)}
    </G>,
    {shadow: [50, 88, 26] }
  ),
  searchFind: scene(
    <G>
      {kid({ x: 32, shirt: GREEN, scarf: true, face: 'smile', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M44 50 Q54 52 58 58" />
          <Path d="M20 50 Q14 58 15 66" />
        </G>
      )})}
      <Circle cx="70" cy="52" r="14" fill={BLUE} opacity="0.35" stroke={INK} strokeWidth="2.6" />
      <Path d="M80 62 L90 74" stroke={INKD} strokeWidth="4.4" strokeLinecap="round" />
      <Circle cx="70" cy="50" r="5" fill="none" stroke={YEL} strokeWidth="2.6" />
      <Path d="M74 54 L80 60 M77 51 L82 56" stroke={YEL} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M62 44 Q66 40 72 41" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      {spark(88, 28, 0.8, AMB)}
    </G>,
    {shadow: [34, 88, 20] }
  ),
  wearShirt: scene(
    <G>
      {kid({ shirt: RED, scarf: true, face: 'happy', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M38 50 Q28 38 30 26" />
          <Path d="M62 50 Q72 38 70 26" />
        </G>
      )})}
      <Path d="M28 22 L40 16 Q50 24 60 16 L72 22 L66 34 L62 30 L62 52 L38 52 L38 30 L34 34 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" opacity="0.92" />
      <Path d="M40 16 Q50 24 60 16" fill="none" stroke={INK} strokeWidth="2" />
      {spark(16, 44, 0.8, AMB)}
      {spark(86, 44, 0.8, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  tellSecret: scene(
    <G>
      {kid({ x: 34, s: 0.9, shirt: BLUE, scarf: true, face: 'open', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M45 50 Q52 44 54 36" />
          <Path d="M23 50 Q17 58 18 66" />
        </G>
      )})}
      {kid({ x: 72, s: 0.9, shirt: GREEN, face: 'smile', arms: armsDown() })}
      <Path d="M50 30 Q56 26 62 30" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M48 36 Q56 32 64 36" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      <Rect x="14" y="8" width="30" height="15" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Path d="M24 23 L20 30 L30 23" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M20 15 L38 15" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 28] }
  ),
  introduceFriends: scene(
    <G>
      {kid({ x: 20, s: 0.85, shirt: GREEN, face: 'smile', arms: armsDown() })}
      {kid({ x: 50, s: 0.95, shirt: AMB, scarf: true, face: 'happy', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M38 50 Q28 46 24 40" />
          <Path d="M62 50 Q72 46 76 40" />
        </G>
      )})}
      {kid({ x: 80, s: 0.85, shirt: PINK, hair: 'girl', face: 'smile', arms: armsDown() })}
      <Path d="M30 24 Q40 16 48 22 M70 24 Q60 16 52 22" fill="none" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 3" />
      {spark(50, 12, 0.8, AMB)}
    </G>,
    {shadow: [50, 88, 30] }
  ),
  feelThink: scene(
    <G>
      {kid({ shirt: ORANGE, scarf: true, face: 'o', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M62 50 Q66 36 58 26" />
          <Path d="M38 50 Q31 58 30 66" />
        </G>
      )})}
      <Circle cx="82" cy="20" r="10" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <Path d="M82 6 L82 2 M94 12 L98 9 M70 12 L66 9 M96 24 L100 24" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M24 30 Q22 36 27 37 Q32 36 30 30 Q27 26 24 30" fill={BLUE} stroke={INK} strokeWidth="1.6" />
      <Path d="M72 48 Q76 42 74 36 M80 52 Q84 46 82 40" fill="none" stroke={REDD} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  giveGift: scene(
    <G>
      {kid({ x: 34, shirt: PINK, hair: 'girl', scarf: true, face: 'happy', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M46 50 Q56 52 62 56" />
          <Path d="M22 50 Q16 58 17 66" />
        </G>
      )})}
      <Rect x="58" y="52" width="30" height="24" rx="3" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Rect x="55" y="46" width="36" height="9" rx="3" fill={PINKD} stroke={INK} strokeWidth="2.2" />
      <Path d="M73 46 L73 76" stroke={YEL} strokeWidth="4" />
      <Path d="M73 46 Q64 36 60 42 Q62 48 73 46 Q84 36 88 42 Q86 48 73 46" fill={YEL} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {spark(88, 28, 0.9, AMB)}
      {spark(20, 22, 0.8, AMB)}
    </G>,
    {shadow: [40, 88, 24] }
  ),
  playBall: scene(
    <G>
      {kid({ x: 38, shirt: GREEN, scarf: true, face: 'happy', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M50 50 Q60 44 62 36" />
          <Path d="M26 50 Q18 56 16 64" />
        </G>
      )})}
      <Circle cx="72" cy="66" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M72 58 L78 64 L74 72 L66 72 L62 64 Z" fill={INKD} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M66 56 L62 60 M82 60 L78 64 M76 76 L74 72" stroke={INK} strokeWidth="1.6" />
      <Path d="M44 78 L56 72" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M16 84 L88 84" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
      {spark(84, 26, 0.9, AMB)}
    </G>,
    {shadow: [44, 88, 24] }
  ),
  askQuestionBubble: scene(
    <G>
      <Path d="M20 18 Q20 10 30 10 L70 10 Q80 10 80 20 L80 54 Q80 64 70 64 L44 64 L32 78 L34 64 L30 64 Q20 64 20 54 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M42 28 Q42 20 50 20 Q58 20 58 28 Q58 34 50 38 L50 44" fill="none" stroke={AMBD} strokeWidth="5" strokeLinecap="round" />
      <Circle cx="50" cy="52" r="3.4" fill={AMBD} />
      {kid({ x: 84, s: 0.75, shirt: BLUE, scarf: true, face: 'o', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M76 50 Q70 42 70 34" />
          <Path d="M92 50 Q96 58 95 66" />
        </G>
      )})}
      {spark(14, 72, 0.8, AMB)}
    </G>,
    {shadow: [50, 86, 26] }
  ),
  washHands: scene(
    <G>
      <Path d="M38 12 L62 12 L62 22 L54 22 L54 30 L46 30 L46 22 L38 22 Z" fill={GRAY} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M44 34 L44 48 M50 34 L50 52 M56 34 L56 48" stroke={BLUED} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M28 62 Q36 52 50 54 Q64 52 72 62 Q70 74 58 76 L42 76 Q30 74 28 62 Z" fill={SKIN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="38" cy="56" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" opacity="0.9" />
      <Circle cx="56" cy="52" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" opacity="0.9" />
      <Circle cx="66" cy="60" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" opacity="0.9" />
      <Circle cx="24" cy="44" r="3.4" fill={BLUE} stroke={INK} strokeWidth="1.2" opacity="0.8" />
      <Circle cx="78" cy="42" r="3.4" fill={BLUE} stroke={INK} strokeWidth="1.2" opacity="0.8" />
      <Path d="M22 82 L78 82" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  laughFace: scene(
    <G>
      <Circle cx="50" cy="50" r="32" fill={YEL} stroke={INK} strokeWidth="2.8" />
      <Path d="M32 44 Q38 38 44 44 M56 44 Q62 38 68 44" fill="none" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M34 58 Q50 74 66 58 Q50 64 34 58 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M40 62 L40 66 M50 64 L50 68 M60 62 L60 66" stroke={GRAY} strokeWidth="1.6" />
      {blush(50, 56, 20)}
      <Path d="M20 30 Q16 24 20 20 M80 30 Q84 24 80 20" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      {spark(16, 64, 0.8, AMB)}
      {spark(86, 64, 0.8, AMB)}
    </G>,
    {shadow: [50, 88, 26] }
  ),
  knowLightbulb: scene(
    <G>
      {kid({ shirt: AMB, scarf: true, face: 'happy', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M62 50 Q72 42 74 34" />
          <Path d="M38 50 Q31 58 30 66" />
        </G>
      )})}
      <Circle cx="76" cy="22" r="12" fill={YEL} stroke={INK} strokeWidth="2.4" />
      <Path d="M71 32 L81 32 L80 38 L72 38 Z" fill={GRAY} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M72 22 Q76 16 80 22" fill="none" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M76 6 L76 2 M62 12 L58 8 M90 12 L94 8 M60 24 L54 24 M92 24 L98 24" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" />
      {spark(20, 24, 0.8, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  helpHand: scene(
    <G>
      {kid({ x: 36, s: 0.9, shirt: BLUE, scarf: true, face: 'smile', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M47 50 Q56 46 62 40" />
          <Path d="M25 50 Q19 58 20 66" />
        </G>
      )})}
      <Path d="M62 40 Q70 28 82 30 Q92 34 88 46 Q84 56 72 54 L62 48 Z" fill={SKIN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M70 34 Q76 30 82 34 M68 42 Q74 38 80 42" fill="none" stroke={INK} strokeWidth="1.8" />
      <Path d="M50 72 C42 66 43 58 47 57 C49 56 50 58 50 60 C50 58 51 56 53 57 C57 58 58 66 50 72 Z" fill={RED} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {spark(84, 64, 0.8, AMB)}
      {spark(18, 24, 0.8, AMB)}
    </G>,
    {shadow: [38, 88, 22] }
  ),
  understandNod: scene(
    <G>
      {kid({ shirt: GREEN, scarf: true, face: 'happy', arms: armsDown() })}
      <Circle cx="76" cy="24" r="13" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Path d="M68 24 L74 30 L84 18" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M38 14 Q50 8 62 14" fill="none" stroke={GREEND} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 3" />
      <Path d="M58 10 L62 14 L57 17 Z" fill={GREEND} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      {spark(20, 30, 0.8, AMB)}
      {spark(84, 52, 0.7, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  startFlag: scene(
    <G>
      <Path d="M30 84 L30 16" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M30 16 L62 24 L30 34 Z" fill={GREEN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M38 22 L46 24 L38 27 Z" fill="#FFFFFF" opacity="0.85" />
      <Path d="M14 84 L86 84" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M22 78 L22 84 M34 78 L34 84 M46 78 L46 84 M58 78 L58 84 M70 78 L70 84 M82 78 L82 84" stroke={INK} strokeWidth="2" />
      {kid({ x: 74, s: 0.85, shirt: RED, scarf: true, face: 'happy', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M85 50 Q92 42 92 34" />
          <Path d="M63 50 Q57 58 58 66" />
        </G>
      )})}
      {spark(68, 14, 0.9, AMB)}
    </G>,
    {shadow: [50, 88, 28] }
  ),
  hopeStar: scene(
    <G>
      {kid({ x: 38, shirt: BLUE, scarf: true, face: 'smile', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M50 50 Q56 54 56 62" />
          <Path d="M26 50 Q28 56 32 60" />
        </G>
      )})}
      {star5(76, 26, 14, AMB)}
      <Path d="M76 16 L79 23 L86 23 L81 28 L82 35 L76 31 L70 35 L71 28 L66 23 L73 23 Z" fill="#FFFFFF" opacity="0.85" />
      <Path d="M52 36 Q62 30 68 28" fill="none" stroke={AMBD} strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
      {star5(20, 18, 5, YEL)}
      {star5(88, 52, 5, YEL)}
      {spark(60, 52, 0.7, AMB)}
    </G>,
    {night: true, shadow: [38, 88, 20] }
  ),
  prepareBag: scene(
    <G>
      <Rect x="28" y="28" width="44" height="52" rx="10" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Rect x="36" y="52" width="28" height="20" rx="6" fill={BLUED} stroke={INK} strokeWidth="2.2" />
      <Path d="M42 28 Q50 18 58 28" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Rect x="38" y="34" width="10" height="16" rx="2" fill={RED} stroke={INK} strokeWidth="1.8" transform="rotate(-10 43 42)" />
      <Rect x="54" y="32" width="9" height="18" rx="3" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M58 32 L58 28 L61 28 L61 32" fill={GRAY} stroke={INK} strokeWidth="1.4" />
      <Path d="M44 62 L56 62" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M22 44 L16 50 M78 44 L84 50" stroke={AMB} strokeWidth="2.4" strokeLinecap="round" />
      {spark(82, 24, 0.9, AMB)}
      {sigStar(20, 68, 5)}
    </G>,
    {shadow: [50, 86, 26] }
  ),
  moveBox: scene(
    <G>
      {kid({ x: 34, shirt: AMB, scarf: true, face: 'smile', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M46 50 Q56 54 62 58" />
          <Path d="M22 50 Q28 56 34 58" />
        </G>
      )})}
      <Rect x="52" y="48" width="36" height="30" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.6" />
      <Path d="M52 58 L88 58 M70 48 L70 58" stroke={INK} strokeWidth="2" />
      <Path d="M60 48 L64 40 L76 40 L80 48" fill={WOODD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M62 68 L78 68" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <Path d="M14 84 L30 84 M70 84 L88 84" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="5 4" />
    </G>,
    {shadow: [40, 88, 26] }
  ),
  bringItem: scene(
    <G>
      {kid({ x: 42, shirt: GREEN, scarf: true, face: 'happy', arms: (
        <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
          <Path d="M54 50 Q64 46 68 38" />
          <Path d="M30 50 Q24 58 25 66" />
        </G>
      )})}
      <Rect x="22" y="46" width="14" height="22" rx="5" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Path d="M68 38 L68 58" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M52 38 Q68 24 84 38 Q76 34 68 38 Q60 34 52 38 Z" fill={PURPLE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M68 24 L68 20" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M84 52 Q80 58 84 60 M90 44 Q86 50 90 52" fill="none" stroke={BLUED} strokeWidth="2" strokeLinecap="round" />
      {spark(18, 26, 0.8, AMB)}
    </G>,
    {shadow: [42, 88, 22] }
  ),
  putDown: scene(
    <G>
      <Rect x="18" y="68" width="64" height="8" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.4" />
      <Path d="M26 76 L26 86 M74 76 L74 86" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Rect x="34" y="50" width="32" height="18" rx="3" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Path d="M50 50 L50 68" stroke={INK} strokeWidth="2" />
      <Path d="M38 56 L46 56 M54 56 L62 56" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <Path d="M50 50 Q50 36 42 30 Q50 22 60 28 Q68 34 62 44" fill={SKIN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M50 30 L50 44" stroke={INK} strokeWidth="1.6" opacity="0.5" />
      <Path d="M78 36 L82 42 M84 30 L88 36" stroke={AMB} strokeWidth="2.2" strokeLinecap="round" />
      {spark(20, 30, 0.8, AMB)}
    </G>,
    {shadow: [50, 90, 28] }
  ),
  closeDoorAction: scene(
    <G>
      <Rect x="28" y="14" width="44" height="72" rx="4" fill={WOOD} stroke={INK} strokeWidth="2.6" />
      <Path d="M36 24 L64 24 L64 46 L36 46 Z M36 56 L64 56 L64 76 L36 76 Z" fill="none" stroke={INK} strokeWidth="1.8" opacity="0.5" />
      <Circle cx="64" cy="52" r="3.4" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Rect x="42" y="44" width="16" height="14" rx="3" fill={GRAY} stroke={INK} strokeWidth="2.2" />
      <Path d="M46 44 Q46 36 50 36 Q54 36 54 44" fill="none" stroke={INK} strokeWidth="2.4" />
      <Circle cx="50" cy="50" r="2.4" fill={INKD} />
      <Path d="M16 30 L24 36 M16 52 L24 52 M16 74 L24 68" stroke={REDD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M84 30 L76 36 M84 52 L76 52 M84 74 L76 68" stroke={REDD} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 90, 26] }
  ),
  takeHand: scene(
    <G>
      <Path d="M50 66 C34 58 36 38 46 36 C49 35 50 38 50 40 C50 38 51 35 54 36 C64 38 66 58 50 66 Z" fill="url(#appleG)" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 36 Q50 28 56 24" fill="none" stroke={GREEND} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M56 24 Q64 20 66 26 Q60 30 56 24 Z" fill={GREEN} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M30 52 Q38 44 46 48 L46 62 Q36 64 30 52 Z M70 52 Q62 44 54 48 L54 62 Q64 64 70 52 Z" fill={SKIN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M36 52 Q40 50 44 52 M64 52 Q60 50 56 52" fill="none" stroke={INK} strokeWidth="1.6" />
      <Rect x="18" y="72" width="64" height="7" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      {spark(80, 24, 0.9, AMB)}
      {spark(20, 28, 0.8, AMB)}
    </G>,
    {shadow: [50, 86, 26] }
  ),
  drawPaint: scene(
    <G>
      {kid({
        shirt: GREEN, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q72 44 76 38" />
            <Path d="M38 50 Q32 58 30 66" />
          </G>
        ),
      })}
      <Rect x="64" y="20" width="24" height="20" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Path d="M68 34 Q74 26 80 32" fill="none" stroke={RED} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="84" cy="26" r="2.6" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Path d="M76 40 L72 56 M80 40 L86 56" stroke={WOODD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M74 36 L82 28" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  swapArrows: scene(
    <G>
      <Path d="M20 34 L32 28 L38 38 L34 42 L34 62 L22 62 L22 42 L18 38 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M62 34 L74 28 L80 38 L76 42 L76 62 L64 62 L64 42 L60 38 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M40 30 Q50 22 60 30" fill="none" stroke={AMBD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M60 30 L56 26 M60 30 L55 31" stroke={AMBD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M60 66 Q50 74 40 66" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
      <Path d="M40 66 L44 70 M40 66 L45 65" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  catchBall: scene(
    <G>
      {kid({
        shirt: ORANGE, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 48 Q28 40 26 32" />
            <Path d="M62 48 Q72 40 74 32" />
          </G>
        ),
      })}
      <Circle cx="50" cy="20" r="9" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Path d="M44 15 Q50 20 56 15 M44 25 Q50 20 56 25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      {spark(30, 18, 5, YEL)}
      {spark(70, 14, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  borrowBook: scene(
    <G>
      {kid({
        shirt: BLUE, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q30 56 24 58" />
            <Path d="M62 50 Q70 54 74 56" />
          </G>
        ),
      })}
      <Rect x="58" y="48" width="22" height="16" rx="2" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Path d="M64 52 L74 52 M64 57 L74 57" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <Path d="M24 40 Q18 46 24 52" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      {spark(84, 42, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  cryFace: scene(
    <G>
      {kid({
        shirt: BLUE, scarf: true, face: 'o',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q34 60 36 68" />
            <Path d="M62 50 Q66 60 64 68" />
          </G>
        ),
      })}
      <Path d="M40 34 Q38 44 40 50 M60 34 Q62 44 60 50" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <Path d="M44 42 Q50 38 56 42" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="36" cy="54" r="2.4" fill={BLUE} />
      <Circle cx="64" cy="54" r="2.4" fill={BLUE} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  climbPeak: scene(
    <G>
      <Path d="M14 82 L40 34 L52 56 L62 38 L86 82 Z" fill={GRAY} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M40 34 L46 46 L40 50 L34 44 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M62 38 L58 28 L70 32 L58 36" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="48" cy="60" r="5" fill={SKIN} stroke={INK} strokeWidth="2" />
      <Path d="M48 65 L44 76 M48 65 L54 74 M44 68 L38 64" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      {spark(82, 22, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  rideBike: scene(
    <G>
      <Circle cx="30" cy="72" r="13" fill="none" stroke={INK} strokeWidth="3" />
      <Circle cx="72" cy="72" r="13" fill="none" stroke={INK} strokeWidth="3" />
      <Path d="M30 72 L48 54 L72 72 M48 54 L44 72 M48 54 L66 54" fill="none" stroke={REDD} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="30" r="10" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M40 28 Q50 20 60 28" fill={HAIR} />
      <Path d="M50 40 L48 54 M50 46 L64 52 M48 54 L40 66" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Rect x="42" y="40" width="14" height="12" rx="3" fill={GREEN} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  planeTakeoff: scene(
    <G>
      <Path d="M16 48 Q44 36 78 30 L84 38 Q52 52 24 58 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M44 42 L34 28 L46 28 L54 40 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M22 52 L14 40 L24 42 L28 50 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="62" cy="40" r="3" fill={BLUED} />
      <Circle cx="70" cy="38" r="3" fill={BLUED} />
      <Path d="M12 78 L88 78" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M20 70 Q14 64 20 58" fill="none" stroke={GRAY} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  wakeUp: scene(
    <G>
      <Rect x="16" y="58" width="68" height="18" rx="4" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Rect x="18" y="50" width="20" height="12" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Circle cx="46" cy="38" r="11" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M35 36 Q46 27 57 36" fill={HAIR} />
      <Rect x="38" y="48" width="16" height="14" rx="3" fill={ORANGE} stroke={INK} strokeWidth="2" />
      <Circle cx="80" cy="24" r="8" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M80 10 L80 6 M68 16 L65 13 M92 16 L95 13" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  standUp: scene(
    <G>
      {kid({
        shirt: RED, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q34 60 34 70" />
            <Path d="M62 50 Q66 60 66 70" />
          </G>
        ),
      })}
      <Path d="M28 88 L72 88" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {spark(26, 24, 4, YEL)}
      {spark(74, 24, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  trophyRace: scene(
    <G>
      <Path d="M34 24 L66 24 L62 50 Q60 58 50 58 Q40 58 38 50 Z" fill={YEL} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M34 30 Q22 32 26 44 Q30 52 38 50 M66 30 Q78 32 74 44 Q70 52 62 50" fill="none" stroke={INK} strokeWidth="2.6" />
      <Rect x="44" y="58" width="12" height="10" fill={AMBD} stroke={INK} strokeWidth="2" />
      <Rect x="36" y="68" width="28" height="8" rx="2" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      {star5(50, 40, 7, RED)}
      {spark(24, 18, 4, YEL)}
      {spark(76, 18, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  joinGroup: scene(
    <G>
      {kid({
        shirt: PURPLE, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q30 44 26 36" />
            <Path d="M62 50 Q70 44 74 36" />
          </G>
        ),
      })}
      <Circle cx="24" cy="52" r="8" fill={SKIN} stroke={INK} strokeWidth="2" />
      <Circle cx="76" cy="52" r="8" fill={SKIN} stroke={INK} strokeWidth="2" />
      <Path d="M30 78 Q50 86 70 78" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
      {spark(50, 12, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  sweepFloor: scene(
    <G>
      {kid({
        shirt: GREEN, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q70 56 74 64" />
            <Path d="M38 50 Q34 58 36 66" />
          </G>
        ),
      })}
      <Path d="M74 30 L78 64" stroke={WOODD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M78 64 L68 80 M78 64 L76 82 M78 64 L84 80" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="30" cy="80" r="2.2" fill={GRAY} />
      <Circle cx="38" cy="84" r="2.2" fill={GRAY} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  planList: scene(
    <G>
      <Rect x="26" y="20" width="48" height="58" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="26" y="20" width="48" height="14" rx="4" fill={RED} stroke={INK} strokeWidth="2" />
      <Circle cx="38" cy="20" r="3.4" fill={INKD} />
      <Circle cx="62" cy="20" r="3.4" fill={INKD} />
      <Path d="M34 46 L42 46 M34 56 L42 56 M34 66 L42 66" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M46 44 L50 48 L58 40" fill="none" stroke={GREEND} strokeWidth="2.8" strokeLinecap="round" />
      <Path d="M46 54 L50 58 L58 50" fill="none" stroke={GREEND} strokeWidth="2.8" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  reviewBook: scene(
    <G>
      <Path d="M50 30 Q36 22 22 28 L22 70 Q36 64 50 72 Q64 64 78 70 L78 28 Q64 22 50 30 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 30 L50 72" stroke={INK} strokeWidth="2.2" />
      <Path d="M28 40 L44 38 M28 50 L44 48 M56 38 L72 40 M56 48 L72 50" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
      <Path d="M36 18 Q50 10 64 18" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
      <Path d="M64 18 L60 14 M64 18 L59 19" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  inspectDoc: scene(
    <G>
      <Rect x="26" y="18" width="40" height="56" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M34 32 L58 32 M34 42 L58 42 M34 52 L48 52" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M36 60 L40 64 L48 56" fill="none" stroke={GREEND} strokeWidth="2.8" strokeLinecap="round" />
      <Circle cx="62" cy="58" r="12" fill={BLUE} fillOpacity="0.25" stroke={INK} strokeWidth="2.6" />
      <Path d="M71 67 L82 78" stroke={INKD} strokeWidth="4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  solvePuzzle: scene(
    <G>
      <Rect x="22" y="30" width="24" height="24" rx="3" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Rect x="54" y="30" width="24" height="24" rx="3" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Rect x="22" y="60" width="24" height="24" rx="3" fill={YEL} stroke={INK} strokeWidth="2.4" />
      <Path d="M54 62 L66 62 Q66 56 72 60 Q78 56 78 62 L78 74 L54 74 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {spark(84, 22, 4, YEL)}
      {spark(16, 20, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  decideStamp: scene(
    <G>
      <Rect x="24" y="34" width="52" height="44" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M32 46 L68 46 M32 56 L56 56" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
      <Rect x="52" y="54" width="18" height="18" rx="3" fill="none" stroke={REDD} strokeWidth="2.6" transform="rotate(-12 61 63)" />
      <Path d="M56 63 L60 67 L68 59" fill="none" stroke={REDD} strokeWidth="2.8" strokeLinecap="round" />
      <Rect x="44" y="14" width="12" height="14" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Path d="M50 28 L50 34" stroke={INK} strokeWidth="3" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  practiceWrite: scene(
    <G>
      {kid({
        shirt: BLUE, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q70 56 72 62" />
            <Path d="M38 50 Q34 58 36 66" />
          </G>
        ),
      })}
      <Rect x="56" y="58" width="30" height="22" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Path d="M60 65 L82 65 M60 71 L82 71" stroke={GRAY} strokeWidth="1.8" />
      <Path d="M72 60 L80 52" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M80 52 L84 50 L82 56 Z" fill={YEL} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  agreeThumb: scene(
    <G>
      {kid({
        shirt: GREEN, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q74 42 76 34" />
            <Path d="M38 50 Q32 58 30 66" />
          </G>
        ),
      })}
      <Path d="M72 20 Q80 14 84 20 L84 34 L72 34 Z" fill={SKIN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M84 24 L90 24 L90 34 L84 34" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      {spark(24, 20, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  discoverStar: scene(
    <G>
      <Path d="M30 62 L62 30 L72 38 L42 70 Z" fill={PURPLE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M42 70 L34 84 M48 64 L54 82" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {star5(78, 22, 8, YEL)}
      {spark(88, 34, 4, YEL)}
      {spark(64, 12, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  rememberNote: scene(
    <G>
      {kid({
        shirt: ORANGE, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q32 58 30 66" />
            <Path d="M62 48 Q70 42 72 34" />
          </G>
        ),
      })}
      <Rect x="40" y="8" width="20" height="16" rx="2" fill={YEL} stroke={INK} strokeWidth="2.2" transform="rotate(-8 50 16)" />
      <Path d="M44 14 L56 14 M44 19 L52 19" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {spark(80, 20, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  understandBook: scene(
    <G>
      <Path d="M50 44 Q36 36 22 42 L22 74 Q36 68 50 76 Q64 68 78 74 L78 42 Q64 36 50 44 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 44 L50 76" stroke={INK} strokeWidth="2.2" />
      <Circle cx="50" cy="24" r="10" fill={YEL} stroke={INK} strokeWidth="2.4" />
      <Rect x="45" y="33" width="10" height="6" rx="2" fill={GRAY} stroke={INK} strokeWidth="1.8" />
      <Path d="M50 8 L50 4 M36 14 L33 11 M64 14 L67 11" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  clearLight: scene(
    <G>
      <Circle cx="36" cy="34" r="14" fill={YEL} stroke={INK} strokeWidth="2.6" />
      <Path d="M36 12 L36 6 M18 20 L14 16 M54 20 L58 16" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M74 22 Q62 30 66 44 Q70 56 82 54 Q70 60 60 50 Q52 38 60 26 Q66 18 74 22 Z" fill={YEL} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {star5(50, 66, 7, AMB)}
      <Path d="M28 78 Q50 86 72 78" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  opinionBubble: scene(
    <G>
      {kid({
        shirt: BLUE, scarf: true, face: 'o',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q34 60 36 68" />
            <Path d="M62 50 Q68 44 70 38" />
          </G>
        ),
      })}
      <Circle cx="72" cy="22" r="12" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Circle cx="62" cy="34" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Circle cx="58" cy="40" r="2.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      {star5(72, 22, 5, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  forgetNote: scene(
    <G>
      {kid({
        shirt: GRAY, scarf: true, face: 'o',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q32 58 30 66" />
            <Path d="M62 50 Q66 58 64 66" />
          </G>
        ),
      })}
      <Rect x="64" y="14" width="20" height="16" rx="2" fill="#FFFFFF" stroke={GRAY} strokeWidth="2.2" strokeDasharray="4 3" transform="rotate(14 74 22)" />
      <Path d="M68 20 L80 20 M68 25 L76 25" stroke={GRAY} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M58 30 Q62 36 58 42" fill="none" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  trustHeart: scene(
    <G>
      <Path d="M20 52 L44 44 L52 54 L38 64 L20 62 Z" fill={SKIN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M80 52 L56 44 L48 54 L62 64 L80 62 Z" fill={SKIN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 28 Q42 18 34 26 Q30 34 50 48 Q70 34 66 26 Q58 18 50 28 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M16 44 L28 40 L28 62 L16 62 Z" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Path d="M84 44 L72 40 L72 62 L84 62 Z" fill={GREEN} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  carefulSign: scene(
    <G>
      <Path d="M50 16 L84 76 L16 76 Z" fill={YEL} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <Rect x="46" y="40" width="8" height="20" rx="3" fill={INKD} />
      <Circle cx="50" cy="68" r="4" fill={INKD} />
      {spark(18, 22, 4, AMB)}
      {spark(82, 22, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  careElder: scene(
    <G>
      {kid({
        shirt: GREEN, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q72 52 76 58" />
            <Path d="M38 50 Q34 58 36 66" />
          </G>
        ),
      })}
      <Circle cx="80" cy="36" r="9" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Circle cx="80" cy="26" r="5" fill={GRAY} stroke={INK} strokeWidth="1.8" />
      <Path d="M80 45 L80 66 M80 52 L72 58 M80 66 L76 80 M80 66 L85 80" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M88 52 L90 78" stroke={WOODD} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  attentionEye: scene(
    <G>
      <Path d="M16 50 Q50 22 84 50 Q50 78 16 50 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <Circle cx="50" cy="50" r="13" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Circle cx="50" cy="50" r="6" fill={INKD} />
      <Circle cx="54" cy="46" r="2.4" fill="#FFFFFF" />
      <Rect x="76" y="12" width="7" height="16" rx="3" fill={RED} stroke={INK} strokeWidth="2" />
      <Circle cx="79" cy="34" r="3.4" fill={RED} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  welcomeDoor: scene(
    <G>
      <Rect x="28" y="18" width="44" height="64" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.6" />
      <Rect x="36" y="26" width="28" height="48" rx="2" fill={YEL} stroke={INK} strokeWidth="2" />
      <Circle cx="60" cy="52" r="3" fill={INKD} />
      <Path d="M28 18 L20 10 L28 8 L36 16 M72 18 L80 10 L72 8 L64 16" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {star5(50, 40, 6, RED)}
      {spark(16, 30, 4, YEL)}
      {spark(84, 30, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  answerBubble: scene(
    <G>
      {kid({
        shirt: BLUE, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q72 42 74 34" />
            <Path d="M38 50 Q32 58 30 66" />
          </G>
        ),
      })}
      <Path d="M58 8 L90 8 Q94 8 94 12 L94 28 Q94 32 90 32 L72 32 L64 40 L64 32 L58 32 Q54 32 54 28 L54 12 Q54 8 58 8 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M64 20 L70 26 L82 14" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  speakMic: scene(
    <G>
      {kid({
        shirt: RED, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q72 40 74 32" />
            <Path d="M38 50 Q32 58 30 66" />
          </G>
        ),
      })}
      <Rect x="70" y="14" width="10" height="16" rx="4" fill={INKD} stroke={INK} strokeWidth="2" transform="rotate(16 75 22)" />
      <Path d="M84 18 Q90 24 84 30 M88 14 Q97 24 88 34" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  meetFriends: scene(
    <G>
      <Circle cx="32" cy="34" r="11" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M21 32 Q32 24 43 32" fill={HAIR} />
      <Rect x="24" y="45" width="16" height="18" rx="3" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Path d="M40 50 Q48 46 50 42" stroke="#F6C48F" strokeWidth="5" strokeLinecap="round" fill="none" />
      <Circle cx="68" cy="34" r="11" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M57 32 Q68 24 79 32" fill={HAIR} />
      <Rect x="60" y="45" width="16" height="18" rx="3" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Path d="M60 50 Q52 46 50 42" stroke="#F6C48F" strokeWidth="5" strokeLinecap="round" fill="none" />
      <Path d="M26 63 L26 80 M38 63 L38 80 M62 63 L62 80 M74 63 L74 80" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  teachBoard: scene(
    <G>
      <Rect x="18" y="14" width="64" height="40" rx="3" fill={GREEND} stroke={INK} strokeWidth="2.6" />
      <Path d="M28 28 L56 28 M28 38 L48 38" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="72" cy="64" r="9" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M63 62 Q72 55 81 62" fill={HAIR} />
      <Path d="M72 73 L72 86 M66 76 L56 60" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <Rect x="64" y="72" width="16" height="12" rx="2" fill={BLUE} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  passByRoad: scene(
    <G>
      <Path d="M10 70 Q34 52 50 62 Q66 72 90 56 L90 84 L10 84 Z" fill={GRAY} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M16 72 Q36 60 50 66 Q64 72 84 60" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeDasharray="6 5" />
      <Path d="M78 44 L90 50 L78 56 L80 50 Z" fill={AMBD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="28" cy="36" r="10" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <Path d="M28 46 L28 60" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
      <Rect x="58" y="26" width="22" height="18" rx="2" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Path d="M58 26 L69 18 L80 26" fill={INKD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  chatBubbles: scene(
    <G>
      <Path d="M14 22 L52 22 Q58 22 58 28 L58 44 Q58 50 52 50 L30 50 L20 60 L20 50 L14 50 Q8 50 8 44 L8 28 Q8 22 14 22 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M48 52 L86 52 Q92 52 92 58 L92 72 Q92 78 86 78 L78 78 L78 88 L68 78 L48 78 Q42 78 42 72 L42 58 Q42 52 48 52 Z" fill={GREEN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M16 32 L50 32 M16 40 L40 40 M50 62 L84 62 M50 70 L72 70" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      {spark(86, 18, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  leaveDoor: scene(
    <G>
      {kid({
        shirt: ORANGE, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 56 72 64" />
            <Path d="M38 50 Q32 44 28 36" />
          </G>
        ),
      })}
      <Rect x="66" y="62" width="22" height="18" rx="3" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Path d="M72 62 Q77 54 82 62" fill="none" stroke={INK} strokeWidth="2.4" />
      <Path d="M14 20 L14 84 M14 20 L28 26 L28 78" fill="none" stroke={INK} strokeWidth="2.6" />
      <Path d="M36 30 Q42 36 36 42" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  leaveNote: scene(
    <G>
      <Rect x="28" y="14" width="44" height="62" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M36 28 L64 28 M36 38 L64 38 M36 48 L52 48" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M38 62 Q46 56 52 62 Q58 68 64 60" fill="none" stroke={BLUED} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="62" cy="64" r="7" fill="none" stroke={REDD} strokeWidth="2.4" />
      <Path d="M62 60 L62 68 M58 64 L66 64" stroke={REDD} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  encounterPath: scene(
    <G>
      <Path d="M14 84 L50 44 L86 84" fill="none" stroke={GRAY} strokeWidth="8" strokeLinecap="round" />
      <Path d="M50 44 L50 16" stroke={GRAY} strokeWidth="8" strokeLinecap="round" />
      <Circle cx="50" cy="44" r="7" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <Circle cx="32" cy="62" r="7" fill={SKIN} stroke={INK} strokeWidth="2" />
      <Circle cx="68" cy="62" r="7" fill={SKIN} stroke={INK} strokeWidth="2" />
      {spark(50, 24, 4, YEL)}
      {spark(24, 30, 3, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  singSong: scene(
    <G>
      {kid({
        shirt: PINKD, scarf: true, face: 'open',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q72 40 74 32" />
            <Path d="M38 50 Q30 44 26 36" />
          </G>
        ),
      })}
      <Rect x="70" y="14" width="10" height="16" rx="4" fill={INKD} stroke={INK} strokeWidth="2" transform="rotate(16 75 22)" />
      <Path d="M84 16 L84 28 M84 16 L92 14 L92 26" fill="none" stroke={PURPLE} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="82" cy="29" r="3.4" fill={PURPLE} />
      <Circle cx="90" cy="27" r="3.4" fill={PURPLE} />
      <Path d="M20 14 L20 24" stroke={BLUED} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="18" cy="25" r="3.2" fill={BLUED} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  basketballPlay: scene(
    <G>
      <Rect x="58" y="14" width="28" height="20" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Rect x="66" y="20" width="12" height="10" fill="none" stroke={REDD} strokeWidth="2" />
      <Path d="M66 34 L78 34 L75 46 L69 46 Z" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="38" cy="44" r="13" fill={ORANGE} stroke={INK} strokeWidth="2.6" />
      <Path d="M25 44 L51 44 M38 31 L38 57 M30 34 Q38 44 30 54 M46 34 Q38 44 46 54" fill="none" stroke={INK} strokeWidth="1.8" />
      <Path d="M48 36 Q58 32 66 34" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="4 4" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  jogRun: scene(
    <G>
      <Circle cx="56" cy="26" r="11" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M45 24 Q56 16 67 24" fill={HAIR} />
      <Rect x="48" y="37" width="16" height="18" rx="3" fill={RED} stroke={INK} strokeWidth="2" />
      <Path d="M50 55 L40 70 M60 55 L70 66 M50 42 L38 50 M62 42 L74 36" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <Path d="M14 40 L32 40 M10 52 L30 52 M16 64 L32 64" stroke={BLUE} strokeWidth="2.8" strokeLinecap="round" />
      <Path d="M20 82 L84 82" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  danceMove: scene(
    <G>
      {kid({
        shirt: PINKD, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 48 Q26 40 22 28" />
            <Path d="M62 48 Q74 40 78 28" />
          </G>
        ),
      })}
      <Path d="M34 74 Q50 84 66 74 L62 62 L38 62 Z" fill={PINK} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M84 14 L84 26 M84 14 L92 12 L92 24" fill="none" stroke={PURPLE} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="82" cy="27" r="3.2" fill={PURPLE} />
      <Circle cx="90" cy="25" r="3.2" fill={PURPLE} />
      {spark(16, 16, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  soccerKick: scene(
    <G>
      {kid({
        shirt: GREEN, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 50 Q32 58 30 66" />
            <Path d="M62 50 Q70 56 74 62" />
          </G>
        ),
      })}
      <Circle cx="74" cy="72" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M74 64 L79 68 L77 74 L71 74 L69 68 Z" fill={INKD} />
      <Path d="M14 84 L90 84" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
      <Path d="M58 68 Q64 64 66 58" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  swimPool: scene(
    <G>
      <Circle cx="40" cy="34" r="11" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M29 32 Q40 24 51 32" fill={HAIR} />
      <Path d="M50 40 Q62 34 70 40 L68 50 Q58 52 50 48 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M52 42 Q64 30 74 32" fill="none" stroke="#F6C48F" strokeWidth="5" strokeLinecap="round" />
      <Path d="M10 62 Q20 54 30 62 Q40 70 50 62 Q60 54 70 62 Q80 70 90 62 L90 84 L10 84 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M16 72 Q26 66 36 72 M56 72 Q66 66 76 72" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  sportBall: scene(
    <G>
      <Circle cx="34" cy="56" r="16" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M34 46 L40 50 L38 57 L30 57 L28 50 Z" fill={INKD} />
      <Rect x="58" y="34" width="8" height="28" rx="2" fill={INKD} stroke={INK} strokeWidth="2" />
      <Rect x="74" y="34" width="8" height="28" rx="2" fill={INKD} stroke={INK} strokeWidth="2" />
      <Rect x="62" y="44" width="16" height="8" rx="2" fill={GRAY} stroke={INK} strokeWidth="2" />
      {spark(50, 18, 4, YEL)}
      {spark(82, 18, 4, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  workoutDumbbell: scene(
    <G>
      {kid({
        shirt: RED, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M38 48 Q26 44 20 36" />
            <Path d="M62 48 Q74 44 80 36" />
          </G>
        ),
      })}
      <Rect x="10" y="24" width="8" height="20" rx="2" fill={INKD} stroke={INK} strokeWidth="2" />
      <Rect x="82" y="24" width="8" height="20" rx="2" fill={INKD} stroke={INK} strokeWidth="2" />
      <Rect x="16" y="31" width="10" height="6" rx="2" fill={GRAY} stroke={INK} strokeWidth="1.8" />
      <Rect x="74" y="31" width="10" height="6" rx="2" fill={GRAY} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  peClass: scene(
    <G>
      <Path d="M30 44 Q30 32 44 32 L62 32 L62 40 L48 40 Q48 52 36 52 Q30 52 30 44 Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="42" cy="42" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      <Path d="M62 34 Q74 28 80 36" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="34" cy="70" r="11" fill={ORANGE} stroke={INK} strokeWidth="2.4" />
      <Path d="M23 70 L45 70 M34 59 L34 81" fill="none" stroke={INK} strokeWidth="1.6" />
      <Path d="M14 86 L90 86" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  gamePad: scene(
    <G>
      <Path d="M24 36 L76 36 Q84 36 86 46 L88 64 Q89 74 80 74 Q73 74 68 64 L64 58 L36 58 L32 64 Q27 74 20 74 Q11 74 12 64 L14 46 Q16 36 24 36 Z" fill={PURPLE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M30 46 L30 56 M25 51 L35 51" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <Circle cx="64" cy="46" r="4" fill={RED} stroke={INK} strokeWidth="1.6" />
      <Circle cx="74" cy="52" r="4" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Circle cx="58" cy="54" r="4" fill={GREEN} stroke={INK} strokeWidth="1.6" />
      <Circle cx="68" cy="60" r="4" fill={BLUE} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  nameTag: scene(
    <G>
      <Rect x="22" y="28" width="56" height="36" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Circle cx="32" cy="36" r="3" fill={AMB} stroke={INK} strokeWidth="1.6" />
      <Path d="M32 36 L50 18 L68 36" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Rect x="30" y="42" width="40" height="5" rx="2.5" fill={BLUE} />
      <Rect x="34" y="51" width="32" height="4" rx="2" fill={GRAY} />
      {sigStar(50, 72, 5)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  smallChild: scene(
    <G>
      {kid({
        x: 38, s: 1, shirt: BLUE, scarf: true, face: 'happy', hair: 'boy',
        arms: armsDown(),
      })}
      {kid({
        x: 64, s: 0.62, shirt: YEL, scarf: false, face: 'happy', hair: 'girl',
        arms: armsDown(),
      })}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  manFigure: scene(
    <G>
      {kid({
        shirt: BLUED, scarf: true, face: 'happy', hair: 'boy',
        arms: armsDown(),
      })}
      <Path d="M62 50 L80 30" fill="none" stroke={WOODD} strokeWidth="4" strokeLinecap="round" />
      <Path d="M80 30 L86 22 L76 20 Z" fill={GRAY} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  politeYou: scene(
    <G>
      {kid({
        x: 36, s: 0.85, shirt: GREEN, scarf: true, face: 'smile', hair: 'boy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M48 52 Q56 58 62 58" />
            <Path d="M26 52 Q20 60 20 68" />
          </G>
        ),
      })}
      {kid({
        x: 66, s: 1, shirt: PURPLE, scarf: false, face: 'smile', hair: 'graybun',
        arms: armsDown(),
      })}
      <Path d="M50 24 Q54 18 58 24 Q62 18 66 24" fill="none" stroke={REDD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  womanFigure: scene(
    <G>
      {kid({
        shirt: PINKD, scarf: true, face: 'happy', hair: 'girl',
        arms: armsDown(),
      })}
      <Path d="M38 62 L62 62 L66 80 L34 80 Z" fill={PINK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {spark(24, 24, 5, AMB)}
      {spark(78, 30, 4, PINKD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  wifeFigure: scene(
    <G>
      {kid({
        x: 36, s: 1, shirt: BLUED, scarf: false, face: 'smile', hair: 'boy',
        arms: armsDown(),
      })}
      {kid({
        x: 64, s: 1, shirt: PINKD, scarf: true, face: 'happy', hair: 'bun',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M74 50 Q82 58 84 68" />
            <Path d="M54 50 Q50 58 50 66" />
          </G>
        ),
      })}
      <Path d="M84 68 L88 82 M80 82 L92 82" fill="none" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M50 22 Q54 16 58 22 Q62 16 66 22" fill="none" stroke={REDD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  surnameCard: scene(
    <G>
      <Rect x="18" y="24" width="64" height="44" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="18" y="24" width="64" height="14" rx="7" fill={AMB} stroke={INK} strokeWidth="2" />
      <Circle cx="32" cy="52" r="7" fill={SKIN} stroke={INK} strokeWidth="2" />
      <Path d="M26 64 Q32 58 38 64" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Rect x="44" y="46" width="30" height="5" rx="2.5" fill={REDD} />
      <Rect x="44" y="55" width="22" height="4" rx="2" fill={GRAY} />
      {sigStar(50, 76, 4)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  husbandFigure: scene(
    <G>
      {kid({
        x: 38, s: 1.08, shirt: BLUED, scarf: true, face: 'happy', hair: 'boy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M50 50 Q58 54 62 56" />
            <Path d="M26 50 Q20 58 20 66" />
          </G>
        ),
      })}
      {kid({
        x: 66, s: 0.92, shirt: PINKD, scarf: false, face: 'happy', hair: 'girl',
        arms: armsDown(),
      })}
      <Path d="M52 20 Q56 14 60 20 Q64 14 68 20" fill="none" stroke={REDD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  auntieFigure: scene(
    <G>
      {kid({
        shirt: ORANGE, scarf: true, face: 'happy', hair: 'bun',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q72 56 74 64" />
            <Path d="M38 50 Q32 58 32 66" />
          </G>
        ),
      })}
      <Path d="M66 64 L82 64 L79 80 L69 80 Z" fill={WOOD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M66 64 Q74 56 82 64" fill="none" stroke={INK} strokeWidth="2" />
      <Circle cx="74" cy="60" r="5" fill={RED} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  uncleFigure: scene(
    <G>
      {kid({
        x: 38, s: 1, shirt: GREEN, scarf: true, face: 'happy', hair: 'boy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M50 50 Q56 56 60 58" />
            <Path d="M26 50 Q20 58 20 66" />
          </G>
        ),
      })}
      {kid({
        x: 66, s: 0.62, shirt: YEL, scarf: false, face: 'happy', hair: 'boy',
        arms: armsDown(),
      })}
      <Path d="M78 16 L88 26 L78 36 L68 26 Z" fill={AMB} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M78 36 Q74 46 70 52" fill="none" stroke={INK} strokeWidth="1.6" strokeDasharray="3 3" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  waiterTray: scene(
    <G>
      {kid({
        shirt: "#FFFFFF", scarf: true, face: 'happy', hair: 'boy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q72 44 76 38" />
            <Path d="M38 50 Q32 58 32 66" />
          </G>
        ),
      })}
      <Path d="M64 38 L88 38" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M68 38 Q76 26 84 38 Z" fill={GRAY} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="76" cy="28" r="2.4" fill={INK} />
      <Path d="M44 52 L56 52 L54 66 L46 66 Z" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  itCat: scene(
    <G>
      <Ellipse cx="50" cy="62" rx="18" ry="16" fill={AMB} stroke={INK} strokeWidth="2.4" />
      <Path d="M38 50 L34 36 L46 44 Z M62 50 L66 36 L54 44 Z" fill={AMB} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="44" cy="60" r="2.6" fill={INKD} />
      <Circle cx="56" cy="60" r="2.6" fill={INKD} />
      <Path d="M46 68 Q50 71 54 68" fill="none" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
      <Path d="M66 66 Q80 62 80 50" fill="none" stroke={AMB} strokeWidth="5" strokeLinecap="round" />
      <Path d="M30 30 L44 44" fill="none" stroke={BLUED} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M44 44 L36 44 M44 44 L44 36" fill="none" stroke={BLUED} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  otherPeople: scene(
    <G>
      {kid({
        x: 32, s: 0.95, shirt: BLUE, scarf: true, face: 'smile', hair: 'boy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M42 50 Q50 48 56 46" />
            <Path d="M22 50 Q16 58 16 66" />
          </G>
        ),
      })}
      {kid({
        x: 70, s: 0.95, shirt: GREEN, scarf: false, face: 'smile', hair: 'girl',
        arms: armsDown(),
      })}
      <Path d="M50 34 L50 70" fill="none" stroke={GRAY} strokeWidth="2.4" strokeDasharray="4 4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  tallStature: scene(
    <G>
      {kid({
        x: 42, s: 1.1, shirt: BLUE, scarf: true, face: 'happy', hair: 'boy',
        arms: armsDown(),
      })}
      <Rect x="66" y="16" width="12" height="66" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M66 28 L73 28 M66 40 L73 40 M66 52 L73 52 M66 64 L73 64" fill="none" stroke={INK} strokeWidth="2" />
      <Path d="M56 26 L66 26" fill="none" stroke={REDD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M58 26 L62 21 M58 26 L62 31" fill="none" stroke={REDD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  relationshipLink: scene(
    <G>
      {kid({
        x: 30, s: 0.95, shirt: BLUE, scarf: true, face: 'happy', hair: 'boy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M40 50 Q46 56 50 58" />
            <Path d="M20 50 Q14 58 14 66" />
          </G>
        ),
      })}
      {kid({
        x: 70, s: 0.95, shirt: PINKD, scarf: false, face: 'happy', hair: 'girl',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M60 50 Q54 56 50 58" />
            <Path d="M80 50 Q86 58 86 66" />
          </G>
        ),
      })}
      <Path d="M44 30 Q50 24 56 30 Q60 24 64 30 Q64 38 54 44 Q44 38 44 30 Z" fill="url(#heartG)" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M38 42 Q50 48 62 42" fill="none" stroke={AMBD} strokeWidth="2.2" strokeDasharray="3 3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  guestFigure: scene(
    <G>
      {kid({
        x: 42, s: 1, shirt: PURPLE, scarf: true, face: 'happy', hair: 'boy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M54 50 Q62 56 64 62" />
            <Path d="M30 50 Q24 58 24 66" />
          </G>
        ),
      })}
      <Rect x="60" y="62" width="22" height="18" rx="3" fill={AMB} stroke={INK} strokeWidth="2.2" />
      <Path d="M66 62 L66 56 L76 56 L76 62" fill="none" stroke={INK} strokeWidth="2.2" />
      <Path d="M18 24 L42 12 L66 24" fill="none" stroke={REDD} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  oldPerson: scene(
    <G>
      {kid({
        shirt: GRAY, scarf: true, face: 'smile', hair: 'graybun',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 58 72 68" />
            <Path d="M38 50 Q32 58 32 66" />
          </G>
        ),
      })}
      <Path d="M72 68 L74 86" fill="none" stroke={WOODD} strokeWidth="4" strokeLinecap="round" />
      <Path d="M72 68 Q78 64 76 58" fill="none" stroke={WOODD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M40 36 Q50 40 60 36" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  neighborHouse: scene(
    <G>
      <Rect x="12" y="42" width="30" height="34" rx="3" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <Path d="M8 44 L27 30 L46 44 Z" fill={REDD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Rect x="58" y="42" width="30" height="34" rx="3" fill={BLUE} stroke={INK} strokeWidth="2.2" />
      <Path d="M54 44 L73 30 L92 44 Z" fill={BLUED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Rect x="22" y="58" width="10" height="18" rx="2" fill={WOOD} stroke={INK} strokeWidth="1.8" />
      <Rect x="68" y="58" width="10" height="18" rx="2" fill={WOOD} stroke={INK} strokeWidth="1.8" />
      <Path d="M42 76 L42 60 M50 76 L50 60 M58 76 L58 60 M40 66 L60 66" fill="none" stroke={WOODD} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="50" cy="48" r="5" fill={SKIN} stroke={INK} strokeWidth="1.8" />
      <Path d="M50 53 L50 62 M50 56 L44 52 M50 56 L56 50" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 30] }
  ),
  principalFigure: scene(
    <G>
      <Rect x="14" y="30" width="72" height="48" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Path d="M10 32 L50 16 L90 32 Z" fill={REDD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Rect x="42" y="56" width="16" height="22" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Rect x="22" y="42" width="12" height="10" rx="2" fill={BLUE} stroke={INK} strokeWidth="1.6" />
      <Rect x="66" y="42" width="12" height="10" rx="2" fill={BLUE} stroke={INK} strokeWidth="1.6" />
      {kid({
        x: 50, s: 0.78, shirt: INKD, scarf: true, face: 'happy', hair: 'boy',
        arms: armsDown(),
      })}
      <Path d="M72 14 L72 30" fill="none" stroke={INK} strokeWidth="2.2" />
      <Path d="M72 14 L82 18 L72 22 Z" fill={RED} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 28] }
  ),
  selfFigure: scene(
    <G>
      <Rect x="60" y="16" width="26" height="62" rx="6" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Path d="M66 24 L78 40 M70 22 L82 38" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      {kid({
        x: 36, s: 1, shirt: AMB, scarf: true, face: 'happy', hair: 'boy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M48 50 Q44 56 40 58" />
            <Path d="M24 50 Q18 58 18 66" />
          </G>
        ),
      })}
      <Circle cx="40" cy="58" r="3" fill={REDD} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  bookMeasure: scene(
    <G>
      <Path d="M50 30 Q36 22 20 28 L20 72 Q36 66 50 74 Q64 66 80 72 L80 28 Q64 22 50 30 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 30 L50 74" fill="none" stroke={INK} strokeWidth="2" />
      <Path d="M28 38 L44 34 M28 48 L44 44 M28 58 L44 54 M56 34 L72 38 M56 44 L72 48 M56 54 L72 58" fill="none" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
      <Path d="M20 72 L20 78 Q36 72 50 80 Q64 72 80 78 L80 72" fill={REDD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  singleItem: scene(
    <G>
      <Circle cx="50" cy="50" r="30" fill="none" stroke={BLUED} strokeWidth="2.6" strokeDasharray="6 5" />
      <Path d="M50 36 Q62 32 66 46 Q68 62 58 72 Q50 78 42 72 Q32 62 34 46 Q38 32 50 36 Z" fill="url(#appleG)" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 36 Q52 28 58 24" fill="none" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M58 24 Q68 20 70 28 Q62 32 58 24 Z" fill={GREEN} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M42 50 Q44 44 48 42" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  moneyPiece: scene(
    <G>
      <Path d="M20 66 L62 66 L62 78 L20 78 Z" fill={WOOD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M24 66 L58 66 L52 40 L24 52 Z" fill={PINK} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M24 52 L52 40 L52 48 L24 60 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Circle cx="52" cy="40" r="5" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Circle cx="76" cy="64" r="13" fill={YEL} stroke={INK} strokeWidth="2.4" />
      <Circle cx="76" cy="64" r="8" fill="none" stroke={AMBD} strokeWidth="2" />
      <Path d="M72 60 L80 68 M80 60 L72 68" fill="none" stroke={AMBD} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  timesLoop: scene(
    <G>
      <Path d="M50 22 A28 28 0 1 1 22 50" fill="none" stroke={BLUED} strokeWidth="5" strokeLinecap="round" />
      <Path d="M22 50 L14 38 M22 50 L34 44" fill="none" stroke={BLUED} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M50 34 A16 16 0 1 1 34 50" fill="none" stroke={AMB} strokeWidth="4" strokeLinecap="round" />
      <Circle cx="50" cy="50" r="5" fill={REDD} stroke={INK} strokeWidth="1.8" />
      <Circle cx="30" cy="78" r="4" fill={GREEN} stroke={INK} strokeWidth="1.6" />
      <Circle cx="50" cy="82" r="4" fill={GREEN} stroke={INK} strokeWidth="1.6" />
      <Circle cx="70" cy="78" r="4" fill={GREEN} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  floorLayer: scene(
    <G>
      <Rect x="26" y="18" width="48" height="18" rx="3" fill={BLUE} stroke={INK} strokeWidth="2.2" />
      <Rect x="22" y="38" width="56" height="18" rx="3" fill={AMB} stroke={INK} strokeWidth="2.2" />
      <Rect x="18" y="58" width="64" height="20" rx="3" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <Rect x="34" y="23" width="9" height="8" rx="1.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <Rect x="57" y="23" width="9" height="8" rx="1.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <Rect x="32" y="43" width="9" height="8" rx="1.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <Rect x="59" y="43" width="9" height="8" rx="1.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <Rect x="45" y="64" width="10" height="14" rx="2" fill={WOOD} stroke={INK} strokeWidth="1.8" />
      <Path d="M84 24 L84 74 M84 74 L79 68 M84 74 L89 68" fill="none" stroke={REDD} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  segmentRoad: scene(
    <G>
      <Path d="M8 72 Q34 52 50 56 Q66 60 92 44 L92 78 L8 78 Z" fill={GRAY} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M14 70 Q34 56 50 59 Q66 62 86 50" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeDasharray="6 5" strokeLinecap="round" />
      <Rect x="24" y="36" width="5" height="22" rx="2" fill={WOODD} stroke={INK} strokeWidth="1.6" />
      <Path d="M29 36 L42 40 L29 45 Z" fill={RED} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Rect x="70" y="28" width="5" height="22" rx="2" fill={WOODD} stroke={INK} strokeWidth="1.6" />
      <Path d="M75 28 L88 32 L75 37 Z" fill={GREEN} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M26 30 Q50 22 72 22" fill="none" stroke={BLUED} strokeWidth="2.4" strokeDasharray="4 4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  quarterClock: scene(
    <G>
      <Circle cx="50" cy="50" r="32" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
      <Path d="M50 50 L50 18 A32 32 0 0 1 82 50 Z" fill={AMB} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M50 50 L50 28 M50 50 L66 50" fill="none" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      <Circle cx="50" cy="50" r="3.4" fill={INKD} />
      <Path d="M50 22 L50 27 M78 50 L73 50 M50 78 L50 73 M22 50 L27 50" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M36 14 Q50 8 64 14" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  carMeasure: scene(
    <G>
      <Path d="M14 58 L20 40 Q22 34 30 34 L62 34 Q70 34 74 42 L84 52 Q88 56 88 60 L88 66 L14 66 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M28 40 L44 40 L44 52 L24 52 Z M50 40 L64 40 L72 52 L50 52 Z" fill={BLUE} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Circle cx="28" cy="68" r="8" fill={INKD} stroke={INK} strokeWidth="2" />
      <Circle cx="72" cy="68" r="8" fill={INKD} stroke={INK} strokeWidth="2" />
      <Circle cx="28" cy="68" r="3.4" fill={GRAY} />
      <Circle cx="72" cy="68" r="3.4" fill={GRAY} />
      <Circle cx="84" cy="58" r="3" fill={YEL} stroke={INK} strokeWidth="1.4" />
      {spark(24, 22, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  pairShoes: scene(
    <G>
      <Path d="M14 62 L14 50 Q14 44 22 44 L32 44 Q38 44 42 52 L48 60 Q50 66 44 66 L20 66 Q14 66 14 62 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M14 66 L48 66 L48 72 L14 72 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M52 62 L52 50 Q52 44 60 44 L70 44 Q76 44 80 52 L86 60 Q88 66 82 66 L58 66 Q52 66 52 62 Z" fill={REDD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M52 66 L86 66 L86 72 L52 72 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M24 50 L34 50 M24 56 L36 56 M62 50 L72 50 M62 56 L74 56" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <Path d="M50 28 Q54 22 58 28 Q62 22 66 28" fill="none" stroke={PINKD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  longStrip: scene(
    <G>
      <Path d="M16 30 Q34 18 50 30 Q66 42 84 30 L84 42 Q66 54 50 42 Q34 30 16 42 Z" fill={PINK} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M22 68 Q38 56 56 62 Q70 66 78 58 L84 66 L78 74 Q70 82 56 78 Q38 74 22 80 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="32" cy="68" r="2.6" fill={INKD} />
      <Path d="M44 62 Q48 70 44 76" fill="none" stroke={BLUED} strokeWidth="2" strokeLinecap="round" />
      <Path d="M14 86 Q30 80 46 86 Q62 92 86 84" fill="none" stroke={BLUED} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  halfApple: scene(
    <G>
      <Path d="M50 32 Q64 28 68 44 Q70 60 60 72 Q54 78 50 74 L50 32 Z" fill="url(#appleG)" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 32 Q50 24 56 20" fill="none" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M56 20 Q66 16 68 24 Q60 28 56 20 Z" fill={GREEN} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M50 34 L50 72" fill="none" stroke={INK} strokeWidth="2" strokeDasharray="4 4" />
      <Path d="M30 44 Q24 56 30 68" fill="none" stroke={GRAY} strokeWidth="2.4" strokeDasharray="4 4" strokeLinecap="round" />
      <Path d="M36 50 L42 56 M42 50 L36 56" fill="none" stroke={REDD} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  minuteClock: scene(
    <G>
      <Circle cx="42" cy="48" r="30" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
      <Path d="M42 48 L42 30 M42 48 L56 40" fill="none" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      <Circle cx="42" cy="48" r="3.2" fill={REDD} />
      <Path d="M42 22 L42 27 M68 48 L63 48 M42 74 L42 69 M16 48 L21 48" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <Circle cx="76" cy="68" r="12" fill={YEL} stroke={INK} strokeWidth="2.2" />
      <Path d="M72 64 L80 72 M80 64 L72 72" fill="none" stroke={AMBD} strokeWidth="2" strokeLinecap="round" />
      <Path d="M30 12 Q42 6 54 12" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  kiloWeight: scene(
    <G>
      <Rect x="18" y="70" width="64" height="12" rx="4" fill={BLUED} stroke={INK} strokeWidth="2.2" />
      <Rect x="24" y="62" width="52" height="8" rx="3" fill={GRAY} stroke={INK} strokeWidth="1.8" />
      <Path d="M34 62 L38 38 L62 38 L66 62 Z" fill={INKD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M44 38 Q50 28 56 38" fill="none" stroke={INKD} strokeWidth="4" strokeLinecap="round" />
      <Rect x="44" y="46" width="12" height="7" rx="2" fill={YEL} />
      <Circle cx="50" cy="76" r="3" fill="#FFFFFF" />
      <Path d="M28 30 L24 24 M72 30 L76 24" fill="none" stroke={AMB} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  coinCorner: scene(
    <G>
      <Path d="M14 78 L86 78 L86 84 L14 84 Z" fill={WOOD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="70" cy="58" r="16" fill={GRAY} stroke={INK} strokeWidth="2.4" />
      <Circle cx="70" cy="58" r="10" fill="none" stroke={INK} strokeWidth="1.8" />
      <Path d="M64 52 L76 64 M76 52 L64 64" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Path d="M18 30 L44 30 L44 56" fill="none" stroke={REDD} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="18" cy="30" r="4" fill={REDD} />
      <Path d="M44 56 L38 50 M44 56 L50 50" fill="none" stroke={REDD} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  mouthMeasure: scene(
    <G>
      <Ellipse cx="50" cy="52" rx="28" ry="20" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M28 48 Q50 66 72 48 Q64 72 50 72 Q36 72 28 48 Z" fill={REDD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M34 50 L66 50 L64 56 L36 56 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Ellipse cx="50" cy="64" rx="10" ry="5" fill={PINK} />
      <Circle cx="26" cy="24" r="6" fill={SKIN} stroke={INK} strokeWidth="1.8" />
      <Circle cx="50" cy="18" r="6" fill={SKIN} stroke={INK} strokeWidth="1.8" />
      <Circle cx="74" cy="24" r="6" fill={SKIN} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  politeSeat: scene(
    <G>
      <Rect x="28" y="20" width="44" height="34" rx="6" fill={REDD} stroke={INK} strokeWidth="2.4" />
      <Rect x="24" y="54" width="52" height="10" rx="4" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Path d="M30 64 L30 82 M70 64 L70 82" fill="none" stroke={WOODD} strokeWidth="4" strokeLinecap="round" />
      {kid({
        x: 50, s: 0.82, shirt: BLUE, scarf: true, face: 'happy', hair: 'boy',
        arms: armsDown(),
      })}
      {sigStar(50, 14, 5)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  yuanCoin: scene(
    <G>
      <Circle cx="50" cy="50" r="32" fill={YEL} stroke={INK} strokeWidth="3" />
      <Circle cx="50" cy="50" r="24" fill="none" stroke={AMBD} strokeWidth="2.4" />
      <Rect x="42" y="42" width="16" height="16" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M30 34 Q36 28 44 28" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      {spark(24, 20, 5, AMB)}
      {spark(78, 24, 4, AMB)}
      {spark(80, 76, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  flatPaper: scene(
    <G>
      <Path d="M26 18 L66 18 L78 30 L78 80 L26 80 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M66 18 L66 30 L78 30 Z" fill={GRAY} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M34 42 L70 42 M34 54 L70 54 M34 66 L58 66" fill="none" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M18 30 Q12 44 18 58 M86 36 Q92 48 86 62" fill="none" stroke={BLUED} strokeWidth="2.4" strokeLinecap="round" />
      {sigStar(40, 30, 4)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  animalMeasure: scene(
    <G>
      <Path d="M14 72 Q50 62 86 72" fill="none" stroke={WOODD} strokeWidth="5" strokeLinecap="round" />
      <Ellipse cx="50" cy="52" rx="17" ry="15" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Circle cx="62" cy="40" r="10" fill={BLUE} stroke={INK} strokeWidth="2.2" />
      <Path d="M71 40 L80 43 L71 46 Z" fill={AMB} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Circle cx="64" cy="38" r="2.2" fill={INKD} />
      <Path d="M38 48 Q28 42 24 50 Q32 56 40 54 Z" fill={BLUED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M46 66 L46 71 M56 66 L56 71" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M24 58 Q18 52 14 54 Q18 62 26 62 Z" fill={GREEN} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  kindTypes: scene(
    <G>
      <Circle cx="26" cy="58" r="14" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Path d="M26 44 Q28 38 32 36" fill="none" stroke={WOODD} strokeWidth="2.6" strokeLinecap="round" />
      <Ellipse cx="50" cy="58" rx="13" ry="15" fill={AMB} stroke={INK} strokeWidth="2.2" />
      <Path d="M50 43 Q52 37 56 35" fill="none" stroke={WOODD} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="74" cy="58" r="14" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <Path d="M74 44 Q76 38 80 36" fill="none" stroke={WOODD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M14 78 L86 78" fill="none" stroke={WOOD} strokeWidth="4" strokeLinecap="round" />
      <Circle cx="26" cy="28" r="4" fill={RED} stroke={INK} strokeWidth="1.6" />
      <Circle cx="50" cy="24" r="4" fill={AMB} stroke={INK} strokeWidth="1.6" />
      <Circle cx="74" cy="28" r="4" fill={GREEN} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  howMany: scene(
    <G>
      {kid({
        shirt: BLUE, scarf: true, face: 'o', hair: 'boy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q72 42 76 34" />
            <Path d="M38 50 Q30 56 28 64" />
          </G>
        ),
      })}
      <Path d="M72 12 Q84 12 84 22 Q84 30 76 32 L76 38" fill="none" stroke={REDD} strokeWidth="4.4" strokeLinecap="round" />
      <Circle cx="76" cy="44" r="2.8" fill={REDD} />
      <Circle cx="24" cy="30" r="4" fill={AMB} stroke={INK} strokeWidth="1.6" />
      <Circle cx="16" cy="44" r="4" fill={GREEN} stroke={INK} strokeWidth="1.6" />
      <Circle cx="20" cy="58" r="4" fill={PINKD} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  someApples: scene(
    <G>
      <Path d="M24 52 L76 52 L70 80 L30 80 Z" fill={WOOD} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M24 52 Q50 38 76 52" fill="none" stroke={INK} strokeWidth="2.4" />
      <Path d="M32 62 L68 62 M34 70 L66 70" fill="none" stroke={WOODD} strokeWidth="2" />
      <Circle cx="38" cy="46" r="9" fill={RED} stroke={INK} strokeWidth="2" />
      <Circle cx="52" cy="42" r="9" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Circle cx="64" cy="47" r="8" fill={AMB} stroke={INK} strokeWidth="2" />
      <Path d="M38 37 Q40 32 44 31 M52 33 Q54 28 58 27 M64 39 Q66 34 70 33" fill="none" stroke={WOODD} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  littleBit: scene(
    <G>
      <Path d="M50 18 Q64 38 64 50 A14 14 0 1 1 36 50 Q36 38 50 18 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M44 50 Q46 44 50 42" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M22 78 Q36 70 50 76 Q64 82 78 74" fill="none" stroke={BLUED} strokeWidth="3" strokeLinecap="round" />
      <Path d="M18 84 Q50 76 82 84" fill="none" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
      <Circle cx="74" cy="30" r="3" fill={BLUE} stroke={INK} strokeWidth="1.4" />
      <Circle cx="26" cy="34" r="2.4" fill={BLUE} stroke={INK} strokeWidth="1.4" />
      {spark(50, 12, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  hundredCoins: scene(
    <G>
      <Path d="M36 30 L64 30 L70 44 Q78 60 70 74 Q62 84 50 84 Q38 84 30 74 Q22 60 30 44 Z" fill={AMB} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M36 30 Q50 38 64 30 L62 22 L38 22 Z" fill={REDD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="50" cy="60" r="10" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M45 55 L55 65 M55 55 L45 65" fill="none" stroke={AMBD} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="22" cy="76" r="7" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Circle cx="78" cy="76" r="7" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Circle cx="30" cy="16" r="5" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Circle cx="70" cy="14" r="5" fill={YEL} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  firstMedal: scene(
    <G>
      <Path d="M38 14 L50 44 L62 14 L72 14 L56 52 L44 52 L28 14 Z" fill={REDD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="50" cy="64" r="18" fill={YEL} stroke={INK} strokeWidth="2.6" />
      <Circle cx="50" cy="64" r="12" fill="none" stroke={AMBD} strokeWidth="2" />
      <Path d="M46 56 L50 53 L50 72 M44 72 L56 72" fill="none" stroke={AMBD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {spark(22, 30, 5, AMB)}
      {spark(80, 36, 4, AMB)}
      {sigStar(50, 88, 4)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  twoApples: scene(
    <G>
      <Path d="M34 40 Q46 36 48 50 Q49 64 42 72 Q34 78 27 72 Q19 64 20 50 Q22 36 34 40 Z" fill="url(#appleG)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M34 40 Q36 32 42 29" fill="none" stroke={WOODD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M42 29 Q51 25 53 32 Q46 36 42 29 Z" fill={GREEN} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M66 40 Q78 36 80 50 Q81 64 74 72 Q66 78 59 72 Q51 64 52 50 Q54 36 66 40 Z" fill="url(#appleG)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M66 40 Q68 32 74 29" fill="none" stroke={WOODD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M74 29 Q83 25 85 32 Q78 36 74 29 Z" fill={GREEN} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M50 20 L50 28 M44 24 L56 24" fill="none" stroke={BLUED} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  zeroCircle: scene(
    <G>
      <Ellipse cx="50" cy="54" rx="24" ry="30" fill="#FFFFFF" stroke={INK} strokeWidth="3.4" />
      <Ellipse cx="50" cy="54" rx="14" ry="20" fill="none" stroke={GRAY} strokeWidth="2" strokeDasharray="4 4" />
      <Path d="M28 18 Q50 10 72 18" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <Path d="M34 24 L32 30 M46 22 L44 28 M58 22 L56 28 M68 24 L66 30" fill="none" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M24 88 Q50 82 76 88" fill="none" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  thousandCoins: scene(
    <G>
      <Path d="M18 46 Q50 30 82 46 L82 52 L18 52 Z" fill={WOOD} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Rect x="18" y="52" width="64" height="28" rx="3" fill={WOODD} stroke={INK} strokeWidth="2.4" />
      <Path d="M18 60 L82 60 M18 70 L82 70" fill="none" stroke={INK} strokeWidth="1.8" />
      <Rect x="44" y="50" width="12" height="14" rx="2" fill={YEL} stroke={INK} strokeWidth="2" />
      <Circle cx="32" cy="40" r="7" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Circle cx="50" cy="36" r="7" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Circle cx="68" cy="40" r="7" fill={YEL} stroke={INK} strokeWidth="1.8" />
      {spark(24, 20, 4, AMB)}
      {spark(76, 18, 5, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  tenThousand: scene(
    <G>
      <Path d="M50 14 L84 80 L16 80 Z" fill={YEL} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 14 L62 38 L50 44 L38 38 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Circle cx="40" cy="58" r="6" fill={AMB} stroke={INK} strokeWidth="1.6" />
      <Circle cx="58" cy="62" r="6" fill={AMB} stroke={INK} strokeWidth="1.6" />
      <Circle cx="50" cy="72" r="6" fill={AMB} stroke={INK} strokeWidth="1.6" />
      <Path d="M36 56 L44 62 M44 56 L36 62 M54 60 L62 66 M62 60 L54 66" fill="none" stroke={AMBD} strokeWidth="1.6" strokeLinecap="round" />
      {spark(22, 24, 4, AMB)}
      {spark(80, 28, 5, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  altogetherSum: scene(
    <G>
      <Path d="M20 56 L80 56 L74 82 L26 82 Z" fill={WOOD} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M28 66 L72 66 M30 74 L70 74" fill="none" stroke={WOODD} strokeWidth="2" />
      <Circle cx="34" cy="48" r="9" fill={RED} stroke={INK} strokeWidth="2" />
      <Rect x="46" y="40" width="16" height="14" rx="3" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Circle cx="68" cy="48" r="8" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M50 18 L50 34 M42 26 L58 26" fill="none" stroke={REDD} strokeWidth="4" strokeLinecap="round" />
      <Path d="M20 34 L28 42 M80 34 L72 42" fill="none" stroke={GREEN} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  shortMoment: scene(
    <G>
      <Path d="M30 16 L70 16 L70 22 L30 22 Z" fill={WOODD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M30 78 L70 78 L70 84 L30 84 Z" fill={WOODD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M36 22 Q36 40 50 48 Q64 40 64 22 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M36 78 Q36 60 50 52 Q64 60 64 78 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M40 24 Q50 32 60 24 Q56 38 50 44 Q44 38 40 24 Z" fill={AMB} />
      <Path d="M50 48 L50 58" fill="none" stroke={AMB} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M42 78 Q50 68 58 78 Z" fill={AMB} />
      <Path d="M78 34 Q84 42 78 50 M84 28 Q94 42 84 56" fill="none" stroke={BLUED} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  minuteHand: scene(
    <G>
      <Circle cx="50" cy="50" r="30" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M50 50 L50 30 M50 50 L64 56" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="50" r="4" fill={REDD} />
      <Path d="M50 24 L50 28 M72 50 L68 50 M50 76 L50 72 M28 50 L32 50" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {spark(78, 24, 0.7, AMB)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  numberTag: scene(
    <G>
      <Rect x="28" y="24" width="44" height="52" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="28" y="24" width="44" height="14" rx="6" fill={RED} stroke={INK} strokeWidth="2" />
      <Path d="M40 18 L40 28 M60 18 L60 28" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="50" cy="56" r="11" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M50 49 L50 63 M44 56 L56 56" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  morningRise: scene(
    <G>
      <Circle cx="26" cy="28" r="10" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M26 12 L26 16 M12 20 L16 23 M40 20 L36 23" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      {kid({shirt: GREEN, scarf: true, face: 'happy', arms: armsDown()})}
      <Ellipse cx="50" cy="84" rx="30" ry="5" fill="url(#gnd)" opacity="0.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  momentClock: scene(
    <G>
      <Circle cx="50" cy="48" r="28" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M50 48 L50 32 M50 48 L60 52" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="48" r="3.5" fill={REDD} />
      <Path d="M34 24 Q50 14 66 24" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      {spark(76, 30, 0.8, AMB)}
      {spark(24, 62, 0.6, BLUE)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  ageCandles: scene(
    <G>
      <Rect x="28" y="52" width="44" height="26" rx="5" fill={PINK} stroke={INK} strokeWidth="2.4" />
      <Rect x="28" y="52" width="44" height="9" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Path d="M38 52 L38 38 M50 52 L50 34 M62 52 L62 38" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="38" cy="34" r="4" fill={YEL} stroke={AMBD} strokeWidth="1.6" />
      <Circle cx="50" cy="30" r="4" fill={YEL} stroke={AMBD} strokeWidth="1.6" />
      <Circle cx="62" cy="34" r="4" fill={YEL} stroke={AMBD} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  afternoonPlay: scene(
    <G>
      <Circle cx="76" cy="26" r="10" fill={ORANGE} stroke={INK} strokeWidth="2" />
      <Path d="M76 12 L76 16 M88 20 L84 23 M64 20 L68 23" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      {kid({shirt: BLUE, scarf: true, face: 'happy', arms: armsDown()})}
      <Circle cx="68" cy="80" r="7" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  noonSun: scene(
    <G>
      <Circle cx="50" cy="20" r="11" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M50 6 L50 9 M36 12 L39 15 M64 12 L61 15 M34 20 L37 20 M66 20 L63 20" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      {kid({shirt: RED, scarf: true, face: 'happy', arms: armsDown()})}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  sunDay: scene(
    <G>
      <Circle cx="50" cy="46" r="20" fill={YEL} stroke={INK} strokeWidth="2.6" />
      <Path d="M50 16 L50 22 M50 70 L50 76 M20 46 L26 46 M74 46 L80 46 M28 24 L32 28 M68 64 L72 68 M72 24 L68 28 M32 64 L28 68" stroke={AMBD} strokeWidth="2.8" strokeLinecap="round" />
      {eyes(50, 44, 7, false)}
      <Path d="M45 52 Q50 56 55 52" fill="none" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  timeHourglass: scene(
    <G>
      <Path d="M36 18 L64 18 L64 24 Q64 38 52 48 Q64 58 64 72 L64 78 L36 78 L36 72 Q36 58 48 48 Q36 38 36 24 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M42 26 Q50 32 58 26 L54 42 Q50 45 46 42 Z" fill={YEL} opacity="0.9" />
      <Path d="M44 72 Q50 64 56 72 L56 74 L44 74 Z" fill={YEL} opacity="0.9" />
      <Path d="M50 48 L50 62" stroke={AMBD} strokeWidth="2" strokeLinecap="round" />
      <Rect x="32" y="14" width="36" height="5" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Rect x="32" y="77" width="36" height="5" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  hourTimer: scene(
    <G>
      <Circle cx="50" cy="52" r="28" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M50 52 L50 34 M50 52 L62 52" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="52" r="3.5" fill={REDD} />
      <Path d="M38 20 Q50 12 62 20" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="50" cy="16" r="5" fill={AMB} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  lastYearCal: scene(
    <G>
      <Rect x="28" y="22" width="44" height="54" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="28" y="22" width="44" height="14" rx="6" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Path d="M28 76 L44 60 L56 72 L72 58 L72 76 Z" fill={GRAY} opacity="0.5" />
      <Path d="M38 48 L62 48 M38 58 L54 58" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M66 78 Q78 70 74 58" fill="none" stroke={REDD} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  birthdayCake: scene(
    <G>
      <Rect x="26" y="52" width="48" height="26" rx="5" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Rect x="26" y="52" width="48" height="9" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Path d="M50 52 L50 36" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="50" cy="32" r="5" fill={YEL} stroke={AMBD} strokeWidth="1.8" />
      <Rect x="66" y="66" width="16" height="14" rx="3" fill={RED} stroke={INK} strokeWidth="2" />
      <Path d="M74 66 L74 80 M66 72 L82 72" stroke="#FFFFFF" strokeWidth="2" />
      {spark(26, 30, 0.7, PINKD)}
      {spark(76, 28, 0.6, AMB)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  justNowSpark: scene(
    <G>
      {kid({shirt: AMB, scarf: true, face: 'happy', arms: armsDown()})}
      <Path d="M18 60 L30 60 M14 68 L28 68 M20 76 L30 76" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" />
      {spark(78, 26, 0.9, AMB)}
      {spark(22, 30, 0.6, PINKD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  pastArrow: scene(
    <G>
      <Path d="M72 34 Q44 20 30 40 Q22 52 30 64" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <Path d="M22 52 L30 66 L42 58" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="74" cy="34" r="7" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Path d="M40 74 L62 74" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 4" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  laterArrow: scene(
    <G>
      <Path d="M24 50 L62 50" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <Path d="M52 36 L68 50 L52 64" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="24" cy="50" r="6" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Circle cx="68" cy="50" r="4" fill={REDD} />
      <Path d="M30 66 Q44 76 58 66" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 3" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  rightAwayRun: scene(
    <G>
      {kid({shirt: RED, scarf: true, face: 'open', arms: armsDown()})}
      <Path d="M14 52 L28 52 M10 62 L26 62 M16 72 L28 72" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      {spark(80, 28, 0.8, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  suddenBolt: scene(
    <G>
      <Path d="M56 14 L36 48 L48 48 L42 76 L68 40 L54 40 Z" fill={YEL} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      {cloud(32, 22, 0.9, 0.95)}
      {cloud(68, 20, 0.8, 0.9)}
      <Path d="M28 62 L24 70 M72 62 L68 70" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  beforeArrow: scene(
    <G>
      <Path d="M68 50 L32 50" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <Path d="M42 36 L26 50 L42 64" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="72" cy="50" r="6" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Path d="M34 32 L34 40 M42 32 L42 40 M50 32 L50 40" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  weekendCal: scene(
    <G>
      <Rect x="24" y="22" width="52" height="54" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="24" y="22" width="52" height="13" rx="6" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Path d="M32 46 L68 46 M32 56 L68 56 M32 66 L52 66" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="62" cy="66" r="8" fill="none" stroke={REDD} strokeWidth="2.6" />
      <Path d="M36 16 L36 26 M64 16 L64 26" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  finalFlag: scene(
    <G>
      <Path d="M36 18 L36 78" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M36 20 L68 20 L60 32 L68 44 L36 44 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M20 78 L80 78" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="6 4" />
      {spark(78, 30, 0.7, AMB)}
      {sigStar(48, 32, 5)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  behindArrow: scene(
    <G>
      {kid({shirt: PURPLE, scarf: true, face: 'smile', arms: armsDown()})}
      <Path d="M72 42 Q84 50 72 62" fill="none" stroke={REDD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M78 54 L72 64 L64 56" fill="none" stroke={REDD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  insideBox: scene(
    <G>
      <Path d="M26 44 L74 44 L70 78 Q69 84 62 84 L38 84 Q31 84 30 78 Z" fill={WOOD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M26 44 L18 34 M74 44 L82 34" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="50" cy="40" r="10" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Path d="M50 30 Q54 24 58 26" fill="none" stroke={GREEND} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M50 32 L50 28" stroke={WOODD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  frontArrow: scene(
    <G>
      {kid({shirt: GREEN, scarf: true, face: 'happy', arms: armsDown()})}
      <Path d="M70 36 L84 36 M78 28 L86 36 L78 44" fill="none" stroke={REDD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  upArrow: scene(
    <G>
      <Path d="M50 72 L50 32" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <Path d="M34 44 L50 26 L66 44" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M28 78 L72 78" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="60" r="6" fill={AMB} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  downArrow: scene(
    <G>
      <Path d="M50 28 L50 68" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <Path d="M34 56 L50 74 L66 56" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M28 22 L72 22" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="40" r="6" fill={BLUE} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  atPin: scene(
    <G>
      <Path d="M50 18 Q66 18 66 34 Q66 50 50 68 Q34 50 34 34 Q34 18 50 18 Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="50" cy="35" r="8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Ellipse cx="50" cy="74" rx="16" ry="4" fill={GRAY} opacity="0.7" />
      {spark(72, 24, 0.6, AMB)}
    </G>,
    {shadow: [50, 88, 18] }
  ),
  besideFriends: scene(
    <G>
      {kid({x: 34, s: 0.9, shirt: BLUE, scarf: true, face: 'happy', arms: armsDown()})}
      {kid({x: 68, s: 0.9, shirt: PINK, hair: 'girl', face: 'happy', arms: armsDown()})}
      <Path d="M50 30 Q54 24 58 30 Q54 36 50 30" fill={PINKD} opacity="0.9" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  outsideBox: scene(
    <G>
      <Path d="M24 44 L60 44 L57 78 Q56 84 50 84 L34 84 Q28 84 27 78 Z" fill={WOOD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="74" cy="68" r="11" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Path d="M74 57 Q78 51 82 53" fill="none" stroke={GREEND} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M62 52 Q68 56 66 62" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 3" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  rightSide: scene(
    <G>
      <Path d="M26 50 L64 50" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <Path d="M54 34 L72 50 L54 66" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="26" cy="50" r="6" fill={AMB} stroke={INK} strokeWidth="2" />
      <Path d="M30 70 L64 70" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 4" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  leftSide: scene(
    <G>
      <Path d="M74 50 L36 50" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      <Path d="M46 34 L28 50 L46 66" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="74" cy="50" r="6" fill={AMB} stroke={INK} strokeWidth="2" />
      <Path d="M36 70 L70 70" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 4" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  northCompass: scene(
    <G>
      <Circle cx="50" cy="48" r="30" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M50 26 L56 48 L50 54 L44 48 Z" fill={REDD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M50 70 L56 48 L50 54 L44 48 Z" fill={GRAY} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="50" cy="48" r="4" fill={INKD} />
      <Path d="M50 20 L50 24 M50 72 L50 76 M22 48 L26 48 M74 48 L78 48" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  placePin: scene(
    <G>
      <Path d="M22 26 L42 20 L62 26 L78 20 L78 74 L62 80 L42 74 L22 80 Z" fill="url(#panel)" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M42 20 L42 74 M62 26 L62 80" stroke={INK} strokeWidth="1.8" opacity="0.5" />
      <Path d="M52 28 Q62 28 62 38 Q62 48 52 60 Q42 48 42 38 Q42 28 52 28 Z" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Circle cx="52" cy="39" r="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  eastSunrise: scene(
    <G>
      <Circle cx="50" cy="48" r="30" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M72 48 L54 54 L54 42 Z" fill={AMB} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="50" cy="48" r="4" fill={INKD} />
      <Circle cx="74" cy="30" r="8" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M74 18 L74 21 M84 24 L81 27 M64 24 L67 27" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  nearbyPin: scene(
    <G>
      <Path d="M36 22 Q48 22 48 34 Q48 46 36 60 Q24 46 24 34 Q24 22 36 22 Z" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Circle cx="36" cy="35" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      <Path d="M62 30 Q72 30 72 40 Q72 50 62 62 Q52 50 52 40 Q52 30 62 30 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Circle cx="62" cy="41" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      <Path d="M48 44 Q52 40 54 44" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  parkTree: scene(
    <G>
      <Path d="M50 62 L50 80" stroke={WOODD} strokeWidth="5" strokeLinecap="round" />
      <Circle cx="50" cy="42" r="20" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Circle cx="36" cy="50" r="10" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Circle cx="64" cy="50" r="10" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Rect x="26" y="70" width="48" height="6" rx="3" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Path d="M30 76 L30 82 M70 76 L70 82" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {spark(78, 28, 0.6, YEL)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  countryFlag: scene(
    <G>
      <Path d="M34 14 L34 80" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M34 16 Q50 10 66 16 Q50 24 66 32 Q50 38 34 34 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {sigStar(48, 24, 5)}
      <Path d="M26 80 L42 80" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 18] }
  ),
  streetRoad: scene(
    <G>
      <Path d="M38 80 L46 36 L54 36 L62 80 Z" fill={GRAY} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 44 L50 52 M50 58 L50 66 M50 72 L50 78" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <Rect x="16" y="36" width="18" height="26" rx="3" fill={BLUE} stroke={INK} strokeWidth="2.2" />
      <Rect x="66" y="32" width="18" height="30" rx="3" fill={AMB} stroke={INK} strokeWidth="2.2" />
      <Path d="M16 36 L25 28 L34 36 M66 32 L75 24 L84 32" fill="none" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  southCompass: scene(
    <G>
      <Circle cx="50" cy="48" r="30" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M50 70 L56 48 L50 54 L44 48 Z" fill={REDD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M50 26 L56 48 L50 54 L44 48 Z" fill={GRAY} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="50" cy="48" r="4" fill={INKD} />
      <Circle cx="50" cy="78" r="5" fill={YEL} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  westSunset: scene(
    <G>
      <Circle cx="50" cy="48" r="30" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M28 48 L46 54 L46 42 Z" fill={AMB} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="50" cy="48" r="4" fill={INKD} />
      <Circle cx="26" cy="30" r="8" fill={ORANGE} stroke={INK} strokeWidth="2" />
      <Path d="M14 38 L38 38" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  middleDot: scene(
    <G>
      <Circle cx="28" cy="50" r="12" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Circle cx="72" cy="50" r="12" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Circle cx="50" cy="50" r="8" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Path d="M36 50 L42 50 M58 50 L64 50" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 3" />
      {sigStar(50, 32, 5)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  weatherSky: scene(
    <G>
      <Circle cx="30" cy="30" r="11" fill={YEL} stroke={INK} strokeWidth="2.2" />
      {cloud(58, 36, 1.1, 0.98)}
      <Path d="M48 58 L44 68 M60 58 L56 68 M72 58 L68 68" stroke={BLUE} strokeWidth="2.8" strokeLinecap="round" />
      <Path d="M30 16 L30 19 M18 22 L21 25 M42 22 L39 25" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  rainFall: scene(
    <G>
      {cloud(50, 28, 1.3, 0.98)}
      <Path d="M36 48 L32 60 M50 48 L46 60 M64 48 L60 60" stroke={BLUE} strokeWidth="2.8" strokeLinecap="round" />
      <Path d="M28 68 Q50 54 72 68 Q62 62 50 68 Q38 62 28 68 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 62 L50 76 Q50 80 54 80" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  sunnySky: scene(
    <G>
      <Circle cx="50" cy="42" r="18" fill={YEL} stroke={INK} strokeWidth="2.6" />
      <Path d="M50 16 L50 21 M50 63 L50 68 M24 42 L29 42 M71 42 L76 42 M32 24 L35 28 M65 56 L68 60 M68 24 L65 28 M35 56 L32 60" stroke={AMBD} strokeWidth="2.8" strokeLinecap="round" />
      {eyes(50, 40, 6, false)}
      <Path d="M45 48 Q50 52 55 48" fill="none" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
      {blush(50, 47, 11)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  cloudySky: scene(
    <G>
      <Circle cx="36" cy="30" r="11" fill={YEL} stroke={INK} strokeWidth="2" opacity="0.8" />
      {cloud(56, 44, 1.4, 0.98)}
      {cloud(38, 56, 1.0, 0.9)}
      <Path d="M70 28 Q74 24 78 28" fill="none" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  springFlower: scene(
    <G>
      <Path d="M50 62 L50 80" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
      <Path d="M50 70 Q38 66 36 56 Q46 56 50 64 Q54 56 64 56 Q62 66 50 70" fill={GREEN} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="50" cy="38" r="7" fill={YEL} stroke={INK} strokeWidth="2" />
      <Circle cx="38" cy="44" r="7" fill={PINK} stroke={INK} strokeWidth="2" />
      <Circle cx="62" cy="44" r="7" fill={PINK} stroke={INK} strokeWidth="2" />
      <Circle cx="42" cy="30" r="7" fill={PINK} stroke={INK} strokeWidth="2" />
      <Circle cx="58" cy="30" r="7" fill={PINK} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  winterSnow: scene(
    <G>
      <Path d="M50 22 L50 66 M30 34 L70 54 M70 34 L30 54" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <Path d="M42 30 L50 24 L58 30 M42 58 L50 64 L58 58 M32 42 L38 44 L36 50 M68 42 L62 44 L64 50" fill="none" stroke={BLUED} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="26" cy="66" r="3" fill={BLUE} />
      <Circle cx="74" cy="66" r="3" fill={BLUE} />
      <Circle cx="50" cy="74" r="3" fill={BLUE} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  windGust: scene(
    <G>
      <Path d="M18 38 Q44 30 62 38 Q72 42 66 50 Q60 56 54 50" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <Path d="M14 54 Q40 46 58 54 Q68 58 62 66 Q56 72 50 66" fill="none" stroke={BLUED} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M70 28 Q78 24 82 30 Q76 34 70 28" fill={GREEN} stroke={INK} strokeWidth="1.8" />
      <Path d="M76 56 Q84 52 88 58 Q82 62 76 56" fill={GREEN} stroke={INK} strokeWidth="1.8" />
      <Path d="M24 68 Q30 64 34 68" fill="none" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  seasonCycle: scene(
    <G>
      <Circle cx="50" cy="48" r="28" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M50 20 L50 48 L78 48" fill="none" stroke={INK} strokeWidth="2" />
      <Path d="M50 48 L22 48 M50 48 L50 76" stroke={INK} strokeWidth="2" />
      <Circle cx="64" cy="34" r="6" fill={PINK} stroke={INK} strokeWidth="1.8" />
      <Circle cx="64" cy="62" r="6" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Circle cx="36" cy="62" r="6" fill={ORANGE} stroke={INK} strokeWidth="1.8" />
      <Circle cx="36" cy="34" r="6" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <Circle cx="50" cy="48" r="4" fill={INKD} />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  autumnLeaf: scene(
    <G>
      <Path d="M50 20 Q66 34 62 54 Q58 70 50 76 Q42 70 38 54 Q34 34 50 20 Z" fill={ORANGE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 28 L50 76" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Path d="M50 42 L60 36 M50 54 L62 48 M50 42 L40 36 M50 54 L38 48" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M26 62 Q32 58 36 62 M68 68 Q74 64 78 68" fill="none" stroke={AMBD} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  summerHeat: scene(
    <G>
      <Circle cx="36" cy="30" r="13" fill={YEL} stroke={INK} strokeWidth="2.4" />
      <Path d="M36 12 L36 16 M20 20 L24 23 M52 20 L48 23" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M62 44 L74 44 L68 72 Z" fill={WOOD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="68" cy="40" r="11" fill={PINK} stroke={INK} strokeWidth="2.2" />
      <Path d="M62 48 Q68 52 74 48" fill="none" stroke={INK} strokeWidth="1.8" />
      <Path d="M28 62 Q34 58 40 62 M28 70 Q34 66 40 70" fill="none" stroke={RED} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  glassCup: scene(
    <G>
      <Path d="M30 34 L70 34 L66 76 Q65 84 57 84 L43 84 Q35 84 34 76 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M70 44 Q84 46 82 58 Q80 68 68 66" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M42 26 Q46 20 42 14 M54 26 Q58 20 54 14" fill="none" stroke={GRAY} strokeWidth="2.6" strokeLinecap="round" />
      {sigStar(50, 56, 5)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  tvScreen: scene(
    <G>
      <Rect x="22" y="32" width="56" height="40" rx="6" fill={INKD} stroke={INK} strokeWidth="2.6" />
      <Rect x="28" y="38" width="44" height="28" rx="4" fill={BLUE} />
      <Path d="M36 32 L28 16 M64 32 L72 16" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="28" cy="15" r="3" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Circle cx="72" cy="15" r="3" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Path d="M38 72 L62 72 L66 82 L34 82 Z" fill={GRAY} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M44 46 L58 52 L44 58 Z" fill="#FFFFFF" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  movieFilm: scene(
    <G>
      <Rect x="20" y="24" width="60" height="48" rx="6" fill={INKD} stroke={INK} strokeWidth="2.6" />
      <Rect x="28" y="30" width="44" height="36" rx="3" fill={YEL} />
      <Path d="M24 30 h6 M24 42 h6 M24 54 h6 M70 30 h6 M70 42 h6 M70 54 h6" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <Path d="M44 40 L60 48 L44 56 Z" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {spark(82, 20, 5, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  thingsBox: scene(
    <G>
      <Path d="M24 46 L76 46 L72 84 Q71 88 66 88 L34 88 Q29 88 28 84 Z" fill={WOOD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M24 46 L34 32 L66 32 L76 46" fill="none" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="40" cy="36" r="8" fill={RED} stroke={INK} strokeWidth="2" />
      <Rect x="52" y="28" width="14" height="14" rx="3" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Path d="M28 58 L72 58" stroke={WOODD} strokeWidth="2.4" />
      {sigStar(50, 70, 5)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  newspaperPage: scene(
    <G>
      <Path d="M26 22 L62 18 L66 78 L30 82 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M62 18 L74 28 L78 76 L66 78" fill={GRAY} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Rect x="32" y="26" width="26" height="7" rx="2" fill={INKD} />
      <Path d="M33 40 h24 M33 48 h24 M33 56 h16 M33 64 h24" stroke={GRAY} strokeWidth="2.6" strokeLinecap="round" />
      <Rect x="34" y="68" width="12" height="8" rx="2" fill={BLUE} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  pencilDraw: scene(
    <G>
      <Path d="M62 18 L82 38 L44 76 L28 80 L32 64 Z" fill={YEL} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M62 18 L82 38 L74 46 L54 26 Z" fill={PINK} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M32 64 L44 76 L36 68 Z" fill={INKD} />
      <Path d="M44 62 Q36 74 26 82" fill="none" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      {spark(24, 30, 5, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  notebookPad: scene(
    <G>
      <Rect x="30" y="18" width="44" height="62" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M30 24 h44" stroke={BLUE} strokeWidth="6" />
      <Path d="M38 36 h28 M38 46 h28 M38 56 h20 M38 66 h28" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="30" cy="32" r="3" fill={GRAY} stroke={INK} strokeWidth="1.6" />
      <Circle cx="30" cy="48" r="3" fill={GRAY} stroke={INK} strokeWidth="1.6" />
      <Circle cx="30" cy="64" r="3" fill={GRAY} stroke={INK} strokeWidth="1.6" />
      <Path d="M66 58 L80 72 L74 78 L60 64 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  dictionaryBook: scene(
    <G>
      <Path d="M28 20 L68 16 L72 80 L32 84 Z" fill={BLUE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M32 28 L64 25 L66 72 L34 75 Z" fill="#FFFFFF" />
      <Path d="M38 36 h20 M38 44 h20 M38 52 h14" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="64" cy="62" r="10" fill="none" stroke={INK} strokeWidth="2.6" />
      <Path d="M71 69 L80 78" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M60 58 Q64 54 68 58" fill="none" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  blackboardBoard: scene(
    <G>
      <Rect x="18" y="20" width="64" height="44" rx="4" fill={INKD} stroke={WOODD} strokeWidth="4" />
      <Path d="M28 34 h28 M28 44 h20 M28 54 h32" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      <Rect x="22" y="64" width="56" height="6" rx="3" fill={WOOD} stroke={INK} strokeWidth="1.8" />
      <Rect x="58" y="60" width="10" height="4" rx="2" fill="#FFFFFF" />
      <Path d="M30 70 L26 84 M70 70 L74 84" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  sentenceBubble: scene(
    <G>
      <Path d="M22 26 Q22 18 30 18 L70 18 Q78 18 78 26 L78 52 Q78 60 70 60 L44 60 L32 74 L34 60 L30 60 Q22 60 22 52 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M32 32 h36 M32 42 h26" stroke={GRAY} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="62" cy="42" r="2.6" fill={INKD} />
      {spark(84, 22, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  fridgeBox: scene(
    <G>
      <Rect x="30" y="12" width="40" height="74" rx="6" fill={GRAY} stroke={INK} strokeWidth="2.6" />
      <Path d="M30 38 h40" stroke={INK} strokeWidth="2.2" />
      <Path d="M64 26 v8 M64 46 v10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M50 20 v10 M45 22 l10 6 M55 22 l-10 6" stroke={BLUE} strokeWidth="2" strokeLinecap="round" />
      <Rect x="38" y="56" width="10" height="14" rx="2" fill={RED} stroke={INK} strokeWidth="1.6" />
      <Circle cx="58" cy="62" r="5" fill={YEL} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  elevatorLift: scene(
    <G>
      <Rect x="28" y="14" width="44" height="72" rx="5" fill={GRAY} stroke={INK} strokeWidth="2.6" />
      <Path d="M50 14 v72" stroke={INK} strokeWidth="2.2" />
      <Path d="M40 30 l6 -8 6 8" fill="none" stroke={GREEN} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M40 62 l6 8 6 -8" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="78" cy="36" r="5" fill={AMB} stroke={INK} strokeWidth="1.8" />
      <Circle cx="78" cy="50" r="5" fill={GRAY} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  airCon: scene(
    <G>
      <Rect x="18" y="24" width="64" height="28" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M26 44 h48" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="72" cy="33" r="3" fill={GREEN} />
      <Path d="M32 58 Q36 66 32 74 M50 58 Q54 66 50 74 M68 58 Q72 66 68 74" fill="none" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M84 30 v8 M81 32 l6 4 M87 32 l-6 4" stroke={BLUE} strokeWidth="1.8" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  chopsticksPair: scene(
    <G>
      <Path d="M36 14 L62 74" stroke={WOODD} strokeWidth="4" strokeLinecap="round" />
      <Path d="M48 12 L68 72" stroke={WOOD} strokeWidth="4" strokeLinecap="round" />
      <Circle cx="66" cy="76" r="7" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Path d="M22 82 Q50 74 78 82 L74 88 Q50 82 26 88 Z" fill={BLUE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {spark(26, 30, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  giftBox: scene(
    <G>
      <Rect x="24" y="44" width="52" height="40" rx="5" fill={PINK} stroke={INK} strokeWidth="2.6" />
      <Rect x="20" y="34" width="60" height="12" rx="4" fill={RED} stroke={INK} strokeWidth="2.6" />
      <Path d="M50 34 v50" stroke={YEL} strokeWidth="6" />
      <Path d="M50 34 Q38 20 30 28 Q26 34 38 34 M50 34 Q62 20 70 28 Q74 34 62 34" fill="none" stroke={YEL} strokeWidth="3.4" strokeLinecap="round" />
      {spark(80, 22, 5, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  plateDish: scene(
    <G>
      <Ellipse cx="50" cy="62" rx="34" ry="12" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Ellipse cx="50" cy="58" rx="24" ry="8" fill={GRAY} />
      <Circle cx="42" cy="50" r="8" fill={RED} stroke={INK} strokeWidth="2" />
      <Circle cx="56" cy="48" r="8" fill={ORANGE} stroke={INK} strokeWidth="2" />
      <Path d="M42 42 Q44 36 48 34 M56 40 Q58 34 62 32" fill="none" stroke={GREEND} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  bottleGlass: scene(
    <G>
      <Path d="M44 16 h12 v10 Q62 32 62 44 L62 78 Q62 84 56 84 L44 84 Q38 84 38 78 L38 44 Q38 32 44 26 Z" fill={BLUE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Rect x="42" y="12" width="16" height="7" rx="2" fill={RED} stroke={INK} strokeWidth="2" />
      <Rect x="42" y="52" width="16" height="16" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      <Path d="M44 30 Q42 40 44 48" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      {sigStar(50, 60, 4)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  rainUmbrella: scene(
    <G>
      <Path d="M14 44 Q50 10 86 44 Q76 36 68 44 Q60 36 50 44 Q40 36 32 44 Q24 36 14 44 Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 26 v34 Q50 68 58 66 Q64 64 62 58" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M50 14 v6" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M22 56 l-3 8 M78 56 l-3 8 M34 62 l-3 8" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  bowlRice: scene(
    <G>
      <Path d="M22 48 L78 48 Q76 74 62 80 L38 80 Q24 74 22 48 Z" fill={BLUE} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Ellipse cx="50" cy="48" rx="28" ry="7" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M40 38 Q44 32 40 26 M54 38 Q58 32 54 26" fill="none" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M36 62 Q50 68 64 62" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <Rect x="40" y="80" width="20" height="5" rx="2" fill={BLUED} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  suitcaseBox: scene(
    <G>
      <Rect x="24" y="34" width="52" height="44" rx="7" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Path d="M40 34 v-8 Q40 20 46 20 L54 20 Q60 20 60 26 v8" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M24 50 h52 M38 34 v44 M62 34 v44" stroke={BLUED} strokeWidth="2.4" />
      <Circle cx="34" cy="84" r="5" fill={INKD} stroke={INK} strokeWidth="1.8" />
      <Circle cx="66" cy="84" r="5" fill={INKD} stroke={INK} strokeWidth="1.8" />
      <Rect x="44" y="56" width="12" height="9" rx="2" fill={YEL} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  characterZi: scene(
    <G>
      <Rect x="24" y="18" width="52" height="58" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M24 47 h52 M50 18 v58 M24 18 L76 76 M76 18 L24 76" stroke={PINK} strokeWidth="1.6" />
      <Path d="M38 32 h24 M50 32 v18 M42 44 Q50 52 58 44" fill="none" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M64 62 L80 78 L74 84 L58 68 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  topicQuestion: scene(
    <G>
      <Rect x="26" y="14" width="48" height="64" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M34 28 h32 M34 38 h24" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M44 56 Q44 48 50 48 Q57 48 57 54 Q57 58 50 60 L50 64" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="70" r="2.4" fill={RED} />
      <Path d="M62 62 L76 76 L70 82 L56 68 Z" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  ideaSolution: scene(
    <G>
      <Circle cx="50" cy="42" r="20" fill={YEL} stroke={INK} strokeWidth="2.6" />
      <Path d="M42 60 h16 M43 66 h14" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Rect x="44" y="70" width="12" height="8" rx="2" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Path d="M50 14 v-6 M26 24 l-5 -5 M74 24 l5 -5 M22 44 h-7 M78 44 h7" stroke={AMB} strokeWidth="3" strokeLinecap="round" />
      <Path d="M44 42 Q50 32 56 42 Q50 48 44 42" fill="none" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  menuList: scene(
    <G>
      <Path d="M28 16 L50 22 L72 16 L72 80 L50 74 L28 80 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 22 v52" stroke={INK} strokeWidth="2" />
      <Circle cx="38" cy="36" r="6" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Circle cx="62" cy="36" r="6" fill={GREEN} stroke={INK} strokeWidth="1.8" />
      <Path d="M34 50 h8 M58 50 h8 M34 60 h8 M58 60 h8" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M34 28 h8 M58 28 h8" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  emailLetter: scene(
    <G>
      <Rect x="18" y="24" width="64" height="44" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M18 30 L50 52 L82 30" fill="none" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M18 68 L40 46 M82 68 L60 46" fill="none" stroke={GRAY} strokeWidth="2" />
      <Circle cx="78" cy="24" r="9" fill={RED} stroke={INK} strokeWidth="2" />
      <Path d="M75 24 h6 M78 21 v6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      {spark(22, 16, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  browseInternet: scene(
    <G>
      <Rect x="22" y="24" width="56" height="38" rx="5" fill={INKD} stroke={INK} strokeWidth="2.6" />
      <Rect x="27" y="29" width="46" height="28" rx="3" fill={BLUE} />
      <Circle cx="50" cy="43" r="9" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
      <Path d="M41 43 h18 M50 34 Q56 43 50 52 Q44 43 50 34" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
      <Path d="M38 62 L62 62 L66 72 L34 72 Z" fill={GRAY} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M70 14 Q76 18 78 24 M66 10 Q76 16 80 26" fill="none" stroke={GREEN} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="68" cy="26" r="2.6" fill={GREEN} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  soundWave: scene(
    <G>
      <Path d="M26 40 L26 60 L36 60 L52 72 L52 28 L36 40 Z" fill={AMB} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M60 38 Q66 50 60 62 M68 32 Q78 50 68 68" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <Path d="M30 34 Q36 28 42 32" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {spark(80, 24, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  newsTv: scene(
    <G>
      <Rect x="20" y="22" width="54" height="40" rx="5" fill={INKD} stroke={INK} strokeWidth="2.6" />
      <Rect x="25" y="27" width="44" height="30" rx="3" fill={BLUE} />
      <Circle cx="40" cy="40" r="6" fill={SKIN} stroke={INK} strokeWidth="1.8" />
      <Path d="M32 57 Q40 48 48 57 Z" fill={RED} stroke={INK} strokeWidth="1.6" />
      <Rect x="25" y="52" width="44" height="5" fill={RED} />
      <Rect x="68" y="38" width="8" height="18" rx="4" fill={GRAY} stroke={INK} strokeWidth="2" transform="rotate(-18 72 47)" />
      <Path d="M38 62 L56 62 L60 72 L34 72 Z" fill={GRAY} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  musicNotes: scene(
    <G>
      <Path d="M38 62 L38 30 L62 24 L62 56" fill="none" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Ellipse cx="32" cy="64" rx="8" ry="6" fill={RED} stroke={INK} strokeWidth="2" transform="rotate(-18 32 64)" />
      <Ellipse cx="56" cy="58" rx="8" ry="6" fill={BLUE} stroke={INK} strokeWidth="2" transform="rotate(-18 56 58)" />
      <Path d="M38 30 L62 24 L62 32 L38 38 Z" fill={PURPLE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {spark(74, 30, 5, AMB)} {spark(24, 24, 4, PINKD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  photoCamera: scene(
    <G>
      <Rect x="20" y="34" width="60" height="38" rx="7" fill={INKD} stroke={INK} strokeWidth="2.6" />
      <Rect x="34" y="26" width="18" height="10" rx="3" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Circle cx="50" cy="53" r="12" fill={BLUE} stroke="#FFFFFF" strokeWidth="3" />
      <Circle cx="50" cy="53" r="6" fill={INKD} />
      <Circle cx="72" cy="42" r="3.4" fill={YEL} />
      <Path d="M84 30 l4 -6 M88 38 l7 -2 M82 24 l2 -7" stroke={AMB} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  vegetableDish: scene(
    <G>
      <Ellipse cx="50" cy="66" rx="34" ry="11" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M30 58 Q26 40 38 34 Q46 48 40 58 M50 56 Q46 34 58 28 Q64 44 56 56 M66 58 Q64 42 74 38 Q78 52 70 58" fill={GREEN} stroke={GREEND} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="50" cy="52" r="6" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Path d="M40 44 Q50 50 60 44" fill="none" stroke={GREEND} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  fruitBasket: scene(
    <G>
      <Path d="M24 52 L76 52 L70 82 Q69 86 64 86 L36 86 Q31 86 30 82 Z" fill={WOOD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M28 64 h44 M32 74 h36" stroke={WOODD} strokeWidth="2.2" />
      <Circle cx="38" cy="44" r="10" fill={RED} stroke={INK} strokeWidth="2" />
      <Circle cx="56" cy="40" r="10" fill={ORANGE} stroke={INK} strokeWidth="2" />
      <Circle cx="66" cy="48" r="8" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M38 34 Q40 28 44 26 M56 30 Q58 24 62 22" fill="none" stroke={GREEND} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  coffeeCup: scene(
    <G>
      <Path d="M28 42 L68 42 L64 74 Q63 80 56 80 L40 80 Q33 80 32 74 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M68 50 Q80 52 78 62 Q76 70 66 68" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <Ellipse cx="48" cy="42" rx="20" ry="4" fill={INKD} />
      <Path d="M40 34 Q44 28 40 22 M54 34 Q58 28 54 22" fill="none" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Ellipse cx="48" cy="84" rx="24" ry="4" fill={GRAY} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  noodleBowl: scene(
    <G>
      <Path d="M20 50 L80 50 Q78 76 62 82 L38 82 Q22 76 20 50 Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Ellipse cx="50" cy="50" rx="30" ry="7" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M34 48 Q40 42 46 48 Q52 42 58 48 Q64 42 68 48" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M62 30 L78 46 M70 28 L82 44" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M38 38 Q42 32 38 26 M52 38 Q56 32 52 26" fill="none" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  watermelonSlice: scene(
    <G>
      <Path d="M18 34 Q50 84 82 34 Q50 46 18 34 Z" fill={GREEND} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M24 36 Q50 74 76 36 Q50 46 24 36 Z" fill={RED} />
      <Ellipse cx="42" cy="44" rx="2.4" ry="3.4" fill={INKD} />
      <Ellipse cx="54" cy="48" rx="2.4" ry="3.4" fill={INKD} />
      <Ellipse cx="62" cy="40" rx="2.4" ry="3.4" fill={INKD} />
      <Ellipse cx="50" cy="38" rx="2.4" ry="3.4" fill={INKD} />
      <Circle cx="78" cy="64" r="10" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Path d="M72 58 Q78 64 72 70 M78 54 v20" stroke={GREEND} strokeWidth="2" fill="none" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  lambPlate: scene(
    <G>
      <Ellipse cx="48" cy="68" rx="32" ry="11" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M28 60 Q36 50 48 54 Q60 50 68 60 Q60 66 48 64 Q36 66 28 60 Z" fill={PINK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M36 58 Q48 62 60 58" fill="none" stroke={PINKD} strokeWidth="2.2" strokeLinecap="round" />
      <Circle cx="76" cy="30" r="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M68 24 Q62 16 66 12 M84 24 Q90 16 86 12" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <Circle cx="73" cy="29" r="1.8" fill={INKD} /> <Circle cx="79" cy="29" r="1.8" fill={INKD} />
      <Path d="M74 34 Q76 36 78 34" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  cakeSlice: scene(
    <G>
      <Rect x="24" y="52" width="52" height="28" rx="5" fill={PINK} stroke={INK} strokeWidth="2.6" />
      <Rect x="30" y="38" width="40" height="16" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Path d="M24 60 Q32 66 40 60 Q48 66 56 60 Q64 66 72 60" fill="none" stroke={PINKD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M40 38 v-10 M50 38 v-12 M60 38 v-10" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <Ellipse cx="40" cy="24" rx="3" ry="5" fill={AMB} /> <Ellipse cx="50" cy="22" rx="3" ry="5" fill={AMB} /> <Ellipse cx="60" cy="24" rx="3" ry="5" fill={AMB} />
      <Circle cx="50" cy="68" r="4" fill={RED} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  riceGrains: scene(
    <G>
      <Path d="M32 30 Q50 22 68 30 L72 78 Q72 84 66 84 L34 84 Q28 84 28 78 Z" fill={WOOD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M32 30 Q50 38 68 30" fill="none" stroke={WOODD} strokeWidth="2.6" />
      <Ellipse cx="50" cy="32" rx="16" ry="5" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      <Ellipse cx="42" cy="58" rx="3" ry="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" transform="rotate(-24 42 58)" />
      <Ellipse cx="54" cy="62" rx="3" ry="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" transform="rotate(20 54 62)" />
      <Ellipse cx="48" cy="70" rx="3" ry="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <Path d="M36 48 h28" stroke={WOODD} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  beerMug: scene(
    <G>
      <Path d="M30 32 L66 32 L62 80 Q61 84 56 84 L40 84 Q35 84 34 80 Z" fill={AMB} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M66 44 Q80 46 78 58 Q76 68 64 66" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M28 32 Q30 20 40 22 Q44 14 52 18 Q60 14 64 22 Q72 22 70 32 Q48 38 28 32 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="44" cy="56" r="3" fill="#FFFFFF" opacity="0.7" />
      <Circle cx="54" cy="66" r="2.4" fill="#FFFFFF" opacity="0.7" />
      <Circle cx="48" cy="72" r="2" fill="#FFFFFF" opacity="0.7" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  sodaDrink: scene(
    <G>
      <Rect x="34" y="30" width="32" height="52" rx="6" fill={RED} stroke={INK} strokeWidth="2.6" />
      <Rect x="34" y="30" width="32" height="10" rx="5" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Path d="M54 30 L64 12" stroke={BLUE} strokeWidth="4" strokeLinecap="round" />
      <Path d="M34 52 Q50 58 66 52 L66 66 Q50 72 34 66 Z" fill="#FFFFFF" />
      <Circle cx="50" cy="60" r="5" fill={AMB} stroke={INK} strokeWidth="1.6" />
      <Circle cx="42" cy="44" r="2.4" fill="#FFFFFF" opacity="0.8" /> <Circle cx="58" cy="44" r="2" fill="#FFFFFF" opacity="0.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  restaurantShop: scene(
    <G>
      <Rect x="24" y="40" width="52" height="44" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M20 40 Q28 30 36 40 Q44 30 52 40 Q60 30 68 40 Q76 30 80 40 L80 46 L20 46 Z" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Rect x="32" y="56" width="14" height="28" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Rect x="54" y="54" width="16" height="14" rx="2" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Path d="M36 26 Q50 20 64 26 L62 32 Q50 28 38 32 Z" fill={AMB} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M44 22 Q46 17 44 13 M54 22 Q56 17 54 13" fill="none" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  innHotel: scene(
    <G>
      <Rect x="26" y="18" width="48" height="66" rx="5" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Path d="M26 32 h48" stroke={BLUED} strokeWidth="2.2" />
      <Rect x="34" y="38" width="10" height="10" rx="2" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Rect x="52" y="38" width="10" height="10" rx="2" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Rect x="34" y="54" width="10" height="10" rx="2" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Rect x="44" y="68" width="12" height="16" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Rect x="38" y="20" width="24" height="9" rx="3" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Path d="M43 24.5 h14" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  getUpMorning: scene(
    <G>
      <Rect x="14" y="58" width="72" height="16" rx="5" fill={WOOD} stroke={INK} strokeWidth="2.4" />
      <Rect x="14" y="48" width="16" height="26" rx="4" fill={WOODD} stroke={INK} strokeWidth="2.2" />
      <Rect x="20" y="52" width="20" height="10" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      <Path d="M30 58 Q56 50 86 58 L86 64 L30 64 Z" fill={BLUE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="40" cy="40" r="10" fill={SKIN} stroke={INK} strokeWidth="2.2" />
      <Path d="M30 38 Q40 28 50 38 Q44 32 40 34 Q36 32 30 38" fill={HAIR} />
      <Path d="M52 44 Q60 38 64 32" fill="none" stroke="#F6C48F" strokeWidth="5" strokeLinecap="round" />
      <Circle cx="82" cy="18" r="8" fill={YEL} stroke={INK} strokeWidth="2" />
      <Path d="M82 6 v-3 M70 10 l-2 -3 M94 10 l2 -3" stroke={AMB} strokeWidth="2.2" strokeLinecap="round" />
      {eyes(40, 41, 4, false)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  fullBelly: scene(
    <G>
      {kid({shirt: GREEN, scarf: true, face: 'happy', belly: true, arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M38 52 Q34 62 42 68" /><Path d="M62 52 Q66 62 58 68" /></G>)})}
      <Ellipse cx="50" cy="66" rx="11" ry="8" fill={SKIN} stroke={INK} strokeWidth="2" />
      <Circle cx="78" cy="30" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Path d="M74 30 Q78 26 82 30 Q78 33 74 30" fill={RED} />
      {spark(22, 26, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  superMarket: scene(
    <G>
      <Rect x="18" y="28" width="64" height="44" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="18" y="28" width="64" height="13" rx="5" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <Path d="M28 34.5 h44" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      <Rect x="26" y="50" width="18" height="22" rx="2" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Path d="M54 52 L74 52 L70 64 L56 64 Z" fill="none" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="58" cy="68" r="3.4" fill={INKD} /> <Circle cx="68" cy="68" r="3.4" fill={INKD} />
      <Rect x="58" y="46" width="8" height="8" rx="2" fill={RED} stroke={INK} strokeWidth="1.6" />
      <Rect x="66" y="44" width="8" height="10" rx="2" fill={YEL} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  dressShirt: scene(
    <G>
      <Path d="M38 20 L24 28 L18 46 L30 50 L30 82 L70 82 L70 50 L82 46 L76 28 L62 20 Q50 28 38 20 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M38 20 L50 32 L62 20 L56 18 L50 24 L44 18 Z" fill={BLUE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M50 32 v50" stroke={GRAY} strokeWidth="2.2" />
      <Circle cx="50" cy="42" r="2.2" fill={INKD} /> <Circle cx="50" cy="54" r="2.2" fill={INKD} /> <Circle cx="50" cy="66" r="2.2" fill={INKD} />
      <Rect x="36" y="48" width="10" height="9" rx="2" fill={GRAY} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  leatherShoes: scene(
    <G>
      <Path d="M16 62 Q16 52 28 48 L44 40 Q52 38 56 46 L58 56 Q74 58 82 64 Q84 66 82 70 L18 70 Q16 66 16 62 Z" fill={WOODD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M16 70 h66 v6 Q82 78 76 78 L22 78 Q16 78 16 74 Z" fill={INKD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M36 48 L46 44 M40 52 L50 48" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M24 56 Q30 52 38 54" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      {spark(78, 30, 5, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  toothBrush: scene(
    <G>
      <Path d="M34 34 Q34 24 44 24 L56 24 Q66 24 66 34 Q66 44 62 52 Q59 60 56 68 Q54 74 50 70 Q46 74 44 68 Q41 60 38 52 Q34 44 34 34 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="45" cy="40" r="2" fill={INKD} /> <Circle cx="55" cy="40" r="2" fill={INKD} />
      <Path d="M45 47 Q50 50 55 47" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {blush(50, 45, 9)}
      <Path d="M62 62 L82 42" stroke={BLUE} strokeWidth="6" strokeLinecap="round" />
      <Rect x="78" y="32" width="10" height="12" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" transform="rotate(45 83 38)" />
      <Path d="M80 34 l4 4 M84 32 l4 4" stroke={BLUE} strokeWidth="1.8" strokeLinecap="round" />
      <Circle cx="70" cy="56" r="3" fill={BLUE} opacity="0.6" /> <Circle cx="28" cy="30" r="2.6" fill={BLUE} opacity="0.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  washroomSink: scene(
    <G>
      <Rect x="34" y="12" width="32" height="28" rx="5" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Path d="M40 34 L52 18 M48 36 L58 22" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M24 52 L76 52 Q74 66 62 68 L38 68 Q26 66 24 52 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M46 52 v-8 Q46 40 52 40 L56 40" fill="none" stroke={GRAY} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M56 44 v6" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
      <Rect x="44" y="68" width="12" height="16" rx="2" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Circle cx="26" cy="42" r="3" fill={BLUE} opacity="0.6" /> <Circle cx="74" cy="44" r="2.6" fill={BLUE} opacity="0.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  showerBath: scene(
    <G>
      <Path d="M30 12 h28 Q66 12 66 20" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M58 20 L74 20 L70 28 L62 28 Z" fill={GRAY} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M60 34 l-3 7 M66 34 l-2 7 M72 34 l-1 7" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
      {kid({x: -8, shirt: PINK, scarf: true, face: 'happy', hair: 'girl', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M30 50 Q22 42 24 34" /><Path d="M54 50 Q62 42 60 34" /></G>)})}
      <Circle cx="76" cy="52" r="4" fill={BLUE} opacity="0.5" />
      <Circle cx="24" cy="56" r="3" fill={BLUE} opacity="0.5" />
      <Circle cx="80" cy="66" r="3" fill={BLUE} opacity="0.5" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  forbiddenCity: scene(
    <G>
      <Path d="M18 38 L82 38 L74 24 L26 24 Z" fill={AMBD} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Rect x="24" y="38" width="52" height="34" rx="3" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Path d="M44 72 L44 54 Q50 48 56 54 L56 72 Z" fill={INKD} />
      <Rect x="30" y="46" width="8" height="10" rx="2" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Rect x="62" y="46" width="8" height="10" rx="2" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Rect x="20" y="72" width="60" height="8" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      {sigStar(50, 16, 5)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  taxiCar: scene(
    <G>
      <Path d="M14 62 Q16 48 30 46 L38 34 Q40 30 46 30 L60 30 Q66 30 70 36 L76 46 Q86 48 86 62 L86 68 Q86 72 82 72 L18 72 Q14 72 14 68 Z" fill={YEL} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Rect x="42" y="20" width="16" height="10" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Path d="M46 25 L54 25" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M40 46 L44 36 L56 36 L56 46 Z M60 46 L60 36 L66 36 L72 46 Z" fill={BLUE} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Circle cx="28" cy="72" r="7" fill={INKD} stroke={INK} strokeWidth="2" />
      <Circle cx="72" cy="72" r="7" fill={INKD} stroke={INK} strokeWidth="2" />
      <Circle cx="28" cy="72" r="2.6" fill={GRAY} />
      <Circle cx="72" cy="72" r="2.6" fill={GRAY} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  classroomBoard: scene(
    <G>
      <Rect x="16" y="18" width="68" height="42" rx="4" fill={GREEND} stroke={INK} strokeWidth="2.4" />
      <Path d="M26 32 L52 32 M26 42 L44 42" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      {sigStar(66, 38, 6)}
      <Rect x="22" y="66" width="24" height="8" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Rect x="54" y="66" width="24" height="8" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Path d="M26 74 L26 82 M42 74 L42 82 M58 74 L58 82 M74 74 L74 82" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  travelerBackpack: scene(
    <G>
      {kid({
        shirt: GREEN, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q74 44 76 36" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      <Rect x="70" y="24" width="16" height="12" rx="3" fill={INKD} stroke={INK} strokeWidth="2" />
      <Circle cx="78" cy="30" r="3.4" fill={BLUE} stroke="#FFFFFF" strokeWidth="1.6" />
      <Path d="M24 44 Q18 56 22 70 Q28 74 34 70 L34 46 Q28 42 24 44 Z" fill={ORANGE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {spark(20, 24, 5, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  classStudents: scene(
    <G>
      {kid({x: 30, s: 0.82, shirt: BLUE, scarf: true, face: 'smile', hair: 'boy', arms: armsDown()})}
      {kid({x: 52, s: 0.82, shirt: PINK, face: 'happy', hair: 'girl', arms: armsDown()})}
      {kid({x: 72, s: 0.82, shirt: GREEN, face: 'smile', hair: 'boy', arms: armsDown()})}
      <Rect x="14" y="12" width="72" height="14" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      {sigStar(28, 19, 4)}
      {sigStar(50, 19, 4)}
      {sigStar(72, 19, 4)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  subwayTrain: scene(
    <G>
      <Path d="M10 30 Q50 12 90 30 L90 84 L10 84 Z" fill={INKD} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M22 82 L22 44 Q22 34 34 34 L66 34 Q78 34 78 44 L78 82 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Rect x="30" y="42" width="16" height="14" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Rect x="54" y="42" width="16" height="14" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Circle cx="36" cy="70" r="4" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Circle cx="64" cy="70" r="4" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M40 82 L46 74 M60 82 L54 74" stroke={GRAY} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  yellowRiverWave: scene(
    <G>
      <Path d="M12 52 L32 28 L46 44 L60 24 L88 52 L88 62 L12 62 Z" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M8 62 Q22 54 36 62 Q50 70 64 62 Q78 54 92 62 L92 84 Q78 76 64 84 Q50 92 36 84 Q22 76 8 84 Z" fill={YEL} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M20 70 Q30 64 40 70 M56 74 Q66 68 76 74" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="82" cy="18" r="7" fill={AMB} stroke={INK} strokeWidth="2" />
      {cloud(24, 16, 0.8, 0.9)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  gradeSteps: scene(
    <G>
      <Rect x="14" y="68" width="22" height="14" rx="2" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Rect x="36" y="54" width="22" height="28" rx="2" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Rect x="58" y="40" width="22" height="42" rx="2" fill={AMB} stroke={INK} strokeWidth="2" />
      {sigStar(25, 60, 4)}
      {sigStar(47, 46, 4)}
      {sigStar(69, 32, 5)}
      <Path d="M20 52 Q40 38 66 24" fill="none" stroke={REDD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M66 24 L58 24 M66 24 L65 32" stroke={REDD} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  worldGlobe: scene(
    <G>
      <Circle cx="50" cy="46" r="30" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Path d="M32 32 Q42 26 48 34 Q44 44 34 42 Q28 38 32 32 Z" fill={GREEN} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M56 44 Q68 40 70 50 Q66 60 58 56 Q52 50 56 44 Z" fill={GREEN} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M40 58 Q48 56 50 62 Q46 68 40 64 Q37 60 40 58 Z" fill={GREEN} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M50 76 L50 84 M36 86 L64 86" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      {spark(84, 20, 5, AMBD)}
      {spark(16, 66, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  libraryShelf: scene(
    <G>
      <Rect x="16" y="20" width="68" height="62" rx="4" fill={WOOD} stroke={INK} strokeWidth="2.4" />
      <Rect x="22" y="28" width="10" height="22" rx="2" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Rect x="34" y="28" width="10" height="22" rx="2" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <Rect x="46" y="28" width="10" height="22" rx="2" fill={GREEN} stroke={INK} strokeWidth="1.8" />
      <Rect x="58" y="28" width="10" height="22" rx="2" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M18 52 L82 52" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Rect x="24" y="58" width="10" height="18" rx="2" fill={PURPLE} stroke={INK} strokeWidth="1.8" />
      <Rect x="38" y="58" width="10" height="18" rx="2" fill={ORANGE} stroke={INK} strokeWidth="1.8" />
      <Rect x="52" y="58" width="14" height="18" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      <Path d="M55 64 L63 64 M55 69 L63 69" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  hobbyGuitar: scene(
    <G>
      {kid({
        shirt: PURPLE, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q72 56 70 64" />
            <Path d="M38 50 Q30 56 34 62" />
          </G>
        ),
      })}
      <Path d="M30 78 Q22 66 32 60 Q38 56 44 62 L66 34 Q70 30 74 34 Q78 38 74 42 L50 68 Q52 78 42 80 Q34 82 30 78 Z" fill={WOOD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="40" cy="70" r="5" fill={INKD} />
      <Path d="M78 22 Q84 14 90 22 Q90 30 82 34 Q74 30 78 22 Z" fill={PINKD} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {spark(18, 26, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  scorePaper: scene(
    <G>
      <Rect x="26" y="14" width="48" height="66" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Path d="M34 28 L66 28 M34 38 L58 38" stroke={GRAY} strokeWidth="2.6" strokeLinecap="round" />
      {sigStar(50, 54, 9)}
      <Path d="M38 70 L46 78 L64 62" fill="none" stroke={GREEND} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="76" cy="20" r="9" fill={RED} stroke={INK} strokeWidth="2" />
      <Path d="M72 20 L80 20 M76 16 L76 24" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  curiousStar: scene(
    <G>
      {kid({
        shirt: AMB, scarf: true, face: 'open',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q74 40 76 32" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      {star5(80, 24, 10, YEL)}
      {spark(66, 14, 4, AMBD)}
      {spark(90, 40, 4, AMBD)}
      <Path d="M56 30 Q64 28 72 26" fill="none" stroke={BLUED} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="1 5" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  studyAbroadSuitcase: scene(
    <G>
      {kid({
        x: 38, s: 0.9, shirt: BLUE, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q70 44 74 38" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      <Rect x="58" y="52" width="30" height="28" rx="5" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Path d="M66 52 L66 44 Q73 40 80 44 L80 52" fill="none" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M58 62 L88 62" stroke={INKD} strokeWidth="2.2" />
      {sigStar(73, 71, 5)}
      <Path d="M66 28 L88 18 L80 30 L74 28 L72 34 L68 34 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {cloud(20, 18, 0.75, 0.85)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  effortLift: scene(
    <G>
      {kid({
        shirt: RED, scarf: true, face: 'o',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q72 38 70 28" />
            <Path d="M38 48 Q28 38 30 28" />
          </G>
        ),
      })}
      <Path d="M24 26 L76 26" stroke={INKD} strokeWidth="4" strokeLinecap="round" />
      <Rect x="14" y="16" width="12" height="20" rx="3" fill={INKD} stroke={INK} strokeWidth="2" />
      <Rect x="74" y="16" width="12" height="20" rx="3" fill={INKD} stroke={INK} strokeWidth="2" />
      <Path d="M24 38 Q20 44 24 48 Q28 44 24 38 Z" fill={BLUE} stroke={INK} strokeWidth="1.6" />
      <Path d="M78 38 Q74 44 78 48 Q82 44 78 38 Z" fill={BLUE} stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  waterLevelGauge: scene(
    <G>
      <Rect x="30" y="16" width="40" height="62" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Path d="M30 46 Q40 40 50 46 Q60 52 70 46 L70 72 Q70 78 64 78 L36 78 Q30 78 30 72 Z" fill={BLUE} />
      <Path d="M70 30 L82 30 M70 46 L82 46 M70 62 L82 62" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M82 46 L88 42 L88 50 Z" fill={REDD} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {sigStar(50, 62, 5)}
      <Path d="M38 28 L62 28" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  mathTools: scene(
    <G>
      <Path d="M24 76 L76 76 L24 30 Z" fill={YEL} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M34 66 L58 66 L34 46 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M62 30 L62 42 M56 36 L68 36" stroke={REDD} strokeWidth="3.2" strokeLinecap="round" />
      <Path d="M76 52 L84 60 M84 52 L76 60" stroke={BLUED} strokeWidth="3" strokeLinecap="round" />
      <Path d="M78 30 L86 30" stroke={GREEND} strokeWidth="3.2" strokeLinecap="round" />
      <Circle cx="82" cy="24" r="2.2" fill={GREEND} />
      <Circle cx="82" cy="36" r="2.2" fill={GREEND} />
      <Rect x="18" y="80" width="64" height="7" rx="3" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Path d="M28 80 L28 84 M40 80 L40 84 M52 80 L52 84 M64 80 L64 84" stroke={INKD} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  risingSteps: scene(
    <G>
      <Rect x="14" y="68" width="22" height="14" rx="2" fill={GRAY} stroke={INK} strokeWidth="2" />
      <Rect x="36" y="54" width="22" height="28" rx="2" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Rect x="58" y="40" width="22" height="42" rx="2" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Path d="M18 58 Q38 44 58 30 Q68 22 78 18" fill="none" stroke={REDD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M78 18 L68 18 M78 18 L77 28" stroke={REDD} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      {sigStar(69, 30, 5)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  habitLoop: scene(
    <G>
      <Circle cx="50" cy="50" r="22" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M50 50 L50 38 M50 50 L59 55" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="50" r="2.6" fill={INKD} />
      <Path d="M50 18 A32 32 0 1 1 22 62" fill="none" stroke={GREEND} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M22 62 L14 58 M22 62 L24 52" stroke={GREEND} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      {sigStar(82, 24, 5)}
      {spark(18, 20, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  chineseBrush: scene(
    <G>
      <Rect x="28" y="16" width="44" height="62" rx="4" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Rect x="34" y="22" width="32" height="50" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      <Path d="M42 34 L58 34 M50 28 L50 52 M42 44 L58 44 M44 58 L56 58" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M74 30 L82 58 Q84 66 78 68 Q72 66 73 58 L72 34 Z" fill={WOOD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M76 66 Q80 74 76 80 Q71 74 76 66 Z" fill={INKD} />
      {sigStar(22, 24, 4)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  everyCalendar: scene(
    <G>
      <Rect x="18" y="20" width="64" height="58" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Rect x="18" y="20" width="64" height="14" rx="5" fill={RED} stroke={INK} strokeWidth="2" />
      <Path d="M30 14 L30 26 M70 14 L70 26" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M26 46 L32 52 L42 40 M50 46 L56 52 L66 40 M26 64 L32 70 L42 58 M50 64 L56 70 L66 58" fill="none" stroke={GREEND} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M18 34 L82 34 M18 56 L82 56 M50 34 L50 78" stroke={GRAY} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  matterBox: scene(
    <G>
      <Path d="M22 42 L50 30 L78 42 L78 74 Q78 80 72 80 L28 80 Q22 80 22 74 Z" fill={WOOD} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M22 42 L78 42 L66 54 L34 54 Z" fill={WOODD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M44 62 Q44 56 50 56 Q56 56 56 62 Q56 66 50 68 L50 70" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="74" r="1.8" fill="#FFFFFF" />
      {spark(84, 24, 4, AMBD)}
      {spark(16, 24, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  talkBubbleKid: scene(
    <G>
      {kid({
        x: 36, s: 0.92, shirt: BLUE, scarf: true, face: 'open',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 46 72 40" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      <Path d="M58 18 Q58 12 66 12 L84 12 Q92 12 92 20 L92 34 Q92 42 84 42 L70 42 L60 50 L62 42 Q58 40 58 34 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M66 24 L84 24 M66 32 L78 32" stroke={BLUED} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M48 34 Q54 32 56 28" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  togetherHands: scene(
    <G>
      {kid({x: 34, s: 0.88, shirt: BLUE, scarf: true, face: 'happy', hair: 'boy', arms: armsDown()})}
      {kid({x: 66, s: 0.88, shirt: PINK, face: 'happy', hair: 'girl', arms: armsDown()})}
      <Path d="M46 64 Q50 68 54 64" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
      <Path d="M50 16 Q56 8 62 16 Q62 24 54 28 Q46 24 50 16 Z" fill={PINKD} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {spark(20, 24, 4, AMBD)}
      {spark(84, 24, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  meaningThought: scene(
    <G>
      {kid({
        x: 34, s: 0.9, shirt: GREEN, scarf: true, face: 'o',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q68 40 68 34" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      <Circle cx="58" cy="30" r="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      <Circle cx="66" cy="22" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      <Path d="M62 12 Q62 6 70 6 L86 6 Q94 6 94 14 L94 28 Q94 36 86 36 L70 36 Q62 36 62 28 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {sigStar(78, 21, 7)}
      {spark(56, 12, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  helpingHandBox: scene(
    <G>
      {kid({
        x: 32, s: 0.9, shirt: ORANGE, scarf: true, face: 'o',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q70 54 76 54" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      <Rect x="52" y="34" width="32" height="26" rx="4" fill={WOOD} stroke={INK} strokeWidth="2.4" />
      <Path d="M52 44 L84 44 M68 34 L68 60" stroke={WOODD} strokeWidth="2.2" />
      <Path d="M84 54 Q92 56 90 64 Q86 68 80 64" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
      {spark(88, 24, 4, AMBD)}
      <Path d="M60 24 Q64 18 68 24 Q68 30 62 32 Q56 30 60 24 Z" fill={PINKD} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  storyOpenBook: scene(
    <G>
      <Path d="M50 28 Q38 20 20 24 L20 72 Q38 68 50 76 Q62 68 80 72 L80 24 Q62 20 50 28 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 28 L50 76" stroke={GRAY} strokeWidth="2" />
      <Path d="M28 58 L28 40 L34 40 L34 34 L40 34 L40 40 L44 40 L44 58 Z" fill={PURPLE} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M56 36 Q64 30 72 36 Q68 44 60 42 Q56 40 56 36 Z" fill={GREEN} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M58 54 L72 54 M58 62 L68 62 M28 64 L42 64" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
      {sigStar(50, 16, 5)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  weddingRings: scene(
    <G>
      <Circle cx="38" cy="54" r="18" fill="none" stroke={AMBD} strokeWidth="5" />
      <Circle cx="62" cy="54" r="18" fill="none" stroke={AMB} strokeWidth="5" />
      <Path d="M50 24 Q58 14 66 24 Q66 34 54 40 Q42 34 50 24 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M30 36 L24 30 M70 36 L76 30" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      {spark(20, 62, 4, AMBD)}
      {spark(82, 62, 4, AMBD)}
      {spark(50, 82, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  tvProgramScreen: scene(
    <G>
      <Rect x="16" y="24" width="68" height="46" rx="6" fill={INKD} stroke={INK} strokeWidth="2.4" />
      <Rect x="22" y="30" width="56" height="34" rx="4" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <Circle cx="50" cy="42" r="7" fill={SKIN} stroke={INK} strokeWidth="1.8" />
      {eyes(50, 41, 3, false)}
      <Path d="M42 64 Q50 52 58 64 Z" fill={PINKD} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M60 50 L68 40" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="69" cy="39" r="3" fill={INKD} />
      <Path d="M38 70 L32 80 M62 70 L68 80 M28 82 L72 82" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      {sigStar(30, 38, 3)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  festivalLantern: scene(
    <G>
      <Path d="M50 8 L50 18" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Rect x="40" y="18" width="20" height="6" rx="2" fill={AMBD} stroke={INK} strokeWidth="1.8" />
      <Ellipse cx="50" cy="40" rx="18" ry="16" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Path d="M40 28 Q44 40 40 52 M60 28 Q56 40 60 52 M50 24 L50 56" fill="none" stroke={AMBD} strokeWidth="1.8" />
      <Rect x="42" y="56" width="16" height="5" rx="2" fill={AMBD} stroke={INK} strokeWidth="1.8" />
      <Path d="M46 61 L46 74 M50 61 L50 78 M54 61 L54 74" stroke={RED} strokeWidth="2.4" strokeLinecap="round" />
      {spark(20, 28, 5, AMBD)}
      {spark(82, 24, 5, AMBD)}
      {spark(84, 56, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  belongingTag: scene(
    <G>
      <Path d="M28 38 Q28 30 38 30 L62 30 Q72 30 72 38 L74 72 Q74 80 66 80 L34 80 Q26 80 26 72 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M40 30 Q40 20 50 20 Q60 20 60 30" fill="none" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Rect x="40" y="44" width="20" height="16" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Path d="M45 50 L55 50 M45 55 L52 55" stroke={BLUED} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M72 40 Q82 34 84 44 Q84 52 76 52 L72 48 Z" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="78" cy="44" r="2" fill={INKD} />
      {sigStar(50, 70, 4)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  finishedFlag: scene(
    <G>
      <Path d="M16 78 L44 38 L60 60 L70 46 L86 78 Z" fill={GREEN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M44 38 L44 20" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M44 20 L62 24 L44 30 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M30 68 L38 76 L52 58" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      {spark(76, 26, 4, AMBD)}
      {cloud(22, 20, 0.75, 0.85)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  questionMarkBubble: scene(
    <G>
      <Path d="M24 20 Q24 12 34 12 L66 12 Q76 12 76 20 L76 48 Q76 58 66 58 L46 58 L32 70 L34 58 Q24 56 24 48 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M42 32 Q42 24 50 24 Q58 24 58 32 Q58 38 50 40 L50 44" fill="none" stroke={REDD} strokeWidth="3.6" strokeLinecap="round" />
      <Circle cx="50" cy="50" r="2.4" fill={REDD} />
      {kid({x: 78, s: 0.62, shirt: BLUE, scarf: true, face: 'o', arms: armsDown()})}
      {spark(16, 64, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  followUpBubbles: scene(
    <G>
      <Path d="M12 16 Q12 10 20 10 L42 10 Q50 10 50 18 L50 30 Q50 38 42 38 L28 38 L18 46 L20 38 Q12 36 12 30 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M20 20 L42 20 M20 28 L34 28" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M52 44 Q52 38 60 38 L82 38 Q90 38 90 46 L90 58 Q90 66 82 66 L72 66 L62 74 L64 66 Q52 64 52 58 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M66 50 Q66 45 71 45 Q76 45 76 50 Q76 54 71 55 L71 57" fill="none" stroke={REDD} strokeWidth="2.8" strokeLinecap="round" />
      <Circle cx="71" cy="61" r="1.8" fill={REDD} />
      <Path d="M46 42 Q50 46 54 42" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  suggestionWave: scene(
    <G>
      {kid({
        x: 36, s: 0.92, shirt: GREEN, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M46 46 Q58 36 60 26" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      <Path d="M62 22 Q66 16 72 20 M66 14 Q72 10 78 14" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M58 44 Q58 38 66 38 L84 38 Q92 38 92 46 L92 56 Q92 64 84 64 L70 64 L60 72 L62 64 Q58 62 58 56 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M66 48 L84 48 M66 55 L78 55" stroke={GREEND} strokeWidth="2.4" strokeLinecap="round" />
      {spark(84, 24, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  degreeSpeedArrow: scene(
    <G>
      {kid({
        x: 34, s: 0.9, shirt: RED, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 54 72 62" />
            <Path d="M38 50 Q30 44 28 38" />
          </G>
        ),
      })}
      <Path d="M8 34 L24 34 M6 44 L20 44 M10 54 L22 54" stroke={BLUED} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M52 76 L86 76" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M86 76 L78 70 M86 76 L78 82" stroke={INKD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M56 68 L56 82 M68 68 L68 82" stroke={GRAY} strokeWidth="2.2" />
      {spark(80, 24, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  ongoingUmbrella: scene(
    <G>
      <Path d="M18 36 Q50 12 82 36 Q74 30 66 36 Q58 30 50 36 Q42 30 34 36 Q26 30 18 36 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 36 L50 52" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      {kid({
        shirt: RED, scarf: true, face: 'smile',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q56 44 52 50" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      <Path d="M16 48 L14 56 M86 48 L84 56 M24 62 L22 70" stroke={BLUED} strokeWidth="2.4" strokeLinecap="round" />
      {cloud(84, 16, 0.7, 0.8)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  grabObjectHand: scene(
    <G>
      {kid({
        x: 32, s: 0.92, shirt: BLUE, scarf: true, face: 'smile',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q72 52 78 48" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      <Path d="M60 34 L86 34 L82 62 Q81 68 75 68 L67 68 Q61 68 60 62 Z" fill={GREEN} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M66 34 Q66 26 73 26 Q80 26 80 34" fill="none" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
      {sigStar(73, 50, 5)}
      <Path d="M52 44 Q58 42 62 44" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  passiveRain: scene(
    <G>
      {kid({
        shirt: BLUE, scarf: true, face: 'o',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q70 42 72 34" />
            <Path d="M38 48 Q30 42 28 34" />
          </G>
        ),
      })}
      {cloud(50, 12, 1.1, 0.95)}
      <Path d="M28 24 L26 34 M42 26 L40 36 M56 26 L54 36 M70 24 L68 34" stroke={BLUED} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M30 76 Q34 80 38 76 M62 76 Q66 80 70 76" fill="none" stroke={BLUED} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  adverbTrail: scene(
    <G>
      {kid({
        x: 66, s: 0.9, shirt: PINK, scarf: true, face: 'happy', hair: 'girl',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q70 42 72 34" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      <Ellipse cx="18" cy="74" rx="6" ry="3" fill={WOODD} />
      <Ellipse cx="32" cy="80" rx="6" ry="3" fill={WOODD} />
      <Ellipse cx="44" cy="72" rx="6" ry="3" fill={WOODD} />
      <Path d="M14 60 Q30 52 48 58" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="1 5" />
      {spark(86, 20, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  welcomeWaveKid: scene(
    <G>
      {kid({
        shirt: GREEN, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 46 Q74 38 76 28" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      <Path d="M72 20 Q78 14 84 20 M68 28 Q76 20 84 28" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M18 22 Q24 14 30 22 Q30 30 22 34 Q14 30 18 22 Z" fill={PINKD} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {spark(88, 48, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  allRaiseHands: scene(
    <G>
      {kid({x: 28, s: 0.8, shirt: BLUE, scarf: true, face: 'happy', hair: 'boy', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M62 44 Q68 34 68 26" /><Path d="M38 48 Q32 56 34 64" /></G>)})}
      {kid({x: 52, s: 0.8, shirt: RED, face: 'happy', hair: 'girl', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M62 44 Q68 34 68 26" /><Path d="M38 48 Q32 56 34 64" /></G>)})}
      {kid({x: 76, s: 0.8, shirt: GREEN, face: 'happy', hair: 'boy', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M62 44 Q68 34 68 26" /><Path d="M38 48 Q32 56 34 64" /></G>)})}
      {sigStar(50, 14, 5)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  andLinkCircles: scene(
    <G>
      <Circle cx="36" cy="50" r="20" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Circle cx="64" cy="50" r="20" fill={PINK} stroke={INK} strokeWidth="2.4" />
      <Path d="M44 38 Q50 50 44 62 Q56 50 44 38 Z" fill={PURPLE} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M50 42 L50 58 M42 50 L58 50" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
      {sigStar(24, 26, 4)}
      {sigStar(78, 26, 4)}
      {spark(50, 16, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  veryBigStar: scene(
    <G>
      {star5(50, 44, 26, YEL)}
      <Circle cx="44" cy="40" r="2.4" fill={INKD} />
      <Circle cx="56" cy="40" r="2.4" fill={INKD} />
      <Path d="M44 50 Q50 55 56 50" fill="none" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      {spark(18, 22, 5, AMBD)}
      {spark(84, 22, 5, AMBD)}
      {spark(20, 66, 4, AMBD)}
      {spark(82, 66, 4, AMBD)}
      <Path d="M36 78 L64 78" stroke={REDD} strokeWidth="3.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  canDoRaiseHand: scene(
    <G>
      {kid({
        shirt: BLUE, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 46 Q72 34 72 24" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      <Path d="M72 24 L72 14" stroke="#F6C48F" strokeWidth="5" strokeLinecap="round" />
      <Circle cx="80" cy="16" r="9" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Path d="M76 16 L79 19 L85 12" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {sigStar(22, 24, 4)}
      {spark(88, 34, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  emptyBagUpside: scene(
    <G>
      <Path d="M30 30 L70 30 L66 62 Q65 70 57 70 L43 70 Q35 70 34 62 Z" fill={GRAY} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" transform="rotate(180 50 50)" />
      <Path d="M38 74 Q50 66 62 74" fill="none" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M42 82 L58 82" stroke={REDD} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="50" cy="88" r="2" fill={GRAY} />
      <Path d="M26 20 Q30 14 36 18 M66 18 Q72 14 76 20" fill="none" stroke={BLUED} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M22 44 L30 52 M30 44 L22 52" stroke={REDD} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  ableMuscleArm: scene(
    <G>
      {kid({
        shirt: RED, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q76 46 78 36" />
            <Path d="M38 50 Q30 58 30 66" />
          </G>
        ),
      })}
      <Path d="M72 30 Q82 24 86 32 Q88 40 80 42 Q72 40 72 30 Z" fill="#F6C48F" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M78 16 L78 24 M70 20 L74 26 M86 20 L82 26" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" />
      {sigStar(20, 26, 4)}
      {spark(88, 52, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  tooMuchScale: scene(
    <G>
      <Path d="M50 20 L50 66 M30 74 L70 74" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M18 34 L82 26" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M18 34 L10 48 M18 34 L26 48 M10 48 Q18 54 26 48 Z" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M82 26 L74 44 M82 26 L90 44 M74 44 Q82 52 90 44 Z" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="82" cy="38" r="6" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Circle cx="76" cy="42" r="5" fill={RED} stroke={INK} strokeWidth="1.6" />
      <Circle cx="88" cy="42" r="5" fill={RED} stroke={INK} strokeWidth="1.6" />
      <Circle cx="18" cy="44" r="4" fill={BLUE} stroke={INK} strokeWidth="1.6" />
      <Path d="M44 14 L56 14" stroke={REDD} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  haveAppleHand: scene(
    <G>
      <Path d="M34 78 Q28 62 38 56 Q44 52 50 58 L50 44 Q50 38 56 38 Q62 38 62 46 L62 58 Q70 54 74 60 Q78 68 70 76 Q58 84 44 82 Q36 82 34 78 Z" fill="#F6C48F" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="54" cy="36" r="13" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Path d="M54 24 Q54 18 58 16" fill="none" stroke={WOODD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M58 16 Q66 12 68 18 Q64 22 58 20 Z" fill={GREEN} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M47 32 Q45 38 47 42" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      {spark(80, 24, 4, AMBD)}
      {sigStar(24, 28, 4)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  wowExclamationFace: scene(
    <G>
      {kid({
        shirt: AMB, scarf: true, face: 'o',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 48 Q72 42 74 34" />
            <Path d="M38 48 Q28 42 26 34" />
          </G>
        ),
      })}
      <Path d="M80 14 L82 30" stroke={REDD} strokeWidth="4" strokeLinecap="round" />
      <Circle cx="82" cy="36" r="2.6" fill={REDD} />
      <Path d="M18 16 L20 28" stroke={BLUED} strokeWidth="3.4" strokeLinecap="round" />
      <Circle cx="20" cy="33" r="2.2" fill={BLUED} />
      {spark(88, 52, 4, AMBD)}
      {spark(12, 54, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  compareThan: scene(
    <G>
      <Rect x="46" y="18" width="8" height="62" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M48 28 L52 28 M48 40 L52 40 M48 52 L52 52 M48 64 L52 64" stroke={INKD} strokeWidth="1.8" strokeLinecap="round" />
      <G transform="translate(-16 6) scale(0.82)">{kid({shirt: BLUE, scarf: true, face: 'happy'})}</G>
      <G transform="translate(18 14) scale(0.68)">{kid({shirt: GREEN, face: 'smile'})}</G>
      <Path d="M20 34 L80 34" stroke={RED} strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  veryExcited: scene(
    <G>
      {kid({
        shirt: AMB, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q74 38 76 26" />
            <Path d="M38 50 Q26 38 24 26" />
          </G>
        ),
      })}
      {star5(50, 14, 10, YEL)}
      {spark(20, 20, 4, AMBD)}
      {spark(80, 20, 4, AMBD)}
      {spark(50, 26, 3, RED)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  stillMore: scene(
    <G>
      <Rect x="24" y="30" width="40" height="48" rx="6" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Rect x="24" y="30" width="10" height="48" rx="5" fill={BLUED} />
      <Path d="M42 44 L56 44 M42 54 L56 54" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="72" cy="34" r="14" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Path d="M72 27 L72 41 M65 34 L79 34" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
      {sigStar(44, 66, 5)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  justThen: scene(
    <G>
      <Path d="M16 58 Q36 58 52 50" fill="none" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M46 40 L56 50 L44 56 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="70" cy="36" r="16" fill={YEL} stroke={INK} strokeWidth="2.4" />
      <Path d="M64 50 L76 50 L74 58 L66 58 Z" fill={GRAY} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {spark(70, 14, 4, AMBD)}
      {spark(88, 28, 3, AMBD)}
      <Path d="M22 74 L78 74" stroke={WOODD} strokeWidth="3" strokeLinecap="round" strokeDasharray="6 5" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  alsoPlus: scene(
    <G>
      <G transform="translate(-18 4) scale(0.84)">{kid({shirt: RED, scarf: true, face: 'happy'})}</G>
      <G transform="translate(18 4) scale(0.84)">{kid({shirt: RED, face: 'happy'})}</G>
      <Circle cx="50" cy="22" r="9" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M50 17 L50 27 M45 22 L55 22" stroke={GREEND} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  alreadyDone: scene(
    <G>
      <Circle cx="50" cy="46" r="30" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      <Path d="M50 46 L50 30 M50 46 L62 52" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M50 20 L50 24 M50 68 L50 72 M24 46 L28 46 M72 46 L76 46" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="74" cy="68" r="13" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Path d="M68 68 L72 72 L80 63" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  againRepeat: scene(
    <G>
      <Path d="M68 28 A22 22 0 1 0 74 52" fill="none" stroke={BLUED} strokeWidth="5" strokeLinecap="round" />
      <Path d="M60 18 L70 28 L58 32 Z" fill={BLUED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="50" cy="52" r="10" fill={AMB} stroke={INK} strokeWidth="2.2" />
      {sigStar(50, 52, 5)}
      <Path d="M30 82 Q50 76 70 82" fill="none" stroke={WOODD} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="5 4" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  trulyReal: scene(
    <G>
      <Path d="M50 70 C34 58 28 48 28 38 C28 28 36 22 44 22 C48 22 50 25 50 27 C50 25 52 22 56 22 C64 22 72 28 72 38 C72 48 66 58 50 70 Z" fill="url(#heartG)" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M42 40 L48 46 L59 33" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="66" cy="62" r="13" fill="none" stroke={INKD} strokeWidth="3.4" />
      <Path d="M75 71 L84 80" stroke={INKD} strokeWidth="5" strokeLinecap="round" />
      {spark(24, 18, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  inProgress: scene(
    <G>
      <Rect x="16" y="44" width="68" height="16" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="19" y="47" width="36" height="10" rx="5" fill={GREEN} />
      <Circle cx="56" cy="52" r="7" fill={AMB} stroke={INK} strokeWidth="2" />
      <Path d="M30 30 Q36 24 42 30 M58 30 Q64 24 70 30" fill="none" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M28 72 L72 72" stroke={WOODD} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="5 4" />
      {spark(78, 30, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  mostTop: scene(
    <G>
      <Rect x="38" y="58" width="24" height="24" rx="3" fill={AMB} stroke={INK} strokeWidth="2.4" />
      <Rect x="16" y="68" width="20" height="14" rx="3" fill={GRAY} stroke={INK} strokeWidth="2.2" />
      <Rect x="64" y="68" width="20" height="14" rx="3" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <G transform="translate(0 -18) scale(0.72)">{kid({shirt: RED, scarf: true, face: 'happy'})}</G>
      <Path d="M72 26 L84 26 L82 36 Q81 42 78 42 Q75 42 74 36 Z" fill={YEL} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {star5(78, 33, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 26] }
  ),
  doNotStop: scene(
    <G>
      <Path d="M50 78 L50 52 M38 52 L38 34 M46 52 L46 30 M54 52 L54 30 M62 52 L62 36" stroke="#F6C48F" strokeWidth="7" strokeLinecap="round" fill="none" />
      <Path d="M50 78 L50 52 M38 52 L38 34 M46 52 L46 30 M54 52 L54 30 M62 52 L62 36" stroke={INK} strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.35" />
      <Circle cx="50" cy="48" r="32" fill="none" stroke={REDD} strokeWidth="5" />
      <Path d="M28 70 L72 26" stroke={REDD} strokeWidth="5" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  fromStart: scene(
    <G>
      <Rect x="14" y="42" width="26" height="26" rx="3" fill={AMB} stroke={INK} strokeWidth="2.4" />
      <Path d="M12 44 L27 30 L42 44 Z" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Rect x="23" y="54" width="8" height="14" rx="2" fill={WOODD} />
      <Path d="M44 60 Q62 60 78 48" fill="none" stroke={BLUED} strokeWidth="4" strokeLinecap="round" />
      <Path d="M70 40 L80 47 L68 53 Z" fill={BLUED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Circle cx="27" cy="60" r="3" fill={INKD} />
      <Path d="M20 78 L84 78" stroke={WOODD} strokeWidth="3" strokeLinecap="round" strokeDasharray="6 5" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  butTurn: scene(
    <G>
      <Path d="M22 82 L22 44 Q22 30 36 30 L58 30 Q72 30 72 44 L72 58" fill="none" stroke={GRAY} strokeWidth="10" strokeLinecap="round" />
      <Path d="M22 82 L22 44 Q22 30 36 30 L58 30 Q72 30 72 44 L72 58" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" />
      <Path d="M64 52 L72 64 L80 52 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="22" cy="74" r="4" fill={GREEN} stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  arriveHere: scene(
    <G>
      <Path d="M18 70 Q34 62 50 70 Q66 78 82 70 L82 82 L18 82 Z" fill="url(#gnd)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M50 20 C38 20 32 28 32 37 C32 50 50 64 50 64 C50 64 68 50 68 37 C68 28 62 20 50 20 Z" fill={RED} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="50" cy="37" r="8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Path d="M38 74 Q50 70 62 74" fill="none" stroke={INKD} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      {spark(22, 26, 3, AMBD)}
      {spark(78, 26, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  farAwayDist: scene(
    <G>
      <Rect x="12" y="46" width="20" height="20" rx="3" fill={AMB} stroke={INK} strokeWidth="2.2" />
      <Path d="M10 48 L22 36 L34 48 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Rect x="68" y="46" width="20" height="20" rx="3" fill={BLUE} stroke={INK} strokeWidth="2.2" />
      <Path d="M66 48 L78 36 L90 48 Z" fill={BLUED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M34 56 L66 56" stroke={INKD} strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
      <Path d="M34 56 L40 52 L40 60 Z M66 56 L60 52 L60 60 Z" fill={INKD} />
      <Path d="M44 72 L56 72" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  althoughRain: scene(
    <G>
      {kid({shirt: PURPLE, scarf: true, face: 'happy'})}
      <Path d="M22 26 Q50 8 78 26 Q64 20 50 26 Q36 20 22 26 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M50 18 L50 34" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M18 36 L16 44 M84 36 L82 44 M26 48 L24 56 M76 48 L74 56" stroke={BLUED} strokeWidth="2.6" strokeLinecap="round" />
      {cloud(20, 12, 0.7, 0.9)}
      {cloud(80, 12, 0.7, 0.9)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  soResult: scene(
    <G>
      <Rect x="20" y="34" width="10" height="34" rx="3" fill={BLUE} stroke={INK} strokeWidth="2.2" transform="rotate(-18 25 51)" />
      <Rect x="38" y="30" width="10" height="34" rx="3" fill={GREEN} stroke={INK} strokeWidth="2.2" transform="rotate(-6 43 47)" />
      <Rect x="56" y="34" width="10" height="34" rx="3" fill={AMB} stroke={INK} strokeWidth="2.2" />
      <Path d="M74 44 L84 44 M79 38 L85 44 L79 50" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M16 74 L86 74" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  towardDirection: scene(
    <G>
      <Circle cx="50" cy="48" r="30" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      <Path d="M50 28 L56 48 L50 44 L44 48 Z" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M50 68 L44 48 L50 52 L56 48 Z" fill={GRAY} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Circle cx="50" cy="48" r="4" fill={INKD} />
      <Path d="M50 22 L50 26 M50 70 L50 74 M24 48 L28 48 M72 48 L76 48" stroke={INKD} strokeWidth="2.2" strokeLinecap="round" />
      {spark(78, 20, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  becauseReason: scene(
    <G>
      <Circle cx="38" cy="34" r="17" fill={YEL} stroke={INK} strokeWidth="2.4" />
      <Path d="M32 49 L44 49 L42 57 L34 57 Z" fill={GRAY} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {spark(38, 12, 4, AMBD)}
      {spark(16, 24, 3, AMBD)}
      <Path d="M56 44 Q68 48 76 58" fill="none" stroke={RED} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M68 50 L78 59 L65 61 Z" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Rect x="70" y="60" width="16" height="16" rx="3" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <Path d="M74 68 L77 71 L83 64" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  pastExperience: scene(
    <G>
      <Path d="M18 76 Q40 66 62 72 Q76 76 84 68" fill="none" stroke={WOODD} strokeWidth="3" strokeLinecap="round" strokeDasharray="6 5" />
      <Ellipse cx="30" cy="58" rx="7" ry="10" fill={WOOD} stroke={INK} strokeWidth="2" transform="rotate(-16 30 58)" />
      <Ellipse cx="48" cy="44" rx="7" ry="10" fill={WOOD} stroke={INK} strokeWidth="2" transform="rotate(-16 48 44)" />
      <Ellipse cx="66" cy="30" rx="7" ry="10" fill={AMB} stroke={INK} strokeWidth="2" transform="rotate(-16 66 30)" />
      <Circle cx="82" cy="22" r="9" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <Path d="M78 22 L81 25 L86 19" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  compareScale: scene(
    <G>
      <Path d="M50 22 L50 70 M36 78 L64 78" stroke={INKD} strokeWidth="4" strokeLinecap="round" />
      <Path d="M24 34 L76 34" stroke={INKD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M24 34 L16 52 M24 34 L32 52 M16 52 Q24 60 32 52 Z" fill="none" stroke={INKD} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M76 34 L68 52 M76 34 L84 52 M68 52 Q76 60 84 52 Z" fill="none" stroke={INKD} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="24" cy="48" r="6" fill={RED} stroke={INK} strokeWidth="2" />
      <Circle cx="76" cy="48" r="6" fill={BLUE} stroke={INK} strokeWidth="2" />
      <Circle cx="50" cy="22" r="5" fill={AMB} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  justNowLate: scene(
    <G>
      <Circle cx="36" cy="40" r="22" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M36 40 L36 26 M36 40 L46 44" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M36 22 L36 25 M36 55 L36 58 M18 40 L21 40 M51 40 L54 40" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
      <Rect x="64" y="30" width="22" height="44" rx="4" fill={WOOD} stroke={INK} strokeWidth="2.4" />
      <Path d="M64 30 L86 30 L86 74 L64 74 Z" fill="none" stroke={INK} strokeWidth="1.6" />
      <Circle cx="81" cy="52" r="3" fill={INKD} />
      <Path d="M58 52 Q62 52 64 52" stroke={RED} strokeWidth="3" strokeLinecap="round" />
      {spark(58, 26, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  howMuchWow: scene(
    <G>
      <Circle cx="44" cy="48" r="28" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      {eyes(44, 44, 9, false)}
      <Ellipse cx="44" cy="60" rx="6" ry="8" fill={INKD} />
      {blush(44, 54, 16)}
      <Path d="M78 24 L78 52" stroke={RED} strokeWidth="6" strokeLinecap="round" />
      <Circle cx="78" cy="62" r="4.5" fill={RED} stroke={INK} strokeWidth="1.8" />
      {spark(16, 20, 4, AMBD)}
      {spark(70, 12, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  evenMoreUp: scene(
    <G>
      <Rect x="16" y="68" width="18" height="12" rx="2" fill={GRAY} stroke={INK} strokeWidth="2.2" />
      <Rect x="36" y="56" width="18" height="24" rx="2" fill={BLUE} stroke={INK} strokeWidth="2.2" />
      <Rect x="56" y="42" width="18" height="38" rx="2" fill={GREEN} stroke={INK} strokeWidth="2.2" />
      <Path d="M20 60 Q44 52 64 30" fill="none" stroke={RED} strokeWidth="4" strokeLinecap="round" />
      <Path d="M56 28 L66 28 L64 40 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {spark(80, 22, 4, AMBD)}
    </G>,
    {shadow: [50, 88, 26] }
  ),
  extremePeak: scene(
    <G>
      <Path d="M14 82 L50 24 L86 82 Z" fill={GRAY} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M40 40 L50 24 L60 40 L54 36 L50 42 L46 36 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M50 24 L50 10" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M50 10 L66 14 L50 20 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {spark(24, 18, 3, AMBD)}
      {spark(78, 30, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 26] }
  ),
  almostThere: scene(
    <G>
      <Circle cx="56" cy="48" r="28" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Circle cx="56" cy="48" r="19" fill={RED} stroke={INK} strokeWidth="2" />
      <Circle cx="56" cy="48" r="10" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Circle cx="56" cy="48" r="4" fill={RED} />
      <Path d="M14 30 L48 44" stroke={WOODD} strokeWidth="4" strokeLinecap="round" />
      <Path d="M14 30 L22 22 M14 30 L24 32" stroke={GREEN} strokeWidth="3" strokeLinecap="round" />
      <Path d="M44 40 L50 46 L44 48 Z" fill={INKD} />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  oftenRepeat: scene(
    <G>
      <Rect x="20" y="24" width="60" height="56" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="20" y="24" width="60" height="16" rx="8" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Circle cx="34" cy="24" r="4" fill={INKD} />
      <Circle cx="66" cy="24" r="4" fill={INKD} />
      <Circle cx="32" cy="54" r="4" fill={GREEN} />
      <Circle cx="46" cy="54" r="4" fill={GREEN} />
      <Circle cx="60" cy="54" r="4" fill={GREEN} />
      <Circle cx="32" cy="68" r="4" fill={GREEN} />
      <Circle cx="60" cy="68" r="4" fill={GREEN} />
      <Circle cx="46" cy="68" r="4" fill={GRAY} opacity="0.5" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  againPast: scene(
    <G>
      <Circle cx="50" cy="50" r="30" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Path d="M62 36 A16 16 0 1 0 66 52" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <Path d="M54 28 L64 36 L52 40 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <Path d="M44 42 L58 50 L44 58 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  moreAndMore: scene(
    <G>
      <Path d="M50 82 L50 52" stroke={GREEND} strokeWidth="4" strokeLinecap="round" />
      <Path d="M50 62 Q36 56 34 44 Q48 46 50 58 M50 56 Q64 50 66 38 Q52 40 50 52" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="50" cy="34" r="8" fill={PINK} stroke={INK} strokeWidth="2.2" />
      <Path d="M24 76 Q30 56 40 40" fill="none" stroke={RED} strokeWidth="3.4" strokeLinecap="round" strokeDasharray="5 4" />
      <Path d="M36 34 L42 38 L34 44 Z" fill={RED} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M30 82 L70 82" stroke={WOODD} strokeWidth="3.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  alwaysLoop: scene(
    <G>
      <Path d="M50 50 C38 32 22 34 22 50 C22 66 38 68 50 50 C62 32 78 34 78 50 C78 66 62 68 50 50 Z" fill="none" stroke={PURPLE} strokeWidth="6" strokeLinecap="round" />
      <Path d="M50 50 C38 32 22 34 22 50 C22 66 38 68 50 50 C62 32 78 34 78 50 C78 66 62 68 50 50 Z" fill="none" stroke={INK} strokeWidth="1.4" opacity="0.3" />
      {spark(24, 22, 3, AMBD)}
      {spark(76, 22, 3, AMBD)}
      {spark(50, 78, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  withFollow: scene(
    <G>
      <G transform="translate(-14 2) scale(0.86)">{kid({shirt: GREEN, scarf: true, face: 'happy'})}</G>
      <G transform="translate(16 8) scale(0.76)">{kid({shirt: BLUE, face: 'smile'})}</G>
      <Path d="M24 84 Q50 78 76 84" fill="none" stroke={WOODD} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="5 4" />
      <Path d="M38 30 Q50 24 62 30" fill="none" stroke={RED} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="4 3" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  accordingTo: scene(
    <G>
      <Rect x="22" y="58" width="56" height="18" rx="4" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Path d="M30 64 L70 64 M30 70 L62 70" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      <Rect x="32" y="34" width="36" height="24" rx="3" fill={AMB} stroke={INK} strokeWidth="2.4" />
      <Path d="M30 36 L50 22 L70 36 Z" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Rect x="45" y="44" width="10" height="14" rx="2" fill={WOODD} />
      {sigStar(50, 67, 4)}
    </G>,
    {shadow: [50, 88, 26] }
  ),
  aboutTopic: scene(
    <G>
      <Path d="M24 28 L76 28 Q82 28 82 36 L82 56 Q82 64 74 64 L52 64 L38 76 L38 64 L26 64 Q18 64 18 56 L18 36 Q18 28 24 28 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Rect x="34" y="40" width="32" height="12" rx="6" fill={AMB} stroke={INK} strokeWidth="2" />
      <Circle cx="40" cy="46" r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.2" />
      <Path d="M48 46 L62 46" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      {spark(78, 18, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  orChoiceDoor: scene(
    <G>
      <Rect x="16" y="26" width="28" height="54" rx="5" fill={GREEN} stroke={INK} strokeWidth="2.6" />
      <Rect x="56" y="26" width="28" height="54" rx="5" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Circle cx="38" cy="54" r="3.4" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Circle cx="62" cy="54" r="3.4" fill={YEL} stroke={INK} strokeWidth="1.6" />
      <Path d="M30 38 Q30 32 34 34 Q38 36 36 40 Q34 44 30 38 Z" fill="#FFFFFF" opacity="0.9" />
      <Path d="M66 36 Q72 36 72 42 Q72 46 68 46" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      <Circle cx="50" cy="18" r="8" fill={AMB} stroke={INK} strokeWidth="2.2" />
      <Path d="M47 15 Q50 12 53 15 Q54 18 50 20 L50 22" fill="none" stroke={INKD} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  forYouGift: scene(
    <G>
      <Rect x="28" y="44" width="44" height="36" rx="5" fill={PINK} stroke={INK} strokeWidth="2.6" />
      <Rect x="24" y="36" width="52" height="12" rx="4" fill={PINKD} stroke={INK} strokeWidth="2.4" />
      <Rect x="46" y="36" width="8" height="44" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Path d="M50 36 Q40 24 34 30 Q30 36 40 38 M50 36 Q60 24 66 30 Q70 36 60 38" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {spark(20, 26, 3, AMBD)}
      {spark(80, 26, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  inOrderGoal: scene(
    <G>
      <Circle cx="62" cy="44" r="26" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Circle cx="62" cy="44" r="17" fill={RED} stroke={INK} strokeWidth="2" />
      <Circle cx="62" cy="44" r="8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <Circle cx="62" cy="44" r="3" fill={RED} />
      <Path d="M16 66 L54 48" stroke={WOODD} strokeWidth="4.4" strokeLinecap="round" />
      <Path d="M16 66 L24 58 M16 66 L26 68" stroke={GREEN} strokeWidth="3" strokeLinecap="round" />
      <Path d="M50 44 L58 44 L52 50 Z" fill={INKD} />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  firstPlace: scene(
    <G>
      <Path d="M36 82 L36 22" stroke={INKD} strokeWidth="4" strokeLinecap="round" />
      <Path d="M36 22 L66 30 L36 40 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M46 28 L50 36 M50 28 L50 36" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M18 82 L82 82" stroke={WOODD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M24 76 L24 82 M40 76 L40 82 M56 76 L56 82 M72 76 L72 82" stroke={WOODD} strokeWidth="2.4" strokeLinecap="round" />
      {spark(74, 20, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  likeMirror: scene(
    <G>
      <G transform="translate(-16 4) scale(0.82)">{kid({shirt: BLUE, scarf: true, face: 'happy'})}</G>
      <Rect x="52" y="20" width="34" height="52" rx="8" fill="#EAF6FF" stroke={INK} strokeWidth="2.6" />
      <G transform="translate(20 8) scale(0.62)" opacity="0.85">{kid({shirt: BLUE, face: 'happy'})}</G>
      <Path d="M58 28 L68 28 M58 34 L64 34" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
    </G>,
    {shadow: [50, 88, 26] }
  ),
  towardCompass: scene(
    <G>
      <Rect x="22" y="24" width="56" height="52" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M50 24 L50 76 M22 50 L78 50" stroke={GRAY} strokeWidth="2" />
      <Path d="M32 62 L64 38" stroke={RED} strokeWidth="5" strokeLinecap="round" />
      <Path d="M54 34 L66 36 L62 48 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="32" cy="62" r="5" fill={INKD} />
      {spark(78, 16, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  useTool: scene(
    <G>
      <Path d="M30 70 L62 38" stroke={GRAY} strokeWidth="9" strokeLinecap="round" />
      <Path d="M30 70 L62 38" stroke={INK} strokeWidth="1.6" opacity="0.3" />
      <Path d="M62 26 A12 12 0 1 0 74 38 L66 38 L62 32 Z" fill={GRAY} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="34" cy="72" r="10" fill={AMB} stroke={INK} strokeWidth="2.4" />
      <Path d="M34 66 L34 78 M28 72 L40 72" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      {spark(78, 62, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  notOnlyPlus: scene(
    <G>
      {star5(34, 48, 16, YEL)}
      <Circle cx="62" cy="48" r="10" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Path d="M62 42 L62 54 M56 48 L68 48" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      {star5(78, 34, 9, AMB)}
      {spark(22, 24, 3, AMBD)}
      {spark(84, 62, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  besidesExcept: scene(
    <G>
      <Circle cx="44" cy="50" r="26" fill="none" stroke={BLUED} strokeWidth="3" strokeDasharray="7 5" />
      <Circle cx="36" cy="46" r="9" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Circle cx="52" cy="54" r="9" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Circle cx="50" cy="38" r="9" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Path d="M36 38 Q38 33 42 33 M52 46 Q54 41 58 41 M50 30 Q52 25 56 25" fill="none" stroke={GREEND} strokeWidth="2.2" strokeLinecap="round" />
      <Circle cx="80" cy="62" r="9" fill={GRAY} stroke={INK} strokeWidth="2.2" opacity="0.8" />
      <Path d="M74 56 L86 68 M86 56 L74 68" stroke={REDD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  ofCourseYes: scene(
    <G>
      {kid({
        shirt: GREEN, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q72 46 74 38" />
            <Path d="M38 50 Q32 58 31 66" />
          </G>
        ),
      })}
      <Path d="M74 38 L74 28 Q74 24 77 25 Q80 26 79 32 L84 32 Q87 32 86 36 L84 44 Q83 47 80 47 L74 47 Z" fill="#F6C48F" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {spark(20, 22, 3, AMBD)}
      {spark(82, 16, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  moreoverAdd: scene(
    <G>
      <Rect x="30" y="64" width="40" height="16" rx="4" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Rect x="34" y="48" width="32" height="16" rx="4" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Rect x="38" y="32" width="24" height="16" rx="4" fill={AMB} stroke={INK} strokeWidth="2.4" />
      <Circle cx="74" cy="28" r="10" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Path d="M74 22 L74 34 M68 28 L80 28" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      {spark(22, 30, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  orOptionRoad: scene(
    <G>
      <Path d="M50 84 L50 56 M50 56 Q36 48 28 30 M50 56 Q64 48 72 30" fill="none" stroke={GRAY} strokeWidth="10" strokeLinecap="round" />
      <Path d="M50 84 L50 56 M50 56 Q36 48 28 30 M50 56 Q64 48 72 30" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" />
      <Path d="M22 38 L28 26 L34 38 Z" fill={GREEN} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M66 38 L72 26 L78 38 Z" fill={BLUE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="50" cy="56" r="5" fill={INKD} />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  actuallyTruth: scene(
    <G>
      <Circle cx="50" cy="52" r="24" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      {eyes(50, 50, 8, false)}
      <Path d="M44 62 Q50 66 56 62" fill="none" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      {blush(50, 58, 14)}
      <Path d="M32 30 Q50 20 68 30 Q66 40 58 42 Q50 36 42 42 Q34 40 32 30 Z" fill={PURPLE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" transform="rotate(-12 50 32)" />
      <Path d="M66 32 Q76 26 78 18" fill="none" stroke={INKD} strokeWidth="2.4" strokeLinecap="round" />
      {spark(22, 20, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  ifSuppose: scene(
    <G>
      <G transform="translate(-12 10) scale(0.8)">{kid({shirt: BLUE, scarf: true, face: 'o'})}</G>
      <Path d="M56 18 Q78 12 84 26 Q90 40 76 46 L68 46 L60 54 L60 46 Q48 44 50 32 Q51 22 56 18 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M64 26 Q68 22 71 25 Q73 28 68 31 L68 34" fill="none" stroke={BLUED} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="68" cy="38" r="2.4" fill={BLUED} />
      <Circle cx="52" cy="52" r="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
      <Circle cx="46" cy="58" r="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  definitelySure: scene(
    <G>
      <Rect x="24" y="52" width="52" height="28" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M32 62 L68 62 M32 70 L58 70" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Rect x="42" y="28" width="16" height="14" rx="4" fill={WOOD} stroke={INK} strokeWidth="2.4" />
      <Rect x="38" y="42" width="24" height="10" rx="3" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Circle cx="66" cy="66" r="11" fill="none" stroke={REDD} strokeWidth="2.6" />
      <Path d="M61 66 L64 69 L71 62" fill="none" stroke={REDD} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  shouldDo: scene(
    <G>
      <Rect x="28" y="20" width="44" height="60" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="42" y="14" width="16" height="10" rx="4" fill={GRAY} stroke={INK} strokeWidth="2.2" />
      <Path d="M36 38 L40 42 L48 33" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M54 38 L66 38" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M36 54 L40 58 L48 49" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M54 54 L66 54" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
      <Rect x="36" y="64" width="8" height="8" rx="2" fill="none" stroke={INKD} strokeWidth="2.2" />
      <Path d="M54 68 L66 68" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  onlyOne: scene(
    <G>
      <Path d="M38 14 L62 14 L76 76 L24 76 Z" fill={YEL} opacity="0.45" />
      <Rect x="34" y="8" width="32" height="10" rx="4" fill={INKD} stroke={INK} strokeWidth="2" />
      {star5(50, 56, 15, AMB)}
      <Path d="M24 76 L76 76" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
      {spark(20, 30, 3, AMBD)}
      {spark(80, 30, 3, AMBD)}
    </G>,
    {shadow: [50, 88, 24] }
  ),
  otherThings: scene(
    <G>
      {kid({x: 33, s: 0.9, shirt: BLUE, scarf: true, face: 'smile'})}
      {kid({x: 68, s: 0.9, shirt: ORANGE, face: 'smile', hair: 'girl'})}
      <Circle cx="68" cy="52" r="26" fill="none" stroke={AMBD} strokeWidth="2.6" strokeDasharray="5 4" />
      {spark(84, 20, 5, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  choosePath: scene(
    <G>
      <Path d="M50 84 L22 44 M50 84 L78 44" fill="none" stroke={WOODD} strokeWidth="5" strokeLinecap="round" />
      <Path d="M14 44 L30 44 L22 30 Z" fill={GREEN} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M70 44 L86 44 L78 30 Z" fill={BLUE} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {kid({shirt: BLUE, scarf: true, face: 'happy', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M62 50 Q72 44 76 36" /><Path d="M38 50 Q32 58 31 66" /></G>)})}
      {sigStar(78, 24, 5)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  needBox: scene(
    <G>
      <Rect x="24" y="36" width="52" height="44" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M24 50 L76 50" stroke={INK} strokeWidth="2.2" />
      <Path d="M50 58 L50 72 M43 65 L57 65" stroke={REDD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M30 36 L38 24 L62 24 L70 36" fill={WOOD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {spark(82, 24, 5, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  requireList: scene(
    <G>
      <Rect x="28" y="16" width="44" height="64" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="42" y="10" width="16" height="10" rx="3" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Path d="M36 32 L40 36 L48 27" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M36 50 L40 54 L48 45" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M52 32 L66 32 M52 50 L66 50 M36 66 L66 66" stroke={GRAY} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M70 62 Q78 58 80 50" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  generalScale: scene(
    <G>
      <Path d="M50 24 L50 74" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M24 32 L76 32" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M24 32 L16 52 L32 52 Z" fill={AMB} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M76 32 L68 52 L84 52 Z" fill={AMB} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Rect x="36" y="74" width="28" height="7" rx="3" fill={WOODD} stroke={INK} strokeWidth="2" />
      <Circle cx="50" cy="20" r="5" fill={RED} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  whileTwo: scene(
    <G>
      {kid({shirt: GREEN, scarf: true, face: 'happy', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M38 50 Q26 52 20 46" /><Path d="M62 50 Q74 52 80 46" /></G>)})}
      <Rect x="8" y="34" width="20" height="15" rx="2" fill={BLUE} stroke={INK} strokeWidth="2" transform="rotate(-10 18 41)" />
      <Path d="M76 30 L86 42 L80 46 L72 36 Z" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M30 86 Q50 80 70 86" fill="none" stroke={WOODD} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  samePair: scene(
    <G>
      <Path d="M18 38 L40 38 L37 76 Q36 82 31 82 L27 82 Q22 82 21 76 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M60 38 L82 38 L79 76 Q78 82 73 82 L69 82 Q64 82 63 76 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M40 46 Q48 48 46 56 Q44 62 38 60 M82 46 Q90 48 88 56 Q86 62 80 60" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M44 58 L56 58 M44 66 L56 66" stroke={AMBD} strokeWidth="3.2" strokeLinecap="round" />
      {sigStar(29, 58, 4)}
      {sigStar(71, 58, 4)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  alwaysStraight: scene(
    <G>
      <Path d="M14 72 L72 72" stroke={AMBD} strokeWidth="6" strokeLinecap="round" />
      <Path d="M64 60 L84 72 L64 84 Z" fill={AMB} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {kid({x: 36, s: 0.85, shirt: RED, scarf: true, face: 'happy'})}
      <Path d="M14 30 L86 30" stroke={GRAY} strokeWidth="2.2" strokeDasharray="5 5" strokeLinecap="round" />
      {spark(86, 22, 5, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  willingHeart: scene(
    <G>
      {kid({shirt: PINK, scarf: true, face: 'happy', hair: 'girl', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M38 50 Q30 60 34 68" /><Path d="M62 50 Q70 60 66 68" /></G>)})}
      <Path d="M50 62 C38 52 34 44 40 38 C45 33 50 36 50 41 C50 36 55 33 60 38 C66 44 62 52 50 62 Z" fill="url(#heartG)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {spark(78, 22, 5, PINKD)}
      {spark(20, 26, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  finallyFlag: scene(
    <G>
      <Path d="M16 82 Q40 74 62 82" fill="none" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
      <Path d="M68 82 L68 24" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <Path d="M68 24 L88 30 L68 38 Z" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {kid({x: 42, s: 0.9, shirt: BLUE, scarf: true, face: 'happy', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M54 48 Q62 42 66 36" /><Path d="M30 50 Q24 58 23 66" /></G>)})}
      {spark(84, 48, 5, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  whichChoice: scene(
    <G>
      <Path d="M22 16 L78 16 Q86 16 86 24 L86 52 Q86 60 78 60 L40 60 L28 74 L30 60 L22 60 Q14 60 14 52 L14 24 Q14 16 22 16 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M44 28 Q44 20 52 20 Q60 20 60 28 Q60 34 52 36 L52 42" fill="none" stroke={AMBD} strokeWidth="3.4" strokeLinecap="round" />
      <Circle cx="52" cy="49" r="2.6" fill={AMBD} />
      <Circle cx="28" cy="80" r="8" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Circle cx="72" cy="80" r="8" fill={BLUE} stroke={INK} strokeWidth="2.2" />
      <Path d="M38 72 L44 64 M62 72 L56 64" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  thatPoint: scene(
    <G>
      {kid({x: 30, s: 0.9, shirt: BLUE, scarf: true, face: 'smile', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M42 50 Q54 44 62 40" /><Path d="M18 50 Q14 58 13 66" /></G>)})}
      <Path d="M66 58 L82 58 L82 76 L66 76 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M62 58 L74 46 L86 58 Z" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Rect x="71" y="65" width="7" height="11" fill={WOOD} stroke={INK} strokeWidth="1.8" />
      <Path d="M56 34 Q64 30 70 34" fill="none" stroke={AMBD} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 3" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  wherePin: scene(
    <G>
      <Rect x="16" y="24" width="68" height="50" rx="6" fill="#EAF6FF" stroke={INK} strokeWidth="2.4" />
      <Path d="M16 44 Q34 36 50 44 Q66 52 84 42" fill="none" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M50 18 C40 18 34 26 34 34 C34 46 50 62 50 62 C50 62 66 46 66 34 C66 26 60 18 50 18 Z" fill={RED} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M45 30 Q45 24 50 24 Q55 24 55 30 Q55 34 50 36 L50 40" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
      <Circle cx="50" cy="44" r="2" fill="#FFFFFF" />
      <Path d="M28 64 Q34 58 40 64 M60 64 Q66 58 72 64" fill="none" stroke={GREEN} strokeWidth="2.6" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  whoPerson: scene(
    <G>
      <Circle cx="50" cy="44" r="16" fill={GRAY} stroke={INK} strokeWidth="2.4" />
      <Path d="M30 84 Q32 62 50 62 Q68 62 70 84 Z" fill={GRAY} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M62 18 Q62 10 70 10 Q78 10 78 18 Q78 24 70 26 L70 32" fill="none" stroke={AMBD} strokeWidth="3.2" strokeLinecap="round" />
      <Circle cx="70" cy="38" r="2.4" fill={AMBD} />
      {spark(20, 22, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  whatBubble: scene(
    <G>
      <Rect x="26" y="42" width="48" height="38" rx="5" fill={PINK} stroke={INK} strokeWidth="2.6" />
      <Rect x="22" y="32" width="56" height="12" rx="4" fill={PINKD} stroke={INK} strokeWidth="2.4" />
      <Path d="M50 32 L50 80" stroke={INK} strokeWidth="2.2" />
      <Path d="M50 32 Q38 18 30 26 Q26 32 38 32 M50 32 Q62 18 70 26 Q74 32 62 32" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M72 18 Q72 12 78 12 Q84 12 84 18 Q84 23 78 25 L78 29" fill="none" stroke={AMBD} strokeWidth="2.8" strokeLinecap="round" />
      <Circle cx="78" cy="34" r="2" fill={AMBD} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  howGear: scene(
    <G>
      {kid({x: 36, s: 0.9, shirt: BLUE, scarf: true, face: 'o', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M48 44 Q54 34 52 26" /><Path d="M24 50 Q18 58 17 66" /></G>)})}
      <Path d="M70 34 L76 40 L84 38 L84 48 L90 54 L84 60 L84 70 L76 68 L70 74 L64 68 L56 70 L56 60 L50 54 L56 48 L56 38 L64 40 Z" fill={GRAY} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="70" cy="54" r="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
      <Path d="M66 50 Q66 46 70 46 Q74 46 74 50 Q74 53 70 54 L70 57" fill="none" stroke={AMBD} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  howIsIt: scene(
    <G>
      {kid({x: 38, s: 0.95, shirt: GREEN, scarf: true, face: 'happy'})}
      <Path d="M58 18 L88 18 Q94 18 94 24 L94 42 Q94 48 88 48 L72 48 L64 58 L65 48 L58 48 Q52 48 52 42 L52 24 Q52 18 58 18 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M68 28 Q68 23 73 23 Q78 23 78 28 Q78 32 73 34 L73 37" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="73" cy="42" r="1.8" fill={AMBD} />
      {spark(86, 62, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  thisPoint: scene(
    <G>
      {kid({x: 30, s: 0.9, shirt: ORANGE, scarf: true, face: 'smile', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M42 50 Q52 54 58 58" /><Path d="M18 50 Q14 58 13 66" /></G>)})}
      <Rect x="56" y="52" width="30" height="24" rx="3" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Path d="M56 58 L86 58 M62 64 L80 64" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <Circle cx="71" cy="64" r="20" fill="none" stroke={AMBD} strokeWidth="2.4" strokeDasharray="5 4" />
      {spark(84, 30, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  correctTick: scene(
    <G>
      <Circle cx="50" cy="50" r="32" fill="#E8FFF0" stroke={GREEND} strokeWidth="3.4" />
      <Path d="M34 52 L46 64 L68 38" fill="none" stroke={GREEND} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {spark(82, 20, 5, GREEN)}
      {spark(18, 26, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  whyBubble: scene(
    <G>
      <Path d="M20 14 L80 14 Q88 14 88 22 L88 54 Q88 62 80 62 L42 62 L30 78 L32 62 L20 62 Q12 62 12 54 L12 22 Q12 14 20 14 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M42 28 Q42 19 51 19 Q60 19 60 28 Q60 35 51 37 L51 44" fill="none" stroke={REDD} strokeWidth="3.6" strokeLinecap="round" />
      <Circle cx="51" cy="51" r="2.8" fill={REDD} />
      <Path d="M68 44 Q76 50 72 58" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M68 58 L72 58 L70 64 Z" fill={AMBD} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  changeMorph: scene(
    <G>
      <Path d="M12 72 Q20 60 28 72 Q36 60 42 72" fill="none" stroke={GREEN} strokeWidth="7" strokeLinecap="round" />
      <Circle cx="42" cy="66" r="6" fill={GREEN} stroke={INK} strokeWidth="2" />
      <Path d="M50 58 L62 58" stroke={AMBD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M58 50 L68 58 L58 66 Z" fill={AMB} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M74 44 C62 30 56 38 62 48 C56 58 62 66 74 54 C86 66 92 58 86 48 C92 38 86 30 74 44 Z" fill={PURPLE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M74 44 L74 60" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M74 44 Q68 34 62 32 M74 44 Q80 34 86 32" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  worryFace: scene(
    <G>
      {kid({shirt: BLUE, scarf: true, face: 'o', hair: 'girl', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M38 50 Q34 58 38 64" /><Path d="M62 50 Q66 58 62 64" /></G>)})}
      <Path d="M50 70 C40 62 36 56 41 51 C45 47 50 50 50 54 C50 50 55 47 59 51 C64 56 60 62 50 70 Z" fill="url(#heartG)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M38 20 Q50 14 62 20" fill="none" stroke={GRAY} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M76 30 Q80 36 76 42" fill="none" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  relievedHeart: scene(
    <G>
      {kid({shirt: GREEN, scarf: true, face: 'smile', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M38 50 Q32 58 30 66" /><Path d="M62 50 Q68 58 70 66" /></G>)})}
      <Path d="M50 66 C41 59 37 53 42 48 C46 44 50 47 50 51 C50 47 54 44 58 48 C63 53 59 59 50 66 Z" fill="url(#heartG)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M24 76 Q50 70 76 76" fill="none" stroke={GREEN} strokeWidth="2.6" strokeLinecap="round" />
      {spark(80, 22, 4, GREEN)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  careHeart: scene(
    <G>
      <Path d="M36 58 C26 49 22 41 28 35 C33 30 38 34 38 39 C38 34 43 30 48 35 C54 41 50 49 36 58 Z" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M64 62 C55 54 51 47 56 41 C61 36 66 40 66 44 C66 40 71 36 76 41 C81 47 77 54 64 62 Z" fill={PINK} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M46 52 Q55 48 60 52" fill="none" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="4 3" />
      <Path d="M20 74 Q50 64 80 74" fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round" />
      {spark(50, 22, 5, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  environmentGlobe: scene(
    <G>
      <Circle cx="50" cy="52" r="28" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Path d="M32 44 Q42 36 50 44 Q44 54 34 52 Z M56 58 Q66 52 70 60 Q62 68 56 64 Z" fill={GREEN} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M28 28 L28 38 M22 34 L34 34" stroke={GREEND} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="28" cy="24" r="7" fill={GREEN} stroke={INK} strokeWidth="2" />
      {cloud(74, 22, 0.8, 0.9)}
      {spark(84, 44, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  historyScroll: scene(
    <G>
      <Rect x="24" y="24" width="52" height="48" rx="4" fill="#FFF3D6" stroke={INK} strokeWidth="2.6" />
      <Rect x="18" y="18" width="10" height="60" rx="5" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <Rect x="72" y="18" width="10" height="60" rx="5" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <Path d="M34 36 L66 36 M34 46 L66 46 M34 56 L58 56" stroke={WOODD} strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="62" cy="62" r="6" fill={RED} stroke={INK} strokeWidth="1.8" />
      {spark(86, 20, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  angryFace: scene(
    <G>
      {kid({shirt: RED, scarf: true, face: 'o', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M38 50 Q30 54 28 62" /><Path d="M62 50 Q70 54 72 62" /></G>)})}
      <Path d="M36 12 Q40 6 36 2 M50 10 Q54 4 50 0 M64 12 Q68 6 64 2" fill="none" stroke={GRAY} strokeWidth="2.8" strokeLinecap="round" />
      <Path d="M32 24 L42 28 M68 24 L58 28" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="30" cy="36" r="5" fill={BLUSH} opacity="0.8" />
      <Circle cx="70" cy="36" r="5" fill={BLUSH} opacity="0.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  cultureFan: scene(
    <G>
      <Path d="M50 78 L20 38 Q50 20 80 38 Z" fill="#FFF3D6" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M50 78 L32 34 M50 78 L50 28 M50 78 L68 34" stroke={WOODD} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="50" cy="46" r="8" fill={RED} stroke={INK} strokeWidth="2" />
      <Path d="M28 52 Q36 46 42 52 M58 52 Q64 46 72 52" fill="none" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
      <Rect x="30" y="76" width="40" height="8" rx="3" fill={WOOD} stroke={INK} strokeWidth="2" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  influenceRipple: scene(
    <G>
      <Path d="M50 14 C50 14 38 30 38 40 C38 48 44 52 50 52 C56 52 62 48 62 40 C62 30 50 14 50 14 Z" fill={BLUE} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M28 66 Q50 58 72 66" fill="none" stroke={BLUED} strokeWidth="2.8" strokeLinecap="round" />
      <Path d="M18 76 Q50 64 82 76" fill="none" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M36 84 Q50 78 64 84" fill="none" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
      {spark(78, 24, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  famousStar: scene(
    <G>
      {star5(50, 42, 26, YEL)}
      <Path d="M40 62 L34 84 L46 76 L50 84 L54 76 L66 84 L60 62" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="50" cy="42" r="8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      {spark(20, 22, 5, AMB)}
      {spark(82, 26, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  whiteBlob: paintBlob('#FFFFFF', GRAY),
  blackBlob: paintBlob('#3A3A3A', '#1A1A1A'),
  redBlob: paintBlob(RED, REDD),
  colorPalette: scene(
    <G>
      <Path d="M50 18 C30 18 18 32 18 50 C18 70 34 84 52 84 C60 84 62 78 58 72 C54 66 60 60 68 60 C80 60 86 52 86 42 C86 28 70 18 50 18 Z" fill="#FFF3D6" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Circle cx="34" cy="36" r="7" fill={RED} stroke={INK} strokeWidth="1.8" />
      <Circle cx="54" cy="30" r="7" fill={YEL} stroke={INK} strokeWidth="1.8" />
      <Circle cx="70" cy="42" r="7" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <Circle cx="32" cy="56" r="7" fill={GREEN} stroke={INK} strokeWidth="1.8" />
      <Circle cx="50" cy="62" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  grassTuft: scene(
    <G>
      <Path d="M20 84 Q50 76 80 84 L80 88 L20 88 Z" fill={WOOD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M34 82 Q30 56 22 44 M42 82 Q42 52 36 36 M50 82 Q50 48 50 30 M58 82 Q58 52 64 36 M66 82 Q70 56 78 44" fill="none" stroke={GREEND} strokeWidth="4.4" strokeLinecap="round" />
      <Path d="M36 36 Q30 30 26 32 M50 30 Q44 22 38 24 M64 36 Q70 28 76 30" fill="none" stroke={GREEN} strokeWidth="3" strokeLinecap="round" />
      {spark(84, 22, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  animalGroup: scene(
    <G>
      <Circle cx="34" cy="52" r="16" fill={ORANGE} stroke={INK} strokeWidth="2.4" />
      <Path d="M22 40 L18 28 L30 34 M46 40 L50 28 L38 34" fill={ORANGE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {eyes(34, 50, 6)}
      <Path d="M30 60 Q34 63 38 60" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Path d="M62 30 Q74 22 82 30 Q74 38 62 30 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M82 30 L90 24 L90 36 Z" fill={BLUED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Path d="M58 68 Q70 58 82 68 Q70 78 58 68 Z" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M82 68 L90 62 L90 74 Z" fill={GREEND} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="68" cy="66" r="1.8" fill={INKD} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  blueBlob: paintBlob(BLUE, BLUED),
  facePortrait: scene(
    <G>
      <Circle cx="50" cy="52" r="30" fill={SKIN} stroke={INK} strokeWidth="2.6" />
      <Path d="M20 52 Q18 22 50 20 Q82 22 80 52 Q74 34 50 32 Q26 34 20 52 Z" fill={HAIR} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {eyes(50, 52, 11)}
      <Path d="M50 56 Q48 62 50 64" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Path d="M42 70 Q50 75 58 70" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {blush(50, 62, 17)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  greenBlob: paintBlob(GREEN, GREEND),
  legStep: scene(
    <G>
      <Rect x="30" y="18" width="40" height="16" rx="4" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Path d="M38 34 L36 68 L28 84" fill="none" stroke={SKIN} strokeWidth="11" strokeLinecap="round" />
      <Path d="M62 34 L68 62 L82 76" fill="none" stroke={SKIN} strokeWidth="11" strokeLinecap="round" />
      <Path d="M38 34 L36 68 L28 84 M62 34 L68 62 L82 76" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" opacity="0.25" />
      <Path d="M20 84 L38 84 Q40 78 32 76 L26 76 Q20 78 20 84 Z" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M74 78 L92 84 Q94 78 86 74 L80 72 Q74 72 74 78 Z" fill={RED} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  giveHand: scene(
    <G>
      <Path d="M10 62 Q26 54 38 60 L52 68 Q58 71 54 76 Q50 80 42 76 L24 68 Q12 70 10 62 Z" fill="#F6C48F" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Rect x="46" y="28" width="38" height="32" rx="4" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Path d="M46 38 L84 38" stroke="#FFFFFF" strokeWidth="2.4" />
      <Path d="M65 28 L65 60" stroke={YEL} strokeWidth="4" />
      <Path d="M65 28 Q56 16 48 22 Q44 28 56 28 M65 28 Q74 16 82 22 Q86 28 74 28" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      {spark(88, 20, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  maybeCloud: scene(
    <G>
      {cloud(42, 42, 1.4, 1)}
      <Circle cx="72" cy="34" r="14" fill={YEL} stroke={INK} strokeWidth="2.4" />
      <Path d="M72 14 L72 8 M86 22 L91 17 M58 22 L53 17" stroke={AMBD} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M40 40 Q40 32 47 32 Q54 32 54 40 Q54 46 47 48 L47 53" fill="none" stroke={AMBD} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="47" cy="59" r="2.4" fill={AMBD} />
      <Path d="M28 76 Q50 68 72 76" fill="none" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="5 4" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  canThumbs: scene(
    <G>
      {kid({shirt: GREEN, scarf: true, face: 'happy', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M62 50 Q72 44 74 34" /><Path d="M38 50 Q32 58 31 66" /></G>)})}
      <Path d="M70 34 L70 22 Q70 16 76 16 Q80 16 80 22 L80 30 L88 30 Q92 30 91 36 L89 46 Q88 50 84 50 L70 50 Z" fill="#F6C48F" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Circle cx="24" cy="26" r="10" fill="#E8FFF0" stroke={GREEND} strokeWidth="2.4" />
      <Path d="M19 26 L23 30 L30 21" fill="none" stroke={GREEND} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  letPass: scene(
    <G>
      <Path d="M14 84 L86 84" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
      {kid({x: 30, s: 0.85, shirt: BLUE, scarf: true, face: 'smile', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M42 50 Q50 56 56 58" /><Path d="M18 50 Q14 58 13 66" /></G>)})}
      {kid({x: 70, s: 0.85, shirt: ORANGE, face: 'happy', hair: 'girl'})}
      <Path d="M52 72 L62 72" stroke={AMBD} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M58 64 L66 72 L58 80 Z" fill={AMB} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  finishDone: scene(
    <G>
      <Path d="M22 44 L78 44 Q76 70 60 76 L40 76 Q24 70 22 44 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M22 44 Q50 54 78 44" fill="none" stroke={INK} strokeWidth="2.2" />
      <Path d="M36 82 L64 82" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="72" cy="28" r="12" fill="#E8FFF0" stroke={GREEND} strokeWidth="2.6" />
      <Path d="M66 28 L70 33 L79 22" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M36 32 Q40 26 36 20 M52 32 Q56 26 52 20" fill="none" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  wantReach: scene(
    <G>
      {kid({x: 36, s: 0.95, shirt: RED, scarf: true, face: 'happy', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M48 46 Q58 36 66 32" /><Path d="M24 50 Q18 58 17 66" /></G>)})}
      <Path d="M78 84 L78 48 M78 60 Q68 54 64 44 M78 56 Q86 50 88 40" fill="none" stroke={WOODD} strokeWidth="5" strokeLinecap="round" />
      <Circle cx="68" cy="38" r="9" fill="url(#appleG)" stroke={INK} strokeWidth="2.2" />
      <Path d="M68 29 Q68 24 72 22" fill="none" stroke={GREEND} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M72 22 Q78 20 78 26 Q73 28 72 22 Z" fill={GREEN} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  convenientKey: scene(
    <G>
      <Path d="M28 44 L50 26 L72 44 L72 80 L28 80 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M22 44 L50 20 L78 44" fill="none" stroke={RED} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <Rect x="44" y="56" width="12" height="24" rx="2" fill={WOOD} stroke={INK} strokeWidth="2.2" />
      <Circle cx="53" cy="68" r="2" fill={INKD} />
      <Circle cx="28" cy="62" r="8" fill="none" stroke={AMBD} strokeWidth="3.4" />
      <Path d="M34 68 L48 80 M44 74 L48 70 M48 78 L52 74" stroke={AMBD} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      {spark(82, 28, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  endFlag: scene(
    <G>
      <Path d="M30 84 L30 20" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <Path d="M30 24 L58 24 L58 40 L30 40 Z" fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M30 52 Q44 44 58 52 Q72 60 86 52" fill="none" stroke={RED} strokeWidth="4" strokeLinecap="round" />
      <Circle cx="58" cy="52" r="6" fill={RED} stroke={INK} strokeWidth="2.2" />
      <Path d="M20 84 L90 84" stroke={WOODD} strokeWidth="3" strokeLinecap="round" />
      {spark(84, 24, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  clearGlass: scene(
    <G>
      <Rect x="16" y="30" width="52" height="44" rx="5" fill="#EAF6FF" stroke={INK} strokeWidth="2.4" />
      <Path d="M26 44 L58 44 M26 54 L58 54 M26 64 L48 64" stroke={BLUED} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="62" cy="48" r="18" fill="#FFFFFF" fillOpacity="0.55" stroke={INK} strokeWidth="3" />
      <Path d="M74 62 L88 78" stroke={WOODD} strokeWidth="6" strokeLinecap="round" />
      <Path d="M54 44 L70 44 M54 52 L68 52" stroke={INKD} strokeWidth="3" strokeLinecap="round" />
      {spark(20, 20, 4, BLUE)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  tryTest: scene(
    <G>
      {kid({x: 38, s: 0.95, shirt: PURPLE, scarf: true, face: 'happy', arms: (<G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round"><Path d="M50 44 Q58 34 56 26" /><Path d="M26 50 Q20 58 19 66" /></G>)})}
      <Path d="M22 26 Q38 12 54 26 L54 30 L22 30 Z" fill={YEL} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Rect x="18" y="28" width="40" height="5" rx="2" fill={AMBD} stroke={INK} strokeWidth="1.8" />
      <Rect x="68" y="18" width="22" height="56" rx="10" fill="#EAF6FF" stroke={INK} strokeWidth="2.4" />
      <Path d="M74 30 L84 30 M74 40 L82 40" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
      {spark(88, 80, 4, AMB)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  completeCheck: scene(
    <G>
      <Rect x="24" y="66" width="52" height="14" rx="3" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Rect x="30" y="52" width="40" height="14" rx="3" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Rect x="36" y="38" width="28" height="14" rx="3" fill={YEL} stroke={INK} strokeWidth="2.4" />
      <Path d="M50 38 L50 24" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M50 24 L64 28 L50 32 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Circle cx="80" cy="62" r="11" fill="#E8FFF0" stroke={GREEND} strokeWidth="2.6" />
      <Path d="M74 62 L78 67 L86 56" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  quickTap: scene(
    <G>
      {kid({
        shirt: BLUE, scarf: true, face: 'happy',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q74 48 76 40" />
            <Path d="M38 50 Q31 58 30 66" />
          </G>
        ),
      })}
      <Circle cx="78" cy="36" r="9" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Circle cx="78" cy="36" r="3.5" fill="#FFFFFF" />
      {spark(88, 24, 0.8, AMB)}
      {spark(68, 22, 0.6, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  mustCheck: scene(
    <G>
      {kid({
        shirt: RED, scarf: true, face: 'open',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M62 50 Q70 44 70 36" />
            <Path d="M38 50 Q32 58 30 66" />
          </G>
        ),
      })}
      <Rect x="64" y="10" width="26" height="26" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Path d="M70 23 L76 29 L85 16" fill="none" stroke={GREEND} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="22" cy="22" r="7" fill={AMB} stroke={INK} strokeWidth="2" />
      <Path d="M22 18 L22 24" stroke={INKD} strokeWidth="2.6" strokeLinecap="round" />
      <Circle cx="22" cy="27" r="1.4" fill={INKD} />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  poorGrade: scene(
    <G>
      <Rect x="28" y="14" width="44" height="58" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M36 28 L64 28 M36 38 L56 38" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M42 50 L58 64 M58 50 L42 64" stroke={REDD} strokeWidth="3.4" strokeLinecap="round" />
      {star5(50, 80, 6, GRAY)}
      <Path d="M24 82 Q50 88 76 82" fill="none" stroke={GRAY} strokeWidth="2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  lateArrival: scene(
    <G>
      <Circle cx="74" cy="24" r="13" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <Path d="M74 24 L74 16 M74 24 L80 27" stroke={REDD} strokeWidth="2.4" strokeLinecap="round" />
      {kid({
        x: -8, shirt: AMB, scarf: true, face: 'o',
        arms: (
          <G fill="none" stroke="#F6C48F" strokeWidth="6" strokeLinecap="round">
            <Path d="M54 50 Q64 44 68 36" />
            <Path d="M30 50 Q22 56 20 62" />
          </G>
        ),
      })}
      <Path d="M18 34 Q14 28 18 24 Q22 28 18 34 Z" fill={BLUE} stroke={INK} strokeWidth="1.8" />
      <Path d="M12 72 L28 72 M10 78 L24 78" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [46, 88, 20] }
  ),
  sendOut: scene(
    <G>
      <Rect x="24" y="34" width="44" height="30" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Path d="M24 38 L46 54 L68 38" fill="none" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M68 42 Q80 36 84 26 M70 52 Q84 50 90 42" fill="none" stroke={BLUE} strokeWidth="2.4" strokeLinecap="round" />
      <Path d="M14 44 L22 44 M12 54 L22 54 M16 64 L24 64" stroke={GRAY} strokeWidth="2.4" strokeLinecap="round" />
      {sigStar(46, 49, 4)}
      <Path d="M30 76 Q46 82 62 76" fill="none" stroke={AMB} strokeWidth="2.4" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 22] }
  ),
  returnItem: scene(
    <G>
      <Rect x="32" y="30" width="36" height="42" rx="5" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <Rect x="38" y="38" width="24" height="4" rx="2" fill="#FFFFFF" />
      <Rect x="38" y="46" width="18" height="4" rx="2" fill="#FFFFFF" />
      <Path d="M20 58 Q14 44 28 34" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
      <Path d="M28 28 L29 36 L21 35 Z" fill={GREEND} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M80 44 Q86 58 72 68" fill="none" stroke={GREEND} strokeWidth="3" strokeLinecap="round" />
      <Path d="M72 74 L71 66 L79 67 Z" fill={GREEND} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  chanceDoor: scene(
    <G>
      <Rect x="30" y="14" width="40" height="66" rx="6" fill={WOOD} stroke={INK} strokeWidth="2.6" />
      <Path d="M38 14 L38 80 M62 14 L62 80" stroke={WOODD} strokeWidth="2" />
      <Path d="M70 20 L88 30 L88 72 L70 80 Z" fill={YEL} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <Circle cx="64" cy="48" r="3" fill={INKD} />
      {sigStar(50, 44, 7)}
      {spark(24, 26, 0.7, AMB)}
      {spark(82, 16, 0.6, AMB)}
    </G>,
    {shadow: [50, 88, 22] }
  ),
  longWait: scene(
    <G>
      <Path d="M34 16 L66 16 L58 42 L66 70 L34 70 L42 42 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <Path d="M38 22 L62 22 L56 38 L44 38 Z" fill={YEL} />
      <Path d="M40 64 L60 64 L54 50 L46 50 Z" fill={AMB} />
      <Rect x="30" y="10" width="40" height="7" rx="3" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Rect x="30" y="69" width="40" height="7" rx="3" fill={WOOD} stroke={INK} strokeWidth="2" />
      <Path d="M22 30 L28 30 M20 44 L28 44 M22 58 L28 58" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M72 30 L78 30 M72 44 L80 44 M72 58 L78 58" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 20] }
  ),
  thenNext: scene(
    <G>
      <Circle cx="28" cy="42" r="16" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Circle cx="72" cy="42" r="16" fill={GREEN} stroke={INK} strokeWidth="2.4" />
      <Path d="M28 34 L28 50 M22 40 Q28 34 34 40" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      <Path d="M66 36 L72 50 L78 36 M66 44 L78 44" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M46 42 L54 42" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <Path d="M52 36 L58 42 L52 48 Z" fill={AMB} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <Path d="M18 74 Q50 82 82 74" fill="none" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
    </G>,
    {shadow: [50, 88, 24] }
  ),
  growSprout: scene(
    <G>
      <Path d="M50 82 L50 44" stroke={GREEND} strokeWidth="4" strokeLinecap="round" />
      <Path d="M50 52 Q36 44 32 30 Q46 32 50 44 Z" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M50 44 Q64 36 68 22 Q54 24 50 36 Z" fill={GREEN} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M32 82 Q50 74 68 82 L66 88 L34 88 Z" fill={WOOD} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <Path d="M78 28 L78 82 M74 36 L82 36 M74 50 L82 50 M74 64 L82 64" stroke={GRAY} strokeWidth="2.2" strokeLinecap="round" />
      <Path d="M72 30 L78 22 L84 30" fill="none" stroke={AMB} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {spark(24, 24, 0.6, YEL)}
    </G>,
    {shadow: [50, 88, 20] }
  ),
  recentCalendar: scene(
    <G>
      <Rect x="24" y="20" width="52" height="54" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <Rect x="24" y="20" width="52" height="14" rx="7" fill={RED} stroke={INK} strokeWidth="2.4" />
      <Circle cx="36" cy="16" r="4" fill={GRAY} stroke={INK} strokeWidth="1.8" />
      <Circle cx="64" cy="16" r="4" fill={GRAY} stroke={INK} strokeWidth="1.8" />
      <Rect x="32" y="42" width="10" height="9" rx="2" fill={GRAY} />
      <Rect x="45" y="42" width="10" height="9" rx="2" fill={GRAY} />
      <Rect x="58" y="42" width="10" height="9" rx="2" fill={YEL} stroke={AMBD} strokeWidth="1.8" />
      <Rect x="32" y="55" width="10" height="9" rx="2" fill={YEL} stroke={AMBD} strokeWidth="1.8" />
      <Rect x="45" y="55" width="10" height="9" rx="2" fill={AMB} stroke={INK} strokeWidth="1.8" />
      {sigStar(50, 59, 3.5)}
    </G>,
    {shadow: [50, 88, 22] }
  ),

};

export default function Illustration({ icon, size }) {
  const s = size || 120;
  const body = ICONS[icon] || ICONS.star;
  return (
    <Svg width={s} height={s} viewBox="0 0 100 100">
      {body}
    </Svg>
  );
}
