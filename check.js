// 改完教材後執行 `node check.js`，檢查題目格式。
import { LESSONS, ITEMS } from './js/content.js';
import { clean, grade } from './js/grade.js';
import { allTexts } from './js/texts.js';
import * as SOUNDS from './content/sounds.js';
import clips from './audio/index.js';
const bad = [];
const CJK = /[\u4e00-\u9fff]/;
const VI = /^[^\u4e00-\u9fff]*$/;
for (const it of ITEMS.values()) {
  const where = `DAY ${it.lesson} ${it.kind} ${it.text || it.zh || it.q || it.vi}`;
  const fail = (m) => bad.push(`${where} → ${m}`);
  for (const [k, v] of Object.entries(it)) if (typeof v === 'string' && v !== v.normalize('NFC')) fail(`${k} 不是 NFC`);
  if (it.kind === 'V' && (!it.zh || !CJK.test(it.zh) || !VI.test(it.vi))) fail('單字欄位錯');
  if (it.kind === 'V' && it.ex && !it.exZh) fail('詞組缺中文');
  if (it.kind === 'N' && (!it.zh || !CJK.test(it.zh))) fail('缺中文');
  if (it.kind === 'F') {
    const ans = [...it.text.matchAll(/\{([^}]+)\}/g)].map((m) => m[1].toLowerCase());
    if (!ans.length || !it.zh || !it.extra.length) fail('缺空格、中文或干擾選項');
    if (it.extra.some((x) => ans.includes(x.toLowerCase()))) fail('干擾選項和答案相同');
  }
  if (it.kind === 'O') {
    const sort = (s) => clean(s).split(' ').sort().join(' ');
    for (const a of [it.answer, ...it.alts]) if (sort(a) !== sort(it.tokens.join(' '))) fail(`答案和詞塊不符：${a}`);
    if (!CJK.test(it.zh)) fail('缺中文');
  }
  if (it.kind === 'X') { if (!/\[[^\]]+\]/.test(it.text) || !it.answer || !it.note) fail('缺標記、答案或說明'); if (clean(it.text.replace(/[[\]]/g, '')) === clean(it.answer)) fail('錯句和正句相同'); }
  if (it.kind === 'T') { if (!it.answer || !CJK.test(it.zh)) fail('缺答案'); if (grade(it.answer, [it.answer]) !== 'ok') fail('答案比對失敗'); }
  if (it.kind === 'C') { if (it.wrong.length < 2) fail('錯誤選項不足'); if (it.wrong.includes(it.answer)) fail('選項重複'); }
}
for (const L of LESSONS) {
  for (const g of L.grammar) if (g.ex.some((e) => !e.zh)) bad.push(`DAY ${L.n} ${g.id} 例句缺中文`);
  for (const p of L.readings.flatMap((r) => r.p.flat())) if (!p.zh) bad.push(`DAY ${L.n} 短文缺中文：${p.vi}`);
  for (const s of L.speak) if (!s.zh || !s.hint) bad.push(`DAY ${L.n} 口說缺欄位：${s.vi}`);
  console.log(`DAY ${L.n}: 單字 ${L.words.length}・文法 ${L.grammar.length}・題目 ${L.exercises.length}・聽力 ${L.listen.length}・閱讀 ${L.readQ.length}・口說 ${L.speak.length}`);
}
console.log(`共 ${ITEMS.size} 個複習項目`);
const voiced = allTexts(LESSONS, SOUNDS);
console.log(`HoaiMy 音檔 ${clips.filter((k) => voiced.has(k)).length}／${voiced.size} 句`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log('格式都正確');
