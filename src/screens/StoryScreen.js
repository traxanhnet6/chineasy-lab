import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { STORIES, storyWordIds, storyTitle, sentenceText, questionText, questionOptions, scoreStoryQuestions } from '../data/stories';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Học qua câu chuyện: chọn truyện → đọc từng câu, chạm vào từ trong câu để nghe + xem nghĩa.
// Cuối truyện có câu hỏi hiểu bài (truyện tương tác).
export default function StoryScreen({ lang, script, onSession, onScheduleWords, onBack }) {
  const [story, setStory] = useState(null);
  const [index, setIndex] = useState(0);
  const [pickedWord, setPickedWord] = useState(null);
  const [answers, setAnswers] = useState([]); // đáp án câu hỏi hiểu bài
  const [sessionRecorded, setSessionRecorded] = useState(false);

  if (!story) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{t(lang, 'storyTitle')}</Text>
        </View>
        {STORIES.map((s) => (
          <TouchableOpacity
            key={s.id}
            style={styles.storyCard}
            onPress={() => { setStory(s); setIndex(0); setPickedWord(null); setAnswers([]); setSessionRecorded(false); }}
          >
            <Text style={styles.storyName}>📖 {storyTitle(s, lang)}</Text>
            <Text style={styles.storyMeta}>
              {t(lang, 'storyLevel', { n: s.level })} · {t(lang, 'storyWords', { n: storyWordIds(s).length })}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  const sentence = story.sentences[index];
  const isLast = index + 1 >= story.sentences.length;
  const words = storyWordIds(story).map((id) => wordById[id]).filter(Boolean);

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => setStory(null)}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{storyTitle(story, lang)}</Text>
      </View>
      <Text style={styles.counter}>
        {t(lang, 'sentenceCounter', { i: index + 1, n: story.sentences.length })}
      </Text>
      <View style={styles.sentenceCard}>
        <Text style={styles.zh}>{displayHanzi(sentence.zh, script)}</Text>
        <Text style={styles.pinyin}>{sentence.pinyin}</Text>
        <Text style={styles.trans}>{sentenceText(sentence, lang)}</Text>
        <TouchableOpacity style={styles.listenBtn} onPress={() => speakHanzi(sentence.zh)}>
          <Text style={styles.listenText}>{t(lang, 'listenSentence')}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.tapHint}>{t(lang, 'storyTapWord')}</Text>
      <View style={styles.chipRow}>
        {(sentence.wordIds || []).map((id) => {
          const w = wordById[id];
          if (!w) return null;
          const on = pickedWord && pickedWord.id === id;
          return (
            <TouchableOpacity
              key={id}
              style={[styles.chip, on && styles.chipOn]}
              onPress={() => { setPickedWord(w); speakHanzi(w.hanzi); }}
            >
              <Text style={[styles.chipText, on && styles.chipTextOn]}>{displayHanzi(w.hanzi, script)}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {pickedWord ? (
        <View style={styles.wordBox}>
          <Illustration icon={pickedWord.icon} size={64} />
          <View style={styles.wordMid}>
            <Text style={styles.wordHanzi}>
              {displayHanzi(pickedWord.hanzi, script)} <Text style={styles.wordPinyin}>{pickedWord.pinyin}</Text>
            </Text>
            <Text style={styles.wordMeaning}>{meaningOf(pickedWord, lang)}</Text>
          </View>
        </View>
      ) : null}
      <View style={styles.navRow}>
        <TouchableOpacity
          style={[styles.navBtn, index === 0 && styles.navBtnOff]}
          disabled={index === 0}
          onPress={() => { setIndex(index - 1); setPickedWord(null); }}
        >
          <Text style={styles.navBtnText}>{t(lang, 'prev')}</Text>
        </TouchableOpacity>
        {isLast ? (
          <TouchableOpacity
            style={[styles.navBtn, styles.navBtnAccent]}
            onPress={() => { setIndex(0); setPickedWord(null); }}
          >
            <Text style={styles.navBtnText}>{t(lang, 'readAgain')}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.navBtn, styles.navBtnAccent]}
            onPress={() => { setIndex(index + 1); setPickedWord(null); }}
          >
            <Text style={styles.navBtnText}>{t(lang, 'next')}</Text>
          </TouchableOpacity>
        )}
      </View>
      {isLast ? <Text style={styles.doneText}>{t(lang, 'storyDone')}</Text> : null}
      {isLast && (story.questions || []).length > 0 ? (
        <View style={styles.quizBox}>
          <Text style={styles.quizTitle}>{t(lang, 'storyQuestions')}</Text>
          {story.questions.map((q, qi) => (
            <View key={qi} style={styles.quizItem}>
              <Text style={styles.quizCounter}>{t(lang, 'storyQuestionCounter', { i: qi + 1, n: story.questions.length })}</Text>
              <Text style={styles.quizText}>{questionText(q, lang)}</Text>
              {questionOptions(q, lang).map((opt, oi) => {
                const picked = answers[qi] !== undefined;
                const isAnswer = oi === q.answer;
                return (
                  <TouchableOpacity
                    key={oi}
                    style={[
                      styles.optBtn,
                      picked && isAnswer && styles.optRight,
                      picked && answers[qi] === oi && !isAnswer && styles.optWrong,
                    ]}
                    onPress={() => {
                      if (picked) return;
                      const next = answers.slice();
                      next[qi] = oi;
                      setAnswers(next);
                      if (next.filter((a) => a !== undefined).length >= story.questions.length && !sessionRecorded) {
                        setSessionRecorded(true);
                        if (onSession) onSession();
                        if (onScheduleWords) onScheduleWords(storyWordIds(story));
                      }
                    }}
                  >
                    <Text style={styles.optText}>{opt}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
          {answers.filter((a) => a !== undefined).length >= story.questions.length ? (
            <Text style={styles.quizScore}>
              {t(lang, 'storyQuizScore', scoreStoryQuestions(story, answers))} · {t(lang, 'storyQuizDone')}
            </Text>
          ) : null}
        </View>
      ) : null}
      <Text style={styles.wordsTitle}>{t(lang, 'storyWords', { n: words.length })}</Text>
      {words.map((w) => (
        <TouchableOpacity key={w.id} style={styles.wordRow} onPress={() => speakHanzi(w.hanzi)}>
          <Text style={styles.wordRowHanzi}>{displayHanzi(w.hanzi, script)}</Text>
          <Text style={styles.wordRowPinyin}>{w.pinyin}</Text>
          <Text style={styles.wordRowMeaning}>{meaningOf(w, lang)}</Text>
          <Text style={styles.wordRowListen}>🔊</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', flex: 1 },
  storyCard: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, marginBottom: 12,
  },
  storyName: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold' },
  storyMeta: { fontSize: 14, color: COLORS.muted, marginTop: 6 },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  sentenceCard: {
    backgroundColor: COLORS.card, borderRadius: 24, borderWidth: 1, borderColor: COLORS.border,
    padding: 20, alignItems: 'center',
  },
  zh: { fontSize: 30, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', lineHeight: 40 },
  pinyin: { fontSize: 17, color: COLORS.accent, marginTop: 10, textAlign: 'center' },
  trans: { fontSize: 17, color: COLORS.text, marginTop: 8, textAlign: 'center', lineHeight: 24 },
  listenBtn: { marginTop: 14, backgroundColor: COLORS.accentSoft, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 8 },
  listenText: { color: COLORS.brown, fontSize: 15 },
  tapHint: { fontSize: 14, color: COLORS.muted, marginTop: 16, marginBottom: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    backgroundColor: COLORS.card, borderRadius: 999, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 8,
  },
  chipOn: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.brown },
  chipText: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  chipTextOn: { color: COLORS.brown },
  wordBox: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 12, marginTop: 12,
  },
  wordMid: { flex: 1, marginLeft: 12 },
  wordHanzi: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  wordPinyin: { fontSize: 15, color: COLORS.accent, fontWeight: 'normal' },
  wordMeaning: { fontSize: 16, color: COLORS.text, marginTop: 2 },
  navRow: { flexDirection: 'row', gap: 10, marginTop: 18 },
  navBtn: { flex: 1, backgroundColor: COLORS.brown, borderRadius: 14, paddingVertical: 12, alignItems: 'center' },
  navBtnAccent: { backgroundColor: COLORS.accent },
  navBtnOff: { opacity: 0.4 },
  navBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  doneText: { fontSize: 17, color: COLORS.ok, fontWeight: 'bold', textAlign: 'center', marginTop: 14 },
  quizBox: { backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginTop: 16 },
  quizTitle: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 10 },
  quizItem: { marginBottom: 14 },
  quizCounter: { fontSize: 13, color: COLORS.muted },
  quizText: { fontSize: 16, color: COLORS.text, marginVertical: 6, lineHeight: 22 },
  optBtn: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingVertical: 11, paddingHorizontal: 12, marginBottom: 8 },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FDECEA', borderColor: COLORS.bad },
  optText: { fontSize: 15, color: COLORS.text },
  quizScore: { fontSize: 16, color: COLORS.ok, fontWeight: 'bold', textAlign: 'center', marginTop: 4 },
  wordsTitle: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 22, marginBottom: 8 },
  wordRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 14, borderWidth: 1, borderColor: COLORS.border, padding: 12, marginBottom: 8,
  },
  wordRowHanzi: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold', marginRight: 10 },
  wordRowPinyin: { fontSize: 14, color: COLORS.accent, marginRight: 10 },
  wordRowMeaning: { fontSize: 15, color: COLORS.text, flex: 1 },
  wordRowListen: { fontSize: 18 },
});
