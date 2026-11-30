// Thẻ học hai mặt tự tạo từ sổ tay cá nhân — logic thuần JS.
// Biến các mục trong sổ tay từ vựng (notebook.js) thành thẻ lật hai mặt
// (mặt trước chữ Hán, mặt sau Pinyin + nghĩa + ghi chú) và bài đố trắc nghiệm
// chọn nghĩa đúng của từ trong sổ tay.

export const NBFLASH_QUIZ_QUESTIONS = 10;

function shuffle(arr, rand) {
  const a = arr.slice();
  const r = rand || Math.random;
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

// Bộ thẻ hai mặt từ sổ tay: [{id, hanzi, pinyin, meaning, note}].
export function notebookFlashcards(notebook) {
  return (notebook || []).map((e) => ({
    id: e.id,
    hanzi: e.hanzi || '',
    pinyin: e.pinyin || '',
    meaning: e.meaning || '',
    note: e.note || '',
  }));
}

// Xáo trộn bộ thẻ (không sửa mảng gốc).
export function shuffleFlashcards(cards, rand) {
  return shuffle(cards || [], rand);
}

// Bài đố từ sổ tay: mỗi câu cho chữ Hán, chọn nghĩa đúng trong 4 lựa chọn
// (nghĩa của các mục khác trong sổ tay). Cần ít nhất 4 mục có nghĩa khác nhau.
// Trả [] nếu sổ tay quá ít mục.
export function makeNotebookQuiz(notebook, count, rand) {
  const entries = (notebook || []).filter((e) => e.hanzi && e.meaning);
  if (entries.length < 4) return [];
  const r = rand || Math.random;
  const picked = shuffle(entries, r).slice(0, Math.min(count || NBFLASH_QUIZ_QUESTIONS, entries.length));
  return picked.map((entry) => {
    const others = shuffle(entries.filter((e) => e.id !== entry.id && e.meaning !== entry.meaning), r).slice(0, 3);
    const options = shuffle([entry].concat(others), r).map((e) => ({ id: e.id, meaning: e.meaning }));
    return {
      entryId: entry.id,
      hanzi: entry.hanzi,
      pinyin: entry.pinyin || '',
      options,
      answerId: entry.id,
    };
  });
}

// Chấm bài đố sổ tay: answers là mảng id mục đã chọn theo thứ tự câu.
export function scoreNotebookQuiz(questions, answers) {
  let correct = 0;
  const wrongIds = [];
  (questions || []).forEach((q, i) => {
    if ((answers || [])[i] === q.answerId) correct += 1;
    else wrongIds.push(q.entryId);
  });
  const total = (questions || []).length;
  return { correct, total, pct: total > 0 ? Math.round((correct / total) * 100) : 0, wrongIds };
}
