import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { BLOCKS, COMPOUNDS, blockById, blockMeaning, compoundNote, makeBlockGame } from '../data/blocks';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

const GAME_SIZE = 8;

// Gạch xây chữ: (1) xem các gạch (bộ thủ) + từ chứa gạch đó; (2) trò chơi ghép chữ.
export default function BlocksScreen({ lang, script, onAnswer, onBack }) {
  const [mode, setMode] = useState('browse'); // 'browse' | 'game'
  const [pickedBlock, setPickedBlock] = useState(null);

  // Trạng thái trò chơi ghép chữ
  const [round, setRound] = useState(0);
  const questions = useMemo(() => makeBlockGame(GAME_SIZE), [round]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(false);

  const q = questions[index];

  const startGame = () => {
    setMode('game');
    setRound((r) => r + 1);
    setIndex(0);
    setAnswers([]);
    setPicked(null);
    setDone(false);
  };

  const pickOption = (id) => {
    if (picked) return;
    setPicked(id);
    if (q && onAnswer) onAnswer(q.wordId, id === q.answerId);
  };

  const next = () => {
    const all = answers.concat([picked]);
    if (index + 1 >= questions.length) {
      setAnswers(all);
      setDone(true);
    } else {
      setAnswers(all);
      setIndex(index + 1);
      setPicked(null);
    }
  };

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'blocksTitle')}</Text>
    </View>
  );

  const modeBar = (
    <View style={styles.modeBar}>
      <TouchableOpacity
        style={[styles.modeChip, mode === 'browse' && styles.modeChipOn]}
        onPress={() => setMode('browse')}
      >
        <Text style={[styles.modeText, mode === 'browse' && styles.modeTextOn]}>{t(lang, 'blocksBrowse')}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.modeChip, mode === 'game' && styles.modeChipOn]}
        onPress={startGame}
      >
        <Text style={[styles.modeText, mode === 'game' && styles.modeTextOn]}>{t(lang, 'blocksGame')}</Text>
      </TouchableOpacity>
    </View>
  );

  if (mode === 'game') {
    if (done) {
      const correct = questions.filter((qq, i) => answers[i] === qq.answerId).length;
      return (
        <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
          {head}
          {modeBar}
          <Text style={styles.bigTitle}>{t(lang, 'result')}</Text>
          <Text style={styles.score}>{t(lang, 'blockScore', { correct, total: questions.length })}</Text>
          <TouchableOpacity style={styles.btn} onPress={startGame}>
            <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
          </TouchableOpacity>
        </ScrollView>
      );
    }
    if (!q) return null;
    const correct = picked && picked === q.answerId;
    const compObj = COMPOUNDS.find((c) => c.id === q.compoundId) || { noteVi: '', noteEn: '' };
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {modeBar}
        <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
        <View style={styles.card}>
          <View style={styles.partsRow}>
            {q.parts.map((pid, i) => {
              const b = blockById(pid);
              return (
                <View key={pid + i} style={styles.partBox}>
                  <Text style={styles.partChar}>{b ? displayHanzi(b.char, script) : pid}</Text>
                  <Text style={styles.partMeaning}>{b ? blockMeaning(b, lang) : ''}</Text>
                </View>
              );
            })}
          </View>
          <Text style={styles.ask}>{t(lang, 'buildAsk')}</Text>
        </View>
        {q.options.map((o) => {
          let st = styles.option;
          if (picked && o.id === q.answerId) st = [styles.option, styles.optionOk];
          else if (picked && o.id === picked) st = [styles.option, styles.optionBad];
          return (
            <TouchableOpacity key={o.id} style={st} onPress={() => pickOption(o.id)}>
              <Text style={styles.optionHanzi}>{displayHanzi(o.hanzi, script)}</Text>
            </TouchableOpacity>
          );
        })}
        {picked ? (
          <View style={[styles.feedback, correct ? styles.feedbackOk : styles.feedbackBad]}>
            <Text style={styles.feedbackTitle}>
              {correct ? t(lang, 'blockCorrect') : t(lang, 'blockWrong', { hanzi: displayHanzi(q.hanzi, script) })}
            </Text>
            <Text style={styles.feedbackNote}>{compoundNote(compObj, lang)}</Text>
            {!!wordById[q.wordId] && (
              <Text style={styles.feedbackWord}>
                {displayHanzi(wordById[q.wordId].hanzi, script)} ({wordById[q.wordId].pinyin}) = {meaningOf(wordById[q.wordId], lang)}
              </Text>
            )}
          </View>
        ) : null}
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

  // Chế độ xem gạch
  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      {modeBar}
      <View style={styles.grid}>
        {BLOCKS.map((b) => {
          const on = pickedBlock && pickedBlock.id === b.id;
          return (
            <TouchableOpacity
              key={b.id}
              style={[styles.blockCell, on && styles.blockCellOn]}
              onPress={() => setPickedBlock(on ? null : b)}
            >
              <Text style={styles.blockChar}>{displayHanzi(b.char, script)}</Text>
              <Text style={styles.blockMeaning}>{blockMeaning(b, lang)}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {pickedBlock ? (
        <View style={styles.detailBox}>
          <Text style={styles.detailTitle}>
            {displayHanzi(pickedBlock.char, script)} <Text style={styles.detailPinyin}>{pickedBlock.pinyin}</Text>
            {'  '}{blockMeaning(pickedBlock, lang)}
          </Text>
          <Text style={styles.detailSub}>{t(lang, 'blockWordsTitle', { n: pickedBlock.wordIds.length })}</Text>
          {pickedBlock.wordIds.map((id) => {
            const w = wordById[id];
            if (!w) return null;
            return (
              <TouchableOpacity key={id} style={styles.wordRow} onPress={() => speakHanzi(w.hanzi)}>
                <Illustration icon={w.icon} size={44} />
                <View style={styles.wordMid}>
                  <Text style={styles.wordHanzi}>
                    {displayHanzi(w.hanzi, script)} <Text style={styles.wordPinyin}>{w.pinyin}</Text>
                  </Text>
                  <Text style={styles.wordMeaning}>{meaningOf(w, lang)}</Text>
                </View>
                <Text style={styles.wordListen}>🔊</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ) : null}
      <TouchableOpacity style={[styles.btn, styles.playBtn]} onPress={startGame}>
        <Text style={styles.btnText}>{t(lang, 'playBlockGame')}</Text>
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
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  blockCell: {
    width: '22%', backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1,
    borderColor: COLORS.border, paddingVertical: 12, alignItems: 'center',
  },
  blockCellOn: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.brown },
  blockChar: { fontSize: 30, color: COLORS.brownDark, fontWeight: 'bold' },
  blockMeaning: { fontSize: 11, color: COLORS.muted, marginTop: 4, textAlign: 'center', paddingHorizontal: 2 },
  detailBox: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginTop: 14,
  },
  detailTitle: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  detailPinyin: { fontSize: 15, color: COLORS.accent, fontWeight: 'normal' },
  detailSub: { fontSize: 14, color: COLORS.muted, marginTop: 6, marginBottom: 6 },
  wordRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 8,
    borderTopWidth: 1, borderTopColor: COLORS.border,
  },
  wordMid: { flex: 1, marginLeft: 10 },
  wordHanzi: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold' },
  wordPinyin: { fontSize: 13, color: COLORS.accent, fontWeight: 'normal' },
  wordMeaning: { fontSize: 14, color: COLORS.text, marginTop: 2 },
  wordListen: { fontSize: 18 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  playBtn: { marginTop: 16 },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  card: {
    backgroundColor: COLORS.card, borderRadius: 24, borderWidth: 1, borderColor: COLORS.border,
    padding: 20, alignItems: 'center', marginBottom: 14,
  },
  partsRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap', justifyContent: 'center' },
  partBox: {
    backgroundColor: COLORS.accentSoft, borderRadius: 16, borderWidth: 1, borderColor: COLORS.brown,
    paddingHorizontal: 16, paddingVertical: 10, alignItems: 'center',
  },
  partChar: { fontSize: 34, color: COLORS.brownDark, fontWeight: 'bold' },
  partMeaning: { fontSize: 12, color: COLORS.brown, marginTop: 4 },
  ask: { fontSize: 17, color: COLORS.text, marginTop: 16, fontWeight: 'bold', textAlign: 'center' },
  option: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 10, alignItems: 'center',
  },
  optionOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optionBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  optionHanzi: { fontSize: 30, color: COLORS.brownDark, fontWeight: 'bold' },
  feedback: { borderRadius: 14, borderWidth: 1, padding: 12, marginBottom: 12 },
  feedbackOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  feedbackBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  feedbackTitle: { fontSize: 16, color: COLORS.text, fontWeight: 'bold' },
  feedbackNote: { fontSize: 15, color: COLORS.brown, marginTop: 6, lineHeight: 21 },
  feedbackWord: { fontSize: 15, color: COLORS.text, marginTop: 6 },
  bigTitle: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 40 },
  score: { fontSize: 30, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginVertical: 16 },
});
