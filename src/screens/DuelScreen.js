import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { makeRoomCode, makeDuelQuiz, botAnswers, duelResult } from '../data/extra';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Thách đấu bạn qua mã phòng: cùng mã = cùng đề 10 câu.
// LƯU Ý: chưa có máy chủ nên đối thủ là bot mô phỏng trên máy — đấu thật cần máy chủ.
export default function DuelScreen({ lang, script, onAnswer, onSession, onBack }) {
  const [code, setCode] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [questions, setQuestions] = useState(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [myCorrect, setMyCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const [sessionRecorded, setSessionRecorded] = useState(false);

  const bot = useMemo(
    () => (questions ? botAnswers(questions, 0.65, Math.random) : []),
    [questions]
  );
  const botCorrect = useMemo(
    () => (questions ? questions.filter((q, i) => bot[i] === q.answerId).length : 0),
    [questions, bot]
  );

  const q = questions ? questions[index] : null;
  const word = q ? wordById[q.wordId] : null;

  const startWith = (roomCode) => {
    const clean = String(roomCode || '').trim().toUpperCase();
    if (!clean) return;
    setCode(clean);
    setQuestions(makeDuelQuiz(VOCAB, clean));
    setIndex(0); setPicked(null); setMyCorrect(0); setDone(false); setSessionRecorded(false);
  };

  const create = () => startWith(makeRoomCode(Math.random));

  const pick = (optId) => {
    if (picked !== null || !q) return;
    setPicked(optId);
    const ok = optId === q.answerId;
    if (ok) setMyCorrect((n) => n + 1);
    if (onAnswer) onAnswer(q.wordId, ok);
  };

  const next = () => {
    setPicked(null);
    if (index + 1 >= questions.length) {
      setDone(true);
      if (!sessionRecorded) {
        setSessionRecorded(true);
        if (onSession) onSession();
      }
    } else {
      setIndex(index + 1);
    }
  };

  const result = done ? duelResult(myCorrect, botCorrect) : null;
  const resultKey = result === 'win' ? 'duelWin' : result === 'lose' ? 'duelLose' : 'duelDraw';

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'duelTitle')}</Text>
      </View>

      {!questions ? (
        <View style={styles.card}>
          <Text style={styles.intro}>{t(lang, 'duelIntro')}</Text>
          <TouchableOpacity style={styles.btn} onPress={create}>
            <Text style={styles.btnText}>{t(lang, 'duelCreate')}</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            value={joinCode}
            onChangeText={setJoinCode}
            placeholder={t(lang, 'duelCodePlaceholder')}
            placeholderTextColor={COLORS.muted}
            autoCapitalize="characters"
          />
          <TouchableOpacity style={styles.btnAlt} onPress={() => startWith(joinCode)}>
            <Text style={styles.btnText}>{t(lang, 'duelJoin')}</Text>
          </TouchableOpacity>
          <Text style={styles.note}>{t(lang, 'duelNote')}</Text>
        </View>
      ) : done || !q || !word ? (
        <View style={styles.doneBox}>
          <Text style={styles.doneTitle}>{t(lang, resultKey)}</Text>
          <Text style={styles.doneScore}>{t(lang, 'duelMyScore', { n: myCorrect })}</Text>
          <Text style={styles.doneScore}>{t(lang, 'duelBotScore', { n: botCorrect })}</Text>
          <Text style={styles.note}>{t(lang, 'duelNote')}</Text>
          <TouchableOpacity style={styles.btn} onPress={() => { setQuestions(null); setJoinCode(''); }}>
            <Text style={styles.btnText}>{t(lang, 'duelAgain')}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.codeText}>{t(lang, 'duelCode', { code })}</Text>
          <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
          <View style={styles.center}>
            <Illustration icon={word.icon} size={90} />
            <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
            <Text style={styles.pinyin}>{word.pinyin}</Text>
          </View>
          {q.options.map((o) => {
            const show = picked !== null;
            const isAnswer = o.id === q.answerId;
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
  card: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 18 },
  intro: { fontSize: 15, color: COLORS.text, lineHeight: 22 },
  input: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, fontSize: 18, color: COLORS.text, marginTop: 14, textAlign: 'center' },
  note: { fontSize: 13, color: COLORS.muted, marginTop: 12, lineHeight: 19, textAlign: 'center' },
  codeText: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center' },
  counter: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginTop: 6, marginBottom: 10 },
  center: { alignItems: 'center', marginBottom: 8 },
  hanzi: { fontSize: 42, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 6 },
  pinyin: { fontSize: 17, color: COLORS.accent, marginTop: 4 },
  optBtn: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 13, paddingHorizontal: 14, marginBottom: 10, alignItems: 'center' },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FDECEA', borderColor: COLORS.bad },
  optText: { fontSize: 17, color: COLORS.text },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', marginTop: 14 },
  btnAlt: { backgroundColor: COLORS.accent, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', marginTop: 12 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  doneBox: { backgroundColor: COLORS.card, borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 22, alignItems: 'center' },
  doneTitle: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center' },
  doneScore: { fontSize: 17, color: COLORS.text, marginTop: 10, textAlign: 'center' },
});
