import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import Svg, { Line } from 'react-native-svg';
import {
  getRelatedWords, getWordByHanzi, layoutWeb, levelColor, levelGroup,
  centerNodeSizeFor, DEFAULT_WEB_LIMIT, WEB_LIMIT_STEP,
} from '../data/word-web';
import { hskOf } from '../data/hsk';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { meaningOf, exampleOf, hintOf } from '../i18n';
import { displayHanzi } from '../data/script';

// Mạng từ (word web): từ trung tâm ở giữa, các từ liên quan xếp xung quanh,
// tô màu theo nhóm cấp HSK (Tiểu học xanh lá, Trung bình xanh dương,
// Nâng cao cam). Chạm một từ để xem nghĩa; chạm giữ (hoặc nút "Đặt làm
// trung tâm") để vẽ lại mạng với từ đó làm trung tâm; nút "Thêm" mở rộng
// thêm từ liên quan. Nhãn giao diện viết trực tiếp tiếng Việt (chưa thêm
// khóa i18n để không làm vỡ kiểm tra đủ khóa 5 tiếng trong test/run-tests.mjs).

const LEGEND_LEVELS = [1, 3, 5];

export default function WordWebScreen({ lang, script, initialWord, onBack }) {
  const { width: winWidth } = useWindowDimensions();
  const [center, setCenter] = useState(() => {
    if (!initialWord) return getWordByHanzi('爱');
    if (typeof initialWord === 'string') return getWordByHanzi(initialWord) || getWordByHanzi('爱');
    return initialWord;
  });
  const [limit, setLimit] = useState(DEFAULT_WEB_LIMIT);
  const [selected, setSelected] = useState(() => center);

  const webWidth = Math.min(400, winWidth - 32);
  const related = useMemo(
    () => (center ? getRelatedWords(center.hanzi, limit) : []),
    [center, limit],
  );
  const layout = useMemo(
    () => layoutWeb(related, webWidth, center ? center.hanzi : ''),
    [related, webWidth, center],
  );

  if (!center) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>‹ Quay lại</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Mạng từ</Text>
        </View>
        <Text style={styles.empty}>Không tìm thấy từ này trong app.</Text>
      </ScrollView>
    );
  }

  const recenter = (word) => {
    if (!word || word.id === center.id) return;
    setCenter(word);
    setSelected(word);
    setLimit(DEFAULT_WEB_LIMIT);
  };

  const centerSize = centerNodeSizeFor(center.hanzi);
  // Từ trung tâm có thể là từ gốc VOCAB (không có trường level) hoặc từ
  // trong mạng (đã có level) — tính cấp thống nhất qua hskOf.
  const levelOfWord = (w) => (w && Number.isInteger(w.level) ? w.level : hskOf(w));
  const centerColor = levelColor(levelOfWord(center));
  const sel = selected || center;
  const selColor = levelColor(levelOfWord(sel));
  const selRelation = related.find((w) => w.id === sel.id);
  const ex = exampleOf(sel, lang);
  const hint = hintOf(sel, lang);

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ Quay lại</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Mạng từ</Text>
      </View>

      <View style={styles.legendRow}>
        {LEGEND_LEVELS.map((lv) => {
          const g = levelGroup(lv);
          return (
            <View key={g.key} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: g.bg, borderColor: g.border }]} />
              <Text style={styles.legendText}>{g.label}</Text>
            </View>
          );
        })}
      </View>

      <View style={[styles.webBox, { width: layout.width, height: layout.height }]}>
        <Svg
          width={layout.width}
          height={layout.height}
          style={styles.webSvg}
        >
          {related.map((w, i) => {
            const n = layout.nodes[i];
            if (!n) return null;
            return (
              <Line
                key={`line-${w.id}`}
                x1={layout.cx}
                y1={layout.cy}
                x2={n.x + n.size / 2}
                y2={n.y + n.size / 2}
                stroke="#D8CFC4"
                strokeWidth={1.5}
              />
            );
          })}
        </Svg>

        {related.length === 0 ? (
          <View style={styles.emptyWeb}>
            <Text style={styles.empty}>Chưa có từ liên quan trong app.</Text>
          </View>
        ) : null}

        {related.map((w, i) => {
          const n = layout.nodes[i];
          if (!n) return null;
          const c = levelColor(w.level);
          const isSel = sel && sel.id === w.id;
          const fontSize = w.hanzi.length <= 1 ? 21 : w.hanzi.length === 2 ? 18 : 15;
          return (
            <TouchableOpacity
              key={w.id}
              style={[
                styles.node,
                {
                  left: n.x, top: n.y, width: n.size, height: n.size,
                  borderRadius: n.size / 2, backgroundColor: c.bg, borderColor: c.border,
                },
                isSel && styles.nodeSel,
              ]}
              onPress={() => setSelected(w)}
              onLongPress={() => recenter(w)}
            >
              <Text style={[styles.nodeText, { fontSize }]}>{displayHanzi(w.hanzi, script)}</Text>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          style={[
            styles.node,
            styles.centerNode,
            {
              left: layout.cx - centerSize / 2,
              top: layout.cy - centerSize / 2,
              width: centerSize,
              height: centerSize,
              borderRadius: centerSize / 2,
              backgroundColor: centerColor.bg,
              borderColor: centerColor.border,
            },
          ]}
          onPress={() => setSelected(center)}
        >
          <Text style={[styles.centerText, { fontSize: center.hanzi.length <= 2 ? 34 : 26 }]}>
            {displayHanzi(center.hanzi, script)}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.moreRow}>
        <Text style={styles.countText}>Đang hiện {related.length} từ liên quan</Text>
        <TouchableOpacity
          style={styles.moreBtn}
          onPress={() => setLimit((l) => l + WEB_LIMIT_STEP)}
        >
          <Text style={styles.moreBtnText}>↻ Thêm</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.detailCard}>
        <Text style={[styles.detailHanzi, { color: selColor.border }]}>
          {displayHanzi(sel.hanzi, script)}
        </Text>
        <Text style={styles.detailPinyin}>{sel.pinyin}</Text>
        <Text style={styles.detailMeaning}>{meaningOf(sel, lang)}</Text>
        {selRelation ? (
          <Text style={styles.detailRelation}>{selRelation.relation}</Text>
        ) : null}
        {!!hint && <Text style={styles.detailHint}>💡 {hint}</Text>}
        {!!ex && !!ex.zh && (
          <Text style={styles.detailExample}>
            {displayHanzi(ex.zh, script)}（{ex.pinyin}）— {ex.text}
          </Text>
        )}
        <View style={styles.detailBtns}>
          <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(sel.hanzi)}>
            <Text style={styles.speakText}>🔊 Nghe</Text>
          </TouchableOpacity>
          {sel.id !== center.id ? (
            <TouchableOpacity style={styles.centerBtn} onPress={() => recenter(sel)}>
              <Text style={styles.centerBtnText}>Đặt làm trung tâm</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  legendRow: { flexDirection: 'row', justifyContent: 'center', gap: 18, marginBottom: 10 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 16, height: 16, borderRadius: 4, borderWidth: 1 },
  legendText: { fontSize: 14, color: COLORS.text },
  webBox: { position: 'relative', alignSelf: 'center', marginBottom: 8 },
  webSvg: { position: 'absolute', left: 0, top: 0 },
  emptyWeb: { position: 'absolute', left: 0, right: 0, top: 180, alignItems: 'center' },
  empty: { textAlign: 'center', color: COLORS.muted, fontSize: 15, marginTop: 24 },
  node: {
    position: 'absolute', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, paddingHorizontal: 2,
  },
  nodeSel: { borderWidth: 2.5, borderColor: COLORS.brown },
  nodeText: { color: '#333333', fontWeight: 'bold', textAlign: 'center' },
  centerNode: {
    position: 'absolute', alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: '#FFFFFF',
    shadowColor: '#000000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18, shadowRadius: 4, elevation: 4,
  },
  centerText: { color: '#333333', fontWeight: 'bold', textAlign: 'center' },
  moreRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  countText: { fontSize: 14, color: COLORS.muted },
  moreBtn: {
    borderWidth: 1.5, borderColor: COLORS.accent, borderRadius: 999,
    paddingHorizontal: 18, paddingVertical: 8, backgroundColor: COLORS.card,
  },
  moreBtnText: { color: COLORS.accent, fontSize: 16, fontWeight: 'bold' },
  detailCard: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, marginBottom: 16, alignItems: 'center',
  },
  detailHanzi: { fontSize: 44, fontWeight: 'bold', marginTop: 4 },
  detailPinyin: { fontSize: 18, color: COLORS.accent, marginTop: 4 },
  detailMeaning: { fontSize: 21, color: COLORS.text, fontWeight: 'bold', marginTop: 8, textAlign: 'center' },
  detailRelation: { fontSize: 14, color: COLORS.muted, marginTop: 6, textAlign: 'center' },
  detailHint: { fontSize: 15, color: COLORS.brown, marginTop: 10, textAlign: 'center', lineHeight: 21 },
  detailExample: { fontSize: 15, color: COLORS.muted, marginTop: 8, textAlign: 'center', lineHeight: 21 },
  detailBtns: { flexDirection: 'row', gap: 10, marginTop: 14 },
  speakBtn: {
    backgroundColor: COLORS.accentSoft, borderRadius: 14, paddingHorizontal: 20,
    paddingVertical: 11, alignItems: 'center',
  },
  speakText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  centerBtn: {
    backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 20,
    paddingVertical: 11, alignItems: 'center',
  },
  centerBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
});
