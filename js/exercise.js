import { LESSONS } from './content.js';
import { grade, clean, missing } from './grade.js';
import { speak, hasVoice, spokenText } from './speech.js';
import { level } from './store.js';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function shuffle(a) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
const CJK = /[\u4e00-\u9fff]/;
/** 依內容加上 lang，讓越南文用對字型、讀屏用對語言。 */
export const tx = (s) => (CJK.test(s) ? esc(s) : `<span lang="vi">${esc(s)}</span>`);
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/><path d="M15.5 8.8a4.6 4.6 0 0 1 0 6.4M18 6.3a8 8 0 0 1 0 11.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
export const sayBtn = (text, label = '聽發音') => (hasVoice() ? `<button type="button" class="say" data-say="${esc(text)}" aria-label="${label}：${esc(spokenText(text))}">${ICON}</button>` : '');

// 全站的發音按鈕共用同一個處理
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-say]');
  if (b) { e.preventDefault(); speak(b.dataset.say, { slow: b.hasAttribute('data-slow') }); }
});

const PRAISE = ['Đúng rồi!', 'Giỏi quá!', 'Chính xác!', 'Hay lắm!'];

// 「馬上」同時是 ngay 和 liền：意思重疊的字不能互當錯誤選項，打字時也都算對。
const senses = (zh) => zh.replace(/（.*?）/g, '').split(/[、，；\s]+/).filter(Boolean);
const overlap = (a, b) => { const s = senses(b.zh); return senses(a.zh).some((x) => s.includes(x)); };

function wordPool(item, key) {
  const L = LESSONS.find((l) => l.n === item.lesson);
  const same = L.words.filter((w) => w.group === item.group && w.id !== item.id);
  const rest = L.words.filter((w) => w.group !== item.group);
  const seen = new Set([item[key]]);
  for (const w of L.words) if (overlap(item, w)) seen.add(w[key]);
  const out = [];
  for (const w of [...shuffle(same), ...shuffle(rest)]) if (!seen.has(w[key])) { seen.add(w[key]); out.push(w[key]); if (out.length === 3) break; }
  return out;
}

/** 單字題依熟練度變難：認中文 → 選越文 → 聽 → 自己打。 */
function vocabMode(item) {
  const b = level(item.id);
  const typeable = !/[–…!?.]/.test(item.vi) && item.vi.length < 18;
  if (b <= 0) return 'vi2zh';
  if (b === 1) return 'zh2vi';
  if (b === 2 && hasVoice()) return 'hear';
  return typeable ? 'type' : 'zh2vi';
}

/**
 * 在 el 裡放一題。
 * onAnswer(result) 在作答當下呼叫；onNext(finalResult) 在按「繼續」時呼叫。
 */
