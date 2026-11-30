import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { analyzeText, SAMPLE_TEXTS } from '../data/textdeck';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

// Tạo bộ thẻ từ đoạn văn tự dán (kiểu Laoshi "word list from your own text"):
// dán chữ Hán → ứng dụng tách từ đã biết, hiện tỉ lệ bao phủ + danh sách từ để học thẻ.
export default function TextDeckScreen({ lang, script, onBack, onStudyDeck }) {
  const [text, setText] = useState('');
  const [analyzed, setAnalyzed] = useState(false);

  const result = useMemo(() => (analyzed ? analyzeText(text, VOCAB) : null), [analyzed, text]);

  const runAnalyze = () => setAnalyzed(true);

  const useSample = (sample) => {
    setText(sample.zh);
    setAnalyzed(true);
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'textDeckTitle')}</Text>
      </View>
      <Text style={styles.intro}>{t(lang, 'textDeckIntro')}</Text>
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={(v) => { setText(v); setAnalyzed(false); }}
        placeholder={t(lang, 'textDeckPlaceholder')}
        placeholderTextColor={COLORS.muted}
        multiline
      />
      <View style={styles.btnRow}>
        <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={runAnalyze}>
          <Text style={styles.btnText}>{t(lang, 'textDeckAnalyze')}</Text>
        </TouchableOpacity>
        {SAMPLE_TEXTS.map((s, i) => (
          <TouchableOpacity key={s.id} style={styles.btn} onPress={() => useSample(s)}>
            <Text style={styles.btnTextDark}>{t(lang, 'textDeckSample', { n: i + 1 })}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {result ? (
        <View>
          <View style={styles.statsCard}>
            <Text style={styles.statsText}>
              {t(lang, 'textDeckCoverage', { pct: result.coverage, known: result.hanziKnown, total: result.hanziTotal })}
            </Text>
            <Text style={styles.statsText}>
              {t(lang, 'textDeckFound', { n: result.deck.length })}
            </Text>
            {result.unknownChars ? (
              <Text style={styles.unknownText}>{t(lang, 'textDeckUnknown')}: {result.unknownChars}</Text>
            ) : null}
          </View>
          {result.deck.length > 0 ? (
            <TouchableOpacity style={[styles.btn, styles.btnMain]} onPress={() => onStudyDeck && onStudyDeck(result.deck)}>
              <Text style={styles.btnText}>{t(lang, 'textDeckStudy', { n: result.deck.length })}</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.intro}>{t(lang, 'textDeckEmpty')}</Text>
          )}
          {result.deck.map((w) => (
            <View key={w.id} style={styles.wordCard}>
              <View style={styles.wordMid}>
                <Text style={styles.wordHanzi}>
                  {displayHanzi(w.hanzi, script)}
                  {result.counts[w.id] > 1 ? '  ×' + result.counts[w.id] : ''}
                </Text>
                <Text style={styles.wordSub}>{w.pinyin} · {meaningOf(w, lang)}</Text>
              </View>
              <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(w.hanzi)}>
                <Text style={styles.speakText}>🔊</Text>
              </TouchableOpacity>
            </View>
          ))}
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
  input: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14,
    padding: 12, fontSize: 17, color: COLORS.text, minHeight: 110, textAlignVertical: 'top', marginBottom: 12,
  },
  btnRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 14 },
  btn: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 12, paddingVertical: 11, paddingHorizontal: 16, alignItems: 'center',
    marginRight: 8, marginBottom: 8,
  },
  btnMain: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  btnText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  btnTextDark: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  statsCard: {
    backgroundColor: COLORS.accentSoft, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 12, marginBottom: 12,
  },
  statsText: { fontSize: 15, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 4 },
  unknownText: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  wordCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 12, marginBottom: 8,
  },
  wordMid: { flex: 1 },
  wordHanzi: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold' },
  wordSub: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  speakBtn: { padding: 6 },
  speakText: { fontSize: 20 },
});
