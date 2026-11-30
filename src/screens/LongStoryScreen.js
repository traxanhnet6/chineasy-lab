import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import {
  LONG_STORIES, CHAPTER_STORY, scoreLongStory,
  chapterUnlocked, recordChapterRead,
} from '../data/longstories';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Truyện dài theo cấp HSK + truyện nhiều chương (mới v1.24).
// Chạm vào từ trong bài để tra nghĩa ngay (từ điển tra nhanh khi đọc).
export default function LongStoryScreen({ lang, script, chapterProgress, onSaveChapterProgress, onSession, onBack }) {
  const [storyId, setStoryId] = useState(null);
  const [chapterIdx, setChapterIdx] = useState(null);
  const [pickedWord, setPickedWord] = useState(null);
  const [answers, setAnswers] = useState({});
  const [graded, setGraded] = useState(false);

  const story = LONG_STORIES.find((s) => s.id === storyId) || null;
  const chapter = chapterIdx != null ? CHAPTER_STORY.chapters[chapterIdx] : null;
  const line = (obj) => (lang === 'en' ? obj.en : obj.vi);

  const wordChips = (p) => (
    <View style={styles.chipWrap}>
      {(p.wordIds || []).map((id) => {
        const w = wordById[id];
        if (!w) return null;
        return (
          <TouchableOpacity
            key={id}
            style={styles.chip}
            onPress={() => { setPickedWord(w); speakHanzi(w.hanzi); }}
          >
            <Text style={styles.chipText}>{displayHanzi(w.hanzi, script)}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  const paragraph = (p, i) => (
    <TouchableOpacity key={i} style={styles.paraCard} onPress={() => speakHanzi(p.zh)}>
      <Text style={styles.paraHanzi}>{displayHanzi(p.zh, script)}</Text>
      <Text style={styles.paraPinyin}>{p.pinyin}</Text>
      <Text style={styles.paraVi}>{line(p)}</Text>
      {wordChips(p)}
    </TouchableOpacity>
  );

  const pickedBox = pickedWord ? (
    <View style={styles.pickedBox}>
      <Text style={styles.pickedHanzi}>{displayHanzi(pickedWord.hanzi, script)}</Text>
      <Text style={styles.pickedPinyin}>{pickedWord.pinyin}</Text>
      <Text style={styles.pickedMeaning}>{meaningOf(pickedWord, lang)}</Text>
    </View>
  ) : null;

  const head = (title, backFn) => (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={backFn}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
    </View>
  );

  if (chapter) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head(line(chapter), () => setChapterIdx(null))}
        {pickedBox}
        {chapter.paragraphs.map(paragraph)}
        <TouchableOpacity
          style={styles.mainBtn}
          onPress={() => {
            if (onSaveChapterProgress) onSaveChapterProgress(recordChapterRead(chapterProgress, chapterIdx));
            if (onSession) onSession({ correct: 1, total: 1 });
            setChapterIdx(null);
          }}
        >
          <Text style={styles.mainBtnText}>{t(lang, 'longChapterDone')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (story) {
    const score = scoreLongStory(story, story.questions.map((q, i) => answers[i]));
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head(line(story), () => { setStoryId(null); setPickedWord(null); })}
        {pickedBox}
        {story.paragraphs.map(paragraph)}
        <Text style={styles.qTitle}>{t(lang, 'longQuestions')}</Text>
        {story.questions.map((q, qi) => (
          <View key={qi} style={styles.qBox}>
            <Text style={styles.qText}>{lang === 'en' ? q.qEn : q.qVi}</Text>
            {(lang === 'en' ? q.optionsEn : q.optionsVi).map((opt, oi) => {
              const picked = answers[qi] === oi;
              const isRight = graded && oi === q.answer;
              const isWrong = graded && picked && oi !== q.answer;
              return (
                <TouchableOpacity
                  key={oi}
                  style={[styles.optBtn, picked && styles.optBtnOn, isRight && styles.optRight, isWrong && styles.optWrong]}
                  onPress={() => { if (!graded) setAnswers({ ...answers, [qi]: oi }); }}
                >
                  <Text style={styles.optText}>{opt}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
        {!graded ? (
          <TouchableOpacity
            style={styles.mainBtn}
            onPress={() => {
              setGraded(true);
              if (onSession) onSession({ correct: score.correct, total: score.total });
            }}
          >
            <Text style={styles.mainBtnText}>{t(lang, 'longGrade')}</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.scoreText}>{t(lang, 'longScore', { c: score.correct, n: score.total })}</Text>
        )}
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head(t(lang, 'longTitle'), onBack)}
      <Text style={styles.intro}>{t(lang, 'longIntro')}</Text>

      <Text style={styles.section}>{line(CHAPTER_STORY)}</Text>
      {CHAPTER_STORY.chapters.map((ch, i) => {
        const unlocked = chapterUnlocked(chapterProgress, i);
        const read = ((chapterProgress && chapterProgress.readChapters) || 0) > i;
        return (
          <TouchableOpacity
            key={i}
            style={[styles.card, !unlocked && styles.cardLocked]}
            disabled={!unlocked}
            onPress={() => { setChapterIdx(i); setPickedWord(null); }}
          >
            <Text style={styles.cardTitle}>{line(ch)}</Text>
            <Text style={styles.cardSub}>{read ? t(lang, 'longRead') : unlocked ? t(lang, 'longUnread') : t(lang, 'longLocked')}</Text>
          </TouchableOpacity>
        );
      })}

      <Text style={styles.section}>{t(lang, 'longByHsk')}</Text>
      {LONG_STORIES.map((s) => (
        <TouchableOpacity
          key={s.id}
          style={styles.card}
          onPress={() => { setStoryId(s.id); setAnswers({}); setGraded(false); setPickedWord(null); }}
        >
          <Text style={styles.cardTitle}>{line(s)}</Text>
          <Text style={styles.cardSub}>HSK {s.hsk}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16, paddingBottom: 40 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { color: COLORS.accent, fontSize: 16, fontWeight: '700' },
  title: { fontSize: 19, fontWeight: '800', color: COLORS.text, flex: 1 },
  intro: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginBottom: 14 },
  section: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginTop: 14, marginBottom: 10 },
  card: { backgroundColor: COLORS.card, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  cardLocked: { opacity: 0.5 },
  cardTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  cardSub: { color: COLORS.muted, fontSize: 13, marginTop: 3 },
  paraCard: { backgroundColor: COLORS.card, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  paraHanzi: { fontSize: 20, fontWeight: '700', color: COLORS.text, lineHeight: 29 },
  paraPinyin: { color: COLORS.accent, fontSize: 14, fontWeight: '700', marginTop: 4 },
  paraVi: { color: COLORS.muted, fontSize: 15, marginTop: 4, lineHeight: 21 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  chip: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 },
  chipText: { color: COLORS.text, fontSize: 14, fontWeight: '700' },
  pickedBox: { backgroundColor: COLORS.card, borderRadius: 14, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: COLORS.accent },
  pickedHanzi: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  pickedPinyin: { color: COLORS.accent, fontSize: 14, fontWeight: '700' },
  pickedMeaning: { color: COLORS.text, fontSize: 15 },
  qTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginTop: 10, marginBottom: 10 },
  qBox: { marginBottom: 14 },
  qText: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginBottom: 8 },
  optBtn: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, padding: 12, marginBottom: 8 },
  optBtnOn: { borderColor: COLORS.accent, borderWidth: 2 },
  optRight: { backgroundColor: '#e6f7ea', borderColor: '#3aa655' },
  optWrong: { backgroundColor: '#fdecec', borderColor: '#d9534f' },
  optText: { color: COLORS.text, fontSize: 15 },
  mainBtn: { backgroundColor: COLORS.accent, borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 8 },
  mainBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  scoreText: { fontSize: 17, fontWeight: '800', color: COLORS.accent, textAlign: 'center', marginTop: 10 },
});
