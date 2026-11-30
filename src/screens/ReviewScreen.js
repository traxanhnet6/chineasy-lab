import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { dueWordIds, srsStats, todayStr } from '../data/srs';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi, speakSlow } from '../speech';
import { t, meaningOf, exampleOf, hintOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Ôn lặp lại (spaced repetition): xem thẻ, chạm để lật đáp án, chấm Quên / Nhớ khó / Dễ.
// Hàng đợi gồm các từ đến hạn hôm nay (gồm từ mới chưa vào vòng ôn).
export default function ReviewScreen({ lang, script, srs, onGrade, onBack }) {
  const [queue, setQueue] = useState(() => dueWordIds(VOCAB, srs, todayStr()));
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [doneCount, setDoneCount] = useState(0);

  const stats = useMemo(() => srsStats(VOCAB, srs, todayStr()), [srs]);
  const word = index < queue.length ? wordById[queue[index]] : null;

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'reviewTitle')}</Text>
    </View>
  );

  if (!word) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        <Text style={styles.bigTitle}>
          {doneCount > 0 ? t(lang, 'reviewDone', { n: doneCount }) : t(lang, 'noDue')}
        </Text>
        <Text style={styles.statsLine}>{t(lang, 'masteredLine', { n: stats.mastered })}</Text>
        {doneCount > 0 && dueWordIds(VOCAB, srs, todayStr()).length > 0 ? (
          <TouchableOpacity
            style={styles.btn}
            onPress={() => {
              setQueue(dueWordIds(VOCAB, srs, todayStr()));
              setIndex(0);
              setRevealed(false);
            }}
          >
            <Text style={styles.btnText}>{t(lang, 'reviewAgain')}</Text>
          </TouchableOpacity>
        ) : null}
      </ScrollView>
    );
  }

  const ex = exampleOf(word, lang);
  const hint = hintOf(word, lang);
  const isNew = !srs[word.id];

  const grade = (g) => {
    onGrade(word.id, g);
    setDoneCount((c) => c + 1);
    setIndex(index + 1);
    setRevealed(false);
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      <Text style={styles.dueLine}>{t(lang, 'dueLine', { n: queue.length - index })}</Text>
      <TouchableOpacity style={styles.card} onPress={() => setRevealed(true)}>
        {isNew ? (
          <View style={styles.newBadge}>
            <Text style={styles.newBadgeText}>{t(lang, 'newWordTag')}</Text>
          </View>
        ) : null}
        <Illustration icon={word.icon} size={130} />
        <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
        <Text style={styles.pinyin}>{word.pinyin}</Text>
        {revealed ? (
          <View style={styles.answerBox}>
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
          <TouchableOpacity style={[styles.gradeBtn, styles.gradeAgain]} onPress={() => grade('again')}>
            <Text style={styles.gradeText}>{t(lang, 'gradeAgain')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.gradeBtn, styles.gradeHard]} onPress={() => grade('hard')}>
            <Text style={styles.gradeText}>{t(lang, 'gradeHard')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.gradeBtn, styles.gradeEasy]} onPress={() => grade('easy')}>
            <Text style={styles.gradeText}>{t(lang, 'gradeEasy')}</Text>
          </TouchableOpacity>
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
  answerBox: { alignItems: 'center', marginTop: 14 },
  meaning: { fontSize: 24, color: COLORS.text, fontWeight: 'bold' },
  hint: { fontSize: 15, color: COLORS.brown, marginTop: 10, textAlign: 'center', lineHeight: 21 },
  example: { fontSize: 15, color: COLORS.muted, marginTop: 8, textAlign: 'center', lineHeight: 21 },
  speakRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  speakBtn: {
    flex: 1, backgroundColor: COLORS.accentSoft, borderRadius: 14, paddingVertical: 11, alignItems: 'center',
  },
  speakText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  gradeRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  gradeBtn: { flex: 1, borderRadius: 14, paddingVertical: 13, alignItems: 'center' },
  gradeAgain: { backgroundColor: COLORS.bad },
  gradeHard: { backgroundColor: COLORS.accent },
  gradeEasy: { backgroundColor: COLORS.ok },
  gradeText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  bigTitle: { fontSize: 26, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 40, lineHeight: 36 },
  statsLine: { fontSize: 16, color: COLORS.muted, textAlign: 'center', marginVertical: 14 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
