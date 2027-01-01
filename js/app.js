import { LESSONS, ITEMS, lessonOf } from './content.js';
import * as store from './store.js';
import { speak, hush, hasVoice, isHoaiMy, speakers, onVoices, canRecord, recorder } from './speech.js';
import { SAMPLE } from './texts.js';
import { mountExercise, esc, tx, sayBtn, shuffle } from './exercise.js';
import { bare } from './grade.js';
import { TONES, VOWELS, CONSONANTS } from '../content/sounds.js';

const main = document.querySelector('main');
let cleanup = () => {};
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const known = (items) => items.filter((i) => store.level(i.id) >= 1).length;
const lessonItems = (L) => [...L.words, ...L.exercises, ...L.listen, ...L.readQ];
const dueItems = () => [...ITEMS.values()].filter((i) => store.isDue(i.id));
const weakItems = () => [...ITEMS.values()].filter((i) => { const s = store.stat(i.id); return s && s.w > 0 && s.b < 3; }).sort((a, b) => store.stat(b.id).w - store.stat(a.id).w);
/** 清單裡顯示一題的越南文正解。 */
function itemVi(w) {
  if (w.kind === 'C') return `<span>${tx(w.q)} <b>${tx(w.answer)}</b></span>`;
  const vi = w.answer || w.vi || w.text.replace(/[{}]/g, '');
  return `<span><span lang="vi">${esc(vi)}</span>${sayBtn(vi)}</span>`;
}
const bar = (a, b, label) => `<span class="bar" role="img" aria-label="${label || '進度'} ${a}／${b}"><span style="width:${pct(a, b)}%"></span></span>`;

