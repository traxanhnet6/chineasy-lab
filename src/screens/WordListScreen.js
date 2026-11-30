import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { filterByLearned, searchWords, TOPICS, wordsByTopic } from '../data/vocab';
import { getNote } from '../data/notes';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf, exampleOf, topicName } from '../i18n';
import { displayHanzi } from '../data/script';

const LEARNED_FILTERS = [
  { id: 'all', key: 'filterAll' },
  { id: 'unlearned', key: 'filterUnlearned' },
  { id: 'learned', key: 'filterLearned' },
];

export default function WordListScreen({ learned, lang, script, notes, onSaveNote, onToggleLearned, onOpenFlashcards }) {
  const [topic, setTopic] = useState('all');
  const [query, setQuery] = useState('');
  const [learnedFilter, setLearnedFilter] = useState('all');
  const [noteEditId, setNoteEditId] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');

  const words = useMemo(() => {
    const base = wordsByTopic(topic);
    let found = base;
    if (query.trim()) {
      const ids = new Set(base.map((w) => w.id));
      found = searchWords(query).filter((w) => ids.has(w.id));
    }
    return filterByLearned(found, learned, learnedFilter);
  }, [topic, query, learned, learnedFilter]);

  return (
    <View style={styles.wrap}>
      <TextInput
        style={styles.search}
        placeholder={t(lang, 'searchPlaceholder')}
        placeholderTextColor={COLORS.muted}
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        horizontal
        data={[{ id: 'all', name: t(lang, 'allTopics') }].concat(
          TOPICS.map((tp) => ({ id: tp.id, name: topicName(tp.id, lang) })),
        )}
        keyExtractor={(tp) => tp.id}
        showsHorizontalScrollIndicator={false}
        style={styles.chips}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.chip, topic === item.id && styles.chipOn]}
            onPress={() => setTopic(item.id)}
          >
            <Text style={[styles.chipText, topic === item.id && styles.chipTextOn]}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
      <View style={styles.filterRow}>
        {LEARNED_FILTERS.map((f) => (
          <TouchableOpacity
            key={f.id}
            style={[styles.filterChip, learnedFilter === f.id && styles.filterChipOn]}
            onPress={() => setLearnedFilter(f.id)}
          >
            <Text style={[styles.filterText, learnedFilter === f.id && styles.filterTextOn]}>
              {t(lang, f.key)}
            </Text>
          </TouchableOpacity>
        ))}
        <Text style={styles.count}>{t(lang, 'resultCount', { n: words.length })}</Text>
      </View>
      <TouchableOpacity style={styles.flashBtn} onPress={() => onOpenFlashcards(words)}>
        <Text style={styles.flashBtnText}>{t(lang, 'learnGroup', { n: words.length })}</Text>
      </TouchableOpacity>
      <FlatList
        data={words}
        keyExtractor={(w) => w.id}
        ListEmptyComponent={<Text style={styles.empty}>{t(lang, 'noResults')}</Text>}
        renderItem={({ item }) => {
          const note = getNote(notes, item.id);
          const editing = noteEditId === item.id;
          return (
          <View style={styles.card}>
            <Illustration icon={item.icon} size={56} />
            <View style={styles.cardMid}>
              <Text style={styles.hanzi}>{displayHanzi(item.hanzi, script)}</Text>
              <Text style={styles.pinyin}>{item.pinyin}</Text>
              <Text style={styles.meaning}>{meaningOf(item, lang)}</Text>
              {!!item.example && !!item.example.zh && (
                <Text style={styles.example}>
                  {displayHanzi(item.example.zh, script)} — {exampleOf(item, lang).text}
                </Text>
              )}
              {!!note && !editing && <Text style={styles.noteLine}>📝 {note}</Text>}
              {editing ? (
                <View>
                  <TextInput
                    style={styles.noteInput}
                    placeholder={t(lang, 'notePlaceholder')}
                    placeholderTextColor={COLORS.muted}
                    value={noteDraft}
                    onChangeText={setNoteDraft}
                    multiline
                  />
                  <TouchableOpacity
                    style={styles.noteSaveBtn}
                    onPress={() => {
                      if (onSaveNote) onSaveNote(item.id, noteDraft);
                      setNoteEditId(null);
                    }}
                  >
                    <Text style={styles.noteSaveText}>{t(lang, 'noteSave')}</Text>
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>
            <TouchableOpacity style={styles.iconBtn} onPress={() => speakHanzi(item.hanzi)}>
              <Text style={styles.iconBtnText}>🔊</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => {
                if (editing) { setNoteEditId(null); } else { setNoteEditId(item.id); setNoteDraft(note); }
              }}
            >
              <Text style={styles.iconBtnText}>✏️</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} onPress={() => onToggleLearned(item.id)}>
              <Text style={[styles.iconBtnText, learned[item.id] && styles.learnedOn]}>
                {learned[item.id] ? '✓' : '○'}
              </Text>
            </TouchableOpacity>
          </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg, padding: 12 },
  search: {
    backgroundColor: COLORS.card, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 10, fontSize: 16, color: COLORS.text, marginBottom: 10,
  },
  chips: { flexGrow: 0, marginBottom: 10 },
  chip: {
    backgroundColor: COLORS.card, borderRadius: 999, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 8, marginRight: 8,
  },
  chipOn: { backgroundColor: COLORS.brown, borderColor: COLORS.brown },
  chipText: { color: COLORS.brown, fontSize: 14 },
  chipTextOn: { color: '#FFFFFF' },
  filterRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  filterChip: {
    backgroundColor: COLORS.card, borderRadius: 999, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 12, paddingVertical: 6, marginRight: 8,
  },
  filterChipOn: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  filterText: { color: COLORS.brown, fontSize: 13, fontWeight: 'bold' },
  filterTextOn: { color: '#FFFFFF' },
  count: { marginLeft: 'auto', color: COLORS.muted, fontSize: 13 },
  flashBtn: {
    backgroundColor: COLORS.accent, borderRadius: 14, paddingVertical: 12,
    alignItems: 'center', marginBottom: 12,
  },
  flashBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  empty: { textAlign: 'center', color: COLORS.muted, fontSize: 15, marginTop: 32 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 16,
    padding: 12, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border,
  },
  cardMid: { flex: 1, marginLeft: 12 },
  hanzi: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold' },
  pinyin: { fontSize: 15, color: COLORS.accent, marginTop: 2 },
  meaning: { fontSize: 15, color: COLORS.text, marginTop: 2 },
  example: { fontSize: 13, color: COLORS.muted, marginTop: 4, lineHeight: 18 },
  noteLine: { fontSize: 13, color: COLORS.brown, marginTop: 4, lineHeight: 18 },
  noteInput: {
    backgroundColor: COLORS.bg, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 10, paddingVertical: 8, fontSize: 15, color: COLORS.text,
    marginTop: 6, minHeight: 44, textAlignVertical: 'top',
  },
  noteSaveBtn: {
    backgroundColor: COLORS.accent, borderRadius: 10, paddingVertical: 8,
    alignItems: 'center', marginTop: 6,
  },
  noteSaveText: { color: '#4A2C17', fontSize: 14, fontWeight: 'bold' },
  iconBtn: { padding: 8 },
  iconBtnText: { fontSize: 22, color: COLORS.muted },
  learnedOn: { color: COLORS.ok, fontWeight: 'bold' },
});
