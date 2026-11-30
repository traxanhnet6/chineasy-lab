import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { COMICS, comicTitle, comicWordIds } from '../data/comic';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Thẻ học theo tranh truyện tranh (mới v1.24): đọc theo từng khung tranh,
// chạm khung để nghe, chạm từ để tra nghĩa ngay.
export default function ComicScreen({ lang, script, onSession, onScheduleWords, onBack }) {
  const [comicId, setComicId] = useState(null);
  const [pickedWord, setPickedWord] = useState(null);

  const comic = COMICS.find((c) => c.id === comicId) || null;
  const line = (obj) => (lang === 'en' ? obj.en : obj.vi);

  const head = (title, backFn) => (
    <View style={styles.headRow}>
      <TouchableOpacity style={styles.backBtn} onPress={backFn}>
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
    </View>
  );

  if (!comic) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head(t(lang, 'comicTitle'), onBack)}
        <Text style={styles.intro}>{t(lang, 'comicIntro')}</Text>
        {COMICS.map((c) => (
          <TouchableOpacity key={c.id} style={styles.card} onPress={() => { setComicId(c.id); setPickedWord(null); }}>
            <Text style={styles.cardTitle}>{comicTitle(c, lang)}</Text>
            <Text style={styles.cardSub}>{t(lang, 'comicPanels', { n: c.panels.length })}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head(comicTitle(comic, lang), () => setComicId(null))}
      {pickedWord ? (
        <View style={styles.pickedBox}>
          <Text style={styles.pickedHanzi}>{displayHanzi(pickedWord.hanzi, script)}</Text>
          <Text style={styles.pickedPinyin}>{pickedWord.pinyin}</Text>
          <Text style={styles.pickedMeaning}>{meaningOf(pickedWord, lang)}</Text>
        </View>
      ) : null}
      {comic.panels.map((p, i) => (
        <View key={i} style={styles.panel}>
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
                  style={styles.chip}
                  onPress={() => { setPickedWord(w); speakHanzi(w.hanzi); }}
                >
                  <Text style={styles.chipText}>{displayHanzi(w.hanzi, script)}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      ))}
      <TouchableOpacity
        style={styles.mainBtn}
        onPress={() => {
          if (onSession) onSession({ correct: 1, total: 1 });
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
  card: { backgroundColor: COLORS.card, borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  cardTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  cardSub: { color: COLORS.muted, fontSize: 13, marginTop: 3 },
  panel: { backgroundColor: COLORS.card, borderRadius: 16, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  panelMain: { flexDirection: 'row', alignItems: 'center' },
  panelMid: { flex: 1, marginLeft: 12 },
  panelHanzi: { fontSize: 20, fontWeight: '800', color: COLORS.text, lineHeight: 28 },
  panelPinyin: { color: COLORS.accent, fontSize: 14, fontWeight: '700', marginTop: 2 },
  panelVi: { color: COLORS.muted, fontSize: 15, marginTop: 2 },
  speaker: { fontSize: 18 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  chip: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 },
  chipText: { color: COLORS.text, fontSize: 14, fontWeight: '700' },
  pickedBox: { backgroundColor: COLORS.card, borderRadius: 14, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: COLORS.accent },
  pickedHanzi: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  pickedPinyin: { color: COLORS.accent, fontSize: 14, fontWeight: '700' },
  pickedMeaning: { color: COLORS.text, fontSize: 15 },
  mainBtn: { backgroundColor: COLORS.accent, borderRadius: 12, paddingVertical: 12, alignItems: 'center', marginTop: 8 },
  mainBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});