function show(html, title) {
  cleanup(); cleanup = () => {};
  hush();
  main.innerHTML = html;
  document.title = title ? `${title}・lynnViet` : 'lynnViet・越南語複習本';
  window.scrollTo(0, 0);
  nav();
}
function nav() {
  const h = location.hash;
  document.querySelectorAll('.nav a').forEach((a) => {
    const k = a.getAttribute('href');
    const on = k === '#/' ? h === '' || h === '#/' || h.startsWith('#/bai') : h.startsWith(k);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  const n = dueItems().length;
  const b = document.querySelector('.badge');
  b.textContent = n > 99 ? '99+' : n;
  b.hidden = !n;
}

/* ---------- 練習 ---------- */

/** entries: [{item, mode}]。答錯的題目會在最後再出現一次。 */
function session(entries, { title, back = location.hash, again }) {
  const queue = entries.map((e) => ({ ...e }));
  const total = queue.length;
  const wrong = [];
  let i = 0, right = 0;
  if (!total) { location.hash = back; return; }
  show(`<section class="session"><header class="s-head"><button type="button" class="btn ghost small quit">結束</button><h1>${esc(title)}</h1><span class="s-count"></span></header><div class="s-bar">${bar(0, total)}</div><div class="stage"></div></section>`, title);
  const stage = main.querySelector('.stage');
  const leave = () => { if (location.hash === back) route(); else location.hash = back; };
  main.querySelector('.quit').addEventListener('click', leave);

  function next() {
    if (i >= queue.length) return end();
    const e = queue[i];
    main.querySelector('.s-count').textContent = e.redo ? '再試一次' : `${i + 1} / ${total}`;
    main.querySelector('.s-bar .bar span').style.width = `${pct(Math.min(i, total), total)}%`;
    mountExercise(stage, e.item, {
      mode: e.mode,
      onAnswer(r) {
        if (e.redo) return;
        if (r === 'override') { store.amend(e.item.id); right++; wrong.splice(wrong.indexOf(e.item), 1); e.fixed = true; }
        else { store.record(e.item.id, r); if (r === 'no') wrong.push(e.item); else right++; }
        nav();
      },
      onNext(r) { if (r === 'no' && !e.redo) queue.push({ ...e, redo: true }); i++; next(); },
    });
    if (i) stage.scrollIntoView({ block: 'nearest' });
  }

  function end() {
    hush();
    const score = Math.round((right / total) * 10);
    const word = score === 10 ? '10 điểm không có nhưng!' : score >= 8 ? 'Giỏi quá!' : score >= 5 ? 'Khá lắm!' : 'Cố lên!';
    stage.innerHTML = `<div class="result"><div class="score" aria-label="得分 ${score} 分，滿分 10 分"><b>${score}</b><span lang="vi">điểm</span></div>
      <div><h2 lang="vi">${word}</h2><p>${total} 題中第一次就答對 ${right} 題。${wrong.length ? '答錯的題目明天會再出現在複習裡。' : '這些題目會隔幾天再回來。'}</p>
      <div class="row">${wrong.length ? '<button type="button" class="btn primary redo">再練錯的 ' + wrong.length + ' 題</button>' : ''}${again ? `<button type="button" class="btn ${wrong.length ? 'ghost' : 'primary'} again">再來一組</button>` : ''}<button type="button" class="btn ghost out">回上一頁</button></div></div></div>
      ${wrong.length ? `<h3 class="sub">這次答錯的</h3><ul class="plain">${wrong.map((w) => `<li>${itemVi(w)}<span class="muted">${esc(w.zh || w.note || '')}</span></li>`).join('')}</ul>` : ''}`;
    main.querySelector('.s-bar .bar span').style.width = '100%';
    main.querySelector('.s-count').textContent = '完成';
    stage.querySelector('.redo')?.addEventListener('click', () => session(shuffle(wrong).map((item) => ({ item })), { title, back, again }));
    stage.querySelector('.again')?.addEventListener('click', () => session(again(), { title, back, again }));
    stage.querySelector('.out').addEventListener('click', leave);
    stage.querySelector('.btn.primary')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  next();
}

/** 先出沒學過的，再出到期的，最後補熟練度低的。 */
function pick(items, n) {
  const rank = (i) => (store.level(i.id) < 0 ? 0 : store.isDue(i.id) ? 1 : 2 + store.level(i.id));
  return shuffle(items).sort((a, b) => rank(a) - rank(b)).slice(0, n);
}
const mixed = (L) => shuffle([...pick(L.words, 5), ...pick(L.exercises, 8), ...(hasVoice() ? pick(L.listen, 2) : [])]).map((item) => ({ item }));

/* ---------- 首頁 ---------- */

function home() {
  const due = dueItems().length;
  const cur = LESSONS.find((L) => known(lessonItems(L)) < lessonItems(L).length * 0.6) || LESSONS[LESSONS.length - 1];
  const streak = store.streak();
  const started = store.allStats().length > 0;
  show(`
  <section class="cover">
    <div class="label">
      <p class="label-top" lang="vi">Vở ôn tập</p>
      <h1 lang="vi">Tiếng Việt</h1>
      <dl><div><dt lang="vi">Họ tên</dt><dd lang="vi">Lynn</dd></div><div><dt>DAY</dt><dd>1 – ${LESSONS.length}</dd></div><div><dt lang="vi">Hôm nay</dt><dd>${store.doneToday()} 題</dd></div><div><dt lang="vi">Liên tục</dt><dd>${streak} 天</dd></div></dl>
    </div>
    <div class="now">
      ${due ? `<h2>今天有 ${due} 題該複習了</h2><p>快忘記的時候練最有效，先從這裡開始。</p><div class="row"><button type="button" class="btn primary go-due">開始複習</button><button type="button" class="btn ghost go-mix">全部隨機 15 題</button></div>`
      : started ? `<h2>今天的複習做完了</h2><p>接著學新的，或隨機抽考。</p><div class="row"><a class="btn primary" href="#/bai/${cur.n}">繼續 DAY ${cur.n}</a><button type="button" class="btn ghost go-mix">全部隨機 15 題</button></div>`
      : `<h2>從哪裡開始都可以</h2><p>做過的題目會自動排進複習：答對的隔幾天再出現，答錯的明天就回來。</p><div class="row"><a class="btn primary" href="#/bai/1">從 DAY 1 開始</a><button type="button" class="btn ghost go-mix">全部隨機 15 題</button></div>`}
    </div>
  </section>
  <section><h2 class="sec"><span lang="vi">Mục lục</span> 目錄</h2>
    <ol class="toc">${LESSONS.map((L) => { const all = lessonItems(L); const k = known(all); return `<li><a href="#/bai/${L.n}"><span class="toc-n">${L.n}</span><span class="toc-t"><b lang="vi">${esc(L.vi)}</b><span>${esc(L.zh)}</span></span><span class="toc-p">${bar(k, all.length, '已學')}<span>${pct(k, all.length)}%</span></span></a></li>`; }).join('')}</ol>
  </section>
  <p class="foot-note">教材整理自上課講義 DAY 1–${LESSONS.length}，編號和文件分頁相同。進度只存在這台裝置的瀏覽器，換裝置前可以到<button type="button" class="link open-set">設定</button>匯出。</p>`);
  main.querySelector('.go-due')?.addEventListener('click', startDue);
  main.querySelector('.go-mix').addEventListener('click', startMix);
  main.querySelector('.open-set').addEventListener('click', openSettings);
}
const listenable = (i) => i.kind !== 'N' || hasVoice();
const dueSet = () => shuffle(dueItems()).slice(0, 20).map((item) => ({ item }));
function startDue() { session(dueSet(), { title: '今天的複習', back: '#/on', again: dueItems().length > 20 ? dueSet : undefined }); }
function startMix() {
  const make = () => shuffle([...ITEMS.values()].filter((i) => listenable(i) && !lessonOf(i.lesson).readQ.includes(i))).slice(0, 15).map((item) => ({ item }));
  session(make(), { title: '全部隨機抽考', back: '#/', again: make });
}

/* ---------- 課程 ---------- */

const TABS = [['', '總覽'], ['am', '發音'], ['tu', '單字'], ['ngu', '文法'], ['nghe', '聽力'], ['doc', '閱讀'], ['noi', '口說']];
const hasTab = (L, k) => (k === 'am' ? L.sounds : k === 'doc' ? L.readings.length : true);

function lessonFrame(L, tab, inner) {
  show(`<header class="l-head"><a class="back" href="#/">目錄</a><p class="l-n"><b>DAY ${L.n}</b><span>${esc(L.date)}</span></p><h1 lang="vi">${esc(L.vi)}</h1><p class="l-zh">${esc(L.zh)}</p></header>
  <nav class="tabs" aria-label="DAY ${L.n}內容">${TABS.filter(([k]) => hasTab(L, k)).map(([k, t]) => `<a href="#/bai/${L.n}${k ? '/' + k : ''}"${k === tab ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  <div class="l-body">${inner}</div>`, `DAY ${L.n}`);
  const t = main.querySelector('.tabs [aria-current]');
  if (t) t.parentElement.scrollLeft = t.offsetLeft - 40;
}

function lesson(n, tab = '', sub) {
  const L = lessonOf(n);
  if (!L || !hasTab(L, tab) || !TABS.some(([k]) => k === tab)) { location.hash = '#/'; return; }
  ({ '': overview, am: sounds, tu: vocab, ngu: grammar, nghe: listening, doc: reading, noi: speaking })[tab](L, sub);
}

function overview(L) {
  const spokenN = L.speak.filter((s) => store.spoken(s.id)).length;
  const steps = [
    L.sounds && ['am', '發音', '六個聲調與容易混淆的字母', null],
    ['tu', '單字', `${L.words.length} 個，可以遮住自己考自己`, [known(L.words), L.words.length]],
    ['ngu', '文法', L.grammar.map((g) => g.t).slice(0, 3).join('、') + (L.grammar.length > 3 ? ` 等 ${L.grammar.length} 個` : ''), [known(L.exercises), L.exercises.length]],
    ['nghe', '聽力', '聽句子選意思，或直接聽寫', [known(L.listen), L.listen.length]],
    L.readings.length && ['doc', '閱讀', L.readings.map((r) => `${r.vi}（${r.zh}）`).join('、'), [known(L.readQ), L.readQ.length]],
    ['noi', '口說', '先聽問題，再開口回答', [spokenN, L.speak.length]],
  ].filter(Boolean);
  lessonFrame(L, '', `<div class="goal"><p><b>學完這天你會：</b>${esc(L.goal)}</p><button type="button" class="btn primary mix">綜合練習 15 題</button></div>
  <ol class="steps">${steps.map(([k, t, d, p]) => `<li><a href="#/bai/${L.n}/${k}"><b>${t}</b><span class="steps-d">${esc(d)}</span>${p ? `<span class="toc-p">${bar(p[0], p[1], t)}<span>${p[0]}/${p[1]}</span></span>` : '<span class="toc-p"></span>'}</a></li>`).join('')}</ol>`);
  const make = () => mixed(L);
  main.querySelector('.mix').addEventListener('click', () => session(make(), { title: `DAY ${L.n}綜合練習`, back: `#/bai/${L.n}`, again: make }));
}

function sounds(L) {
  lessonFrame(L, 'am', `${voiceNote()}
  <h2 class="sec">六個聲調</h2><p class="lead">同樣是 ma，聲調不同就是不同的字。點卡片聽，跟著線條的高低唸。</p>
  <div class="tones">${TONES.map((t) => `<button type="button" class="tone" data-say="${t.word}"><span class="tone-w" lang="vi">${t.word}</span><svg viewBox="0 0 100 64" aria-hidden="true"><path d="${t.path}"/></svg><b lang="vi">${t.name}</b><span>${t.zh}</span><span class="muted">${t.mean}</span><span class="tone-tip">${t.tip}</span></button>`).join('')}</div>
  <div class="panel tone-quiz"><h3>聽聲調小測驗</h3><div class="tq"></div></div>
  <h2 class="sec">母音</h2><div class="letters">${VOWELS.map(letter).join('')}</div>
  <h2 class="sec">容易混淆的子音</h2><p class="lead">你主攻南部口音，所以南北不同的都有標。${isHoaiMy() ? '現在唸的是 HoaiMy，南部口音。' : '目前用的是裝置內建語音，多半是北部口音，d、gi、s、tr、r、v 和 hỏi／ngã 請以老師的發音為準。'}</p><div class="letters">${CONSONANTS.map(letter).join('')}</div>`);
  const box = main.querySelector('.tq');
  let score = 0, n = 0;
  const ask = () => {
    if (!hasVoice()) { box.innerHTML = '<p class="muted">這個瀏覽器沒有越南語語音，暫時不能測驗。</p>'; return; }
    const t = TONES[Math.floor(Math.random() * TONES.length)];
    box.innerHTML = `<div class="row">${sayBtn(t.word, '再聽一次')}<span class="muted">${n ? `答對 ${score} / ${n}` : '按喇叭聽，再選你聽到的字'}</span></div><div class="choices tight">${TONES.map((x) => `<button type="button" class="choice" data-w="${x.word}"><span lang="vi">${x.word}</span></button>`).join('')}</div><div class="tq-fb" aria-live="polite"></div>`;
    box.querySelector('.say').dataset.say = t.word;
    box.querySelector('.say').setAttribute('aria-label', '再聽一次');
    box.querySelectorAll('.choice').forEach((b) => b.addEventListener('click', () => {
      n++;
      const same = isHoaiMy() && ['mả', 'mã'].includes(t.word) ? ['mả', 'mã'] : [t.word]; // 南部口音的 hỏi、ngã 同音
      const ok = same.includes(b.dataset.w); if (ok) score++;
      b.classList.add(ok ? 'is-ok' : 'is-no');
      same.forEach((w) => box.querySelector(`[data-w="${w}"]`).classList.add('is-ok'));
      box.querySelectorAll('.choice').forEach((c) => { c.disabled = true; });
      box.querySelector('.tq-fb').innerHTML = `<p>${ok ? '對，' : ''}是 <b lang="vi">${t.word}</b>（${t.name}）。${t.tip}</p><button type="button" class="btn primary small">下一題</button>`;
      box.querySelector('.tq-fb .btn').addEventListener('click', () => { ask(); speak(box.querySelector('.say').dataset.say); });
      box.querySelector('.tq-fb .btn').focus({ preventScroll: true });
    }));
  };
  ask();
}
const letter = ([l, w, zh, tip]) => `<button type="button" class="letter" data-say="${w}"><b lang="vi">${l}</b><span><span lang="vi">${w}</span> ${zh}</span><span class="muted">${tip}</span></button>`;
const voiceNote = () => (hasVoice() ? '' : '<p class="notice">這個瀏覽器找不到越南語語音，所以不會有聲音，聽力題會改成閱讀題。Mac 和 iPhone 可以到「系統設定 → 輔助使用 → 朗讀內容 → 系統聲音」加入越南語，或改用 Chrome、Edge 試試。</p>');

const LV = ['剛學', '有印象', '有印象', '熟悉', '熟悉', '熟練', '熟練'];
const lvTag = (id) => { const b = store.level(id); return b < 0 ? '' : `<span class="lv lv${Math.min(3, Math.ceil(b / 2))}">${LV[b]}</span>`; };
const wordRow = (w) => `<li class="word-row"><span class="w-vi"><span lang="vi">${esc(w.vi)}</span>${sayBtn(w.vi)}</span><span class="w-zh">${esc(w.zh)}</span><span class="w-ex">${w.ex ? `<span lang="vi">${esc(w.ex)}</span>${sayBtn(w.ex)} <span class="muted">${esc(w.exZh)}</span>` : ''}</span>${lvTag(w.id)}</li>`;

function vocab(L) {
  lessonFrame(L, 'tu', `${voiceNote()}<div class="tools"><button type="button" class="btn primary quiz">單字練習 12 題</button><button type="button" class="btn ghost match">配對遊戲</button>
  <div class="seg" role="group" aria-label="遮住一邊自己考自己"><button type="button" data-hide="" aria-pressed="true">全部顯示</button><button type="button" data-hide="zh" aria-pressed="false">遮中文</button><button type="button" data-hide="vi" aria-pressed="false">遮越文</button></div></div>
  <p class="muted cover-tip" hidden>點被遮住的格子就會顯示。</p>
  <div class="vocab">${L.vocab.map((g) => `<h2 class="sec">${esc(g.t)}</h2><ul class="words">${g.items.map(wordRow).join('')}</ul>`).join('')}</div>`);
  const box = main.querySelector('.vocab');
  main.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
    main.querySelectorAll('.seg button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    box.dataset.hide = b.dataset.hide;
    box.querySelectorAll('.open').forEach((x) => x.classList.remove('open'));
    main.querySelector('.cover-tip').hidden = !b.dataset.hide;
  }));
  box.addEventListener('click', (e) => { if (box.dataset.hide && !e.target.closest('.say')) e.target.closest('.word-row')?.classList.toggle('open'); });
  const make = () => shuffle(pick(L.words, 12)).map((item) => ({ item }));
  const back = `#/bai/${L.n}/tu`;
  main.querySelector('.quiz').addEventListener('click', () => session(make(), { title: `DAY ${L.n}單字`, back, again: make }));
  main.querySelector('.match').addEventListener('click', () => match(L, back));
}

function match(L, back) {
  const set = [];
  for (const w of pick(L.words.filter((x) => x.vi.length < 24 && x.zh.length < 14), 40)) if (set.length < 6 && !set.some((s) => s.zh === w.zh)) set.push(w);
  const miss = new Set();
  let left = set.length, sel = null, tries = 0;
  show(`<section class="session"><header class="s-head"><button type="button" class="btn ghost small quit">結束</button><h1>配對遊戲</h1><span class="s-count"></span></header><div class="match-grid"><div>${shuffle(set).map((w) => `<button type="button" class="m" data-id="${w.id}" data-s="vi" lang="vi">${esc(w.vi)}</button>`).join('')}</div><div>${shuffle(set).map((w) => `<button type="button" class="m" data-id="${w.id}" data-s="zh">${esc(w.zh)}</button>`).join('')}</div></div><div class="m-end" aria-live="polite"></div></section>`, '配對遊戲');
  const leave = () => { if (location.hash === back) route(); else location.hash = back; };
  main.querySelector('.quit').addEventListener('click', leave);
  const count = () => { main.querySelector('.s-count').textContent = `剩 ${left} 組`; };
  count();
  main.querySelectorAll('.m').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.s === 'vi') speak(b.textContent);
    if (!sel || sel.dataset.s === b.dataset.s) { sel?.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
    tries++;
    const a = sel; sel = null; a.classList.remove('sel');
    if (a.dataset.id === b.dataset.id) {
      for (const x of [a, b]) { x.classList.add('gone'); x.disabled = true; }
      store.record(a.dataset.id, miss.has(a.dataset.id) ? 'no' : 'ok');
      left--; count(); nav();
      if (!left) {
        main.querySelector('.m-end').innerHTML = `<div class="fb fb-ok"><p class="fb-head" lang="vi">Xong rồi!</p><p>${tries} 次配完 ${set.length} 組。</p><div class="fb-act"><button type="button" class="btn primary more">再玩一組</button><button type="button" class="btn ghost out">回單字</button></div></div>`;
        main.querySelector('.more').addEventListener('click', () => match(L, back));
        main.querySelector('.out').addEventListener('click', leave);
        main.querySelector('.more').focus({ preventScroll: true });
      }
    } else {
      miss.add(a.dataset.s === 'vi' ? a.dataset.id : b.dataset.id);
      for (const x of [a, b]) { x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 400); }
    }
  }));
}

