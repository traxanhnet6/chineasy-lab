import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { DIALOGS, dialogTitle, dialogLineText, dialogQuizOptions, dialogWordIds } from '../data/dialogs';
import { COLORS } from '../theme';
import { speakHanzi } from '../speech';
import { t } from '../i18n';
import { displayHanzi } from '../data/script';
import VideoConversationScreen from './VideoConversationScreen';

// Hội thoại mẫu theo tình huống (tự soạn): đọc từng câu, nghe phát âm,
// cuối hội thoại có câu hỏi điền câu thoại còn thiếu.
export default function DialogScreen({ lang, script, onSession, onScheduleWords, onBack }) {
  const [dialog, setDialog] = useState(null);
  const [picked, setPicked] = useState(null);
  const [sessionRecorded, setSessionRecorded] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  if (showVideo) {
    return <VideoConversationScreen lang={lang} script={script} onBack={() => setShowVideo(false)} />;
  }

  if (!dialog) {
    return (
      <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{t(lang, 'dialogTitle')}</Text>
        </View>
        <TouchableOpacity style={[styles.card, styles.videoCard]} onPress={() => setShowVideo(true)}>
          <Text style={styles.cardName}>{t(lang, 'videoConvOpen')}</Text>
          <Text style={styles.cardMeta}>{t(lang, 'videoConvTitle')}</Text>
        </TouchableOpacity>
        {DIALOGS.map((d) => (
          <TouchableOpacity
            key={d.id}
            style={styles.card}
            onPress={() => { setDialog(d); setPicked(null); setSessionRecorded(false); }}
          >
            <Text style={styles.cardName}>💬 {dialogTitle(d, lang)}</Text>
            <Text style={styles.cardMeta}>{t(lang, 'sentenceCounter', { i: d.lines.length, n: d.lines.length })}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  }

  const options = dialogQuizOptions(dialog, lang);
  const optionsZh = dialog.quiz.optionsZh;
  const answerOk = picked !== null && picked === dialog.quiz.answer;

  const pick = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === dialog.quiz.answer && !sessionRecorded) {
      setSessionRecorded(true);
      if (onSession) onSession();
      if (onScheduleWords) onScheduleWords(dialogWordIds(dialog));
    }
  };

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <View style={styles.headRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => setDialog(null)}>
          <Text style={styles.backText}>‹ {t(lang, 'back')}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{dialogTitle(dialog, lang)}</Text>
      </View>

      {dialog.lines.map((line, i) => {
        const isBlank = i === dialog.quiz.blankIndex && !answerOk;
        return (
          <View key={i} style={[styles.lineRow, line.role === 'B' && styles.lineRowB]}>
            <View style={[styles.bubble, line.role === 'B' && styles.bubbleB]}>
              <Text style={styles.roleText}>{line.role}</Text>
              {isBlank ? (
                <Text style={styles.blankText}>＿＿＿＿</Text>
              ) : (
                <View>
                  <Text style={styles.zh}>{displayHanzi(line.zh, script)}</Text>
                  <Text style={styles.pinyin}>{line.pinyin}</Text>
                  <Text style={styles.trans}>{dialogLineText(line, lang)}</Text>
                  <TouchableOpacity style={styles.listenBtn} onPress={() => speakHanzi(line.zh)}>
                    <Text style={styles.listenText}>{t(lang, 'listenSentence')}</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        );
      })}

      <View style={styles.quizBox}>
        <Text style={styles.quizAsk}>{t(lang, 'dialogQuizAsk')}</Text>
        {optionsZh.map((zh, i) => {
          const show = picked !== null;
          const isAnswer = i === dialog.quiz.answer;
          return (
            <TouchableOpacity
              key={i}
              style={[
                styles.optBtn,
                show && isAnswer && styles.optRight,
                show && picked === i && !isAnswer && styles.optWrong,
              ]}
              onPress={() => pick(i)}
            >
              <Text style={styles.optZh}>{displayHanzi(zh, script)}</Text>
              <Text style={styles.optTrans}>{options[i]}</Text>
            </TouchableOpacity>
          );
        })}
        {answerOk ? <Text style={styles.doneText}>{t(lang, 'dialogDone')}</Text> : null}
      </View>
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
  card: { backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginBottom: 12 },
  videoCard: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.accent },
  cardName: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  cardMeta: { fontSize: 14, color: COLORS.muted, marginTop: 4 },
  lineRow: { flexDirection: 'row', marginBottom: 10 },
  lineRowB: { justifyContent: 'flex-end' },
  bubble: { backgroundColor: COLORS.card, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, padding: 12, maxWidth: '85%' },
  bubbleB: { backgroundColor: COLORS.accentSoft },
  roleText: { fontSize: 12, color: COLORS.muted, fontWeight: 'bold', marginBottom: 4 },
  blankText: { fontSize: 20, color: COLORS.muted },
  zh: { fontSize: 20, color: COLORS.brownDark, fontWeight: 'bold' },
  pinyin: { fontSize: 14, color: COLORS.accent, marginTop: 3 },
  trans: { fontSize: 15, color: COLORS.text, marginTop: 3 },
  listenBtn: { marginTop: 8, alignSelf: 'flex-start' },
  listenText: { fontSize: 14, color: COLORS.brown, fontWeight: 'bold' },
  quizBox: { backgroundColor: COLORS.card, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginTop: 8 },
  quizAsk: { fontSize: 17, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 12 },
  optBtn: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 14, marginBottom: 10 },
  optRight: { backgroundColor: '#E3F4E6', borderColor: COLORS.ok },
  optWrong: { backgroundColor: '#FDECEA', borderColor: COLORS.bad },
  optZh: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  optTrans: { fontSize: 14, color: COLORS.muted, marginTop: 3 },
  doneText: { fontSize: 17, color: COLORS.ok, fontWeight: 'bold', textAlign: 'center', marginTop: 6 },
});
