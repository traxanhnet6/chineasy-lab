import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { hskOf } from '../data/hsk';
import { posOf, posNote, dailyQuizOptions } from '../data/dailyword';
import { idiomField, idiomExampleText } from '../data/idioms';
import { logicLines, advancedParts, advancedStructure } from '../data/charcard';
import { todayStr } from '../data/srs';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi, speakSlow, speakSyllables } from '../speech';
import { t, meaningOf, hintOf, exampleOf, topicName } from '../i18n';
import { displayHanzi } from '../data/script';

// "Mỗi ngày 1 từ mới" (v1.33): từ mới hôm nay theo cấp HSK đang học +
// 1 thành ngữ — nghĩa, ví dụ, hình minh họa tự vẽ, cấu trúc ngữ pháp,
// nghe phát âm, học → vào lịch ôn lặp lại, kèm kiểm tra nhanh 3 đáp án.
const POS_KEY = {
  verb: 'dailyPosVerb', noun: 'dailyPosNoun', adj: 'dailyPosAdj',
  pronoun: 'dailyPosPronoun', measure: 'dailyPosMeasure', function: 'dailyPosFunction',
};

export default function DailyWordScreen({
  lang, script, word, idiom, learned, srs, idiomDone, allLearned,
  onMarkLearnedGrade, onAnswer, onLearnIdiom, onBack,
}) {
  const [picked, setPicked] = useState(null);
  const today = todayStr();
  const options = useMemo(
    () => (word ? dailyQuizOptions(word, VOCAB, today, (w) => meaningOf(w, lang)) : []),
    [word, today, lang],
  );

  if (!word) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{t(lang, 'dailyWordTitle')}</Text>
        </View>
        <Text style={styles.empty}>{t(lang, 'emptyGroup')}</Text>
      </ScrollView>
    );
  }

  const isLearned = !!(learned && learned[word.id]);
  const srsState = srs && srs[word.id];
  const ex = exampleOf(word, lang);
  const lines = logicLines(word, lang);
  const parts = advancedParts(word, lang);
  const structure = advancedStructure(word);
  const structKey = structure === 'left-right' ? 'ccStructLeftRight'
    : structure === 'top-bottom' ? 'ccStructTopBottom'
      : structure === 'semi' ? 'ccStructSemi' : null;

  const pickOption = (opt) => {
    if (picked) return;
    setPicked(opt);
    if (onAnswer) onAnswer(word.id, !!opt.correct);
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{t(lang, 'dailyWordTitle')}</Text>
      </View>
      <Text style={styles.dateLine}>{today}</Text>
      {allLearned ? <Text style={styles.allLearned}>{t(lang, 'dailyAllLearned')}</Text> : null}

      <View style={styles.card}>
        <View style={styles.badgeRow}>
          <View style={styles.newBadge}><Text style={styles.newBadgeText}>{t(lang, 'dailyNewBadge')}</Text></View>
          <View style={styles.hskBadge}><Text style={styles.hskBadgeText}>{t(lang, 'dailyHskBadge', { n: hskOf(word) })}</Text></View>
        </View>
        <Illustration icon={word.icon} size={150} />
        <Text style={styles.hanzi}>{displayHanzi(word.hanzi, script)}</Text>
        <Text style={styles.pinyin}>{word.pinyin}</Text>
        <Text style={styles.meaning}>{meaningOf(word, lang)}</Text>
        <Text style={styles.topic}>{t(lang, 'dailyTopicLine', { topic: topicName(word.topic, lang) })}</Text>
        {!!hintOf(word, lang) && <Text style={styles.mnemonic}>💡 {hintOf(word, lang)}</Text>}
        <View style={styles.rowBtns}>
          <TouchableOpacity style={styles.smallBtn} onPress={() => speakHanzi(word.hanzi)}>
            <Text style={styles.smallBtnText}>{t(lang, 'listen')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.smallBtn} onPress={() => speakSlow(word.hanzi)}>
            <Text style={styles.smallBtnText}>{t(lang, 'listenSlow')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.smallBtn} onPress={() => speakSyllables(word.hanzi)}>
            <Text style={styles.smallBtnText}>{t(lang, 'syllableSlow')}</Text>
          </TouchableOpacity>
        </View>
        {isLearned ? (
          <View style={styles.learnedBox}>
            <Text style={styles.learnedText}>{t(lang, 'dailyLearnedLine')}</Text>
            {srsState && srsState.due ? (
              <Text style={styles.reviewText}>{t(lang, 'dailyReviewLine', { date: srsState.due })}</Text>
            ) : null}
          </View>
        ) : (
          <TouchableOpacity
            style={styles.learnBtn}
            onPress={() => onMarkLearnedGrade && onMarkLearnedGrade(word.id, 'easy')}
          >
            <Text style={styles.learnBtnText}>{t(lang, 'dailyLearnBtn')}</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.box}>
        <Text style={styles.boxTitle}>{t(lang, 'dailyGrammarTitle')}</Text>
        <Text style={styles.posLine}>{t(lang, POS_KEY[posOf(word)])} · {displayHanzi(word.hanzi, script)} ({word.pinyin})</Text>
        <Text style={styles.bodyText}>{posNote(word, lang)}</Text>
        {parts.length > 0 ? (
          <Text style={styles.bodyText}>
            {t(lang, 'ccPartsLabel')} {parts.map((p) => displayHanzi(p.char, script) + ' ' + p.pinyin + ' (' + p.meaning + ')').join(' + ')}
            {structKey ? ' · ' + t(lang, structKey) : ''}
          </Text>
        ) : null}
        {lines.map((line, i) => <Text key={i} style={styles.bodyText}>• {line}</Text>)}
      </View>

      {!!word.example && !!word.example.zh && (
        <View style={styles.exampleBox}>
          <Text style={styles.exampleLabel}>{t(lang, 'exampleLabel')}</Text>
          <Text style={styles.exampleZh}>{displayHanzi(word.example.zh, script)}</Text>
          <Text style={styles.examplePinyin}>{word.example.pinyin}</Text>
          <Text style={styles.exampleVi}>{ex.text}</Text>
          <TouchableOpacity style={styles.smallBtn} onPress={() => speakHanzi(word.example.zh)}>
            <Text style={styles.smallBtnText}>{t(lang, 'listenExample')}</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.box}>
        <Text style={styles.boxTitle}>{t(lang, 'dailyQuizTitle')}</Text>
        {options.map((opt) => {
          const isPicked = picked && picked.id === opt.id;
          const showCorrect = picked && opt.correct;
          return (
            <TouchableOpacity
              key={opt.id}
              style={[styles.optBtn, showCorrect && styles.optCorrect, isPicked && !opt.correct && styles.optWrong]}
              onPress={() => pickOption(opt)}
            >
              <Text style={[styles.optText, (showCorrect || (isPicked && !opt.correct)) && styles.optTextOn]}>{opt.text}</Text>
            </TouchableOpacity>
          );
        })}
        {picked ? (
          <Text style={picked.correct ? styles.quizOk : styles.quizBad}>
            {picked.correct ? t(lang, 'dailyQuizCorrect') : t(lang, 'dailyQuizWrong')}
          </Text>
        ) : null}
      </View>

      {idiom ? (
        <View style={styles.idiomCard}>
          <Text style={styles.idiomTitle}>{t(lang, 'dailyIdiomTitle')}</Text>
          <Text style={styles.idiomHanzi}>{displayHanzi(idiom.hanzi, script)}</Text>
          <Text style={styles.idiomPinyin}>{idiom.pinyin}</Text>
          <View style={styles.rowBtns}>
            <TouchableOpacity style={styles.smallBtn} onPress={() => speakHanzi(idiom.hanzi)}>
              <Text style={styles.smallBtnText}>{t(lang, 'listen')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.smallBtn} onPress={() => speakSlow(idiom.hanzi)}>
              <Text style={styles.smallBtnText}>{t(lang, 'listenSlow')}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.idiomLabel}>{t(lang, 'dailyIdiomLiteral')}</Text>
          <Text style={styles.bodyText}>{idiomField(idiom, 'literal', lang)}</Text>
          <Text style={styles.idiomLabel}>{t(lang, 'dailyIdiomMeaning')}</Text>
          <Text style={styles.bodyText}>{idiomField(idiom, 'meaning', lang)}</Text>
          <Text style={styles.idiomLabel}>{t(lang, 'dailyIdiomStructure')}</Text>
          <Text style={styles.bodyText}>{idiomField(idiom, 'structure', lang)}</Text>
          <View style={styles.exampleBox}>
            <Text style={styles.exampleLabel}>{t(lang, 'exampleLabel')}</Text>
            <Text style={styles.exampleZh}>{displayHanzi(idiom.example.zh, script)}</Text>
            <Text style={styles.examplePinyin}>{idiom.example.pinyin}</Text>
            <Text style={styles.exampleVi}>{idiomExampleText(idiom, lang)}</Text>
            <TouchableOpacity style={styles.smallBtn} onPress={() => speakHanzi(idiom.example.zh)}>
              <Text style={styles.smallBtnText}>{t(lang, 'listenExample')}</Text>
            </TouchableOpacity>
          </View>
          {idiomDone ? (
            <Text style={styles.learnedText}>{t(lang, 'dailyIdiomLearned')}</Text>
          ) : (
            <TouchableOpacity style={styles.learnBtn} onPress={() => onLearnIdiom && onLearnIdiom(idiom.id)}>
              <Text style={styles.learnBtnText}>{t(lang, 'dailyIdiomLearnBtn')}</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  headRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  backBtn: { paddingVertical: 6, paddingRight: 12 },
  backText: { fontSize: 16, color: COLORS.brown, fontWeight: 'bold' },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  dateLine: { fontSize: 14, color: COLORS.muted, marginBottom: 10 },
  allLearned: { fontSize: 15, color: COLORS.ok, fontWeight: 'bold', marginBottom: 10 },
  empty: { fontSize: 16, color: COLORS.text, marginVertical: 24, textAlign: 'center' },
  card: { backgroundColor: COLORS.card, borderRadius: 24, borderWidth: 1, borderColor: COLORS.border, padding: 22, alignItems: 'center' },
  badgeRow: { flexDirection: 'row', gap: 8, alignSelf: 'flex-start', marginBottom: 6 },
  newBadge: { backgroundColor: COLORS.bad, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  newBadgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  hskBadge: { backgroundColor: COLORS.accentSoft, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  hskBadgeText: { color: COLORS.brownDark, fontSize: 12, fontWeight: 'bold' },
  hanzi: { fontSize: 64, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8 },
  pinyin: { fontSize: 24, color: COLORS.accent, marginTop: 6 },
  meaning: { fontSize: 21, color: COLORS.text, marginTop: 4, textAlign: 'center' },
  topic: { fontSize: 14, color: COLORS.muted, marginTop: 6 },
  mnemonic: { fontSize: 15, color: COLORS.brown, marginTop: 10, textAlign: 'center', lineHeight: 21 },
  rowBtns: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 14 },
  smallBtn: { backgroundColor: COLORS.accentSoft, borderWidth: 1, borderColor: COLORS.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  smallBtnText: { fontSize: 14, color: COLORS.brownDark, fontWeight: 'bold' },
  learnBtn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingVertical: 13, paddingHorizontal: 22, alignItems: 'center', marginTop: 16 },
  learnBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  learnedBox: { alignItems: 'center', marginTop: 16 },
  learnedText: { fontSize: 15, color: COLORS.ok, fontWeight: 'bold', textAlign: 'center' },
  reviewText: { fontSize: 14, color: COLORS.muted, marginTop: 4 },
  box: { backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginTop: 14 },
  boxTitle: { fontSize: 16, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 8 },
  posLine: { fontSize: 15, color: COLORS.brown, fontWeight: 'bold', marginBottom: 6 },
  bodyText: { fontSize: 14, color: COLORS.text, lineHeight: 21, marginTop: 4 },
  exampleBox: { backgroundColor: COLORS.accentSoft, borderRadius: 14, padding: 14, marginTop: 14 },
  exampleLabel: { fontSize: 13, color: COLORS.brown, fontWeight: 'bold' },
  exampleZh: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 4 },
  examplePinyin: { fontSize: 14, color: COLORS.accent, marginTop: 2 },
  exampleVi: { fontSize: 15, color: COLORS.text, marginTop: 2, marginBottom: 10 },
  optBtn: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 14, marginTop: 8 },
  optCorrect: { backgroundColor: COLORS.ok, borderColor: COLORS.ok },
  optWrong: { backgroundColor: COLORS.bad, borderColor: COLORS.bad },
  optText: { fontSize: 16, color: COLORS.text },
  optTextOn: { color: '#FFFFFF', fontWeight: 'bold' },
  quizOk: { fontSize: 15, color: COLORS.ok, fontWeight: 'bold', marginTop: 10 },
  quizBad: { fontSize: 15, color: COLORS.bad, fontWeight: 'bold', marginTop: 10 },
  idiomCard: { backgroundColor: COLORS.card, borderRadius: 24, borderWidth: 1, borderColor: COLORS.accent, padding: 20, marginTop: 14, alignItems: 'center' },
  idiomTitle: { fontSize: 15, color: COLORS.accent, fontWeight: 'bold', alignSelf: 'flex-start' },
  idiomHanzi: { fontSize: 46, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 8 },
  idiomPinyin: { fontSize: 19, color: COLORS.accent, marginTop: 4 },
  idiomLabel: { fontSize: 13, color: COLORS.brown, fontWeight: 'bold', marginTop: 12, alignSelf: 'flex-start' },
});