function grammar(L, id) {
  let k = L.grammar.findIndex((g) => g.id === id);
  if (k < 0) k = 0;
  const g = L.grammar[k];
  const link = (x) => `#/bai/${L.n}/ngu/${x.id}`;
  lessonFrame(L, 'ngu', `<div class="g-wrap"><nav class="g-nav" aria-label="文法點">${L.grammar.map((x, i) => `${x.part ? `<b class="g-part">${esc(x.part)}</b>` : ''}<a href="${link(x)}"${i === k ? ' aria-current="page"' : ''}><span lang="vi">${esc(x.t)}</span><span class="muted">${known(x.q)}/${x.q.length}</span></a>`).join('')}</nav>
  <article class="g-main"><h2>${tx(g.t)}</h2><p class="g-zh">${esc(g.zh)}</p>
  <p class="pat">${g.pat.split(' ／ ').map((p) => `<span>${esc(p)}</span>`).join('')}</p>
  ${g.note.split('\n').map((p) => `<p>${esc(p)}</p>`).join('')}
  <ul class="exs">${g.ex.map((e) => `<li><span class="exs-vi"><span lang="vi">${esc(e.vi)}</span>${sayBtn(e.vi)}</span><span class="muted">${esc(e.zh)}</span></li>`).join('')}</ul>
  <section class="panel try"><header><h3>換你試試</h3><span class="muted try-n"></span></header><div class="try-stage"></div></section></article></div>`);
  const cur = main.querySelector('.g-nav [aria-current]');
  cur.parentElement.scrollLeft = cur.offsetLeft - 40;
  const stage = main.querySelector('.try-stage');
  // 照講義順序：選擇 → 填空 → 重組 → 改錯 → 翻譯，由易到難
  const order = 'CFOXT';
  const qs = [...g.q].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
  let i = 0, right = 0;
  const step = () => {
    if (i >= qs.length) {
      const nx = L.grammar[k + 1];
      main.querySelector('.try-n').textContent = '';
      stage.innerHTML = `<div class="fb fb-ok"><p class="fb-head" lang="vi">Xong rồi!</p><p>${qs.length} 題答對 ${right} 題。</p><div class="fb-act">${nx ? `<a class="btn primary" href="${link(nx)}">下一個：${tx(nx.t)}</a>` : `<a class="btn primary" href="#/bai/${L.n}/nghe">去練聽力</a>`}<button type="button" class="btn ghost re">重做一次</button></div></div>`;
      stage.querySelector('.re').addEventListener('click', () => { i = 0; right = 0; step(); });
      return;
    }
    main.querySelector('.try-n').textContent = `${i + 1} / ${qs.length}`;
    const it = qs[i];
    mountExercise(stage, it, {
      onAnswer(r) { if (r === 'override') { store.amend(it.id); right++; } else { store.record(it.id, r); if (r !== 'no') right++; } nav(); },
      onNext() { i++; step(); stage.closest('.try').scrollIntoView({ block: 'nearest' }); },
    });
  };
  // 第一次進來不自動聚焦到輸入框，避免畫面跳到下面
  step();
  document.activeElement?.blur?.();
  window.scrollTo(0, 0);
}

