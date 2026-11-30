import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { buildAnkiQueue, previewAnkiIntervals, ankiSessionStats, freshAnkiState, ANKI_NEW_PER_DAY } from '../data/anki';
import { todayStr } from '../data/srs';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi, speakSlow } from '../speech';
import { t, meaningOf, exampleOf, hintOf } from '../i18n';
import { displayHanzi } from '../data/script';

// Thẻ ghi nhớ kiểu Anki: hàng đợi = từ đến hạn ôn + tối đa ANKI_NEW_PER_DAY thẻ mới.
// Lật thẻ xem đáp án, tự chấm 4 mức (Quên/Khó/Tốt/Dễ) — nút hiện khoảng cách ôn dự kiến.
export default function AnkiScreen({ lang, script, srs, learned, onGradeAnki, onSession, onBack }) {
  const [queue, setQueue] = useState(() => buildAnkiQueue(VOCAB, srs, learned, todayStr(), ANKI_NEW_PER_DAY));
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [grades, setGrades] = useState([]);

  const today = todayStr();
  const item = index < queue.length ? queue[index] : null;
  const stats = useMemo(() => ankiSessionStats(grades), [grades]);

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'ankiTitle')}</Text>
    </View>
  );

  if (!item) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        <Text style={styles.bigTitle}>
          {stats.total > 0 ? t(lang, 'ankiDone', { n: stats.total, pct: stats.pct }) : t(lang, 'noDue')}
        </Text>
        {stats.total > 0 ? (
          <Text style={styles.statsLine}>
            {t(lang, 'gradeAgain')}: {stats.again} · {t(lang, 'gradeHard')}: {stats.hard} · {t(lang, 'gradeGood')}: {stats.good} · {t(lang, 'gradeEasy')}: {stats.easy}
          </Text>
        ) : null}
        <TouchableOpacity
          style={styles.btn}
          onPress={() => {
            setQueue(buildAnkiQueue(VOCAB, srs, learned, todayStr(), ANKI_NEW_PER_DAY));
            setIndex(0);
            setRevealed(false);
            setGrades([]);
          }}
        >
          <Text style={styles.btnText}>{t(lang, 'reviewAgain')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  const word = item.word;
  const ex = exampleOf(word, lang);
  const hint = hintOf(word, lang);
  const intervals = previewAnkiIntervals(srs[word.id] || freshAnkiState(), today);

  const grade = (g) => {
    if (onGradeAnki) onGradeAnki(word.id, g);
    const nextGrades = grades.concat([g]);
    setGrades(nextGrades);
    if (index + 1 >= queue.length && onSession) onSession();
    setIndex(index + 1);
    setRevealed(false);
  };

  const gradeBtn = (g, labelKey, style) => (
    <TouchableOpacity style={[styles.gradeBtn, style]} onPress={() => grade(g)}>
      <Text style={styles.gradeText}>{t(lang, labelKey)}</Text>
      <Text style={styles.gradeDays}>
        {intervals[g] === 0 ? t(lang, 'ankiToday') : t(lang, 'ankiDays', { n: intervals[g] })}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      <Text style={styles.dueLine}>
        {t(lang, 'dueLine', { n: queue.length - index })} · {t(lang, 'ankiNewLimit', { n: ANKI_NEW_PER_DAY })}
      </Text>
      <TouchableOpacity style={styles.card} onPress={() => setRevealed(true)}>
        {item.isNew ? (
          <View style={styles.newBadge}>
            <Text style={styles.newBadgeText}>{t(lang, 'newWordTag')}</Text>
          </View>
        ) : null}
        <Illustration icon={word.icon} size={130} />
        <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
        {revealed ? (
          <View style={styles.answerBox}>
            <Text style={styles.pinyin}>{word.pinyin}</Text>
            <Text style={styles.meaning}>{meaningOf(word, lang)}</Text>
            {!!hint && <Text style={styles.hint}>💡 {hint}</Text>}
            {!!ex && <Text style={styles.example}>{displayHanzi(ex.zh, script)}（{ex.pinyin}）— {ex.text}</Text>}
          </View>
        ) : (
          <Text style={styles.revealHint}>{t(lang, 'tapToReveal')}</Text>
        )}
      </TouchableOpacity>
      <View style={styles.speakRow}>
        <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(word.hanzi)}>
          <Text style={styles.speakText}>{t(lang, 'listen')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.speakBtn} onPress={() => speakSlow(word.hanzi)}>
          <Text style={styles.speakText}>{t(lang, 'listenSlow')}</Text>
        </TouchableOpacity>
      </View>
      {revealed ? (
        <View style={styles.gradeRow}>
          {gradeBtn('again', 'gradeAgain', styles.gradeAgain)}
          {gradeBtn('hard', 'gradeHard', styles.gradeHard)}
          {gradeBtn('good', 'gradeGood', styles.gradeGood)}
          {gradeBtn('easy', 'gradeEasy', styles.gradeEasy)}
        </View>
      ) : null}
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
  dueLine: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold', marginBottom: 12 },
  card: {
    backgroundColor: COLORS.card, borderRadius: 24, borderWidth: 1, borderColor: COLORS.border,
    padding: 24, alignItems: 'center',
  },
  newBadge: {
    position: 'absolute', top: 12, right: 12, backgroundColor: COLORS.accent,
    borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4,
  },
  newBadgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  hanzi: { fontSize: 56, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 12 },
  pinyin: { fontSize: 20, color: COLORS.accent, marginTop: 4 },
  revealHint: { fontSize: 15, color: COLORS.muted, marginTop: 18 },
  answerBox: { alignItems: 'center', marginTop: 10 },
  meaning: { fontSize: 24, color: COLORS.text, fontWeight: 'bold', marginTop: 6 },
  hint: { fontSize: 15, color: COLORS.brown, marginTop: 10, textAlign: 'center', lineHeight: 21 },
  example: { fontSize: 15, color: COLORS.muted, marginTop: 8, textAlign: 'center', lineHeight: 21 },
  speakRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  speakBtn: {
    flex: 1, backgroundColor: COLORS.accentSoft, borderRadius: 14, paddingVertical: 11, alignItems: 'center',
  },
  speakText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  gradeRow: { flexDirection: 'row', gap: 8, marginTop: 14 },
  gradeBtn: { flex: 1, borderRadius: 14, paddingVertical: 10, alignItems: 'center' },
  gradeAgain: { backgroundColor: COLORS.bad },
  gradeHard: { backgroundColor: COLORS.accent },
  gradeGood: { backgroundColor: '#7FB069' },
  gradeEasy: { backgroundColor: COLORS.ok },
  gradeText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  gradeDays: { color: '#FFFFFF', fontSize: 12, marginTop: 2 },
  bigTitle: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 40, lineHeight: 34 },
  statsLine: { fontSize: 15, color: COLORS.muted, textAlign: 'center', marginVertical: 14 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
