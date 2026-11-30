import React, { useMemo, useState } from 'react';
import { ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { buildWorksheetText, pickWorksheetWords } from '../data/worksheet';
import { COLORS } from '../theme';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

// Phiếu in luyện viết (mới v1.24): chọn chữ (ưu tiên chữ đã học) → xem phiếu →
// chia sẻ để in. App chưa có thư viện in gốc nên dùng nút Chia sẻ của hệ điều hành.
export default function WorksheetScreen({ lang, script, learned, onBack }) {
  const [count, setCount] = useState(8);
  const words = useMemo(() => pickWorksheetWords(VOCAB, learned, count), [learned, count]);
  const sheetText = useMemo(
    () => buildWorksheetText(words.map((w) => ({ hanzi: displayHanzi(w.hanzi, script), pinyin: w.pinyin, meaning: meaningOf(w, lang) }))),
    [words, script, lang],
  );

  const share = async () => {
    try {
      await Share.share({ message: sheetText, title: t(lang, 'worksheetTitle') });
    } catch (e) {}
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'worksheetTitle')}</Text>
      </View>
      <Text style={styles.intro}>{t(lang, 'worksheetIntro')}</Text>

      <View style={styles.countRow}>
        {[4, 8, 12].map((n) => (
          <TouchableOpacity
            key={n}
            style={[styles.countBtn, count === n && styles.countBtnOn]}
            onPress={() => setCount(n)}
          >
            <Text style={[styles.countText, count === n && styles.countTextOn]}>{t(lang, 'worksheetCount', { n })}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.sheetCard}>
        {words.map((w) => (
          <View key={w.id} style={styles.wordBlock}>
            <Text style={styles.wordLine}>
              {displayHanzi(w.hanzi, script)} <Text style={styles.wordPinyin}>{w.pinyin}</Text> — {meaningOf(w, lang)}
            </Text>
            <View style={styles.gridRow}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <View key={i} style={styles.cell}>
                  <Text style={styles.cellText}>{displayHanzi(w.hanzi, script)}</Text>
                </View>
              ))}
            </View>
            <View style={styles.gridRow}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <View key={i} style={styles.cell}>
                  <Text style={styles.cellFade}>{displayHanzi(w.hanzi, script)}</Text>
                </View>
              ))}
            </View>
            <View style={styles.gridRow}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <View key={i} style={styles.cell} />
              ))}
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.mainBtn} onPress={share}>
        <Text style={styles.mainBtnText}>{t(lang, 'worksheetShare')}</Text>
      </TouchableOpacity>
      <Text style={styles.note}>{t(lang, 'worksheetNote')}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 40 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { color: COLORS.accent, fontSize: 16, fontWeight: '700' },
  title: { fontSize: 20, fontWeight: '800', color: COLORS.text, flex: 1 },
  intro: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginBottom: 12 },
  countRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  countBtn: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
  countBtnOn: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  countText: { color: COLORS.text, fontWeight: '700' },
  countTextOn: { color: '#fff' },
  sheetCard: { backgroundColor: '#fff', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: COLORS.border, marginBottom: 14 },
  wordBlock: { marginBottom: 18 },
  wordLine: { fontSize: 18, fontWeight: '800', color: '#222', marginBottom: 8 },
  wordPinyin: { color: COLORS.accent, fontSize: 15, fontWeight: '700' },
  gridRow: { flexDirection: 'row', gap: 6, marginBottom: 6 },
  cell: { width: 46, height: 46, borderWidth: 1, borderColor: '#bbb', borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  cellText: { fontSize: 26, color: '#333' },
  cellFade: { fontSize: 26, color: '#ccc' },
  mainBtn: { backgroundColor: COLORS.accent, borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  mainBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  note: { color: COLORS.muted, fontSize: 13, lineHeight: 19, marginTop: 10 },
});
