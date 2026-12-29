// 答案比對。目標：意思對、寫法不同時盡量判對；拿不準時交給學習者自己決定。
const TONE_POS = [['oá', 'óa'], ['oà', 'òa'], ['oả', 'ỏa'], ['oã', 'õa'], ['oạ', 'ọa'], ['oé', 'óe'], ['oè', 'òe'], ['oẻ', 'ỏe'], ['oẽ', 'õe'], ['oẹ', 'ọe'], ['uý', 'úy'], ['uỳ', 'ùy'], ['uỷ', 'ủy'], ['uỹ', 'ũy'], ['uỵ', 'ụy']];

export function clean(s) {
  let t = s.normalize('NFC').toLowerCase().replace(/[.,!?…;:"'“”‘’()（）！？。，、]/g, ' ').replace(/\s+/g, ' ').trim();
  // khoẻ／khỏe 是同一個字的兩種標調位置
  t = t.split(' ').map((w) => {
    for (const [a, b] of TONE_POS) if (w.endsWith(a) && !w.startsWith('q')) return w.slice(0, -a.length) + b;
    return w;
  }).join(' ');
  return t;
}

export const bare = (s) => clean(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

// 同義、南北用詞、人稱：翻譯題都視為相同。
const SAME = [
  ['anh ấy', '<3m>'], ['cô ấy', '<3f>'], ['chị ấy', '<3f>'], ['bạn ấy', '<3x>'], ['em ấy', '<3x>'],
  ['em gái', '<emgái>'], ['em trai', '<emtrai>'], ['chị gái', '<chịgái>'], ['anh trai', '<anhtrai>'],
  ['cô giáo', '<gv>'], ['giáo viên', '<gv>'], ['thầy giáo', '<gv>'],
  ['thức dậy', 'dậy'], ['ngủ dậy', 'dậy'], ['đến muộn', 'đến trễ'], ['đắt', 'mắc'], ['bố', 'ba'], ['má', 'mẹ'],
  ['cuốn', 'quyển'], ['nghìn', 'ngàn'], ['ô', 'dù'], ['rửa bát', 'rửa chén'], ['chiếc', 'cái'], ['xem sách', 'đọc sách'],
  ['tụi mình', 'chúng ta'], ['chúng mình', 'chúng ta'], ['gọi điện thoại', 'gọi điện'], ['ra khỏi nhà', 'ra ngoài'], ['nhà sách', 'hiệu sách'],
  ['tôi', '<1>'], ['em', '<1>'], ['mình', '<1>'], ['tui', '<1>'], ['tao', '<1>'], ['con', '<1>'], ['cháu', '<1>'],
  ['bạn', '<2>'], ['anh', '<2>'], ['chị', '<2>'], ['cô', '<2>'],
  ['tiếng <2>', 'tiếng anh'],
];
export function loose(s, base = clean) {
  let t = ` ${base(s)} `;
  for (const [a, b] of SAME) t = t.split(` ${base === bare ? bare(a) : a} `).join(` ${b} `);
  return t.trim();
}

/** 回傳 'ok' | 'tone'（字母對、聲調錯）| 'no' */
export function grade(input, answers, { exact = false } = {}) {
  const f = exact ? clean : loose;
  if (answers.some((a) => f(input) === f(a))) return 'ok';
  const g = exact ? bare : (s) => loose(s, bare);
  if (answers.some((a) => g(input) === g(a) || bare(input) === bare(a))) return 'tone';
  return 'no';
}

/** 標出參考答案裡，使用者沒寫到的詞。 */
export function missing(input, answer) {
  const A = answer.split(' ');
  const a = A.map((w) => loose(w));
  const b = clean(input).split(' ').map((w) => loose(w));
  const m = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) m[i][j] = a[i] === b[j] ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]);
  const out = [];
  for (let i = 0, j = 0; i < a.length; i++) {
    while (j < b.length && a[i] !== b[j] && m[i][j + 1] >= m[i + 1][j] && m[i][j + 1] === m[i][j]) j++;
    const hit = j < b.length && a[i] === b[j];
    if (hit) j++;
    out.push({ w: A[i], miss: !hit });
  }
  return out;
}
