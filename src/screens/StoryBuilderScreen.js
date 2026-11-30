import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import {
  STORY_STARTERS, starterTitle, emptyStory, addWord, removeWordAt, moveWord,
  storyText, validateStory, saveStory, deleteStory, suggestWords,
} from '../data/storybuilder';
import { COLORS } from '../theme';
import { speakHanzi, speakSlow } from '../speech';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Tạo truyện của tôi: chạm chữ đã học để ghép thành truyện → nghe đọc → lưu theo tài khoản.
export default function StoryBuilderScreen({ lang, script, learned, stories, onSaveStories, onSession, onBack }) {
  const [story, setStory] = useState(emptyStory());
  const [selected, setSelected] = useState(-1);
  const [savedMsg, setSavedMsg] = useState(false);
  const [bankRound, setBankRound] = useState(0);

  const learnedCount = useMemo(
    () => VOCAB.filter((w) => learned && learned[w.id]).length,
    [learned]
  );
  const bank = useMemo(
    () => suggestWords(VOCAB, learned, 36, Math.random),
    [learned, bankRound]
  );
  const text = useMemo(() => storyText(story, wordById), [story]);
  const check = validateStory(story);

  const add = (wordId) => {
    setStory((s) => addWord(s, wordId));
    setSavedMsg(false);
  };

  const removeSelected = () => {
    if (selected < 0) return;
    setStory((s) => removeWordAt(s, selected));
    setSelected(-1);
  };

  const moveSelected = (dir) => {
    if (selected < 0) return;
    setStory((s) => moveWord(s, selected, dir));
    setSelected((i) => {
      const j = i + dir;
      return j >= 0 && j < story.wordIds.length ? j : i;
    });
  };

  const useStarter = (starter) => {
    setStory(Object.assign(emptyStory(), {
      title: starterTitle(starter, lang),
      wordIds: starter.wordIds.slice(),
    }));
    setSelected(-1);
    setSavedMsg(false);
  };

  const save = () => {
    if (!check.ok || !onSaveStories) return;
    const next = saveStory(stories, story);
    onSaveStories(next);
    const saved = next.find((s) => s.wordIds.join('|') === story.wordIds.join('|') && s.title === story.title) || next[0];
    if (saved) setStory(saved);
    setSavedMsg(true);
    if (onSession) onSession();
  };

  const openSaved = (s) => {
    setStory(Object.assign({}, s, { wordIds: (s.wordIds || []).slice() }));
    setSelected(-1);
    setSavedMsg(false);
  };

  const removeSaved = (id) => {
    if (onSaveStories) onSaveStories(deleteStory(stories, id));
    if (story.id === id) setStory(emptyStory());
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'sbTitle')}</Text>
      </View>

      <Text style={styles.label}>{t(lang, 'sbStarters')}</Text>
      <View style={styles.chipsRow}>
        {STORY_STARTERS.map((st) => (
          <TouchableOpacity key={st.id} style={styles.chip} onPress={() => useStarter(st)}>
            <Text style={styles.chipText}>{starterTitle(st, lang)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>
        {learnedCount > 0 ? t(lang, 'sbWordBank') : t(lang, 'sbAllWords')}
      </Text>
      {learnedCount === 0 ? <Text style={styles.note}>{t(lang, 'sbNoLearned')}</Text> : null}
      <View style={styles.chipsRow}>
        {bank.map((w) => (
          <TouchableOpacity key={w.id} style={styles.wordChip} onPress={() => add(w.id)}>
            <Text style={styles.wordChipHanzi}>{displayHanzi(w.hanzi, script)}</Text>
            <Text style={styles.wordChipPinyin}>{w.pinyin}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.moreBtn} onPress={() => setBankRound((r) => r + 1)}>
        <Text style={styles.moreText}>{t(lang, 'sbMoreWords')}</Text>
      </TouchableOpacity>

      <Text style={styles.label}>{t(lang, 'sbYourStory')}</Text>
      <View style={styles.storyBox}>
        {story.wordIds.length === 0 ? (
          <Text style={styles.empty}>{t(lang, 'sbEmptyStory')}</Text>
        ) : (
          <View style={styles.chipsRow}>
            {story.wordIds.map((id, i) => {
              const w = wordById[id];
              if (!w) return null;
              return (
                <TouchableOpacity
                  key={id + '-' + i}
                  style={[styles.storyChip, selected === i && styles.storyChipActive]}
                  onPress={() => setSelected(selected === i ? -1 : i)}
                >
                  <Text style={[styles.storyChipText, selected === i && styles.storyChipTextActive]}>
                    {displayHanzi(w.hanzi, script)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
        {selected >= 0 ? (
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actBtn} onPress={() => moveSelected(-1)}>
              <Text style={styles.actText}>←</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actBtn} onPress={() => moveSelected(1)}>
              <Text style={styles.actText}>→</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actBtn, styles.actRemove]} onPress={removeSelected}>
              <Text style={styles.actText}>{t(lang, 'sbRemoveWord')}</Text>
            </TouchableOpacity>
          </View>
        ) : story.wordIds.length > 0 ? (
          <Text style={styles.note}>{t(lang, 'sbRemoveHint')}</Text>
        ) : null}
      </View>

      {text.zh ? (
        <View style={styles.previewBox}>
          <Text style={styles.previewZh}>{displayHanzi(text.zh, script)}</Text>
          <Text style={styles.previewPinyin}>{text.pinyin}</Text>
          <Text style={styles.previewGloss}>{t(lang, 'sbGlossLabel')} {text.gloss}</Text>
          <View style={styles.rowBtns}>
            <TouchableOpacity style={styles.smallBtn} onPress={() => speakHanzi(text.zh)}>
              <Text style={styles.smallBtnText}>{t(lang, 'sbListenStory')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.smallBtn} onPress={() => speakSlow(text.zh)}>
              <Text style={styles.smallBtnText}>{t(lang, 'listenSlow')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      <Text style={styles.label}>{t(lang, 'sbTitleLabel')}</Text>
      <TextInput
        style={styles.input}
        value={story.title}
        onChangeText={(v) => { setStory((s) => Object.assign({}, s, { title: v })); setSavedMsg(false); }}
        placeholder={t(lang, 'sbTitlePlaceholder')}
        placeholderTextColor={COLORS.muted}
      />
      {!check.ok && story.wordIds.length > 0 ? (
        <Text style={styles.note}>{t(lang, 'sbNeedWords', { n: 3 })}</Text>
      ) : null}
      <TouchableOpacity
        style={[styles.btn, !check.ok && styles.btnDisabled]}
        onPress={save}
        disabled={!check.ok}
      >
        <Text style={styles.btnText}>{t(lang, 'sbSave')}</Text>
      </TouchableOpacity>
      {savedMsg ? <Text style={styles.savedMsg}>{t(lang, 'sbSavedMsg')}</Text> : null}
      <TouchableOpacity
        style={styles.newBtn}
        onPress={() => { setStory(emptyStory()); setSelected(-1); setSavedMsg(false); }}
      >
        <Text style={styles.newText}>{t(lang, 'sbNewStory')}</Text>
      </TouchableOpacity>

      <Text style={styles.label}>{t(lang, 'sbMyStories')}</Text>
      {(stories || []).length === 0 ? (
        <Text style={styles.note}>{t(lang, 'sbNoStories')}</Text>
      ) : (
        (stories || []).map((s) => {
          const st = storyText(s, wordById);
          return (
            <View key={s.id} style={styles.savedCard}>
              <View style={styles.savedMid}>
                <Text style={styles.savedTitle}>{s.title || t(lang, 'sbUntitled')}</Text>
                <Text style={styles.savedZh}>{displayHanzi(st.zh, script)}</Text>
              </View>
              <TouchableOpacity style={styles.miniBtn} onPress={() => openSaved(s)}>
                <Text style={styles.miniText}>{t(lang, 'sbOpen')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.miniBtn} onPress={() => speakHanzi(st.zh)}>
                <Text style={styles.miniText}>🔊</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.miniBtn} onPress={() => removeSaved(s.id)}>
                <Text style={[styles.miniText, styles.miniDanger]}>{t(lang, 'sbDelete')}</Text>
              </TouchableOpacity>
            </View>
          );
        })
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
  label: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold', marginTop: 16, marginBottom: 8 },
  note: { fontSize: 13, color: COLORS.muted, marginBottom: 8, lineHeight: 18 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  chipText: { fontSize: 14, color: COLORS.text },
  wordChip: { backgroundColor: COLORS.accentSoft, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6, alignItems: 'center' },
  wordChipHanzi: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  wordChipPinyin: { fontSize: 11, color: COLORS.accent },
  moreBtn: { marginTop: 10, alignSelf: 'flex-start' },
  moreText: { fontSize: 14, color: COLORS.brown, fontWeight: 'bold' },
  storyBox: { backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, padding: 14, minHeight: 72 },
  empty: { fontSize: 14, color: COLORS.muted, lineHeight: 20 },
  storyChip: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7 },
  storyChipActive: { backgroundColor: COLORS.brown, borderColor: COLORS.brownDark },
  storyChipText: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  storyChipTextActive: { color: '#FFFFFF' },
  actionRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  actBtn: { backgroundColor: COLORS.brown, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  actRemove: { backgroundColor: COLORS.bad },
  actText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  previewBox: { backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginTop: 14 },
  previewZh: { fontSize: 26, color: COLORS.brownDark, fontWeight: 'bold', lineHeight: 36 },
  previewPinyin: { fontSize: 15, color: COLORS.accent, marginTop: 6, lineHeight: 21 },
  previewGloss: { fontSize: 14, color: COLORS.text, marginTop: 6, lineHeight: 20 },
  rowBtns: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  smallBtn: { backgroundColor: COLORS.accentSoft, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  smallBtnText: { fontSize: 14, color: COLORS.brownDark, fontWeight: 'bold' },
  input: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 11, fontSize: 16, color: COLORS.text },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center', marginTop: 14 },
  btnDisabled: { backgroundColor: COLORS.muted },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  savedMsg: { fontSize: 14, color: COLORS.ok, fontWeight: 'bold', marginTop: 10, textAlign: 'center' },
  newBtn: { marginTop: 12, alignItems: 'center', padding: 8 },
  newText: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold' },
  savedCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border, padding: 12, marginBottom: 10 },
  savedMid: { flex: 1 },
  savedTitle: { fontSize: 15, color: COLORS.brownDark, fontWeight: 'bold' },
  savedZh: { fontSize: 15, color: COLORS.text, marginTop: 3 },
  miniBtn: { paddingHorizontal: 8, paddingVertical: 6 },
  miniText: { fontSize: 14, color: COLORS.brown, fontWeight: 'bold' },
  miniDanger: { color: COLORS.bad },
});
