// Kiểm thử offline: dữ liệu 5327 từ + logic học. Chạy: node test/run-tests.mjs
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'chineasylab-test-'));

function loadAsEsm(rel, name, rewrites) {
  let src = readFileSync(join(root, rel), 'utf8');
  if (rewrites) for (const [from, to] of rewrites) src = src.split(from).join(to);
  const p = join(tmp, name);
  writeFileSync(p, src);
  return import('file://' + p);
}

let pass = 0;
let fail = 0;
function check(name, cond) {
  if (cond) { pass += 1; console.log('PASS', name); }
  else { fail += 1; console.log('FAIL', name); }
}

await loadAsEsm('src/i18n/meanings.js', 'meanings.mjs');
await loadAsEsm('src/i18n/ui.js', 'ui.mjs');
await loadAsEsm('src/i18n/languages.js', 'languages.mjs');
const scriptMod = await loadAsEsm('src/data/script.js', 'script.mjs');
const vocab = await loadAsEsm('src/data/vocab.js', 'vocab.mjs', [
  ["from '../i18n/meanings'", "from './meanings.mjs'"],
  ["from './script'", "from './script.mjs'"],
]);
const i18n = await loadAsEsm('src/i18n/index.js', 'i18n.mjs', [
  ["from './languages'", "from './languages.mjs'"],
  ["from './ui'", "from './ui.mjs'"],
  ["from './meanings'", "from './meanings.mjs'"],
]);
const quiz = await loadAsEsm('src/data/quiz.js', 'quiz.mjs');
const accounts = await loadAsEsm('src/data/accounts.js', 'accounts.mjs');
const stories = await loadAsEsm('src/data/stories.js', 'stories.mjs');
const blocks = await loadAsEsm('src/data/blocks.js', 'blocks.mjs');
const game = await loadAsEsm('src/data/game.js', 'game.mjs');
const path = await loadAsEsm('src/data/path.js', 'path.mjs');
const srs = await loadAsEsm('src/data/srs.js', 'srs.mjs');
const strokes = await loadAsEsm('src/data/strokes.js', 'strokes.mjs');
const speed = await loadAsEsm('src/data/speed.js', 'speed.mjs');
const listening = await loadAsEsm('src/data/listening.js', 'listening.mjs');
const exam = await loadAsEsm('src/data/exam.js', 'exam.mjs');
const premium = await loadAsEsm('src/data/premium.js', 'premium.mjs');
const radicals = await loadAsEsm('src/data/radicals.js', 'radicals.mjs');
const storybuilder = await loadAsEsm('src/data/storybuilder.js', 'storybuilder.mjs');
const charcard = await loadAsEsm('src/data/charcard.js', 'charcard.mjs', [
  ["from './blocks'", "from './blocks.mjs'"],
  ["from './radicals'", "from './radicals.mjs'"],
  ["from './srs'", "from './srs.mjs'"],
]);
const flow = await loadAsEsm('src/data/flow.js', 'flow.mjs', [
  ["from './quiz'", "from './quiz.mjs'"],
  ["from './srs'", "from './srs.mjs'"],
]);
const { VOCAB, TOPICS, wordsByTopic, searchWords, filterByLearned } = vocab;

check('đủ 5327 từ (đủ HSK 1–6 theo HSK 2.0)', VOCAB.length === 5327);
check('đủ 428 nhóm chủ đề', TOPICS.length === 428);
check('mỗi nhóm ít nhất 10 từ', TOPICS.every((t) => wordsByTopic(t.id).length >= 10));
check('id không trùng', new Set(VOCAB.map((w) => w.id)).size === 5327);
check('chữ Hán + Pinyin không trùng', new Set(VOCAB.map((w) => w.hanzi + '|' + w.pinyin)).size === 5327);
check(
  'mọi từ đủ chữ Hán + Pinyin + nghĩa + icon',
  VOCAB.every((w) => w.hanzi && w.pinyin && w.meaning && w.icon && w.topic)
);
check(
  'mọi topic của từ đều có trong TOPICS',
  VOCAB.every((w) => TOPICS.some((t) => t.id === w.topic))
);
check('tìm theo nghĩa "mèo" ra 猫', searchWords('mèo').some((w) => w.hanzi === '猫'));
check('tìm theo Pinyin "xie" ra 谢谢', searchWords('xie').some((w) => w.hanzi === '谢谢'));
check('tìm theo chữ Hán "水" ra nước', searchWords('水').some((w) => w.meaning === 'Nước'));
check('tìm rỗng trả đủ 5327', searchWords('').length === 5327);
check('wordsByTopic all = 5327', wordsByTopic('all').length === 5327);
check('tìm theo nghĩa "Việt Nam" ra 越南', searchWords('Việt Nam').some((w) => w.hanzi === '越南'));
check('tìm theo Pinyin "lao shi" ra 老师', searchWords('lao shi').some((w) => w.hanzi === '老师'));

// Quiz: dùng rand cố định cho ổn định
let seed = 42;
const rand = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
};
const q10 = quiz.makeQuiz(VOCAB, 10, rand);
check('quiz có 10 câu', q10.length === 10);
check('mỗi câu đúng 4 đáp án', q10.every((q) => q.options.length === 4));
check(
  'đáp án đúng nằm trong 4 lựa chọn',
  q10.every((q) => q.options.some((o) => o.id === q.answerId))
);
check(
  '4 đáp án trong một câu không trùng id',
  q10.every((q) => new Set(q.options.map((o) => o.id)).size === 4)
);
check('10 câu không trùng từ', new Set(q10.map((q) => q.wordId)).size === 10);
const allRight = quiz.scoreQuiz(q10, q10.map((q) => q.answerId));
check('chấm điểm: đúng hết = 10/10', allRight.correct === 10 && allRight.total === 10);
const allWrong = quiz.scoreQuiz(q10, q10.map(() => 'khong-ton-tai'));
check('chấm điểm: sai hết = 0/10', allWrong.correct === 0);
const qSmall = quiz.makeQuiz(wordsByTopic('so-dem'), 50, rand);
check('quiz nhóm nhỏ tự kẹp số câu = 12', qSmall.length === 12);

// Lọc theo trạng thái đã học (mới v1.11)
const fakeLearned = { mao: true, gou: true, shui: true };
check('lọc "đã học" ra đúng 3 từ', filterByLearned(VOCAB, fakeLearned, 'learned').length === 3);
check('lọc "chưa học" ra 5324 từ', filterByLearned(VOCAB, fakeLearned, 'unlearned').length === 5324);
check('lọc "tất cả" ra 5327 từ', filterByLearned(VOCAB, fakeLearned, 'all').length === 5327);
check('lọc với learned rỗng không vỡ', filterByLearned(VOCAB, {}, 'learned').length === 0
  && filterByLearned(VOCAB, null, 'unlearned').length === 5327);
check('lọc không sửa mảng gốc', VOCAB.length === 5327);

// Trộn thẻ + danh sách từ sai (mới v1.11)
const shuffled = quiz.shuffleWords(VOCAB, rand);
check('trộn thẻ giữ đủ 5327 từ, không trùng',
  shuffled.length === 5327 && new Set(shuffled.map((w) => w.id)).size === 5327);
check('trộn thẻ không sửa mảng gốc', VOCAB[0].id === 'ni-hao');
const halfWrong = q10.map((q, i) => (i % 2 === 0 ? q.answerId : 'sai'));
check('wrongWordIds ra đúng 5 từ sai', quiz.wrongWordIds(q10, halfWrong).length === 5);
check('wrongWordIds đúng hết = rỗng', quiz.wrongWordIds(q10, q10.map((q) => q.answerId)).length === 0);

