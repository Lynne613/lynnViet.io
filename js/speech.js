import { settings } from './store.js';

const synth = window.speechSynthesis;
let voices = [];
const listeners = new Set();
function load() {
  voices = synth ? synth.getVoices().filter((v) => /^vi([-_]|$)/i.test(v.lang)) : [];
  listeners.forEach((f) => f());
}
if (synth) { load(); synth.addEventListener?.('voiceschanged', load); }

export const viVoices = () => voices;
export const hasVoice = () => voices.length > 0;
export const onVoices = (f) => { listeners.add(f); };

/** 去掉不該唸出來的部分：括號說明、斜線後的替代說法。 */
export const spokenText = (s) => s.split(' / ')[0].replace(/（.*?）/g, '').replace(/[…→]/g, ' ').replace(' – ', ', ').trim();

export function speak(text, { slow = false } = {}) {
  if (!hasVoice()) return false;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(spokenText(text));
  const s = settings();
  u.voice = voices.find((v) => v.voiceURI === s.voice) || voices[0];
  u.lang = 'vi-VN';
  u.rate = slow ? 0.55 : s.rate;
  synth.speak(u);
  return true;
}
export const hush = () => synth?.cancel();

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
