import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import {
  speakingSummary, weakestSyllables, toneStats, wordsWithWeakSyllables, SPEAK_WEAK_THRESHOLD,
} from '../data/speakstats';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Thống kê phát âm theo âm tiết hay sai nhất: tổng quan các lần luyện nói,
// âm tiết điểm thấp nhất, thanh điệu yếu nhất và các từ chứa âm yếu để học lại.
export default function SpeakStatsScreen({ lang, script, speakStats, onStudyDeck, onBack }) {
  const list = speakStats || [];
  const summary = speakingSummary(list);
  const weak = weakestSyllables(list, 10);
  const tones = toneStats(list);
  const weakWordIds = wordsWithWeakSyllables(list, VOCAB, 10);
  const weakWords = weakWordIds.map((id) => wordById[id]).filter(Boolean);

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'speakStatsTitle')}</Text>
      </View>
      <Text style={styles.intro}>{t(lang, 'speakStatsIntro')}</Text>

      {summary.attempts === 0 ? (
        <Text style={styles.empty}>{t(lang, 'speakStatsEmpty')}</Text>
      ) : (
        <View>
          <View style={styles.card}>
            <Text style={styles.line}>{t(lang, 'speakStatsAttempts', { n: summary.attempts })}</Text>
            <Text style={styles.line}>{t(lang, 'speakStatsAvg', { n: summary.avgScore })}</Text>
          </View>

          <Text style={styles.subTitle}>{t(lang, 'speakWeakSyllables')}</Text>
          <View style={styles.card}>
            {weak.map((s) => (
              <View key={s.text} style={styles.sylRow}>
                <Text style={[styles.sylText, s.avgScore < SPEAK_WEAK_THRESHOLD && styles.sylWeak]}>{s.text}</Text>
                <View style={styles.barBg}>
                  <View style={[styles.barFill, s.avgScore < SPEAK_WEAK_THRESHOLD && styles.barFillWeak, { width: s.avgScore + '%' }]} />
                </View>
                <Text style={styles.sylVal}>{t(lang, 'speakSyllableLine', { text: '', n: s.count, avg: s.avgScore }).replace(/^ — /, '')}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.subTitle}>{t(lang, 'speakToneTitle')}</Text>
          <View style={styles.card}>
            {tones.map((tn) => (
              <View key={tn.tone} style={styles.sylRow}>
                <Text style={styles.sylText}>{t(lang, 'speakToneLabel', { n: tn.tone })}</Text>
                <View style={styles.barBg}>
                  <View style={[styles.barFill, { width: tn.avgScore + '%' }]} />
                </View>
                <Text style={styles.sylVal}>{tn.count > 0 ? tn.avgScore : '—'}</Text>
              </View>
            ))}
          </View>

          {weakWords.length > 0 ? (
            <View>
              <Text style={styles.subTitle}>{t(lang, 'speakWeakWords')}</Text>
              <View style={styles.card}>
                {weakWords.map((w) => (
                  <View key={w.id} style={styles.wordRow}>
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
              <TouchableOpacity style={styles.btn} onPress={() => onStudyDeck && onStudyDeck(weakWords)}>
                <Text style={styles.btnText}>{t(lang, 'speakStudyWeak')}</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      )}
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
  intro: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginBottom: 14 },
  empty: { fontSize: 16, color: COLORS.muted, lineHeight: 22 },
  card: {
    backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 12,
  },
  line: { fontSize: 16, color: COLORS.text, paddingVertical: 3 },
  subTitle: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 6, marginBottom: 8 },
  sylRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 5 },
  sylText: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', width: 84 },
  sylWeak: { color: COLORS.bad },
  barBg: { flex: 1, height: 12, backgroundColor: COLORS.accentSoft, borderRadius: 999, overflow: 'hidden' },
  barFill: { height: 12, backgroundColor: COLORS.accent, borderRadius: 999 },
  barFillWeak: { backgroundColor: COLORS.bad },
  sylVal: { fontSize: 13, color: COLORS.muted, width: 110, textAlign: 'right' },
  wordRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 7,
    borderTopWidth: 1, borderTopColor: COLORS.border,
  },
  wordMid: { flex: 1 },
  wordHanzi: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold' },
  wordSub: { fontSize: 14, color: COLORS.muted, marginTop: 1 },
  speakBtn: { padding: 6 },
  speakText: { fontSize: 19 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center', marginBottom: 24 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