// Tài khoản người dùng (mới v1.11): băm mật khẩu + kiểm tra đăng ký
check('SHA-256 đúng vector chuẩn "abc"',
  accounts.sha256Hex('abc') === 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
check('SHA-256 chuỗi rỗng đúng vector chuẩn',
  accounts.sha256Hex('') === 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
let aseed = 7;
const arand = () => { aseed = (aseed * 1103515245 + 12345) % 2147483648; return aseed / 2147483648; };
const acc1 = accounts.createAccountRecord(' Bui123 ', 'matkhau1', 'Bùi', arand);
check('tên đăng nhập được chuẩn hóa (bỏ khoảng trắng, chữ thường)', acc1.username === 'bui123');
check('bản ghi tài khoản không chứa mật khẩu chữ rõ',
  !JSON.stringify(acc1).includes('matkhau1') && acc1.passHash.length === 64 && acc1.salt.length === 16);
check('đăng nhập đúng mật khẩu thì qua', accounts.verifyPassword(acc1, 'matkhau1') === true);
check('đăng nhập sai mật khẩu thì chặn', accounts.verifyPassword(acc1, 'sai-roi') === false);
const acc2 = accounts.createAccountRecord('bui123', 'matkhau1', '', arand);
check('cùng mật khẩu nhưng salt khác → hash khác', acc2.passHash !== acc1.passHash);
check('đăng ký thiếu ô → errFillAll', accounts.validateRegistration('', '', '', []) === 'errFillAll');
check('tên đăng nhập ngắn → errUsernameShort',
  accounts.validateRegistration('ab', 'matkhau1', 'matkhau1', []) === 'errUsernameShort');
check('tên đăng nhập có ký tự lạ → errUsernameChars',
  accounts.validateRegistration('bui@123', 'matkhau1', 'matkhau1', []) === 'errUsernameChars');
check('mật khẩu ngắn → errPasswordShort',
  accounts.validateRegistration('bui123', '123', '123', []) === 'errPasswordShort');
check('mật khẩu nhập lại không khớp → errPasswordMismatch',
  accounts.validateRegistration('bui123', 'matkhau1', 'matkhau2', []) === 'errPasswordMismatch');
check('tên đăng nhập trùng → errUsernameTaken',
  accounts.validateRegistration('BUI123', 'matkhau1', 'matkhau1', [acc1]) === 'errUsernameTaken');
check('đăng ký hợp lệ → không lỗi',
  accounts.validateRegistration('nguoi2', 'matkhau1', 'matkhau1', [acc1]) === null);
check('tìm tài khoản theo tên không phân biệt hoa thường',
  accounts.findAccount([acc1], 'Bui123') === acc1 && accounts.findAccount([acc1], 'khongco') === null);
const pub = accounts.publicProfile(acc1);
check('hồ sơ công khai không lộ salt/hash',
  pub.username === 'bui123' && pub.passHash === undefined && pub.salt === undefined);

// Gợi nhớ tượng hình + đối chiếu icon với Illustration.js
check(
  'mọi từ đều có câu gợi nhớ tượng hình',
  VOCAB.every((w) => typeof w.hint === 'string' && w.hint.trim().length > 0)
);
const illuSrc = readFileSync(join(root, 'src/components/Illustration.js'), 'utf8');
const iconKeys = new Set([...illuSrc.matchAll(/^ {2}([A-Za-z][A-Za-z0-9]*):/gm)].map((m) => m[1]));
check(
  'mọi icon của từ đều có hình trong Illustration.js',
  VOCAB.every((w) => iconKeys.has(w.icon))
);
check('Illustration.js có ít nhất 157 khóa hình', iconKeys.size >= 157);

// Câu ví dụ song ngữ: mọi từ đều có câu ví dụ chữ Hán + Pinyin + dịch tiếng Việt,
// và câu ví dụ phải chứa chính chữ Hán của từ đó.
check(
  'mọi từ đều có câu ví dụ song ngữ (zh + pinyin + vi)',
  VOCAB.every(
    (w) =>
      w.example &&
      typeof w.example.zh === 'string' && w.example.zh.trim().length > 0 &&
      typeof w.example.pinyin === 'string' && w.example.pinyin.trim().length > 0 &&
      typeof w.example.vi === 'string' && w.example.vi.trim().length > 0
  )
);
check(
  'câu ví dụ chứa chữ Hán của từ',
  VOCAB.every((w) => w.example.zh.includes(w.hanzi))
);
check(
  'mọi đáp án quiz đủ chữ Hán + Pinyin + nghĩa (cho 3 chế độ bài tập)',
  q10.every((q) => q.options.every((o) => o.hanzi && o.pinyin && o.meaning))
);

// --- i18n: 5 thứ tiếng (Việt mặc định + Anh/Trung/Hàn/Nhật) ---
const { LANGUAGES, DEFAULT_LANG, t, meaningOf, exampleOf, hintOf, topicName, guideSections } = i18n;
check('đủ 5 ngôn ngữ, mặc định tiếng Việt', LANGUAGES.length === 5 && DEFAULT_LANG === 'vi');
check(
  'mọi từ có nghĩa đủ 4 tiếng còn lại (en/zh/ko/ja)',
  VOCAB.every((w) => ['en', 'zh', 'ko', 'ja'].every((l) => {
    const m = meaningOf(w, l);
    return typeof m === 'string' && m.trim().length > 0;
  }))
);
check(
  'mọi từ có bản dịch câu ví dụ đủ en/ko/ja, zh = chính câu chữ Hán',
  VOCAB.every((w) => ['en', 'ko', 'ja'].every((l) => exampleOf(w, l).text.trim().length > 0)
    && exampleOf(w, 'zh').text === w.example.zh)
);
check(
  'mọi từ có gợi nhớ tiếng Anh, gợi nhớ mặc định là tiếng Việt',
  VOCAB.every((w) => hintOf(w, 'en').trim().length > 0 && hintOf(w, 'vi') === w.hint)
);
check(
  'mọi từ có gợi nhớ riêng đủ zh/ko/ja, khác bản tiếng Việt',
  VOCAB.every((w) => ['zh', 'ko', 'ja'].every((l) => {
    const h = hintOf(w, l);
    return h.trim().length > 0 && h !== w.hint;
  }))
);
check(
  'chuỗi giao diện đủ mọi khóa ở cả 5 tiếng',
  ['subtitle', 'tabWords', 'tabQuiz', 'tabProgress', 'tabGuide', 'language', 'searchPlaceholder',
    'allTopics', 'learnGroup', 'emptyGroup', 'back', 'tapToSee', 'exampleLabel', 'prev', 'next',
    'listen', 'listenExample', 'learned', 'markLearned', 'close', 'quizModeH2M', 'quizModeM2H',
    'quizModeListen', 'quizAskH2M', 'quizAskM2H', 'quizAskListen', 'result', 'scoreLine', 'retry',
    'questionCounter', 'listeningHint', 'listenPronunciation', 'correct', 'wrong', 'examplePrefix',
    'seeResult', 'nextQuestion', 'progressTitle', 'learnedLine', 'byTopic', 'quizStatsTitle',
    'playsLine', 'correctLine', 'bestLine', 'premiumName', 'premiumNote',
    'filterAll', 'filterUnlearned', 'filterLearned', 'resultCount', 'noResults',
    'shuffle', 'listenSlow', 'deckLearned', 'wrongTitle', 'reviewWrong', 'allCorrect',
    'resetProgress', 'resetTitle', 'resetBody', 'resetConfirm', 'cancel',
    'account', 'login', 'register', 'logout', 'username', 'password', 'confirmPassword',
    'displayName', 'usernamePlaceholder', 'passwordPlaceholder', 'displayNamePlaceholder',
    'guestMode', 'accountNote', 'memberSince', 'deleteAccount', 'deleteAccountTitle',
    'deleteAccountBody', 'deleteConfirm', 'errFillAll', 'errUsernameShort', 'errUsernameChars',
    'errPasswordShort', 'errPasswordMismatch', 'errUsernameTaken', 'errWrongLogin',
    'tabLearn', 'learnTitle', 'learnPath', 'learnPathDesc', 'learnStory', 'learnStoryDesc',
    'learnBlocks', 'learnBlocksDesc', 'learnGame', 'learnGameDesc', 'learnReview', 'learnReviewDesc',
    'dueBadge', 'pathTitle', 'levelLocked', 'levelDone', 'studyLevel', 'currentLevel',
    'storyTitle', 'storyWords', 'sentenceCounter', 'storyTapWord', 'storyDone', 'readAgain',
    'listenSentence', 'storyLevel', 'blocksTitle', 'blocksBrowse', 'blocksGame', 'blockWordsTitle',
    'buildAsk', 'blockCorrect', 'blockWrong', 'blockScore', 'playBlockGame',
    'gameTitle', 'gameIntro', 'flips', 'pairsDone', 'gameWin', 'playAgain', 'newGame',
    'reviewTitle', 'dueLine', 'noDue', 'gradeAgain', 'gradeHard', 'gradeEasy', 'reviewDone',
    'reviewAgain', 'tapToReveal', 'newWordTag', 'masteredLine',
    'learnStrokes', 'learnStrokesDesc', 'learnSpeed', 'learnSpeedDesc', 'strokesTitle',
    'strokePickChar', 'strokeWatch', 'strokePractice', 'strokePlay', 'strokeStop',
    'strokeCounter', 'strokeTapHint', 'strokeMistakes', 'strokeAllDone', 'strokeWrong',
    'speedTitle', 'speedIntro', 'speedStart', 'speedTimeLeft', 'speedScore', 'speedResult',
    'speedBest', 'speedPlayAgain',
    'learnListen', 'learnListenDesc', 'learnExam', 'learnExamDesc', 'listenTitle', 'listenModeHanzi',
    'listenModePinyin', 'listenAskHanzi', 'listenAskPinyin',
    'examTitle', 'examIntro', 'examStart', 'examAgain', 'examNote', 'examGradeExcellent',
    'examGradeGood', 'examGradeFair', 'examGradeKeepGoing',
    'premiumTitle', 'premiumStatus', 'premiumActive', 'premiumFree', 'premiumNeedLogin',
    'premiumBenefits', 'benefitLevels', 'benefitStories', 'benefitStrokes', 'benefitListen',
    'benefitExam', 'benefitSpeed', 'premiumPlans', 'planMonthly', 'planYearly', 'planPerMonth',
    'planPerYear', 'planSaveNote', 'premiumBuy', 'premiumBought', 'premiumNotConnected',
    'premiumTrial', 'premiumTrialNote', 'premiumTrialOn', 'premiumBadge', 'premiumOpen',
    'levelPremium'].every((k) =>
    LANGUAGES.every((l) => typeof t(l.code, k) === 'string' && t(l.code, k).length > 0))
);
check(
  'tên 69 nhóm chủ đề đủ cả 5 tiếng + Hướng dẫn có mục ở cả 5 tiếng',
  TOPICS.every((tp) => LANGUAGES.every((l) => topicName(tp.id, l.code).length > 0))
    && LANGUAGES.every((l) => guideSections(l.code).length >= 12)
);
check(
  'tìm kiếm được bằng nghĩa tiếng Anh và tiếng Hàn',
  searchWords('cat').some((w) => w.id === 'mao') && searchWords('고양이').some((w) => w.id === 'mao')
);

// --- Học qua câu chuyện (mới v1.12) ---
const vocabIds = new Set(VOCAB.map((w) => w.id));
check('có ít nhất 5 truyện tự soạn', stories.STORIES.length >= 5);
check('mỗi truyện có ít nhất 4 câu', stories.STORIES.every((s) => s.sentences.length >= 4));
check(
  'mọi câu đủ zh + pinyin + vi + en và wordIds đều tồn tại trong VOCAB',
  stories.STORIES.every((s) => s.sentences.every((sn) =>
    sn.zh && sn.pinyin && sn.vi && sn.en
    && (sn.wordIds || []).every((id) => vocabIds.has(id))))
);
check(
  'tiêu đề truyện đủ tiếng Việt + tiếng Anh, từ trong truyện không trùng',
  stories.STORIES.every((s) => s.titleVi && s.titleEn
    && new Set(stories.storyWordIds(s)).size === stories.storyWordIds(s).length)
);
check(
  'sentenceText: en trả bản dịch Anh, tiếng khác trả bản dịch Việt',
  stories.sentenceText(stories.STORIES[0].sentences[0], 'en') === stories.STORIES[0].sentences[0].en
    && stories.sentenceText(stories.STORIES[0].sentences[0], 'vi') === stories.STORIES[0].sentences[0].vi
);

// --- Gạch xây chữ (mới v1.12) ---
check('có ít nhất 20 gạch xây chữ', blocks.BLOCKS.length >= 20);
check(
  'mọi gạch đủ chữ + pinyin + nghĩa vi/en và wordIds đều tồn tại trong VOCAB',
  blocks.BLOCKS.every((b) => b.char && b.pinyin && b.vi && b.en
    && b.wordIds.every((id) => vocabIds.has(id)))
);
check(
  'mọi chữ ghép: parts đều là gạch có thật, wordId tồn tại, có ghi chú vi/en',
  blocks.COMPOUNDS.every((c) => vocabIds.has(c.wordId) && c.noteVi && c.noteEn
    && c.parts.every((p) => blocks.blockById(p)))
);
const bq = blocks.makeBlockQuestion(blocks.COMPOUNDS[0], rand);
check(
  'câu ghép chữ có 4 lựa chọn, chứa đáp án đúng, không trùng id',
  bq.options.length === 4 && bq.options.some((o) => o.id === bq.answerId)
    && new Set(bq.options.map((o) => o.id)).size === 4
);
const bgame = blocks.makeBlockGame(8, rand);
check('lượt ghép chữ 8 câu không trùng chữ ghép',
  bgame.length === 8 && new Set(bgame.map((q) => q.compoundId)).size === 8);

// --- Trò chơi lật thẻ nhớ cặp (mới v1.12) ---
const deck = game.makeMemoryDeck(VOCAB, 6, rand);
check('bộ thẻ 6 cặp = 12 thẻ, key không trùng',
  deck.length === 12 && new Set(deck.map((c) => c.key)).size === 12);
check(
  'mỗi từ trong bộ thẻ có đúng 1 thẻ chữ Hán + 1 thẻ nghĩa',
  [...new Set(deck.map((c) => c.wordId))].every((id) => {
    const cs = deck.filter((c) => c.wordId === id);
    return cs.length === 2 && cs.some((c) => c.kind === 'hanzi') && cs.some((c) => c.kind === 'meaning');
  })
);
check('isPair: cùng từ khác loại = cặp, cùng thẻ = không phải cặp',
  game.isPair(deck[0], deck.find((c) => c.wordId === deck[0].wordId && c.key !== deck[0].key)) === true
    && game.isPair(deck[0], deck[0]) === false);
check('countMatchedPairs đếm đúng số cặp đã khớp',
  game.countMatchedPairs(deck, deck.slice(0, 4).map((c) => c.key)) >= 0
    && game.countMatchedPairs(deck, deck.map((c) => c.key)) === 6
    && game.countMatchedPairs(deck, []) === 0);

// --- Lộ trình theo cấp độ (mới v1.12) ---
check('lộ trình có 215 cấp', path.LEVELS.length === 215);
const pathWordIds = path.LEVELS.flatMap((lv) => path.levelWords(lv, VOCAB).map((w) => w.id));
check('215 cấp phủ đủ 5327 từ, mỗi từ đúng 1 lần',
  pathWordIds.length === 5327 && new Set(pathWordIds).size === 5327);
check('cấp 1 luôn mở, cấp 2 khóa khi chưa học gì',
  path.isLevelUnlocked(0, VOCAB, {}) === true && path.isLevelUnlocked(1, VOCAB, {}) === false);
const lv1Words = path.levelWords(path.LEVELS[0], VOCAB);
const learned20 = {};
lv1Words.slice(0, 20).forEach((w) => { learned20[w.id] = true; });
check('học ≥80% cấp 1 (20/24) thì cấp 2 mở khóa',
  path.isLevelUnlocked(1, VOCAB, learned20) === true
    && path.levelProgress(path.LEVELS[0], VOCAB, learned20).ratio >= 0.8);
check('cấp hiện tại khi chưa học gì là cấp 1', path.currentLevelIndex(VOCAB, {}) === 0);
check('tên 10 cấp đủ cả 5 tiếng',
  path.LEVELS.every((lv) => LANGUAGES.every((l) => path.levelName(lv.id, l.code).length > 0)));

// --- Ôn lặp lại SRS (mới v1.12) ---
const TODAY = '2026-11-30';
check('addDays cộng đúng qua tháng', srs.addDays('2026-11-30', 1) === '2026-12-01'
  && srs.addDays(TODAY, 0) === TODAY);
const stAgain = srs.gradeSrs(null, 'again', TODAY);
check('chấm Quên: reps=0, đến hạn hôm nay, lapses=1',
  stAgain.reps === 0 && stAgain.due === TODAY && stAgain.lapses === 1);
const stEasy1 = srs.gradeSrs(null, 'easy', TODAY);
check('chấm Dễ lần đầu: interval 1 ngày', stEasy1.interval === 1 && stEasy1.due === '2026-12-01');
const stEasy2 = srs.gradeSrs(stEasy1, 'easy', '2026-12-01');
check('chấm Dễ lần 2: interval 3 ngày', stEasy2.interval === 3 && stEasy2.due === '2026-12-04');
const stEasy3 = srs.gradeSrs(stEasy2, 'easy', '2026-12-04');
check('chấm Dễ lần 3: interval nhân hệ số dễ (> 3)', stEasy3.interval > 3 && stEasy3.reps === 3);
const stHard = srs.gradeSrs(stEasy2, 'hard', '2026-12-04');
check('chấm Nhớ khó: interval tăng chậm hơn Dễ', stHard.interval === 4 && stHard.interval < stEasy3.interval);
const srsMap = {
  mao: { reps: 2, interval: 3, ease: 2.5, due: '2026-11-29', lapses: 0 },
  gou: { reps: 2, interval: 3, ease: 2.5, due: '2026-12-05', lapses: 0 },
};
const dueIds = srs.dueWordIds(VOCAB, srsMap, TODAY);
check('đến hạn gồm từ mới + từ quá hạn, loại từ hẹn tương lai',
  dueIds.includes('mao') && !dueIds.includes('gou') && dueIds.length === 5326);
const stats = srs.srsStats(VOCAB, srsMap, TODAY);
check('thống kê SRS đúng', stats.due === 5326 && stats.inReview === 2 && stats.mastered === 0 && stats.total === 5327);

// --- Luyện viết nét chữ (mới v1.13) ---
check('có ít nhất 15 chữ luyện nét', strokes.STROKE_CHARS.length >= 15);
check(
  'mọi chữ luyện nét đủ hanzi + pinyin + vi + en và có ít nhất 1 nét',
  strokes.STROKE_CHARS.every((c) => c.hanzi && c.pinyin && c.vi && c.en && strokes.strokeCount(c) >= 1)
);
check(
  'mọi nét là đường SVG bắt đầu bằng M',
  strokes.STROKE_CHARS.every((c) => c.strokes.every((d) => typeof d === 'string' && d.trim().startsWith('M')))
);
check(
  'wordId của chữ luyện nét (nếu có) đều tồn tại trong VOCAB',
  strokes.STROKE_CHARS.every((c) => !c.wordId || vocabIds.has(c.wordId))
);
check('id chữ luyện nét không trùng',
  new Set(strokes.STROKE_CHARS.map((c) => c.id)).size === strokes.STROKE_CHARS.length);
const haoChar = strokes.strokeCharById('hao');
check('chữ 好 có 6 nét, strokeCharById tra đúng',
  haoChar && strokes.strokeCount(haoChar) === 6 && strokes.strokeCharById('khong-co') === null);
check('isCorrectNextStroke: chỉ nét kế tiếp mới đúng',
  strokes.isCorrectNextStroke(0, 0) === true && strokes.isCorrectNextStroke(0, 1) === false
    && strokes.isCorrectNextStroke(3, 3) === true && strokes.isCorrectNextStroke(3, 2) === false);
check('isStrokeComplete: đủ nét mới hoàn thành',
  strokes.isStrokeComplete(haoChar, 6) === true && strokes.isStrokeComplete(haoChar, 5) === false);

// --- Đua tốc độ (mới v1.13) ---
check('thời gian đua là 30 giây', speed.SPEED_SECONDS === 30);
const sq = speed.makeSpeedQuestion(VOCAB, [], rand);
check('câu đua tốc độ có 4 lựa chọn, chứa đáp án đúng, không trùng id',
  sq && sq.options.length === 4 && sq.options.some((o) => o.id === sq.answerId)
    && new Set(sq.options.map((o) => o.id)).size === 4);
check('câu đua tốc độ không lấy lại từ đã dùng trong lượt',
  (() => {
    const used = [sq.wordId];
    const q2 = speed.makeSpeedQuestion(VOCAB, used, rand);
    return q2 && q2.wordId !== sq.wordId;
  })());
check('hết từ chưa dùng thì dùng lại được (không vỡ)',
  speed.makeSpeedQuestion(VOCAB, VOCAB.map((w) => w.id), rand) !== null);
check('không đủ từ thì trả null', speed.makeSpeedQuestion(VOCAB.slice(0, 3), [], rand) === null);
check('speedResult chấm điểm đúng',
  speed.speedResult(7, 10).score === 7 && speed.speedResult(7, 10).pct === 70
    && speed.speedResult(0, 0).pct === 0);


// --- Luyện nghe (mới v1.14) ---
check('LISTEN_QUESTIONS là 10', listening.LISTEN_QUESTIONS === 10);
const lq = listening.makeListenSession(VOCAB, 10);
check('câu luyện nghe: 10 câu, 4 lựa chọn, chứa đáp án, không trùng từ, không trùng Pinyin trong 1 câu',
  lq.length === 10
    && lq.every((q) => q.options.length === 4 && q.options.some((o) => o.id === q.answerId)
      && new Set(q.options.map((o) => o.id)).size === 4
      && new Set(q.options.map((o) => o.pinyin)).size === 4)
    && new Set(lq.map((q) => q.wordId)).size === 10);
const lqAns = lq.map((q) => q.answerId);
check('scoreListen chấm đúng + wrongListenWordIds rỗng khi đúng hết',
  listening.scoreListen(lq, lqAns).correct === 10
    && listening.wrongListenWordIds(lq, lqAns).length === 0
    && listening.scoreListen(lq, lqAns.map(() => 'khong-co')).correct === 0);
check('makeListenQuestion không đủ từ thì trả null',
  listening.makeListenQuestion(VOCAB.slice(0, 3), []) === null);

// --- Thi thử (mới v1.14) ---
check('EXAM_QUESTIONS là 20', exam.EXAM_QUESTIONS === 20);
const exq = exam.makeExam(VOCAB, 20);
check('đề thi thử: 20 câu trộn đủ 4 loại (5 câu mỗi loại), 4 lựa chọn, chứa đáp án, không trùng từ',
  exq.length === 20
    && exam.EXAM_TYPES.every((t) => exq.filter((q) => q.type === t).length === 5)
    && exq.every((q) => q.options.length === 4 && q.options.some((o) => o.id === q.answerId))
    && new Set(exq.map((q) => q.wordId)).size === 20);
check('examGrade xếp loại đúng theo phần trăm',
  exam.examGrade(100) === 'excellent' && exam.examGrade(90) === 'excellent'
    && exam.examGrade(75) === 'good' && exam.examGrade(50) === 'fair'
    && exam.examGrade(20) === 'keepGoing');
const exRes = exam.scoreExam(exq, exq.map((q) => q.answerId));
check('scoreExam đúng hết: pct 100, excellent, không từ sai',
  exRes.correct === 20 && exRes.pct === 100 && exRes.grade === 'excellent' && exRes.wrongIds.length === 0);
check('makeExam không đủ từ thì trả mảng rỗng', exam.makeExam(VOCAB.slice(0, 3)).length === 0);


// --- Gói Premium (mới v1.14, chưa thu tiền thật) ---
check('có 2 gói cước tháng/năm với productId CH Play',
  premium.PREMIUM_PLANS.length === 2
    && premium.PREMIUM_PLANS.every((p) => p.productId && p.days > 0 && p.priceVnd > 0));
const nowIso = '2026-11-30T00:00:00.000Z';
const accFree = { id: 'a1', premiumUntil: null };
check('tài khoản chưa mua thì không phải Premium, khách cũng không',
  premium.isPremium(accFree, nowIso) === false && premium.isPremium(null, nowIso) === false);
const accPrem = premium.activatePremium(accFree, 'monthly', nowIso);
check('kích hoạt gói tháng: Premium 30 ngày, bản ghi gốc không bị sửa',
  premium.isPremium(accPrem, nowIso) === true
    && premium.premiumDaysLeft(accPrem, nowIso) === 30
    && accFree.premiumUntil === null);
const accExt = premium.activatePremium(accPrem, 'yearly', '2026-12-15T00:00:00.000Z');
check('gia hạn khi còn hạn thì cộng dồn vào hạn cũ',
  premium.premiumDaysLeft(accExt, '2026-12-15T00:00:00.000Z') === 15 + 365);
check('hết hạn thì không còn Premium',
  premium.isPremium(accPrem, '2027-01-15T00:00:00.000Z') === false
    && premium.premiumDaysLeft(accPrem, '2027-01-15T00:00:00.000Z') === 0);
check('cấp 1–3 miễn phí, cấp 4–8 cần Premium',
  premium.levelNeedsPremium(0) === false && premium.levelNeedsPremium(2) === false
    && premium.levelNeedsPremium(3) === true && premium.levelNeedsPremium(7) === true);
check('tính năng Premium: truyện/viết nét/luyện nghe/thi thử/đua tốc độ cần Premium; thẻ/trắc nghiệm/gạch/trò chơi/ôn thì không',
  ['story', 'strokes', 'listen', 'exam', 'speed'].every((v) => premium.featureNeedsPremium(v) === true)
    && ['path', 'blocks', 'game', 'review'].every((v) => premium.featureNeedsPremium(v) === false));
check('canUseFeature: miễn phí bị chặn tính năng Premium, có Premium thì dùng được',
  premium.canUseFeature('listen', accFree, nowIso) === false
    && premium.canUseFeature('listen', accPrem, nowIso) === true
    && premium.canUseFeature('blocks', accFree, nowIso) === true);
check('điểm nối CH Play: chưa nối nên trả not-connected (chưa thu tiền thật)',
  premium.purchaseWithGooglePlay('monthly').ok === false
    && premium.purchaseWithGooglePlay('monthly').reason === 'not-connected'
    && premium.purchaseWithGooglePlay('khong-co').reason === 'unknown-plan');
check('tài khoản mới tạo có premiumUntil = null, publicProfile giữ trạng thái Premium',
  accounts.createAccountRecord('testuser', 'matkhau1', 'Test').premiumUntil === null
    && accounts.publicProfile(accPrem).premiumUntil === accPrem.premiumUntil);

// ---------- Dạng chữ giản thể / phồn thể (v1.15) ----------
const { toTraditional, displayHanzi, hanziOf, isSupportedScript, DEFAULT_SCRIPT } = scriptMod;
check('dạng chữ mặc định là giản thể, chỉ nhận simplified/traditional',
  DEFAULT_SCRIPT === 'simplified' && isSupportedScript('simplified') && isSupportedScript('traditional')
    && !isSupportedScript('') && !isSupportedScript('abc'));
check('giản thể hiển thị nguyên văn, phồn thể đổi đúng chữ',
  displayHanzi('谢谢', 'simplified') === '谢谢' && displayHanzi('谢谢', 'traditional') === '謝謝'
    && displayHanzi('妈妈', 'traditional') === '媽媽' && displayHanzi('汉语', 'traditional') === '漢語'
    && displayHanzi('飞机', 'traditional') === '飛機' && displayHanzi('面包', 'traditional') === '麵包'
    && displayHanzi('头发', 'traditional') === '頭髮' && displayHanzi('没关系', 'traditional') === '沒關係'
    && displayHanzi('钥匙', 'traditional') === '鑰匙' && displayHanzi('中国', 'traditional') === '中國');
check('chữ giống nhau hai dạng giữ nguyên, câu ví dụ đổi trọn câu',
  toTraditional('你好') === '你好' && toTraditional('我爱中国') === '我愛中國'
    && toTraditional('妈妈的头发很长。') === '媽媽的頭髮很長。'
    && toTraditional('我家有一只小猫。') === '我家有一隻小貓。');
check('đối chiếu theo từ: 手表 → 手錶',
  toTraditional('手表') === '手錶' && toTraditional('现在几点？看手表。') === '現在幾點？看手錶。');
check('bộ thủ giản → phồn: 纟→糸, 艹→艸, 钅→金, 马→馬, 门→門',
  toTraditional('纟') === '糸' && toTraditional('艹') === '艸' && toTraditional('钅') === '金'
    && toTraditional('马') === '馬' && toTraditional('门') === '門');
check('toàn bộ 693 từ: hanziOf phồn thể không còn chữ giản trong bảng đối chiếu',
  VOCAB.every((w) => {
    const trad = hanziOf(w, 'traditional');
    return trad === toTraditional(w.hanzi) && !/[谢谢请对没关系妈爷头脚发体红蓝绿黄饭面苹鸡鱼猫鸟马猪阳风云树书笔电语国课问试车飞机桥医护农厨画间厅卧灯墙楼卫裤袜镜来个这开欢帮内儿长灵张里兴运动叶爱萝会圆凉给习带们视乐气几骑条买两种厂卖东顶担吗热钱贵场图边参观议办资护]/.test(trad);
  }));
check('tìm kiếm bằng chữ phồn thể ra đúng từ',
  searchWords('媽媽').some((w) => w.id === 'ma-ma') && searchWords('謝謝').some((w) => w.id === 'xie-xie'));
check('chuỗi chọn dạng chữ có đủ 5 tiếng + mục Hướng dẫn 11 đủ 5 tiếng',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => {
    const s = i18n.t(l, 'scriptLabel');
    const g = i18n.guideSections(l);
    return typeof s === 'string' && s.length > 0
      && i18n.t(l, 'scriptSimplified').includes('简体') && i18n.t(l, 'scriptTraditional').includes('繁體')
      && g.some((sec) => sec && typeof sec.title === 'string' && sec.title.startsWith('11.'));
  }));

// ---------- Tính năng kiểu Laoshi + SuperChinese (ngữ pháp, thanh điệu, bộ thẻ văn bản, HSK, Pinyin, xếp lớp, thẻ văn hóa) ----------
const tones = await loadAsEsm('src/data/tones.js', 'tones.mjs');
const textdeck = await loadAsEsm('src/data/textdeck.js', 'textdeck.mjs', [
  ["from './script'", "from './script.mjs'"],
]);
const hsk = await loadAsEsm('src/data/hsk.js', 'hsk.mjs', [
  ["from './quiz'", "from './quiz.mjs'"],
]);
const hsk30 = await loadAsEsm('src/data/hsk30.js', 'hsk30.mjs');
const grammar = await loadAsEsm('src/data/grammar.js', 'grammar.mjs');
const pinyinMod = await loadAsEsm('src/data/pinyin.js', 'pinyin.mjs');
const placement = await loadAsEsm('src/data/placement.js', 'placement.mjs', [
  ["from './quiz'", "from './quiz.mjs'"],
  ["from './hsk'", "from './hsk.mjs'"],
  ["from './path'", "from './path.mjs'"],
]);
const culture = await loadAsEsm('src/data/culture.js', 'culture.mjs');

check('thanh điệu: đọc đúng thanh từ Pinyin (mā=1, má=2, mǎ=3, mà=4, ma=0)',
  tones.toneOfSyllable('mā') === 1 && tones.toneOfSyllable('má') === 2
    && tones.toneOfSyllable('mǎ') === 3 && tones.toneOfSyllable('mà') === 4
    && tones.toneOfSyllable('ma') === 0
    && tones.tonesOfWord({ pinyin: 'nǐ hǎo' }).join('-') === '3-3'
    && tones.basePinyin({ pinyin: 'mǎi' }) === 'mai');
check('thanh điệu: phiên nghe→thanh có đáp án đúng + 4 lựa chọn 1-4',
  (() => {
    const s = tones.makeToneIdentifySession(VOCAB, 10, () => 0.42);
    return s.length > 0 && s.every((q) => q.options.length === 4 && q.answer >= 1 && q.answer <= 4);
  })());
check('thanh điệu: phiên cặp thanh có 4 lựa chọn, đáp án khớp từ',
  (() => {
    const s = tones.makeTonePairSession(VOCAB, 10, () => 0.42);
    const byId = {};
    VOCAB.forEach((w) => { byId[w.id] = w; });
    return s.length > 0 && s.every((q) => q.options.length === 4 && q.options.includes(q.answer)
      && q.answer === tones.tonePattern(byId[q.wordId]));
  })());
check('thanh điệu: cặp tối thiểu cùng âm khác thanh (买/卖)',
  (() => {
    const groups = tones.minimalPairGroups(VOCAB);
    const mai = groups.find((g) => g.base === 'mai');
    return !!mai && mai.words.some((w) => w.id === 'mai-buy') && mai.words.some((w) => w.id === 'mai-sell');
  })());
check('thanh điệu: chấm điểm đúng số câu + liệt kê từ sai',
  (() => {
    const s = tones.makeToneIdentifySession(VOCAB, 4, () => 0.42);
    const allRight = tones.scoreTones(s, s.map((q) => q.answer));
    const allWrong = tones.scoreTones(s, s.map((q) => (q.answer === 1 ? 2 : 1)));
    return allRight.correct === s.length && allWrong.correct === 0 && allWrong.wrongIds.length > 0;
  })());

check('bộ thẻ văn bản: tách đúng từ đã biết, tính bao phủ',
  (() => {
    const r = textdeck.analyzeText('你好，我是学生。我喜欢汉语。', VOCAB);
    const ids = r.deck.map((w) => w.id);
    return ids.includes('ni-hao') && ids.includes('xue-sheng') && ids.includes('han-yu')
      && r.coverage > 50 && r.hanziTotal > 0;
  })());
check('bộ thẻ văn bản: khớp dài nhất thắng (公共汽车 không tách lẻ), phồn thể cũng ra từ',
  (() => {
    const r1 = textdeck.analyzeText('我坐公共汽车去学校。', VOCAB);
    const r2 = textdeck.analyzeText('謝謝你，媽媽！', VOCAB);
    return r1.deck.some((w) => w.id === 'gong-gong-qi-che')
      && r2.deck.some((w) => w.id === 'xie-xie') && r2.deck.some((w) => w.id === 'ma-ma');
  })());
check('bộ thẻ văn bản: đoạn mẫu tách được từ, chữ lạ được ghi nhận',
  (() => {
    const r = textdeck.analyzeText(textdeck.SAMPLE_TEXTS[0].zh, VOCAB);
    const r2 = textdeck.analyzeText('你好，龘龘！', VOCAB);
    return r.deck.length >= 5 && r2.unknownChars.includes('龘');
  })());

check('HSK: mọi từ có cấp 1-6, cấp 1-5 đều có từ, tiến độ tính đúng',
  (() => {
    const prog = hsk.hskProgress(VOCAB, { 'wo': true, 'ni': true });
    const total = prog.reduce((a, p) => a + p.total, 0);
    return total === VOCAB.length && prog.slice(0, 5).every((p) => p.total > 0)
      && prog[0].learned === 2 && VOCAB.every((w) => hsk.HSK_LEVEL_LIST.includes(hsk.hskOf(w)));
  })());
check('HSK: học đủ 80% cấp 1 thì cấp hiện tại = 1',
  (() => {
    const learned = {};
    hsk.wordsByHsk(VOCAB, 1).forEach((w) => { learned[w.id] = true; });
    return hsk.currentHskLevel(VOCAB, learned) === 1 && hsk.currentHskLevel(VOCAB, {}) === 0;
  })());

check('ngữ pháp: đủ 20 điểm, mỗi điểm có mẫu + giải thích 5 tiếng + 3 ví dụ + bài tập 3 lựa chọn',
  grammar.GRAMMAR_POINTS.length >= 20 && grammar.GRAMMAR_POINTS.every((g) =>
    g.pattern && ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => g.title[l] && g.explain[l])
    && g.examples.length === 3 && g.examples.every((ex) => ex.zh && ex.pinyin && ex.vi && ex.en)
    && g.quiz.options.length === 3 && g.quiz.answerIndex >= 0 && g.quiz.answerIndex < 3));
