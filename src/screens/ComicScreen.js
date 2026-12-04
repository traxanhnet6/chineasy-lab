import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { COMICS, comicTitle, comicWordIds, comicQuiz, checkComicQuiz } from '../data/comic';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

function shuffled(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

// Học chữ Hán qua truyện tranh (v1.24, nâng cấp v1.34): truyện tranh tự soạn theo
// cấp HSK, đọc từng khung hoặc cả truyện, chạm từ để nghe + tra nghĩa, cuối truyện
// có bài tập điền từ còn thiếu đưa vào SRS.
export default function ComicScreen({ lang, script, onSession, onScheduleWords, onAnswer, onBack }) {
  const [comicId, setComicId] = useState(null);
  const [pickedWord, setPickedWord] = useState(null);
  const [hskFilter, setHskFilter] = useState(0);
  const [stepMode, setStepMode] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState(null);
  const [quizChecked, setQuizChecked] = useState(null);

  const comic = COMICS.find((c) => c.id === comicId) || null;
  const line = (obj) => (lang === 'en' ? obj.en : obj.vi);
  const quiz = comic ? comicQuiz(comic) : null;
  const quizOptions = useMemo(
    () => (quiz ? shuffled(quiz.optionsWordIds).map((id) => wordById[id]).filter(Boolean) : []),
    [comicId] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const head = (title, backFn) => (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={backFn}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
    </View>
  );

  const openComic = (id) => {
    setComicId(id);
    setPickedWord(null);
    setStepIdx(0);
    setQuizPicked(null);
    setQuizChecked(null);
  };

  if (!comic) {
    const list = COMICS.filter((c) => hskFilter === 0 || c.hsk === hskFilter);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head(t(lang, 'comicTitle'), onBack)}
        <Text style={styles.intro}>{t(lang, 'comicIntro')}</Text>
        <View style={styles.chipRow}>
          {[0, 1, 2, 3, 4].map((h) => (
            <TouchableOpacity key={h} style={[styles.chip, hskFilter === h && styles.chipOn]} onPress={() => setHskFilter(h)}>
              <Text style={[styles.chipText, hskFilter === h && styles.chipTextOn]}>{h === 0 ? t(lang, 'readerAll') : 'HSK ' + h}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {list.map((c) => (
          <TouchableOpacity key={c.id} style={styles.card} onPress={() => openComic(c.id)}>
            <View style={[styles.cover, { backgroundColor: c.cover.color }]}>
              <Illustration icon={c.cover.icon} size={52} />
            </View>
            <View style={styles.cardMid}>
              <Text style={styles.cardTitle}>{comicTitle(c, lang)}</Text>
              <Text style={styles.cardSub}>{displayHanzi(c.titleZh, script)}</Text>
              <View style={styles.badgeRow}>
                <View style={styles.hskBadge}><Text style={styles.hskBadgeText}>HSK {c.hsk}</Text></View>
                <Text style={styles.cardSub}>{t(lang, 'comicPanels', { n: c.panels.length })}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  const renderPanel = (p, i) => (
    <View key={i} style={styles.panel}>
      {p.speaker ? <Text style={styles.speakerName}>{displayHanzi(p.speaker, script)}</Text> : null}
      <TouchableOpacity style={styles.panelMain} onPress={() => speakHanzi(p.zh)}>
        <Illustration icon={p.icon} size={72} />
        <View style={styles.panelMid}>
          <Text style={styles.panelHanzi}>{displayHanzi(p.zh, script)}</Text>
          <Text style={styles.panelPinyin}>{p.pinyin}</Text>
          <Text style={styles.panelVi}>{line(p)}</Text>
        </View>
        <Text style={styles.speaker}>🔊</Text>
      </TouchableOpacity>
      <View style={styles.chipWrap}>
        {(p.wordIds || []).map((id) => {
          const w = wordById[id];
          if (!w) return null;
          return (
            <TouchableOpacity
              key={id}
              style={styles.wordChip}
              onPress={() => { setPickedWord(w); speakHanzi(w.hanzi); }}
            >
              <Text style={styles.wordChipText}>{displayHanzi(w.hanzi, script)}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  const lastStep = stepIdx + 1 >= comic.panels.length;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head(comicTitle(comic, lang), () => setComicId(null))}
      <View style={styles.toggleRow}>
        <TouchableOpacity style={[styles.toggle, !stepMode && styles.toggleOn]} onPress={() => setStepMode(false)}>
          <Text style={styles.toggleText}>{t(lang, 'comicReadAll')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.toggle, stepMode && styles.toggleOn]} onPress={() => { setStepMode(true); setStepIdx(0); }}>
          <Text style={styles.toggleText}>{t(lang, 'comicReadStep')}</Text>
        </TouchableOpacity>
      </View>
      {pickedWord ? (
        <View style={styles.pickedBox}>
          <Text style={styles.pickedHanzi}>{displayHanzi(pickedWord.hanzi, script)}</Text>
          <Text style={styles.pickedPinyin}>{pickedWord.pinyin}</Text>
          <Text style={styles.pickedMeaning}>{meaningOf(pickedWord, lang)}</Text>
        </View>
      ) : null}

      {stepMode ? (
        <View>
          <Text style={styles.counter}>{t(lang, 'comicStepCounter', { n: stepIdx + 1, total: comic.panels.length })}</Text>
          {renderPanel(comic.panels[stepIdx], stepIdx)}
          <View style={styles.navRow}>
            <TouchableOpacity
              style={[styles.navBtn, stepIdx === 0 && styles.navDisabled]}
              disabled={stepIdx === 0}
              onPress={() => setStepIdx(stepIdx - 1)}
            >
              <Text style={styles.navText}>‹ {t(lang, 'comicPrev')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.navBtn, lastStep && styles.navDisabled]}
              disabled={lastStep}
              onPress={() => setStepIdx(stepIdx + 1)}
            >
              <Text style={styles.navText}>{t(lang, 'comicNext')} ›</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        comic.panels.map((p, i) => renderPanel(p, i))
      )}

      {quiz && (!stepMode || lastStep) ? (
        <View style={styles.quizBox}>
          <Text style={styles.quizTitle}>{t(lang, 'comicQuizTitle')}</Text>
          <Text style={styles.quizZh}>{displayHanzi(quiz.blankZh, script)}</Text>
          {quizOptions.map((w) => {
            const isPicked = quizPicked === w.id;
            const isRight = w.id === quiz.answerWordId;
            const show = quizChecked != null && (isPicked || isRight);
            return (
              <TouchableOpacity
                key={w.id}
                style={[styles.optBtn, show && (isRight ? styles.optOk : styles.optBad)]}
                onPress={() => {
                  if (quizChecked != null) return;
                  const correct = checkComicQuiz(comic, w.id);
                  setQuizPicked(w.id);
                  setQuizChecked(correct);
                  if (onAnswer) onAnswer(quiz.answerWordId, correct);
                }}
              >
                <Text style={styles.optHanzi}>{displayHanzi(w.hanzi, script)}</Text>
                <Text style={styles.optPinyin}>{w.pinyin}</Text>
              </TouchableOpacity>
            );
          })}
          {quizChecked != null ? (
            <Text style={styles.quizFeedback}>
              {quizChecked ? '✓ ' + t(lang, 'fillWordCorrect') : '✗ ' + t(lang, 'fillWordWrong', { w: displayHanzi(wordById[quiz.answerWordId].hanzi, script), p: wordById[quiz.answerWordId].pinyin })}
            </Text>
          ) : null}
        </View>
      ) : null}

      <TouchableOpacity
        style={styles.mainBtn}
        onPress={() => {
          if (onSession) onSession();
          if (onScheduleWords) onScheduleWords(comicWordIds(comic));
          setComicId(null);
        }}
      >
        <Text style={styles.mainBtnText}>{t(lang, 'comicDone')}</Text>
      </TouchableOpacity>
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
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 12 },
  chip: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  chipOn: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  chipText: { color: COLORS.text, fontSize: 13, fontWeight: '700' },
  chipTextOn: { color: '#FFFFFF' },
  card: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: 14, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border, alignItems: 'center' },
  cover: { width: 72, height: 72, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  cardMid: { flex: 1, marginLeft: 12 },
  cardTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  cardSub: { color: COLORS.muted, fontSize: 13, marginTop: 3 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5, gap: 8 },
  hskBadge: { backgroundColor: COLORS.accentSoft, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  hskBadgeText: { color: COLORS.brown, fontSize: 12, fontWeight: '800' },
  toggleRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  toggle: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  toggleOn: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.accent },
  toggleText: { color: COLORS.text, fontSize: 13, fontWeight: '700' },
  counter: { color: COLORS.muted, fontSize: 14, fontWeight: '700', marginBottom: 10 },
  panel: { backgroundColor: COLORS.card, borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  speakerName: { color: COLORS.brown, fontSize: 13, fontWeight: '800', marginBottom: 6 },
  panelMain: { flexDirection: 'row', alignItems: 'center' },
  panelMid: { flex: 1, marginLeft: 12 },
  panelHanzi: { fontSize: 20, fontWeight: '800', color: COLORS.text, lineHeight: 28 },
  panelPinyin: { color: COLORS.accent, fontSize: 14, fontWeight: '700', marginTop: 2 },
  panelVi: { color: COLORS.muted, fontSize: 15, marginTop: 2 },
  speaker: { fontSize: 18 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  wordChip: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 },
  wordChipText: { color: COLORS.text, fontSize: 14, fontWeight: '700' },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  navBtn: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 16 },
  navDisabled: { opacity: 0.4 },
  navText: { color: COLORS.text, fontWeight: '700', fontSize: 15 },
  quizBox: { backgroundColor: COLORS.card, borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: COLORS.accent },
  quizTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginBottom: 8 },
  quizZh: { fontSize: 20, fontWeight: '800', color: COLORS.text, marginBottom: 12 },
  optBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingVertical: 11, paddingHorizontal: 14, marginBottom: 8 },
  optOk: { backgroundColor: '#E4F5E9', borderColor: COLORS.ok },
  optBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  optHanzi: { fontSize: 19, fontWeight: '800', color: COLORS.text },
  optPinyin: { color: COLORS.muted, fontSize: 14, marginLeft: 10 },
  quizFeedback: { fontSize: 15, fontWeight: '800', color: COLORS.text, marginTop: 4 },
  pickedBox: { backgroundColor: COLORS.card, borderRadius: 14, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: COLORS.accent },
  pickedHanzi: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  pickedPinyin: { color: COLORS.accent, fontSize: 14, fontWeight: '700' },
  pickedMeaning: { color: COLORS.text, fontSize: 15 },
  mainBtn: { backgroundColor: COLORS.accent, borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 8 },
  mainBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});
