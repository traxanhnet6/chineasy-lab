import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB, TOPICS } from '../data/vocab';
import { cardDeck, logicLines, advancedParts, advancedStructure, charLogicForWord } from '../data/charcard';
import { todayStr } from '../data/srs';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import SpeakPractice from '../components/SpeakPractice';
import { speakHanzi, speakSlow, speakSyllables } from '../speech';
import { t, meaningOf, hintOf, exampleOf, topicName } from '../i18n';
import { displayHanzi } from '../data/script';

// Thẻ chữ kiểu video: chữ lớn + hình tượng hình + khối "logic của chữ"
// (thành phần cấu tạo + cách ghép) + nghe + luyện nói ngay trên thẻ.
export default function CharCardScreen({ lang, script, learned, srs, onToggleLearned, onAnswer, onBack }) {
  const [mode, setMode] = useState('learned');
  const [index, setIndex] = useState(0);
  const deck = useMemo(() => cardDeck(VOCAB, learned, mode, srs, todayStr()), [learned, mode, srs]);
  const word = deck.length > 0 ? deck[index % deck.length] : null;

  const pickMode = (m) => { setMode(m); setIndex(0); };
  const go = (d) => { if (deck.length > 0) setIndex((i) => (i + d + deck.length) % deck.length); };

  const logic = word ? charLogicForWord(word) : { hasLogic: false };
  const lines = word ? logicLines(word, lang) : [];
  const parts = word ? advancedParts(word, lang) : [];
  const structure = word ? advancedStructure(word) : null;
  const ex = word ? exampleOf(word, lang) : { zh: '', text: '' };
  const structKey = structure === 'left-right' ? 'ccStructLeftRight'
    : structure === 'top-bottom' ? 'ccStructTopBottom'
    : structure === 'semi' ? 'ccStructSemi' : null;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'ccTitle')}</Text>
      </View>

      <View style={styles.chipsRow}>
        <TouchableOpacity
          style={[styles.chip, mode === 'learned' && styles.chipActive]}
          onPress={() => pickMode('learned')}
        >
          <Text style={[styles.chipText, mode === 'learned' && styles.chipTextActive]}>{t(lang, 'ccLearnedDeck')}</Text>
        </TouchableOpacity>
        {TOPICS.map((tp) => (
          <TouchableOpacity
            key={tp.id}
            style={[styles.chip, mode === tp.id && styles.chipActive]}
            onPress={() => pickMode(tp.id)}
          >
            <Text style={[styles.chipText, mode === tp.id && styles.chipTextActive]}>{topicName(tp.id, lang)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {!word ? (
        <Text style={styles.empty}>{t(lang, 'emptyGroup')}</Text>
      ) : (
        <View>
          <Text style={styles.counter}>{t(lang, 'ccDeckCount', { i: (index % deck.length) + 1, n: deck.length })}</Text>
          <View style={styles.card}>
            <Illustration icon={word.icon} size={170} />
            <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
            <Text style={styles.pinyin}>{word.pinyin}</Text>
            <Text style={styles.meaning}>{meaningOf(word, lang)}</Text>
            {!!hintOf(word, lang) && <Text style={styles.mnemonic}>💡 {hintOf(word, lang)}</Text>}
            <View style={styles.rowBtns}>
              <TouchableOpacity style={styles.smallBtn} onPress={() => speakHanzi(word.hanzi)}>
                <Text style={styles.smallBtnText}>{t(lang, 'listen')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.smallBtn} onPress={() => speakSlow(word.hanzi)}>
                <Text style={styles.smallBtnText}>{t(lang, 'listenSlow')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.smallBtn} onPress={() => speakSyllables(word.hanzi)}>
                <Text style={styles.smallBtnText}>{t(lang, 'syllableSlow')}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.logicBox}>
            <Text style={styles.logicTitle}>{t(lang, 'ccLogicTitle')}</Text>
            {parts.length > 0 ? (
              <Text style={styles.partsLine}>
                {t(lang, 'ccPartsLabel')} {parts.map((p) => displayHanzi(p.char, script) + ' ' + p.pinyin + ' (' + p.meaning + ')').join(' + ')}
                {structKey ? ' · ' + t(lang, structKey) : ''}
              </Text>
            ) : null}
            {logic.hasLogic ? (
              lines.map((line, i) => <Text key={i} style={styles.logicLine}>• {line}</Text>)
            ) : (
              <Text style={styles.logicLine}>{t(lang, 'ccLogicEmpty')}</Text>
            )}
          </View>

          {!!word.example && !!word.example.zh && (
            <View style={styles.exampleBox}>
              <Text style={styles.exampleLabel}>{t(lang, 'exampleLabel')}</Text>
              <Text style={styles.exampleZh}>{displayHanzi(word.example.zh, script)}</Text>
              <Text style={styles.examplePinyin}>{word.example.pinyin}</Text>
              <Text style={styles.exampleVi}>{ex.text}</Text>
              <TouchableOpacity style={styles.smallBtn} onPress={() => speakHanzi(word.example.zh)}>
                <Text style={styles.smallBtnText}>{t(lang, 'listenExample')}</Text>
              </TouchableOpacity>
            </View>
          )}

          <SpeakPractice
            hanzi={word.hanzi}
            pinyin={word.pinyin}
            lang={lang}
            onScore={(score) => { if (onAnswer) onAnswer(word.id, score >= 50); }}
          />

          <View style={styles.navRow}>
            <TouchableOpacity style={styles.navBtn} onPress={() => go(-1)}>
              <Text style={styles.navText}>{t(lang, 'prev')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.navBtn, learned && learned[word.id] ? styles.navOk : styles.navGhost]}
              onPress={() => onToggleLearned && onToggleLearned(word.id)}
            >
              <Text style={styles.navText}>{learned && learned[word.id] ? t(lang, 'learned') : t(lang, 'markLearned')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.navBtn} onPress={() => go(1)}>
              <Text style={styles.navText}>{t(lang, 'next')}</Text>
            </TouchableOpacity>
          </View>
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
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  chip: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  chipActive: { backgroundColor: COLORS.brown, borderColor: COLORS.brownDark },
  chipText: { fontSize: 14, color: COLORS.text },
  chipTextActive: { color: '#FFFFFF', fontWeight: 'bold' },
  empty: { fontSize: 16, color: COLORS.text, marginVertical: 24, textAlign: 'center' },
  counter: { fontSize: 14, color: COLORS.muted, textAlign: 'center', marginBottom: 8 },
  card: { backgroundColor: COLORS.card, borderRadius: 24, borderWidth: 1, borderColor: COLORS.border, padding: 22, alignItems: 'center' },
  hanzi: { fontSize: 72, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 10 },
  pinyin: { fontSize: 24, color: COLORS.accent, marginTop: 6 },
  meaning: { fontSize: 21, color: COLORS.text, marginTop: 4 },
  mnemonic: { fontSize: 15, color: COLORS.brown, marginTop: 10, textAlign: 'center', lineHeight: 21 },
  rowBtns: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 14 },
  smallBtn: { backgroundColor: COLORS.accentSoft, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  smallBtnText: { fontSize: 14, color: COLORS.brownDark, fontWeight: 'bold' },
  logicBox: { backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginTop: 14 },
  logicTitle: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 6 },
  partsLine: { fontSize: 15, color: COLORS.brown, lineHeight: 22, marginBottom: 6 },
  logicLine: { fontSize: 14, color: COLORS.text, lineHeight: 21, marginTop: 3 },
  exampleBox: { backgroundColor: COLORS.accentSoft, borderRadius: 14, padding: 14, marginTop: 14 },
  exampleLabel: { fontSize: 13, color: COLORS.brown, fontWeight: 'bold' },
  exampleZh: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 4 },
  examplePinyin: { fontSize: 14, color: COLORS.accent, marginTop: 2 },
  exampleVi: { fontSize: 15, color: COLORS.text, marginTop: 2, marginBottom: 10 },
  navRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  navBtn: { flex: 1, backgroundColor: COLORS.brown, borderRadius: 14, paddingVertical: 13, alignItems: 'center' },
  navOk: { backgroundColor: COLORS.ok },
  navGhost: { backgroundColor: COLORS.muted },
  navText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
});