check('ngữ pháp: chấm đáp án đúng/sai + dịch ví dụ theo tiếng',
  (() => {
    const g = grammar.grammarById('shi');
    return grammar.checkGrammarAnswer(g, g.quiz.answerIndex)
      && !grammar.checkGrammarAnswer(g, (g.quiz.answerIndex + 1) % 3)
      && grammar.grammarExampleText(g.examples[0], 'en') === g.examples[0].en
      && grammar.grammarExampleText(g.examples[0], 'zh') === g.examples[0].zh;
  })());

check('Pinyin: đủ thanh mẫu + vận mẫu + bảng thanh ma, mỗi mục có ví dụ nghe được',
  pinyinMod.INITIALS.length >= 21 && pinyinMod.FINALS.length >= 20
    && pinyinMod.TONE_CHART.length === 5
    && pinyinMod.INITIALS.every((i) => i.pinyin && i.example && i.hanzi && i.vi && i.en)
    && pinyinMod.FINALS.every((f) => f.pinyin && f.example && f.hanzi && f.vi && f.en));
check('Pinyin: phiên bài tập nghe có 4 lựa chọn, đáp án nằm trong lựa chọn',
  (() => {
    const s = pinyinMod.makePinyinSession(10, () => 0.42);
    const score = pinyinMod.scorePinyin(s, s.map((q) => q.answer));
    return s.length === 10 && s.every((q) => q.options.length === 4 && q.options.includes(q.answer))
      && score.correct === 10;
  })());

check('xếp lớp: đề đủ 3 băng HSK, chấm gợi ý cấp bắt đầu hợp lý',
  (() => {
    const test = placement.makePlacementTest(VOCAB, 5, () => 0.42);
    const bands = new Set(test.map((q) => q.band));
    const allRight = placement.gradePlacement(test, test.map((q) => q.answerId), VOCAB);
    const allWrong = placement.gradePlacement(test, test.map(() => 'khong-dung'), VOCAB);
    return test.length >= 10 && bands.size === 3
      && allRight.pct === 100 && allRight.hskStart === 3
      && allWrong.pct === 0 && allWrong.hskStart === 1
      && allRight.pathStartIndex >= 0 && allRight.pathStartIndex < path.LEVELS.length;
  })());

check('thẻ văn hóa: 12 thẻ, mở khóa theo số từ đã học, từ liên quan đều có trong từ vựng',
  (() => {
    const ids = new Set(VOCAB.map((w) => w.id));
    return culture.CULTURE_CARDS.length === 12
      && culture.CULTURE_CARDS.every((c) => c.wordIds.every((id) => ids.has(id))
        && ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => c.title[l] && c.body[l]))
      && culture.unlockedCards(0).length === 0
      && culture.unlockedCards(10).length === 1
      && culture.unlockedCards(999).length === 12
      && culture.nextCard(0).unlockAt === 10 && culture.nextCard(999) === null;
  })());

check('chuỗi giao diện tính năng mới có đủ 5 tiếng (ngữ pháp/thanh điệu/văn bản/HSK/Pinyin/xếp lớp/văn hóa)',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'learnGrammar', 'learnTone', 'learnTextDeck', 'learnHsk', 'learnPinyin', 'learnPlacement', 'learnCulture',
    'grammarTitle', 'toneTitle', 'textDeckTitle', 'hskTitle', 'pinyinTitle', 'placementTitle', 'cultureTitle',
    'tone1', 'tone4', 'textDeckAnalyze', 'hskStudy', 'pinyinAsk', 'placementStart', 'cultureLocked',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)));

// ---------- Nâng cấp sâu tính năng học (v1.16) ----------
const mistakesMod = await loadAsEsm('src/data/mistakes.js', 'mistakes.mjs');
const activityMod = await loadAsEsm('src/data/activity.js', 'activity.mjs', [
  ["from './srs'", "from './srs.mjs'"],
]);
const typingMod = await loadAsEsm('src/data/typing.js', 'typing.mjs');
const speakingMod = await loadAsEsm('src/data/speaking.js', 'speaking.mjs');
const lessonMod = await loadAsEsm('src/data/lesson.js', 'lesson.mjs', [
  ["from './quiz'", "from './quiz.mjs'"],
  ["from './blocks'", "from './blocks.mjs'"],
  ["from './strokes'", "from './strokes.mjs'"],
  ["from './typing'", "from './typing.mjs'"],
]);
const weeklyMod = await loadAsEsm('src/data/weekly.js', 'weekly.mjs', [
  ["from './srs'", "from './srs.mjs'"],
]);
const handwritingMod = await loadAsEsm('src/data/handwriting.js', 'handwriting.mjs', [
  ["from './strokes'", "from './strokes.mjs'"],
]);
const notebookMod = await loadAsEsm('src/data/notebook.js', 'notebook.mjs');
const dialogsMod = await loadAsEsm('src/data/dialogs.js', 'dialogs.mjs');
const songsMod = await loadAsEsm('src/data/songs.js', 'songs.mjs');
const extraMod = await loadAsEsm('src/data/extra.js', 'extra.mjs', [
  ["from './quiz'", "from './quiz.mjs'"],
  ["from './mistakes'", "from './mistakes.mjs'"],
  ["from './path'", "from './path.mjs'"],
]);
const reminderMod = await loadAsEsm('src/data/reminder.js', 'reminder.mjs');
const ankiMod = await loadAsEsm('src/data/anki.js', 'anki.mjs', [
  ["from './srs'", "from './srs.mjs'"],
]);
const filmsMod = await loadAsEsm('src/data/films.js', 'films.mjs');
const videosMod = await loadAsEsm('src/data/videos.js', 'videos.mjs');
const dictationMod = await loadAsEsm('src/data/dictation.js', 'dictation.mjs', [
  ["from './typing'", "from './typing.mjs'"],
]);
const sentenceMod = await loadAsEsm('src/data/sentence.js', 'sentence.mjs');
const dictionaryMod = await loadAsEsm('src/data/dictionary.js', 'dictionary.mjs', [
  ["from './vocab'", "from './vocab.mjs'"],
  ["from './blocks'", "from './blocks.mjs'"],
  ["from './strokes'", "from './strokes.mjs'"],
  ["from './radicals'", "from './radicals.mjs'"],
]);
const radicalsMod = await loadAsEsm('src/data/radicals.js', 'radicals.mjs');
const reportMod = await loadAsEsm('src/data/report.js', 'report.mjs', [
  ["from './srs'", "from './srs.mjs'"],
  ["from './activity'", "from './activity.mjs'"],
  ["from './mistakes'", "from './mistakes.mjs'"],
]);
const kidsMod = await loadAsEsm('src/data/kids.js', 'kids.mjs');
const notesMod = await loadAsEsm('src/data/notes.js', 'notes.mjs');
const exportMod = await loadAsEsm('src/data/export.js', 'export.mjs');
const dueReminderMod = await loadAsEsm('src/data/duereminder.js', 'duereminder.mjs', [
  ["from './reminder'", "from './reminder.mjs'"],
]);
const confusablesMod = await loadAsEsm('src/data/confusables.js', 'confusables.mjs');
const wordWebMod = await loadAsEsm('src/data/word-web.js', 'word-web.mjs', [
  ["from './vocab'", "from './vocab.mjs'"],
  ["from './hsk'", "from './hsk.mjs'"],
]);

check('từ hay sai: ghi nhận đúng/sai + xếp từ yếu nhất lên đầu', (() => {
  let m = {};
  m = mistakesMod.recordAnswer(m, 'mao', false, TODAY);
  m = mistakesMod.recordAnswer(m, 'mao', false, TODAY);
  m = mistakesMod.recordAnswer(m, 'gou', true, TODAY);
  const weak = mistakesMod.weakestWords(VOCAB, m);
  const stats2 = mistakesMod.answerStats(VOCAB, m);
  return weak.length === 1 && weak[0].word.id === 'mao' && weak[0].wrong === 2
    && stats2.totalSeen === 3 && stats2.totalWrong === 2;
})());
check('ôn thông minh: ưu tiên từ hay sai, không trùng', (() => {
  let m = {};
  m = mistakesMod.recordAnswer(m, 'mao', false, TODAY);
  const picked = mistakesMod.smartReviewWords(VOCAB, m, ['gou'], {}, 5);
  return picked.length === 5 && picked[0].id === 'mao' && picked[1].id === 'gou'
    && new Set(picked.map((w) => w.id)).size === 5;
})());
check('nhật ký ngày: chuỗi ngày + mục tiêu hôm nay', (() => {
  let a = activityMod.emptyActivity();
  a = activityMod.recordActivity(a, '2026-11-28', { words: 5, answers: 10, correct: 8, sessions: 1 });
  a = activityMod.recordActivity(a, '2026-11-29', { words: 12, answers: 5, correct: 5, sessions: 1 });
  a = activityMod.recordActivity(a, '2026-11-30', { words: 3, answers: 2, correct: 1, sessions: 0 });
  const goal = activityMod.todayGoalProgress(a, TODAY);
  return activityMod.currentStreak(a, TODAY) === 3
    && activityMod.bestStreak(a) === 3
    && goal.done === 3 && goal.goal === 10 && goal.reached === false
    && activityMod.isGoalDay(a, '2026-11-29') === true
    && activityMod.last7Days(a, TODAY).length === 7;
})());
check('gõ Pinyin khoan dung: bỏ dấu thanh, số thanh, v=ü', (() => {
  const w = VOCAB.find((x) => x.id === 'xie-xie');
  const lv = { pinyin: 'lǜ sè' };
  return typingMod.checkPinyin('xiexie', w) && typingMod.checkPinyin('xie4 xie', w)
    && typingMod.checkPinyin('xiè xiè', w) && !typingMod.checkPinyin('nihao', w)
    && typingMod.checkPinyin('lvse', lv)
    && typingMod.pinyinSyllables(w).length === 2;
})());
check('điền từ vào câu: câu khuyết thay đúng chữ Hán của từ', (() => {
  const w = VOCAB.find((x) => x.id === 'mao');
  const q = typingMod.makeFillQuestion(w, VOCAB, () => 0.42);
  return q && q.zhBlank.includes('＿＿') && !q.zhBlank.includes('猫')
    && q.options.length === 4 && q.answerId === 'mao';
})());
check('luyện nói: chấm theo thời lượng + âm lượng, xếp loại đúng', (() => {
  const w = VOCAB.find((x) => x.id === 'ni-hao');
  const good = speakingMod.scoreSpeaking(w, speakingMod.estimateSampleMs(w), [-20, -25, -22]);
  const silent = speakingMod.scoreSpeaking(w, speakingMod.estimateSampleMs(w), [-160, -160]);
  const session = speakingMod.makeSpeakSession(VOCAB, ['mao'], {}, 8, () => 0.42);
  return good.score > silent.score && good.grade === 'great'
    && speakingMod.speakingGrade(90) === 'great' && speakingMod.speakingGrade(10) === 'retry'
    && session.length === 8 && session[0].id === 'mao';
})());
check('bài học theo bước: 5 từ, mỗi từ đủ chuỗi nghe→nghĩa→ghép→viết', (() => {
  const lesson = lessonMod.buildLesson(VOCAB, {}, null, 5, () => 0.42);
  return lesson.length === 5
    && lesson.every((item) => item.steps.length >= 4
      && item.steps[0].type === 'listen'
      && item.steps[1].type === 'meaning'
      && item.steps[2].type === 'build'
      && item.steps[3].type === 'write')
    && lessonMod.scoreLesson(lesson, [{ wordId: 'mao', correct: true }, { wordId: 'gou', correct: false }]).pct === 50;
})());
check('xếp hạng tuần: điểm tuần + hạng + từ của ngày ổn định', (() => {
  let a = activityMod.emptyActivity();
  a = activityMod.recordActivity(a, '2026-11-30', { words: 10, answers: 20, correct: 18, sessions: 2 });
  const sum = weeklyMod.weeklySummary(a, TODAY);
  const wod1 = weeklyMod.wordOfDay(VOCAB, TODAY);
  const wod2 = weeklyMod.wordOfDay(VOCAB, TODAY);
  return sum.thisWeek === weeklyMod.dayScore({ words: 10, answers: 20, correct: 18, sessions: 2 })
    && sum.tier.id === 'silver' && wod1.id === wod2.id
    && weeklyMod.tierForScore(0).tier.id === 'bronze'
    && weeklyMod.tierForScore(700).tier.id === 'diamond';
})());
check('huy hiệu: nhận đúng theo số liệu', (() => {
  const earned = weeklyMod.badgesEarned({
    learnedCount: 120, totalWords: 230, bestStreak: 8, totalAnswers: 150,
    accuracy: 0.95, goalDays: 9, totalSessions: 12,
  });
  return ['firstWord', 'words10', 'words50', 'words100', 'streak3', 'streak7', 'answers100', 'accuracy90', 'goal7', 'sessions10']
    .every((id) => earned.includes(id)) && !earned.includes('wordsAll') && !earned.includes('streak30');
})());
check('viết tay: nét mẫu hoàn hảo đạt điểm cao, nét rỗng 0 điểm', (() => {
  const chars = handwritingMod.handwritingChars();
  const c = chars[0];
  const perfect = c.strokes.map((d) => handwritingMod.parsePathPoints(d));
  const r1 = handwritingMod.scoreHandwriting(c, perfect);
  const r0 = handwritingMod.scoreHandwriting(c, []);
  return chars.length >= 15 && r1.score >= 95 && r0.score === 0
    && handwritingMod.strokeScore(0) === 100 && handwritingMod.strokeScore(25) === 0;
})());
check('sổ tay: kiểm tra nhập, thêm/xóa/tìm đúng', (() => {
  const w = notebookMod.createNotebookWord('朋友', 'péngyou', 'Bạn bè', 'ghi chú', '2026-11-30T00:00:00Z', () => 0.5);
  const list = notebookMod.addNotebookWord([], w);
  return notebookMod.validateNotebookWord('', 'x', []) === 'errFillAll'
    && notebookMod.validateNotebookWord('朋友', 'Bạn', list) === 'errNotebookDup'
    && notebookMod.searchNotebook(list, 'bạn').length === 1
    && notebookMod.removeNotebookWord(list, w.id).length === 0;
})());
check('hội thoại mẫu: 4 tình huống, câu hỏi điền thoại hợp lệ, từ đều có trong từ vựng', (() => {
  const ids = new Set(VOCAB.map((w) => w.id));
  return dialogsMod.DIALOGS.length === 4
    && dialogsMod.DIALOGS.every((d) => d.lines.length >= 4
      && d.quiz.blankIndex < d.lines.length
      && d.quiz.optionsZh.length === 3
      && d.quiz.optionsZh[d.quiz.answer] === d.lines[d.quiz.blankIndex].zh
      && dialogsMod.dialogWordIds(d).every((id) => ids.has(id)));
})());
check('bài hát: 5 bài (3 cũ + 2 thiếu nhi mới v1.24), lời chạy theo thời gian đúng dòng', (() => {
  const s = songsMod.SONGS[0];
  return songsMod.SONGS.length === 5
    && songsMod.songDurationMs(s) > 0
    && songsMod.songLineAt(s, 0) === 0
    && songsMod.songLineAt(s, songsMod.songDurationMs(s) + 9999) === s.lines.length - 1
    && songsMod.SONGS.every((x) => x.lines.every((l) => l.zh && l.pinyin && l.vi && l.en));
})());
check('kiểm tra cuối cấp: đề 10 câu của cấp, đạt 80% qua cấp', (() => {
  const test = extraMod.makeLevelTest(path.LEVELS[0], VOCAB, () => 0.42);
  const graded = extraMod.gradeLevelTest(test, test.map((q) => q.answerId));
  const map = extraMod.recordLevelTest({}, 'level-1', graded);
  return test.length === 10 && graded.passed === true && graded.pct === 100
    && extraMod.levelTestPassed(map, 'level-1') === true
    && extraMod.LEVEL_TEST_PASS === 80;
})());
check('học nhanh + ôn cuối tuần + thách đấu mã phòng ổn định', (() => {
  const quick = extraMod.makeQuickSession(VOCAB, {}, {}, () => 0.42);
  const duel1 = extraMod.makeDuelQuiz(VOCAB, 'ABC234').map((q) => q.wordId).join(',');
  const duel2 = extraMod.makeDuelQuiz(VOCAB, 'ABC234').map((q) => q.wordId).join(',');
  const bot = extraMod.botAnswers(extraMod.makeDuelQuiz(VOCAB, 'ABC234'), 1, () => 0.42);
  return quick.length === 15 && duel1 === duel2
    && extraMod.makeRoomCode(() => 0).length === 6
    && bot.length === 10
    && extraMod.duelResult(8, 5) === 'win' && extraMod.duelResult(5, 5) === 'draw'
    && extraMod.isWeekend('2026-11-28') === true && extraMod.isWeekend('2026-11-30') === false;
})());
check('âm tiết + dấu thanh: tách đúng số thanh', (() => {
  const w = VOCAB.find((x) => x.id === 'ni-hao');
  const syl = extraMod.wordSyllables(w);
  return syl.length === 2 && syl[0].tone === 3 && syl[1].tone === 3
    && extraMod.syllableTone('mā') === 1 && extraMod.syllableTone('ma') === 5;
})());
check('nhắc học: chuẩn hóa giờ + lần nhắc kế tiếp', (() => {
  const r = reminderMod.normalizeReminder({ enabled: true, hour: 99 });
  const next = reminderMod.nextReminderDate({ enabled: true, hour: 19, minute: 0 }, new Date(2026, 10, 30, 20, 0, 0));
  return r.hour === 19 && r.enabled === true
    && next.getDate() === 1 && next.getHours() === 19
    && reminderMod.REMINDER_HOURS.length === 4;
})());
check('truyện tương tác: mọi truyện có 3 câu hỏi, chấm đúng', (() => {
  const s = stories.STORIES[0];
  const score = stories.scoreStoryQuestions(s, s.questions.map((q) => q.answer));
  return stories.STORIES.every((x) => (x.questions || []).length === 3
    && x.questions.every((q) => q.qVi && q.qEn && q.optionsVi.length === 3 && q.optionsEn.length === 3
      && q.answer >= 0 && q.answer < 3))
    && score.correct === 3 && score.total === 3
    && stories.questionText(s.questions[0], 'en') === s.questions[0].qEn;
})());
check('nghe câu dài: đề nghe câu có 4 lựa chọn câu, đáp án đúng câu của từ', (() => {
  const s = listening.makeSentenceSession(VOCAB, 10, () => 0.42);
  return s.length === 10 && s.every((q) => q.options.length === 4
    && q.options.some((o) => o.id === q.answerId && o.sentence === q.sentence));
})());
check('chuỗi giao diện v1.16 có đủ 5 tiếng + Hướng dẫn 12 (phương pháp học) đủ 5 tiếng',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'learnLesson', 'learnSpeak', 'learnTyping', 'learnSmart', 'learnWeekly', 'learnHandwrite',
    'learnDialog', 'learnSong', 'learnNotebook', 'learnQuick', 'learnDuel', 'learnLevelTest',
    'wordOfDay', 'streakLine', 'goalToday', 'lessonTitle', 'speakTitle', 'typingTitle',
    'smartTitle', 'weeklyTitle', 'handwriteTitle', 'dialogTitle', 'songTitle', 'notebookTitle',
    'quickTitle', 'duelTitle', 'levelTestTitle', 'badgeTitle', 'statsTitle', 'reminderTitle',
    'updateTitle', 'updateCheck', 'benefitSpeak', 'syllableSlow', 'toneLabel',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)
    && i18n.guideSections(l).some((sec) => sec && typeof sec.title === 'string' && sec.title.startsWith('12.'))));
