import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import {
  NEWS_ARTICLES, newsTitle, newsSentenceText, newsQuestionText,
  newsQuestionOptions, newsWordIds, scoreNewsQuestions,
} from '../data/news';
import { tokenizeLine } from '../data/films';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { displayHanzi } from '../data/script';

const wordById = {};
VOCAB.forEach((w) => { wordById[w.id] = w; });

// Học qua tin ngắn tự soạn: chọn bài → đọc từng câu (chạm từ để tra nghĩa + nghe)
// → trả lời câu hỏi đọc hiểu cuối bài.
export default function NewsScreen({ lang, script, onSession, onScheduleWords, onBack }) {
  const [articleId, setArticleId] = useState(null);
  const [pickedWord, setPickedWord] = useState(null);
  const [answers, setAnswers] = useState({});
  const [graded, setGraded] = useState(false);

  const article = NEWS_ARTICLES.find((a) => a.id === articleId) || null;

  const head = (
    <View style={styles.headRow}>
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => { if (article) { setArticleId(null); setPickedWord(null); } else if (onBack) onBack(); }}
      >
        <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{t(lang, 'newsTitle')}</Text>
    </View>
  );

  if (!article) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        {head}
        <Text style={styles.intro}>{t(lang, 'newsIntro')}</Text>
        {NEWS_ARTICLES.map((a) => (
          <TouchableOpacity
            key={a.id}
            style={styles.articleCard}
            onPress={() => { setArticleId(a.id); setAnswers({}); setGraded(false); setPickedWord(null); }}
          >
            <Illustration icon={a.icon} size={56} />
            <View style={styles.articleMid}>
              <Text style={styles.articleTitle}>{newsTitle(a, lang)}</Text>
              <Text style={styles.articleSub}>{t(lang, 'newsWordCount', { n: newsWordIds(a).length })}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  const picked = pickedWord ? wordById[pickedWord] : null;
  const answerList = article.questions.map((_, i) => (answers[i] === undefined ? -1 : answers[i]));
  const score = graded ? scoreNewsQuestions(article, answerList) : null;

  const grade = () => {
    setGraded(true);
    if (onSession) onSession();
    if (onScheduleWords) onScheduleWords(newsWordIds(article));
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      {head}
      <Text style={styles.articleHead}>{newsTitle(article, lang)}</Text>
      <Text style={styles.hint}>{t(lang, 'newsTapWord')}</Text>

      {picked ? (
        <View style={styles.wordBox}>
          <View style={styles.wordBoxMid}>
            <Text style={styles.wordBoxHanzi}>{displayHanzi(picked.hanzi, script)}</Text>
            <Text style={styles.wordBoxSub}>{picked.pinyin} · {meaningOf(picked, lang)}</Text>
          </View>
          <TouchableOpacity style={styles.speakBtn} onPress={() => speakHanzi(picked.hanzi)}>
            <Text style={styles.speakText}>🔊</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {article.sentences.map((s, si) => {
        const tokens = tokenizeLine(s.zh, VOCAB);
        return (
          <View key={si} style={styles.sentenceCard}>
            <Text style={styles.sentenceZh}>
              {tokens.map((tok, ti) => (
                <Text
                  key={ti}
                  style={tok.wordId ? styles.tokenWord : styles.tokenPlain}
                  onPress={tok.wordId ? () => { setPickedWord(tok.wordId); speakHanzi(wordById[tok.wordId].hanzi); } : undefined}
                >
                  {displayHanzi(tok.text, script)}
                </Text>
              ))}
            </Text>
            <Text style={styles.sentencePinyin}>{s.pinyin}</Text>
            <Text style={styles.sentenceVi}>{newsSentenceText(s, lang)}</Text>
            <TouchableOpacity style={styles.listenBtn} onPress={() => speakHanzi(s.zh)}>
              <Text style={styles.listenText}>{t(lang, 'newsListenSentence')}</Text>
            </TouchableOpacity>
          </View>
        );
      })}

      <Text style={styles.qTitle}>{t(lang, 'newsQuestionsTitle')}</Text>
      {article.questions.map((q, qi) => (
        <View key={qi} style={styles.qCard}>
          <Text style={styles.qText}>{qi + 1}. {newsQuestionText(q, lang)}</Text>
          {newsQuestionOptions(q, lang).map((opt, oi) => {
            const isPicked = answers[qi] === oi;
            const isAnswer = graded && oi === q.answer;
            return (
              <TouchableOpacity
                key={oi}
                style={[styles.option, isPicked && !graded && styles.optionPicked, isAnswer && styles.optionOk, graded && isPicked && !isAnswer && styles.optionBad]}
                onPress={() => { if (!graded) setAnswers(Object.assign({}, answers, { [qi]: oi })); }}
              >
                <Text style={styles.optionText}>{opt}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}

      {graded && score ? (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>{t(lang, 'blockScore', { correct: score.correct, total: score.total })}</Text>
        </View>
      ) : (
        <TouchableOpacity style={styles.btn} onPress={grade}>
          <Text style={styles.btnText}>{t(lang, 'seeResult')}</Text>
        </TouchableOpacity>
      )}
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
  intro: { fontSize: 15, color: COLORS.text, lineHeight: 22, marginBottom: 14 },
  articleCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 14, marginBottom: 12,
  },
  articleMid: { flex: 1, marginLeft: 12 },
  articleTitle: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  articleSub: { fontSize: 14, color: COLORS.muted, marginTop: 3 },
  arrow: { fontSize: 28, color: COLORS.accent },
  articleHead: { fontSize: 22, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 6 },
  hint: { fontSize: 14, color: COLORS.muted, marginBottom: 12 },
  wordBox: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.accentSoft,
    borderRadius: 14, borderWidth: 1, borderColor: COLORS.border, padding: 12, marginBottom: 12,
  },
  wordBoxMid: { flex: 1 },
  wordBoxHanzi: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold' },
  wordBoxSub: { fontSize: 15, color: COLORS.text, marginTop: 3 },
  speakBtn: { padding: 8 },
  speakText: { fontSize: 22 },
  sentenceCard: {
    backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 10,
  },
  sentenceZh: { fontSize: 22, lineHeight: 32 },
  tokenWord: { color: COLORS.brownDark, fontWeight: 'bold', textDecorationLine: 'underline' },
  tokenPlain: { color: COLORS.text },
  sentencePinyin: { fontSize: 15, color: COLORS.accent, marginTop: 4 },
  sentenceVi: { fontSize: 15, color: COLORS.text, marginTop: 3 },
  listenBtn: { alignSelf: 'flex-start', marginTop: 8 },
  listenText: { fontSize: 14, color: COLORS.brown, fontWeight: 'bold' },
  qTitle: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 10, marginBottom: 10 },
  qCard: {
    backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 10,
  },
  qText: { fontSize: 16, color: COLORS.text, fontWeight: 'bold', marginBottom: 10 },
  option: {
    borderWidth: 1, borderColor: COLORS.border, borderRadius: 12,
    paddingHorizontal: 12, paddingVertical: 10, marginBottom: 8, backgroundColor: COLORS.bg,
  },
  optionPicked: { borderColor: COLORS.brown, backgroundColor: COLORS.accentSoft },
  optionOk: { borderColor: COLORS.ok, backgroundColor: '#E3F4E6' },
  optionBad: { borderColor: COLORS.bad, backgroundColor: '#FBE7E6' },
  optionText: { fontSize: 15, color: COLORS.text },
  btn: { backgroundColor: COLORS.brown, borderRadius: 14, paddingVertical: 13, alignItems: 'center', marginTop: 6, marginBottom: 24 },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  resultBox: {
    backgroundColor: COLORS.accentSoft, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, alignItems: 'center', marginBottom: 24,
  },
  resultText: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold' },
});
