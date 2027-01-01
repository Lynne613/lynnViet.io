// 網站會唸出來的文字，以及每句音檔的檔名。瀏覽器和 make-audio.js 共用。

/** 去掉不該唸出來的部分：括號說明、斜線後的替代說法。 */
export const spokenText = (s) => s.split(' / ')[0].replace(/（.*?）/g, '').replace(/[…→]/g, ' ').replace(' – ', ', ').trim();

export const SAMPLE = 'Xin chào Lynn';

/** 句子 → 音檔檔名（兩個 32 位元雜湊，避免撞名）。 */
export function audioKey(text) {
  let a = 5381, b = 52711;
  for (const c of spokenText(text).normalize('NFC')) {
    const n = c.codePointAt(0);
    a = (Math.imul(a, 33) ^ n) >>> 0;
    b = (Math.imul(b, 31) + n) >>> 0;
  }
  return a.toString(36) + b.toString(36);
}

const CJK = /[\u4e00-\u9fff]/;
/** 全站所有朗讀內容，回傳 Map：檔名 → 文字。 */
export function allTexts(lessons, { TONES, VOWELS, CONSONANTS }) {
  const out = new Map();
  const add = (s) => {
    const t = s && !CJK.test(spokenText(s)) ? spokenText(s).normalize('NFC') : '';
    if (!t) return;
    const k = audioKey(t);
    if (out.has(k) && out.get(k) !== t) throw new Error(`音檔檔名重複：${t} ／ ${out.get(k)}`);
    out.set(k, t);
  };
  add(SAMPLE);
  TONES.forEach((t) => add(t.word));
  [...VOWELS, ...CONSONANTS].forEach(([, w]) => add(w));
  for (const L of lessons) {
    L.words.forEach((w) => { add(w.vi); add(w.ex); });
    L.grammar.forEach((g) => g.ex.forEach((e) => add(e.vi)));
    [...L.exercises, ...L.readQ].forEach((q) => add(q.kind === 'F' ? q.text.replace(/[{}]/g, '') : q.answer));
    [...L.listen, ...L.speak, ...L.readings.flatMap((r) => r.p.flat())].forEach((e) => add(e.vi));
  }
  return out;
}