check('Premium: luyện nói nằm trong tính năng Premium', premium.PREMIUM_FEATURES.includes('speak'));
check('cốt lõi SRS: chuỗi nhắc ôn đủ 5 tiếng + Hướng dẫn 12 nêu lặp lại ngắt quãng là cốt lõi',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) =>
    ['srsDueLine', 'srsDueTitle', 'srsDueBody', 'srsReviewNow', 'srsLearnAnyway']
      .every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)
    && i18n.guideSections(l).some((sec) => sec && sec.title.startsWith('12.')
      && (sec.body.includes('SRS') || sec.body.includes('间隔重复') || sec.body.includes('간격 반복') || sec.body.includes('間隔反復')))));
check('âm thanh đúng/sai: chuỗi bật/tắt đủ 5 tiếng + tệp WAV tự tạo tồn tại',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) =>
    ['soundTitle', 'soundOn', 'soundOff'].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0))
  && readFileSync(join(root, 'assets/sounds/correct.wav')).length > 1000
  && readFileSync(join(root, 'assets/sounds/wrong.wav')).length > 1000);
check('khóa Pinyin chặng 0: mọi thanh mẫu có nhóm lưỡi + mô tả vị trí đủ 5 tiếng + bật hơi đúng',
  pinyinMod.INITIALS.every((it) => pinyinMod.TONGUE_BY_INITIAL[it.pinyin]
    && ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => pinyinMod.tongueDesc(pinyinMod.tongueOf(it.pinyin), l).length > 20))
  && pinyinMod.tongueOf('zh') === 'retroflex' && pinyinMod.tongueOf('ch') === 'retroflex'
  && pinyinMod.tongueOf('p') === 'labial' && pinyinMod.tongueOf('k') === 'velar'
  && pinyinMod.isAspirated('p') && pinyinMod.isAspirated('ch') && !pinyinMod.isAspirated('b'));
check('khóa Pinyin: bài tập nghe chọn thanh có đáp án + 5 lựa chọn 0-4',
  (() => {
    const qs = pinyinMod.makeToneQuiz(10, () => 0.42);
    return qs.length === 10 && qs.every((q) => q.hanzi && q.options.length === 5
      && q.options.includes(q.answer) && q.answer >= 0 && q.answer <= 4);
  })());

// ---------- v1.17: 12 tính năng vòng 3 ----------

// 1) Thẻ ghi nhớ kiểu Anki
check('Anki: hàng đợi rỗng lịch = đúng số thẻ mới tối đa, toàn thẻ mới',
  (() => {
    const q = ankiMod.buildAnkiQueue(VOCAB, {}, {}, '2026-11-30');
    return q.length === ankiMod.ANKI_NEW_PER_DAY && q.every((x) => x.isNew);
  })());
check('Anki: từ đến hạn ôn đứng đầu hàng đợi, không tính là thẻ mới',
  (() => {
    const q = ankiMod.buildAnkiQueue(VOCAB,
      { mao: { due: '2020-01-01', interval: 1 } }, { mao: true }, '2026-11-30');
    return q.length > 0 && q[0].word.id === 'mao' && q[0].isNew === false;
  })());
check('Anki: khoảng cách dự kiến tăng dần again ≤ hard ≤ good < easy',
  (() => {
    const p = ankiMod.previewAnkiIntervals(ankiMod.freshAnkiState(), '2026-11-30');
    return p.again <= p.hard && p.hard <= p.good && p.good < p.easy && p.again === 0;
  })());
check('Anki: chấm easy cho ngày hẹn xa hơn chấm good',
  ankiMod.gradeAnki(ankiMod.freshAnkiState(), 'easy', '2026-11-30').due
    > ankiMod.gradeAnki(ankiMod.freshAnkiState(), 'good', '2026-11-30').due);
check('Anki: thống kê lượt — 2/3 nhớ = 67%',
  (() => {
    const s = ankiMod.ankiSessionStats(['again', 'good', 'easy']);
    return s.total === 3 && s.remembered === 2 && s.pct === 67;
  })());

// 2) Phim ngắn tự vẽ + phụ đề bấm từ
check('phim ngắn: có 2 phim, mọi dòng phụ đề đủ chữ/Pinyin/Việt/Anh/thời lượng',
  filmsMod.FILMS.length === 2 && filmsMod.FILMS.every((f) =>
    filmsMod.filmLines(f).length >= 4
    && filmsMod.filmLines(f).every((x) => x.line.zh && x.line.pinyin && x.line.vi && x.line.en && x.line.durMs > 0)));
check('phim ngắn: dòng tại 0ms là dòng đầu, quá thời lượng thì hết phim',
  (() => {
    const f = filmsMod.FILMS[0];
    return filmsMod.filmLineAt(f, 0).flatIndex === 0
      && filmsMod.filmLineAt(f, filmsMod.filmDurationMs(f) + 1) === null;
  })());
check('phim ngắn: tách phụ đề ghép lại đúng nguyên văn, từ trong phim đều có trong từ vựng',
  (() => {
    const ids = new Set(VOCAB.map((w) => w.id));
    const f = filmsMod.FILMS[0];
    const line = filmsMod.filmLines(f)[0].line.zh;
    const joined = filmsMod.tokenizeLine(line, VOCAB).map((tk) => tk.text).join('');
    return joined === line && filmsMod.FILMS.every((x) => filmsMod.filmWordIds(x).every((id) => ids.has(id)));
  })());

// 2b) Video bài học dựng bằng mã (Pinyin / HSK / truyện, nhân vật sprite diễn)
check('video: có 10 video (3 Pinyin + 5 HSK + 2 truyện), tệp mp4 + ảnh bìa đều có trên đĩa',
  (() => {
    const hasFile = (rel) => { try { return readFileSync(join(root, rel)).length > 1000; } catch (e) { return false; } };
    return videosMod.VIDEOS.length === 10
      && videosMod.videosByCategory('pinyin').length === 3
      && videosMod.videosByCategory('hsk').length === 5
      && videosMod.videosByCategory('story').length === 2
      && videosMod.VIDEOS.every((v) => hasFile('assets/videos/' + v.id + '.mp4') && hasFile('assets/videos/' + v.id + '.jpg'));
  })());
check('video: mốc phụ đề tăng dần, không chồng nhau, nằm trong thời lượng; từ gắn kèm đều có trong từ vựng',
  (() => {
    const ids = new Set(VOCAB.map((w) => w.id));
    return videosMod.VIDEOS.every((v) => v.titleVi && v.titleEn && v.durationMs > 0
      && v.segments.length >= 4
      && v.segments.every((s, i) => s.startMs < s.endMs && s.endMs <= v.durationMs + 2000
        && (i === 0 || s.startMs >= v.segments[i - 1].endMs - 1)
        && (s.zh || s.vi))
      && v.segments.every((s) => s.wordIds.every((id) => ids.has(id))));
  })());
check('video: segmentAt đúng mốc, ngoài khoảng thì null; formatDuration đúng',
  (() => {
    const v = videosMod.videoById('truyen-di-hoc');
    const s0 = v.segments[0];
    return videosMod.segmentAt(v, s0.startMs + 1) === s0
      && videosMod.segmentAt(v, v.durationMs + 60000) === null
      && videosMod.segmentAt(null, 0) === null
      && videosMod.formatDuration(75400) === '1:15'
      && videosMod.formatDuration(3723000) === '1:02:03'
      && videosMod.formatDuration(0) === '0:00';
  })());
check('video: tiến độ xem — xem dở thì xem tiếp đúng chỗ, >=90% là đã xem xong, không sửa map cũ',
  (() => {
    const m0 = videosMod.emptyVideoProgress();
    const m1 = videosMod.recordVideoProgress(m0, 'hsk-1', 30000, 120000);
    const m2 = videosMod.recordVideoProgress(m1, 'hsk-1', 115000, 120000);
    const m3 = videosMod.recordVideoProgress(m2, 'hsk-1', 5000, 120000);
    return Object.keys(m0).length === 0
      && videosMod.videoProgressOf(m1, 'hsk-1').pct === 25
      && videosMod.resumePositionMs(m1, 'hsk-1') === 30000
      && videosMod.videoProgressOf(m2, 'hsk-1').watched === true
      && videosMod.resumePositionMs(m2, 'hsk-1') === 0
      && videosMod.videoProgressOf(m3, 'hsk-1').watched === true
      && videosMod.recordVideoProgress(m0, 'hsk-2', 999999, 100000)['hsk-2'].posMs === 100000;
  })());

// 3) Nghe chép chính tả
check('chính tả: lượt 8 câu không trùng từ, chép đúng chữ Hán (kể cả thêm dấu câu) thì qua',
  (() => {
    const s = dictationMod.makeDictationSession(VOCAB, 8, rand);
    return s.length === 8 && new Set(s.map((q) => q.wordId)).size === 8
      && s.every((q) => dictationMod.checkDictationHanzi(q.zh, q)
        && dictationMod.checkDictationHanzi(q.zh + '。', q)
        && !dictationMod.checkDictationHanzi('sai het', q));
  })());
check('chính tả: chép Pinyin đúng thì qua, sai thì chặn; tiền tố đúng đếm đúng',
  (() => {
    const q = dictationMod.makeDictationSession(VOCAB, 1, rand)[0];
    const first2 = dictationMod.normalizeHanzi(q.zh).slice(0, 2);
    return dictationMod.checkDictationPinyin(q.pinyin, q)
      && !dictationMod.checkDictationPinyin('sai', q)
      && dictationMod.hanziPrefixMatch(first2, q) === 2
      && dictationMod.scoreDictation([q], [true]).pct === 100;
  })());

// 4) Ghép câu từ mảnh từ
check('ghép câu: mỗi câu 3–9 mảnh, xếp đúng thứ tự thì qua, đảo ngược thì sai',
  (() => {
    const s = sentenceMod.makeSentenceSession(VOCAB, 8, rand);
    return s.length === 8 && s.every((q) =>
      q.pieces.length >= sentenceMod.MIN_PIECES && q.pieces.length <= sentenceMod.MAX_PIECES
      && sentenceMod.checkSentence(q.answerIds, q)
      && !sentenceMod.checkSentence(q.answerIds.slice().reverse(), q));
  })());
check('ghép câu: tách câu rồi ghép mảnh lại đúng nguyên văn (bỏ dấu cuối câu)',
  (() => {
    const pieces = sentenceMod.splitSentence('我爱我的妈妈。', VOCAB);
    return pieces.map((p) => p.text).join('') === '我爱我的妈妈';
  })());

// 5) Từ điển tra nhanh
check('từ điển: tra chữ/Pinyin/nghĩa đều ra từ, tra rỗng ra rỗng',
  (() => {
    const byHanzi = dictionaryMod.lookupDictionary('猫', []);
    const byPinyin = dictionaryMod.lookupDictionary('mao', []);
    const empty = dictionaryMod.lookupDictionary('', []);
    return byHanzi.words.some((w) => w.hanzi === '猫')
      && byPinyin.words.some((w) => w.hanzi === '猫')
      && empty.words.length === 0 && empty.blocks.length === 0;
  })());
check('từ điển: tra gạch 女 ra gạch, chi tiết từ chứa gạch, sổ tay tra được',
  (() => {
    const r = dictionaryMod.lookupDictionary('女', []);
    // Không từ nào trong 230 từ chứa nguyên chữ 女 (女 là thành phần của 好/妈/姐/妹/奶);
    // chọn từ chứa gạch 女 theo wordIds của gạch.
    const nuBlock = blocks.BLOCKS.find((b) => b.char === '女');
    const wordWithNu = VOCAB.find((w) => nuBlock.wordIds.includes(w.id));
    const detail = dictionaryMod.wordDetail(wordWithNu);
    const nb = dictionaryMod.lookupDictionary('test', [{ hanzi: '测', pinyin: 'cè', meaning: 'test word', note: '' }]);
    return r.blocks.some((b) => b.char === '女')
      && detail.blocks.some((b) => b.char === '女')
      && nb.notebook.length === 1;
  })());

// 6) Bộ thủ nâng cao
check('bộ thủ nâng cao: mọi chữ phức tạp đủ cấu trúc, thành phần tra được, từ liên kết có thật',
  (() => {
    const ids = new Set(VOCAB.map((w) => w.id));
    return radicalsMod.COMPONENTS.length >= 30 && radicalsMod.ADVANCED_CHARS.length >= 20
      && radicalsMod.ADVANCED_CHARS.every((c) =>
        radicalsMod.STRUCTURES.includes(c.structure) && ids.has(c.wordId) && c.parts.length >= 2
        && c.parts.every((pid) => radicalsMod.componentById(pid) || blocks.blockById(pid)));
  })());
check('bộ thủ nâng cao: trò ghép chữ 4 lựa chọn có đáp án, chữ của từ 谢谢 tra được',
  (() => {
    const g = radicalsMod.makeAdvancedGame(8, rand);
    return g.length === 8 && g.every((q) => q.options.length === 4
      && q.options.some((o) => o.id === q.answerId))
      && radicalsMod.advancedForWord('xie-xie').some((c) => c.char === '谢');
  })());

// 7) Báo cáo tuần
check('báo cáo tuần: tổng hợp đúng 7 ngày + độ chính xác + so sánh tuần trước',
  (() => {
    let a = activityMod.emptyActivity();
    a = activityMod.recordActivity(a, '2026-11-30', { words: 5, answers: 10, correct: 8, sessions: 2 });
    a = activityMod.recordActivity(a, '2026-11-29', { words: 3, answers: 0, correct: 0, sessions: 1 });
    a = activityMod.recordActivity(a, '2026-11-20', { words: 1, answers: 0, correct: 0, sessions: 0 });
    const r = reportMod.weeklyReport(a, {}, VOCAB, '2026-11-30');
    return r.days.length === 7 && r.current.words === 8 && r.current.sessions === 3
      && r.current.accuracy === 0.8 && r.previous.words === 1 && r.wordsDelta === 7
      && r.hasData === true;
  })());
check('báo cáo tuần: chưa học gì thì báo chưa có dữ liệu',
  reportMod.weeklyReport(activityMod.emptyActivity(), {}, VOCAB, '2026-11-30').hasData === false);

// 8) Chế độ trẻ em
check('trẻ em: chỉ lấy 5 nhóm gần gũi (74 từ), đố chọn hình 3 lựa chọn có đáp án',
  (() => {
    const quiz = kidsMod.makeKidsQuiz(VOCAB, 6, rand);
    return kidsMod.kidsWords(VOCAB).length === 74 && quiz.length === 6
      && quiz.every((q) => q.options.length === 3 && q.options.some((o) => o.id === q.answerId))
      && kidsMod.scoreKidsQuiz(quiz, quiz.map((q) => q.answerId)).pct === 100;
  })());

// 9) Ghi chú cá nhân từng từ
check('ghi chú: lưu/cắt khoảng trắng/giới hạn 200 ký tự/xóa khi rỗng, không sửa bản cũ',
  (() => {
    const n1 = notesMod.setNote({}, 'mao', '  nhớ mèo  ');
    const n2 = notesMod.setNote(n1, 'gou', 'x'.repeat(300));
    const n3 = notesMod.setNote(n2, 'mao', '');
    return notesMod.getNote(n1, 'mao') === 'nhớ mèo'
      && notesMod.getNote(n2, 'gou').length === notesMod.MAX_NOTE_LEN
      && notesMod.hasNote(n3, 'mao') === false && notesMod.noteCount(n3) === 1
      && notesMod.getNote(n1, 'gou') === '';
  })());

// 10) Xuất tiến độ ra tệp JSON
check('xuất tiến độ: đúng định dạng + tóm tắt đúng + JSON đọc lại được + tên tệp đúng mẫu',
  (() => {
    const e = exportMod.buildExport({
      appVersion: '1.17.0', learned: { mao: true, gou: true }, srs: { mao: {} },
      notebook: [{ id: 'x' }], notes: { mao: 'ghi' }, quizStats: { plays: 3, correct: 1, total: 2, best: 50 },
    });
    const sum = exportMod.exportSummary(e);
    const back = JSON.parse(exportMod.serializeExport(e));
    return e.format === 'chineasy-lab-progress' && e.version === 1
      && sum.learnedCount === 2 && sum.srsCount === 1 && sum.notebookCount === 1 && sum.notesCount === 1
      && back.format === e.format
      && /^chineasy-lab-tien-do-\d{4}-\d{2}-\d{2}\.json$/.test(exportMod.exportFileName(e.exportedAt));
  })());

// 11) Nhắc ôn từ sắp quên theo giờ
check('nhắc ôn đến hạn: chuẩn hóa giờ (sai → 19h) + đếm từ đã học đến hạn đúng',
  (() => {
    const d = dueReminderMod.normalizeDueReminder(null);
    const bad = dueReminderMod.normalizeDueReminder({ enabled: true, hour: 999 });
    const ok = dueReminderMod.normalizeDueReminder({ enabled: true, hour: 7 });
    const due = dueReminderMod.dueCountOn(VOCAB, {}, { mao: true }, '2026-11-30');
    const notDue = dueReminderMod.dueCountOn(VOCAB,
      { mao: { due: '2026-12-05' } }, { mao: true }, '2026-11-30');
    return d.enabled === false && d.hour === 19 && bad.hour === 19 && ok.hour === 7
      && due === 1 && notDue === 0;
  })());

// 12) Nhóm từ âm gần giống nhau
check('âm gần giống: mọi cặp đều là từ có thật, đố nghe 2 lựa chọn có đáp án, chấm đúng',
  (() => {
    const groups = confusablesMod.validGroups(VOCAB);
    const quiz = confusablesMod.makeConfusableQuiz(VOCAB, 10, rand);
    return groups.length >= 5 && groups.every((g) => g.pairs.length > 0)
      && quiz.length >= 5 && quiz.every((q) => q.options.length === 2
        && q.options.some((o) => o.id === q.answerId))
      && confusablesMod.scoreConfusable(quiz, quiz.map((q) => q.answerId)).pct === 100;
  })());

// 13) Mạng từ (word web) — chép từ test/word-web.mjs
const {
  getRelatedWords, getWordByHanzi, levelColor, levelGroup, layoutWeb,
  nodeSizeFor, wordWebIndexStats, DEFAULT_WEB_LIMIT,
} = wordWebMod;
const wordWebT0 = Date.now();
const wordWebStats = wordWebIndexStats();
const wordWebBuildMs = Date.now() - wordWebT0;
check('wordweb: chỉ số xây trên toàn bộ từ vựng', wordWebStats.words === VOCAB.length && wordWebStats.words === 5327);
check('wordweb: xây chỉ số dưới 2 giây', wordWebBuildMs < 2000);
const aiWeb = getRelatedWords('爱');
check('wordweb: mạng 爱 trả về 8–14 từ', aiWeb.length >= 8 && aiWeb.length <= DEFAULT_WEB_LIMIT);
check('wordweb: mạng 爱 không chứa từ trung tâm', aiWeb.every((w) => w.hanzi !== '爱'));
check('wordweb: mạng 爱 không trùng nhau',
  new Set(aiWeb.map((w) => w.id)).size === aiWeb.length);
check('wordweb: mạng 爱 đủ trường hanzi/pinyin/meaning/level/relation',
  aiWeb.every((w) => w.hanzi && w.pinyin && w.meaning
    && Number.isInteger(w.level) && w.level >= 1 && w.level <= 6
    && typeof w.relation === 'string' && w.relation.length > 0));
check('wordweb: mạng 爱 toàn từ có trong app',
  aiWeb.every((w) => VOCAB.some((v) => v.id === w.id)));
