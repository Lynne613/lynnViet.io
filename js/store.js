// 進度存在這台裝置的瀏覽器（localStorage），不會上傳。
const KEY = 'lynnviet.v1';
const GAP = [1, 1, 3, 7, 14, 30, 60]; // 答對後隔幾天再出現，依熟練度 0–6
const DAY = 86400000;

const VERSION = 2;
/** 第 1 版的第 9 課（常用副詞）在講義裡屬於 DAY 8 分頁，進度跟著搬過去；DAY 9 換成新內容。 */
function upgrade(d) {
  if (d.v >= VERSION) return d;
  const move = (o, better) => {
    const r = {};
    for (const [k, x] of Object.entries(o || {})) {
      const id = k.replace(/^9(?=[A-Z])/, '8');
      if (!(id in r) || better(x, r[id])) r[id] = x;
    }
    return r;
  };
  return { ...d, v: VERSION, items: move(d.items, (a, b) => a?.b > b?.b), spoken: move(d.spoken, (a, b) => a > b) };
}

const fresh = () => ({ v: VERSION, items: {}, spoken: {}, days: {}, set: { speaker: '', rate: 0.9, theme: 'auto' } });
let S = fresh();
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  const raw = saved && saved.items && upgrade(saved);
  if (raw) S = { ...fresh(), ...raw, set: { ...fresh().set, ...raw.set } };
} catch { /* 資料壞掉或瀏覽器禁止儲存時，從空白開始 */ }

export let canSave = true;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { canSave = false; }
}

export function today(d = new Date()) {
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / DAY);
}

export const settings = () => S.set;
export function setSetting(k, v) { S.set[k] = v; save(); }

export const stat = (id) => S.items[id];
export const level = (id) => (S.items[id] ? S.items[id].b : -1);
export const isDue = (id) => !!S.items[id] && S.items[id].d <= today();

/** result: 'ok' | 'tone' | 'no' */
export function record(id, result) {
  const t = today();
  const x = S.items[id] || { b: 0, d: t, r: 0, w: 0 };
  const early = S.items[id] && x.d > t;
  if (result === 'no') { x.b = 0; x.w++; x.d = t + 1; }
  else {
    x.r++;
    if (!early) { if (result === 'ok') x.b = Math.min(x.b + 1, 6); x.d = t + GAP[x.b]; }
  }
  S.items[id] = x;
  S.days[t] = (S.days[t] || 0) + 1;
  save();
}

export const spoken = (id) => !!S.spoken[id];
export function setSpoken(id) { S.spoken[id] = today(); S.days[today()] = (S.days[today()] || 0) + 1; save(); }

export const doneToday = () => S.days[today()] || 0;
export function streak() {
  let t = today(), n = 0;
  if (!S.days[t]) t--;
  while (S.days[t]) { n++; t--; }
  return n;
}
export const allStats = () => Object.entries(S.items);

export const exportData = () => JSON.stringify(S, null, 1);
export function importData(text) {
  const file = JSON.parse(text);
  if (!file || typeof file.items !== 'object' || file.items === null) throw new Error('格式不符');
  const d = upgrade(file);
  const items = {};
  for (const [k, v] of Object.entries(d.items)) {
    if (/^\d+[A-Z][a-z0-9]+$/.test(k) && v && [v.b, v.d, v.r, v.w].every(Number.isFinite)) items[k] = { b: Math.max(0, Math.min(6, v.b)), d: v.d, r: v.r, w: v.w };
  }
  const nums = (o) => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => Number.isFinite(v)));
  S = { ...fresh(), items, spoken: nums(d.spoken), days: nums(d.days), set: S.set };
  save();
  return Object.keys(items).length;
}
export function reset() { const set = S.set; S = { ...fresh(), set }; save(); }

/** 「我的說法也對」：把剛才記的一次答錯改成答對。 */
export function amend(id) {
  const x = S.items[id];
  if (!x) return;
  x.w = Math.max(0, x.w - 1); x.r++; x.b = Math.max(1, x.b); x.d = today() + GAP[x.b];
  save();
}
