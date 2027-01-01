import { settings } from './store.js';
import { spokenText, audioKey } from './texts.js';
import clipKeys from '../audio/index.js';

// 朗讀順序：HoaiMy 音檔 → 瀏覽器內建的 HoaiMy（Microsoft Edge）→ 裝置的越南語語音。
const CLIPS = new Set(clipKeys);
const HOAIMY = /hoai\s*my/i;
const synth = window.speechSynthesis;
const player = new Audio(); // 共用同一個播放器，iPhone 才允許連續播放
let voices = [];
let turn = 0;
const listeners = new Set();
function load() {
  voices = synth ? synth.getVoices().filter((v) => /^vi([-_]|$)/i.test(v.lang)) : [];
  listeners.forEach((f) => f());
}
if (synth) { load(); synth.addEventListener?.('voiceschanged', load); }

const chosen = () => voices.find((v) => v.voiceURI === settings().speaker);
const deviceVoice = () => chosen() || voices.find((v) => HOAIMY.test(v.name)) || voices[0];

export { spokenText };
export const hasVoice = () => CLIPS.size > 0 || voices.length > 0;
export const onVoices = (f) => { listeners.add(f); };
/** 現在唸的是不是 HoaiMy（南部口音）。 */
export const isHoaiMy = () => (CLIPS.size > 0 && !chosen()) || HOAIMY.test(deviceVoice()?.name || '');
/** 設定裡的語音選單。value 空白＝自動，有 HoaiMy 就用 HoaiMy。 */
export function speakers() {
  const own = CLIPS.size > 0 || voices.some((v) => HOAIMY.test(v.name));
  const first = own ? 'HoaiMy（南部）' : voices[0] && `自動（目前是 ${voices[0].name}）`;
  if (!first) return [];
  return [{ id: '', name: first }, ...voices.filter((v) => !HOAIMY.test(v.name)).map((v) => ({ id: v.voiceURI, name: v.name }))];
}

function playClip(text, rate) {
  return new Promise((done, fail) => {
    player.onended = done;
    player.onerror = fail;
    player.src = new URL(`../audio/${audioKey(text)}.mp3`, import.meta.url).href;
    player.defaultPlaybackRate = rate;
    player.playbackRate = rate;
    player.play().catch(fail);
  });
}
function playVoice(text, rate) {
  return new Promise((done) => {
    const v = deviceVoice();
    if (!v) { done(); return; }
    const u = new SpeechSynthesisUtterance(spokenText(text));
    u.voice = v;
    u.lang = 'vi-VN';
    u.rate = rate;
    u.onend = done;
    u.onerror = done;
    synth.speak(u);
  });
}

/** text 可以是一句，或一串要依序唸的句子。 */
export async function speak(text, { slow = false } = {}) {
  if (!hasVoice()) return;
  hush();
  const my = turn;
  const rate = slow ? 0.55 : settings().rate;
  for (const t of [text].flat()) {
    const clip = !chosen() && CLIPS.has(audioKey(t));
    if (clip) {
      try { await playClip(t, rate); } catch { if (my === turn) await playVoice(t, rate); }
    } else await playVoice(t, rate);
    if (my !== turn) return;
  }
}
export function hush() {
  turn++;
  player.pause();
  synth?.cancel();
}

// 錄音只留在記憶體，離開頁面就清掉。
export const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
export async function recorder(onStop) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const rec = new MediaRecorder(stream);
  const chunks = [];
  let keep = true;
  rec.ondataavailable = (e) => chunks.push(e.data);
  rec.onstop = () => {
    stream.getTracks().forEach((t) => t.stop());
    if (keep) onStop(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })));
  };
  rec.start();
  return { stop: () => rec.state !== 'inactive' && rec.stop(), cancel: () => { keep = false; if (rec.state !== 'inactive') rec.stop(); } };
}