const aiHanzi = aiWeb.map((w) => w.hanzi);
for (const expect of ['爱好', '热爱', '喜爱', '爱情']) {
  check(`wordweb: mạng 爱 có ${expect}`, aiHanzi.includes(expect));
}
check('wordweb: mạng 爱 có ít nhất một quan hệ chung chữ',
  aiWeb.some((w) => w.relation.includes('Chung chữ')));
check('wordweb: limit 5 trả tối đa 5 từ', getRelatedWords('爱', 5).length <= 5);
check('wordweb: limit 0 trả rỗng', getRelatedWords('爱', 0).length === 0);
check('wordweb: limit mặc định = 14', getRelatedWords('爱').length <= 14);
check('wordweb: từ không có trong app trả rỗng', getRelatedWords('不存在的词').length === 0);
check('wordweb: chuỗi rỗng trả rỗng', getRelatedWords('').length === 0);
check('wordweb: null trả rỗng', getRelatedWords(null).length === 0);
check('wordweb: getWordByHanzi lạ trả null', getWordByHanzi('不存在的词') === null);
const rareWeb = getRelatedWords('瀑布');
check('wordweb: từ hiếm vẫn trả danh sách hợp lệ (có thể rỗng)',
  Array.isArray(rareWeb)
  && new Set(rareWeb.map((w) => w.id)).size === rareWeb.length
  && rareWeb.every((w) => w.hanzi !== '瀑布'));
check('wordweb: cấp 1–2 là Tiểu học (xanh lá)',
  levelGroup(1).label === 'Tiểu học' && levelGroup(2).label === 'Tiểu học');
check('wordweb: cấp 3–4 là Trung bình (xanh dương)',
  levelGroup(3).label === 'Trung bình' && levelGroup(4).label === 'Trung bình');
check('wordweb: cấp 5–6 là Nâng cao (cam)',
  levelGroup(5).label === 'Nâng cao' && levelGroup(6).label === 'Nâng cao');
check('wordweb: 3 nhóm có màu nền khác nhau',
  levelColor(1).bg !== levelColor(3).bg
  && levelColor(3).bg !== levelColor(5).bg
  && levelColor(1).bg !== levelColor(5).bg);
check('wordweb: cấp lạ rơi về mặc định', levelGroup(99).label === 'Trung bình');
function layoutOk(words, width, centerHanzi) {
  const lay = layoutWeb(words, width, centerHanzi);
  const nodes = lay.nodes;
  if (nodes.length !== words.length) return false;
  const cx = lay.cx; const cy = lay.cy;
  const centerR = 54; // nửa nút trung tâm (108/2)
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    if (a.x < 0 || a.y < 0 || a.x + a.size > lay.width || a.y + a.size > lay.height) return false;
    const dc = Math.hypot(a.x + a.size / 2 - cx, a.y + a.size / 2 - cy);
    if (dc < centerR + a.size / 2 + 4) return false;
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const d = Math.hypot(
        a.x + a.size / 2 - (b.x + b.size / 2),
        a.y + a.size / 2 - (b.y + b.size / 2),
      );
      if (d < (a.size + b.size) / 2 - 2) return false;
    }
  }
  return true;
}
check('wordweb: bố cục 14 nút (390px) không chồng lấn', layoutOk(aiWeb, 390, '爱'));
check('wordweb: bố cục 14 nút (360px) không chồng lấn', layoutOk(aiWeb, 360, '爱'));
check('wordweb: bố cục ổn định (gọi 2 lần giống nhau)',
  JSON.stringify(layoutWeb(aiWeb, 390, '爱')) === JSON.stringify(layoutWeb(aiWeb, 390, '爱')));
check('wordweb: bố cục 0 nút vẫn hợp lệ',
  layoutWeb([], 390, '爱').nodes.length === 0);
check('wordweb: kích thước nút theo độ dài chữ',
  nodeSizeFor('爱') < nodeSizeFor('喜欢') && nodeSizeFor('喜欢') < nodeSizeFor('爱不释手'));
for (const bad of ['商场', '商量', '要求', '主要', '弱', '必然']) {
  check(`wordweb: mạng 爱 không chứa nhiễu ${bad}`, !aiHanzi.includes(bad));
}
const tengWeb = getRelatedWords('疼');
check('wordweb: 心疼 nằm trong mạng 疼 qua chữ chung',
  tengWeb.some((w) => w.hanzi === '心疼'));
const shuiWeb = getRelatedWords('水');
check('wordweb: mạng 水 trả về từ hợp lệ, không trùng tâm',
  shuiWeb.length > 0
  && shuiWeb.every((w) => w.hanzi !== '水')
  && new Set(shuiWeb.map((w) => w.id)).size === shuiWeb.length);

// i18n + Hướng dẫn v1.17 + Premium (12 tính năng mới miễn phí)
check('chuỗi giao diện v1.17 đủ 5 tiếng + Hướng dẫn 14 đủ 5 tiếng + tính năng mới không khóa Premium',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'learnAnki', 'learnFilm', 'learnDictation', 'learnSentence', 'learnDictionary',
    'learnRadicals', 'learnReport', 'learnKids', 'learnConfusable', 'ankiTitle', 'gradeGood',
    'ankiDone', 'filmTitle', 'filmNote', 'dictationTitle', 'sentenceTitle', 'dictTitle',
    'noteTitle', 'radicalsTitle', 'reportTitle', 'kidsTitle', 'confTitle', 'exportTitle',
    'exportBtn', 'dueReminderTitle', 'wrongPlain', 'settingsTitle',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)
    && i18n.guideSections(l).some((sec) => sec && typeof sec.title === 'string' && sec.title.startsWith('14.')))
  && ['anki', 'film', 'dictation', 'sentence', 'dictionary', 'radicals', 'report', 'kids', 'confusables']
    .every((v) => !premium.PREMIUM_FEATURES.includes(v)));


const longdictMod = await loadAsEsm('src/data/longdict.js', 'longdict.mjs', [
  ["from './dictation'", "from './dictation.mjs'"],
  ["from './typing'", "from './typing.mjs'"],
]);
const newsMod = await loadAsEsm('src/data/news.js', 'news.mjs');
const grammarNotebookMod = await loadAsEsm('src/data/grammarnotebook.js', 'grammarnotebook.mjs');
const sentenceRaceMod = await loadAsEsm('src/data/sentencerace.js', 'sentencerace.mjs', [
  ["from './sentence'", "from './sentence.mjs'"],
]);
const writingMod = await loadAsEsm('src/data/writing.js', 'writing.mjs');
const weeklyTestMod = await loadAsEsm('src/data/weeklytest.js', 'weeklytest.mjs', [
  ["from './listening'", "from './listening.mjs'"],
  ["from './quiz'", "from './quiz.mjs'"],
  ["from './typing'", "from './typing.mjs'"],
  ["from './dictation'", "from './dictation.mjs'"],
  ["from './speaking'", "from './speaking.mjs'"],
]);
const nbflashMod = await loadAsEsm('src/data/nbflash.js', 'nbflash.mjs');
const speakStatsMod = await loadAsEsm('src/data/speakstats.js', 'speakstats.mjs');
const familyMod = await loadAsEsm('src/data/family.js', 'family.mjs');
const smartHourMod = await loadAsEsm('src/data/smarthour.js', 'smarthour.mjs');

// 1) Chính tả câu dài + điền từ hội thoại
check('chính tả dài: chỉ lấy câu đủ dài, chấm theo % ký tự, qua khi >= ngưỡng',
  (() => {
    const session = longdictMod.makeLongDictationSession(VOCAB, longdictMod.LONG_DICTATION_QUESTIONS, rand);
    if (session.length === 0) return false;
    const q = session[0];
    const exact = longdictMod.checkLongDictation(q.zh, q, 'hanzi');
    const empty = longdictMod.checkLongDictation('', q, 'hanzi');
    const scored = longdictMod.scoreLongDictation(session, session.map(() => 100));
    return session.every((x) => x.length >= longdictMod.LONG_MIN_CHARS)
      && exact.exact === true && exact.accuracy === 100 && exact.ok === true
      && empty.accuracy === 0 && empty.ok === false
      && scored.passed === session.length && scored.avgAccuracy === 100;
  })());
check('điền từ hội thoại: câu khuyết có ＿＿, 4 lựa chọn, chấm đúng',
  (() => {
    const session = longdictMod.makeDialogFillSession(dialogsMod.DIALOGS, VOCAB, 6, rand);
    if (session.length === 0) return false;
    const q = session[0];
    const scored = longdictMod.scoreDialogFill(session, session.map((x) => x.answerId));
    return session.every((x) => x.zhBlank.includes('＿＿') && x.options.length === 4
      && x.options.some((o) => o.id === x.answerId) && !x.zhBlank.includes(
        VOCAB.find((w) => w.id === x.wordId).hanzi))
      && q.zhFull.length > 0 && scored.pct === 100;
  })());

// 2) Tin ngắn tự soạn
check('tin ngắn: 6 bài, mọi wordId có thật, câu hỏi có đáp án trong lựa chọn, chấm đúng',
  (() => {
    const ids = new Set(VOCAB.map((w) => w.id));
    const a = newsMod.NEWS_ARTICLES[0];
    const scored = newsMod.scoreNewsQuestions(a, a.questions.map((q) => q.answer));
    return newsMod.NEWS_ARTICLES.length === 6
      && newsMod.NEWS_ARTICLES.every((x) => x.sentences.length >= 4 && x.questions.length === 3
        && x.titleVi && x.titleEn
        && x.sentences.every((s) => s.zh && s.pinyin && s.vi && s.en
          && (s.wordIds || []).every((id) => ids.has(id)))
        && x.questions.every((q) => q.optionsVi.length === 3 && q.optionsEn.length === 3
          && q.answer >= 0 && q.answer < 3))
      && newsMod.newsWordIds(a).length > 0 && scored.pct === 100;
  })());

// 3) Sổ tay ngữ pháp + bài tập theo cấp
check('ngữ pháp theo cấp: 24 điểm đều có cấp 1–3, bài tập đúng cấp + chấm đúng',
  (() => {
    const counts = grammar.grammarLevelCounts();
    const ex1 = grammar.makeGrammarExercise(1, 8, rand);
    const ex3 = grammar.makeGrammarExercise(3, 8, rand);
    const scored = grammar.scoreGrammarExercise(ex1, ex1.map((q) => q.answerIndex));
    return counts.reduce((s, c) => s + c.total, 0) === 24
      && counts.every((c) => c.total > 0)
      && ex1.length === 8 && ex3.length === counts.find((c) => c.level === 3).total
      && ex1.every((q) => grammar.GRAMMAR_POINTS.find((g) => g.id === q.pointId).level === 1
        && q.options.length === 3 && q.answerIndex >= 0 && q.answerIndex < 3)
      && scored.pct === 100;
  })());
check('sổ tay ngữ pháp: thêm/sửa/xóa/tìm + kiểm tra dữ liệu nhập',
  (() => {
    const e1 = grammarNotebookMod.createGrammarEntry('shi', '是', 'nối danh từ', '我是学生。', '2026-11-30T00:00:00.000Z', rand);
    let list = grammarNotebookMod.addGrammarEntry([], e1);
    list = grammarNotebookMod.updateGrammarEntry(list, e1.id, { note: 'ghi chú mới' });
    const found = grammarNotebookMod.searchGrammarNotebook(list, 'ghi chú');
    const removed = grammarNotebookMod.removeGrammarEntry(list, e1.id);
    return grammarNotebookMod.validateGrammarEntry('', '', []) === 'errFillAll'
      && grammarNotebookMod.validateGrammarEntry('x', '', []) === null
      && list.length === 1 && list[0].note === 'ghi chú mới'
      && grammarNotebookMod.hasGrammarPoint(list, 'shi') === true
      && found.length === 1 && removed.length === 0;
  })());

// 4) Ghép câu tốc độ theo chủ đề
check('ghép câu tốc độ: câu thuộc đúng chủ đề, điểm thưởng theo tốc độ',
  (() => {
    const q = sentenceRaceMod.makeRaceQuestion(VOCAB, 'gia-dinh', [], rand);
    const fast = sentenceRaceMod.racePoints(3);
    const slow = sentenceRaceMod.racePoints(25);
    const scored = sentenceRaceMod.scoreRace([{ ok: true, seconds: 3 }, { ok: false, seconds: 5 }]);
    return q !== null && VOCAB.find((w) => w.id === q.wordId).topic === 'gia-dinh'
      && sentenceRaceMod.RACE_TOPICS.every((t) => VOCAB.some((w) => w.topic === t))
      && fast > slow && slow === sentenceRaceMod.RACE_BASE_POINTS
      && scored.correct === 1 && scored.total === 2 && scored.points === fast;
  })());

// 5) Luyện viết đoạn văn
check('viết đoạn văn: đề có từ gợi ý thật, kiểm tra đếm từ đã dùng + chấm điểm',
  (() => {
    const ids = new Set(VOCAB.map((w) => w.id));
    const prompt = writingMod.writingPromptById('viet-gia-dinh');
    const chk = writingMod.checkWriting('我家有四口人，爸爸是医生，妈妈是老师。我爱爸爸妈妈。', prompt, VOCAB);
    const s = writingMod.writingScore(chk);
    return writingMod.WRITING_PROMPTS.length === 6
      && writingMod.WRITING_PROMPTS.every((p) => p.wordIds.every((id) => ids.has(id))
        && p.starters.length >= 2 && p.titleVi && p.promptVi)
      && chk.usedCount === 5 && chk.hanziCount > 0 && chk.sentences === 2
      && s.score > 0 && s.score <= 100
      && writingMod.writingGrade(90) === 'great' && writingMod.writingGrade(10) === 'retry';
  })());

// 6) Kiểm tra định kỳ cuối tuần
check('kiểm tra tuần: đủ 4 phần, chấm từng kỹ năng, kỳ hạn 7 ngày, ghi kết quả giữ điểm cao nhất',
  (() => {
    const test = weeklyTestMod.makeWeeklyTest(VOCAB, [], {}, rand);
    const scored = weeklyTestMod.scoreWeeklyTest({
      listening: { correct: 5, total: 5 }, reading: { correct: 5, total: 10 },
      writing: { correct: 5, total: 5 }, speaking: { scoreSum: 150, total: 3 },
    });
    let state = weeklyTestMod.recordWeeklyTest(null, { overall: 60 }, '2026-11-23');
    state = weeklyTestMod.recordWeeklyTest(state, { overall: 80 }, '2026-11-30');
    return test.listening.length === weeklyTestMod.WEEKLY_LISTEN_Q
      && test.reading.length === weeklyTestMod.WEEKLY_READ_Q
      && test.writing.length === weeklyTestMod.WEEKLY_WRITE_Q
      && test.speaking.length === weeklyTestMod.WEEKLY_SPEAK_Q
      && test.writing.every((q) => q.kind === 'fill' || q.kind === 'dict')
      && scored.skills.listening === 100 && scored.skills.reading === 50
      && scored.skills.writing === 100 && scored.skills.speaking === 50
      && scored.overall === 75 && scored.grade === 'good'
      && weeklyTestMod.weeklyTestDue(null, '2026-11-30') === true
      && weeklyTestMod.weeklyTestDue('2026-11-30', '2026-12-06') === false
      && weeklyTestMod.weeklyTestDue('2026-11-30', '2026-12-07') === true
      && state.best === 80 && state.plays === 2 && state.lastDate === '2026-11-30';
  })());

// 7) Lộ trình HSK 1→3 + bài kiểm tra từng cấp
check('HSK: bài kiểm tra đúng cấp, đạt >=80%, lộ trình mở cấp theo % học hoặc qua kiểm tra',
  (() => {
    const t2 = hsk.makeHskTest(VOCAB, 2, hsk.HSK_TEST_QUESTIONS, rand);
    const perfect = hsk.gradeHskTest(t2, t2.map((q) => q.answerId));
    const zero = hsk.gradeHskTest(t2, t2.map(() => 'sai'));
    let tests = hsk.recordHskTest({}, 1, { pct: 90, passed: true });
    tests = hsk.recordHskTest(tests, 1, { pct: 50, passed: false });
    const fresh = hsk.hskPathProgress(VOCAB, {}, {});
    const afterPass = hsk.hskPathProgress(VOCAB, {}, tests);
    return t2.length === hsk.HSK_TEST_QUESTIONS
      && t2.every((q) => hsk.HSK_LEVELS[q.wordId] === 2 && q.options.length === 4)
      && perfect.pct === 100 && perfect.passed === true
      && zero.pct === 0 && zero.passed === false
      && tests[1].best === 90 && tests[1].passed === true && tests[1].plays === 2
      && fresh[0].unlocked === true && fresh[1].unlocked === false && fresh[2].unlocked === false
      && afterPass[1].unlocked === true && afterPass[2].unlocked === false
      && hsk.hskTestPassed(tests, 1) === true && hsk.hskTestPassed(tests, 2) === false;
  })());

// 8) Từ vựng theo ngành nghề
check('từ vựng ngành nghề: 4 nhóm mới (52 từ), đủ nghĩa 5 tiếng + ví dụ chứa chữ Hán của từ',
  (() => {
    const newTopics = ['tham-quan', 'kinh-doanh', 'y-te', 'cong-nghe'];
    const newWords = VOCAB.filter((w) => newTopics.includes(w.topic));
    const perTopic = { 'tham-quan': 10, 'kinh-doanh': 10, 'y-te': 17, 'cong-nghe': 15 };
    return newWords.length === 52
      && newTopics.every((t) => VOCAB.filter((w) => w.topic === t).length === perTopic[t])
      && newWords.every((w) => w.example && w.example.zh.includes(w.hanzi)
        && ['en', 'zh', 'ko', 'ja'].every((l) => {
          const m = i18n.meaningOf(w, l);
          return typeof m === 'string' && m.length > 0;
        }));
  })());

// 9) Thẻ học hai mặt từ sổ tay
check('thẻ sổ tay: thẻ hai mặt từ sổ tay, đố nghĩa cần >=4 mục, chấm đúng',
  (() => {
    const nb = [1, 2, 3, 4, 5].map((i) => ({
      id: 'n' + i, hanzi: '字' + i, pinyin: 'zi', meaning: 'nghĩa ' + i, note: 'ghi chú ' + i,
    }));
    const cards = nbflashMod.notebookFlashcards(nb);
    const quiz = nbflashMod.makeNotebookQuiz(nb, 10, rand);
    const scored = nbflashMod.scoreNotebookQuiz(quiz, quiz.map((q) => q.answerId));
    return cards.length === 5 && cards[0].hanzi === '字1' && cards[0].note === 'ghi chú 1'
      && quiz.length === 5 && quiz.every((q) => q.options.length === 4
        && q.options.some((o) => o.id === q.answerId))
      && nbflashMod.makeNotebookQuiz(nb.slice(0, 3), 10, rand).length === 0
      && scored.pct === 100;
  })());

// 10) Nhắc ôn thông minh theo giờ học quen thuộc
check('nhắc thông minh: ghi giờ học vào nhật ký, đoán giờ quen thuộc, mặc định 19h khi thiếu dữ liệu',
  (() => {
    let act = activityMod.emptyActivity();
    act = activityMod.recordActivity(act, '2026-11-30', { words: 1, hour: 20 });
    act = activityMod.recordActivity(act, '2026-11-30', { answers: 1, hour: 20 });
    act = activityMod.recordActivity(act, '2026-11-30', { answers: 1, hour: 20 });
    act = activityMod.recordActivity(act, '2026-11-29', { answers: 1, hour: 7 });
    const counts = smartHourMod.hourCounts(act);
    return counts[20] === 3 && counts[7] === 1
      && smartHourMod.habitualHour(act) === 20
      && smartHourMod.smartReminderTime(act) === 20
      && smartHourMod.smartReminderTime(activityMod.emptyActivity()) === smartHourMod.SMART_DEFAULT_HOUR
      && smartHourMod.normalizeSmartReminder({ enabled: true }).enabled === true
      && smartHourMod.normalizeSmartReminder(null).enabled === false;
  })());

// 11) Thống kê phát âm theo âm tiết
check('thống kê phát âm: âm tiết yếu nhất lên đầu, theo thanh điệu, từ chứa âm yếu, trần 200 lần',
  (() => {
    const attempts = [{
      wordId: 'xue-xiao', hanzi: '学校', pinyin: 'xué xiào', score: 50,
      syllables: [{ text: 'xue', tone: 2, score: 40 }, { text: 'xiao', tone: 4, score: 80 }],
      date: '2026-11-30',
    }];
    const weak = speakStatsMod.weakestSyllables(attempts, 10);
    const tones2 = speakStatsMod.toneStats(attempts);
    const summary = speakStatsMod.speakingSummary(attempts);
    const weakWords = speakStatsMod.wordsWithWeakSyllables(attempts, VOCAB, 10);
    let list = [];
    for (let i = 0; i < 205; i++) list = speakStatsMod.recordSpeakingAttempt(list, attempts[0]);
    return weak.length === 2 && weak[0].text === 'xue' && weak[0].avgScore === 40 && weak[0].weakCount === 1
      && tones2.find((t) => t.tone === 2).avgScore === 40
      && tones2.find((t) => t.tone === 4).avgScore === 80
      && summary.attempts === 1 && summary.avgScore === 50
      && weakWords.includes('xue-xiao')
      && list.length === speakStatsMod.SPEAK_STATS_MAX;
  })());

