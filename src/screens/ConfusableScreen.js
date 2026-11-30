import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { validGroups, groupTitle, pairNote, makeConfusableQuiz, scoreConfusable } from '../data/confusables';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Âm gần giống nhau: xem các cặp từ dễ nhầm theo nhóm âm + đố nghe chọn đúng từ.
export default function ConfusableScreen({ lang, script, onAnswer, onSession, onBack }) {
  const [mode, setMode] = useState('browse'); // 'browse' | 'quiz'
  const [questions, setQuestions] = useState(() => makeConfusableQuiz(VOCAB, 10));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);
  const spokenRef = useRef(-1);

  const groups = validGroups(VOCAB);
  const q = questions[index];

  const startQuiz = () => {
    setMode('quiz');
    setQuestions(makeConfusableQuiz(VOCAB, 10));
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setDone(false);
    spokenRef.current = -1;
  };

  useEffect(() => {
    if (mode === 'quiz' && q && !done && spokenRef.current !== index) {
      spokenRef.current = index;
      speakHanzi(q.hanzi);
    }
  }, [mode, q, index, done]);

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'confTitle')}</Text>
    </View>
  );

  const modeBar = (
    <View style={styles.modeBar}>
      <TouchableOpacity style={[styles.modeChip, mode === 'browse' && styles.modeChipOn]} onPress={() => setMode('browse')}>
        <Text style={[styles.modeText, mode === 'browse' && styles.modeTextOn]}>{t(lang, 'confBrowse')}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.modeChip, mode === 'quiz' && styles.modeChipOn]} onPress={startQuiz}>
        <Text style={[styles.modeText, mode === 'quiz' && styles.modeTextOn]}>{t(lang, 'confQuiz')}</Text>
      </TouchableOpacity>
    </View>
  );

  if (mode === 'quiz') {
    if (done || !q) {
      const score = scoreConfusable(questions, answers);
      return (
        <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
          {head}
          {modeBar}
          <Text style={styles.bigTitle}>{t(lang, 'result')}</Text>
          <Text style={styles.score}>{t(lang, 'blockScore', { correct: score.correct, total: score.total })}</Text>
          <TouchableOpacity style={styles.btn} onPress={startQuiz}>
            <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
          </TouchableOpacity>
        </ScrollView>
      );
    }

    const pick = (id) => {
      if (picked) return;
      setPicked(id);
      if (onAnswer) onAnswer(q.wordId, id === q.answerId);
    };

    const next = () => {
      const all = answers.concat([picked]);
      if (index + 1 >= questions.length) {
        setAnswers(all);
        setDone(true);
        if (onSession) onSession();
      } else {
        setAnswers(all);
        setIndex(index + 1);
        setPicked(null);
      }
    };

    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {modeBar}
        <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
        <Text style={styles.ask}>{t(lang, 'confAsk')}</Text>
        <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(q.hanzi)}>
          <Text style={styles.speakText}>{t(lang, 'listen')}</Text>
        </TouchableOpacity>
        {q.options.map((o) => {
          let st = styles.option;
          if (picked && o.id === q.answerId) st = [styles.option, styles.optionOk];
          else if (picked && o.id === picked) st = [styles.option, styles.optionBad];
          return (
            <TouchableOpacity key={o.id} style={st} onPress={() => pick(o.id)}>
              <Text style={styles.optionHanzi}>
                {displayHanzi(o.hanzi, script)} <Text style={styles.optionPinyin}>{o.pinyin}</Text>
              </Text>
              <Text style={styles.optionMeaning}>{meaningOf(wordById[o.id] || o, lang)}</Text>
            </TouchableOpacity>
          );
        })}
        {picked ? (
          <TouchableOpacity style={styles.btn} onPress={next}>
            <Text style={styles.btnText}>
              {index + 1 >= questions.length ? t(lang, 'seeResult') : t(lang, 'nextQuestion')}
            </Text>
          </TouchableOpacity>
        ) : null}
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      {modeBar}
      {groups.map((g) => (
        <View key={g.id} style={styles.groupCard}>
          <Text style={styles.groupTitle}>{groupTitle(g, lang)}</Text>
          {g.pairs.map((p, i) => {
            const wa = wordById[p.a];
            const wb = wordById[p.b];
            if (!wa || !wb) return null;
            return (
              <View key={i} style={styles.pairBox}>
                <View style={styles.pairRow}>
                  <TouchableOpacity style={styles.pairWord} onPress={() => speakHanzi(wa.hanzi)}>
                    <Text style={styles.pairHanzi}>{displayHanzi(wa.hanzi, script)}</Text>
                    <Text style={styles.pairPinyin}>{wa.pinyin} 🔊</Text>
                    <Text style={styles.pairMeaning}>{meaningOf(wa, lang)}</Text>
                  </TouchableOpacity>
                  <Text style={styles.vs}>↔</Text>
                  <TouchableOpacity style={styles.pairWord} onPress={() => speakHanzi(wb.hanzi)}>
                    <Text style={styles.pairHanzi}>{displayHanzi(wb.hanzi, script)}</Text>
                    <Text style={styles.pairPinyin}>{wb.pinyin} 🔊</Text>
                    <Text style={styles.pairMeaning}>{meaningOf(wb, lang)}</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.pairNote}>{pairNote(p, lang)}</Text>
              </View>
            );
          })}
        </View>
      ))}
      <TouchableOpacity style={[styles.btn, styles.playBtn]} onPress={startQuiz}>
        <Text style={styles.btnText}>{t(lang, 'confQuiz')}</Text>
      </TouchableOpacity>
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
  modeBar: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  modeChip: {
    flex: 1, backgroundColor: COLORS.card, borderRadius: 999, borderWidth: 1,
    borderColor: COLORS.border, paddingVertical: 9, alignItems: 'center',
  },
  modeChipOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  modeText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  modeTextOn: { color: '#FFFFFF' },
  groupCard: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 12,
  },
  groupTitle: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 8 },
  pairBox: { borderTopWidth: 1, borderTopColor: COLORS.border, paddingVertical: 10 },
  pairRow: { flexDirection: 'row', alignItems: 'center' },
  pairWord: { flex: 1, alignItems: 'center' },
  pairHanzi: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold' },
  pairPinyin: { fontSize: 14, color: COLORS.accent, marginTop: 2 },
  pairMeaning: { fontSize: 13, color: COLORS.muted, marginTop: 2, textAlign: 'center' },
  vs: { fontSize: 20, color: COLORS.muted, marginHorizontal: 6 },
  pairNote: { fontSize: 14, color: COLORS.brown, marginTop: 8, lineHeight: 20 },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  ask: { fontSize: 17, color: COLORS.text, fontWeight: 'bold', marginBottom: 12 },
  speakBtn: {
    backgroundColor: COLORS.accentSoft, borderRadius: 14, paddingVertical: 12,
    alignItems: 'center', marginBottom: 14,
  },
  speakText: { color: COLORS.brown, fontSize: 16, fontWeight: 'bold' },
  option: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 10, alignItems: 'center',
  },
  optionOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optionBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  optionHanzi: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold' },
  optionPinyin: { fontSize: 15, color: COLORS.accent, fontWeight: 'normal' },
  optionMeaning: { fontSize: 15, color: COLORS.text, marginTop: 4 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  playBtn: { marginTop: 4, marginBottom: 16 },
  bigTitle: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 40 },
  score: { fontSize: 30, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginVertical: 16 },
});
