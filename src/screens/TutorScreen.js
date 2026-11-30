import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { askTutor, TUTOR_SUGGESTIONS } from '../data/tutor';
import { grammarTitle, grammarExplain } from '../data/grammar';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

// Gia sư hỏi đáp bằng dữ liệu trong app (mới v1.24): gõ câu hỏi → trả lời từ
// kho từ vựng + ngữ pháp sẵn có, không gọi dịch vụ ngoài.
export default function TutorScreen({ lang, script, onBack }) {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);

  const ask = (q) => {
    const text = (q != null ? q : query).trim();
    if (!text) return;
    setQuery(text);
    setResult(askTutor(text));
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'tutorTitle')}</Text>
      </View>
      <Text style={styles.intro}>{t(lang, 'tutorIntro')}</Text>

      <View style={styles.askRow}>
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder={t(lang, 'tutorPlaceholder')}
          placeholderTextColor={COLORS.muted}
          onSubmitEditing={() => ask()}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.askBtn} onPress={() => ask()}>
          <Text style={styles.askBtnText}>{t(lang, 'tutorAsk')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.suggestWrap}>
        {TUTOR_SUGGESTIONS.map((s, i) => (
          <TouchableOpacity key={i} style={styles.chip} onPress={() => ask(s.q)}>
            <Text style={styles.chipText}>{lang === 'en' ? s.en : s.vi}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {result ? (
        <View style={styles.resultCard}>
          {!result.found ? (
            <Text style={styles.noneText}>{t(lang, 'tutorNone')}</Text>
          ) : (
            <View>
              {result.words.map((w) => (
                <TouchableOpacity key={w.id} style={styles.wordRow} onPress={() => speakHanzi(w.hanzi)}>
                  <Text style={styles.wordHanzi}>{displayHanzi(w.hanzi, script)}</Text>
                  <View style={styles.wordMid}>
                    <Text style={styles.wordPinyin}>{w.pinyin}</Text>
                    <Text style={styles.wordMeaning}>{meaningOf(w, lang)}</Text>
                  </View>
                  <Text style={styles.speaker}>🔊</Text>
                </TouchableOpacity>
              ))}
              {result.grammar.map((p) => (
                <View key={p.id} style={styles.grammarBox}>
                  <Text style={styles.grammarTitle}>{grammarTitle(p, lang)}</Text>
                  <Text style={styles.grammarText}>{grammarExplain(p, lang)}</Text>
                </View>
              ))}
            </View>
          )}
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
  askRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  input: {
    flex: 1, backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border,
    borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, color: COLORS.text,
  },
  askBtn: { backgroundColor: COLORS.accent, borderRadius: 12, paddingHorizontal: 16, justifyContent: 'center' },
  askBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  suggestWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  chipText: { color: COLORS.text, fontSize: 13 },
  resultCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  noneText: { color: COLORS.muted, fontSize: 15, lineHeight: 21 },
  wordRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  wordHanzi: { fontSize: 26, fontWeight: '800', color: COLORS.text, marginRight: 12 },
  wordMid: { flex: 1 },
  wordPinyin: { color: COLORS.accent, fontSize: 14, fontWeight: '700' },
  wordMeaning: { color: COLORS.text, fontSize: 15 },
  speaker: { fontSize: 18 },
  grammarBox: { backgroundColor: COLORS.bg, borderRadius: 12, padding: 12, marginTop: 10 },
  grammarTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginBottom: 4 },
  grammarText: { color: COLORS.muted, fontSize: 14, lineHeight: 20 },
});
