import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Audio } from 'expo-av';
import { VOCAB } from '../data/vocab';
import {
  makeWeeklyTest, scoreWeeklyTest, weeklyTestDue, daysBetween, recordWeeklyTest,
  WEEKLY_TEST_INTERVAL_DAYS,
} from '../data/weeklytest';
import { checkDictationHanzi } from '../data/dictation';
import { scoreSpeaking, speakingGrade } from '../data/speaking';
import { wordSyllables } from '../data/extra';
import { todayStr } from '../data/srs';
import { COLORS } from '../theme';
import { speakHanzi, speakSlow } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

const GRADE_KEY = {
  excellent: 'examGradeExcellent', good: 'examGradeGood', fair: 'examGradeFair', keepGoing: 'examGradeKeepGoing',
};
const SPEAK_GRADE_KEY = {
  great: 'speakGradeGreat', good: 'speakGradeGood', ok: 'speakGradeOk', retry: 'speakGradeRetry',
};

// Kiểm tra định kỳ cuối tuần: 4 phần nghe → đọc → viết → nói chạy tuần tự,
// cuối bài hiện điểm từng kỹ năng + điểm chung. Kết quả lưu theo tài khoản.
export default function WeeklyTestScreen({ lang, script, learned, mistakes, weeklyTest, onSaveWeeklyTest, onRecordSpeaking, onAnswer, onSession, onBack }) {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'listen' | 'read' | 'write' | 'speak' | 'result'
  const [test, setTest] = useState(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [input, setInput] = useState('');
  const [parts, setParts] = useState(null);
  const [result, setResult] = useState(null);
  const [recording, setRecording] = useState(null);
  const [speakResult, setSpeakResult] = useState(null);
  const [denied, setDenied] = useState(false);
  const samplesRef = useRef([]);
  const startRef = useRef(0);
  const spokenRef = useRef('');

  const today = todayStr();
  const due = weeklyTestDue(weeklyTest && weeklyTest.lastDate, today);
  const daysLeft = weeklyTest && weeklyTest.lastDate
    ? Math.max(0, WEEKLY_TEST_INTERVAL_DAYS - daysBetween(weeklyTest.lastDate, today))
    : 0;

  useEffect(() => () => { if (recording) recording.stopAndUnloadAsync().catch(() => {}); }, []);

  const start = () => {
    const weakIds = Object.keys(mistakes || {}).filter((id) => mistakes[id] && mistakes[id].wrong > 0);
    setTest(makeWeeklyTest(VOCAB, weakIds, learned || {}));
    setParts({
      listening: { correct: 0, total: 0 },
      reading: { correct: 0, total: 0 },
      writing: { correct: 0, total: 0 },
      speaking: { scoreSum: 0, total: 0 },
    });
    setIndex(0);
    setPicked(null);
    setInput('');
    setResult(null);
    setSpeakResult(null);
    setPhase('listen');
    spokenRef.current = '';
  };

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={() => { if (recording) recording.stopAndUnloadAsync().catch(() => {}); if (onBack) onBack(); }}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'weeklyTestTitle')}</Text>
    </View>
  );

  const partTitle = phase === 'listen' ? t(lang, 'weeklyPartListen')
    : phase === 'read' ? t(lang, 'weeklyPartRead')
    : phase === 'write' ? t(lang, 'weeklyPartWrite')
    : t(lang, 'weeklyPartSpeak');
  const partNo = phase === 'listen' ? 1 : phase === 'read' ? 2 : phase === 'write' ? 3 : 4;

  const finishPart = (nextPhase, nextParts) => {
    if (nextPhase === 'result') {
      const scored = scoreWeeklyTest(nextParts);
      setResult(scored);
      setPhase('result');
      if (onSaveWeeklyTest) onSaveWeeklyTest(recordWeeklyTest(weeklyTest, scored, today));
      if (onSession) onSession();
    } else {
      setPhase(nextPhase);
      setIndex(0);
      setPicked(null);
      setInput('');
      setSpeakResult(null);
      spokenRef.current = '';
    }
  };

  // ----- Phần nghe -----
  const listenQ = test && phase === 'listen' ? test.listening[index] : null;
  useEffect(() => {
    if (listenQ && spokenRef.current !== 'listen-' + index) {
      spokenRef.current = 'listen-' + index;
      speakHanzi(listenQ.hanzi);
    }
  }, [listenQ, index]);

  const pickListen = (id) => {
    if (picked !== null || !listenQ) return;
    setPicked(id);
    const ok = id === listenQ.answerId;
    if (onAnswer) onAnswer(listenQ.wordId, ok);
  };

  const nextListen = () => {
    const ok = picked === listenQ.answerId;
    const nextParts = Object.assign({}, parts, {
      listening: { correct: parts.listening.correct + (ok ? 1 : 0), total: parts.listening.total + 1 },
    });
    setParts(nextParts);
    if (index + 1 >= test.listening.length) finishPart('read', nextParts);
    else { setIndex(index + 1); setPicked(null); }
  };

  // ----- Phần đọc -----
  const readQ = test && phase === 'read' ? test.reading[index] : null;
  const pickRead = (id) => {
    if (picked !== null || !readQ) return;
    setPicked(id);
    if (onAnswer) onAnswer(readQ.wordId, id === readQ.answerId);
  };

  const nextRead = () => {
    const ok = picked === readQ.answerId;
    const nextParts = Object.assign({}, parts, {
      reading: { correct: parts.reading.correct + (ok ? 1 : 0), total: parts.reading.total + 1 },
    });
    setParts(nextParts);
    if (index + 1 >= test.reading.length) finishPart('write', nextParts);
    else { setIndex(index + 1); setPicked(null); }
  };

  // ----- Phần viết -----
  const writeQ = test && phase === 'write' ? test.writing[index] : null;
  useEffect(() => {
    if (writeQ && writeQ.kind === 'dict' && spokenRef.current !== 'write-' + index) {
      spokenRef.current = 'write-' + index;
      speakHanzi(writeQ.zh);
    }
  }, [writeQ, index]);

  const pickFill = (id) => {
    if (picked !== null || !writeQ) return;
    setPicked(id);
    if (onAnswer) onAnswer(writeQ.wordId, id === writeQ.answerId);
  };

  const checkDict = () => {
    if (picked !== null || !writeQ) return;
    const ok = checkDictationHanzi(input, writeQ);
    setPicked(ok ? 'ok' : 'bad');
    if (onAnswer) onAnswer(writeQ.wordId, ok);
  };

  const nextWrite = () => {
    const ok = writeQ.kind === 'fill' ? picked === writeQ.answerId : picked === 'ok';
    const nextParts = Object.assign({}, parts, {
      writing: { correct: parts.writing.correct + (ok ? 1 : 0), total: parts.writing.total + 1 },
    });
    setParts(nextParts);
    if (index + 1 >= test.writing.length) finishPart('speak', nextParts);
    else { setIndex(index + 1); setPicked(null); setInput(''); }
  };

  // ----- Phần nói -----
  const speakWord = test && phase === 'speak' ? test.speaking[index] : null;

  const startRecording = async () => {
    try {
      const perm = await Audio.requestPermissionsAsync();
      if (!perm.granted) { setDenied(true); return; }
      await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });
      samplesRef.current = [];
      startRef.current = Date.now();
      const { recording: rec } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY,
        (status) => {
          if (status.isRecording && typeof status.metering === 'number') {
            samplesRef.current.push({ t: Date.now() - startRef.current, db: status.metering });
          }
        },
        100
      );
      setRecording(rec);
    } catch (e) {
      setDenied(true);
    }
  };

  const stopRecording = async () => {
    if (!recording || !speakWord) return;
    try {
      await recording.stopAndUnloadAsync();
      setRecording(null);
      const samples = samplesRef.current;
      const durationMs = samples.length ? samples[samples.length - 1].t : 0;
      const base = scoreSpeaking(speakWord, durationMs, samples.map((s) => s.db));
      const syllables = wordSyllables(speakWord);
      const n = Math.max(1, syllables.length);
      const perSyllable = syllables.map((syl, i) => {
        const from = (durationMs / n) * i;
        const to = (durationMs / n) * (i + 1);
        const inWin = samples.filter((s) => s.t >= from && s.t < to);
        const level = inWin.length
          ? inWin.reduce((a, s) => a + Math.max(0, Math.min(1, (s.db + 60) / 60)), 0) / inWin.length
          : 0;
        return { text: syl.text, tone: syl.tone, score: Math.round(100 * Math.min(1, level / 0.45)) };
      });
      setSpeakResult({ score: base.score, grade: speakingGrade(base.score) });
      if (onRecordSpeaking) {
        onRecordSpeaking({
          wordId: speakWord.id, hanzi: speakWord.hanzi, pinyin: speakWord.pinyin,
          score: base.score, syllables: perSyllable, date: today,
        });
      }
      if (onAnswer) onAnswer(speakWord.id, base.score >= 50);
    } catch (e) {
      setRecording(null);
    }
  };

  const nextSpeak = () => {
    const nextParts = Object.assign({}, parts, {
      speaking: { scoreSum: parts.speaking.scoreSum + (speakResult ? speakResult.score : 0), total: parts.speaking.total + 1 },
    });
    setParts(nextParts);
    if (index + 1 >= test.speaking.length) finishPart('result', nextParts);
    else { setIndex(index + 1); setSpeakResult(null); setDenied(false); }
  };

  // ----- Màn hình -----
  if (phase === 'intro') {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        <Text style={styles.intro}>{t(lang, 'weeklyTestIntro')}</Text>
        {due ? <Text style={styles.dueLine}>{t(lang, 'weeklyDueNow')}</Text> : null}
        {weeklyTest && weeklyTest.lastDate ? (
          <View style={styles.infoCard}>
            <Text style={styles.infoLine}>
              {t(lang, 'weeklyLastLine', { date: weeklyTest.lastDate, n: weeklyTest.lastResult ? weeklyTest.lastResult.overall : 0 })}
            </Text>
            <Text style={styles.infoLine}>{t(lang, 'weeklyBestLine', { n: weeklyTest.best || 0 })}</Text>
            {!due ? <Text style={styles.infoLine}>{t(lang, 'weeklyNextLine', { n: daysLeft })}</Text> : null}
          </View>
        ) : null}
        <TouchableOpacity style={styles.btn} onPress={start}>
          <Text style={styles.btnText}>{t(lang, 'weeklyStart')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (phase === 'result' && result) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        <Text style={styles.bigTitle}>{t(lang, 'result')}</Text>
        <Text style={styles.overall}>{t(lang, 'weeklyOverall', { n: result.overall })}</Text>
        <Text style={styles.grade}>{t(lang, GRADE_KEY[result.grade])}</Text>
        {[
          ['weeklyPartListen', result.skills.listening],
          ['weeklyPartRead', result.skills.reading],
          ['weeklyPartWrite', result.skills.writing],
          ['weeklyPartSpeak', result.skills.speaking],
        ].map(([key, v]) => (
          <View key={key} style={styles.skillRow}>
            <Text style={styles.skillName}>{t(lang, key)}</Text>
            <View style={styles.barBg}>
              <View style={[styles.barFill, { width: v + '%' }]} />
            </View>
            <Text style={styles.skillVal}>{v}</Text>
          </View>
        ))}
        <TouchableOpacity style={styles.btn} onPress={start}>
          <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  const partHead = (
    <View>
      <Text style={styles.partLine}>{t(lang, 'weeklyPartOf', { i: partNo })} · {partTitle}</Text>
    </View>
  );

  if (phase === 'listen' && listenQ) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {partHead}
        <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: test.listening.length })}</Text>
        <Text style={styles.ask}>{t(lang, 'listenAskHanzi')}</Text>
        <View style={styles.speakRow}>
          <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(listenQ.hanzi)}>
            <Text style={styles.speakText}>{t(lang, 'listen')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.speakBtn} onPress={() => speakSlow(listenQ.hanzi)}>
            <Text style={styles.speakText}>{t(lang, 'listenSlow')}</Text>
          </TouchableOpacity>
        </View>
        {listenQ.options.map((o) => {
          const isPicked = picked === o.id;
          const isAnswer = picked !== null && o.id === listenQ.answerId;
          return (
            <TouchableOpacity
              key={o.id}
              style={[styles.option, isAnswer && styles.optionOk, isPicked && !isAnswer && styles.optionBad]}
              onPress={() => pickListen(o.id)}
            >
              <Text style={styles.optionZh}>{displayHanzi(o.hanzi, script)}</Text>
              <Text style={styles.optionSub}>{o.pinyin}</Text>
            </TouchableOpacity>
          );
        })}
        {picked !== null ? (
          <TouchableOpacity style={styles.btn} onPress={nextListen}>
            <Text style={styles.btnText}>{t(lang, 'nextQuestion')}</Text>
          </TouchableOpacity>
        ) : null}
      </ScrollView>
    );
  }

  if (phase === 'read' && readQ) {
    const w = wordById[readQ.wordId];
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {partHead}
        <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: test.reading.length })}</Text>
        <Text style={styles.ask}>{t(lang, 'quizAskH2M')}</Text>
        <Text style={styles.bigHanzi}>{displayHanzi(readQ.hanzi, script)}</Text>
        <Text style={styles.bigPinyin}>{readQ.pinyin}</Text>
        {readQ.options.map((o) => {
          const ow = wordById[o.id];
          const isPicked = picked === o.id;
          const isAnswer = picked !== null && o.id === readQ.answerId;
          return (
            <TouchableOpacity
              key={o.id}
              style={[styles.option, isAnswer && styles.optionOk, isPicked && !isAnswer && styles.optionBad]}
              onPress={() => pickRead(o.id)}
            >
              <Text style={styles.optionText}>{ow ? meaningOf(ow, lang) : o.meaning}</Text>
            </TouchableOpacity>
          );
        })}
        {picked !== null ? (
          <View>
            {w && w.example ? (
              <Text style={styles.exampleLine}>
                {t(lang, 'examplePrefix')}{displayHanzi(w.example.zh, script)} ({w.example.pinyin})
              </Text>
            ) : null}
            <TouchableOpacity style={styles.btn} onPress={nextRead}>
              <Text style={styles.btnText}>{t(lang, 'nextQuestion')}</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </ScrollView>
    );
  }

  if (phase === 'write' && writeQ) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {partHead}
        <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: test.writing.length })}</Text>
        {writeQ.kind === 'fill' ? (
          <View>
            <Text style={styles.ask}>{t(lang, 'weeklyFillAsk')}</Text>
            <Text style={styles.blankZh}>{displayHanzi(writeQ.zhBlank, script)}</Text>
            <Text style={styles.blankSub}>{writeQ.pinyin}</Text>
            {writeQ.options.map((o) => {
              const ow = wordById[o.id];
              const isPicked = picked === o.id;
              const isAnswer = picked !== null && o.id === writeQ.answerId;
              return (
                <TouchableOpacity
                  key={o.id}
                  style={[styles.option, isAnswer && styles.optionOk, isPicked && !isAnswer && styles.optionBad]}
                  onPress={() => pickFill(o.id)}
                >
                  <Text style={styles.optionZh}>{displayHanzi(o.hanzi, script)}</Text>
                  <Text style={styles.optionSub}>{o.pinyin} · {ow ? meaningOf(ow, lang) : o.meaning}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          <View>
            <Text style={styles.ask}>{t(lang, 'weeklyDictAsk')}</Text>
            <View style={styles.speakRow}>
              <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(writeQ.zh)}>
                <Text style={styles.speakText}>{t(lang, 'listen')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.speakBtn} onPress={() => speakSlow(writeQ.zh)}>
                <Text style={styles.speakText}>{t(lang, 'listenSlow')}</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.input}
              placeholder={t(lang, 'dictationPlaceholder')}
              placeholderTextColor={COLORS.muted}
              value={input}
              onChangeText={setInput}
              editable={picked === null}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {picked === null ? (
              <TouchableOpacity style={styles.btn} onPress={checkDict}>
                <Text style={styles.btnText}>{t(lang, 'dictationCheck')}</Text>
              </TouchableOpacity>
            ) : (
              <View style={[styles.feedback, picked === 'ok' ? styles.feedbackOk : styles.feedbackBad]}>
                <Text style={styles.feedbackTitle}>{picked === 'ok' ? t(lang, 'correct') : t(lang, 'wrongPlain')}</Text>
                <Text style={styles.feedbackZh}>{displayHanzi(writeQ.zh, script)}</Text>
                <Text style={styles.feedbackPinyin}>{writeQ.pinyin}</Text>
              </View>
            )}
          </View>
        )}
        {picked !== null ? (
          <TouchableOpacity style={styles.btn} onPress={nextWrite}>
            <Text style={styles.btnText}>{t(lang, 'nextQuestion')}</Text>
          </TouchableOpacity>
        ) : null}
      </ScrollView>
    );
  }

  if (phase === 'speak' && speakWord) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {partHead}
        <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: test.speaking.length })}</Text>
        <Text style={styles.bigHanzi}>{displayHanzi(speakWord.hanzi, script)}</Text>
        <Text style={styles.bigPinyin}>{speakWord.pinyin}</Text>
        <Text style={styles.meaningLine}>{meaningOf(speakWord, lang)}</Text>
        <View style={styles.speakRow}>
          <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(speakWord.hanzi)}>
            <Text style={styles.speakText}>{t(lang, 'speakListenSample')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.speakBtn} onPress={() => speakSlow(speakWord.hanzi)}>
            <Text style={styles.speakText}>{t(lang, 'listenSlow')}</Text>
          </TouchableOpacity>
        </View>
        {denied ? <Text style={styles.denied}>{t(lang, 'speakMicDenied')}</Text> : null}
        {!recording ? (
          <TouchableOpacity style={[styles.btn, styles.btnRecord]} onPress={startRecording}>
            <Text style={styles.btnText}>{t(lang, 'speakRecord')}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.btn, styles.btnStop]} onPress={stopRecording}>
            <Text style={styles.btnText}>{t(lang, 'speakStop')}</Text>
          </TouchableOpacity>
        )}
        {speakResult ? (
          <View style={styles.speakResultBox}>
            <Text style={styles.speakScore}>{t(lang, 'speakScore', { n: speakResult.score })}</Text>
            <Text style={styles.speakGrade}>{t(lang, SPEAK_GRADE_KEY[speakResult.grade])}</Text>
            <TouchableOpacity style={styles.btn} onPress={nextSpeak}>
              <Text style={styles.btnText}>{index + 1 >= test.speaking.length ? t(lang, 'seeResult') : t(lang, 'nextQuestion')}</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      <Text style={styles.intro}>{t(lang, 'weeklyTestIntro')}</Text>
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
  dueLine: { fontSize: 17, color: COLORS.bad, fontWeight: 'bold', marginBottom: 12 },
  infoCard: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 14,
  },
  infoLine: { fontSize: 15, color: COLORS.text, paddingVertical: 3 },
  partLine: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold', marginBottom: 10 },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  ask: { fontSize: 17, color: COLORS.text, fontWeight: 'bold', marginBottom: 10 },
  bigHanzi: { fontSize: 44, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginVertical: 8 },
  bigPinyin: { fontSize: 20, color: COLORS.accent, textAlign: 'center', marginBottom: 12 },
  meaningLine: { fontSize: 17, color: COLORS.text, textAlign: 'center', marginBottom: 12 },
  blankZh: { fontSize: 26, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginVertical: 8 },
  blankSub: { fontSize: 15, color: COLORS.accent, textAlign: 'center', marginBottom: 12 },
  speakRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  speakBtn: {
    flex: 1, backgroundColor: COLORS.accentSoft, borderRadius: 14, paddingVertical: 11, alignItems: 'center',
  },
  speakText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  option: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 10, marginBottom: 8,
  },
  optionOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optionBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  optionZh: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold' },
  optionSub: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  optionText: { fontSize: 17, color: COLORS.text },
  exampleLine: { fontSize: 15, color: COLORS.muted, marginTop: 8, marginBottom: 4 },
  input: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 13, fontSize: 20, color: COLORS.text, marginBottom: 10,
  },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center', marginTop: 10 },
  btnRecord: { backgroundColor: COLORS.bad },
  btnStop: { backgroundColor: COLORS.brownDark },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  feedback: { borderRadius: 14, borderWidth: 1, padding: 12, marginBottom: 6 },
  feedbackOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  feedbackBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  feedbackTitle: { fontSize: 16, color: COLORS.text, fontWeight: 'bold' },
  feedbackZh: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8 },
  feedbackPinyin: { fontSize: 16, color: COLORS.accent, marginTop: 4 },
  denied: { fontSize: 15, color: COLORS.bad, marginTop: 4, marginBottom: 8, textAlign: 'center' },
  speakResultBox: { alignItems: 'center', marginTop: 10 },
  speakScore: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold' },
  speakGrade: { fontSize: 16, color: COLORS.text, marginTop: 4 },
  bigTitle: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 30 },
  overall: { fontSize: 30, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginVertical: 10 },
  grade: { fontSize: 18, color: COLORS.text, textAlign: 'center', marginBottom: 18 },
  skillRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  skillName: { fontSize: 15, color: COLORS.text, width: 130 },
  barBg: { flex: 1, height: 12, backgroundColor: COLORS.accentSoft, borderRadius: 999, overflow: 'hidden' },
  barFill: { height: 12, backgroundColor: COLORS.accent, borderRadius: 999 },
  skillVal: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold', width: 36, textAlign: 'right' },
});
