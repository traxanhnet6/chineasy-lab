import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { VOCAB } from '../data/vocab';
import { wordOfDay } from '../data/weekly';
import { currentStreak, todayGoalProgress } from '../data/activity';
import { todayStr } from '../data/srs';
import { COLORS } from '../theme';
import Illustration from '../components/Illustration';
import CompanionCard from '../components/CompanionCard';
import { speakHanzi } from '../speech';
import { t, meaningOf } from '../i18n';
import { featureNeedsPremium } from '../data/premium';
import { displayHanzi } from '../data/script';

// Trung tâm "Học thêm": các cách học kiểu Chineasy + kiểu Laoshi (nội dung tự soạn).
// onOpen(view): 'path' | 'lesson' | 'speak' | 'typing' | 'smart' | 'weekly' | 'handwrite'
//               | 'dialog' | 'song' | 'notebook' | 'quick' | 'duel' | 'story' | 'blocks'
//               | 'game' | 'review' | 'strokes' | 'speed' | 'listen' | 'exam'
//               | 'grammar' | 'tones' | 'textdeck' | 'hsk'
//               | 'anki' | 'film' | 'video' | 'dictation' | 'sentence' | 'dictionary'
//               | 'radicals' | 'report' | 'kids' | 'confusables'
// dueCount: số từ đến hạn ôn lặp lại hôm nay (hiện huy hiệu ở mục Ôn lặp lại).
const ITEMS = [
  { view: 'nodepath', title: 'learnNodePath', desc: 'learnNodePathDesc' },
  { view: 'readers', title: 'learnReaders', desc: 'learnReadersDesc' },
  { view: 'fillword', title: 'learnFillWord', desc: 'learnFillWordDesc' },
  { view: 'words', title: 'learnWords', desc: 'learnWordsDesc' },
  { view: 'dailyword', title: 'learnDailyWord', desc: 'learnDailyWordDesc' },
  { view: 'flow', title: 'learnFlow', desc: 'learnFlowDesc' },
  { view: 'charcard', title: 'learnCharCard', desc: 'learnCharCardDesc' },
  { view: 'lesson', title: 'learnLesson', desc: 'learnLessonDesc' },
  { view: 'path', title: 'learnPath', desc: 'learnPathDesc' },
  { view: 'speak', title: 'learnSpeak', desc: 'learnSpeakDesc' },
  { view: 'typing', title: 'learnTyping', desc: 'learnTypingDesc' },
  { view: 'smart', title: 'learnSmart', desc: 'learnSmartDesc' },
  { view: 'story', title: 'learnStory', desc: 'learnStoryDesc' },
  { view: 'storybuilder', title: 'learnStoryBuilder', desc: 'learnStoryBuilderDesc' },
  { view: 'dialog', title: 'learnDialog', desc: 'learnDialogDesc' },
  { view: 'song', title: 'learnSong', desc: 'learnSongDesc' },
  { view: 'blocks', title: 'learnBlocks', desc: 'learnBlocksDesc' },
  { view: 'game', title: 'learnGame', desc: 'learnGameDesc' },
  { view: 'review', title: 'learnReview', desc: 'learnReviewDesc' },
  { view: 'strokes', title: 'learnStrokes', desc: 'learnStrokesDesc' },
  { view: 'handwrite', title: 'learnHandwrite', desc: 'learnHandwriteDesc' },
  { view: 'speed', title: 'learnSpeed', desc: 'learnSpeedDesc' },
  { view: 'listen', title: 'learnListen', desc: 'learnListenDesc' },
  { view: 'exam', title: 'learnExam', desc: 'learnExamDesc' },
  { view: 'quick', title: 'learnQuick', desc: 'learnQuickDesc' },
  { view: 'duel', title: 'learnDuel', desc: 'learnDuelDesc' },
  { view: 'weekly', title: 'learnWeekly', desc: 'learnWeeklyDesc' },
  { view: 'notebook', title: 'learnNotebook', desc: 'learnNotebookDesc' },
  { view: 'grammar', title: 'learnGrammar', desc: 'learnGrammarDesc' },
  { view: 'tones', title: 'learnTone', desc: 'learnToneDesc' },
  { view: 'textdeck', title: 'learnTextDeck', desc: 'learnTextDeckDesc' },
  { view: 'hsk', title: 'learnHsk', desc: 'learnHskDesc' },
  { view: 'anki', title: 'learnAnki', desc: 'learnAnkiDesc' },
  { view: 'film', title: 'learnFilm', desc: 'learnFilmDesc' },
  { view: 'video', title: 'learnVideo', desc: 'learnVideoDesc' },
  { view: 'dictation', title: 'learnDictation', desc: 'learnDictationDesc' },
  { view: 'sentence', title: 'learnSentence', desc: 'learnSentenceDesc' },
  { view: 'dictionary', title: 'learnDictionary', desc: 'learnDictionaryDesc' },
  { view: 'radicals', title: 'learnRadicals', desc: 'learnRadicalsDesc' },
  { view: 'report', title: 'learnReport', desc: 'learnReportDesc' },
  { view: 'kids', title: 'learnKids', desc: 'learnKidsDesc' },
  { view: 'confusables', title: 'learnConfusable', desc: 'learnConfusableDesc' },
  { view: 'longdict', title: 'learnLongDict', desc: 'learnLongDictDesc' },
  { view: 'news', title: 'learnNews', desc: 'learnNewsDesc' },
  { view: 'grammarnote', title: 'learnGrammarNote', desc: 'learnGrammarNoteDesc' },
  { view: 'sentencerace', title: 'learnSentenceRace', desc: 'learnSentenceRaceDesc' },
  { view: 'writing', title: 'learnWriting', desc: 'learnWritingDesc' },
  { view: 'weeklytest', title: 'learnWeeklyTest', desc: 'learnWeeklyTestDesc' },
  { view: 'nbflash', title: 'learnNbFlash', desc: 'learnNbFlashDesc' },
  { view: 'speakstats', title: 'learnSpeakStats', desc: 'learnSpeakStatsDesc' },
  { view: 'family', title: 'learnFamily', desc: 'learnFamilyDesc' },
  { view: 'startpath', title: 'learnStartPath', desc: 'learnStartPathDesc' },
  { view: 'tutor', title: 'learnTutor', desc: 'learnTutorDesc' },
  { view: 'lifegame', title: 'learnLifeGame', desc: 'learnLifeGameDesc' },
  { view: 'longstory', title: 'learnLongStory', desc: 'learnLongStoryDesc' },
  { view: 'comic', title: 'learnComic', desc: 'learnComicDesc' },
  { view: 'worksheet', title: 'learnWorksheet', desc: 'learnWorksheetDesc' },
  { view: 'importcards', title: 'learnImport', desc: 'learnImportDesc' },
  { view: 'guide', title: 'learnGuide', desc: 'learnGuideDesc' },
];