function listening(L) {
  lessonFrame(L, 'nghe', `${voiceNote()}<p class="lead">老師上課的方式：先不看文字，聽完說出意思。可以選意思，也可以挑戰聽寫。</p>
  <div class="tools"><button type="button" class="btn primary a">聽句子選意思</button>${hasVoice() ? '<button type="button" class="btn ghost b">聽寫</button>' : ''}</div>
  <details class="panel"><summary>看全部句子（建議練完再打開）</summary><ul class="exs">${L.listen.map((e) => `<li><span class="exs-vi"><span lang="vi">${esc(e.vi)}</span>${sayBtn(e.vi)}</span><span class="muted">${esc(e.zh)}</span></li>`).join('')}</ul></details>`);
  const back = `#/bai/${L.n}/nghe`;
  const go = (mode, title) => { const make = () => shuffle(pick(L.listen, 12)).map((item) => ({ item, mode })); session(make(), { title, back, again: make }); };
  main.querySelector('.a').addEventListener('click', () => go('choose', '聽力'));
  main.querySelector('.b')?.addEventListener('click', () => go('dict', '聽寫'));
}

function reading(L, sub) {
  const k = L.readings[sub] ? Number(sub) : 0;
  const R = L.readings[k];
  const nx = L.readings[k + 1];
  const pickR = L.readings.length > 1 ? `<nav class="r-nav" aria-label="短文">${L.readings.map((r, i) => `<a href="#/bai/${L.n}/doc/${i}"${i === k ? ' aria-current="page"' : ''}>${esc(r.zh)}</a>`).join('')}</nav>` : '';
  const all = R.p.flat();
  lessonFrame(L, 'doc', `${voiceNote()}${pickR}<div class="tools"><button type="button" class="btn ghost small zh-all" aria-pressed="false">顯示全部翻譯</button>${hasVoice() ? '<button type="button" class="btn ghost small play">朗讀全文</button>' : ''}<span class="muted">點句子看翻譯</span></div>
  <article class="read"><h2 lang="vi">${esc(R.vi)}</h2><p class="g-zh">${esc(R.zh)}</p>${R.p.map((p) => `<p>${p.map((s) => `<span class="sent"><button type="button" lang="vi" data-i="${all.indexOf(s)}" aria-expanded="false">${esc(s.vi)}</button> <span class="sent-zh" hidden>${esc(s.zh)}</span></span>`).join(' ')}</p>`).join('')}</article>
  <button type="button" class="btn primary ask">回答 ${R.q.length} 個問題</button><div class="read-q panel" hidden></div>`);
  const sents = [...main.querySelectorAll('.sent')];
  const set = (s, on) => { s.querySelector('.sent-zh').hidden = !on; s.querySelector('button').setAttribute('aria-expanded', on); };
  sents.forEach((s, i) => s.querySelector('button').addEventListener('click', () => { const on = s.querySelector('.sent-zh').hidden; set(s, on); if (on) speak(all[i].vi); }));
  main.querySelector('.zh-all').addEventListener('click', (e) => { const on = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', on); e.target.textContent = on ? '收起翻譯' : '顯示全部翻譯'; sents.forEach((s) => set(s, on)); });
  main.querySelector('.play')?.addEventListener('click', () => speak(all.map((s) => s.vi)));
  // 題目放在短文下面，作答時可以回頭看文章
  main.querySelector('.ask').addEventListener('click', (e) => {
    e.target.hidden = true;
    const box = main.querySelector('.read-q');
    box.hidden = false;
    let i = 0, right = 0;
    const step = () => {
      if (i >= R.q.length) { box.innerHTML = `<div class="fb fb-ok"><p class="fb-head" lang="vi">Xong rồi!</p><p>${R.q.length} 題答對 ${right} 題。</p><div class="fb-act">${nx ? `<a class="btn primary" href="#/bai/${L.n}/doc/${k + 1}">下一篇：${esc(nx.zh)}</a>` : `<a class="btn primary" href="#/bai/${L.n}/noi">去練口說</a>`}</div></div>`; return; }
      mountExercise(box, R.q[i], { onAnswer(r) { store.record(R.q[i].id, r); if (r !== 'no') right++; nav(); }, onNext() { i++; step(); } });
      box.scrollIntoView({ block: 'nearest' });
    };
    step();
  });
}

function speaking(L) {
  let i = Math.max(0, L.speak.findIndex((s) => !store.spoken(s.id)));
  let rec = null, url = null, token = 0;
  lessonFrame(L, 'noi', `${voiceNote()}<p class="lead">先按喇叭聽問題，試著直接用越南語回答，卡住再看提示。錄音只留在這個頁面，離開就消失。</p><div class="panel talk"></div>`);
  const box = main.querySelector('.talk');
  const drop = () => { token++; rec?.cancel(); rec = null; if (url) URL.revokeObjectURL(url); url = null; };
  const draw = () => {
    drop();
    const s = L.speak[i];
    const voice = hasVoice();
    box.innerHTML = `<header><h3>問題 ${i + 1} / ${L.speak.length}</h3>${store.spoken(s.id) ? '<span class="lv lv2">說過了</span>' : ''}</header>
      <div class="talk-q">${sayBtn(s.vi, '聽問題').replace('class="say"', 'class="say say-big"')}<div class="talk-t"${voice ? ' hidden' : ''}><p class="mid" lang="vi">${esc(s.vi)}</p><p class="muted">${esc(s.zh)}</p></div></div>
      <div class="row">${voice ? '<button type="button" class="btn ghost small t1">看題目</button>' : ''}<button type="button" class="btn ghost small t2">看開頭提示</button>${canRecord() ? '<button type="button" class="btn ghost small rec">錄下回答</button>' : ''}</div>
      <p class="hint" hidden><span lang="vi">${esc(s.hint)}</span></p><div class="play-back" aria-live="polite"></div>
      <div class="fb-act"><button type="button" class="btn primary ok">我說完了，下一題</button>${i ? '<button type="button" class="btn ghost prev">上一題</button>' : ''}</div>`;
    box.querySelector('.t1')?.addEventListener('click', (e) => { box.querySelector('.talk-t').hidden = false; e.target.remove(); });
    box.querySelector('.t2').addEventListener('click', (e) => { box.querySelector('.hint').hidden = false; e.target.remove(); });
    box.querySelector('.prev')?.addEventListener('click', () => { i--; draw(); });
    box.querySelector('.ok').addEventListener('click', () => { store.setSpoken(s.id); i = (i + 1) % L.speak.length; draw(); });
    const pb = box.querySelector('.play-back');
    box.querySelector('.rec')?.addEventListener('click', async (e) => {
      const b = e.currentTarget;
      if (rec) { rec.stop(); rec = null; b.textContent = '重新錄音'; b.classList.remove('on'); return; }
      hush();
      const my = ++token;
      try {
        const r = await recorder((u) => { if (my !== token) { URL.revokeObjectURL(u); return; } if (url) URL.revokeObjectURL(url); url = u; pb.innerHTML = `<audio controls src="${u}"></audio>`; });
        if (my !== token) { r.cancel(); return; }
        rec = r; b.textContent = '停止錄音'; b.classList.add('on'); pb.textContent = '';
      } catch { pb.innerHTML = '<p class="notice">無法使用麥克風。請在瀏覽器網址列允許這個網站使用麥克風後再試一次。</p>'; }
    });
  };
  draw();
  cleanup = drop;
}

/* ---------- 複習與單字本 ---------- */

function review() {
  const due = dueItems().length;
  const weak = weakItems();
  const t = store.today();
  const st = store.allStats().filter(([id]) => ITEMS.has(id));
  const soon = [1, 2, 3, 4, 5, 6, 7].map((d) => st.filter(([, s]) => s.d === t + d).length);
  const max = Math.max(1, ...soon);
  const wd = '日一二三四五六';
  show(`<header class="p-head"><h1>複習</h1><p>答對的題目會隔 1、3、7、14、30、60 天再出現，答錯的隔天回來。</p></header>
  <section class="panel due"><div><h2>${due ? `今天 ${due} 題` : '今天沒有到期的題目'}</h2><p class="muted">${due > 20 ? '一次練 20 題，可以分幾次做完。' : due ? '大約幾分鐘就能做完。' : st.length ? '想多練的話，可以抽考或練常錯題。' : '先去做幾題，做過的就會排進來。'}</p></div><div class="row"><button type="button" class="btn ${due ? 'primary' : 'ghost'} go-due" ${due ? '' : 'hidden'}>開始複習</button><button type="button" class="btn ghost go-mix">隨機 15 題</button></div></section>
  ${st.length ? `<h2 class="sec">接下來七天</h2><ul class="week">${soon.map((n, k) => `<li><span class="wk-n">${n}</span><span class="wk-b" style="height:${Math.round((n / max) * 64) + 2}px"></span><span class="muted">${k === 0 ? '明天' : '週' + wd[new Date(Date.now() + (k + 1) * 864e5).getDay()]}</span></li>`).join('')}</ul>` : ''}
  <h2 class="sec">常錯的題目${weak.length ? `（${weak.length}）` : ''}</h2>
  ${weak.length ? `<div class="tools"><button type="button" class="btn primary go-weak">練這些題目</button></div><ul class="plain">${weak.slice(0, 40).map((w) => `<li>${itemVi(w)}<span class="muted">${esc(w.zh || '')}</span><a class="muted" href="#/bai/${w.lesson}">DAY ${w.lesson}</a></li>`).join('')}</ul>` : '<p class="muted">目前沒有。答錯過、還沒練熟的題目會列在這裡。</p>'}`, '複習');
  main.querySelector('.go-due').addEventListener('click', startDue);
  main.querySelector('.go-mix').addEventListener('click', startMix);
  main.querySelector('.go-weak')?.addEventListener('click', () => session(shuffle(weakItems().slice(0, 20)).map((item) => ({ item })), { title: '常錯的題目', back: '#/on' }));
}

function words() {
  show(`<header class="p-head"><h1>單字本</h1></header><div class="tools"><label class="sr" for="q">搜尋單字</label><input id="q" type="search" placeholder="搜尋越南文或中文，不打聲調也可以"><label class="sr" for="ls">課次</label><select id="ls"><option value="">全部課次</option>${LESSONS.map((L) => `<option value="${L.n}">DAY ${L.n}　${esc(L.vi)}</option>`).join('')}</select><span class="muted cnt" aria-live="polite"></span></div><ul class="words"></ul>`, '單字本');
  const all = LESSONS.flatMap((L) => L.words);
  const q = main.querySelector('#q'), ls = main.querySelector('#ls');
  const draw = () => {
    const raw = q.value.trim().toLowerCase().normalize('NFC');
    const b = bare(raw);
    const r = all.filter((w) => (!ls.value || w.lesson === Number(ls.value)) && (!raw || w.zh.includes(raw) || (raw === b ? bare(`${w.vi} ${w.ex || ''}`).includes(b) : `${w.vi} ${w.ex || ''}`.toLowerCase().includes(raw)) && b));
    main.querySelector('.cnt').textContent = `${r.length} 個`;
    main.querySelector('.words').innerHTML = r.map(wordRow).join('') || '<li class="muted empty">找不到，換個關鍵字試試。</li>';
  };
  q.addEventListener('input', draw); ls.addEventListener('change', draw);
  draw();
}

/* ---------- 設定 ---------- */

const dlg = document.querySelector('#settings');
function applyTheme() {
  const t = store.settings().theme;
  if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
}
function openSettings() {
  const s = store.settings();
  dlg.querySelector('#voice').innerHTML = speakers().map((v) => `<option value="${esc(v.id)}"${v.id === s.speaker ? ' selected' : ''}>${esc(v.name)}</option>`).join('') || '<option value="">沒有越南語語音</option>';
  dlg.querySelector('.v-note').hidden = !hasVoice() || speakers()[0].name.startsWith('HoaiMy');
  dlg.querySelector('#voice').disabled = !hasVoice();
  dlg.querySelector('#rate').value = s.rate;
  dlg.querySelector('#theme').value = s.theme;
  dlg.querySelector('.msg').textContent = store.canSave ? '' : '這個瀏覽器不允許儲存，關掉頁面後進度會消失。';
  dlg.showModal();
}
document.querySelector('.gear').addEventListener('click', openSettings);
dlg.querySelector('#voice').addEventListener('change', (e) => { store.setSetting('speaker', e.target.value); speak(SAMPLE); });
dlg.querySelector('#rate').addEventListener('change', (e) => { store.setSetting('rate', Number(e.target.value)); speak(SAMPLE); });
dlg.querySelector('#theme').addEventListener('change', (e) => { store.setSetting('theme', e.target.value); applyTheme(); });
dlg.querySelector('.exp').addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([store.exportData()], { type: 'application/json' }));
  a.download = `lynnviet-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
dlg.querySelector('.imp').addEventListener('change', async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  const msg = dlg.querySelector('.msg');
  try { msg.textContent = `已匯入 ${store.importData(await f.text())} 題的進度。`; route(); } catch { msg.textContent = '這不是 lynnViet 匯出的檔案，進度沒有變動。'; }
  e.target.value = '';
});
const rs = dlg.querySelector('.reset');
rs.addEventListener('click', () => {
  if (rs.dataset.sure) { store.reset(); delete rs.dataset.sure; rs.textContent = '清除進度'; dlg.querySelector('.msg').textContent = '進度已清除。'; route(); }
  else { rs.dataset.sure = 1; rs.textContent = '確定清除？無法復原'; }
});
dlg.addEventListener('close', () => { delete rs.dataset.sure; rs.textContent = '清除進度'; });
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

/* ---------- 路由 ---------- */

function route() {
  const [, a, b, c, d] = location.hash.split('/');
  if (a === 'bai') lesson(b, c, d);
  else if (a === 'on') review();
  else if (a === 'tu') words();
  else home();
}
window.addEventListener('hashchange', route);
// 語音清單常在載入後才出現；只在還沒開始作答時重畫
let voiceKnown = hasVoice();
onVoices(() => { if (hasVoice() !== voiceKnown) { voiceKnown = hasVoice(); if (!main.querySelector('.session')) route(); } });
applyTheme();
route();
