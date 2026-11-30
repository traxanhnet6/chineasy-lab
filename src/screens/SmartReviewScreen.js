import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { weakestWords, smartReviewWords } from '../data/mistakes';
import { dueWordIds, todayStr } from '../data/srs';
import { weekendReviewWords, isWeekend } from '../data/extra';
import { makeQuestion } from '../data/quiz';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Ôn thông minh: gom từ hay sai nhất + từ đến hạn SRS → luyện chọn nghĩa ngay.
// Kèm ôn tổng hợp cuối tuần (từ sai trong 7 ngày qua).
export default function SmartReviewScreen({ lang, script, learned, mistakes, srs, onAnswer, onSession, onOpenFlashcards, onBack }) {
  const today = todayStr();
  const weak = useMemo(() => weakestWords(VOCAB, mistakes, 12), [mistakes]);
  const smart = useMemo(
    () => smartReviewWords(VOCAB, mistakes, dueWordIds(VOCAB, srs, today), learned, 10),
    [mistakes, srs, learned, today]
  );
  const weekend = useMemo(() => weekendReviewWords(VOCAB, mistakes, today, 12), [mistakes, today]);

  const [session, setSession] = useState(null); // mảng word đang ôn
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const [sessionRecorded, setSessionRecorded] = useState(false);
  const [round, setRound] = useState(0);

  const question = useMemo(
    () => (session && session[index] ? makeQuestion(session[index], VOCAB, Math.random) : null),
    [session, index, round]
  );
  const word = session && session[index] ? session[index] : null;

  const start = (words) => {
    setSession(words);
    setIndex(0); setPicked(null); setCorrect(0); setDone(false); setSessionRecorded(false);
    setRound((r) => r + 1);
  };

  const pick = (optId) => {
    if (picked !== null || !question || !word) return;
    setPicked(optId);
    const ok = optId === question.answerId;
    if (ok) setCorrect((n) => n + 1);
    if (onAnswer) onAnswer(word.id, ok);
  };

  const next = () => {
    setPicked(null);
    if (index + 1 >= session.length) {
      setDone(true);
      if (!sessionRecorded) {
        setSessionRecorded(true);
        if (onSession) onSession();
      }
    } else {
      setIndex(index + 1);
    }
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'smartTitle')}</Text>
      </View>

      {!session ? (
        <View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t(lang, 'smartWeak')}</Text>
            {weak.length === 0 ? (
              <Text style={styles.empty}>{t(lang, 'smartEmpty')}</Text>
            ) : (
              weak.map((x) => (
                <View key={x.word.id} style={styles.weakRow}>
                  <Text style={styles.weakHanzi}>{displayHanzi(x.word.hanzi, script)}</Text>
                  <Text style={styles.weakInfo}>
                    {x.word.pinyin} · {meaningOf(x.word, lang)} · {t(lang, 'correctLine', { correct: x.seen - x.wrong, total: x.seen })}
                  </Text>
                  <TouchableOpacity onPress={() => speakHanzi(x.word.hanzi)}>
                    <Text style={styles.listenText}>🔊</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </View>
          <TouchableOpacity style={styles.btn} onPress={() => start(smart)}>
            <Text style={styles.btnText}>{t(lang, 'smartStart', { n: smart.length })}</Text>
          </TouchableOpacity>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t(lang, 'weekendTitle')}</Text>
            <Text style={styles.note}>{t(lang, 'weekendNote')}</Text>
            {weekend.length > 0 ? (
              <TouchableOpacity style={styles.btnAlt} onPress={() => start(weekend)}>
                <Text style={styles.btnText}>{t(lang, 'smartWeekend')} ({weekend.length})</Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.empty}>{t(lang, 'smartEmpty')}</Text>
            )}
            {isWeekend(today) ? <Text style={styles.note}>📅 {t(lang, 'weekendTitle')}</Text> : null}
          </View>
          {weak.length > 0 ? (
            <TouchableOpacity style={styles.btnAlt} onPress={() => onOpenFlashcards(weak.map((x) => x.word))}>
              <Text style={styles.btnText}>{t(lang, 'reviewWrong')}</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      ) : done || !word || !question ? (
        <View style={styles.doneBox}>
          <Text style={styles.doneTitle}>{t(lang, 'typingDone')}</Text>
          <Text style={styles.doneScore}>{t(lang, 'scoreLine', { correct, total: session.length })}</Text>
          <TouchableOpacity style={styles.btn} onPress={() => setSession(null)}>
            <Text style={styles.btnText}>{t(lang, 'smartTitle')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: session.length })}</Text>
          <View style={styles.center}>
            <Illustration icon={word.icon} size={90} />
            <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
            <Text style={styles.pinyin}>{word.pinyin}</Text>
          </View>
          {question.options.map((o) => {
            const show = picked !== null;
            const isAnswer = o.id === question.answerId;
            const ow = wordById[o.id];
            return (
              <TouchableOpacity
                key={o.id}
                style={[
                  styles.optBtn,
                  show && isAnswer && styles.optRight,
                  show && picked === o.id && !isAnswer && styles.optWrong,
                ]}
                onPress={() => pick(o.id)}
              >
                <Text style={styles.optText}>{ow ? meaningOf(ow, lang) : o.meaning}</Text>
              </TouchableOpacity>
            );
          })}
          {picked !== null ? (
            <TouchableOpacity style={styles.btn} onPress={next}>
              <Text style={styles.btnText}>{t(lang, 'lessonNext')}</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      )}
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
  card: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 18, marginBottom: 14 },
  cardTitle: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 10 },
  empty: { fontSize: 15, color: COLORS.muted, lineHeight: 21 },
  note: { fontSize: 14, color: COLORS.muted, lineHeight: 20, marginBottom: 10 },
  weakRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  weakHanzi: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold', marginRight: 10 },
  weakInfo: { fontSize: 14, color: COLORS.text, flex: 1 },
  listenText: { fontSize: 18 },
  counter: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginBottom: 10 },
  center: { alignItems: 'center', marginBottom: 8 },
  hanzi: { fontSize: 42, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 6 },
  pinyin: { fontSize: 17, color: COLORS.accent, marginTop: 4 },
  optBtn: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 13, paddingHorizontal: 14, marginBottom: 10, alignItems: 'center' },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FDECEA', borderColor: COLORS.bad },
  optText: { fontSize: 17, color: COLORS.text },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', marginBottom: 14 },
  btnAlt: { backgroundColor: COLORS.accent, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', marginBottom: 14 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  doneBox: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 22, alignItems: 'center' },
  doneTitle: { fontSize: 24, color: COLORS.ok, fontWeight: 'bold' },
  doneScore: { fontSize: 17, color: COLORS.text, marginVertical: 12, textAlign: 'center' },
});
