import React, { useEffect, useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import WordListScreen from './src/screens/WordListScreen';
import FlashcardScreen from './src/screens/FlashcardScreen';
import LearnHubScreen from './src/screens/LearnHubScreen';
import PathScreen from './src/screens/PathScreen';
import StoryScreen from './src/screens/StoryScreen';
import BlocksScreen from './src/screens/BlocksScreen';
import GameScreen from './src/screens/GameScreen';
import ReviewScreen from './src/screens/ReviewScreen';
import StrokeScreen from './src/screens/StrokeScreen';
import SpeedScreen from './src/screens/SpeedScreen';
import ListenScreen from './src/screens/ListenScreen';
import ExamScreen from './src/screens/ExamScreen';
import PremiumScreen from './src/screens/PremiumScreen';
import QuizScreen from './src/screens/QuizScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import GuideScreen from './src/screens/GuideScreen';
import AccountScreen from './src/screens/AccountScreen';
import {
  loadLearned, saveLearned, loadQuizStats, recordQuiz,
  loadLang, saveLang, resetProgress,
  loadScript, saveScript,
  loadSrs, saveSrs,
  loadAccounts, saveAccounts, loadSession, saveSession, deleteAccountData,
} from './src/storage';
import { dueWordIds, gradeSrs, todayStr } from './src/data/srs';
import {
  validateRegistration, createAccountRecord, findAccount, verifyPassword, publicProfile,
} from './src/data/accounts';
import { VOCAB } from './src/data/vocab';
import { SCRIPT_OPTIONS, DEFAULT_SCRIPT, isSupportedScript } from './src/data/script';
import { isPremium, activatePremium, featureNeedsPremium, purchaseWithGooglePlay, premiumDaysLeft } from './src/data/premium';
import { LANGUAGES, DEFAULT_LANG, isSupportedLang, t } from './src/i18n';
import { COLORS } from './src/theme';

export default function App() {
  const [tab, setTab] = useState('words');
  const [learnView, setLearnView] = useState(null); // null | 'path' | 'story' | 'blocks' | 'game' | 'review' | 'strokes' | 'speed' | 'listen' | 'exam'
  const [lang, setLang] = useState(DEFAULT_LANG);
  const [script, setScript] = useState(DEFAULT_SCRIPT); // dạng chữ Hán: giản thể (mặc định) / phồn thể
  const [learned, setLearned] = useState({});
  const [quizStats, setQuizStats] = useState({ plays: 0, correct: 0, total: 0, best: 0 });
  const [srs, setSrs] = useState({});
  const [showPremium, setShowPremium] = useState(false);
  const [flashWords, setFlashWords] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [account, setAccount] = useState(null); // bản ghi tài khoản đang đăng nhập (null = khách)
  const [showAccount, setShowAccount] = useState(false);

  const accountId = account ? account.id : null;

  const loadProgressFor = async (id) => {
    setLearned(await loadLearned(id));
    setQuizStats(await loadQuizStats(id));
    setSrs(await loadSrs(id));
    const savedScript = await loadScript(id);
    setScript(isSupportedScript(savedScript) ? savedScript : DEFAULT_SCRIPT);
  };

  useEffect(() => {
    (async () => {
      const saved = await loadLang();
      if (isSupportedLang(saved)) setLang(saved);
      const list = await loadAccounts();
      setAccounts(list);
      const sessionId = await loadSession();
      const current = list.find((a) => a.id === sessionId) || null;
      setAccount(current);
      await loadProgressFor(current ? current.id : null);
    })();
  }, []);

  const pickLang = (code) => {
    setLang(code);
    saveLang(code);
  };

  const pickScript = (id) => {
    setScript(id);
    saveScript(id, accountId);
  };

  const toggleLearned = (id) => {
    setLearned((prev) => {
      const next = Object.assign({}, prev, { [id]: !prev[id] });
      saveLearned(next, accountId);
      return next;
    });
  };

  // ---------- Premium (chưa thu tiền thật — điểm nối CH Play ở data/premium.js) ----------
  const premium = isPremium(account);

  const openLearn = (view) => {
    if (featureNeedsPremium(view) && !premium) setShowPremium(true);
    else setLearnView(view);
  };

  const handleBuyPremium = (planId) => purchaseWithGooglePlay(planId);

  // Nút dùng thử: kích hoạt Premium ngay trên máy theo tài khoản (không qua thanh toán).
  const handleTrialPremium = async (planId) => {
    if (!account) return;
    const updated = activatePremium(account, planId);
    const next = accounts.map((a) => (a.id === account.id ? updated : a));
    setAccounts(next);
    setAccount(updated);
    await saveAccounts(next);
  };

  const handleQuizFinish = async (correct, total) => {
    const s = await recordQuiz(correct, total, accountId);
    setQuizStats(s);
  };

  const handleResetProgress = async () => {
    const fresh = await resetProgress(accountId);
    setLearned(fresh.learned);
    setQuizStats(fresh.quizStats);
    setSrs(fresh.srs || {});
  };

  // Chấm ôn lặp lại một từ: 'again' | 'hard' | 'easy' → cập nhật lịch + lưu theo tài khoản.
  const handleGradeSrs = (wordId, grade) => {
    const next = Object.assign({}, srs);
    next[wordId] = gradeSrs(srs[wordId], grade, todayStr());
    setSrs(next);
    saveSrs(next, accountId);
  };

  // ---------- Tài khoản ----------
  const handleLogin = async (username, password) => {
    const found = findAccount(accounts, username);
    if (!found || !verifyPassword(found, password)) return 'errWrongLogin';
    setAccount(found);
    await saveSession(found.id);
    await loadProgressFor(found.id);
    setShowAccount(false);
    return null;
  };

  const handleRegister = async (username, password, confirm, displayName) => {
    const err = validateRegistration(username, password, confirm, accounts);
    if (err) return err;
    const record = createAccountRecord(username, password, displayName);
    const next = accounts.concat([record]);
    setAccounts(next);
    await saveAccounts(next);
    setAccount(record);
    await saveSession(record.id);
    await loadProgressFor(record.id);
    setShowAccount(false);
    return null;
  };

  const handleLogout = async () => {
    setAccount(null);
    await saveSession(null);
    await loadProgressFor(null);
    setShowAccount(false);
  };

  const handleDeleteAccount = async () => {
    if (!account) return;
    const next = accounts.filter((a) => a.id !== account.id);
    setAccounts(next);
    await saveAccounts(next);
    await deleteAccountData(account.id);
    setAccount(null);
    await saveSession(null);
    await loadProgressFor(null);
    setShowAccount(false);
  };

  const tabs = [
    { id: 'words', name: t(lang, 'tabWords') },
    { id: 'learn', name: t(lang, 'tabLearn') },
    { id: 'quiz', name: t(lang, 'tabQuiz') },
    { id: 'progress', name: t(lang, 'tabProgress') },
    { id: 'guide', name: t(lang, 'tabGuide') },
  ];

  const learnedCount = VOCAB.filter((w) => learned[w.id]).length;
  const dueCount = dueWordIds(VOCAB, srs, todayStr()).length;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.headerTitles}>
            <Text style={styles.appName}>Chineasy Lab</Text>
            <Text style={styles.appSub}>{t(lang, 'subtitle')} · v1.15</Text>
          </View>
          <TouchableOpacity style={styles.accountBtn} onPress={() => setShowAccount(true)}>
            <Text style={styles.accountBtnText}>
              {account ? '👤 ' + account.displayName : t(lang, 'login')}
            </Text>
          </TouchableOpacity>
        </View>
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
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.langRow}>
          <Text style={styles.langLabel}>{t(lang, 'scriptLabel')}:</Text>
          {SCRIPT_OPTIONS.map((o) => (
            <TouchableOpacity
              key={o.id}
              style={[styles.langChip, script === o.id && styles.langChipOn]}
              onPress={() => pickScript(o.id)}
            >
              <Text style={[styles.langChipText, script === o.id && styles.langChipTextOn]}>
                {t(lang, o.labelKey)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <View style={styles.body}>
        {showPremium ? (
          <PremiumScreen
            lang={lang}
            account={publicProfile(account)}
            onBuy={handleBuyPremium}
            onTrial={handleTrialPremium}
            onBack={() => setShowPremium(false)}
          />
        ) : showAccount ? (
          <AccountScreen
            lang={lang}
            account={publicProfile(account)}
            learnedCount={learnedCount}
            totalWords={VOCAB.length}
            quizStats={quizStats}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onClose={() => setShowAccount(false)}
          />
        ) : flashWords ? (
          <FlashcardScreen
            words={flashWords}
            learned={learned}
            lang={lang}
            script={script}
            onToggleLearned={toggleLearned}
            onClose={() => setFlashWords(null)}
          />
        ) : tab === 'words' ? (
          <WordListScreen
            learned={learned}
            lang={lang}
            script={script}
            onToggleLearned={toggleLearned}
            onOpenFlashcards={setFlashWords}
          />
        ) : tab === 'learn' ? (
          learnView === 'path' ? (
            <PathScreen
              lang={lang}
              learned={learned}
              premium={premium}
              onOpenPremium={() => setShowPremium(true)}
              onOpenFlashcards={setFlashWords}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'story' ? (
            <StoryScreen lang={lang} script={script} onBack={() => setLearnView(null)} />
          ) : learnView === 'blocks' ? (
            <BlocksScreen lang={lang} script={script} onBack={() => setLearnView(null)} />
          ) : learnView === 'game' ? (
            <GameScreen lang={lang} script={script} learned={learned} onBack={() => setLearnView(null)} />
          ) : learnView === 'review' ? (
            <ReviewScreen
              lang={lang}
              script={script}
              srs={srs}
              onGrade={handleGradeSrs}
              onBack={() => setLearnView(null)}
            />
          ) : learnView === 'strokes' ? (
            <StrokeScreen lang={lang} script={script} onBack={() => setLearnView(null)} />
          ) : learnView === 'speed' ? (
            <SpeedScreen lang={lang} script={script} onBack={() => setLearnView(null)} />
          ) : learnView === 'listen' ? (
            <ListenScreen lang={lang} script={script} onBack={() => setLearnView(null)} onReviewWords={setFlashWords} />
          ) : learnView === 'exam' ? (
            <ExamScreen lang={lang} script={script} onBack={() => setLearnView(null)} onReviewWords={setFlashWords} />
          ) : (
            <LearnHubScreen lang={lang} dueCount={dueCount} premium={premium} onOpen={openLearn} />
          )
        ) : tab === 'quiz' ? (
          <QuizScreen onFinish={handleQuizFinish} onReviewWords={setFlashWords} lang={lang} script={script} />
        ) : tab === 'guide' ? (
          <GuideScreen lang={lang} />
        ) : (
          <ProgressScreen
            learned={learned}
            quizStats={quizStats}
            premium={premium}
            premiumDays={premiumDaysLeft(account)}
            lang={lang}
            onOpenPremium={() => setShowPremium(true)}
            onResetProgress={handleResetProgress}
          />
        )}
      </View>
      {!flashWords && !showAccount && !showPremium && (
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
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  headerTitles: { flex: 1 },
  appName: { fontSize: 28, color: COLORS.brownDark, fontWeight: 'bold' },
  appSub: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  accountBtn: {
    backgroundColor: COLORS.brown, borderRadius: 999,
    paddingHorizontal: 14, paddingVertical: 8, marginTop: 6, maxWidth: 160,
  },
  accountBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: 'bold' },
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