export default function LearnHubScreen({ lang, script, dueCount, dueReview, premium, activity, dailyWord, dailyLearned, onOpen }) {
  const today = todayStr();
  const wod = dailyWord || wordOfDay(VOCAB, today);
  const streak = currentStreak(activity, today);
  const goal = todayGoalProgress(activity, today);

  return (
    <ScrollView style={styles.wrap} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{t(lang, 'learnTitle')}</Text>

      <CompanionCard lang={lang} activity={activity} />

      <View style={styles.streakCard}>
        <Text style={styles.streakText}>{t(lang, 'streakLine', { n: streak })}</Text>
        {dueReview > 0 ? (
          <TouchableOpacity onPress={() => onOpen('review')}>
            <Text style={styles.dueText}>{t(lang, 'srsDueLine', { n: dueReview })}</Text>
          </TouchableOpacity>
        ) : null}
        <Text style={styles.goalText}>
          {goal.reached
            ? t(lang, 'goalDone')
            : t(lang, 'goalToday', { done: goal.done, goal: goal.goal })}
        </Text>
        <View style={styles.barBg}>
          <View style={[styles.barFill, { width: Math.round(goal.ratio * 100) + '%' }]} />
        </View>
      </View>

      {wod ? (
        <TouchableOpacity style={styles.wodCard} onPress={() => onOpen('dailyword')}>
          <Illustration icon={wod.icon} size={64} />
          <View style={styles.wodMid}>
            <Text style={styles.wodLabel}>{t(lang, 'learnDailyWord')}{dailyLearned ? ' ✓' : ''}</Text>
            <Text style={styles.wodHanzi}>
              {displayHanzi(wod.hanzi, script)} <Text style={styles.wodPinyin}>{wod.pinyin}</Text>
            </Text>
            <Text style={styles.wodMeaning}>{meaningOf(wod, lang)}</Text>
          </View>
          <TouchableOpacity style={styles.wodListenBtn} onPress={() => speakHanzi(wod.hanzi)}>
            <Text style={styles.wodListen}>🔊</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      ) : null}

      {ITEMS.map((it) => {
        const locked = featureNeedsPremium(it.view) && !premium;
        return (
        <TouchableOpacity key={it.view} style={styles.card} onPress={() => onOpen(it.view)}>
          <View style={styles.cardMid}>
            <Text style={styles.cardTitle}>{t(lang, it.title)}</Text>
            <Text style={styles.cardDesc}>{t(lang, it.desc)}</Text>
          </View>
          {locked ? (
            <View style={styles.lockBadge}>
              <Text style={styles.lockText}>{'⭐ ' + t(lang, 'premiumBadge')}</Text>
            </View>
          ) : it.view === 'review' && dueCount > 0 ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{t(lang, 'dueBadge', { n: dueCount })}</Text>
            </View>
          ) : (
            <Text style={styles.arrow}>›</Text>
          )}
        </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: COLORS.bg },
  content: { padding: 16 },
  title: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', marginBottom: 14 },
  streakCard: {
    backgroundColor: COLORS.accentSoft, borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, marginBottom: 12,
  },
  streakText: { fontSize: 19, color: COLORS.brownDark, fontWeight: 'bold' },
  dueText: { fontSize: 16, color: COLORS.bad, fontWeight: 'bold', marginTop: 6 },
  goalText: { fontSize: 15, color: COLORS.text, marginTop: 6 },
  barBg: { height: 10, backgroundColor: COLORS.card, borderRadius: 999, marginTop: 10, overflow: 'hidden' },
  barFill: { height: 10, backgroundColor: COLORS.ok, borderRadius: 999 },
  wodCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 14, marginBottom: 14,
  },
  wodMid: { flex: 1, marginLeft: 12 },
  wodLabel: { fontSize: 13, color: COLORS.accent, fontWeight: 'bold' },
  wodHanzi: { fontSize: 24, color: COLORS.brownDark, fontWeight: 'bold', marginTop: 2 },
  wodPinyin: { fontSize: 15, color: COLORS.accent },
  wodMeaning: { fontSize: 15, color: COLORS.text, marginTop: 2 },
  wodListen: { fontSize: 22 },
  wodListenBtn: { padding: 6 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 18, borderWidth: 1, borderColor: COLORS.border,
    padding: 16, marginBottom: 12,
  },
  cardMid: { flex: 1 },
  cardTitle: { fontSize: 18, color: COLORS.brownDark, fontWeight: 'bold' },
  cardDesc: { fontSize: 14, color: COLORS.muted, marginTop: 4, lineHeight: 20 },
  arrow: { fontSize: 28, color: COLORS.accent, marginLeft: 8 },
  badge: {
    backgroundColor: COLORS.bad, borderRadius: 999,
    paddingHorizontal: 10, paddingVertical: 5, marginLeft: 8,
  },
  badgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  lockBadge: {
    backgroundColor: COLORS.accent, borderRadius: 999,
    paddingHorizontal: 10, paddingVertical: 5, marginLeft: 8,
  },
  lockText: { color: '#4A2C17', fontSize: 12, fontWeight: 'bold' },
});
