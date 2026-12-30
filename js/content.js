// 把 content/bai*.js 的簡短寫法轉成題目物件。格式說明在 README.md。
import b1 from '../content/bai1.js';
import b2 from '../content/bai2.js';
import b3 from '../content/bai3.js';
import b4 from '../content/bai4.js';
import b5 from '../content/bai5.js';
import b6 from '../content/bai6.js';
import b7 from '../content/bai7.js';
import b8 from '../content/bai8.js';
import b9 from '../content/bai9.js';

export const ITEMS = new Map();

const rows = (s) => s.trim().split('\n').map((l) => l.trim()).filter(Boolean);
const cols = (l) => l.split(' | ').map((c) => c.trim().replace(/\s*\|$/, ''));
const alts = (s) => (s ? s.split(';;').map((x) => x.trim()).filter(Boolean) : []);

function hash(s) {
  let h = 5381;
  for (const c of s) h = ((h * 33) ^ c.codePointAt(0)) >>> 0;
  return h.toString(36);
}

// id 由題目文字算出：改了題目文字，該題的複習進度會重新開始。
function add(kind, lesson, key, data) {
  const item = { id: `${lesson}${kind}${hash(key)}`, kind, lesson, ...data };
  if (ITEMS.has(item.id)) throw new Error(`題目重複：DAY ${lesson} ${kind} ${key}`);
  ITEMS.set(item.id, item);
  return item;
}

export const finishSentence = (vi, zh) => {
  const end = /[？?]/.test(zh) ? '?' : /[！!]/.test(zh) ? '!' : '.';
  return vi.charAt(0).toUpperCase() + vi.slice(1) + end;
};

function exercise(line, lesson, scope) {
  const kind = line[0];
  const c = cols(line.slice(2).trim());
  if (kind === 'F') return add('F', lesson, scope + c[0], { text: c[0], zh: c[1], extra: (c[2] || '').split(',').map((x) => x.trim()).filter(Boolean) });
  if (kind === 'O') {
    const tokens = c[0].split(' / ').map((t) => t.trim());
    return add('O', lesson, scope + c[0], { tokens, zh: c[1], answer: finishSentence(tokensAnswer(tokens, c[1]), c[1]), alts: alts(c[2]) });
  }
  if (kind === 'T') return add('T', lesson, scope + c[0], { zh: c[0], answer: c[1], alts: alts(c[2]) });
  if (kind === 'X') return add('X', lesson, scope + c[0], { text: c[0], answer: c[1], note: c[2] });
  if (kind === 'C') return add('C', lesson, scope + c[0], { q: c[0], answer: c[1], wrong: alts(c[2]), note: c[3] });
  throw new Error('看不懂的題型：' + line);
}

// 重組題第一欄若不是正確語序，正解寫在 ORDER 裡。
const ORDER = {
  'tiếng Việt / tôi / học': 'tôi học tiếng Việt',
  'anh ấy / sách / đọc': 'anh ấy đọc sách',
  'nghe / cô ấy / nhạc': 'cô ấy nghe nhạc',
  'không / tôi / uống / bia': 'tôi không uống bia',
  'cô ấy / mua / thích / quần áo': 'cô ấy thích mua quần áo',
  'không / tôi / thích / đọc / báo': 'tôi không thích đọc báo',
};
function tokensAnswer(tokens) {
  return ORDER[tokens.join(' / ')] || tokens.join(' ');
}

const pairs = (s) => rows(s).map(cols).map(([vi, zh, hint]) => ({ vi, zh, hint }));

/** 一個分頁裡有好幾個單元時寫在 parts，這裡合併成同一課。 */
function merge(raw) {
  if (!raw.parts) return { ...raw, readings: raw.reading ? [raw.reading] : [] };
  const P = raw.parts;
  return {
    ...raw,
    vocab: P.flatMap((p) => p.vocab),
    grammar: P.flatMap((p) => p.grammar.map((g, i) => (i ? g : { ...g, part: p.zh }))),
    listen: P.map((p) => p.listen).join('\n'),
    readings: P.flatMap((p) => p.reading || []),
    speak: P.map((p) => p.speak).join('\n'),
  };
}

function build(src) {
  const raw = merge(src);
  const n = raw.n;
  const L = { ...raw };
  L.vocab = raw.vocab.map((g) => ({
    t: g.t,
    items: rows(g.w).map(cols).map(([vi, zh, ex, exZh]) => add('V', n, vi, { vi, zh, ex, exZh, group: g.t })),
  }));
  L.words = L.vocab.flatMap((g) => g.items);
  L.grammar = raw.grammar.map((g) => ({ ...g, ex: pairs(g.ex), q: rows(g.q).map((l) => exercise(l, n, '')) }));
  L.listen = pairs(raw.listen).map((p) => add('N', n, p.vi, p));
  L.readings = raw.readings.map((r) => ({ ...r, p: r.p.map(pairs), q: rows(r.q).map((l) => exercise(l, n, 'R:')) }));
  L.readQ = L.readings.flatMap((r) => r.q);
  L.speak = pairs(raw.speak).map((p) => ({ ...p, id: `${n}S${hash(p.vi)}` }));
  L.exercises = L.grammar.flatMap((g) => g.q);
  return L;
}

export const LESSONS = [b1, b2, b3, b4, b5, b6, b7, b8, b9].map(build);
export const lessonOf = (n) => LESSONS.find((l) => l.n === Number(n));