// 12) Học nhóm gia đình
check('gia đình: bảng điểm xếp theo điểm tuần, độ chính xác, tổng hợp cả nhà',
  (() => {
    const profiles = [
      { id: null, name: 'Khách', learnedCount: 5, weekScore: 100, streak: 2, totalAnswers: 10, totalCorrect: 8 },
      { id: 'a1', name: 'Bé', learnedCount: 9, weekScore: 50, streak: 1, totalAnswers: 4, totalCorrect: 4 },
    ];
    const board = familyMod.familyLeaderboard(profiles);
    const summary = familyMod.familySummary(profiles);
    return board.length === 2 && board[0].name === 'Khách' && board[0].rank === 1
      && board[0].accuracy === 80 && board[1].accuracy === 100
      && summary.profileCount === 2 && summary.totalLearned === 14
      && summary.totalWeekScore === 150 && summary.leader.name === 'Khách';
  })());

// i18n + Hướng dẫn v1.18 + Premium (9 tính năng vòng 4 mới miễn phí)
check('chuỗi giao diện v1.18 đủ 5 tiếng + Hướng dẫn 15 đủ 5 tiếng + tính năng vòng 4 không khóa Premium',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'learnLongDict', 'learnNews', 'learnGrammarNote', 'learnSentenceRace', 'learnWriting',
    'learnWeeklyTest', 'learnNbFlash', 'learnSpeakStats', 'learnFamily',
    'longDictTitle', 'newsTitle', 'grammarNoteTitle', 'raceTitle', 'writingTitle',
    'weeklyTestTitle', 'nbFlashTitle', 'speakStatsTitle', 'familyTitle',
    'hskPathTitle', 'hskTestStart', 'smartReminderTitle',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)
    && i18n.guideSections(l).some((sec) => sec && typeof sec.title === 'string' && sec.title.startsWith('15.')))
  && ['longdict', 'news', 'grammarnote', 'sentencerace', 'writing', 'weeklytest', 'nbflash', 'speakstats', 'family']
    .every((v) => !premium.PREMIUM_FEATURES.includes(v)));

// ---------- v1.19: chia từ vựng theo cấp HSK 1–5 ----------
check('HSK v1.25: đủ 5327 từ được gắn cấp rõ ràng, phân bổ 228/223/485/583/1308/2500 (đủ HSK 1–6 theo danh sách HSK 2.0; HSK 3/4 thấp hơn chuẩn danh sách vì 1 từ thuộc HSK 5 và 67 từ thuộc HSK 5–6 đã gán lại đúng cấp; đã bổ sung 337 từ HSK 3.0 cấp 1–3), không khóa thừa',
  (() => {
    const ids = new Set(VOCAB.map((w) => w.id));
    const counts = hsk.HSK_LEVEL_LIST.map((l) => hsk.wordsByHsk(VOCAB, l).length);
    return VOCAB.every((w) => w.id in hsk.HSK_LEVELS)
      && Object.keys(hsk.HSK_LEVELS).every((id) => ids.has(id))
      && counts.join(',') === '228,223,485,583,1308,2500'
      && counts.reduce((a, b) => a + b, 0) === 5327;
  })());
check('HSK v1.24: lọc theo cấp cho màn Từ vựng + tiến độ riêng từng cấp',
  (() => {
    const all = hsk.filterByHsk(VOCAB, 'all');
    const l4 = hsk.filterByHsk(VOCAB, 4);
    const l5 = hsk.filterByHsk(VOCAB, 5);
    const prog = hsk.hskProgress(VOCAB, { 'he-tong': true, 'pu-bu': true, 'ni-hao': true });
    return all.length === 5327 && l4.length === 583 && l5.length === 1308
      && l4.every((w) => hsk.hskOf(w) === 4) && l5.every((w) => hsk.hskOf(w) === 5)
      && prog.length === 6 && prog[0].learned === 0 && prog[3].learned === 1 && prog[4].learned === 1 && prog[5].learned === 1
      && prog[3].pct === Math.round((1 / 583) * 100);
  })());
check('HSK v1.19: bài kiểm tra + lộ trình chạy được ở cấp 4 và 5',
  (() => {
    const t4 = hsk.makeHskTest(VOCAB, 4, hsk.HSK_TEST_QUESTIONS, rand);
    const t5 = hsk.makeHskTest(VOCAB, 5, hsk.HSK_TEST_QUESTIONS, rand);
    const path5 = hsk.hskPathProgress(VOCAB, {}, {});
    return t4.length === hsk.HSK_TEST_QUESTIONS && t4.every((q) => hsk.HSK_LEVELS[q.wordId] === 4)
      && t5.length === hsk.HSK_TEST_QUESTIONS && t5.every((q) => hsk.HSK_LEVELS[q.wordId] === 5)
      && path5.length === 6 && path5[4].unlocked === false;
  })());
check('chuỗi giao diện v1.19 đủ 5 tiếng + Hướng dẫn 16 đủ 5 tiếng',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'hskFilterAll', 'hskProgressLine', 'hskQuizLevel', 'hskLevelLabel',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)
    && i18n.guideSections(l).some((sec) => sec && typeof sec.title === 'string' && sec.title.startsWith('16.'))));

// ---------- v1.23: Tạo truyện của tôi · Thẻ chữ & logic chữ · Vòng học 4 phần ----------
check('Story Builder v1.23: thêm/bỏ/đổi chỗ chữ + kiểm tra tối thiểu + văn bản truyện nối đúng',
  (() => {
    const byId = {};
    VOCAB.forEach((w) => { byId[w.id] = w; });
    let s = storybuilder.emptyStory();
    s = storybuilder.addWord(s, 'ni-hao');
    s = storybuilder.addWord(s, 'wo');
    s = storybuilder.addWord(s, 'xue-xi');
    const shortOk = storybuilder.validateStory(storybuilder.addWord(storybuilder.emptyStory(), 'wo')).ok === false;
    const okNow = storybuilder.validateStory(s).ok === true;
    const moved = storybuilder.moveWord(s, 2, -1);
    const removed = storybuilder.removeWordAt(moved, 0);
    const txt = storybuilder.storyText(s, byId);
    return shortOk && okNow
      && moved.wordIds.join(',') === 'ni-hao,xue-xi,wo'
      && removed.wordIds.join(',') === 'xue-xi,wo'
      && txt.zh === '你好我学习'
      && txt.pinyin === 'nǐ hǎo wǒ xué xí'
      && txt.gloss.split(' · ').length === 3
      && storybuilder.moveWord(s, 0, -1).wordIds.join(',') === s.wordIds.join(',');
  })());
check('Story Builder v1.23: lưu truyện cấp id + cập nhật tại chỗ + trần 50 + xóa + chuẩn hóa dữ liệu hỏng',
  (() => {
    let seq = 0;
    const gen = () => 'test-' + (++seq);
    let list = [];
    const s1 = Object.assign(storybuilder.emptyStory(), { title: 'Truyện 1', wordIds: ['wo', 'qu', 'xue-xiao'] });
    list = storybuilder.saveStory(list, s1, '2026-11-30T00:00:00.000Z', gen);
    const id1 = list[0].id;
    list = storybuilder.saveStory(list, Object.assign({}, list[0], { title: 'Truyện 1 sửa' }), '2026-11-30T01:00:00.000Z', gen);
    const updatedOk = list.length === 1 && list[0].id === id1 && list[0].title === 'Truyện 1 sửa'
      && list[0].createdAt === '2026-11-30T00:00:00.000Z' && list[0].updatedAt === '2026-11-30T01:00:00.000Z';
    let big = [];
    for (let i = 0; i < 55; i++) {
      big = storybuilder.saveStory(big, Object.assign(storybuilder.emptyStory(), { wordIds: ['wo', 'qu', 'xue-xiao'] }), '2026-11-30T00:00:00.000Z', gen);
    }
    const norm = storybuilder.normalizeStories([null, { id: 5 }, { id: 'a', title: 9, wordIds: ['wo', 7, 'qu'] }, 'x']);
    return updatedOk
      && big.length === storybuilder.STORY_MAX_SAVED
      && storybuilder.deleteStory(list, id1).length === 0
      && norm.length === 1 && norm[0].id === 'a' && norm[0].title === '' && norm[0].wordIds.join(',') === 'wo,qu';
  })());
check('Story Builder v1.23: truyện mẫu chỉ dùng từ có thật + gợi ý ưu tiên từ đã học',
  (() => {
    const ids = new Set(VOCAB.map((w) => w.id));
    const startersOk = storybuilder.STORY_STARTERS.length >= 3
      && storybuilder.STORY_STARTERS.every((st) => st.wordIds.length >= storybuilder.STORY_MIN_WORDS
        && st.wordIds.every((id) => ids.has(id)) && st.titleVi && st.titleEn);
    const sug = storybuilder.suggestWords(VOCAB, { 'ni-hao': true, wo: true, 'xue-xi': true }, 3, rand);
    return startersOk && sug.length === 3 && sug.every((w) => ['ni-hao', 'wo', 'xue-xi'].includes(w.id));
  })());
check('Thẻ chữ v1.23: logic của chữ lấy đúng gạch/chữ ghép/chữ phức tạp + dòng giải thích Việt/Anh',
  (() => {
    const niHao = VOCAB.find((w) => w.id === 'ni-hao');
    const xieXie = VOCAB.find((w) => w.id === 'xie-xie');
    const logic1 = charcard.charLogicForWord(niHao);
    const logic2 = charcard.charLogicForWord(xieXie);
    const linesVi = charcard.logicLines(niHao, 'vi');
    const linesEn = charcard.logicLines(niHao, 'en');
    const parts = charcard.advancedParts(xieXie, 'vi');
    return logic1.hasLogic && logic1.compound && logic1.compound.hanzi === '好'
      && logic1.blocks.some((b) => b.id === 'nu')
      && logic2.advanced && logic2.advanced.char === '谢'
      && charcard.advancedStructure(xieXie) === 'left-right'
      && parts.length === 3 && parts[0].char === '言'
      && linesVi.length >= 2 && linesVi[0].includes('好') === false && linesVi[0].includes('女')
      && linesEn.length === linesVi.length && linesEn[0] !== linesVi[0]
      && charcard.charLogicForWord(null).hasLogic === false;
  })());
check('Thẻ chữ v1.23: bộ thẻ theo từ đã học / theo chủ đề / toàn bộ + từ đến hạn ôn xếp trước',
  (() => {
    const learnedDeck = charcard.cardDeck(VOCAB, { 'ni-hao': true, wo: true }, 'learned');
    const emptyLearnedDeck = charcard.cardDeck(VOCAB, {}, 'learned');
    const topicDeck = charcard.cardDeck(VOCAB, {}, 'chao-hoi');
    const srsMap = {
      'ni-hao': { reps: 2, interval: 3, ease: 2.5, due: '2026-12-05', lapses: 0 },
      wo: { reps: 1, interval: 1, ease: 2.5, due: '2026-11-29', lapses: 0 },
    };
    const dueFirst = charcard.cardDeck(VOCAB, { 'ni-hao': true, wo: true }, 'learned', srsMap, '2026-11-30');
    return learnedDeck.length === 2
      && emptyLearnedDeck.length === VOCAB.length
      && topicDeck.length > 0 && topicDeck.every((w) => w.topic === 'chao-hoi')
      && dueFirst.length === 2 && dueFirst[0].id === 'wo' && dueFirst[1].id === 'ni-hao';
  })());
check('Vòng học 4 phần v1.23 (SRS là cốt lõi): từ đến hạn ôn trước, ôn xong mới học mới + chấm SRS theo kết quả',
  (() => {
    const today = '2026-11-30';
    const learnedMap = {};
    VOCAB.slice(0, 100).forEach((w) => { learnedMap[w.id] = true; });
    const srsMap = {};
    VOCAB.slice(0, 100).forEach((w, i) => {
      srsMap[w.id] = { reps: 1, interval: 1, ease: 2.5, due: i < 3 ? '2026-11-29' : '2026-12-10', lapses: 0 };
    });
    const dueIds = VOCAB.slice(0, 3).map((w) => w.id);
    const f = flow.buildFlow(VOCAB, learnedMap, srsMap, today, 5, rand);
    const firstThree = f.words.slice(0, 3).map((w) => w.id).sort().join(',');
    const g = flow.gradeFlow(4, 5, [80, 90, 100]);
    return f.words.length === 5
      && firstThree === dueIds.slice().sort().join(',')
      && f.words.slice(3).every((w) => !learnedMap[w.id])
      && f.dueWordIds.length === 3 && f.dueWordIds.every((id) => dueIds.includes(id))
      && f.quiz.length === 5
      && f.quiz.every((q) => q.options.length === 4 && q.options.some((o) => o.id === q.answerId))
      && flow.nextPhase('learn') === 'review' && flow.nextPhase('review') === 'quiz'
      && flow.nextPhase('quiz') === 'speak' && flow.nextPhase('speak') === null
      && flow.phaseNumber('quiz') === 3 && flow.phaseNumber('la') === 0
      && g.quizPct === 80 && g.avgSpeak === 90 && g.grade === 'great'
      && flow.gradeFlow(1, 5, []).grade === 'retry'
      && flow.flowWordGrade(false, 100) === 'again'
      && flow.flowWordGrade(true, 30) === 'hard'
      && flow.flowWordGrade(true, 80) === 'easy'
      && flow.flowWordGrade(true, undefined) === 'easy';
  })());
check('chuỗi giao diện v1.23 đủ 5 tiếng + Hướng dẫn 18 đủ 5 tiếng + 3 tính năng mới không khóa Premium',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'learnFlow', 'learnCharCard', 'learnStoryBuilder',
    'sbTitle', 'sbWordBank', 'sbYourStory', 'sbSave', 'sbMyStories', 'sbListenStory',
    'ccTitle', 'ccLogicTitle', 'ccSpeakTitle', 'ccRecord', 'ccScore',
    'flowTitle', 'flowPhaseLearn', 'flowPhaseReview', 'flowPhaseQuiz', 'flowPhaseSpeak', 'flowDoneTitle',
    'flowDueBadge', 'flowDueLine',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)
    && i18n.guideSections(l).some((sec) => sec && typeof sec.title === 'string' && sec.title.startsWith('18.')))
  && ['storybuilder', 'charcard', 'flow'].every((v) => !premium.PREMIUM_FEATURES.includes(v)));

// ---------- v1.24: 36 tính năng + lộ trình từ số 0 ----------
const tutorMod = await loadAsEsm('src/data/tutor.js', 'tutor.mjs', [
  ["from './vocab'", "from './vocab.mjs'"],
  ["from './grammar'", "from './grammar.mjs'"],
]);
const importMod = await loadAsEsm('src/data/importcards.js', 'importcards.mjs');
const worksheetMod = await loadAsEsm('src/data/worksheet.js', 'worksheet.mjs');
const lifeMod = await loadAsEsm('src/data/lifegame.js', 'lifegame.mjs');
const longMod = await loadAsEsm('src/data/longstories.js', 'longstories.mjs');
const comicMod = await loadAsEsm('src/data/comic.js', 'comic.mjs');
const readersMod = await loadAsEsm('src/data/readers.js', 'readers.mjs', [
  ["from './vocab'", "from './vocab.mjs'"],
]);
const fillwordMod = await loadAsEsm('src/data/fillword.js', 'fillword.mjs', [
  ["from './vocab'", "from './vocab.mjs'"],
  ["from './stories'", "from './stories.mjs'"],
  ["from './dialogs'", "from './dialogs.mjs'"],
  ["from './comic'", "from './comic.mjs'"],
  ["from './typing'", "from './typing.mjs'"],
]);
const nodepathMod = await loadAsEsm('src/data/nodepath.js', 'nodepath.mjs');
const startMod = await loadAsEsm('src/data/startpath.js', 'startpath.mjs');
const syncMod = await loadAsEsm('src/data/sync.js', 'sync.mjs');

