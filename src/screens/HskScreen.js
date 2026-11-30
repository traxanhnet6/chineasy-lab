import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { HSK_LEVEL_LIST, wordsByHsk, hskProgress, currentHskLevel } from '../data/hsk';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

// Bộ thẻ theo cấp HSK (kiểu Laoshi): xem tiến độ từng cấp HSK 1–3,
// mở danh sách từ của cấp và học thẻ ngay.
export default function HskScreen({ lang, script, learned, onBack, onStudyDeck }) {
  const [openLevel, setOpenLevel] = useState(null);
  const progress = hskProgress(VOCAB, learned);
  const current = currentHskLevel(VOCAB, learned);

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'hskTitle')}</Text>
      </View>
      <Text style={styles.intro}>{t(lang, 'hskIntro')}</Text>
      <View style={styles.currentBox}>
        <Text style={styles.currentText}>
          {current > 0 ? t(lang, 'hskCurrent', { n: current }) : t(lang, 'hskCurrentNone')}
        </Text>
      </View>
      {progress.map((p) => {
        const words = wordsByHsk(VOCAB, p.level);
        const open = openLevel === p.level;
        return (
          <View key={p.level} style={styles.levelCard}>
            <TouchableOpacity onPress={() => setOpenLevel(open ? null : p.level)}>
              <View style={styles.levelHead}>
                <Text style={styles.levelTitle}>HSK {p.level}</Text>
                <Text style={styles.levelStat}>{t(lang, 'hskLearned', { done: p.learned, total: p.total })}</Text>
              </View>
              <View style={styles.barTrack}>
                <View style={[styles.barFill, { width: p.pct + '%' }]} />
              </View>
              <Text style={styles.levelPct}>{p.pct}%</Text>
            </TouchableOpacity>
            {open ? (
              <View>
                <TouchableOpacity
                  style={[styles.btn, styles.btnMain]}
                  onPress={() => onStudyDeck && onStudyDeck(words)}
                >
                  <Text style={styles.btnText}>{t(lang, 'hskStudy', { n: words.length })}</Text>
                </TouchableOpacity>
                {words.map((w) => (
                  <View key={w.id} style={styles.wordRow}>
                    <Text style={styles.wordMark}>{learned && learned[w.id] ? '✓' : '○'}</Text>
                    <View style={styles.wordMid}>
                      <Text style={styles.wordHanzi}>{displayHanzi(w.hanzi, script)}</Text>
                      <Text style={styles.wordSub}>{w.pinyin} · {meaningOf(w, lang)}</Text>
                    </View>
                    <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(w.hanzi)}>
                      <Text style={styles.speakText}>🔊</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            ) : null}
          </View>
        );
      })}
      <Text style={styles.note}>{t(lang, 'hskNote')}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  intro: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginBottom: 12 },
  currentBox: {
    backgroundColor: COLORS.accentSoft, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 12, alignItems: 'center', marginBottom: 14,
  },
  currentText: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold' },
  levelCard: {
    backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 12,
  },
  levelHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  levelTitle: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold' },
  levelStat: { fontSize: 14, color: COLORS.muted },
  barTrack: {
    height: 10, borderRadius: 5, backgroundColor: COLORS.accentSoft,
    marginTop: 10, overflow: 'hidden',
  },
  barFill: { height: 10, borderRadius: 5, backgroundColor: COLORS.accent },
  levelPct: { fontSize: 13, color: COLORS.muted, marginTop: 4, textAlign: 'right' },
  btn: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 12, paddingVertical: 11, alignItems: 'center', marginTop: 10, marginBottom: 8,
  },
  btnMain: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  btnText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  wordRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 7,
    borderTopWidth: 1, borderTopColor: COLORS.border,
  },
  wordMark: { fontSize: 16, color: COLORS.ok, width: 26, textAlign: 'center' },
  wordMid: { flex: 1 },
  wordHanzi: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  wordSub: { fontSize: 13, color: COLORS.muted, marginTop: 1 },
  speakBtn: { padding: 6 },
  speakText: { fontSize: 18 },
  note: { fontSize: 13, color: COLORS.muted, lineHeight: 19, marginTop: 4 },
});
