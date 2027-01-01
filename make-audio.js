// 用 Azure 語音服務把全站句子唸成 HoaiMy（南部口音）音檔，存到 audio/。
// 執行：node make-audio.js　　只看還缺幾句：node make-audio.js --list
// 中斷後再執行一次會接著做。金鑰只在執行時使用，不會存檔。
import { writeFileSync, renameSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { LESSONS } from './js/content.js';
import * as SOUNDS from './content/sounds.js';
import { allTexts } from './js/texts.js';

const DIR = new URL('./audio/', import.meta.url);
const file = (k) => new URL(`${k}.mp3`, DIR);
const has = (k) => existsSync(file(k)) && statSync(file(k)).size > 0;
const sleep = (ms) => new Promise((r) => { setTimeout(r, ms); });
const texts = allTexts(LESSONS, SOUNDS);
mkdirSync(DIR, { recursive: true });

function writeIndex() {
  const keys = [...texts.keys()].filter(has).sort();
  writeFileSync(new URL('index.js', DIR), `// 由 make-audio.js 產生：已有 HoaiMy 音檔的句子代號。\nexport default ${JSON.stringify(keys)};\n`);
  return keys.length;
}

const todo = [...texts].filter(([k]) => !has(k));
console.log(`全站 ${texts.size} 句，還缺 ${todo.length} 句（${todo.reduce((n, [, t]) => n + t.length, 0)} 字）。`);
if (process.argv.includes('--list') || !todo.length) { console.log(`目前有 ${writeIndex()} 句音檔。`); process.exit(0); }

const rl = createInterface({ input: process.stdin, output: process.stdout });
const region = (await rl.question('Azure 區域（例如 eastasia）：')).trim().toLowerCase();
if (!/^[a-z0-9]+$/.test(region)) { console.error('區域格式不對，請貼 Azure 頁面上「位置／區域」的英文代碼。'); process.exit(1); }
rl.close();
/** 逐字讀取，畫面上什麼都不顯示。 */
function hidden(prompt) {
  process.stdout.write(prompt);
  const { stdin } = process;
  stdin.setRawMode?.(true);
  stdin.setEncoding('utf8');
  stdin.resume();
  return new Promise((done) => {
    let v = '';
    const on = (chunk) => {
      for (const c of chunk) {
        if (c === '\u0003') { stdin.setRawMode?.(false); process.exit(130); }
        if (c === '\r' || c === '\n') { stdin.off('data', on); stdin.setRawMode?.(false); stdin.pause(); done(v.trim()); return; }
        if (c === '\u007f') v = v.slice(0, -1); else v += c;
      }
    };
    stdin.on('data', on);
  });
}
const key = (await hidden('Azure 金鑰（輸入時不會顯示，貼上後按 Enter）：')).replace(/[^\x21-\x7e]|\[20[01]~/g, '');
console.log('');
if (!key) { console.error('沒有輸入金鑰。'); process.exit(1); }

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
async function voice(text) {
  for (let i = 0; i < 8; i++) {
    let r;
    try {
      r = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
        method: 'POST',
        headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'audio-builder' },
        body: `<speak version="1.0" xml:lang="vi-VN"><voice name="vi-VN-HoaiMyNeural">${esc(text)}</voice></speak>`,
        signal: AbortSignal.timeout(30000),
      });
    } catch (e) { console.log(`\n連線失敗（${e.cause?.code || e.name}），稍後重試。`); await sleep(5000); continue; }
    if (r.ok) { const b = Buffer.from(await r.arrayBuffer()); if (b.length) return b; }
    else if (r.status === 401 || r.status === 403) throw new Error('金鑰或區域不正確。請確認兩個都來自同一個 Speech 資源。');
    else if (r.status !== 429 && r.status < 500) throw new Error(`微軟拒絕這一句（${r.status}）：${text}`);
    await sleep(Math.max(Number(r.headers.get('retry-after')) || 0, 10) * 1000); // 超過每分鐘上限，等一下
  }
  throw new Error(`重試多次仍失敗：${text}`);
}

const GAP = process.env.AUDIO_GAP_MS ? Number(process.env.AUDIO_GAP_MS) : 3100; // 免費方案每 60 秒最多 20 句
console.log(`開始產生，預計約 ${Math.ceil((todo.length * GAP) / 60000)} 分鐘。可以隨時按 Ctrl + C，之後再接著做。`);
process.on('SIGINT', () => { console.log(`\n已暫停，目前有 ${writeIndex()} 句音檔。`); process.exit(130); });
try {
  for (const [i, [k, t]] of todo.entries()) {
    const at = Date.now();
    const tmp = new URL(`${k}.part`, DIR);
    writeFileSync(tmp, await voice(t));
    renameSync(tmp, file(k));
    process.stdout.write(`\r${i + 1} / ${todo.length}`);
    if (i % 50 === 49) writeIndex();
    await sleep(Math.max(0, GAP - (Date.now() - at)));
  }
  console.log(`\n完成，共 ${writeIndex()} 句音檔。`);
} catch (e) { writeIndex(); console.error(`\n${e.message}`); process.exit(1); }
