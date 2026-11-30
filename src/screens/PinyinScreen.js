import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  INITIALS, FINALS, TONE_CHART, makePinyinSession, scorePinyin,
  tongueOf, isAspirated, tongueDesc, makeToneQuiz,
} from '../data/pinyin';
import PinyinMouth from '../components/PinyinMouth';
import { playCorrect, playWrong } from '../sound';
import { COLORS } from '../theme';
import { speakHanzi, speakSlow } from '../speech';
import { t } from '../i18n';

// Khóa Pinyin (chặng 0 của lộ trình): bảng thanh mẫu + vận mẫu + thanh điệu (chạm để nghe),
// hoạt hình miệng/lưỡi theo từng âm (uốn lưỡi zh/ch/sh/r, bật hơi p/t/k/q/ch...),
// bài tập nghe âm tiết → chọn Pinyin, nghe → chọn thanh điệu.
export default function PinyinScreen({ lang, onSession, onBack }) {
  const [tab, setTab] = useState('chart'); // 'chart' | 'mouth' | 'quiz' | 'tone'
  const [selected, setSelected] = useState(INITIALS[14]); // zh — âm uốn lưỡi đặc trưng
  const [round, setRound] = useState(0);
  const questions = useMemo(() => (tab === 'tone' ? makeToneQuiz(10) : makePinyinSession(10)), [round, tab]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);

  const q = questions[index];
  const qHanzi = q && q.hanzi;
  useEffect(() => {
    if ((tab === 'quiz' || tab === 'tone') && qHanzi && !picked && !done) speakHanzi(qHanzi);
  }, [tab, index, round, qHanzi, picked, done]);

  const pick = (value) => {
    if (picked !== null && picked !== undefined) return;
    setPicked(value);
    if (q) { if (value === q.answer) playCorrect(); else playWrong(); }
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

  const restart = () => {
    setRound((r) => r + 1);
    setIndex(0);
    setAnswers([]);
    setPicked(null);
    setDone(false);
  };

  const header = (
    <View>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'pinyinTitle')}</Text>
      </View>
      <View style={styles.modeBar}>
        <TouchableOpacity
          style={[styles.modeChip, tab === 'chart' && styles.modeChipOn]}
          onPress={() => setTab('chart')}
        >
          <Text style={[styles.modeText, tab === 'chart' && styles.modeTextOn]}>{t(lang, 'pinyinTabChart')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeChip, tab === 'mouth' && styles.modeChipOn]}
          onPress={() => setTab('mouth')}
        >
          <Text style={[styles.modeText, tab === 'mouth' && styles.modeTextOn]}>{t(lang, 'pinyinTabMouth')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeChip, tab === 'quiz' && styles.modeChipOn]}
          onPress={() => { setTab('quiz'); restart(); }}
        >
          <Text style={[styles.modeText, tab === 'quiz' && styles.modeTextOn]}>{t(lang, 'pinyinTabQuiz')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeChip, tab === 'tone' && styles.modeChipOn]}
          onPress={() => { setTab('tone'); restart(); }}
        >
          <Text style={[styles.modeText, tab === 'tone' && styles.modeTextOn]}>{t(lang, 'pinyinTabTone')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (tab === 'mouth') {
    const tongue = tongueOf(selected.pinyin);
    const aspirated = isAspirated(selected.pinyin);
    const chip = (it) => (
      <TouchableOpacity
        key={it.pinyin}
        style={[styles.soundChip, selected.pinyin === it.pinyin && styles.soundChipOn]}
        onPress={() => { setSelected(it); speakHanzi(it.hanzi); }}
      >
        <Text style={[styles.soundChipText, selected.pinyin === it.pinyin && styles.soundChipTextOn]}>{it.pinyin}</Text>
      </TouchableOpacity>
    );
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {header}
        <Text style={styles.intro}>{t(lang, 'pinyinMouthHint')}</Text>
        <View style={styles.mouthCard}>
          <PinyinMouth tongue={tongue} aspirated={aspirated} />
          <Text style={styles.mouthLetter}>{selected.pinyin} · {selected.example} · {selected.hanzi}</Text>
          <Text style={styles.mouthAsp}>{aspirated ? t(lang, 'pinyinAspirated') : t(lang, 'pinyinNotAspirated')}</Text>
          <Text style={styles.mouthDesc}>{tongueDesc(tongue, lang)}</Text>
          <Text style={styles.mouthDesc}>{lang === 'en' ? selected.en : selected.vi}</Text>
          <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={() => speakHanzi(selected.hanzi)}>
            <Text style={styles.btnText}>{t(lang, 'listenPronunciation')}</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.sectionTitle}>{t(lang, 'pinyinInitials')}</Text>
        <View style={styles.chipWrap}>{INITIALS.map(chip)}</View>
        <Text style={styles.sectionTitle}>{t(lang, 'pinyinFinals')}</Text>
        <View style={styles.chipWrap}>{FINALS.map(chip)}</View>
      </ScrollView>
    );
  }

  if (tab === 'chart') {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {header}
        <Text style={styles.intro}>{t(lang, 'pinyinIntro')}</Text>
        <Text style={styles.sectionTitle}>{t(lang, 'pinyinTones')}</Text>
        <View style={styles.toneRow}>
          {TONE_CHART.map((tc) => (
            <TouchableOpacity key={tc.tone} style={styles.toneCard} onPress={() => speakHanzi(tc.hanzi)}>
              <Text style={styles.tonePinyin}>{tc.pinyin}</Text>
              <Text style={styles.toneHanzi}>{tc.hanzi}</Text>
              <Text style={styles.toneMeaning}>{lang === 'en' ? tc.en : tc.vi}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.sectionTitle}>{t(lang, 'pinyinInitials')}</Text>
        {INITIALS.map((it) => (
          <TouchableOpacity key={it.pinyin} style={styles.row} onPress={() => speakHanzi(it.hanzi)}>
            <Text style={styles.rowPinyin}>{it.pinyin}</Text>
            <View style={styles.rowMid}>
              <Text style={styles.rowExample}>{it.example} · {it.hanzi}</Text>
              <Text style={styles.rowDesc}>{lang === 'en' ? it.en : it.vi}</Text>
            </View>
            <Text style={styles.speakText}>🔊</Text>
          </TouchableOpacity>
        ))}
        <Text style={styles.sectionTitle}>{t(lang, 'pinyinFinals')}</Text>
        {FINALS.map((it) => (
          <TouchableOpacity key={it.pinyin} style={styles.row} onPress={() => speakHanzi(it.hanzi)}>
            <Text style={styles.rowPinyin}>{it.pinyin}</Text>
            <View style={styles.rowMid}>
              <Text style={styles.rowExample}>{it.example} · {it.hanzi}</Text>
              <Text style={styles.rowDesc}>{lang === 'en' ? it.en : it.vi}</Text>
            </View>
            <Text style={styles.speakText}>🔊</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  if (done) {
    const result = scorePinyin(questions, answers);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {header}
        <View style={styles.doneBox}>
          <Text style={styles.resultText}>{t(lang, 'toneResult', { correct: result.correct, total: result.total })}</Text>
          <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={restart}>
            <Text style={styles.btnText}>{t(lang, 'toneAgain')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  if (!q) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {header}
        <Text style={styles.intro}>{t(lang, 'toneEmpty')}</Text>
      </ScrollView>
    );
  }

  const answered = picked !== null && picked !== undefined;
  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {header}
      <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
      <View style={styles.questionCard}>
        <Text style={styles.ask}>{tab === 'tone' ? t(lang, 'pinyinToneAsk') : t(lang, 'pinyinAsk')}</Text>
        <View style={styles.listenRow}>
          <TouchableOpacity style={styles.listenBtn} onPress={() => speakHanzi(q.hanzi)}>
            <Text style={styles.listenText}>{t(lang, 'listenPronunciation')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.listenBtn} onPress={() => speakSlow(q.hanzi)}>
            <Text style={styles.listenText}>🐢 {t(lang, 'listenSlow')}</Text>
          </TouchableOpacity>
        </View>
        {answered ? <Text style={styles.revealHanzi}>{q.hanzi}</Text> : null}
      </View>
      {q.options.map((opt) => (
        <TouchableOpacity
          key={String(opt)}
          style={[styles.optBtn, answered && opt === q.answer && styles.optRight, answered && picked === opt && opt !== q.answer && styles.optWrong]}
          onPress={() => pick(opt)}
        >
          <Text style={styles.optText}>{tab === 'tone' ? (opt === 0 ? t(lang, 'pinyinToneLight') : String(opt)) : opt}</Text>
        </TouchableOpacity>
      ))}
      {answered ? (
        <View>
          <Text style={picked === q.answer ? styles.feedbackOk : styles.feedbackBad}>
            {picked === q.answer ? t(lang, 'correct') : t(lang, 'wrong')}
          </Text>
          <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={next}>
            <Text style={styles.btnText}>{index + 1 >= questions.length ? t(lang, 'seeResult') : t(lang, 'nextQuestion')}</Text>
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
  intro: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginBottom: 12 },
  modeBar: { flexDirection: 'row', marginBottom: 12 },
  modeChip: {
    borderWidth: 1, borderColor: COLORS.border, borderRadius: 16,
    paddingHorizontal: 12, paddingVertical: 7, marginRight: 8, backgroundColor: COLORS.card,
  },
  modeChipOn: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.brown },
  modeText: { fontSize: 14, color: COLORS.muted },
  modeTextOn: { color: COLORS.brown, fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 10, marginBottom: 8 },
  toneRow: { flexDirection: 'row', flexWrap: 'wrap' },
  toneCard: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 10, marginRight: 8, marginBottom: 8, alignItems: 'center', minWidth: 62,
  },
  tonePinyin: { fontSize: 17, color: COLORS.accent, fontWeight: 'bold' },
  toneHanzi: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 2 },
  toneMeaning: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
  row: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 12, marginBottom: 8,
  },
  rowPinyin: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold', width: 52 },
  rowMid: { flex: 1 },
  rowExample: { fontSize: 16, color: COLORS.text, fontWeight: 'bold' },
  rowDesc: { fontSize: 13, color: COLORS.muted, marginTop: 2 },
  speakText: { fontSize: 18 },
  counter: { fontSize: 14, color: COLORS.muted, marginBottom: 8 },
  questionCard: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    alignItems: 'center', padding: 16, marginBottom: 14,
  },
  ask: { fontSize: 16, color: COLORS.text, fontWeight: 'bold', textAlign: 'center' },
  listenRow: { flexDirection: 'row', marginTop: 12 },
  listenBtn: {
    backgroundColor: COLORS.accentSoft, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 9, marginHorizontal: 5,
  },
  listenText: { fontSize: 15, color: COLORS.brownDark, fontWeight: 'bold' },
  revealHanzi: { fontSize: 36, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 12 },
  optBtn: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingVertical: 13, paddingHorizontal: 14, marginBottom: 10, alignItems: 'center',
  },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FBE7E5', borderColor: COLORS.bad },
  optText: { fontSize: 18, color: COLORS.text, fontWeight: 'bold' },
  feedbackOk: { fontSize: 16, color: COLORS.ok, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  feedbackBad: { fontSize: 16, color: COLORS.bad, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  doneBox: { alignItems: 'center', marginTop: 10 },
  resultText: { fontSize: 21, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginBottom: 14 },
  btn: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 8,
  },
  btnMain: { backgroundColor: COLORS.brown, borderColor: COLORS.brown, paddingHorizontal: 18 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  mouthCard: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    alignItems: 'center', padding: 16, marginBottom: 14,
  },
  mouthLetter: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8 },
  mouthAsp: { fontSize: 15, color: COLORS.accent, fontWeight: 'bold', marginTop: 4 },
  mouthDesc: { fontSize: 14, color: COLORS.text, lineHeight: 21, textAlign: 'center', marginTop: 8 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  soundChip: {
    backgroundColor: COLORS.card, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 13, paddingVertical: 8, marginRight: 8, marginBottom: 8,
  },
  soundChipOn: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.brown },
  soundChipText: { fontSize: 16, color: COLORS.text, fontWeight: 'bold' },
  soundChipTextOn: { color: COLORS.brown },
});
