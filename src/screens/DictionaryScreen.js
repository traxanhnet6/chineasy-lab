import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { lookupDictionary, wordDetail } from '../data/dictionary';
import { blockMeaning, compoundNote } from '../data/blocks';
import { advancedForWord, advancedNote } from '../data/radicals';
import { getNote } from '../data/notes';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf, exampleOf, hintOf } from '../i18n';
import { displayHanzi } from '../data/script';

// Từ điển tra nhanh: gõ chữ Hán / Pinyin / nghĩa → kết quả từ vựng + gạch + chữ ghép
// + sổ tay. Chạm một từ để xem chi tiết: nghĩa, gợi nhớ, ví dụ, bộ thủ, ghi chú cá nhân.
export default function DictionaryScreen({ lang, script, notebook, notes, onSaveNote, onOpenWordWeb, onBack }) {
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState(null);
  const [noteDraft, setNoteDraft] = useState(null);

  const result = useMemo(() => lookupDictionary(query, notebook), [query, notebook]);

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={onBack}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'dictTitle')}</Text>
    </View>
  );

  if (picked) {
    const detail = wordDetail(picked);
    const adv = advancedForWord(picked.id);
    const ex = exampleOf(picked, lang);
    const hint = hintOf(picked, lang);
    const note = getNote(notes, picked.id);
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => { setPicked(null); setNoteDraft(null); }}>
            <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{t(lang, 'dictTitle')}</Text>
        </View>
        <View style={styles.detailCard}>
          <Illustration icon={picked.icon} size={110} />
          <Text style={styles.detailHanzi}>{displayHanzi(picked.hanzi, script)}</Text>
          <Text style={styles.detailPinyin}>{picked.pinyin}</Text>
          <Text style={styles.detailMeaning}>{meaningOf(picked, lang)}</Text>
          {!!hint && <Text style={styles.detailHint}>💡 {hint}</Text>}
          {!!ex && !!ex.zh && (
            <Text style={styles.detailExample}>{displayHanzi(ex.zh, script)}（{ex.pinyin}）— {ex.text}</Text>
          )}
          <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(picked.hanzi)}>
            <Text style={styles.speakText}>{t(lang, 'listen')}</Text>
          </TouchableOpacity>
          {!!onOpenWordWeb && (
            <TouchableOpacity style={styles.webBtn} onPress={() => onOpenWordWeb(picked)}>
              <Text style={styles.webBtnText}>🕸️ Xem mạng từ</Text>
            </TouchableOpacity>
          )}
        </View>

        {detail.blocks.length > 0 ? (
          <View style={styles.detailCard}>
            <Text style={styles.subTitle}>{t(lang, 'dictRadicals')}</Text>
            {detail.blocks.map((b) => (
              <Text key={b.id} style={styles.line}>
                {displayHanzi(b.char, script)} ({b.pinyin}) — {blockMeaning(b, lang)}
              </Text>
            ))}
          </View>
        ) : null}

        {detail.compounds.length > 0 || adv.length > 0 ? (
          <View style={styles.detailCard}>
            <Text style={styles.subTitle}>{t(lang, 'dictCompound')}</Text>
            {detail.compounds.map((c) => (
              <Text key={c.id} style={styles.line}>
                {displayHanzi(c.hanzi, script)} — {compoundNote(c, lang)}
              </Text>
            ))}
            {adv.map((c) => (
              <Text key={c.id} style={styles.line}>
                {displayHanzi(c.char, script)} — {advancedNote(c, lang)}
              </Text>
            ))}
          </View>
        ) : null}

        <View style={styles.detailCard}>
          <Text style={styles.subTitle}>{t(lang, 'noteTitle')}</Text>
          {noteDraft === null ? (
            <View>
              {note ? <Text style={styles.line}>{note}</Text> : null}
              <TouchableOpacity style={styles.noteBtn} onPress={() => setNoteDraft(note)}>
                <Text style={styles.noteBtnText}>✏️ {t(lang, 'noteEdit')}</Text>
              </TouchableOpacity>
            </View>
          ) : (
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
                style={styles.noteBtn}
                onPress={() => {
                  if (onSaveNote) onSaveNote(picked.id, noteDraft);
                  setNoteDraft(null);
                }}
              >
                <Text style={styles.noteBtnText}>{t(lang, 'noteSave')}</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    );
  }

  const hasAny = result.words.length > 0 || result.blocks.length > 0
    || result.compounds.length > 0 || result.notebook.length > 0;

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      <TextInput
        style={styles.search}
        placeholder={t(lang, 'searchPlaceholder')}
        placeholderTextColor={COLORS.muted}
        value={query}
        onChangeText={setQuery}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {query.trim() && !hasAny ? <Text style={styles.empty}>{t(lang, 'noResults')}</Text> : null}

      {result.words.map((w) => (
        <TouchableOpacity key={w.id} style={styles.card} onPress={() => { setPicked(w); setNoteDraft(null); }}>
          <Illustration icon={w.icon} size={52} />
          <View style={styles.cardMid}>
            <Text style={styles.cardHanzi}>
              {displayHanzi(w.hanzi, script)} <Text style={styles.cardPinyin}>{w.pinyin}</Text>
            </Text>
            <Text style={styles.cardMeaning}>{meaningOf(w, lang)}</Text>
          </View>
          {!!onOpenWordWeb && (
            <TouchableOpacity
              style={styles.cardWebBtn}
              onPress={() => onOpenWordWeb(w)}
            >
              <Text style={styles.cardWebText}>🕸️</Text>
            </TouchableOpacity>
          )}
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}

      {result.blocks.length > 0 ? (
        <View style={styles.detailCard}>
          <Text style={styles.subTitle}>{t(lang, 'dictRadicals')}</Text>
          {result.blocks.map((b) => (
            <Text key={b.id} style={styles.line}>
              {displayHanzi(b.char, script)} ({b.pinyin}) — {blockMeaning(b, lang)}
            </Text>
          ))}
        </View>
      ) : null}

      {result.compounds.length > 0 ? (
        <View style={styles.detailCard}>
          <Text style={styles.subTitle}>{t(lang, 'dictCompound')}</Text>
          {result.compounds.map((c) => (
            <Text key={c.id} style={styles.line}>
              {displayHanzi(c.hanzi, script)} — {compoundNote(c, lang)}
            </Text>
          ))}
        </View>
      ) : null}

      {result.notebook.length > 0 ? (
        <View style={styles.detailCard}>
          <Text style={styles.subTitle}>{t(lang, 'learnNotebook')}</Text>
          {result.notebook.map((w) => (
            <TouchableOpacity key={w.id} onPress={() => speakHanzi(w.hanzi)}>
              <Text style={styles.line}>
                {displayHanzi(w.hanzi, script)} ({w.pinyin}) — {w.meaning}
                {w.note ? ' · ' + w.note : ''}
              </Text>
            </TouchableOpacity>
          ))}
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
  search: {
    backgroundColor: COLORS.card, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, paddingVertical: 11, fontSize: 16, color: COLORS.text, marginBottom: 12,
  },
  empty: { textAlign: 'center', color: COLORS.muted, fontSize: 15, marginTop: 24 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 16,
    padding: 12, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border,
  },
  cardMid: { flex: 1, marginLeft: 12 },
  cardHanzi: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  cardPinyin: { fontSize: 14, color: COLORS.accent, fontWeight: 'normal' },
  cardMeaning: { fontSize: 15, color: COLORS.text, marginTop: 2 },
  arrow: { fontSize: 26, color: COLORS.accent, marginLeft: 8 },
  detailCard: {
    backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, marginBottom: 12, alignItems: 'center',
  },
  detailHanzi: { fontSize: 48, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 10 },
  detailPinyin: { fontSize: 19, color: COLORS.accent, marginTop: 4 },
  detailMeaning: { fontSize: 22, color: COLORS.text, fontWeight: 'bold', marginTop: 8 },
  detailHint: { fontSize: 15, color: COLORS.brown, marginTop: 10, textAlign: 'center', lineHeight: 21 },
  detailExample: { fontSize: 15, color: COLORS.muted, marginTop: 8, textAlign: 'center', lineHeight: 21 },
  speakBtn: {
    backgroundColor: COLORS.accentSoft, borderRadius: 14, paddingHorizontal: 20,
    paddingVertical: 11, alignItems: 'center', marginTop: 14,
  },
  speakText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  webBtn: {
    backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1.5, borderColor: COLORS.accent,
    paddingHorizontal: 20, paddingVertical: 10, alignItems: 'center', marginTop: 10,
  },
  webBtnText: { color: COLORS.brown, fontSize: 15, fontWeight: 'bold' },
  cardWebBtn: { paddingHorizontal: 6, paddingVertical: 8 },
  cardWebText: { fontSize: 20 },
  subTitle: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 8, alignSelf: 'flex-start' },
  line: { fontSize: 15, color: COLORS.text, paddingVertical: 4, alignSelf: 'flex-start' },
  noteBtn: {
    backgroundColor: COLORS.accent, borderRadius: 12, paddingHorizontal: 16,
    paddingVertical: 10, alignItems: 'center', marginTop: 10,
  },
  noteBtnText: { color: '#4A2C17', fontSize: 15, fontWeight: 'bold' },
  noteInput: {
    backgroundColor: COLORS.bg, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, color: COLORS.text,
    minHeight: 64, textAlignVertical: 'top',
  },
});