check('gia sư v1.24: hỏi nghĩa/chữ/ngữ pháp trả đúng từ dữ liệu app, không có thì báo không tìm thấy', (() => {
  const r1 = tutorMod.askTutor('学习');
  const r2 = tutorMod.askTutor('cảm ơn');
  const r3 = tutorMod.askTutor('是');
  const r4 = tutorMod.askTutor('xyzzy-khong-co');
  return r1.words.some((w) => w.hanzi === '学习') && r2.found && r3.grammar.length > 0
    && r4.found === false && tutorMod.tutorAnswerText(r4, 'vi').length > 0;
})());
check('nhập thẻ v1.24: phân tích TSV/CSV/gạch, bỏ trùng + bỏ tiêu đề, chuyển thành thẻ sổ tay', (() => {
  const text = '学习\txué xí\thọc tập\n谢谢\txiè xie\tcảm ơn\n朋友 - bạn bè\n学习\txué xí\ttrùng\nfront\tback';
  const parsed = importMod.parseImportText(text);
  const nb = importMod.importedToNotebook(parsed.cards, [{ hanzi: '谢谢' }]);
  return parsed.cards.length === 3 && parsed.cards[0].pinyin === 'xué xí'
    && parsed.cards[2].meaning === 'bạn bè' && nb.length === 2 && nb[0].imported === true;
})());
check('phiếu in v1.24: sinh văn bản + HTML có chữ mẫu và ô luyện, chọn chữ đã học trước', (() => {
  const words = VOCAB.slice(0, 3);
  const txt = worksheetMod.buildWorksheetText(words);
  const html = worksheetMod.buildWorksheetHtml(words);
  const picked = worksheetMod.pickWorksheetWords(VOCAB, { [VOCAB[5].id]: true }, 3);
  return txt.includes(words[0].hanzi) && html.includes('cell') && html.includes(words[1].hanzi)
    && picked[0].id === VOCAB[5].id;
})());
check('in phiếu v1.25: module in nạp phòng thủ, môi trường test không có module gốc nên báo không khả dụng', await (async () => {
  const printMod = await loadAsEsm('src/print.js', 'print.mjs');
  const res = await printMod.printHtml('<p>x</p>');
  return printMod.printAvailable() === false && res.ok === false && res.reason === 'unavailable';
})());
check('trò chơi đời sống v1.24: 3 bối cảnh, mỗi bước 4 lựa chọn 1 đúng, chấm đúng, từ nối có trong từ vựng', (() => {
  const vocabIds = new Set(VOCAB.map((w) => w.id));
  const scene = lifeMod.LIFE_SCENES[0];
  const allRight = scene.steps.map((s) => s.options.findIndex((o) => o.ok));
  const score = lifeMod.scoreLifeScene(scene, allRight);
  return lifeMod.LIFE_SCENES.length === 3
    && lifeMod.LIFE_SCENES.every((s) => s.steps.every((st) => st.options.length === 4 && st.options.filter((o) => o.ok).length === 1))
    && score.correct === scene.steps.length && score.pct === 100
    && lifeMod.LIFE_SCENES.every((s) => lifeMod.lifeSceneWordIds(s).every((id) => vocabIds.has(id)));
})());
check('truyện dài v1.24: đủ cấp HSK 1–4, chấm đọc hiểu đúng, truyện nhiều chương mở khóa theo tiến độ', (() => {
  const levels = longMod.LONG_STORIES.map((s) => s.hsk).sort();
  const story = longMod.LONG_STORIES[0];
  const score = longMod.scoreLongStory(story, story.questions.map((q) => q.answer));
  let prog = { readChapters: 0 };
  const lockedBefore = longMod.chapterUnlocked(prog, 1);
  prog = longMod.recordChapterRead(prog, 0);
  return levels.join(',') === '1,2,3,4' && score.pct === 100
    && longMod.CHAPTER_STORY.chapters.length === 3
    && lockedBefore === false && longMod.chapterUnlocked(prog, 1) === true;
})());
check('truyện tranh v1.34: 7 truyện HSK 1–4, mỗi khung có chữ + dịch + người nói, từ nối + quiz có trong từ vựng', (() => {
  const vocabIds = new Set(VOCAB.map((w) => w.id));
  return comicMod.COMICS.length >= 7
    && [1, 2, 3, 4].every((h) => comicMod.comicsByHsk(h).length >= 1)
    && comicMod.COMICS.every((c) => c.hsk >= 1 && c.hsk <= 4 && c.titleZh && c.cover && c.cover.color && c.cover.icon)
    && comicMod.COMICS.every((c) => c.panels.length >= 4 && c.panels.every((p) => p.zh && p.pinyin && p.vi && p.en && p.icon && p.speaker))
    && comicMod.COMICS.every((c) => comicMod.comicWordIds(c).every((id) => vocabIds.has(id)))
    && comicMod.COMICS.every((c) => {
      const q = comicMod.comicQuiz(c);
      return q && q.blankZh.includes('＿＿') && q.optionsWordIds.length === 4
        && q.optionsWordIds.includes(q.answerWordId)
        && q.optionsWordIds.every((id) => vocabIds.has(id))
        && comicMod.checkComicQuiz(c, q.answerWordId) === true
        && comicMod.checkComicQuiz(c, 'khong-ton-tai') === false;
    });
})());
check('truyện phân cấp v1.34: 9 bộ đủ HSK 1–6, đoạn + câu hỏi đầy đủ, tách từ khớp từ vựng', (() => {
  const series = readersMod.READER_SERIES;
  const hsks = new Set(series.map((s) => s.hsk));
  return series.length >= 9
    && [1, 2, 3, 4, 5, 6].every((h) => hsks.has(h))
    && series.every((s) => s.titleZh && s.titleVi && s.titleEn && s.cover && s.cover.color && s.cover.icon && s.cover.hanzi)
    && series.every((s) => s.parts.length >= 1 && s.parts.every((p) => p.paragraphs.length >= 3
      && p.paragraphs.every((pa) => pa.zh && pa.pinyin && pa.vi && pa.en)
      && p.questions.length >= 2
      && p.questions.every((q) => q.qVi && q.qEn && q.optionsVi.length === 3 && q.optionsEn.length === 3 && q.answer >= 0 && q.answer <= 2)))
    && series.every((s) => s.parts.every((p) => readersMod.partWords(p).length >= 5))
    && readersMod.segmentText('我去学校。').some((seg) => seg.word && seg.word.hanzi === '学校')
    && readersMod.scorePartQuestions(series[0].parts[0], series[0].parts[0].questions.map((q) => q.answer)).pct === 100;
})());
check('truyện phân cấp v1.34: tiến độ đọc, khóa phần sau, đọc tiếp đúng phần kế', (() => {
  const s0 = readersMod.READER_SERIES[0];
  let prog = readersMod.emptyReaderProgress();
  const before = readersMod.partUnlocked(prog, s0, 1) === false && readersMod.continueReading(prog) === null;
  prog = readersMod.recordPartRead(prog, s0.id, s0.parts[0].id);
  const cont = readersMod.continueReading(prog);
  const sp = readersMod.seriesProgress(prog, s0);
  return before
    && readersMod.isPartRead(prog, s0.id, s0.parts[0].id) === true
    && readersMod.partUnlocked(prog, s0, 1) === true
    && readersMod.partUnlocked(prog, s0, 2) === false
    && cont && cont.seriesId === s0.id && cont.partIndex === 1
    && sp.read === 1 && sp.total === s0.parts.length && sp.done === false
    && readersMod.featuredReader() && readersMod.popularReaders().length >= 3
    && readersMod.topicReaders().length >= 4 && readersMod.readersByHsk(6).length >= 1;
})());
check('nhập từ bị thiếu v1.34: kho câu đủ lớn, phiên 8 câu hợp lệ, chấm chọn + gõ đúng', (() => {
  let seed = 7;
  const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const session = fillwordMod.makeFillWordSession(8, rand);
  const q0 = session[0];
  return fillwordMod.FILLWORD_POOL.length >= 50
    && session.length === 8
    && session.every((q) => q.options.length === 4 && q.options[q.answerIndex].wordId === q.answerWordId
      && q.blankZh.includes(fillwordMod.BLANK) && q.zh.includes(q.answerHanzi) && !q.blankZh.includes(q.answerHanzi))
    && fillwordMod.checkFillWordChoice(q0, q0.answerWordId) === true
    && fillwordMod.checkFillWordChoice(q0, 'khong-ton-tai') === false
    && fillwordMod.checkFillWordTyping(q0, q0.answerHanzi) === true
    && fillwordMod.checkFillWordTyping(q0, q0.answerPinyin) === true
    && fillwordMod.scoreFillWord(session, session.map((q) => q.answerWordId)).pct === 100;
})());
check('lộ trình nút bài học v1.34: nút theo chủ đề, xong 80% mở nút kế, nút hiện tại đúng', (() => {
  const learned = {};
  VOCAB.filter((w) => w.topic === 'chao-hoi').forEach((w) => { learned[w.id] = true; });
  const nodes = nodepathMod.buildNodes(path.LEVELS, VOCAB, learned, vocab.TOPICS);
  const cur = nodepathMod.currentNode(nodes);
  const sum = nodepathMod.nodeSummary(nodes);
  return nodes.length >= 400
    && nodes[0].topicId === 'chao-hoi' && nodes[0].state === 'done' && nodes[0].pct === 1
    && nodes[1].topicId === 'so-dem' && nodes[1].state === 'current'
    && nodes[2].state === 'locked'
    && cur && cur.topicId === 'so-dem' && sum.done === 1 && sum.total === nodes.length
    && nodes.every((n) => n.name && n.words.length === n.total);
})());
check('chuỗi giao diện v1.34 đủ 5 tiếng + tính năng mới không khóa Premium',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'tabPractice', 'tabStories', 'tabDialog', 'tabMe',
    'learnNodePath', 'learnNodePathDesc', 'learnReaders', 'learnReadersDesc',
    'learnFillWord', 'learnFillWordDesc', 'learnQuiz', 'learnQuizDesc',
    'learnWords', 'learnWordsDesc', 'learnGuide', 'learnGuideDesc',
    'practiceTitle', 'practiceIntro',
    'readerTitle', 'readerIntro', 'readerContinue', 'readerContinueBtn', 'readerStartHere',
    'readerPopularSeries', 'readerPopularTopics', 'readerAllStories', 'readerAll', 'readerEmpty',
    'readerParts', 'readerDone', 'readerTranslation', 'readerAnswerQuestions', 'readerQuestions',
    'readerSeeScore', 'readerGreat', 'readerTryAgain', 'readerNextPart', 'readerBackToSeries',
    'fillWordTitle', 'fillWordIntro', 'fillWordMode', 'fillWordModeChoice', 'fillWordModeChoiceDesc',
    'fillWordModeTyping', 'fillWordModeTypingDesc', 'fillWordStart', 'fillWordCounter',
    'fillWordTypeHere', 'fillWordCheck', 'fillWordCorrect', 'fillWordWrong', 'fillWordNext',
    'fillWordFinish', 'fillWordAgain',
    'nodePathTitle', 'nodePathIntro', 'nodeStreak', 'nodeCoins', 'nodeLevel', 'nodeDone',
    'nodeCurrent', 'nodeWords', 'nodeMore',
    'comicReadAll', 'comicReadStep', 'comicStepCounter', 'comicPrev', 'comicNext', 'comicQuizTitle',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0))
  && ['fillword', 'nodepath', 'readers', 'quiz', 'words', 'guide'].every((v) => !premium.PREMIUM_FEATURES.includes(v)));

check('lộ trình từ số 0 v1.24: 7 chặng theo thứ tự, tiến độ tính theo HSK, chặng kế tiếp đúng', (() => {
  const prog = startMod.startPathProgress({ 1: 150, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 }, { 1: 150, 2: 150, 3: 300, 4: 650, 5: 19, 6: 2500 });
  const next = startMod.nextStartStage(prog);
  return prog.length === 7 && prog[0].id === 'pinyin' && prog[6].id === 'chuyen-sau'
    && prog[1].pct === 100 && next && next.id === 'hsk-2-3' && startMod.START_TIPS.length >= 3;
})());
check('đồng bộ v1.24: cấu trúc sẵn, chưa sẵn sàng khi chưa có nhà cung cấp, gộp gói lấy mới nhất', (() => {
  const st = syncMod.defaultSyncState();
  const a = syncMod.buildSyncPayload({ learned: { x: 1 } }, '2026-11-30T10:00:00Z');
  const b = syncMod.buildSyncPayload({ learned: { y: 2 }, srs: {} }, '2026-11-30T11:00:00Z');
  const merged = syncMod.mergeSyncPayloads(a, b);
  return syncMod.syncReady(st) === false && syncMod.syncReady({ provider: 'supabase', enabled: true }) === true
    && merged.updatedAt === '2026-11-30T11:00:00Z' && merged.data.learned.x === 1 && merged.data.learned.y === 2;
})());
check('đồng bộ v1.25: cấu hình + yêu cầu Supabase + quyết định hướng + khóa người dùng', (() => {
  const cfg = { provider: 'supabase', url: 'https://abc.supabase.co/', anonKey: 'anon-key-1234567890', enabled: true };
  const okCfg = syncMod.validateSyncConfig(cfg);
  const badCfg = syncMod.validateSyncConfig({ provider: 'supabase', url: '', anonKey: '' });
  const push = syncMod.buildPushRequest(cfg, 'bui', syncMod.buildSyncPayload({ learned: {} }, '2026-11-30T12:00:00Z'));
  const pull = syncMod.buildPullRequest(cfg, 'bui');
  const parsed = syncMod.parsePullResponse([{ payload: { version: 1, updatedAt: '2026-11-30T12:00:00Z', data: { learned: { a: true } } }, updated_at: '2026-11-30T12:00:00Z' }]);
  const local = syncMod.buildSyncPayload({}, '2026-11-30T10:00:00Z');
  const remote = syncMod.buildSyncPayload({}, '2026-11-30T11:00:00Z');
  return okCfg.ok === true && badCfg.ok === false && badCfg.missing.includes('url') && badCfg.missing.includes('anonKey')
    && push.method === 'POST' && push.url === 'https://abc.supabase.co/rest/v1/sync_data'
    && push.headers.apikey === 'anon-key-1234567890' && push.headers.Prefer.includes('merge-duplicates')
    && pull.method === 'GET' && pull.url.includes('user_key=eq.bui')
    && parsed.data.learned.a === true && syncMod.parsePullResponse([]) === null
    && syncMod.syncDecision(local, null) === 'push' && syncMod.syncDecision(null, remote) === 'pull'
    && syncMod.syncDecision(local, remote) === 'merge' && syncMod.syncDecision(local, local) === 'none'
    && syncMod.makeUserKey({ username: 'Bui' }) === 'bui' && syncMod.makeUserKey(null) === 'guest'
    && syncMod.makeDeviceId(() => 0.5).startsWith('dev-');
})());
check('thi thử có giờ v1.24: giới hạn giờ theo số câu + định dạng đồng hồ', (() => {
  const examT = exam.makeTimedExam(VOCAB.slice(0, 40), 20, rand);
  return examT.questions.length === 20 && examT.timeLimitSec === 20 * exam.EXAM_SECONDS_PER_QUESTION
    && exam.formatExamClock(65) === '01:05' && exam.formatExamClock(0) === '00:00';
})());
check('từ điển theo nét/bộ thủ v1.24: lọc chữ theo số nét, tìm từ theo bộ thủ, danh sách bộ thủ không trùng', (() => {
  const range = dictionaryMod.strokeCountRange();
  const byStroke = dictionaryMod.charsByStrokeCount(1);
  const byRadical = dictionaryMod.wordsByRadical(VOCAB, '女');
  const choices = dictionaryMod.radicalChoices();
  return range.min === 1 && byStroke.length >= 1 && byStroke.every((c) => c.strokes.length === 1)
    && byRadical.length >= 1 && byRadical.every((w) => w.hanzi.includes('女'))
    && new Set(choices.map((c) => c.char)).size === choices.length;
})());
check('gõ Pinyin chọn chữ v1.24: câu hỏi có 4 lựa chọn chữ Hán, đáp án đúng, chấm đúng', (() => {
  const session = typingMod.makeHanziChoiceSession(VOCAB.slice(0, 60), 5, rand);
  const score = typingMod.scoreHanziChoice(session, session.map((q) => q.answerId));
  return session.length === 5 && session.every((q) => q.options.length === 4 && q.options.some((o) => o.id === q.answerId))
    && score.pct === 100;
})());
check('chấm thứ tự nét v1.24: vẽ đúng thứ tự được điểm cao, vẽ ngược thứ tự điểm thấp hơn', (() => {
  const c = strokes.STROKE_CHARS.find((x) => x.strokes.length >= 2);
  const right = c.strokes.map((d) => handwritingMod.parsePathPoints(d));
  const reversed = right.slice().reverse();
  const sRight = handwritingMod.strokeOrderScore(c, right);
  const sRev = handwritingMod.strokeOrderScore(c, reversed);
  return sRight.score === 100 && sRev.score < sRight.score;
})());
check('báo cáo kiểm tra cuối tuần v1.24: xu hướng + kỹ năng yếu nhất + điểm trung bình', (() => {
  const h = [
    { overall: 60, skills: { listening: 50, reading: 70, writing: 60, speaking: 60 } },
    { overall: 75, skills: { listening: 55, reading: 85, writing: 80, speaking: 80 } },
  ];
  const rep = weeklyTestMod.weeklyTestReport(h);
  return rep.count === 2 && rep.trend === 15 && rep.weakest === 'listening' && rep.average === 68;
})());
check('ASR v1.28: đã gỡ module ASR native khỏi APK (crash khởi động), asrAvailable=false + còn ghi chú 2 tiếng', (() =>
  speakingMod.asrAvailable() === false && speakingMod.ASR_NOTE_VI.length > 0 && speakingMod.ASR_NOTE_EN.length > 0)());
check('chấm ASR theo transcript: khớp hẳn 100, đúng một phần theo Dice, rỗng 0', (() => {
  const exact = speakingMod.scoreTranscript('你好', '你好。');
  const half = speakingMod.scoreTranscript('学习中文', '学习');
  const none = speakingMod.scoreTranscript('你好', '谢谢');
  const empty = speakingMod.scoreTranscript('你好', '');
  const punct = speakingMod.scoreTranscript('我去学校', '我去学校！');
  return exact.score === 100 && exact.exact === true
    && half.score > 0 && half.score < 100 && half.matched === 2
    && none.score === 0 && empty.score === 0
    && punct.score === 100
    && speakingMod.normalizeTranscript('你 好！') === '你好';
})());
check('đấu trí nhớ 2 người v1.24: đúng cặp đi tiếp + ghi điểm, sai chuyển lượt, thắng khi hết cặp', (() => {
  let s = extraMod.newDuel2PState();
  s = extraMod.duel2PTurn(s, true, 'a');
  const afterHit = s.turn === 0 && s.scores[0] === 1;
  s = extraMod.duel2PTurn(s, false);
  const afterMiss = s.turn === 1;
  s = extraMod.duel2PTurn(s, true, 'b');
  const winner = extraMod.duel2PWinner(s, 2);
  return afterHit && afterMiss && winner === 'draw';
})());
check('phòng học nhóm v1.24: tạo phòng, tham gia không trùng, ghi điểm, xếp hạng đúng', (() => {
  let room = familyMod.makeGroupRoom('abc123', 'An');
  room = familyMod.joinGroupRoom(room, 'Bình');
  room = familyMod.joinGroupRoom(room, 'Bình');
  room = familyMod.recordGroupScore(room, 'Bình', 9);
  room = familyMod.recordGroupScore(room, 'An', 7);
  const board = familyMod.groupRoomLeaderboard(room);
  return room.code === 'ABC123' && room.members.length === 2 && board[0].name === 'Bình' && board[0].rank === 1;
})());
check('tin ngắn theo cấp v1.24: mọi bài có cấp HSK, lọc theo cấp đúng', (() =>
  newsMod.NEWS_ARTICLES.every((a) => a.hsk >= 1 && a.hsk <= 4)
  && newsMod.newsByHsk('all').length === newsMod.NEWS_ARTICLES.length
  && newsMod.newsByHsk(1).length >= 1 && newsMod.newsByHsk(1).every((a) => a.hsk === 1))());
check('chuỗi giao diện v1.24 đủ 5 tiếng + Hướng dẫn 19 đủ 5 tiếng + tính năng mới không khóa Premium',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'learnStartPath', 'learnStartPathDesc', 'learnTutor', 'learnTutorDesc',
    'learnLifeGame', 'learnLifeGameDesc', 'learnLongStory', 'learnLongStoryDesc',
    'learnComic', 'learnComicDesc', 'learnWorksheet', 'learnWorksheetDesc',
    'learnImport', 'learnImportDesc',
    'tutorTitle', 'tutorIntro', 'tutorPlaceholder', 'tutorAsk', 'tutorNone',
    'importTitle', 'importIntro', 'importPlaceholder', 'importPreview', 'importFound',
    'importMore', 'importSave', 'importSaved',
    'worksheetTitle', 'worksheetIntro', 'worksheetCount', 'worksheetShare', 'worksheetNote',
    'lifeTitle', 'lifeIntro', 'lifeSteps', 'lifeProgress', 'lifePick', 'lifeScore', 'lifeAgain',
    'longTitle', 'longIntro', 'longChapterDone', 'longQuestions', 'longGrade', 'longScore',
    'longRead', 'longUnread', 'longLocked', 'longByHsk',
    'comicTitle', 'comicIntro', 'comicPanels', 'comicDone',
    'startTitle', 'startIntro', 'startNext', 'startTips',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)
    && i18n.guideSections(l).some((sec) => sec && typeof sec.title === 'string' && sec.title.startsWith('19.')))
  && ['tutor', 'importcards', 'worksheet', 'lifegame', 'longstory', 'comic', 'startpath'].every((v) => !premium.PREMIUM_FEATURES.includes(v)));

// --- Tự cập nhật OTA v1.27: version khớp app.json, updates.js an toàn ngoài thiết bị, chuỗi 5 tiếng ---
const versionMod = await loadAsEsm('src/version.js', 'version.mjs');
const updatesMod = await loadAsEsm('src/updates.js', 'updates.mjs', [
  ["from './version'", "from './version.mjs'"],
]);
check('tự cập nhật v1.27: APP_VERSION khớp version trong app.json + package.json', (() => {
  const appJson = JSON.parse(readFileSync(join(root, 'app.json'), 'utf8'));
  const pkgJson = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  return versionMod.APP_VERSION === appJson.expo.version
    && versionMod.APP_VERSION === pkgJson.version
    && appJson.expo.updates.url === 'https://u.expo.dev/' + appJson.expo.extra.eas.projectId
    && appJson.expo.runtimeVersion.policy === 'appVersion';
})());
check('tự cập nhật v1.27: ngoài thiết bị (node) checkForUpdate trả unavailable, không ném lỗi', await (async () => {
  const res = await updatesMod.checkForUpdate();
  const info = await updatesMod.getUpdateInfo();
  return res.ok === false && res.reason === 'unavailable'
    && info.version === versionMod.APP_VERSION && info.available === false;
})());
check('tự cập nhật v1.27: chuỗi trạng thái cập nhật đủ 5 tiếng',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'updateTitle', 'updateCheck', 'updateAvailable', 'updateNone', 'updateApplying', 'updateNote',
    'updateVersionLine', 'updateChannelLine', 'updateChecking', 'updateDisabled', 'updateUnavailable', 'updateError',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)));

// --- Nhật ký khởi động v1.29 (điều tra crash mở app lần 3) ---
const bootlogMod = await loadAsEsm('src/bootlog.js', 'bootlog.mjs');
check('nhật ký khởi động v1.29: appendEntry giữ tối đa 60 dòng cuối', (() => {
  let list = [];
  for (let i = 0; i < 70; i++) list = bootlogMod.appendEntry(list, 'e' + i);
  return list.length === 60 && list[0] === 'e10' && list[59] === 'e69'
    && bootlogMod.appendEntry(null, 'x').length === 1;
})());
check('nhật ký khởi động v1.29: formatEntry + ghi/đọc/xóa an toàn ngoài thiết bị', await (async () => {
  bootlogMod.bootCheckpoint('test-boot');
  bootlogMod.logCrash('test-crash', new Error('loi thu'));
  await new Promise((r) => setTimeout(r, 30));
  const boot = await bootlogMod.loadBootLog();
  const crash = await bootlogMod.loadCrashLog();
  const ok = bootlogMod.formatEntry('boot', 'abc', 'T') === 'T [boot] abc'
    && boot.some((l) => l.includes('[boot] test-boot'))
    && crash.some((l) => l.includes('[test-crash] loi thu'));
  await bootlogMod.clearLogs();
  const after = await bootlogMod.loadBootLog();
  return ok && after.length === 0;
})());
check('nhật ký khởi động v1.29: chuỗi nhật ký đủ 5 tiếng',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'bootLogTitle', 'bootLogHint', 'crashLogTitle', 'bootLogReload', 'bootLogClear',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)));

// ---- v1.32: XP + cấp linh vật + nhiệm vụ ngày ----
const xpMod = await loadAsEsm('src/data/xp.js', 'xp.mjs');
const idiomsMod = await loadAsEsm('src/data/idioms.js', 'idioms.mjs');
const dailyMod = await loadAsEsm('src/data/dailyword.js', 'dailyword.mjs', [
  ["from './hsk'", "from './hsk.mjs'"],
  ["from './idioms'", "from './idioms.mjs'"],
]);
check('xp v1.32: đường cong cấp độ (cấp 2 = 100 XP, cấp 5 = 1000 XP)',
  xpMod.xpForLevel(1) === 0 && xpMod.xpForLevel(2) === 100 && xpMod.xpForLevel(5) === 1000
  && xpMod.levelFromXp(0) === 1 && xpMod.levelFromXp(99) === 1 && xpMod.levelFromXp(100) === 2
  && xpMod.levelFromXp(1000) === 5);
