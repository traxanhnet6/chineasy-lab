import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { blockById, blockMeaning } from '../data/blocks';
import { ADVANCED_CHARS, componentById, componentMeaning, advancedNote, makeAdvancedGame } from '../data/radicals';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

const GAME_SIZE = 8;
const STRUCTURE_KEY = { 'left-right': 'structureLR', 'top-bottom': 'structureTB', semi: 'structureSemi' };

// Tra một thành phần theo id: ưu tiên thành phần nâng cao, sau đó gạch cơ bản.
function partInfo(id) {
  const comp = componentById(id);
  if (comp) return { char: comp.char, pinyin: comp.pinyin, meaning: (lang) => componentMeaning(comp, lang) };
  const block = blockById(id);
  if (block) return { char: block.char, pinyin: block.pinyin, meaning: (lang) => blockMeaning(block, lang) };
  return { char: id, pinyin: '', meaning: () => '' };
}

// Bộ thủ nâng cao: xem chữ phức tạp + cấu trúc ghép, rồi chơi ghép chữ phức tạp.
export default function RadicalScreen({ lang, script, onAnswer, onBack }) {
  const [mode, setMode] = useState('browse'); // 'browse' | 'game'
  const [pickedChar, setPickedChar] = useState(null);

  const [round, setRound] = useState(0);
  const questions = useMemo(() => makeAdvancedGame(GAME_SIZE), [round]);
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
      <Text style={styles.title}>{t(lang, 'radicalsTitle')}</Text>
    </View>
  );

  const modeBar = (
    <View style={styles.modeBar}>
      <TouchableOpacity style={[styles.modeChip, mode === 'browse' && styles.modeChipOn]} onPress={() => setMode('browse')}>
        <Text style={[styles.modeText, mode === 'browse' && styles.modeTextOn]}>{t(lang, 'radicalsBrowse')}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.modeChip, mode === 'game' && styles.modeChipOn]} onPress={startGame}>
        <Text style={[styles.modeText, mode === 'game' && styles.modeTextOn]}>{t(lang, 'radicalsGame')}</Text>
      </TouchableOpacity>
    </View>
  );

  const partsRow = (parts) => (
    <View style={styles.partsRow}>
      {parts.map((pid, i) => {
        const info = partInfo(pid);
        return (
          <View key={pid + i} style={styles.partBox}>
            <Text style={styles.partChar}>{displayHanzi(info.char, script)}</Text>
            <Text style={styles.partMeaning}>{info.meaning(lang)}</Text>
          </View>
        );
      })}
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
    const item = ADVANCED_CHARS.find((c) => c.id === q.charId);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {modeBar}
        <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
        <View style={styles.card}>
          {partsRow(q.parts)}
          <Text style={styles.structureLine}>{t(lang, STRUCTURE_KEY[q.structure] || 'structureLR')}</Text>
          <Text style={styles.ask}>{t(lang, 'buildAsk')}</Text>
        </View>
        {q.options.map((o) => {
          let st = styles.option;
          if (picked && o.id === q.answerId) st = [styles.option, styles.optionOk];
          else if (picked && o.id === picked) st = [styles.option, styles.optionBad];
          return (
            <TouchableOpacity key={o.id} style={st} onPress={() => pickOption(o.id)}>
              <Text style={styles.optionHanzi}>{displayHanzi(o.char, script)}</Text>
            </TouchableOpacity>
          );
        })}
        {picked ? (
          <View style={[styles.feedback, correct ? styles.feedbackOk : styles.feedbackBad]}>
            <Text style={styles.feedbackTitle}>
              {correct ? t(lang, 'blockCorrect') : t(lang, 'blockWrong', { hanzi: displayHanzi(q.char, script) })}
            </Text>
            <Text style={styles.feedbackNote}>{advancedNote(item, lang)}</Text>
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

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      {modeBar}
      <View style={styles.grid}>
        {ADVANCED_CHARS.map((c) => {
          const on = pickedChar && pickedChar.id === c.id;
          return (
            <TouchableOpacity
              key={c.id}
              style={[styles.charCell, on && styles.charCellOn]}
              onPress={() => setPickedChar(on ? null : c)}
            >
              <Text style={styles.charBig}>{displayHanzi(c.char, script)}</Text>
              <Text style={styles.charPinyin}>{c.pinyin}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {pickedChar ? (
        <View style={styles.detailBox}>
          <TouchableOpacity onPress={() => speakHanzi(pickedChar.char)}>
            <Text style={styles.detailTitle}>
              {displayHanzi(pickedChar.char, script)} <Text style={styles.detailPinyin}>{pickedChar.pinyin} 🔊</Text>
            </Text>
          </TouchableOpacity>
          <Text style={styles.structureLine}>{t(lang, STRUCTURE_KEY[pickedChar.structure] || 'structureLR')}</Text>
          {partsRow(pickedChar.parts)}
          <Text style={styles.detailNote}>{advancedNote(pickedChar, lang)}</Text>
          {!!wordById[pickedChar.wordId] && (
            <Text style={styles.detailWord}>
              {displayHanzi(wordById[pickedChar.wordId].hanzi, script)} ({wordById[pickedChar.wordId].pinyin}) = {meaningOf(wordById[pickedChar.wordId], lang)}
            </Text>
          )}
        </View>
      ) : null}
      <TouchableOpacity style={[styles.btn, styles.playBtn]} onPress={startGame}>
        <Text style={styles.btnText}>{t(lang, 'radicalsGame')}</Text>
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
  charCell: {
    width: '22%', backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1,
    borderColor: COLORS.border, paddingVertical: 12, alignItems: 'center',
  },
  charCellOn: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.brown },
  charBig: { fontSize: 30, color: COLORS.brownDark, fontWeight: 'bold' },
  charPinyin: { fontSize: 12, color: COLORS.accent, marginTop: 4 },
  detailBox: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginTop: 14,
  },
  detailTitle: { fontSize: 26, color: COLORS.brownDark, fontWeight: 'bold' },
  detailPinyin: { fontSize: 15, color: COLORS.accent, fontWeight: 'normal' },
  detailNote: { fontSize: 15, color: COLORS.brown, marginTop: 10, lineHeight: 21 },
  detailWord: { fontSize: 15, color: COLORS.text, marginTop: 6 },
  structureLine: { fontSize: 14, color: COLORS.muted, marginTop: 8, marginBottom: 4 },
  partsRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginTop: 8 },
  partBox: {
    backgroundColor: COLORS.accentSoft, borderRadius: 16, borderWidth: 1, borderColor: COLORS.brown,
    paddingHorizontal: 16, paddingVertical: 10, alignItems: 'center',
  },
  partChar: { fontSize: 34, color: COLORS.brownDark, fontWeight: 'bold' },
  partMeaning: { fontSize: 12, color: COLORS.brown, marginTop: 4 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  playBtn: { marginTop: 16 },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  card: {
    backgroundColor: COLORS.card, borderRadius: 24, borderWidth: 1, borderColor: COLORS.border,
    padding: 20, alignItems: 'center', marginBottom: 14,
  },
  ask: { fontSize: 17, color: COLORS.text, marginTop: 10, fontWeight: 'bold', textAlign: 'center' },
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
