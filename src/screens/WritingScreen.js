import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import {
  WRITING_PROMPTS, writingTitle, writingPromptText, checkWriting, writingScore, writingGrade,
} from '../data/writing';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

const GRADE_KEY = {
  great: 'speakGradeGreat', good: 'speakGradeGood', ok: 'speakGradeOk', retry: 'speakGradeRetry',
};

// Luyện viết đoạn văn ngắn: chọn đề → dùng từ gợi ý + câu mở đầu mẫu → viết →
// kiểm tra (đếm từ gợi ý đã dùng + độ dài) → điểm tham khảo. Bài viết lưu theo đề.
export default function WritingScreen({ lang, script, writing, onSaveWriting, onSession, onBack }) {
  const [promptId, setPromptId] = useState(WRITING_PROMPTS[0].id);
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [savedMsg, setSavedMsg] = useState(false);
  const [lastTapped, setLastTapped] = useState(null);

  const prompt = WRITING_PROMPTS.find((p) => p.id === promptId) || WRITING_PROMPTS[0];

  useEffect(() => {
    const draft = writing && writing[promptId];
    setText(draft && draft.text ? draft.text : '');
    setResult(null);
    setSavedMsg(false);
    setLastTapped(null);
  }, [promptId]);

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'writingTitle')}</Text>
    </View>
  );

  const tapWord = (w) => {
    if (lastTapped === w.id) {
      setText((prev) => prev + w.hanzi);
      setLastTapped(null);
    } else {
      speakHanzi(w.hanzi);
      setLastTapped(w.id);
    }
  };

  const check = () => {
    const c = checkWriting(text, prompt, VOCAB);
    const s = writingScore(c);
    setResult(Object.assign({}, c, s));
    if (onSaveWriting) {
      onSaveWriting(promptId, { text, score: s.score, updatedAt: new Date().toISOString() });
    }
    setSavedMsg(true);
    if (onSession) onSession();
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      <Text style={styles.intro}>{t(lang, 'writingIntro')}</Text>
      <Text style={styles.ask}>{t(lang, 'writingPickPrompt')}</Text>
      <View style={styles.chipsRow}>
        {WRITING_PROMPTS.map((p) => (
          <TouchableOpacity
            key={p.id}
            style={[styles.chip, promptId === p.id && styles.chipOn]}
            onPress={() => setPromptId(p.id)}
          >
            <Text style={[styles.chipText, promptId === p.id && styles.chipTextOn]}>{writingTitle(p, lang)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{writingTitle(prompt, lang)}</Text>
        <Text style={styles.cardText}>{writingPromptText(prompt, lang)}</Text>
        <Text style={styles.subTitle}>{t(lang, 'writingStarters')}</Text>
        {prompt.starters.map((s, i) => (
          <TouchableOpacity key={i} style={styles.starterRow} onPress={() => speakHanzi(s.zh.replace(/……/g, ''))}>
            <Text style={styles.starterZh}>{displayHanzi(s.zh, script)}</Text>
            <Text style={styles.starterSub}>{s.pinyin} · {s.vi}</Text>
          </TouchableOpacity>
        ))}
        <Text style={styles.subTitle}>{t(lang, 'writingSuggestedWords')}</Text>
        <View style={styles.chipsRow}>
          {prompt.wordIds.map((id) => {
            const w = wordById[id];
            if (!w) return null;
            const used = text.includes(w.hanzi);
            return (
              <TouchableOpacity
                key={id}
                style={[styles.wordChip, used && styles.wordChipUsed]}
                onPress={() => tapWord(w)}
              >
                <Text style={styles.wordChipText}>
                  {used ? '✓ ' : ''}{displayHanzi(w.hanzi, script)} {w.pinyin} · {meaningOf(w, lang)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <Text style={styles.subTitle}>{t(lang, 'writingYourText')}</Text>
      <TextInput
        style={styles.input}
        placeholder={t(lang, 'writingPh')}
        placeholderTextColor={COLORS.muted}
        value={text}
        onChangeText={(v) => { setText(v); setSavedMsg(false); }}
        multiline
      />
      <TouchableOpacity style={styles.btn} onPress={check}>
        <Text style={styles.btnText}>{t(lang, 'writingCheck')}</Text>
      </TouchableOpacity>

      {result ? (
        <View style={styles.resultCard}>
          <Text style={styles.resultScore}>{t(lang, 'writingScoreLine', { n: result.score })}</Text>
          <Text style={styles.resultGrade}>{t(lang, GRADE_KEY[writingGrade(result.score)])}</Text>
          <Text style={styles.resultLine}>{t(lang, 'writingUsedWords', { used: result.usedCount, total: result.totalSuggested })}</Text>
          <Text style={styles.resultLine}>{t(lang, 'writingCharsLine', { n: result.hanziCount })} · {t(lang, 'writingSentencesLine', { n: result.sentences })}</Text>
          {result.missingWords.length > 0 ? (
            <View>
              <Text style={styles.subTitle}>{t(lang, 'writingMissingWords')}</Text>
              <View style={styles.chipsRow}>
                {result.missingWords.map((w) => (
                  <TouchableOpacity key={w.id} style={styles.wordChip} onPress={() => tapWord(w)}>
                    <Text style={styles.wordChipText}>{displayHanzi(w.hanzi, script)} {w.pinyin} · {meaningOf(w, lang)}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ) : null}
          {savedMsg ? <Text style={styles.savedLine}>💾 {t(lang, 'writingSaved')}</Text> : null}
        </View>
      ) : null}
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
  intro: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginBottom: 12 },
  ask: { fontSize: 17, color: COLORS.text, fontWeight: 'bold', marginBottom: 10 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  chip: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999,
    paddingHorizontal: 14, paddingVertical: 9,
  },
  chipOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  chipText: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold' },
  chipTextOn: { color: '#FFFFFF' },
  card: {
    backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 14,
  },
  cardTitle: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold' },
  cardText: { fontSize: 15, color: COLORS.text, lineHeight: 21, marginTop: 6 },
  subTitle: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold', marginTop: 14, marginBottom: 8 },
  starterRow: {
    backgroundColor: COLORS.bg, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 12, paddingVertical: 9, marginBottom: 8,
  },
  starterZh: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold' },
  starterSub: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  wordChip: {
    backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999,
    paddingHorizontal: 12, paddingVertical: 8,
  },
  wordChipUsed: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  wordChipText: { fontSize: 14, color: COLORS.text },
  input: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 12, fontSize: 20, color: COLORS.text,
    minHeight: 120, textAlignVertical: 'top', marginBottom: 12,
  },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center', marginBottom: 14 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  resultCard: {
    backgroundColor: COLORS.accentSoft, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 24,
  },
  resultScore: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold' },
  resultGrade: { fontSize: 16, color: COLORS.text, marginTop: 4 },
  resultLine: { fontSize: 15, color: COLORS.text, marginTop: 6 },
  savedLine: { fontSize: 14, color: COLORS.ok, fontWeight: 'bold', marginTop: 10 },
});
