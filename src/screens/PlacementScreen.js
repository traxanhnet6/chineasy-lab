import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { makePlacementTest, gradePlacement } from '../data/placement';
import { LEVELS, levelName } from '../data/path';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Kiểm tra xếp lớp kiểu SuperChinese: 15 câu theo 3 băng HSK 1–3,
// cuối bài gợi ý cấp HSK nên học tiếp + cấp lộ trình nên bắt đầu.
export default function PlacementScreen({ lang, script, onBack }) {
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(0);
  const questions = useMemo(() => (started ? makePlacementTest(VOCAB) : []), [started, round]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);

  const q = questions[index];
  const word = q && wordById[q.wordId];

  const pick = (optionId) => {
    const all = answers.concat([optionId]);
    if (index + 1 >= questions.length) {
      setAnswers(all);
      setDone(true);
    } else {
      setAnswers(all);
      setIndex(index + 1);
    }
  };

  const restart = () => {
    setRound((r) => r + 1);
    setIndex(0);
    setAnswers([]);
    setDone(false);
    setStarted(true);
  };

  const header = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'placementTitle')}</Text>
    </View>
  );

  if (!started) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {header}
        <Text style={styles.intro}>{t(lang, 'placementIntro')}</Text>
        <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={() => setStarted(true)}>
          <Text style={styles.btnText}>{t(lang, 'placementStart')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (done) {
    const result = gradePlacement(questions, answers, VOCAB);
    const level = LEVELS[result.pathStartIndex];
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {header}
        <View style={styles.doneBox}>
          <Text style={styles.resultText}>{t(lang, 'toneResult', { correct: result.correct, total: result.total })}</Text>
          {[1, 2, 3].map((b) => (
            <Text key={b} style={styles.bandText}>
              {t(lang, 'placementBand', { band: b, pct: result.bands[b] ? result.bands[b].pct : 0 })}
            </Text>
          ))}
          <View style={styles.suggestBox}>
            <Text style={styles.suggestText}>{t(lang, 'placementSuggestHsk', { n: result.hskStart })}</Text>
            <Text style={styles.suggestText}>
              {t(lang, 'placementSuggestPath', { name: level ? levelName(level.id, lang) : '' })}
            </Text>
          </View>
          <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={restart}>
            <Text style={styles.btnText}>{t(lang, 'placementAgain')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  if (!q || !word) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {header}
        <Text style={styles.intro}>{t(lang, 'toneEmpty')}</Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {header}
      <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
      <View style={styles.questionCard}>
        <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
        <Text style={styles.pinyin}>{word.pinyin}</Text>
        <TouchableOpacity style={styles.listenBtn} onPress={() => speakHanzi(word.hanzi)}>
          <Text style={styles.listenText}>{t(lang, 'listenPronunciation')}</Text>
        </TouchableOpacity>
        <Text style={styles.ask}>{t(lang, 'placementAsk')}</Text>
      </View>
      {q.options.map((opt) => {
        const optWord = wordById[opt.id] || opt;
        return (
          <TouchableOpacity key={opt.id} style={styles.optBtn} onPress={() => pick(opt.id)}>
            <Text style={styles.optText}>{meaningOf(optWord, lang)}</Text>
          </TouchableOpacity>
        );
      })}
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
  intro: { fontSize: 16, color: COLORS.text, lineHeight: 23, marginBottom: 14 },
  counter: { fontSize: 14, color: COLORS.muted, marginBottom: 8 },
  questionCard: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    alignItems: 'center', padding: 16, marginBottom: 14,
  },
  hanzi: { fontSize: 44, color: COLORS.brownDark, fontWeight: 'bold' },
  pinyin: { fontSize: 17, color: COLORS.accent, marginTop: 2 },
  listenBtn: {
    backgroundColor: COLORS.accentSoft, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 9, marginTop: 12,
  },
  listenText: { fontSize: 15, color: COLORS.brownDark, fontWeight: 'bold' },
  ask: { fontSize: 15, color: COLORS.muted, marginTop: 12 },
  optBtn: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingVertical: 13, paddingHorizontal: 14, marginBottom: 10, alignItems: 'center',
  },
  optText: { fontSize: 17, color: COLORS.text, fontWeight: 'bold' },
  doneBox: { alignItems: 'center', marginTop: 10 },
  resultText: { fontSize: 21, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginBottom: 12 },
  bandText: { fontSize: 16, color: COLORS.text, marginBottom: 4 },
  suggestBox: {
    backgroundColor: COLORS.accentSoft, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, alignSelf: 'stretch', marginTop: 12, marginBottom: 6,
  },
  suggestText: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 6 },
  btn: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 8,
  },
  btnMain: { backgroundColor: COLORS.brown, borderColor: COLORS.brown, paddingHorizontal: 18 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
