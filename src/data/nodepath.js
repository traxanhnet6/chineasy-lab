// Lộ trình học dạng nút bài học theo chủ đề — mới v1.34.
// Dựng từ 215 cấp sẵn có (src/data/path.js): mỗi chủ đề trong một cấp thành một
// nút tròn trên đường học. Nút hoàn thành khi học đủ ngưỡng từ của chủ đề; nút kế
// tiếp mở khóa, các nút sau bị khóa. Logic thuần JS, kiểm thử offline bằng node.

export const NODE_UNLOCK_RATIO = 0.8;

function topicNameOf(topics, topicId) {
  const found = (topics || []).find((t) => t && t.id === topicId);
  return found && found.name ? found.name : topicId;
}

// levels: LEVELS từ path.js; vocab: VOCAB; learned: { [wordId]: true }; topics: TOPICS.
export function buildNodes(levels, vocab, learned, topics) {
  const wordsByTopic = {};
  (vocab || []).forEach((w) => {
    if (!w || !w.topic) return;
    if (!wordsByTopic[w.topic]) wordsByTopic[w.topic] = [];
    wordsByTopic[w.topic].push(w);
  });
  const nodes = [];
  (levels || []).forEach((level) => {
    (level.topics || []).forEach((topicId) => {
      const words = wordsByTopic[topicId] || [];
      const learnedCount = words.filter((w) => learned && learned[w.id]).length;
      const pct = words.length ? learnedCount / words.length : 0;
      nodes.push({
        id: level.id + '/' + topicId,
        levelId: level.id,
        topicId,
        name: topicNameOf(topics, topicId),
        words,
        total: words.length,
        learnedCount,
        pct,
        state: 'locked',
      });
    });
  });
  let unlocked = true;
  nodes.forEach((node) => {
    if (node.pct >= NODE_UNLOCK_RATIO) {
      node.state = 'done';
    } else if (unlocked) {
      node.state = 'current';
      unlocked = false;
    } else {
      node.state = 'locked';
    }
  });
  return nodes;
}

export function currentNode(nodes) {
  return (nodes || []).find((n) => n.state === 'current') || null;
}

export function nodeSummary(nodes) {
  const list = nodes || [];
  const done = list.filter((n) => n.state === 'done').length;
  return { done, total: list.length, pct: list.length ? Math.round((done / list.length) * 100) : 0 };
}