check('xp v1.32: xpProgress đúng khoảng trong cấp', (() => {
  const p = xpMod.xpProgress(150);
  return p.level === 2 && p.cur === 50 && p.need === 200 && p.ratio === 0.25 && p.nextAt === 300;
})());
check('xp v1.32: nhiệm vụ ngày xác định theo ngày, 3 nhiệm vụ khác loại', (() => {
  const a = xpMod.questsForDay('2026-12-03', 10);
  const b = xpMod.questsForDay('2026-12-03', 10);
  const types = a.map((q) => q.type);
  return a.length === 3 && new Set(types).size === 3
    && JSON.stringify(a) === JSON.stringify(b)
    && a.every((q) => q.target > 0 && q.xp === xpMod.XP_PER.quest);
})());
check('xp v1.32: tiến độ nhiệm vụ + XP ngày (đạt mục tiêu + xong nhiệm vụ)', (() => {
  let act = activityMod.emptyActivity();
  act = activityMod.recordActivity(act, '2026-12-03', { words: 10, answers: 20, correct: 15, sessions: 2 });
  const st = xpMod.questsStatus(act, '2026-12-03');
  const done = st.filter((q) => q.done).length;
  const xpDay = xpMod.xpForDay(act.days['2026-12-03'], 10, done);
  // 10 từ*10 + 15 đúng*2 + 5 sai*1 + 2 phiên*15 + đạt mục tiêu 25 + nhiệm vụ xong*20
  return done === 3 && xpDay === 100 + 30 + 5 + 30 + 25 + 60
    && xpMod.xpFromActivity(act) === xpDay;
})());
check('xp v1.32: giai đoạn + tâm trạng linh vật', (() => {
  return xpMod.companionStage(1) === 0 && xpMod.companionStage(3) === 1 && xpMod.companionStage(5) === 2
    && xpMod.companionStage(8) === 3 && xpMod.companionStage(12) === 4
    && xpMod.companionMood(3, true) === 'excited' && xpMod.companionMood(0, true) === 'happy'
    && xpMod.companionMood(2, false) === 'waiting' && xpMod.companionMood(0, false) === 'sleepy';
})());
check('xp v1.32: chuỗi linh vật/nhiệm vụ/ăn mừng đủ 5 tiếng',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'companionName', 'companionStage0', 'companionStage4', 'companionLevel', 'companionXp',
    'companionNext', 'companionMoodExcited', 'companionMoodHappy', 'companionMoodWaiting',
    'companionMoodSleepy', 'questTitle', 'questWords', 'questAnswers', 'questCorrect',
    'questSessions', 'questAllDone', 'celebrateLevelUp', 'celebrateLevelUpSub', 'celebrateGoal',
    'celebrateGoalSub', 'celebrateQuests', 'celebrateQuestsSub', 'quizCombo',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)));

check('daily v1.33: từ mới mỗi ngày — ổn định trong ngày, chưa học, đúng cấp đang học', (() => {
  const w1 = dailyMod.pickDailyWord(VOCAB, {}, '2026-12-03');
  const w2 = dailyMod.pickDailyWord(VOCAB, {}, '2026-12-03');
  return !!w1 && w1.id === w2.id && hsk.hskOf(w1) === 1
    && dailyMod.targetHskLevel(VOCAB, {}) === 1;
})());
check('daily v1.33: học đủ 80% HSK1 thì từ mới chuyển sang HSK2, bỏ qua từ đã học', (() => {
  const learned = {};
  VOCAB.filter((w) => hsk.hskOf(w) === 1).slice(0, 183).forEach((w) => { learned[w.id] = true; });
  const w = dailyMod.pickDailyWord(VOCAB, learned, '2026-12-03');
  return dailyMod.targetHskLevel(VOCAB, learned) === 2 && !!w && hsk.hskOf(w) === 2 && !learned[w.id];
})());
check('daily v1.33: ensureDailyWord giữ nguyên từ trong ngày kể cả sau khi đã học', (() => {
  const first = dailyMod.ensureDailyWord(null, VOCAB, {}, '2026-12-03');
  const learnedAfter = { [first.wordId]: true };
  const again = dailyMod.ensureDailyWord(first, VOCAB, learnedAfter, '2026-12-03');
  const nextDay = dailyMod.ensureDailyWord(first, VOCAB, learnedAfter, '2026-12-04');
  return first.changed === true && again.changed === false && again.wordId === first.wordId
    && nextDay.changed === true && nextDay.date === '2026-12-04' && nextDay.wordId !== first.wordId;
})());
check('daily v1.33: kho thành ngữ đủ 30, đủ trường + nghĩa 5 tiếng, chọn ổn định theo ngày', (() => {
  const list = idiomsMod.IDIOMS;
  const fieldsOk = list.length === 36 && list.every((x) => x.id && x.hanzi && x.pinyin
    && idiomsMod.idiomField(x, 'meaning', 'vi').length > 0
    && idiomsMod.idiomField(x, 'meaning', 'en').length > 0
    && idiomsMod.idiomField(x, 'structure', 'vi').length > 0
    && idiomsMod.idiomField(x, 'literal', 'vi').length > 0
    && x.example && x.example.zh && x.example.pinyin);
  const i1 = dailyMod.pickDailyIdiom(VOCAB, {}, '2026-12-03');
  const i2 = dailyMod.pickDailyIdiom(VOCAB, {}, '2026-12-03');
  return fieldsOk && !!i1 && i1.id === i2.id && (i1.level || 6) <= 5;
})());
check('daily v1.33: cấu trúc ngữ pháp theo loại từ + trắc nghiệm 3 đáp án có đúng 1 đáp án đúng', (() => {
  const verb = VOCAB.find((w) => w.topic === 'dong-tu-1');
  const adj = VOCAB.find((w) => w.topic === 'tinh-tu-1');
  const noun = VOCAB.find((w) => w.topic === 'chao-hoi');
  const opts = dailyMod.dailyQuizOptions(noun, VOCAB, '2026-12-03', (w) => w.meaning);
  return dailyMod.posOf(verb) === 'verb' && dailyMod.posOf(adj) === 'adj' && dailyMod.posOf(noun) === 'noun'
    && dailyMod.posNote(verb, 'vi').length > 0 && dailyMod.posNote(verb, 'ja').length > 0
    && opts.length === 3 && opts.filter((o) => o.correct).length === 1
    && new Set(opts.map((o) => o.id)).size === 3;
})());
check('daily v1.33: chuỗi từ mới/thành ngữ đủ 5 tiếng',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'learnDailyWord', 'learnDailyWordDesc', 'dailyWordTitle', 'dailyIdiomTitle', 'dailyNewBadge',
    'dailyHskBadge', 'dailyTopicLine', 'dailyGrammarTitle', 'dailyPosVerb', 'dailyPosNoun',
    'dailyPosAdj', 'dailyPosPronoun', 'dailyPosMeasure', 'dailyPosFunction', 'dailyLearnBtn',
    'dailyLearnedLine', 'dailyReviewLine', 'dailyQuizTitle', 'dailyQuizCorrect', 'dailyQuizWrong',
    'dailyIdiomLiteral', 'dailyIdiomMeaning', 'dailyIdiomStructure', 'dailyIdiomLearnBtn',
    'dailyIdiomLearned', 'dailyAllLearned',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)));

check('HSK 3.0: chuẩn 2021 cộng đủ 11.092 từ (500+772+973+1000+1071+1140+5636)',
  hsk30.HSK30_STANDARD_2021.reduce((s, r) => s + r.newWords, 0) === 11092
    && hsk30.HSK30_STANDARD_2021[5].cumWords === 5456
    && hsk30.HSK30_STANDARD_2021[8].cumWords === 11092
    && hsk30.HSK30_STANDARD_2021[8].cumChars === 3000
    && hsk30.HSK30_STANDARD_2021[8].cumGrammar === 572);
check('HSK 3.0: số từ app theo cấp cũ cộng đủ 5.327',
  Object.values(hsk30.APP_OLD_COUNTS).reduce((s, n) => s + n, 0) === 5327
    && hsk30.APP_TOTAL_WORDS === 5327);
check('HSK 3.0: độ phủ thật 9 cấp đã xác minh từng từ (khớp lũy kế, thiếu = yêu cầu − khớp)',
  (() => {
    const rows = hsk30.hsk30Coverage();
    return rows.length === 9
      && rows.every((r) => r.appMin === r.appMax && r.gapMin === r.gapMax
        && r.gapMin === r.required - r.appMin && r.requiredVerified === true
        && r.coverageVerified === true)
      && rows[0].appMin === 442 && rows[0].gapMin === 58
      && rows[2].appMin === 1648 && rows[2].gapMin === 597
      && rows[5].appMin === 3254 && rows[5].gapMin === 2202
      && rows[8].appMin === 4808 && rows[8].gapMin === 6284;
  })());
check('HSK 3.0: tóm tắt thật — khớp 4.808/5.327 từ, thiếu 6.284 từ (57%), đã xác minh 08/12/2026',
  (() => {
    const s = hsk30.hsk30Summary();
    return s.matchedWords === 4808 && s.unmatchedWords === 519
      && s.gapTotal === 6284 && s.gapPct === 57 && s.wordLevelVerified === true
      && s.verifiedDate === '2026-12-08' && s.examRolloutDate === '2026-12-13'
      && s.matchedTotal2025 === 5098 && s.unmatchedTotal2025 === 229
      && s.gapTotal2025 === 5902;
  })());
check('HSK 3.0: đề cương thi 2025 đã xác minh — cấp 1 khớp 295/300, cấp 6 lũy kế 3.453/5.400',
  hsk30.HSK30_SYLLABUS_2025_VERIFIED === true
    && hsk30.HSK30_SYLLABUS_2025_MATCH[0].matchedCum === 295
    && hsk30.HSK30_SYLLABUS_2025_MATCH[0].gap === 5
    && hsk30.HSK30_SYLLABUS_2025_MATCH[5].matchedCum === 3453
    && hsk30.HSK30_SYLLABUS_2025_MATCH[5].gap === 1947
    && hsk30.HSK30_SYLLABUS_2025_MATCH[8].matchedCum === 5098);
check('HSK 3.0: dữ liệu chỉ có số lượng, không bịa từ vựng (không chứa chữ Hán)',
  !/[\u4e00-\u9fff]/.test(JSON.stringify(hsk30.HSK30_STANDARD_2021) + JSON.stringify(hsk30.APP_OLD_COUNTS)));
check('HSK 3.0: đủ khóa i18n cảnh báo ở 5 tiếng',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => [
    'hsk30Title', 'hsk30Intro', 'hsk30Row', 'hsk30Exam', 'hsk30Syllabus', 'hsk30Unverified',
  ].every((k) => typeof i18n.t(l, k) === 'string' && i18n.t(l, k).length > 0)));

// --- Âm thanh thu sẵn Edge TTS (phát lại offline) ---
import { readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
const audioCache = await loadAsEsm('src/data/audio-cache.js', 'audio-cache.mjs');
check('audio: sha256 thuần JS khớp node:crypto (rỗng/abc/tiếng Trung)',
  audioCache.sha256Hex('') === createHash('sha256').update('', 'utf8').digest('hex')
    && audioCache.sha256Hex('abc') === 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
    && audioCache.sha256Hex('你好') === createHash('sha256').update('你好', 'utf8').digest('hex')
    && audioCache.sha256Hex('zh-CN-XiaoxiaoNeural\0你好')
      === createHash('sha256').update('zh-CN-XiaoxiaoNeural\0你好', 'utf8').digest('hex'));
check('audio: tên file = 16 ký tự đầu của hash + .mp3',
  audioCache.audioFileName('zh-CN-XiaoxiaoNeural', '你好')
    === `${audioCache.audioHash('zh-CN-XiaoxiaoNeural', '你好').slice(0, 16)}.mp3`);
const audioLevels = { 1: 445, 2: 441, 3: 966 };
const audioManifests = {};
const audioLists = {};
for (const [lv, n] of Object.entries(audioLevels)) {
  audioManifests[lv] = JSON.parse(readFileSync(join(root, 'tools', `audio-manifest-hsk${lv}.json`), 'utf8'));
  audioLists[lv] = JSON.parse(readFileSync(join(root, 'tools', `audio-list-hsk${lv}.json`), 'utf8'));
  check(`audio: manifest cấp ${lv} đủ ${n} mục, hash trong app khớp hash đã sinh`,
    audioManifests[lv].totalFiles === n && audioLists[lv].items.length === n
      && Object.keys(audioManifests[lv].items).length === n
      && audioLists[lv].items.every((it) => audioManifests[lv].items[it.hash]
        && audioCache.audioHash(it.voice, it.text) === it.hash
        && audioManifests[lv].items[it.hash].file === `${it.hash.slice(0, 16)}.mp3`));
}
const audioAllItems = {};
for (const lv of Object.keys(audioManifests)) {
  for (const [h, m] of Object.entries(audioManifests[lv].items)) audioAllItems[h] = m;
}
// Manifest hội thoại (19 câu, giọng Xiaoxiao) — gộp chung để kiểm "không có mp3 mồ côi".
const dialogManifest = JSON.parse(readFileSync(join(root, 'tools', 'audio-manifest-dialog.json'), 'utf8'));
const dialogList = JSON.parse(readFileSync(join(root, 'tools', 'audio-list-dialog.json'), 'utf8'));
check('audio: manifest hội thoại đủ 19 mục, hash trong app khớp hash đã sinh',
  dialogManifest.totalFiles === 19 && dialogList.items.length === 19
    && Object.keys(dialogManifest.items).length === 19
    && dialogList.items.every((it) => dialogManifest.items[it.hash]
      && audioCache.audioHash(it.voice, it.text) === it.hash
      && dialogManifest.items[it.hash].file === `${it.hash.slice(0, 16)}.mp3`));
for (const [h, m] of Object.entries(dialogManifest.items)) audioAllItems[h] = m;
check('audio: 100% file cấp 1–3 + hội thoại có trên đĩa, đúng dung lượng, có tiếng thật (thời lượng > 0, đỉnh > -30 dB)',
  Object.entries(audioAllItems).every(([h, m]) => {
    const p = join(root, 'assets', 'audio', m.file);
    return readFileSync(p).length === m.bytes && m.bytes > 0
      && m.durationSec > 0 && m.peakDb != null && m.peakDb > -30
      && m.meanDb != null && m.meanDb > -50;
  }));
check('audio: audio-files.js có đủ require tĩnh cho Metro đóng gói',
  (() => {
    const src = readFileSync(join(root, 'src', 'data', 'audio-files.js'), 'utf8');
    const n = (src.match(/require\('\.\.\/\.\.\/assets\/audio\//g) || []).length;
    return n === Object.keys(audioAllItems).length && src.includes('export const AUDIO_FILES');
  })());
check('audio: không có file mp3 mồ côi trong assets/audio (ngoài manifest cấp 1–3 + hội thoại)',
  (() => {
    const listed = new Set(Object.values(audioAllItems).map((m) => m.file));
    return readdirSync(join(root, 'assets', 'audio'))
      .filter((f) => f.endsWith('.mp3'))
      .every((f) => listed.has(f));
  })());
check('audio: môi trường test không có file đóng gói thì rơi về giọng hệ thống (trả false/null)',
  audioCache.audioFileForText('你好') === null
    && audioCache.hasCachedAudio('你好') === false
    && (await audioCache.playCachedAudio('你好')) === false);

// --- Đàm thoại bằng video ---
// dialogsMod đã nạp ở trên (dòng ~695).
const videoconv = await loadAsEsm('src/data/videoconv.js', 'videoconv.mjs', [
  ["from './dialogs'", "from './dialogs.mjs'"],
]);
const speechMod = await loadAsEsm('src/speech.js', 'speech.mjs', [
  ["from './data/audio-cache'", "from './audio-cache.mjs'"],
]);
check('videoconv: 4 bài hội thoại, mỗi bài đúng 1 chức năng, tổng đủ 4 bài',
  dialogsMod.DIALOGS.length === 4
    && videoconv.videoConvCategories().reduce((n, c) => n + c.dialogs.length, 0) === 4
    && dialogsMod.DIALOGS.every((d) => !!videoconv.dialogFunction(d.id)));
check('videoconv: phân loại đúng — chào hỏi / thương lượng / ước lượng / khác',
  videoconv.dialogFunction('chao-hoi') === 'greeting'
    && videoconv.dialogFunction('hoi-duong') === 'consult'
    && videoconv.dialogFunction('mua-sam') === 'estimation'
    && videoconv.dialogFunction('goi-mon') === 'other');
check('videoconv: nhãn chức năng đủ 5 tiếng, không rỗng; 4 chức năng mẫu chưa có bài',
  videoconv.VIDEO_CONV_FUNCTIONS.every((f) => ['vi', 'en', 'zh', 'ko', 'ja']
    .every((l) => videoconv.functionLabel(f, l)))
    && videoconv.UNCOVERED_SAMPLE_FUNCTIONS.length === 4);
check('videoconv: trình tự phát đúng thứ tự câu + đúng vai',
  (() => {
    const d = dialogsMod.DIALOGS[0];
    const steps = videoconv.buildPlaySteps(d, null);
    return steps.length === d.lines.length
      && steps.every((s, i) => s.lineIndex === i && s.role === d.lines[i].role
        && s.zh === d.lines[i].zh && s.kind === 'play');
  })());
check('videoconv: đóng vai A thì câu vai A chờ người học, câu vai B vẫn phát (và ngược lại)',
  (() => {
    const d = dialogsMod.DIALOGS[0];
    const a = videoconv.buildPlaySteps(d, 'A');
    const b = videoconv.buildPlaySteps(d, 'B');
    return a.filter((s) => s.kind === 'user').every((s) => s.role === 'A')
      && a.filter((s) => s.kind === 'play').every((s) => s.role === 'B')
      && b.filter((s) => s.kind === 'user').every((s) => s.role === 'B')
      && b.filter((s) => s.kind === 'play').every((s) => s.role === 'A')
      && a.some((s) => s.kind === 'user') && b.some((s) => s.kind === 'user');
  })());
check('videoconv: sân khấu mỗi bài có đủ 2 nhân vật + khung cảnh, icon là khóa SVG tự vẽ có trong app',
  (() => {
    const src = readFileSync(join(root, 'src', 'components', 'Illustration.js'), 'utf8');
    const icons = new Set([...src.matchAll(/^  ([a-z][a-z-]*): /gm)].map((m) => m[1]));
    return dialogsMod.DIALOGS.every((d) => {
      const st = videoconv.dialogStage(d.id);
      return icons.has(st.charA) && icons.has(st.charB) && icons.has(st.scene) && !!st.bg;
    });
  })());
check('videoconv: mọi câu hội thoại đều có file Edge TTS thu sẵn (đủ 20/20), có tiếng thật',
  (() => {
    const all = dialogsMod.DIALOGS.flatMap((d) => d.lines.map((l) => l.zh));
    return all.length === 20 && all.every((zh) => {
      const h = audioCache.audioHash('zh-CN-XiaoxiaoNeural', zh);
      const m = audioAllItems[h];
      if (!m) return false;
      const p = join(root, 'assets', 'audio', m.file);
      return readFileSync(p).length === m.bytes && m.durationSec > 0 && m.peakDb > -30;
    });
  })());
check('videoconv: khóa i18n đàm thoại video đủ 5 tiếng',
  ['vi', 'en', 'zh', 'ko', 'ja'].every((l) => i18n.t(l, 'videoConvTitle')
    && i18n.t(l, 'videoConvOpen') && i18n.t(l, 'videoConvPlay')
    && i18n.t(l, 'videoConvYourTurn') && i18n.t(l, 'videoConvRolePlay')));
check('videoconv: speech có hàm phát theo nhịp + dừng (speakHanziWithDone/stopSpeaking)',
  typeof speechMod.speakHanziWithDone === 'function'
    && typeof speechMod.stopSpeaking === 'function'
    && typeof audioCache.playCachedAudioWithDone === 'function');
check('videoconv: màn Đàm thoại bằng video được gắn trong tab Hội thoại (DialogScreen)',
  readFileSync(join(root, 'src', 'screens', 'DialogScreen.js'), 'utf8')
    .includes('VideoConversationScreen')
    && readFileSync(join(root, 'src', 'screens', 'VideoConversationScreen.js'), 'utf8')
      .includes('videoConvCategories'));

console.log(`\nKết quả: ${pass} PASS / ${fail} FAIL`);
if (fail > 0) process.exit(1);
