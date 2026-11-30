import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import {
  GRAMMAR_POINTS, GRAMMAR_LEVELS, grammarTitle,
  makeGrammarExercise, scoreGrammarExercise, GRAMMAR_EXERCISE_QUESTIONS,
} from '../data/grammar';
import {
  validateGrammarEntry, createGrammarEntry, addGrammarEntry,
  removeGrammarEntry, hasGrammarPoint, searchGrammarNotebook,
} from '../data/grammarnotebook';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';

const pointById = {};
GRAMMAR_POINTS.forEach((g) => { pointById[g.id] = g; });

// Sổ tay ngữ pháp cá nhân + bài tập ngữ pháp theo cấp 1–3:
// tab Bài tập: chọn cấp → chọn câu đúng ngữ pháp → lưu điểm cần nhớ vào sổ;
// tab Sổ tay: xem/tìm/xóa các mục đã lưu + tự thêm mục mới.
export default function GrammarNoteScreen({ lang, script, grammarNotebook, onSaveGrammarNotebook, onSession, onBack }) {
  const [tab, setTab] = useState('exercise'); // 'exercise' | 'notebook'
  const [level, setLevel] = useState(1);
  const [questions, setQuestions] = useState(() => makeGrammarExercise(1, GRAMMAR_EXERCISE_QUESTIONS));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);
  const [query, setQuery] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newNote, setNewNote] = useState('');
  const [newExample, setNewExample] = useState('');
  const [formError, setFormError] = useState('');

  const notebook = grammarNotebook || [];
  const q = questions[index];
  const point = q ? pointById[q.pointId] : null;

  const restart = (lv) => {
    setLevel(lv);
    setQuestions(makeGrammarExercise(lv, GRAMMAR_EXERCISE_QUESTIONS));
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setDone(false);
  };

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'grammarNoteTitle')}</Text>
    </View>
  );

  const tabBar = (
    <View style={styles.tabBar}>
      <TouchableOpacity style={[styles.tabChip, tab === 'exercise' && styles.tabChipOn]} onPress={() => setTab('exercise')}>
        <Text style={[styles.tabText, tab === 'exercise' && styles.tabTextOn]}>{t(lang, 'grammarTabExercise')}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.tabChip, tab === 'notebook' && styles.tabChipOn]} onPress={() => setTab('notebook')}>
        <Text style={[styles.tabText, tab === 'notebook' && styles.tabTextOn]}>{t(lang, 'grammarTabNotebook')} ({notebook.length})</Text>
      </TouchableOpacity>
    </View>
  );

  const savePoint = (p) => {
    if (!p || hasGrammarPoint(notebook, p.id)) return;
    const entry = createGrammarEntry(p.id, grammarTitle(p, lang), p.pattern, '', new Date().toISOString());
    if (onSaveGrammarNotebook) onSaveGrammarNotebook(addGrammarEntry(notebook, entry));
  };

  const addOwnEntry = () => {
    const err = validateGrammarEntry(newTitle, newNote, notebook);
    if (err) { setFormError(t(lang, err)); return; }
    const entry = createGrammarEntry('', newTitle, newNote, newExample, new Date().toISOString());
    if (onSaveGrammarNotebook) onSaveGrammarNotebook(addGrammarEntry(notebook, entry));
    setNewTitle('');
    setNewNote('');
    setNewExample('');
    setFormError('');
  };

  if (tab === 'notebook') {
    const list = searchGrammarNotebook(notebook, query);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {tabBar}
        <TextInput
          style={styles.search}
          placeholder={t(lang, 'grammarSearchPh')}
          placeholderTextColor={COLORS.muted}
          value={query}
          onChangeText={setQuery}
        />
        {list.length === 0 ? <Text style={styles.empty}>{t(lang, 'grammarEmptyNotebook')}</Text> : null}
        {list.map((e) => (
          <View key={e.id} style={styles.entryCard}>
            <Text style={styles.entryTitle}>{e.title || e.note}</Text>
            {!!e.note && e.title ? <Text style={styles.entryNote}>{e.note}</Text> : null}
            {!!e.example ? (
              <TouchableOpacity onPress={() => speakHanzi(e.example)}>
                <Text style={styles.entryExample}>{displayHanzi(e.example, script)} 🔊</Text>
              </TouchableOpacity>
            ) : null}
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => onSaveGrammarNotebook && onSaveGrammarNotebook(removeGrammarEntry(notebook, e.id))}
            >
              <Text style={styles.deleteText}>{t(lang, 'grammarDeleteEntry')}</Text>
            </TouchableOpacity>
          </View>
        ))}
        <Text style={styles.subTitle}>{t(lang, 'grammarAddEntry')}</Text>
        <TextInput
          style={styles.input}
          placeholder={t(lang, 'grammarNoteTitlePh')}
          placeholderTextColor={COLORS.muted}
          value={newTitle}
          onChangeText={setNewTitle}
        />
        <TextInput
          style={[styles.input, styles.inputMulti]}
          placeholder={t(lang, 'grammarNotePh')}
          placeholderTextColor={COLORS.muted}
          value={newNote}
          onChangeText={setNewNote}
          multiline
        />
        <TextInput
          style={styles.input}
          placeholder={t(lang, 'grammarExamplePh')}
          placeholderTextColor={COLORS.muted}
          value={newExample}
          onChangeText={setNewExample}
        />
        {formError ? <Text style={styles.error}>{formError}</Text> : null}
        <TouchableOpacity style={styles.btn} onPress={addOwnEntry}>
          <Text style={styles.btnText}>{t(lang, 'grammarAddEntry')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  const levelBar = (
    <View style={styles.tabBar}>
      {GRAMMAR_LEVELS.map((lv) => (
        <TouchableOpacity key={lv} style={[styles.tabChip, level === lv && styles.tabChipOn]} onPress={() => restart(lv)}>
          <Text style={[styles.tabText, level === lv && styles.tabTextOn]}>{t(lang, 'grammarLevelLabel', { n: lv })}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  if (done || !q) {
    const score = scoreGrammarExercise(questions, answers);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        {tabBar}
        {levelBar}
        <Text style={styles.bigTitle}>{t(lang, 'result')}</Text>
        <Text style={styles.score}>{t(lang, 'blockScore', { correct: score.correct, total: score.total })}</Text>
        {score.wrongIds.map((pid) => {
          const p = pointById[pid];
          if (!p) return null;
          const saved = hasGrammarPoint(notebook, pid);
          return (
            <View key={pid} style={styles.wrongCard}>
              <Text style={styles.wrongTitle}>{grammarTitle(p, lang)}</Text>
              <Text style={styles.wrongPattern}>{p.pattern}</Text>
              <TouchableOpacity
                style={[styles.saveBtn, saved && styles.saveBtnOn]}
                onPress={() => savePoint(p)}
                disabled={saved}
              >
                <Text style={styles.saveText}>{saved ? t(lang, 'grammarSavedPoint') : t(lang, 'grammarSavePoint')}</Text>
              </TouchableOpacity>
            </View>
          );
        })}
        <TouchableOpacity style={styles.btn} onPress={() => restart(level)}>
          <Text style={styles.btnText}>{t(lang, 'retry')}</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  const pick = (i) => {
    if (picked !== null) return;
    setPicked(i);
  };

  const next = () => {
    const all = answers.concat([picked === null ? -1 : picked]);
    if (index + 1 >= questions.length) {
      setAnswers(all);
      setDone(true);
      if (onSession) onSession();
    } else {
      setAnswers(all);
      setIndex(index + 1);
      setPicked(null);
    }
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      {tabBar}
      <Text style={styles.intro}>{t(lang, 'grammarNoteIntro')}</Text>
      {levelBar}
      <Text style={styles.counter}>{t(lang, 'questionCounter', { i: index + 1, n: questions.length })}</Text>
      <Text style={styles.ask}>{t(lang, 'grammarExerciseAsk')}</Text>
      {point ? <Text style={styles.pointLine}>{grammarTitle(point, lang)} · {point.pattern}</Text> : null}
      {q.options.map((o, i) => {
        const isPicked = picked === i;
        const isAnswer = picked !== null && i === q.answerIndex;
        return (
          <TouchableOpacity
            key={i}
            style={[styles.option, isAnswer && styles.optionOk, isPicked && !isAnswer && styles.optionBad]}
            onPress={() => pick(i)}
          >
            <Text style={styles.optionZh}>{displayHanzi(o.zh, script)}</Text>
            <Text style={styles.optionSub}>{o.pinyin}</Text>
          </TouchableOpacity>
        );
      })}
      {picked !== null ? (
        <View>
          <View style={[styles.feedback, picked === q.answerIndex ? styles.feedbackOk : styles.feedbackBad]}>
            <Text style={styles.feedbackTitle}>{picked === q.answerIndex ? t(lang, 'correct') : t(lang, 'wrongPlain')}</Text>
          </View>
          <TouchableOpacity style={styles.btn} onPress={next}>
            <Text style={styles.btnText}>
              {index + 1 >= questions.length ? t(lang, 'seeResult') : t(lang, 'nextQuestion')}
            </Text>
          </TouchableOpacity>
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
  title: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold', flex: 1 },
  intro: { fontSize: 14, color: COLORS.text, lineHeight: 20, marginBottom: 12 },
  tabBar: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  tabChip: {
    flex: 1, backgroundColor: COLORS.card, borderRadius: 999, borderWidth: 1,
    borderColor: COLORS.border, paddingVertical: 9, alignItems: 'center',
  },
  tabChipOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  tabText: { color: COLORS.brown, fontSize: 14, fontWeight: 'bold' },
  tabTextOn: { color: '#FFFFFF' },
  counter: { color: COLORS.muted, fontSize: 15, marginBottom: 10 },
  ask: { fontSize: 17, color: COLORS.text, fontWeight: 'bold', marginBottom: 8 },
  pointLine: { fontSize: 15, color: COLORS.brown, marginBottom: 12 },
  option: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 10, marginBottom: 8,
  },
  optionOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optionBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  optionZh: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold' },
  optionSub: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center', marginTop: 10, marginBottom: 24 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  feedback: { borderRadius: 14, borderWidth: 1, padding: 12, marginBottom: 6, marginTop: 6 },
  feedbackOk: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  feedbackBad: { backgroundColor: '#FBE7E6', borderColor: COLORS.bad },
  feedbackTitle: { fontSize: 16, color: COLORS.text, fontWeight: 'bold' },
  bigTitle: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold', textAlign: 'center', marginTop: 20 },
  score: { fontSize: 30, color: COLORS.brown, fontWeight: 'bold', textAlign: 'center', marginVertical: 16 },
  wrongCard: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 12, marginBottom: 10,
  },
  wrongTitle: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold' },
  wrongPattern: { fontSize: 14, color: COLORS.muted, marginTop: 3 },
  saveBtn: {
    backgroundColor: COLORS.accentSoft, borderRadius: 10, paddingVertical: 9,
    alignItems: 'center', marginTop: 10,
  },
  saveBtnOn: { backgroundColor: '#E3F4E6' },
  saveText: { fontSize: 14, color: COLORS.brown, fontWeight: 'bold' },
  search: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 11, fontSize: 16, color: COLORS.text, marginBottom: 12,
  },
  empty: { fontSize: 15, color: COLORS.muted, lineHeight: 21, marginBottom: 12 },
  entryCard: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 12, marginBottom: 10,
  },
  entryTitle: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold' },
  entryNote: { fontSize: 15, color: COLORS.text, marginTop: 4, lineHeight: 21 },
  entryExample: { fontSize: 18, color: COLORS.brown, marginTop: 6 },
  deleteBtn: { alignSelf: 'flex-start', marginTop: 10 },
  deleteText: { fontSize: 14, color: COLORS.bad, fontWeight: 'bold' },
  subTitle: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 14, marginBottom: 10 },
  input: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 11, fontSize: 16, color: COLORS.text, marginBottom: 10,
  },
  inputMulti: { minHeight: 70, textAlignVertical: 'top' },
  error: { fontSize: 14, color: COLORS.bad, marginBottom: 10 },
});
