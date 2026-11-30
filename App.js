import React, { useEffect, useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import WordListScreen from './src/screens/WordListScreen';
import FlashcardScreen from './src/screens/FlashcardScreen';
import QuizScreen from './src/screens/QuizScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import GuideScreen from './src/screens/GuideScreen';
import {
  loadLearned, saveLearned, loadQuizStats, recordQuiz, loadPremiumDemo, savePremiumDemo,
  loadLang, saveLang, resetProgress,
} from './src/storage';
import { LANGUAGES, DEFAULT_LANG, isSupportedLang, t } from './src/i18n';
import { COLORS } from './src/theme';

export default function App() {
  const [tab, setTab] = useState('words');
  const [lang, setLang] = useState(DEFAULT_LANG);
  const [learned, setLearned] = useState({});
  const [quizStats, setQuizStats] = useState({ plays: 0, correct: 0, total: 0, best: 0 });
  const [premiumDemo, setPremiumDemo] = useState(false);
  const [flashWords, setFlashWords] = useState(null);

  useEffect(() => {
    (async () => {
      setLearned(await loadLearned());
      setQuizStats(await loadQuizStats());
      setPremiumDemo(await loadPremiumDemo());
      const saved = await loadLang();
      if (isSupportedLang(saved)) setLang(saved);
    })();
  }, []);

  const pickLang = (code) => {
    setLang(code);
    saveLang(code);
  };

  const toggleLearned = (id) => {
    setLearned((prev) => {
      const next = Object.assign({}, prev, { [id]: !prev[id] });
      saveLearned(next);
      return next;
    });
  };

  const togglePremium = (on) => {
    setPremiumDemo(on);
    savePremiumDemo(on);
  };

  const handleQuizFinish = async (correct, total) => {
    const s = await recordQuiz(correct, total);
    setQuizStats(s);
  };

  const handleResetProgress = async () => {
    const fresh = await resetProgress();
    setLearned(fresh.learned);
    setQuizStats(fresh.quizStats);
  };

  const tabs = [
    { id: 'words', name: t(lang, 'tabWords') },
    { id: 'quiz', name: t(lang, 'tabQuiz') },
    { id: 'progress', name: t(lang, 'tabProgress') },
    { id: 'guide', name: t(lang, 'tabGuide') },
  ];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.appName}>Chineasy Lab</Text>
        <Text style={styles.appSub}>{t(lang, 'subtitle')} · v1.11</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.langRow}>
          <Text style={styles.langLabel}>{t(lang, 'language')}:</Text>
          {LANGUAGES.map((l) => (
            <TouchableOpacity
              key={l.code}
              style={[styles.langChip, lang === l.code && styles.langChipOn]}
              onPress={() => pickLang(l.code)}
            >
              <Text style={[styles.langChipText, lang === l.code && styles.langChipTextOn]}>
                {l.nativeName}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <View style={styles.body}>
        {flashWords ? (
          <FlashcardScreen
            words={flashWords}
            learned={learned}
            lang={lang}
            onToggleLearned={toggleLearned}
            onClose={() => setFlashWords(null)}
          />
        ) : tab === 'words' ? (
          <WordListScreen
            learned={learned}
            lang={lang}
            onToggleLearned={toggleLearned}
            onOpenFlashcards={setFlashWords}
          />
        ) : tab === 'quiz' ? (
          <QuizScreen onFinish={handleQuizFinish} onReviewWords={setFlashWords} lang={lang} />
        ) : tab === 'guide' ? (
          <GuideScreen lang={lang} />
        ) : (
          <ProgressScreen
            learned={learned}
            quizStats={quizStats}
            premiumDemo={premiumDemo}
            lang={lang}
            onTogglePremium={togglePremium}
            onResetProgress={handleResetProgress}
          />
        )}
      </View>
      {!flashWords && (
        <View style={styles.tabbar}>
          {tabs.map((tb) => (
            <TouchableOpacity
              key={tb.id}
              style={[styles.tab, tab === tb.id && styles.tabOn]}
              onPress={() => setTab(tb.id)}
            >
              <Text style={[styles.tabText, tab === tb.id && styles.tabTextOn]}>{tb.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingTop: 48, paddingHorizontal: 16, paddingBottom: 8 },
  appName: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold' },
  appSub: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  langRow: { marginTop: 8 },
  langLabel: { fontSize: 13, color: COLORS.muted, alignSelf: 'center', marginRight: 6 },
  langChip: {
    borderWidth: 1, borderColor: COLORS.border, borderRadius: 16,
    paddingHorizontal: 12, paddingVertical: 6, marginRight: 8, backgroundColor: COLORS.card,
  },
  langChipOn: { backgroundColor: COLORS.accentSoft, borderColor: COLORS.brown },
  langChipText: { fontSize: 14, color: COLORS.muted },
  langChipTextOn: { color: COLORS.brown, fontWeight: 'bold' },
  body: { flex: 1 },
  tabbar: {
    flexDirection: 'row', borderTopWidth: 1, borderTopColor: COLORS.border,
    backgroundColor: COLORS.card, paddingBottom: 20, paddingTop: 8,
  },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 12, marginHorizontal: 6 },
  tabOn: { backgroundColor: COLORS.accentSoft },
  tabText: { fontSize: 14, color: COLORS.muted },
  tabTextOn: { color: COLORS.brown, fontWeight: 'bold' },
});
