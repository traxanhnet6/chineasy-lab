import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { makeFillWordSession, checkFillWordChoice, checkFillWordTyping } from '../data/fillword';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';

const SESSION_COUNT = 8;

// Bài tập "Nhập từ bị thiếu" — mới v1.34: nghe câu (TTS zh-CN), điền từ còn thiếu
// bằng cách chọn chữ Hán hoặc gõ pinyin. Kết quả đưa vào SRS qua onAnswer.
export default function FillWordScreen({ lang, script, onAnswer, onSession, onBack }) {
  const [mode, setMode] = useState('choice'); // choice | typing
  const [questions, setQuestions] = useState(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState(null); // true | false | null
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [sessionRecorded, setSessionRecorded] = useState(false);

  const head = (title, backFn) => (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={backFn}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
    </View>
  );

  const start = () => {
    setQuestions(makeFillWordSession(SESSION_COUNT));
    setIndex(0);
    setPicked(null);
    setTyped('');
    setChecked(null);
    setCorrectCount(0);
    setFinished(false);
    setSessionRecorded(false);
  };

  const answer = (correct, wordId) => {
    if (checked != null) return;
    setChecked(correct);
    if (correct) setCorrectCount((c) => c + 1);
    if (onAnswer) onAnswer(wordId, correct);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      if (!sessionRecorded) {
        setSessionRecorded(true);
        if (onSession) onSession();
      }
    } else {
      setIndex(index + 1);
      setPicked(null);
      setTyped('');
      setChecked(null);
    }
  };

  if (!questions) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head(t(lang, 'fillWordTitle'), onBack)}
        <Text style={styles.intro}>{t(lang, 'fillWordIntro')}</Text>
        <Text style={styles.sectionTitle}>{t(lang, 'fillWordMode')}</Text>
        <TouchableOpacity style={[styles.modeBtn, mode === 'choice' && styles.modeOn]} onPress={() => setMode('choice')}>
          <Text style={styles.modeText}>{t(lang, 'fillWordModeChoice')}</Text>
          <Text style={styles.modeDesc}>{t(lang, 'fillWordModeChoiceDesc')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.modeBtn, mode === 'typing' && styles.modeOn]} onPress={() => setMode('typing')}>
          <Text style={styles.modeText}>{t(lang, 'fillWordModeTyping')}</Text>
          <Text style={styles.modeDesc}>{t(lang, 'fillWordModeTypingDesc')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.mainBtn} onPress={start}>
          <Text style={styles.mainBtnText}>{t(lang, 'fillWordStart')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (finished) {
    const total = questions.length;
    const pct = total ? Math.round((correctCount / total) * 100) : 0;
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head(t(lang, 'fillWordTitle'), onBack)}
        <View style={styles.doneBox}>
          <Text style={styles.doneScore}>{correctCount}/{total}</Text>
          <Text style={styles.donePct}>{pct}%</Text>
          <Text style={styles.doneMsg}>{t(lang, pct >= 50 ? 'readerGreat' : 'readerTryAgain')}</Text>
        </View>
        <TouchableOpacity style={styles.mainBtn} onPress={start}>
          <Text style={styles.mainBtnText}>{t(lang, 'fillWordAgain')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.ghostBtn} onPress={onBack}>
          <Text style={styles.ghostBtnText}>{t(lang, 'back')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  const q = questions[index];
  const trans = lang === 'en' ? q.en : q.vi;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head(t(lang, 'fillWordTitle'), onBack)}
      <Text style={styles.counter}>{t(lang, 'fillWordCounter', { n: index + 1, total: questions.length })}</Text>
      <View style={styles.qBox}>
        <View style={styles.qHead}>
          <Text style={styles.qZh}>{displayHanzi(q.blankZh, script)}</Text>
          <TouchableOpacity style={styles.listenBtn} onPress={() => speakHanzi(q.zh)}>
            <Text style={styles.listenText}>🔊</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.qPinyin}>{q.pinyin}</Text>
        {trans ? <Text style={styles.qTrans}>{trans}</Text> : null}
      </View>

      {mode === 'choice' ? (
        <View>
          {q.options.map((opt) => {
            const isPicked = picked === opt.wordId;
            const isRight = opt.wordId === q.answerWordId;
            const show = checked != null && (isPicked || isRight);
            return (
              <TouchableOpacity
                key={opt.wordId}
                style={[styles.optBtn, show && (isRight ? styles.optOk : styles.optBad)]}
                onPress={() => { setPicked(opt.wordId); answer(checkFillWordChoice(q, opt.wordId), q.answerWordId); }}
              >
                <Text style={styles.optHanzi}>{displayHanzi(opt.hanzi, script)}</Text>
                <Text style={styles.optPinyin}>{opt.pinyin}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ) : (
        <View>
          <TextInput
            style={styles.input}
            value={typed}
            onChangeText={setTyped}
            placeholder={t(lang, 'fillWordTypeHere')}
            placeholderTextColor={COLORS.muted}
            autoCapitalize="none"
            autoCorrect={false}
            editable={checked == null}
          />
          {checked == null ? (
            <TouchableOpacity
              style={styles.mainBtn}
              onPress={() => answer(checkFillWordTyping(q, typed), q.answerWordId)}
            >
              <Text style={styles.mainBtnText}>{t(lang, 'fillWordCheck')}</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      )}

      {checked != null ? (
        <View style={[styles.feedbackBox, checked ? styles.feedbackOk : styles.feedbackBad]}>
          <Text style={styles.feedbackText}>
            {checked ? '✓ ' + t(lang, 'fillWordCorrect') : '✗ ' + t(lang, 'fillWordWrong', { w: displayHanzi(q.answerHanzi, script), p: q.answerPinyin })}
          </Text>
          <Text style={styles.feedbackZh}>{displayHanzi(q.zh, script)}</Text>
          <TouchableOpacity style={styles.mainBtn} onPress={next}>
            <Text style={styles.mainBtnText}>{t(lang, index + 1 >= questions.length ? 'fillWordFinish' : 'fillWordNext')}</Text>
          </TouchableOpacity>
        </View>
      ) : null}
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
  intro: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginBottom: 14 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginBottom: 10 },
  modeBtn: { backgroundColor: COLORS.card, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  modeOn: { borderColor: COLORS.accent, borderWidth: 2 },
  modeText: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  modeDesc: { color: COLORS.muted, fontSize: 13, marginTop: 3 },
  counter: { color: COLORS.muted, fontSize: 14, fontWeight: '700', marginBottom: 10 },
  qBox: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 14, borderWidth: 1, borderColor: COLORS.border },
  qHead: { flexDirection: 'row', alignItems: 'flex-start' },
  qZh: { flex: 1, fontSize: 24, fontWeight: '800', color: COLORS.text, lineHeight: 34 },
  listenBtn: { paddingLeft: 10, paddingTop: 4 },
  listenText: { fontSize: 22 },
  qPinyin: { color: COLORS.accent, fontSize: 15, fontWeight: '600', marginTop: 6 },
  qTrans: { color: COLORS.muted, fontSize: 15, marginTop: 4 },
  optBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 14, marginBottom: 10 },
  optOk: { backgroundColor: '#E4F5E9', borderColor: COLORS.ok },
  optBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  optHanzi: { fontSize: 20, fontWeight: '800', color: COLORS.text },
  optPinyin: { color: COLORS.muted, fontSize: 14, marginLeft: 10 },
  input: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingVertical: 13, paddingHorizontal: 14, fontSize: 17, color: COLORS.text, marginBottom: 6 },
  mainBtn: { backgroundColor: COLORS.accent, borderRadius: 12, paddingVertical: 13, alignItems: 'center', marginTop: 8 },
  mainBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  ghostBtn: { borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 10, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.card },
  ghostBtnText: { color: COLORS.text, fontWeight: '700', fontSize: 15 },
  feedbackBox: { borderRadius: 14, padding: 14, marginTop: 6, borderWidth: 1 },
  feedbackOk: { backgroundColor: '#E4F5E9', borderColor: COLORS.ok },
  feedbackBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  feedbackText: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  feedbackZh: { fontSize: 17, color: COLORS.text, marginTop: 6 },
  doneBox: { backgroundColor: COLORS.card, borderRadius: 16, padding: 24, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, marginBottom: 8 },
  doneScore: { fontSize: 40, fontWeight: '800', color: COLORS.brown },
  donePct: { fontSize: 20, fontWeight: '700', color: COLORS.accent, marginTop: 2 },
  doneMsg: { fontSize: 15, color: COLORS.muted, marginTop: 8, textAlign: 'center' },
});
