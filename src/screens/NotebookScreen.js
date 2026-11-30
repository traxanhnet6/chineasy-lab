import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { validateNotebookWord, createNotebookWord, addNotebookWord, removeNotebookWord, searchNotebook } from '../data/notebook';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';

// Sổ tay từ vựng cá nhân: người học tự thêm từ + ghi chú, tìm kiếm, nghe phát âm,
// học thẻ từ sổ tay (chuyển sang màn hình thẻ với icon mặc định).
export default function NotebookScreen({ lang, script, notebook, onSaveNotebook, onOpenFlashcards, onBack }) {
  const [hanzi, setHanzi] = useState('');
  const [pinyin, setPinyin] = useState('');
  const [meaning, setMeaning] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  const list = useMemo(() => searchNotebook(notebook || [], query), [notebook, query]);

  const add = () => {
    const err = validateNotebookWord(hanzi, meaning, notebook || []);
    if (err) { setError(t(lang, err)); return; }
    const word = createNotebookWord(hanzi, pinyin, meaning, note, new Date().toISOString(), Math.random);
    onSaveNotebook(addNotebookWord(notebook || [], word));
    setHanzi(''); setPinyin(''); setMeaning(''); setNote(''); setError('');
  };

  const remove = (id) => onSaveNotebook(removeNotebookWord(notebook || [], id));

  const studyNotebook = () => {
    const words = (notebook || []).map((w) => ({
      id: w.id, hanzi: w.hanzi, pinyin: w.pinyin, meaning: w.meaning,
      hint: w.note || '', icon: 'hello',
      example: { zh: w.hanzi, pinyin: w.pinyin, vi: w.meaning },
    }));
    if (words.length && onOpenFlashcards) onOpenFlashcards(words);
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'notebookTitle')}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t(lang, 'notebookAdd')}</Text>
        <TextInput style={styles.input} value={hanzi} onChangeText={setHanzi} placeholder={t(lang, 'notebookHanzi')} placeholderTextColor={COLORS.muted} />
        <TextInput style={styles.input} value={pinyin} onChangeText={setPinyin} placeholder={t(lang, 'notebookPinyin')} placeholderTextColor={COLORS.muted} autoCapitalize="none" />
        <TextInput style={styles.input} value={meaning} onChangeText={setMeaning} placeholder={t(lang, 'notebookMeaning')} placeholderTextColor={COLORS.muted} />
        <TextInput style={styles.input} value={note} onChangeText={setNote} placeholder={t(lang, 'notebookNote')} placeholderTextColor={COLORS.muted} />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <TouchableOpacity style={styles.btn} onPress={add}>
          <Text style={styles.btnText}>{t(lang, 'notebookSave')}</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.searchInput}
        value={query}
        onChangeText={setQuery}
        placeholder={t(lang, 'searchPlaceholder')}
        placeholderTextColor={COLORS.muted}
      />

      {(notebook || []).length > 0 ? (
        <TouchableOpacity style={styles.btnAlt} onPress={studyNotebook}>
          <Text style={styles.btnText}>{t(lang, 'studyLevel')}</Text>
        </TouchableOpacity>
      ) : null}

      {list.length === 0 ? (
        <Text style={styles.empty}>{t(lang, 'notebookEmpty')}</Text>
      ) : (
        list.map((w) => (
          <View key={w.id} style={styles.wordCard}>
            <View style={styles.wordMid}>
              <Text style={styles.wordHanzi}>{displayHanzi(w.hanzi, script)} <Text style={styles.wordPinyin}>{w.pinyin}</Text></Text>
              <Text style={styles.wordMeaning}>{w.meaning}</Text>
              {w.note ? <Text style={styles.wordNote}>{w.note}</Text> : null}
            </View>
            <TouchableOpacity onPress={() => speakHanzi(w.hanzi)}>
              <Text style={styles.listenText}>🔊</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => remove(w.id)}>
              <Text style={styles.deleteText}>{t(lang, 'notebookDelete')}</Text>
            </TouchableOpacity>
          </View>
        ))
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
  card: { backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginBottom: 14 },
  cardTitle: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 10 },
  input: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 11, fontSize: 16, color: COLORS.text, marginBottom: 10 },
  searchInput: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 11, fontSize: 16, color: COLORS.text, marginBottom: 12 },
  error: { fontSize: 14, color: COLORS.bad, marginBottom: 8 },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingVertical: 12, alignItems: 'center' },
  btnAlt: { backgroundColor: COLORS.accent, borderRadius: 14, paddingVertical: 12, alignItems: 'center', marginBottom: 14 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  empty: { fontSize: 15, color: COLORS.muted, textAlign: 'center', marginTop: 10 },
  wordCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, padding: 14, marginBottom: 10 },
  wordMid: { flex: 1 },
  wordHanzi: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold' },
  wordPinyin: { fontSize: 15, color: COLORS.accent },
  wordMeaning: { fontSize: 15, color: COLORS.text, marginTop: 3 },
  wordNote: { fontSize: 13, color: COLORS.muted, marginTop: 3 },
  listenText: { fontSize: 20, marginRight: 12 },
  deleteText: { fontSize: 14, color: COLORS.bad, fontWeight: 'bold' },
});