export function mountExercise(el, item, { mode, onAnswer = () => {}, onNext, nextLabel = '繼續' }) {
  let done = false;
  let final = 'no';
  const m = item.kind === 'V' ? mode || vocabMode(item) : mode;

  const frame = (task, prompt, body) => {
    el.innerHTML = `<div class="ex"><p class="ex-task">${task}</p><div class="ex-prompt">${prompt}</div><div class="ex-body">${body}</div><div class="ex-foot" aria-live="polite"></div></div>`;
  };
  const foot = () => el.querySelector('.ex-foot');
  const body = () => el.querySelector('.ex-body');

  function finish(result, { answer, zh, note, input, override } = {}) {
    if (done) return;
    done = true;
    final = result;
    onAnswer(result);
    const good = result !== 'no';
    const head = result === 'ok' ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : result === 'tone' ? 'Gần đúng!' : 'Chưa đúng';
    const sub = result === 'tone' ? '字母拼對了，再看一次聲調符號。' : '';
    let ans = '';
    if (answer) {
      const marked = input && !good ? missing(input, answer).map((x) => (x.miss ? `<mark>${esc(x.w)}</mark>` : esc(x.w))).join(' ') : esc(answer);
      ans = `<p class="fb-ans">${CJK.test(answer) ? esc(answer) : `<span lang="vi">${marked}</span>`}${CJK.test(answer) ? '' : sayBtn(answer)}</p>`;
    }
    foot().innerHTML = `<div class="fb ${good ? 'fb-ok' : 'fb-no'}">
      <p class="fb-head"><span lang="vi">${head}</span>${sub ? `<span class="fb-sub">${sub}</span>` : ''}</p>${ans}
      ${zh ? `<p class="fb-zh">${esc(zh)}</p>` : ''}${note ? `<p class="fb-note">${esc(note)}</p>` : ''}
      <div class="fb-act"><button type="button" class="btn primary next">${nextLabel}</button>
      ${!good && override ? '<button type="button" class="btn ghost mine">我的說法也對</button>' : ''}</div></div>`;
    el.querySelectorAll('.ex-body button, .ex-body input').forEach((b) => { if (!b.dataset.say) b.disabled = true; });
    const next = foot().querySelector('.next');
    next.addEventListener('click', () => onNext(final));
    foot().querySelector('.mine')?.addEventListener('click', (e) => {
      final = 'override';
      onAnswer('override');
      e.target.remove();
      const fb = foot().querySelector('.fb');
      fb.className = 'fb fb-ok';
      fb.querySelector('.fb-head').textContent = '好，這題算對';
      next.focus({ preventScroll: true });
    });
    next.focus({ preventScroll: true });
    foot().scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function choices(right, wrong, info) {
    const opts = shuffle([right, ...wrong]);
    body().innerHTML = `<div class="choices">${opts.map((o, i) => `<button type="button" class="choice" data-i="${i}"><kbd>${i + 1}</kbd><span>${tx(o)}</span></button>`).join('')}</div>`;
    body().querySelectorAll('.choice').forEach((b) => b.addEventListener('click', () => {
      if (done) return;
      const ok = opts[b.dataset.i] === right;
      b.classList.add(ok ? 'is-ok' : 'is-no');
      if (!ok) body().querySelectorAll('.choice')[opts.indexOf(right)].classList.add('is-ok');
      finish(ok ? 'ok' : 'no', info);
    }));
  }

  function typing(answers, info, opt = {}) {
    body().innerHTML = `<form class="typing"><label class="sr" for="ans">你的答案</label>
      <input id="ans" lang="vi" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="用越南文回答">
      <button class="btn primary">檢查</button></form>
      <div class="help">${opt.tiles ? '<button type="button" class="link tiles">改用詞塊拼</button>' : ''}<button type="button" class="link giveup">看答案</button></div>`;
    const input = body().querySelector('input');
    body().querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!input.value.trim() || done) return;
      finish(grade(input.value, answers, opt), { ...info, input: input.value });
    });
    body().querySelector('.giveup').addEventListener('click', () => finish('no', { ...info, override: false }));
    body().querySelector('.tiles')?.addEventListener('click', () => tiles(answers[0].replace(/[.?!,]/g, '').split(' '), answers, info));
    input.focus({ preventScroll: true });
  }

  function tiles(tokens, answers, info) {
    const list = shuffle(tokens.map((t, i) => ({ t, i })));
    let picked = [];
    body().innerHTML = '<div class="line" aria-label="你排的句子"></div><div class="bank"></div><div class="help"><button type="button" class="btn primary check" disabled>檢查</button><button type="button" class="link giveup">看答案</button></div>';
    const draw = (focusId) => {
      const chip = (x) => `<button type="button" class="chip" lang="vi" data-i="${x.i}">${esc(x.t)}</button>`;
      body().querySelector('.line').innerHTML = picked.map(chip).join('') || '<span class="line-hint">依序點選下面的詞</span>';
      body().querySelector('.bank').innerHTML = list.filter((x) => !picked.includes(x)).map(chip).join('');
      body().querySelector('.check').disabled = picked.length !== tokens.length;
      if (focusId !== undefined) (picked.length === tokens.length ? body().querySelector('.check') : body().querySelector('.bank .chip'))?.focus({ preventScroll: true });
    };
    body().addEventListener('click', (e) => {
      const c = e.target.closest('.chip');
      if (!c || done) return;
      const x = list.find((y) => y.i === Number(c.dataset.i));
      picked = picked.includes(x) ? picked.filter((y) => y !== x) : [...picked, x];
      draw(x.i);
    });
    const text = () => picked.map((x) => x.t).join(' ');
    body().querySelector('.check').addEventListener('click', () => finish(answers.some((a) => clean(a) === clean(text())) ? 'ok' : 'no', { ...info, input: text() }));
    body().querySelector('.giveup').addEventListener('click', () => finish('no', { ...info, override: false }));
    draw();
  }

  const kinds = {
    V() {
      const info = { answer: item.vi, zh: [item.zh, item.ex ? `${item.ex}　${item.exZh}` : ''].filter(Boolean).join('　｜　') };
      const first = item.vi.split(' / ')[0];
      if (m === 'vi2zh') { frame('這是什麼意思？', `<span class="big" lang="vi">${esc(item.vi)}</span>${sayBtn(item.vi)}`, ''); choices(item.zh, wordPool(item, 'zh'), info); }
      else if (m === 'zh2vi') { frame('越南語怎麼說？', `<span class="big">${esc(item.zh)}</span>`, ''); choices(item.vi, wordPool(item, 'vi'), info); }
      else if (m === 'hear') { frame('聽，選出意思', `${sayBtn(item.vi).replace('class="say"', 'class="say say-big"')}`, ''); choices(item.zh, wordPool(item, 'zh'), info); speak(first); }
      else { frame('打出越南語', `<span class="big">${esc(item.zh)}</span>`, ''); typing([item, ...LESSONS.flatMap((l) => l.words).filter((w) => w.id !== item.id && overlap(item, w))].flatMap((w) => w.vi.split(' / ')), info, { exact: true }); }
    },
    C() {
      frame('選出適合的答案', `<span class="mid">${tx(item.q)}</span>`, '');
      choices(item.answer, item.wrong, { answer: item.answer, note: item.note });
    },
    F() {
      const parts = item.text.split(/\{([^}]+)\}/);
      const ans = parts.filter((_, i) => i % 2);
      const full = item.text.replace(/[{}]/g, '');
      const bank = shuffle([...ans.map((a) => a.toLowerCase()), ...item.extra]);
      const got = ans.map(() => null);
      frame(ans.length > 1 ? '選詞填空，依序填入' : '選詞填空', '', '');
      const draw = () => {
        let k = -1;
        el.querySelector('.ex-prompt').innerHTML = `<span class="mid" lang="vi">${parts.map((p, i) => {
          if (i % 2 === 0) return esc(p);
          k++;
          const v = got[k] === null ? '' : bank[got[k]];
          const shown = v && i === 1 && parts[0] === '' ? v[0].toUpperCase() + v.slice(1) : v;
          return `<button type="button" class="blank${v ? ' has' : ''}" data-k="${k}" aria-label="第 ${k + 1} 個空格">${esc(shown) || '&nbsp;'}</button>`;
        }).join('')}</span><span class="ex-zh">${esc(item.zh)}</span>`;
        body().innerHTML = `<div class="bank">${bank.map((w, i) => `<button type="button" class="chip pick" lang="vi" data-i="${i}" ${got.includes(i) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}</div>`;
        body().querySelectorAll('.pick').forEach((b) => b.addEventListener('click', () => {
          const free = got.indexOf(null);
          if (done || free < 0) return;
          got[free] = Number(b.dataset.i);
          draw();
          if (!got.includes(null)) check();
          else body().querySelector('.pick:not(:disabled)')?.focus({ preventScroll: true });
        }));
        el.querySelectorAll('.blank').forEach((b) => b.addEventListener('click', () => { if (!done) { got[b.dataset.k] = null; draw(); } }));
      };
      const check = () => {
        const right = ans.map((a, i) => bank[got[i]] === a.toLowerCase());
        el.querySelectorAll('.blank').forEach((b, i) => b.classList.add(right[i] ? 'is-ok' : 'is-no'));
        finish(right.every(Boolean) ? 'ok' : 'no', { answer: full });
      };
      draw();
    },
    O() {
      frame('把詞塊排成句子', `<span class="mid">${esc(item.zh)}</span>`, '');
      tiles(item.tokens, [item.answer, ...item.alts], { answer: item.answer, override: true });
    },
    T() {
      frame('翻譯成越南語', `<span class="mid">${esc(item.zh)}</span>`, '');
      typing([item.answer, ...item.alts], { answer: item.answer, override: true }, { tiles: true });
    },
    X() {
      frame('這句有一個地方不對，點出來', '', '');
      const seg = item.text.split(/\[([^\]]+)\]/);
      const words = seg.flatMap((s, i) => s.trim().split(/\s+/).filter(Boolean).map((w) => ({ w, bad: i % 2 === 1 })));
      // 句尾標點併回前一個字，避免變成單獨的按鈕
      for (let i = words.length - 1; i > 0; i--) if (/^[.,?!]+$/.test(words[i].w)) { words[i - 1].w += words[i].w; words.splice(i, 1); }
      el.querySelector('.ex-prompt').innerHTML = `<span class="mid find" lang="vi">${words.map((x, i) => `<button type="button" class="word" data-i="${i}">${esc(x.w)}</button>`).join(' ')}</span>`;
      body().innerHTML = '<div class="help"><button type="button" class="link giveup">看答案</button></div>';
      const reveal = () => el.querySelectorAll('.word').forEach((b, i) => { b.disabled = true; if (words[i].bad) b.classList.add('is-bad'); });
      const end = (r) => { reveal(); finish(r, { answer: item.answer, note: item.note }); };
      el.querySelectorAll('.word').forEach((b, i) => b.addEventListener('click', () => { if (!words[i].bad) b.classList.add('is-miss'); end(words[i].bad ? 'ok' : 'no'); }));
      body().querySelector('.giveup').addEventListener('click', () => end('no'));
    },
    N() {
      const info = { answer: item.vi, zh: item.zh };
      if (!hasVoice()) {
        frame('讀這句，選出意思', `<span class="mid" lang="vi">${esc(item.vi)}</span>`, '');
      } else {
        frame(m === 'dict' ? '聽寫：打出你聽到的句子' : '聽這句，選出意思', `<button type="button" class="say say-big" data-say="${esc(item.vi)}" aria-label="再聽一次">${ICON}</button><button type="button" class="btn ghost small" data-say="${esc(item.vi)}" data-slow>放慢</button>`, '');
        speak(item.vi);
        if (m === 'dict') return typing([item.vi], { ...info, override: false }, { exact: true });
      }
      const L = LESSONS.find((l) => l.n === item.lesson);
      choices(item.zh, shuffle(L.listen.filter((x) => x.id !== item.id)).slice(0, 3).map((x) => x.zh), info);
    },
  };
  kinds[item.kind]();
}

// 數字鍵 1–9 選答案
document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
  if (!/^[1-9]$/.test(e.key)) return;
  const all = [...document.querySelectorAll('.ex .choice:not(:disabled)')];
  all[Number(e.key) - 1]?.click();
});
