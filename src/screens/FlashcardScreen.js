import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi, speakSlow, speakSyllables } from '../speech';
import { shuffleWords } from '../data/quiz';
import { wordSyllables } from '../data/extra';
import { t, meaningOf, exampleOf, hintOf } from '../i18n';
import { displayHanzi } from '../data/script';

export default function FlashcardScreen({ words, learned, lang, script, onToggleLearned, onClose }) {
  const [deck, setDeck] = useState(words);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const word = deck[index];

  const learnedInDeck = useMemo(
    () => deck.filter((w) => learned[w.id]).length,
    [deck, learned],
  );

  if (!word) {
    return (
      <View style={styles.wrap}>
        <Text style={styles.empty}>{t(lang, 'emptyGroup')}</Text>
        <TouchableOpacity style={styles.btn} onPress={onClose}>
          <Text style={styles.btnText}>{t(lang, 'back')}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const go = (d) => {
    setFlipped(false);
    setIndex((i) => (i + d + deck.length) % deck.length);
  };

  const shuffle = () => {
    setDeck(shuffleWords(deck));
    setIndex(0);
    setFlipped(false);
  };

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.wrap}>
      <Text style={styles.counter}>{index + 1} / {deck.length}</Text>
      <Text style={styles.deckLearned}>
        {t(lang, 'deckLearned', { done: learnedInDeck, total: deck.length })}
      </Text>
      <TouchableOpacity style={styles.card} activeOpacity={0.9} onPress={() => setFlipped((f) => !f)}>
        <Illustration icon={word.icon} size={150} />
        <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
        {flipped ? (
          <>
            <Text style={styles.pinyin}>{word.pinyin}</Text>
            <Text style={styles.tones}>
              {wordSyllables(word).map((s) => s.text + ' (' + t(lang, 'toneLabel', { n: s.tone }) + ')').join(' · ')}
            </Text>
            <Text style={styles.meaning}>{meaningOf(word, lang)}</Text>
            {!!hintOf(word, lang) && <Text style={styles.mnemonic}>💡 {hintOf(word, lang)}</Text>}
            {!!word.example && !!word.example.zh && (
              <View style={styles.exampleBox}>
                <Text style={styles.exampleLabel}>{t(lang, 'exampleLabel')}</Text>
                <Text style={styles.exampleZh}>{displayHanzi(word.example.zh, script)}</Text>
                <Text style={styles.examplePinyin}>{word.example.pinyin}</Text>
                <Text style={styles.exampleVi}>{exampleOf(word, lang).text}</Text>
              </View>
            )}
          </>
        ) : (
          <Text style={styles.hint}>{t(lang, 'tapToSee')}</Text>
        )}
      </TouchableOpacity>
      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={() => go(-1)}>
          <Text style={styles.btnText}>{t(lang, 'prev')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.btnAccent]} onPress={() => speakHanzi(word.hanzi)}>
          <Text style={styles.btnText}>{t(lang, 'listen')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => go(1)}>
          <Text style={styles.btnText}>{t(lang, 'next')}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row}>
        <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={() => speakSlow(word.hanzi)}>
          <Text style={styles.btnText}>{t(lang, 'listenSlow')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={() => speakSyllables(word.hanzi)}>
          <Text style={styles.btnText}>{t(lang, 'syllableSlow')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.btnGhost]} onPress={shuffle}>
          <Text style={styles.btnText}>{t(lang, 'shuffle')}</Text>
        </TouchableOpacity>
      </View>
      {flipped && !!word.example && !!word.example.zh ? (
        <TouchableOpacity
          style={[styles.btn, styles.btnExample]}
          onPress={() => speakHanzi(word.example.zh)}
        >
          <Text style={styles.btnText}>{t(lang, 'listenExample')}</Text>
        </TouchableOpacity>
      ) : null}
      <TouchableOpacity
        style={[styles.btn, learned[word.id] ? styles.btnOk : styles.btnGhost2]}
        onPress={() => onToggleLearned(word.id)}
      >
        <Text style={styles.btnText}>{learned[word.id] ? t(lang, 'learned') : t(lang, 'markLearned')}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
        <Text style={styles.closeText}>{t(lang, 'close')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: COLORS.bg },
  wrap: { padding: 16, alignItems: 'center' },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 2 },
  deckLearned: { color: COLORS.ok, fontSize: 14, fontWeight: 'bold', marginBottom: 10 },
  card: {
    backgroundColor: COLORS.card, borderRadius: 24, borderWidth: 1, borderColor: COLORS.border,
    padding: 24, alignItems: 'center', width: '100%', minHeight: 380, justifyContent: 'center',
  },
  hanzi: { fontSize: 64, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 12 },
  pinyin: { fontSize: 24, color: COLORS.accent, marginTop: 8 },
  tones: { fontSize: 14, color: COLORS.muted, marginTop: 4, textAlign: 'center' },
  meaning: { fontSize: 22, color: COLORS.text, marginTop: 6 },
  hint: { fontSize: 15, color: COLORS.muted, marginTop: 14 },
  mnemonic: { fontSize: 15, color: COLORS.brown, marginTop: 10, textAlign: 'center', lineHeight: 21 },
  exampleBox: {
    marginTop: 14, backgroundColor: COLORS.accentSoft, borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 10, width: '100%',
  },
  exampleLabel: { fontSize: 13, color: COLORS.brown, fontWeight: 'bold' },
  exampleZh: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 4 },
  examplePinyin: { fontSize: 14, color: COLORS.accent, marginTop: 2 },
  exampleVi: { fontSize: 15, color: COLORS.text, marginTop: 2 },
  row: { flexDirection: 'row', gap: 10, marginTop: 16 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12 },
  btnAccent: { backgroundColor: COLORS.accent },
  btnExample: { backgroundColor: COLORS.brownDark, marginTop: 12 },
  btnOk: { backgroundColor: COLORS.ok, marginTop: 12 },
  btnGhost: { backgroundColor: COLORS.muted },
  btnGhost2: { backgroundColor: COLORS.muted, marginTop: 12 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  closeBtn: { marginTop: 16, padding: 10 },
  closeText: { color: COLORS.brown, fontSize: 16 },
  empty: { fontSize: 17, color: COLORS.text, marginVertical: 24 },
});
