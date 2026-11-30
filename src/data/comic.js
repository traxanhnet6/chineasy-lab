// Thẻ học theo tranh truyện tranh (mới v1.24) — tự soạn nguyên bản.
// Mỗi truyện tranh ngắn gồm nhiều khung tranh (icon có sẵn trong app) + lời thoại
// ngắn gắn từ vựng. Người học đọc theo khung, chạm từ để nghe và tra nghĩa.

export const COMICS = [
  {
    id: 'meo-bat-ca',
    titleVi: 'Mèo con bắt cá', titleEn: 'The Kitten Catches a Fish',
    panels: [
      { icon: 'cat', zh: '小猫看见一条鱼。', pinyin: 'Xiǎo māo kànjiàn yì tiáo yú.', vi: 'Mèo con nhìn thấy một con cá.', en: 'The kitten sees a fish.', wordIds: ['mao', 'yu'] },
      { icon: 'fish', zh: '鱼在水里游。', pinyin: 'Yú zài shuǐ lǐ yóu.', vi: 'Cá bơi trong nước.', en: 'The fish swims in the water.', wordIds: ['yu', 'shui'] },
      { icon: 'cat', zh: '小猫跳进水里！', pinyin: 'Xiǎo māo tiào jìn shuǐ lǐ!', vi: 'Mèo con nhảy xuống nước!', en: 'The kitten jumps into the water!', wordIds: ['shui'] },
      { icon: 'fish', zh: '鱼跑了，小猫很生气。', pinyin: 'Yú pǎo le, xiǎo māo hěn shēngqì.', vi: 'Cá chạy mất, mèo con rất tức.', en: 'The fish escapes, the kitten is angry.', wordIds: ['yu', 'sheng-qi'] },
      { icon: 'cat', zh: '妈妈说：“下次要快一点儿。”', pinyin: 'Māma shuō: "Xià cì yào kuài yìdiǎnr."', vi: 'Mẹ nói: "Lần sau phải nhanh hơn."', en: 'Mom says: "Be faster next time."', wordIds: ['ma-ma'] },
    ],
  },
  {
    id: 'di-hoc-muon',
    titleVi: 'Đi học muộn', titleEn: 'Late for School',
    panels: [
      { icon: 'bed', zh: '小明睡过头了。', pinyin: 'Xiǎo Míng shuì guò tóu le.', vi: 'Tiểu Minh ngủ quên.', en: 'Xiaoming oversleeps.', wordIds: ['shui-jiao'] },
      { icon: 'clock', zh: '已经七点半了！', pinyin: 'Yǐjīng qī diǎn bàn le!', vi: 'Đã bảy giờ rưỡi rồi!', en: 'It is already half past seven!', wordIds: ['yi-jing'] },
      { icon: 'run', zh: '他跑着去学校。', pinyin: 'Tā pǎo zhe qù xuéxiào.', vi: 'Cậu chạy đến trường.', en: 'He runs to school.', wordIds: ['xue-xiao'] },
      { icon: 'school', zh: '老师说：“下次早一点儿起床。”', pinyin: 'Lǎoshī shuō: "Xià cì zǎo yìdiǎnr qǐ chuáng."', vi: 'Cô giáo nói: "Lần sau dậy sớm hơn nhé."', en: 'The teacher says: "Get up earlier next time."', wordIds: ['lao-shi'] },
      { icon: 'sun', zh: '小明说：“对不起！”', pinyin: 'Xiǎo Míng shuō: "Duìbuqǐ!"', vi: 'Tiểu Minh nói: "Em xin lỗi!"', en: 'Xiaoming says: "Sorry!"', wordIds: [] },
    ],
  },
  {
    id: 'cho-va-xuong',
    titleVi: 'Chó con và khúc xương', titleEn: 'The Puppy and the Bone',
    panels: [
      { icon: 'dog', zh: '小狗找到一块骨头。', pinyin: 'Xiǎo gǒu zhǎodào yí kuài gǔtou.', vi: 'Chó con tìm thấy một khúc xương.', en: 'The puppy finds a bone.', wordIds: ['gou'] },
      { icon: 'dog', zh: '它很高兴，叼着骨头回家。', pinyin: 'Tā hěn gāoxìng, diāo zhe gǔtou huí jiā.', vi: 'Nó rất vui, ngậm xương về nhà.', en: 'It is happy and carries the bone home.', wordIds: ['gao-xing', 'jia'] },
      { icon: 'bridge', zh: '走过小桥的时候，它看见水里的“狗”。', pinyin: 'Zǒu guò xiǎo qiáo de shíhou, tā kànjiàn shuǐ lǐ de "gǒu".', vi: 'Khi qua cầu nhỏ, nó thấy "con chó" trong nước.', en: 'Crossing a small bridge, it sees a "dog" in the water.', wordIds: ['shui'] },
      { icon: 'dog', zh: '它想抢那块骨头，张开嘴——骨头掉进水里了！', pinyin: 'Tā xiǎng qiǎng nà kuài gǔtou, zhāngkāi zuǐ — gǔtou diào jìn shuǐ lǐ le!', vi: 'Nó muốn giành khúc xương kia, há miệng ra — xương rơi xuống nước!', en: 'It wants that bone, opens its mouth — the bone falls into the water!', wordIds: ['shui'] },
      { icon: 'dog', zh: '小狗明白了：不要贪心。', pinyin: 'Xiǎo gǒu míngbai le: bú yào tānxīn.', vi: 'Chó con hiểu ra: đừng tham lam.', en: 'The puppy learns: do not be greedy.', wordIds: [] },
    ],
  },
];

export function comicById(id) {
  return COMICS.find((c) => c.id === id) || null;
}

export function comicTitle(comic, lang) {
  if (!comic) return '';
  return lang === 'en' ? comic.titleEn : comic.titleVi;
}

export function comicWordIds(comic) {
  const ids = new Set();
  ((comic && comic.panels) || []).forEach((p) => (p.wordIds || []).forEach((id) => ids.add(id)));
  return [...ids];
}
