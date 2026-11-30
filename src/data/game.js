// Trò chơi ôn tập: lật thẻ nhớ cặp (memory match).
// Mỗi cặp gồm 1 thẻ chữ Hán + 1 thẻ nghĩa của cùng một từ. Lật 2 thẻ khớp nhau thì giữ mở.
// Logic thuần JS, kiểm thử offline được bằng node.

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

// Tạo bộ thẻ lật: pairCount cặp từ (mỗi từ 2 thẻ: 'hanzi' và 'meaning'), đã trộn.
// Trả về mảng thẻ {key, wordId, kind} — key duy nhất cho từng thẻ.
export function makeMemoryDeck(words, pairCount, rand) {
  const n = Math.min(pairCount || 6, words.length);
  const picked = shuffle(words, rand).slice(0, n);
  const cards = [];
  picked.forEach((w) => {
    cards.push({ key: w.id + ':hanzi', wordId: w.id, kind: 'hanzi' });
    cards.push({ key: w.id + ':meaning', wordId: w.id, kind: 'meaning' });
  });
  return shuffle(cards, rand);
}

// Hai thẻ có phải một cặp không (cùng từ, khác loại thẻ).
export function isPair(a, b) {
  return !!a && !!b && a.wordId === b.wordId && a.kind !== b.kind;
}

// Đếm số cặp đã khớp trong danh sách key đã mở đúng (matchedKeys).
export function countMatchedPairs(deck, matchedKeys) {
  const set = new Set(matchedKeys || []);
  const words = new Set();
  deck.forEach((c) => {
    if (set.has(c.key)) words.add(c.wordId);
  });
  return words.size;
}
