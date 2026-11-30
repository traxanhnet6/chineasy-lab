import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { parseImportText, importedToNotebook, IMPORT_SAMPLE } from '../data/importcards';
import { COLORS } from '../theme';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';

// Nhập bộ thẻ Anki/Quizlet (mới v1.24): dán danh sách thẻ → xem trước →
// lưu vào sổ tay thẻ tự tạo (học bằng màn Thẻ học từ sổ tay).
export default function ImportScreen({ lang, script, notebook, onSaveNotebook, onBack }) {
  const [text, setText] = useState('');
  const [preview, setPreview] = useState(null);
  const [savedCount, setSavedCount] = useState(0);

  const doPreview = () => {
    setSavedCount(0);
    setPreview(parseImportText(text));
  };

  const doSave = () => {
    if (!preview || !preview.cards.length) return;
    const fresh = importedToNotebook(preview.cards, notebook || []);
    if (fresh.length && onSaveNotebook) {
      onSaveNotebook([...(notebook || []), ...fresh]);
    }
    setSavedCount(fresh.length);
    setPreview(null);
    setText('');
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'importTitle')}</Text>
      </View>
      <Text style={styles.intro}>{t(lang, 'importIntro')}</Text>
      <Text style={styles.sample}>{IMPORT_SAMPLE}</Text>

      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder={t(lang, 'importPlaceholder')}
        placeholderTextColor={COLORS.muted}
        multiline
        textAlignVertical="top"
      />
      <TouchableOpacity style={styles.mainBtn} onPress={doPreview}>
        <Text style={styles.mainBtnText}>{t(lang, 'importPreview')}</Text>
      </TouchableOpacity>

      {savedCount > 0 ? (
        <Text style={styles.savedText}>{t(lang, 'importSaved', { n: savedCount })}</Text>
      ) : null}

      {preview ? (
        <View style={styles.previewCard}>
          <Text style={styles.previewTitle}>{t(lang, 'importFound', { n: preview.cards.length })}</Text>
          {preview.cards.slice(0, 20).map((c, i) => (
            <Text key={i} style={styles.previewLine}>
              {displayHanzi(c.hanzi, script)} {c.pinyin ? `(${c.pinyin})` : ''} — {c.meaning}
            </Text>
          ))}
          {preview.cards.length > 20 ? (
            <Text style={styles.previewLine}>{t(lang, 'importMore', { n: preview.cards.length - 20 })}</Text>
          ) : null}
          {preview.cards.length > 0 ? (
            <TouchableOpacity style={styles.mainBtn} onPress={doSave}>
              <Text style={styles.mainBtnText}>{t(lang, 'importSave')}</Text>
            </TouchableOpacity>
          ) : null}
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
  intro: { color: COLORS.muted, fontSize: 14, lineHeight: 20, marginBottom: 10 },
  sample: {
    color: COLORS.muted, fontSize: 13, lineHeight: 19, backgroundColor: COLORS.card,
    borderRadius: 12, padding: 10, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border,
  },
  input: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12,
    padding: 12, fontSize: 15, color: COLORS.text, minHeight: 140, marginBottom: 12,
  },
  mainBtn: { backgroundColor: COLORS.accent, borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 6 },
  mainBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  savedText: { color: COLORS.good || COLORS.accent, fontSize: 15, fontWeight: '700', marginTop: 12 },
  previewCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 14, marginTop: 16, borderWidth: 1, borderColor: COLORS.border },
  previewTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginBottom: 8 },
  previewLine: { color: COLORS.text, fontSize: 15, lineHeight: 22 },
});
