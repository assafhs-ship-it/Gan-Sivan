const APP_VERSION = '7.7';

// Each letter is drawn on a 200x200 board. `strokes` are SVG paths, in the
// order the child writes them; each path runs in the writing direction.
const LETTERS = [
  { ch: 'א', name: 'אלף',  strokes: ['M55,45 L150,160', 'M148,42 L113,112', 'M82,80 L62,160'] },
  { ch: 'ב', name: 'בית',  strokes: ['M55,50 L125,50 Q145,50 145,70 L145,155', 'M40,155 L165,155'] },
  { ch: 'ג', name: 'גימל', strokes: ['M72,50 L122,50 L130,155', 'M127,118 L72,155'] },
  { ch: 'ד', name: 'דלת',  strokes: ['M45,50 L160,50', 'M140,50 L140,155'] },
  { ch: 'ה', name: 'הא',   strokes: ['M50,50 L135,50 Q150,50 150,65 L150,155', 'M60,92 L60,155'] },
  { ch: 'ו', name: 'וו',   strokes: ['M82,50 L108,50 L108,155'] },
  { ch: 'ז', name: 'זין',  strokes: ['M68,50 L135,50', 'M102,50 L102,155'] },
  { ch: 'ח', name: 'חית',  strokes: ['M55,50 L135,50 Q150,50 150,65 L150,155', 'M55,50 L55,155'] },
  { ch: 'ט', name: 'טית',  strokes: ['M60,50 L60,140 Q60,155 75,155 L135,155 Q150,155 150,140 L150,65 Q150,50 135,50 L105,50 L105,78'] },
  { ch: 'י', name: 'יוד',  strokes: ['M85,50 L112,50 L112,100'] },
  { ch: 'כ', name: 'כף',   strokes: ['M55,50 L125,50 Q150,50 150,75 L150,130 Q150,155 125,155 L55,155'] },
  { ch: 'ל', name: 'למד',  strokes: ['M72,28 L72,78 L140,78 L140,108 L100,160'] },
  { ch: 'מ', name: 'מם',   strokes: ['M88,50 L135,50 Q150,50 150,65 L150,155 L100,155', 'M88,50 L60,85 L60,155'] },
  { ch: 'נ', name: 'נון',  strokes: ['M78,50 L125,50 L125,155 L62,155'] },
  { ch: 'ס', name: 'סמך',  strokes: ['M60,50 L150,50 L150,120 Q150,155 105,155 Q60,155 60,120 L60,50'] },
  { ch: 'ע', name: 'עין',  strokes: ['M145,50 L145,110 Q145,155 95,155 L50,155', 'M80,50 L95,150'] },
  { ch: 'פ', name: 'פא',   strokes: ['M55,50 L125,50 Q150,50 150,75 L150,130 Q150,155 125,155 L55,155', 'M55,50 L55,100 L100,100'] },
  { ch: 'צ', name: 'צדי',  strokes: ['M60,50 L145,155 L55,155', 'M140,50 L108,108'] },
  { ch: 'ק', name: 'קוף',  strokes: ['M55,50 L150,50 L150,100 L110,135', 'M65,88 L65,180'] },
  { ch: 'ר', name: 'ריש',  strokes: ['M50,50 L130,50 Q150,50 150,70 L150,155'] },
  { ch: 'ש', name: 'שין',  strokes: ['M50,50 L50,125 Q50,155 80,155 L120,155 Q150,155 150,125 L150,50', 'M100,50 L80,150'] },
  { ch: 'ת', name: 'תו',   strokes: ['M50,50 L135,50 Q150,50 150,65 L150,155', 'M80,50 L80,155 L50,155'] },
];

// The five final letters, written like LETTERS. `base` is the index in LETTERS of the
// regular form; `audio` is the file with the spoken name.
const FINALS = [
  { ch: 'ך', name: 'כף סופית',  base: 10, audio: 'final-1', strokes: ['M50,50 L130,50 Q150,50 150,70 L150,182'] },
  { ch: 'ם', name: 'מם סופית',  base: 12, audio: 'final-2', strokes: ['M60,50 L150,50 L150,155 L60,155 L60,50'] },
  { ch: 'ן', name: 'נון סופית', base: 13, audio: 'final-3', strokes: ['M86,50 L108,50 L108,182'] },
  { ch: 'ף', name: 'פא סופית',  base: 16, audio: 'final-4', strokes: ['M55,50 L125,50 Q150,50 150,75 L150,182', 'M55,50 L55,100 L100,100'] },
  { ch: 'ץ', name: 'צדי סופית', base: 17, audio: 'final-5', strokes: ['M62,50 L100,105 L100,182', 'M140,50 L108,100'] },
];

// Number names 0-20, as spoken when counting; the sound of n is audio/numbers/<nn>.m4a.
const NUMBERS = ['אפס', 'אחת', 'שתיים', 'שלוש', 'ארבע', 'חמש', 'שש', 'שבע', 'שמונה', 'תשע', 'עשר',
  'אחת עשרה', 'שתים עשרה', 'שלוש עשרה', 'ארבע עשרה', 'חמש עשרה', 'שש עשרה', 'שבע עשרה', 'שמונה עשרה', 'תשע עשרה', 'עשרים'];

// The digits 0-9 for tracing, written like LETTERS.
const DIGITS = [
  { ch: '0', strokes: ['M100,40 C68,40 56,70 56,100 C56,130 68,160 100,160 C132,160 144,130 144,100 C144,70 132,40 100,40'] },
  { ch: '1', strokes: ['M72,68 L106,40 L106,160'] },
  { ch: '2', strokes: ['M62,72 C62,30 140,30 138,74 C137,100 92,124 60,160 L146,160'] },
  { ch: '3', strokes: ['M62,56 C80,32 138,34 136,68 C135,90 116,98 96,98 C120,98 142,108 142,130 C142,166 80,170 58,142'] },
  { ch: '4', strokes: ['M118,40 L56,124 L150,124', 'M118,40 L118,160'] },
  { ch: '5', strokes: ['M72,40 L66,92 C86,78 140,80 140,120 C140,166 80,168 58,142', 'M72,40 L138,40'] },
  { ch: '6', strokes: ['M130,48 C96,34 58,74 58,116 C58,150 80,162 100,162 C124,162 142,146 142,122 C142,98 122,86 100,86 C80,86 62,98 58,118'] },
  { ch: '7', strokes: ['M58,40 L145,40 L92,160'] },
  { ch: '8', strokes: ['M132,58 C125,34 70,34 66,62 C64,84 136,112 138,138 C138,168 62,168 62,138 C62,112 136,84 132,58'] },
  { ch: '9', strokes: ['M138,75 C138,50 122,38 100,38 C78,38 62,54 62,76 C62,98 78,112 100,112 C122,112 138,98 138,75 L134,160'] },
].map((d, n) => ({ ...d, name: NUMBERS[n] }));

// Picture words for "מה מתחיל ב", one row per letter in LETTERS order. Each is
// [word, picture, vocalized word]; its sound is audio/words/<letter>-<n>.m4a.
const WORDS = [
  [['אריה', '🦁', 'אַרְיֵה'], ['אבטיח', '🍉', 'אֲבַטִּיחַ'], ['אננס', '🍍', 'אֲנָנָס'], ['אוזן', '👂', 'אֹזֶן'], ['אף', '👃', 'אַף']],  // א
  [['בלון', '🎈', 'בָּלוֹן'], ['בננה', '🍌', 'בָּנָנָה'], ['בית', '🏠', 'בַּיִת'], ['ברווז', '🦆', 'בַּרְוָז']],  // ב
  [['גזר', '🥕', 'גֶּזֶר'], ['גלידה', '🍦', 'גְּלִידָה'], ['גמל', '🐫', 'גָּמָל'], ['גיטרה', '🎸', 'גִּיטָרָה']],  // ג
  [['דג', '🐟', 'דָּג'], ['דבורה', '🐝', 'דְּבוֹרָה'], ['דוב', '🐻', 'דֹּב'], ['דלת', '🚪', 'דֶּלֶת']],  // ד
  [['הר', '⛰️', 'הַר'], ['היפופוטם', '🦛', 'הִיפּוֹפּוֹטָם']],  // ה
  [['ורד', '🌹', 'וֶרֶד'], ['וופל', '🧇', 'וָפֶל']],  // ו
  [['זברה', '🦓', 'זֶבְּרָה'], ['זאב', '🐺', 'זְאֵב'], ['זחל', '🐛', 'זַחַל']],  // ז
  [['חתול', '🐱', 'חָתוּל'], ['חילזון', '🐌', 'חִלָּזוֹן'], ['חזיר', '🐷', 'חֲזִיר'], ['חציל', '🍆', 'חָצִיל']],  // ח
  [['טלפון', '☎️', 'טֶלֶפוֹן'], ['טרקטור', '🚜', 'טְרַקְטוֹר'], ['טווס', '🦚', 'טַוָּס']],  // ט
  [['יד', '✋', 'יָד'], ['ירח', '🌙', 'יָרֵחַ'], ['ינשוף', '🦉', 'יַנְשׁוּף']],  // י
  [['כלב', '🐶', 'כֶּלֶב'], ['כדור', '⚽', 'כַּדּוּר'], ['כובע', '🎩', 'כּוֹבַע'], ['כוכב', '⭐', 'כּוֹכָב']],  // כ
  [['לב', '❤️', 'לֵב'], ['לימון', '🍋', 'לִימוֹן'], ['לחם', '🍞', 'לֶחֶם'], ['לווייתן', '🐳', 'לִוְיָתָן']],  // ל
  [['מטוס', '✈️', 'מָטוֹס'], ['מפתח', '🔑', 'מַפְתֵּחַ'], ['מטרייה', '☂️', 'מִטְרִיָּה'], ['מספריים', '✂️', 'מִסְפָּרַיִם']],  // מ
  [['נחש', '🐍', 'נָחָשׁ'], ['נמלה', '🐜', 'נְמָלָה'], ['נר', '🕯️', 'נֵר'], ['נעל', '👟', 'נַעַל']],  // נ
  [['סוס', '🐴', 'סוּס'], ['סירה', '⛵', 'סִירָה'], ['ספר', '📕', 'סֵפֶר'], ['סוכרייה', '🍭', 'סֻכָּרִיָּה']],  // ס
  [['עץ', '🌳', 'עֵץ'], ['עוגה', '🎂', 'עוּגָה'], ['עכבר', '🐭', 'עַכְבָּר'], ['ענבים', '🍇', 'עֲנָבִים'], ['עיפרון', '✏️', 'עִפָּרוֹן']],  // ע
  [['פיל', '🐘', 'פִּיל'], ['פרח', '🌸', 'פֶּרַח'], ['פרפר', '🦋', 'פַּרְפַּר'], ['פרה', '🐄', 'פָּרָה'], ['פיצה', '🍕', 'פִּיצָה']],  // פ
  [['צב', '🐢', 'צָב'], ['ציפור', '🐦', 'צִפּוֹר'], ['צפרדע', '🐸', 'צְפַרְדֵּעַ']],  // צ
  [['קוף', '🐵', 'קוֹף'], ['קשת', '🌈', 'קֶשֶׁת'], ['קיפוד', '🦔', 'קִפּוֹד'], ['קובייה', '🎲', 'קֻבִּיָּה']],  // ק
  [['רכבת', '🚂', 'רַכֶּבֶת'], ['רובוט', '🤖', 'רוֹבּוֹט'], ['רדיו', '📻', 'רַדְיוֹ']],  // ר
  [['שמש', '☀️', 'שֶׁמֶשׁ'], ['שעון', '⏰', 'שָׁעוֹן'], ['שועל', '🦊', 'שׁוּעָל'], ['שוקולד', '🍫', 'שׁוֹקוֹלָד']],  // ש
  [['תפוח', '🍎', 'תַּפּוּחַ'], ['תות', '🍓', 'תּוּת'], ['תרנגול', '🐓', 'תַּרְנְגוֹל'], ['תינוק', '👶', 'תִּינוֹק']],  // ת
];

// Letters that sound alike at the start of a word are never offered against each other.
const SOUND_ALIKE = ['אעה', 'כק', 'טת'];

const STEP = 2;        // precision of the paint, in board units
const LOOKAHEAD = 30;  // how far along the line one finger movement can carry the paint
const TOLERANCE = 24;  // how far from the line the finger may wander
const END_SNAP = 8;    // a stroke counts as finished this close to its end
const STORAGE_KEY = 'gan-letters-v1';

const $ = id => document.getElementById(id);

// ---------- Progress ----------

function loadDone(key = STORAGE_KEY) {
  try { return new Set(JSON.parse(localStorage.getItem(key)) || []); }
  catch { return new Set(); }
}

function markDone(idx, key = STORAGE_KEY) {
  const done = loadDone(key);
  done.add(idx);
  try { localStorage.setItem(key, JSON.stringify([...done])); } catch {}
}

// ---------- Sound ----------

let audioCtx = null;
let audioStuck = false;   // the context stopped producing sound: replace it at the next tap
const buffers = {};       // decoded clips, ready to play
const loading = {};       // clips on their way: name -> promise

// On an iPad the sound counts as media, so silent mode doesn't mute it (Safari 16.4 and later).
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}

function getAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  // 'suspended', or 'interrupted' on an iPad after a call, a lock or another app's sound
  if (audioCtx && audioCtx.state !== 'running') audioCtx.resume().catch(() => {});
  return audioCtx;
}

// Browsers only allow sound after a touch or click, so wake the audio on every one. A context that
// still isn't running, or whose clock stands still, shortly after a tap is replaced at the next one.
function wakeAudio() {
  if (audioStuck) {
    audioStuck = false;
    try { audioCtx.close().catch(() => {}); } catch {}
    audioCtx = null;
  }
  const ctx = getAudio();
  if (!ctx) return;
  const clock = ctx.currentTime;
  setTimeout(() => {
    if (ctx === audioCtx && !document.hidden && (ctx.state !== 'running' || ctx.currentTime === clock)) audioStuck = true;
  }, 600);
}
['pointerdown', 'pointerup', 'touchend', 'click'].forEach(type =>
  document.addEventListener(type, wakeAudio, { capture: true, passive: true }));
document.addEventListener('visibilitychange', () => { if (!document.hidden && audioCtx) getAudio(); });

const audioUrl = name => `audio/${name}.m4a`;
const letterAudio = idx => String(idx + 1).padStart(2, '0');

function preload(name) {
  const ctx = getAudio();
  if (!ctx || buffers[name] || loading[name]) return;
  loading[name] = fetch(audioUrl(name))
    .then(r => r.arrayBuffer())
    .then(data => new Promise((ok, fail) => ctx.decodeAudioData(data, ok, fail)))
    .then(buf => { buffers[name] = buf; })
    .catch(() => {})
    .then(() => { delete loading[name]; });
}

function speak(text) {
  if (!text || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'he-IL';
  u.rate = 0.8;
  speechSynthesis.speak(u);
}

// Safari can leave Web Audio silent while ordinary audio elements play, so there a clip is played
// by an element first; Web Audio is used when Safari refuses one (no tap just before).
const isSafari = /^((?!chrome|chromium|crios|fxios|edg|android).)*safari/i.test(navigator.userAgent);

let cutVoice = null;   // stops the clip that is speaking now

function hush() {
  if (cutVoice) cutVoice();
  cutVoice = null;
}

// Plays a clip with an audio element; `failed` runs if the browser refuses it (not if it was cut).
function playElement(name, failed) {
  const el = new Audio(audioUrl(name));
  let cut = false;
  cutVoice = () => { cut = true; el.pause(); };
  el.play().catch(() => { if (!cut) failed(); });
}

function play(name, fallbackText) {
  if (!isSafari) { playWebAudio(name, fallbackText); return; }
  const ctx = getAudio();
  preload(name);   // for the fallback
  playElement(name, () => {
    if (ctx) playWebAudio(name, fallbackText);
    else speak(fallbackText);
  });
}

function playWebAudio(name, fallbackText) {
  const ctx = getAudio();
  const plain = () => playElement(name, () => speak(fallbackText));
  if (!ctx || audioStuck) { plain(); return; }
  if (buffers[name]) { playBuffer(ctx, name, plain); return; }
  if (!loading[name]) { plain(); return; }
  // Still downloading: play it when it arrives, unless the child has moved on meanwhile.
  const screen = location.hash;
  const asked = Date.now();
  let cut = false;
  cutVoice = () => { cut = true; };
  loading[name].then(() => {
    if (cut || location.hash !== screen || Date.now() - asked > 4000) return;
    if (buffers[name] && audioCtx) playBuffer(audioCtx, name, plain);
    else plain();
  });
}

// Plays a clip now, or as soon as the context wakes up; if it doesn't, plays it the plain way.
function playBuffer(ctx, name, plain) {
  const start = () => {
    const src = ctx.createBufferSource();
    src.buffer = buffers[name];
    src.connect(ctx.destination);
    src.start();
    cutVoice = () => src.stop();
  };
  if (ctx.state === 'running') { start(); return; }
  let done = false;
  cutVoice = () => { done = true; };
  const once = fn => () => { if (!done) { done = true; fn(); } };
  ctx.resume().then(once(start), once(plain));
  setTimeout(once(plain), 700);
}

function ding() {
  cheerTick();
  const ctx = getAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime;
  osc.type = 'sine';
  osc.frequency.setValueAtTime(880, now);
  osc.frequency.exponentialRampToValueAtTime(1320, now + 0.12);
  gain.gain.setValueAtTime(0.25, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.3);
}

function boop() {
  const ctx = getAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime;
  osc.type = 'sine';
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(150, now + 0.18);
  gain.gain.setValueAtTime(0.25, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.25);
}

// A short burst of noise, used by several games.
function popSound() {
  const ctx = getAudio();
  if (!ctx) return;
  const length = Math.floor(ctx.sampleRate * 0.09);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
  const src = ctx.createBufferSource();
  const gain = ctx.createGain();
  src.buffer = buffer;
  gain.gain.value = 0.5;
  src.connect(gain).connect(ctx.destination);
  src.start();
}

// One short sine note that slides from one pitch to another, `delay` seconds from now.
function slideNote(from, to, seconds, volume, attack, delay = 0) {
  const ctx = getAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime + delay;
  osc.type = 'sine';
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + seconds);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + seconds + 0.03);
}

// The balloons game: a rising bubble for a right balloon, two wooden knocks for a wrong one.
function bubbleSound() {
  slideNote(300, 950, 0.14, 0.4, 0.005);
}

function knockSound() {
  slideNote(330, 300, 0.09, 0.35, 0.002);
  slideNote(265, 235, 0.09, 0.35, 0.002, 0.13);
}

// ---------- Confetti ----------

function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#ff7a59', '#3aa0e8', '#4cc38a', '#ffd23f', '#9b7bea', '#ff8fb8'];
  const box = document.createElement('div');
  box.className = 'confetti';
  for (let i = 0; i < 44; i++) {
    const piece = document.createElement('i');
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = 1.6 + Math.random() * 1.4 + 's';
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    box.appendChild(piece);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 3800);
}

// ---------- Letter drawing ----------

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(name, attrs, parent) {
  const e = document.createElementNS(SVG_NS, name);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

function starPoints(outer, inner) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer;
    const a = Math.PI * i / 5 - Math.PI / 2;
    pts.push(`${(r * Math.cos(a)).toFixed(2)},${(r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(' ');
}

function tangentAt(path, len, total) {
  const a = path.getPointAtLength(Math.max(0, len - 0.5));
  const b = path.getPointAtLength(Math.min(total, len + 0.5));
  const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return { x: (b.x - a.x) / d, y: (b.y - a.y) / d };
}

// A small red arrow beside the start of a stroke, showing which way to go.
// It stops before the stroke bends so it never cuts a corner.
function drawArrow(path, total, parent) {
  const OFFSET = 7.5;
  const from = Math.min(13, total * 0.2);
  const to = Math.min(58, total * 0.6);
  const first = tangentAt(path, from, total);
  const pts = [];
  for (let len = from; len <= to; len += 3) {
    const t = tangentAt(path, len, total);
    if (t.x * first.x + t.y * first.y < 0.9) break;
    const p = path.getPointAtLength(len);
    pts.push({ x: p.x - t.y * OFFSET, y: p.y + t.x * OFFSET, t });
  }
  if (pts.length < 2) return;
  svgEl('polyline', { points: pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') }, parent);
  const tip = pts[pts.length - 1];
  const deg = Math.atan2(tip.t.y, tip.t.x) * 180 / Math.PI;
  svgEl('polygon', {
    class: 'arrowhead',
    points: '4,0 -3,-3.2 -3,3.2',
    transform: `translate(${tip.x.toFixed(1)} ${tip.y.toFixed(1)}) rotate(${deg.toFixed(1)})`,
  }, parent);
}

// Builds the letter inside `container` and returns what the tracing needs.
function buildLetter(container, letter) {
  const svg = svgEl('svg', { viewBox: '0 0 200 200', class: 'letter-svg', role: 'img', 'aria-label': letter.name });
  container.appendChild(svg);

  const layer = cls => svgEl('g', { class: cls }, svg);
  const outline = layer('outline');
  const channel = layer('channel');
  const dash = layer('dash');
  const arrows = layer('arrows');
  const marks = layer('marks');
  const paint = layer('paint');

  const strokes = letter.strokes.map((d, i) => {
    svgEl('path', { d }, outline);
    svgEl('path', { d }, channel);
    svgEl('path', { d }, dash);
    const path = svgEl('path', { d, visibility: 'hidden' }, paint);
    const len = path.getTotalLength();
    path.style.strokeDasharray = `0 ${len + 30}`;
    drawArrow(path, len, arrows);

    const start = path.getPointAtLength(0);
    const badge = svgEl('g', { class: 'badge', transform: `translate(${start.x} ${start.y})` }, marks);
    svgEl('circle', { r: 6.5 }, badge);
    svgEl('text', {}, badge).textContent = i + 1;

    return { path, len, progress: 0 };
  });

  const last = strokes[strokes.length - 1];
  const end = last.path.getPointAtLength(last.len);
  svgEl('circle', { class: 'end-dot', cx: end.x, cy: end.y, r: 6 }, marks);

  const head = svgEl('g', { class: 'head' }, svg);
  svgEl('polygon', { class: 'star', points: starPoints(11, 4.8) }, head);
  const first = strokes[0].path.getPointAtLength(0);
  head.setAttribute('transform', `translate(${first.x} ${first.y})`);

  return { svg, strokes, head };
}

// ---------- Tracing ----------

let trace = null;

function openLetter(idx) {
  const letter = LETTERS[idx];
  $('trace-title').textContent = `האות ${letter.ch}`;
  $('trace-back').href = '#letters';
  $('prev-btn').href = idx > 0 ? `#letter-${idx}` : '#letters';
  $('next-btn').href = idx < LETTERS.length - 1 ? `#letter-${idx + 2}` : '#letters';
  startTrace(letter, letterAudio(idx), { reopen: () => openLetter(idx), mark: () => markDone(idx) });
}

// Puts `letter` (from LETTERS or FINALS) on the board. `extra` joins the trace state:
// `reopen` starts the same letter again, `mark` records it as done, `onDone` replaces the usual ending.
function startTrace(letter, audio, extra) {
  const board = $('board');
  const banner = $('name-banner');

  board.querySelector('svg')?.remove();
  board.classList.remove('done');
  banner.hidden = true;
  banner.textContent = letter.name;
  $('next-btn').classList.remove('pulse');

  trace = { letter, audio, current: 0, drawing: false, finished: false, ...extra, ...buildLetter(board, letter) };
  preload(audio);
  preload('bravo');

  const mine = trace;
  const svg = mine.svg;
  svg.addEventListener('pointerdown', e => {
    e.preventDefault();
    svg.setPointerCapture?.(e.pointerId);
    mine.drawing = true;
    if (trace === mine) follow(e);
  });
  svg.addEventListener('pointermove', e => { if (mine.drawing && trace === mine) follow(e); });
  const stop = () => { mine.drawing = false; };
  svg.addEventListener('pointerup', stop);
  svg.addEventListener('pointercancel', stop);
}

function boardPoint(e) {
  const svg = trace.svg;
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}

// Moves the paint along the current stroke to the point nearest the finger,
// but only forwards and only a short way, so the child has to follow the line.
function follow(e) {
  if (trace.finished) return;
  const stroke = trace.strokes[trace.current];
  const p = boardPoint(e);
  const distAt = len => {
    const q = stroke.path.getPointAtLength(len);
    return Math.hypot(q.x - p.x, q.y - p.y);
  };

  // Look a little ahead rather than one step, so a sharp corner can't trap the paint.
  let best = stroke.progress;
  let bestDist = distAt(best);
  const limit = Math.min(stroke.progress + LOOKAHEAD, stroke.len);
  for (let len = stroke.progress + STEP; len <= limit; len += STEP) {
    const d = distAt(len);
    if (d < bestDist) { best = len; bestDist = d; }
  }
  if (bestDist <= TOLERANCE) stroke.progress = best;
  if (stroke.len - stroke.progress <= END_SNAP) stroke.progress = stroke.len;

  if (stroke.progress > 0) {
    stroke.path.style.strokeDasharray = `${stroke.progress} ${stroke.len + 30}`;
    stroke.path.setAttribute('visibility', 'visible');
  }
  moveHead(stroke.path.getPointAtLength(stroke.progress));

  if (stroke.progress >= stroke.len) finishStroke();
}

function moveHead(pt) {
  trace.head.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
}

function finishStroke() {
  trace.current++;
  if (trace.current < trace.strokes.length) {
    ding();
    moveHead(trace.strokes[trace.current].path.getPointAtLength(0));
    return;
  }
  finishLetter();
}

function finishLetter() {
  const mine = trace;
  mine.finished = true;
  mine.head.setAttribute('visibility', 'hidden');
  mine.mark?.();

  $('board').classList.add('done');
  $('name-banner').hidden = false;
  $('next-btn').classList.add('pulse');
  play(mine.audio, mine.letter.name);
  if (mine.onDone) { mine.onDone(); return; }
  confetti();
  setTimeout(() => { if (trace === mine) play('bravo', 'כל הכבוד'); }, 1200);
}

// ---------- Symbol sets ----------

// Several letter games also run with numbers. They are given `items`, each
// { ch, name, audio, hint? }, instead of reaching for LETTERS themselves.
const numAudio = n => `numbers/${String(n).padStart(2, '0')}`;
const LETTER_ITEMS = LETTERS.map((l, i) => ({ ch: l.ch, name: l.name, audio: letterAudio(i), hint: WORDS[i][0][1] }));
const NUMBER_ITEMS = NUMBERS.map((name, n) => ({ ch: String(n), name, audio: numAudio(n) }));

// ---------- Completing the order ----------

const ORDER_ROUNDS = 5;   // rounds in one game
const ORDER_RUN = 4;      // consecutive symbols shown in a round
const ORDER_CHOICES = 4;  // symbols offered in the clouds

let order = null;

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// cfg: { items, missing, title, back, ltr }. `missing` is how many of the run are hidden;
// `ltr` lays the run out left to right, as numbers are read.
function startOrder(cfg) {
  order = { cfg, round: 0, lastStart: -1, left: 0, locked: false };
  $('order-title').textContent = cfg.title;
  $('order-back').href = cfg.back;
  $('order-seq').dir = cfg.ltr ? 'ltr' : 'rtl';
  $('order-done').hidden = true;
  $('order-play').hidden = false;
  preload('bravo');
  nextOrderRound();
}

function renderDots(id, done, total) {
  $(id).innerHTML = Array.from({ length: total }, (_, i) =>
    `<i${i < done ? ' class="on"' : ''}></i>`).join('');
}

function nextOrderRound() {
  const o = order;
  const items = o.cfg.items;
  let start;
  do { start = Math.floor(Math.random() * (items.length - ORDER_RUN + 1)); } while (start === o.lastStart);
  o.lastStart = start;

  const run = Array.from({ length: ORDER_RUN }, (_, i) => start + i);
  const missing = shuffle([...run]).slice(0, o.cfg.missing);
  const others = shuffle(items.map((_, i) => i).filter(i => !run.includes(i)));
  const choices = shuffle([...missing, ...others.slice(0, ORDER_CHOICES - o.cfg.missing)]);
  o.left = missing.length;
  o.locked = false;
  renderDots('order-dots', o.round, ORDER_ROUNDS);

  $('order-seq').innerHTML = run.map(idx => missing.includes(idx)
    ? `<div class="ring slot" data-idx="${idx}">?</div>`
    : `<div class="ring">${items[idx].ch}</div>`).join('');
  $('order-options').innerHTML = choices.map(idx =>
    `<button class="cloud" type="button" data-idx="${idx}" aria-label="${items[idx].name}"><span>${items[idx].ch}</span></button>`).join('');

  choices.forEach(idx => preload(items[idx].audio));
  $('order-options').querySelectorAll('.cloud').forEach(makeDraggable);
}

// A cloud can be dragged onto a "?" or simply tapped.
function makeDraggable(el) {
  let startX = 0, startY = 0, moved = false, active = false;

  el.addEventListener('pointerdown', e => {
    if (!order || order.locked) return;
    active = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    el.setPointerCapture?.(e.pointerId);
    el.classList.remove('shake');
    el.classList.add('dragging');
  });
  el.addEventListener('pointermove', e => {
    if (!active) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > 8) moved = true;
    el.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
  });
  const release = (e, dropped) => {
    if (!active) return;
    active = false;
    const slot = dropped && moved ? slotUnder(e.clientX, e.clientY) : null;
    el.classList.remove('dragging');
    el.style.transform = '';
    if (dropped) dropChoice(el, moved, slot);
  };
  el.addEventListener('pointerup', e => release(e, true));
  el.addEventListener('pointercancel', e => release(e, false));
}

// The "?" the finger is over, with a generous margin around it.
function slotUnder(x, y) {
  return [...document.querySelectorAll('#order-seq .slot')].find(slot => {
    const b = slot.getBoundingClientRect();
    const pad = b.width * 0.3;
    return x > b.left - pad && x < b.right + pad && y > b.top - pad && y < b.bottom + pad;
  }) || null;
}

function dropChoice(el, dragged, slot) {
  if (!order || order.locked) return;
  if (dragged && !slot) return;   // let go away from any "?": the cloud just floats back
  const idx = +el.dataset.idx;
  const item = order.cfg.items[idx];
  const home = document.querySelector(`#order-seq .slot[data-idx="${idx}"]`);

  if (!home || (dragged && slot !== home)) {
    boop();
    void el.offsetWidth;          // restart the shake if it is already running
    el.classList.add('shake');
    return;
  }

  home.textContent = item.ch;
  home.classList.replace('slot', 'filled');
  el.classList.add('used');
  play(item.audio, item.name);
  if (--order.left === 0) finishOrderRound();
}

function finishOrderRound() {
  const mine = order;
  mine.locked = true;
  mine.round++;
  cheerTick();
  renderDots('order-dots', mine.round, ORDER_ROUNDS);
  $('order-seq').classList.add('cheer');
  setTimeout(() => {
    $('order-seq').classList.remove('cheer');
    if (order !== mine) return;
    if (mine.round >= ORDER_ROUNDS) finishOrder();
    else nextOrderRound();
  }, 1600);
}

function finishOrder() {
  finishGame('order');
}

// ---------- First letter ----------

const FIRST_ROUNDS = 5;

let first = null;

const wordAudio = (letter, word) => `words/${letterAudio(letter)}-${word + 1}`;
const pickOne = list => list[Math.floor(Math.random() * list.length)];

function soundsAlike(a, b) {
  return SOUND_ALIKE.some(group => group.includes(LETTERS[a].ch) && group.includes(LETTERS[b].ch));
}

// `level` is how many pictures there are to choose from.
function startFirst(level) {
  first = { level, round: 0, used: [], letter: -1, locked: false };
  $('first-done').hidden = true;
  $('first-play').hidden = false;
  preload('bravo');
  nextFirstRound();
}

function nextFirstRound() {
  const f = first;
  const all = LETTERS.map((_, i) => i);
  f.letter = pickOne(all.filter(i => !f.used.includes(i)));
  f.used.push(f.letter);
  f.locked = false;

  const others = shuffle(all.filter(i => i !== f.letter && !soundsAlike(i, f.letter))).slice(0, f.level - 1);
  const choices = shuffle([f.letter, ...others]).map(letter =>
    ({ letter, word: Math.floor(Math.random() * WORDS[letter].length) }));

  renderDots('first-dots', f.round, FIRST_ROUNDS);
  $('first-title').textContent = `מה מתחיל ב־${LETTERS[f.letter].ch}?`;
  $('first-letter').textContent = LETTERS[f.letter].ch;
  $('first-slot').textContent = '';
  $('first-slot').classList.remove('filled');
  $('first-choices').innerHTML = choices.map(c => {
    const [word, picture] = WORDS[c.letter][c.word];
    return `<button class="pic" type="button" data-letter="${c.letter}" data-word="${c.word}" aria-label="${word}">${picture}</button>`;
  }).join('');

  preload(letterAudio(f.letter));
  choices.forEach(c => preload(wordAudio(c.letter, c.word)));
  setTimeout(() => { if (first === f && !f.locked) sayFirstLetter(); }, 400);
}

function sayFirstLetter() {
  if (first) play(letterAudio(first.letter), LETTERS[first.letter].name);
}

function pickFirst(btn) {
  const f = first;
  if (!f || f.locked) return;
  const letter = +btn.dataset.letter, word = +btn.dataset.word;
  const [text, picture] = WORDS[letter][word];
  play(wordAudio(letter, word), text);   // hearing the word is the clue, right or wrong

  if (letter !== f.letter) {
    btn.classList.remove('shake');
    void btn.offsetWidth;
    btn.classList.add('shake');
    return;
  }

  f.locked = true;
  f.round++;
  btn.classList.add('used');
  $('first-slot').textContent = picture;
  $('first-slot').classList.add('filled');
  ding();
  renderDots('first-dots', f.round, FIRST_ROUNDS);
  setTimeout(() => {
    if (first !== f) return;
    if (f.round >= FIRST_ROUNDS) finishFirst();
    else nextFirstRound();
  }, 2000);
}

function finishFirst() {
  finishGame('first');
}

// ---------- Names ----------

const NAMES_ROUNDS = 5;

// ---------- House of sounds (בית הצלילים) ----------

// The child picks a group of letters, each letter has a house, and pictures are sorted into the
// houses by their opening letter (or, in the last group, by the final letter of the written word).
// Words, pictures and sounds are in houses.js. A game is HOUSE_ROUNDS rounds; each brings
// HOUSE_PER_ROUND new words for every house, mixed, so a word appears once in a game.
const HOUSE_ROUNDS = 3;
const HOUSE_PER_ROUND = 3;
const HOUSE_COLORS = ['#ff7a59', '#3aa0e8', '#4cc38a', '#9b7bea', '#f5b400'];
const HOUSE_ASK = {
  first: { audio: 'q-house', text: 'הקשיבו למילה ובחרו את הבית של האות הראשונה', ms: 4500 },
  last: { audio: 'q-house-last', text: 'הסתכלו על המילה ובחרו את הבית של האות האחרונה', ms: 4800 },
};

const housePic = pic => pic.startsWith('img:') ? `<img class="house-img" src="images/${pic.slice(4)}.svg" alt="" draggable="false">` : pic;

let house = null;

function renderHouseGroups() {
  $('house-groups').innerHTML = HOUSE_GROUPS.map(({ houses }, g) => {
    const letters = houses.map(h => h.letter);
    return `<a class="house-group" href="#houses-${g + 1}" aria-label="קבוצה ${g + 1}: ${letters.join(', ')}">` +
      `<span class="house-group-num" aria-hidden="true">${g + 1}</span>` +
      `<span class="house-group-letters" aria-hidden="true">${letters.map((l, k) => `<i style="--c:${HOUSE_COLORS[k]}">${l}</i>`).join('')}</span></a>`;
  }).join('');
}

function leaveHouses() {
  if (!house) return;
  hush();
  clearTimeout(house.timer);
  house = null;
  $('houses-break').hidden = true;
  $('houses-done').hidden = true;
}

function startHouses(g) {
  leaveHouses();
  const group = HOUSE_GROUPS[g];
  house = {
    g, group, round: 0, queue: [], at: 0, locked: true, timer: 0,
    words: group.houses.map(h => shuffle([...h.words]).slice(0, HOUSE_ROUNDS * HOUSE_PER_ROUND)),
  };
  preload(HOUSE_ASK[group.by].audio);
  preload('bravo');
  preload('good-job');
  nextHouseRound();
}

// The house drawing; `pics` are the words already sorted into it.
function houseHTML(k, pics, slots) {
  const { letter, hook } = house.group.houses[k];
  return `<span class="house-roof"></span><span class="house-body">` +
    `<span class="house-head"><span class="house-letter">${letter}</span><span class="house-hook">${housePic(hook[1])}</span></span>` +
    `<span class="house-got">${range(0, slots - 1).map(n => `<i>${pics[n] ? housePic(pics[n][1]) : ''}</i>`).join('')}</span></span>`;
}

function nextHouseRound() {
  const h = house;
  const from = h.round * HOUSE_PER_ROUND;
  h.queue = shuffle(h.words.flatMap((list, k) => list.slice(from, from + HOUSE_PER_ROUND).map(word => ({ k, word }))));
  h.at = 0;
  h.got = h.group.houses.map(() => 0);
  h.queue.forEach(q => preload(q.word[2]));
  $('houses-break').hidden = true;
  $('houses-done').hidden = true;
  $('houses-play').hidden = false;
  $('houses-hint').hidden = false;
  $('houses-dots').hidden = false;
  $('houses-game').classList.toggle('house-five', h.group.houses.length === 5);
  $('houses-row').style.setProperty('--count', h.group.houses.length);
  $('houses-hint').textContent = HOUSE_ASK[h.group.by].text;
  $('houses-row').innerHTML = h.group.houses.map(({ letter, hook }, k) =>
    `<button class="house" type="button" data-k="${k}" style="--c:${HOUSE_COLORS[k]}" aria-label="הבית של ${letter}, כמו ${hook[0]}">${houseHTML(k, [], HOUSE_PER_ROUND)}</button>`).join('');
  showHouseWord(h.round === 0);
}

// `ask` says the instruction first, at the start of a game.
function showHouseWord(ask) {
  const h = house;
  const [word, pic] = h.queue[h.at].word;
  renderDots('houses-dots', h.at, h.queue.length);
  $('houses-pic').innerHTML = housePic(pic);
  $('houses-pic').style.visibility = '';
  restartAnimation($('houses-pic'), 'house-in');
  $('houses-pic').setAttribute('aria-label', `להשמיע: ${word}`);
  $('houses-say').setAttribute('aria-label', `להשמיע: ${word}`);
  $('houses-word').hidden = h.group.by !== 'last';
  $('houses-word').textContent = word;
  h.locked = false;
  clearTimeout(h.timer);
  h.timer = setTimeout(() => { if (ask) askHouse(); else sayHouseWord(); }, 400);
}

function sayHouseWord() {
  const h = house;
  if (!h || h.locked) return;
  clearTimeout(h.timer);
  hush();
  const [word, , audio] = h.queue[h.at].word;
  play(audio, word);
}

// The instruction, then the word.
function askHouse() {
  const h = house;
  if (!h || h.locked) return;
  const ask = HOUSE_ASK[h.group.by];
  clearTimeout(h.timer);
  hush();
  play(ask.audio, ask.text);
  h.timer = setTimeout(sayHouseWord, ask.ms);
}

function pickHouse(btn) {
  const h = house;
  if (!h || h.locked) return;
  const { k, word } = h.queue[h.at];
  clearTimeout(h.timer);
  hush();

  if (+btn.dataset.k !== k) {
    boop();
    restartAnimation(btn, 'shake');
    h.timer = setTimeout(sayHouseWord, 700);
    return;
  }

  h.locked = true;
  h.at++;
  ding();
  const cheering = cheerCount === 0;   // Sivan's celebration is on its way
  const slot = btn.querySelectorAll('.house-got i')[h.got[k]++];
  flyToHouse($('houses-pic'), slot);
  setTimeout(() => {
    if (house !== h) return;
    slot.innerHTML = housePic(word[1]);
    restartAnimation(btn, 'house-hop');
    renderDots('houses-dots', h.at, h.queue.length);
  }, 600);
  const last = h.at >= h.queue.length;
  h.timer = setTimeout(() => {
    if (house !== h) return;
    if (!last) showHouseWord(false);
    else endHouseRound();
  }, !last && cheering ? cheerDelay + CHEER_MS : 1300);
}

// A copy of the picture shrinks its way into its place in the house.
function flyToHouse(pic, slot) {
  const from = pic.getBoundingClientRect();
  const to = slot.getBoundingClientRect();
  const copy = document.createElement('div');
  copy.className = 'picture-card house-fly';
  copy.innerHTML = pic.innerHTML;
  copy.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;font-size:${getComputedStyle(pic).fontSize}`;
  pic.style.visibility = 'hidden';
  document.body.append(copy);
  const x = to.left + to.width / 2 - from.left - from.width / 2;
  const y = to.top + to.height / 2 - from.top - from.height / 2;
  if (copy.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    copy.animate([
      { transform: 'none' },
      { transform: `translate(${x * 0.5}px, ${y * 0.5 - 40}px) scale(0.7)`, offset: 0.5 },
      { transform: `translate(${x}px, ${y}px) scale(${to.width / from.width})` },
    ], { duration: 600, easing: 'ease-in-out', fill: 'forwards' });
  } else copy.hidden = true;
  setTimeout(() => copy.remove(), 600);
}

// All the words sorted so far, house by house.
function renderHouseGallery(id) {
  const h = house;
  const sorted = h.round * HOUSE_PER_ROUND;
  $(id).style.setProperty('--count', h.group.houses.length);
  $(id).innerHTML = h.group.houses.map((_, k) =>
    `<div class="house" style="--c:${HOUSE_COLORS[k]};--k:${k}">${houseHTML(k, h.words[k], sorted)}</div>`).join('');
}

function endHouseRound() {
  const h = house;
  h.round++;
  $('houses-hint').hidden = true;
  $('houses-dots').hidden = true;
  if (h.round >= HOUSE_ROUNDS) {
    renderHouseGallery('houses-done-row');
    finishGame('houses');
    return;
  }
  renderHouseGallery('houses-break-row');
  $('houses-break-text').innerHTML = range(1, HOUSE_ROUNDS).map(n => n <= h.round ? '⭐' : '<i>⭐</i>').join('');
  $('houses-break-text').setAttribute('aria-label', `סבב ${h.round} מתוך ${HOUSE_ROUNDS}`);
  $('houses-play').hidden = true;
  $('houses-break').hidden = false;
  stopCheer();
  jingle();
  h.timer = setTimeout(() => { if (house === h) play('good-job', 'עבודה טובה'); }, 700);
}

let names = null;

// cfg: { items, level, title, back }. `level` is how many cards there are to choose from.
function startNames(cfg) {
  names = { cfg, round: 0, used: [], target: -1, locked: false };
  $('names-title').textContent = cfg.title;
  $('names-back').href = cfg.back;
  $('names-done').hidden = true;
  $('names-play').hidden = false;
  preload('bravo');
  nextNamesRound();
}

function nextNamesRound() {
  const n = names;
  const items = n.cfg.items;
  const all = items.map((_, i) => i);
  n.target = pickOne(all.filter(i => !n.used.includes(i)));
  n.used.push(n.target);
  n.locked = false;

  const others = shuffle(all.filter(i => i !== n.target)).slice(0, n.cfg.level - 1);
  const choices = shuffle([n.target, ...others]);

  renderDots('names-dots', n.round, NAMES_ROUNDS);
  $('names-cards').innerHTML = choices.map(i =>
    `<button class="namecard" type="button" data-item="${i}">${items[i].ch}` +
    `${items[i].hint ? `<span aria-hidden="true">${items[i].hint}</span>` : ''}</button>`).join('');

  choices.forEach(i => preload(items[i].audio));
  setTimeout(() => { if (names === n && !n.locked) sayName(); }, 400);
}

function sayName() {
  if (!names) return;
  const item = names.cfg.items[names.target];
  play(item.audio, item.name);
}

function pickName(btn) {
  const n = names;
  if (!n || n.locked || btn.classList.contains('off')) return;

  if (+btn.dataset.item !== n.target) {
    boop();
    btn.classList.add('shake', 'off');   // a wrong card is taken out of the round
    setTimeout(() => { if (names === n && !n.locked) sayName(); }, 700);
    return;
  }

  n.locked = true;
  n.round++;
  btn.classList.add('right');
  $('names-cards').querySelectorAll('.namecard:not(.right)').forEach(card => card.classList.add('off'));
  ding();
  setTimeout(() => { if (names === n) sayName(); }, 350);
  renderDots('names-dots', n.round, NAMES_ROUNDS);
  setTimeout(() => {
    if (names !== n) return;
    if (n.round >= NAMES_ROUNDS) finishNames();
    else nextNamesRound();
  }, 2000);
}

function finishNames() {
  finishGame('names');
}

// ---------- Find it ----------

const FIND_ROUNDS = 5;
const FIND_TILES = 8;
// Letters that look alike; a couple of them are mixed in among the wrong tiles.
const LOOK_ALIKE = ['בכפ', 'דרך', 'החת', 'וז', 'גנ', 'סם', 'עצץ', 'טמ', 'יו', 'פף', 'כך', 'נן', 'מם'];
// Pairs too close to tell apart in the site's rounded font; never shown together.
const TOO_ALIKE = ['ון'];
const DIGITS_ALIKE = ['69', '17', '38', '25', '06'];

let find = null;

// cfg: { items, pool, alike, tooAlike, title, back }. `items` can be the one to find;
// `pool` is every symbol that may appear as a wrong tile.
function startFind(cfg) {
  find = { cfg, round: 0, used: [], target: -1, left: 0, total: 0, locked: false };
  $('find-title').textContent = cfg.title;
  $('find-back').href = cfg.back;
  $('find-tiles').dir = cfg.ltr ? 'ltr' : 'rtl';
  $('find-done').hidden = true;
  $('find-play').hidden = false;
  preload('bravo');
  nextFindRound();
}

function nextFindRound() {
  const f = find;
  const { items, pool, alike: groups, tooAlike } = f.cfg;
  f.target = pickOne(items.map((_, i) => i).filter(i => !f.used.includes(i)));
  f.used.push(f.target);
  f.total = f.left = pickOne([3, 4]);
  f.locked = false;

  const ch = items[f.target].ch;
  const alike = [...new Set(groups.filter(g => g.includes(ch)).join(''))].filter(c => c !== ch);
  const banned = tooAlike.filter(pair => pair.includes(ch)).join('');
  const rest = pool.filter(c => c !== ch && !alike.includes(c) && !banned.includes(c));
  const wrong = [...shuffle(alike).slice(0, 2), ...shuffle(rest)].slice(0, FIND_TILES - f.total);
  const tiles = shuffle([...Array(f.total).fill(ch), ...wrong]);

  renderDots('find-dots', f.round, FIND_ROUNDS);
  renderDots('find-marks', 0, f.total);
  $('find-letter').textContent = ch;
  $('find-tiles').classList.remove('cheer');
  $('find-tiles').innerHTML = tiles.map(c => `<button class="findtile" type="button">${c}</button>`).join('');

  preload(items[f.target].audio);
  setTimeout(() => { if (find === f && !f.locked) sayFindLetter(); }, 400);
}

function sayFindLetter() {
  if (!find) return;
  const item = find.cfg.items[find.target];
  play(item.audio, item.name);
}

function pickFind(btn) {
  const f = find;
  if (!f || f.locked || btn.classList.contains('found')) return;

  if (btn.textContent !== f.cfg.items[f.target].ch) {
    boop();
    btn.classList.remove('shake');
    void btn.offsetWidth;
    btn.classList.add('shake');
    return;
  }

  btn.classList.add('found');
  f.left--;
  ding();
  renderDots('find-marks', f.total - f.left, f.total);
  if (f.left > 0) return;

  f.locked = true;
  f.round++;
  renderDots('find-dots', f.round, FIND_ROUNDS);
  $('find-tiles').classList.add('cheer');
  setTimeout(() => { if (find === f) sayFindLetter(); }, 350);
  setTimeout(() => {
    if (find !== f) return;
    if (f.round >= FIND_ROUNDS) finishFind();
    else nextFindRound();
  }, 2000);
}

function finishFind() {
  finishGame('find');
}

// ---------- Memory ----------

const MEMORY_COLS = { 6: 3, 8: 4, 12: 4 };   // cards in the game -> cards in a row

let memory = null;

// `set` is 'abc' (letters) or 'shapes'.
function startMemory(cards, set = 'abc') {
  const items = set === 'shapes' ? SHAPE_ITEMS : LETTER_ITEMS;
  const pairs = cards / 2;
  const letters = shuffle(items.map((_, i) => i)).slice(0, pairs);
  const deck = shuffle([...letters, ...letters]);
  memory = { cards, set, items, pairs, found: 0, open: [], locked: false };
  $('memory-title').textContent = set === 'shapes' ? 'זיכרון צורות' : 'זיכרון אותיות';
  $('memory-back').href = set === 'shapes' ? '#shmemory' : '#memory';

  $('memory-done').hidden = true;
  $('memory-play').hidden = false;
  renderDots('memory-dots', 0, pairs);
  const grid = $('memory-grid');
  grid.style.setProperty('--cols', MEMORY_COLS[cards]);
  grid.style.setProperty('--rows', cards / MEMORY_COLS[cards]);
  grid.innerHTML = deck.map(i =>
    `<button class="memcard" type="button" data-letter="${i}" aria-label="קלף"><span class="memcard-inner">` +
    `<span class="memcard-back" aria-hidden="true">⭐</span><span class="memcard-front">${items[i].ch}</span></span></button>`).join('');

  letters.forEach(i => preload(items[i].audio));
  preload('bravo');
}

function flipCard(btn) {
  const m = memory;
  if (!m || m.locked || btn.classList.contains('open')) return;
  const letter = +btn.dataset.letter;
  btn.classList.add('open');
  play(m.items[letter].audio, m.items[letter].name);
  m.open.push(btn);
  if (m.open.length < 2) return;

  const [a, b] = m.open;
  m.open = [];
  if (a.dataset.letter !== b.dataset.letter) {
    m.locked = true;          // give the child a moment to look, then turn both back
    setTimeout(() => {
      if (memory !== m) return;
      a.classList.remove('open');
      b.classList.remove('open');
      m.locked = false;
    }, 1200);
    return;
  }

  a.classList.add('matched');
  b.classList.add('matched');
  m.found++;
  renderDots('memory-dots', m.found, m.pairs);
  setTimeout(() => { if (memory === m) ding(); }, 450);
  if (m.found < m.pairs) return;

  m.locked = true;
  setTimeout(() => {
    if (memory !== m) return;
    finishGame('memory');
  }, 1500);
}

// ---------- Balloons ----------

const POP_ROUNDS = 5;
const POP_NEED = 3;        // right balloons to pop in a round
const POP_LANES = 5;       // columns the balloons rise in
const POP_SPEEDS = {       // level -> seconds to cross the sky, ms between balloons
  1: { rise: 11, every: 1400 },
  2: { rise: 7, every: 900 },
};

let pop = null;

// `set` is 'abc' (letters) or 'shapes'.
function startPop(level, set = 'abc') {
  if (pop) clearInterval(pop.timer);
  const items = set === 'shapes' ? SHAPE_ITEMS : LETTER_ITEMS;
  const p = pop = { level, set, items, round: 0, used: [], letter: -1, got: 0, locked: false, sinceRight: 0, lanes: [], timer: 0 };
  $('pop-title').textContent = set === 'shapes' ? 'פוצצו את הצורות' : 'פוצצו את הבלונים';
  $('pop-back').href = set === 'shapes' ? '#shpop' : '#pop';
  $('pop-sky').classList.toggle('pop-shapes', set === 'shapes');
  $('pop-done').hidden = true;
  $('pop-play').hidden = false;
  preload('bravo');
  p.timer = setInterval(() => {
    if (pop !== p) clearInterval(p.timer);   // the child left the game
    else spawnBalloon();
  }, POP_SPEEDS[level].every);
  nextPopRound();
}

function nextPopRound() {
  const p = pop;
  p.letter = pickOne(p.items.map((_, i) => i).filter(i => !p.used.includes(i)));
  p.used.push(p.letter);
  p.got = 0;
  p.sinceRight = 3;          // so the first balloon up is a right one
  p.locked = false;
  $('pop-sky').innerHTML = '';
  renderDots('pop-dots', p.round, POP_ROUNDS);
  renderDots('pop-marks', 0, POP_NEED);
  preload(p.items[p.letter].audio);
  spawnBalloon();
  setTimeout(() => { if (pop === p && !p.locked) sayPopLetter(); }, 400);
}

function sayPopLetter() {
  if (pop) play(pop.items[pop.letter].audio, pop.items[pop.letter].name);
}

function spawnBalloon() {
  const p = pop;
  if (!p || p.locked || document.hidden) return;
  const sky = $('pop-sky');

  // A right balloon about one time in three, and never more than three wrong ones in a row.
  const right = p.sinceRight >= 3 || Math.random() < 0.25;
  p.sinceRight = right ? 0 : p.sinceRight + 1;
  const letter = right ? p.letter : pickOne(p.items.map((_, i) => i).filter(i => i !== p.letter));

  // Keep clear of the lanes the last two balloons used, so they don't overlap.
  const lane = pickOne([...Array(POP_LANES).keys()].filter(l => !p.lanes.includes(l)));
  p.lanes = [lane, ...p.lanes].slice(0, 2);

  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'balloon';
  b.dataset.letter = letter;
  b.style.left = `${(lane + 0.5) * 100 / POP_LANES}%`;
  b.style.setProperty('--hue', Math.floor(Math.random() * 6));
  b.style.setProperty('--travel', `${sky.clientHeight}px`);
  b.style.animationDuration = `${POP_SPEEDS[p.level].rise}s`;
  b.innerHTML = `<span class="balloon-body">${p.items[letter].ch}</span>`;
  b.addEventListener('animationend', e => { if (e.target === b) b.remove(); });
  sky.appendChild(b);
}

function hitBalloon(b) {
  const p = pop;
  if (!p || p.locked || b.classList.contains('popped')) return;

  if (+b.dataset.letter !== p.letter) {
    knockSound();
    b.classList.remove('wobble');
    void b.offsetWidth;
    b.classList.add('wobble');
    setTimeout(() => { if (pop === p && !p.locked) sayPopLetter(); }, 700);
    return;
  }

  b.classList.add('popped');
  setTimeout(() => b.remove(), 250);
  bubbleSound();
  cheerTick();
  p.got++;
  renderDots('pop-marks', p.got, POP_NEED);
  if (p.got < POP_NEED) return;

  p.locked = true;
  p.round++;
  renderDots('pop-dots', p.round, POP_ROUNDS);
  $('pop-sky').querySelectorAll('.balloon:not(.popped)').forEach(other => other.classList.add('away'));
  setTimeout(() => { if (pop === p) sayPopLetter(); }, 350);
  setTimeout(() => {
    if (pop !== p) return;
    if (p.round < POP_ROUNDS) { nextPopRound(); return; }
    clearInterval(p.timer);
    $('pop-sky').innerHTML = '';
    finishGame('pop');
  }, 2000);
}

// ---------- My name ----------

const NAMES_KEY = 'gan-names-v1';
const NAME_MAX = 12;

let myName = null;   // { text, pos } while a name is being traced

// What to trace for a character, or null if it is not a Hebrew letter.
function glyphFor(ch) {
  const i = LETTERS.findIndex(l => l.ch === ch);
  if (i >= 0) return { letter: LETTERS[i], audio: letterAudio(i) };
  const final = FINALS.find(f => f.ch === ch);
  return final ? { letter: final, audio: final.audio } : null;
}

const cleanName = text => [...text].filter(glyphFor).slice(0, NAME_MAX).join('');

function loadNames() {
  try { return (JSON.parse(localStorage.getItem(NAMES_KEY)) || []).map(cleanName).filter(Boolean); }
  catch { return []; }
}

function saveNames(names) {
  try { localStorage.setItem(NAMES_KEY, JSON.stringify(names)); } catch {}
}

function renderNames() {
  const names = loadNames();
  $('name-chips-hint').hidden = names.length === 0;
  $('name-chips').innerHTML = names.map(n =>
    `<span class="name-chip"><button class="name-chip-go" type="button" data-name="${n}">${n}</button>` +
    `<button class="name-chip-x" type="button" data-remove="${n}" aria-label="מחיקת השם ${n}">×</button></span>`).join('');
}

function startName(text) {
  const name = cleanName(text);
  if (!name) return false;
  saveNames([name, ...loadNames().filter(n => n !== name)].slice(0, 40));
  myName = { text: name, pos: 0 };
  location.hash = 'name-trace';
  return true;
}

function openNameLetter(pos) {
  const chars = [...myName.text];
  const glyph = glyphFor(chars[pos]);
  myName.pos = pos;
  renderNameTitle(pos);
  $('trace-back').href = '#name';
  $('prev-btn').href = $('next-btn').href = '#name-trace';   // stepping is handled by stepName()
  startTrace(glyph.letter, glyph.audio, {
    inName: true,
    reopen: () => openNameLetter(pos),
    onDone: () => nameLetterDone(pos),
  });
}

// The whole name in the title: letters already written, the current one, the rest.
function renderNameTitle(pos) {
  $('trace-title').innerHTML = [...myName.text].map((c, i) =>
    `<span class="${i < pos ? 'name-done' : i === pos ? 'name-now' : 'name-todo'}">${c}</span>`).join('');
}

function nameLetterDone(pos) {
  const mine = trace;
  const last = pos === [...myName.text].length - 1;
  if (!last) {
    setTimeout(() => { if (trace === mine) openNameLetter(pos + 1); }, 1800);
    return;
  }
  renderNameTitle(pos + 1);
  $('name-banner').textContent = myName.text;
  confetti();
  setTimeout(() => { if (trace === mine) play('bravo', 'כל הכבוד'); }, 1200);
}

function stepName(by) {
  const pos = myName.pos + by;
  if (pos < 0 || pos >= [...myName.text].length) location.hash = 'name';
  else openNameLetter(pos);
}

// ---------- Final letters ----------

let finals = null;

function startFinals() {
  finals = { queue: shuffle(FINALS.map((_, i) => i)), round: 0, target: -1, locked: false };
  $('final-done').hidden = true;
  $('final-play').hidden = false;
  preload('bravo');
  nextFinalsRound();
}

function nextFinalsRound() {
  const f = finals;
  f.target = f.queue[f.round];
  f.locked = false;
  const final = FINALS[f.target];

  renderDots('final-dots', f.round, FINALS.length);
  $('final-letter').textContent = LETTERS[final.base].ch;
  $('final-slot').textContent = '';
  $('final-slot').classList.remove('filled');
  $('final-choices').innerHTML = shuffle(FINALS.map((_, i) => i)).map(i =>
    `<button class="pic final-pic" type="button" data-final="${i}" aria-label="${FINALS[i].name}">${FINALS[i].ch}</button>`).join('');

  preload(letterAudio(final.base));
  preload(final.audio);
  setTimeout(() => { if (finals === f && !f.locked) sayFinalBase(); }, 400);
}

function sayFinalBase() {
  if (!finals) return;
  const base = FINALS[finals.target].base;
  play(letterAudio(base), LETTERS[base].name);
}

function pickFinal(btn) {
  const f = finals;
  if (!f || f.locked) return;

  if (+btn.dataset.final !== f.target) {
    boop();
    btn.classList.remove('shake');
    void btn.offsetWidth;
    btn.classList.add('shake');
    return;
  }

  const final = FINALS[f.target];
  f.locked = true;
  f.round++;
  btn.classList.add('used');
  $('final-slot').textContent = final.ch;
  $('final-slot').classList.add('filled');
  ding();
  setTimeout(() => { if (finals === f) play(final.audio, final.name); }, 350);
  renderDots('final-dots', f.round, FINALS.length);
  setTimeout(() => {
    if (finals !== f) return;
    if (f.round < FINALS.length) { nextFinalsRound(); return; }
    finishGame('final');
  }, 2200);
}

// ---------- Writing numbers ----------

const DIGITS_KEY = 'gan-digits-v1';

function renderDigitGrid() {
  const done = loadDone(DIGITS_KEY);
  $('digit-grid').innerHTML = DIGITS.map((d, n) =>
    `<a class="tile${done.has(n) ? ' done' : ''}" href="#digit-${n}" aria-label="${d.name}">${d.ch}</a>`).join('');
}

function openDigit(n) {
  $('trace-title').textContent = `המספר ${n}`;
  $('trace-back').href = '#digits';
  $('prev-btn').href = n > 0 ? `#digit-${n - 1}` : '#digits';
  $('next-btn').href = n < DIGITS.length - 1 ? `#digit-${n + 1}` : '#digits';
  startTrace(DIGITS[n], numAudio(n), { reopen: () => openDigit(n), mark: () => markDone(n, DIGITS_KEY) });
}

// ---------- Number games: shared pieces ----------

const NUM_ROUNDS = 5;
const OBJECTS = ['🍎', '🎈', '⭐', '🐟', '🌸', '🚗', '🐶', '⚽', '🍓', '🦋'];

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

// Fills `box` with n pictures. As buttons they can be tapped to count them aloud.
function fillObjects(box, n, picture, tappable) {
  const tag = tappable ? 'button type="button"' : 'span';
  box.innerHTML = Array(n).fill(`<${tag} class="obj">${picture}</${tag.split(' ')[0]}>`).join('');
}

// Counts a tapped picture: it gets the next number, which is also spoken.
// `tally` is shared by every box of a round, so counting carries on from one box to the next.
function countObject(btn, tally) {
  if (!btn || btn.classList.contains('counted')) return;
  tally.n++;
  btn.classList.add('counted');
  btn.dataset.n = tally.n;
  play(numAudio(tally.n), NUMBERS[tally.n]);
}

// Three answers in rising order: the right one and two of its neighbours.
function nearChoices(n, min, max) {
  const near = shuffle([n - 2, n - 1, n + 1, n + 2].filter(v => v >= min && v <= max));
  return [n, ...near.slice(0, 2)].sort((a, b) => a - b);
}

function numberCards(id, values) {
  $(id).innerHTML = values.map(v => `<button class="namecard" type="button" data-value="${v}">${v}</button>`).join('');
}

// Marks the tapped answer card. Returns true when it was the right one.
function answerCard(btn, right, boxId) {
  if (+btn.dataset.value !== right) {
    boop();
    btn.classList.add('shake', 'off');
    return false;
  }
  btn.classList.add('right');
  $(boxId).querySelectorAll('.namecard:not(.right)').forEach(card => card.classList.add('off'));
  ding();
  return true;
}

// The finish screen: Sivan on a little stage, five gold stars land above her one at a time
// (one per round, each with a rising ding and a burst of sparkles), then a fanfare, confetti,
// "כל הכבוד!", and last the buttons. The landing and the reveals are CSS animations that replay
// whenever the panel is shown; the sounds here are timed to match them.
function finishGame(prefix) {
  $(`${prefix}-play`).hidden = true;
  const done = $(`${prefix}-done`);
  done.hidden = false;
  stopCheer();
  for (let k = 0; k < 5; k++) setTimeout(() => { if (!done.hidden) starDing(k); }, 650 + k * 400);
  setTimeout(() => { if (!done.hidden) { jingle(); confetti(); } }, 2500);
  setTimeout(() => { if (!done.hidden) play('bravo', 'כל הכבוד'); }, 3100);
}

// One landing star: a bright note, higher for each star.
function starDing(k) {
  const ctx = getAudio();
  if (!ctx) return;
  const t = ctx.currentTime;
  [[1, 0.17, 'triangle'], [2.01, 0.05, 'sine']].forEach(([mult, vol, type]) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(660 * 1.122 ** k * mult, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.5);
  });
}

// Builds the stage into every finish panel once, at start-up.
function buildFinishStages() {
  const burst = range(0, 7).map(p => {
    const a = p / 8 * Math.PI * 2;
    return `<b style="--x:${(Math.cos(a) * 46).toFixed(0)}px;--y:${(Math.sin(a) * 46).toFixed(0)}px"></b>`;
  }).join('');
  document.querySelectorAll('.order-done .done-stars').forEach(el => {
    el.className = 'done-stage';
    el.innerHTML = `<div class="fin-stars">${range(0, 4).map(k => `<i class="fin-star" style="--k:${k}">${burst}</i>`).join('')}</div>` +
      '<div class="fin-sivan"><img src="images/sivan.png" alt="סיון"><div class="fin-podium"></div></div>';
  });
}

// ---------- How many ----------

let count = null;

// `max` is the largest group, 5 or 10.
function startCount(max) {
  count = { max, round: 0, used: [], n: 0, tally: null, locked: false };
  $('count-done').hidden = true;
  $('count-play').hidden = false;
  preload('bravo');
  preload('q-count');
  nextCountRound();
}

function nextCountRound() {
  const c = count;
  if (c.used.length >= c.max) c.used = [];
  c.n = pickOne(range(1, c.max).filter(v => !c.used.includes(v)));
  c.used.push(c.n);
  c.tally = { n: 0 };
  c.locked = false;

  renderDots('count-dots', c.round, NUM_ROUNDS);
  fillObjects($('count-box'), c.n, pickOne(OBJECTS), true);
  numberCards('count-cards', nearChoices(c.n, 1, c.max));
  range(1, c.n).forEach(v => preload(numAudio(v)));
  setTimeout(() => { if (count === c && !c.locked) play('q-count', 'כמה יש?'); }, 400);
}

function pickCount(btn) {
  const c = count;
  if (!c || c.locked || btn.classList.contains('off')) return;
  if (!answerCard(btn, c.n, 'count-cards')) return;

  c.locked = true;
  c.round++;
  renderDots('count-dots', c.round, NUM_ROUNDS);
  setTimeout(() => { if (count === c) play(numAudio(c.n), NUMBERS[c.n]); }, 350);
  setTimeout(() => {
    if (count !== c) return;
    if (c.round >= NUM_ROUNDS) finishGame('count');
    else nextCountRound();
  }, 2000);
}

// ---------- Which is more ----------

let more = null;

function startMore(max) {
  more = { max, round: 0, locked: false };
  $('more-done').hidden = true;
  $('more-play').hidden = false;
  preload('bravo');
  preload('q-more');
  nextMoreRound();
}

function nextMoreRound() {
  const m = more;
  const a = pickOne(range(1, m.max));
  const b = pickOne(range(1, m.max).filter(v => v !== a));
  const picture = pickOne(OBJECTS);
  m.locked = false;

  renderDots('more-dots', m.round, NUM_ROUNDS);
  [['more-a', a], ['more-b', b]].forEach(([id, n]) => {
    const panel = $(id);
    panel.className = 'more-panel';
    panel.dataset.n = n;
    panel.setAttribute('aria-label', NUMBERS[n]);
    fillObjects(panel, n, picture, false);
  });
  preload(numAudio(Math.max(a, b)));
  setTimeout(() => { if (more === m && !m.locked) play('q-more', 'איפה יש יותר?'); }, 400);
}

function pickMore(panel) {
  const m = more;
  if (!m || m.locked) return;
  const n = +panel.dataset.n;
  const other = +$(panel.id === 'more-a' ? 'more-b' : 'more-a').dataset.n;

  if (n < other) {
    boop();
    panel.classList.remove('shake');
    void panel.offsetWidth;
    panel.classList.add('shake');
    return;
  }

  m.locked = true;
  m.round++;
  panel.classList.add('right');
  ding();
  renderDots('more-dots', m.round, NUM_ROUNDS);
  setTimeout(() => { if (more === m) play(numAudio(n), NUMBERS[n]); }, 350);
  setTimeout(() => {
    if (more !== m) return;
    if (m.round >= NUM_ROUNDS) finishGame('more');
    else nextMoreRound();
  }, 2000);
}

// ---------- Adding with pictures ----------

let add = null;

// `max` is the largest sum, 5 or 10.
function startAdd(max) {
  add = { max, round: 0, sum: 0, tally: null, locked: false };
  $('add-done').hidden = true;
  $('add-play').hidden = false;
  preload('bravo');
  preload('q-add');
  nextAddRound();
}

function nextAddRound() {
  const a = add;
  a.sum = pickOne(range(2, a.max).filter(v => v !== a.sum));
  const left = pickOne(range(1, a.sum - 1));
  const right = a.sum - left;
  const picture = pickOne(OBJECTS);
  a.tally = { n: 0 };
  a.locked = false;

  renderDots('add-dots', a.round, NUM_ROUNDS);
  fillObjects($('add-a'), left, picture, true);
  fillObjects($('add-b'), right, picture, true);
  $('add-a-num').textContent = left;
  $('add-b-num').textContent = right;
  $('add-slot').textContent = '?';
  $('add-slot').classList.remove('filled');
  numberCards('add-cards', nearChoices(a.sum, 1, a.max));
  range(1, a.sum).forEach(v => preload(numAudio(v)));
  setTimeout(() => { if (add === a && !a.locked) play('q-add', 'כמה יש ביחד?'); }, 400);
}

function pickAdd(btn) {
  const a = add;
  if (!a || a.locked || btn.classList.contains('off')) return;
  if (!answerCard(btn, a.sum, 'add-cards')) return;

  a.locked = true;
  a.round++;
  $('add-slot').textContent = a.sum;
  $('add-slot').classList.add('filled');
  renderDots('add-dots', a.round, NUM_ROUNDS);
  setTimeout(() => { if (add === a) play(numAudio(a.sum), NUMBERS[a.sum]); }, 350);
  setTimeout(() => {
    if (add !== a) return;
    if (a.round >= NUM_ROUNDS) finishGame('add');
    else nextAddRound();
  }, 2000);
}

// ---------- How many sounds ----------

// Words from WORDS split into their sounds (צלילים), as taught in kindergarten: every consonant
// with its vowel is one sound — כ-ל-ב is 3, א-נ-נ-ס is 4. A ו or י that is only a vowel and a
// silent final ה belong to the sound before them (ב-לו-ן is 3, ב-נ-נה is 3).
const BEATS = [
  'א-ף ד-ג דו-ב ה-ר י-ד ל-ב נ-ר סו-ס סי-רה ע-ץ עו-גה פי-ל פ-רה פי-צה צ-ב קו-ף תו-ת',
  'א-ר-יה או-ז-ן ב-לו-ן ב-נ-נה ב-י-ת ג-ז-ר ג-לי-דה ג-מ-ל גי-ט-רה ד-בו-רה ד-ל-ת ו-ר-ד וו-פ-ל ז-ב-רה ז-א-ב ז-ח-ל ח-תו-ל ח-זי-ר ח-צי-ל ט-וו-ס י-ר-ח כ-ל-ב כ-דו-ר כו-ב-ע',
  'כו-כ-ב לי-מו-ן ל-ח-ם מ-טו-ס נ-ח-ש נ-מ-לה נ-ע-ל ס-פ-ר פ-ר-ח צי-פו-ר ק-ש-ת קי-פו-ד קו-בי-יה רו-בו-ט ר-ד-יו ש-מ-ש ש-עו-ן שו-ע-ל ת-פו-ח תי-נו-ק',
  'א-ב-טי-ח א-נ-נ-ס ב-ר-וו-ז חי-ל-זו-ן ט-ל-פו-ן י-נ-שו-ף מ-פ-ת-ח מ-ט-רי-יה סו-כ-רי-יה ע-כ-ב-ר ע-נ-בי-ם עי-פ-רו-ן פ-ר-פ-ר ר-כ-ב-ת שו-קו-ל-ד',
  'הי-פו-פו-ט-ם ט-ר-ק-טו-ר ל-וו-יי-ת-ן צ-פ-ר-ד-ע ת-ר-נ-גו-ל',
];
const BEAT_WORDS = BEATS.flatMap(line => line.split(' ')).map(split => {
  const parts = split.split('-');
  const text = parts.join('');
  const letter = LETTERS.findIndex(l => l.ch === text[0]);
  return { beats: parts.length, parts, text, letter, word: WORDS[letter].findIndex(w => w[0] === text) };
});
const BEATS_MIN = 2;
const BEATS_MAX = 5;

let beats = null;

function startBeats() {
  beats = { round: 0, used: [], item: null, locked: false };
  $('beats-done').hidden = true;
  $('beats-play').hidden = false;
  preload('bravo');
  nextBeatsRound();
}

function nextBeatsRound() {
  const b = beats;
  // A different number of sounds from last time, so the answer keeps changing.
  const count = pickOne(range(BEATS_MIN, BEATS_MAX).filter(n => n !== b.item?.beats));
  b.item = pickOne(BEAT_WORDS.filter(w => w.beats === count && !b.used.includes(w.text)));
  b.used.push(b.item.text);
  b.locked = false;

  renderDots('beats-dots', b.round, NUM_ROUNDS);
  $('beats-pic').textContent = WORDS[b.item.letter][b.item.word][1];
  $('beats-pic').setAttribute('aria-label', `להשמיע: ${b.item.text}`);
  $('beats-claps').innerHTML = '';
  $('beats-cards').innerHTML = range(BEATS_MIN, BEATS_MAX).map(n =>
    `<button class="namecard clap-card" type="button" data-value="${n}" aria-label="${NUMBERS[n]}">${n}` +
    `<span aria-hidden="true">${'●'.repeat(n)}</span></button>`).join('');

  preload(wordAudio(b.item.letter, b.item.word));
  setTimeout(() => { if (beats === b && !b.locked) sayBeatsWord(); }, 400);
}

function sayBeatsWord() {
  if (beats) play(wordAudio(beats.item.letter, beats.item.word), beats.item.text);
}

function pickBeats(btn) {
  const b = beats;
  if (!b || b.locked || btn.classList.contains('off')) return;
  const allShown = 1400 + b.item.beats * 600;
  cheerDelay = allShown + 900;
  const right = answerCard(btn, b.item.beats, 'beats-cards');
  cheerDelay = CHEER_DELAY;
  if (!right) {
    setTimeout(() => { if (beats === b && !b.locked) sayBeatsWord(); }, 700);
    return;
  }

  // Count the word out: the word once more, then the letters of each צליל, one by one, each
  // with a rising xylophone note. (A celebration due now waits until they have all been shown.)
  b.locked = true;
  b.round++;
  renderDots('beats-dots', b.round, NUM_ROUNDS);
  setTimeout(() => { if (beats === b) sayBeatsWord(); }, 350);
  b.item.parts.forEach((letters, k) => setTimeout(() => {
    if (beats !== b) return;
    $('beats-claps').insertAdjacentHTML('beforeend', `<i>${letters}</i>`);
    xylophone(k);
  }, 1400 + k * 600));
  setTimeout(() => {
    if (beats !== b) return;
    if (b.round >= NUM_ROUNDS) finishGame('beats');
    else nextBeatsRound();
  }, allShown + 2200);
}

// A xylophone note for the k-th sound, each higher than the one before.
const XYLOPHONE = [523.25, 587.33, 659.25, 783.99, 880];
const xylophone = k => xylophoneNote(XYLOPHONE[k]);

function xylophoneNote(pitch, loudness = 1) {
  const ctx = getAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  // the note and a short bright overtone, for the strike of the mallet
  [[1, 0.28, 0.5], [4, 0.07, 0.14]].forEach(([mult, volume, seconds]) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch * mult, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume * loudness, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + seconds + 0.03);
  });
}

// ---------- Spell the picture ----------

// A picture is shown and its word spoken; its letters lie shuffled below a row of empty boxes.
// The child taps them in order (right to left) and each one jumps into the next box, saying
// its name. Level 1: words of 2-3 letters, level 2: 4-5 letters, all from WORDS.
let spell = null;

function startSpell(level) {
  const [min, max] = level === 1 ? [2, 3] : [4, 5];
  spell = {
    level, round: 0, used: [], word: null, pos: 0, locked: false,
    pool: WORDS.flatMap((ws, letter) => ws.map((w, word) => ({ text: w[0], pic: w[1], letter, word })))
      .filter(w => w.text.length >= min && w.text.length <= max),
  };
  $('spell-done').hidden = true;
  $('spell-play').hidden = false;
  preload('bravo');
  nextSpellRound();
}

function nextSpellRound() {
  const s = spell;
  s.word = pickOne(s.pool.filter(w => !s.used.includes(w.text)));
  s.used.push(s.word.text);
  s.pos = 0;
  s.locked = false;
  const chars = [...s.word.text];

  renderDots('spell-dots', s.round, NUM_ROUNDS);
  $('spell-pic').textContent = s.word.pic;
  $('spell-pic').setAttribute('aria-label', `להשמיע: ${s.word.text}`);
  $('spell-slots').innerHTML = chars.map(() => '<i></i>').join('');
  // Shuffle until the letters are out of order, so the word isn't already spelled.
  let order;
  do { order = shuffle(chars.map((_, k) => k)); } while (chars.length > 1 && order.every((k, i) => chars[k] === chars[i]));
  $('spell-tiles').innerHTML = order.map(k =>
    `<button class="namecard spell-tile" type="button">${chars[k]}</button>`).join('');

  preload(wordAudio(s.word.letter, s.word.word));
  chars.forEach(c => { const g = glyphFor(c); if (g) preload(g.audio); });
  setTimeout(() => { if (spell === s && !s.locked) saySpellWord(); }, 400);
}

function saySpellWord() {
  if (spell) play(wordAudio(spell.word.letter, spell.word.word), spell.word.text);
}

function pickSpell(btn) {
  const s = spell;
  if (!s || s.locked || btn.classList.contains('used')) return;
  const chars = [...s.word.text];

  if (btn.textContent !== chars[s.pos]) {
    boop();
    restartAnimation(btn, 'shake');
    return;
  }

  btn.classList.add('used');
  const slot = $('spell-slots').children[s.pos];
  slot.textContent = chars[s.pos];
  slot.classList.add('filled');
  const g = glyphFor(chars[s.pos]);
  if (g) play(g.audio, g.letter.name);
  s.pos++;
  if (s.pos < chars.length) return;

  // The whole word: cheer, then say it.
  s.locked = true;
  s.round++;
  renderDots('spell-dots', s.round, NUM_ROUNDS);
  $('spell-slots').classList.add('cheer');
  setTimeout(() => { if (spell === s) { ding(); saySpellWord(); } }, 700);
  setTimeout(() => {
    $('spell-slots').classList.remove('cheer');
    if (spell !== s) return;
    if (s.round >= NUM_ROUNDS) finishGame('spell');
    else nextSpellRound();
  }, 2600);
}

// ---------- Find the hidden letters ----------

// A black-and-white colouring-page scene (a park or a beach) with letters scattered through it.
// One letter is hidden several times; the boxes above the picture show how many. Each one the
// child finds turns colour and says its name; when all are found the whole scene is coloured in.
// Tapping a different letter is a mistake: it shakes, with a boop().

// Line drawings on a 100 x 100 box, standing on y = 100. Shapes with class "s" are filled with
// their --fill colour when the scene is coloured in.
const ART = {
  tree: '<path class="s" style="--fill:#cdeccf" d="M50,8 C80,8 94,32 82,50 C96,64 80,84 60,76 C54,88 40,88 36,76 C18,84 4,62 18,50 C6,32 22,8 50,8 Z"/><path class="s" style="--fill:#e0b98a" d="M44,78 L41,100 H59 L56,78"/>',
  house: '<path class="s" style="--fill:#ffd6c9" d="M20,48 V100 H80 V48"/><path class="s" style="--fill:#f4978e" d="M10,50 L50,14 L90,50 Z"/><path class="s" style="--fill:#fff3b0" d="M42,100 V74 H58 V100"/><rect class="s" style="--fill:#cfe8ff" x="26" y="58" width="12" height="12"/><rect class="s" style="--fill:#cfe8ff" x="62" y="58" width="12" height="12"/><path class="s" style="--fill:#f4978e" d="M66,30 V16 H76 V39"/>',
  sun: '<circle class="s" style="--fill:#ffe066" cx="50" cy="50" r="18"/><path d="M50,22 V8 M50,78 V92 M22,50 H8 M78,50 H92 M30,30 L20,20 M70,70 L80,80 M30,70 L20,80 M70,30 L80,20"/>',
  cloud: '<path class="s" style="--fill:#f1f8ff" d="M22,72 a15,15 0 0,1 4,-29 a19,19 0 0,1 36,-6 a16,16 0 0,1 18,35 Z"/>',
  bird: '<path d="M28,50 q11,-12 22,0 q11,-12 22,0"/>',
  flower: '<circle class="s" style="--fill:#ffc8dd" cx="50" cy="28" r="10"/><circle class="s" style="--fill:#ffc8dd" cx="36" cy="40" r="10"/><circle class="s" style="--fill:#ffc8dd" cx="64" cy="40" r="10"/><circle class="s" style="--fill:#ffc8dd" cx="42" cy="56" r="10"/><circle class="s" style="--fill:#ffc8dd" cx="58" cy="56" r="10"/><circle class="s" style="--fill:#ffe066" cx="50" cy="44" r="8"/><path d="M50,66 V100 M50,86 q-12,-4 -16,-14"/>',
  mushroom: '<path class="s" style="--fill:#ff8fa3" d="M14,62 Q50,14 86,62 Z"/><path class="s" style="--fill:#fff1e6" d="M38,62 V100 H62 V62"/><circle cx="36" cy="46" r="4"/><circle cx="60" cy="38" r="5"/>',
  butterfly: '<path class="s" style="--fill:#e2c6ff" d="M50,42 C30,14 10,32 22,48 C10,62 30,78 50,58 C70,78 90,62 78,48 C90,32 70,14 50,42 Z"/><path d="M50,32 V76 M44,24 l6,8 l6,-8"/>',
  cat: '<circle class="s" style="--fill:#ffe5a0" cx="50" cy="60" r="28"/><path class="s" style="--fill:#ffe5a0" d="M28,44 L24,20 L44,34 Z M72,44 L76,20 L56,34 Z"/><circle cx="40" cy="56" r="3"/><circle cx="60" cy="56" r="3"/><path d="M44,68 q6,6 12,0 M22,64 H6 M24,70 L8,76 M78,64 H94 M76,70 L92,76"/>',
  ball: '<circle class="s" style="--fill:#a0c4ff" cx="50" cy="70" r="28"/><path d="M22,70 q28,-18 56,0 M50,42 q-14,28 0,56"/>',
  fish: '<path class="s" style="--fill:#ffd6a5" d="M16,50 Q42,24 70,50 Q42,76 16,50 Z"/><path class="s" style="--fill:#ffd6a5" d="M70,50 L88,36 V64 Z"/><circle cx="30" cy="46" r="3"/>',
  grass: '<path d="M30,100 L35,82 L40,100 L46,76 L52,100 L58,84 L63,100 L68,88 L72,100"/>',
  boat: '<path class="s" style="--fill:#ffb4a2" d="M14,72 H86 L74,90 H26 Z"/><path class="s" style="--fill:#ffffff" d="M50,12 V68 H24 Z"/><path class="s" style="--fill:#ffe066" d="M54,22 V68 H76 Z"/>',
  umbrella: '<path class="s" style="--fill:#ff8fa3" d="M10,44 Q50,4 90,44 Q80,36 70,44 Q60,36 50,44 Q40,36 30,44 Q20,36 10,44 Z"/><path d="M50,44 V100"/>',
  bucket: '<path class="s" style="--fill:#a0c4ff" d="M28,52 H72 L66,100 H34 Z"/><path d="M28,52 Q50,24 72,52"/>',
  starfish: '<path class="s" style="--fill:#ffb347" d="M50,40 L58,62 L82,62 L62,76 L70,98 L50,84 L30,98 L38,76 L18,62 L42,62 Z"/>',
  shell: '<path class="s" style="--fill:#ffd6e0" d="M50,98 C18,98 14,58 50,48 C86,58 82,98 50,98 Z"/><path d="M50,98 L38,54 M50,98 L50,48 M50,98 L62,54"/>',
  crab: '<ellipse class="s" style="--fill:#ff8c69" cx="50" cy="76" rx="24" ry="16"/><path d="M28,80 L14,90 M28,74 L12,76 M72,80 L86,90 M72,74 L88,76 M38,64 L30,48 M62,64 L70,48"/><circle class="s" style="--fill:#ff8c69" cx="28" cy="44" r="7"/><circle class="s" style="--fill:#ff8c69" cx="72" cy="44" r="7"/><circle cx="44" cy="70" r="2"/><circle cx="56" cy="70" r="2"/>',
  palm: '<path class="s" style="--fill:#e0b98a" d="M46,100 Q44,60 52,30 L58,30 Q52,60 56,100 Z"/><path class="s" style="--fill:#b9fbc0" d="M55,30 Q30,8 8,26 Q32,18 55,30 Z M55,30 Q80,6 98,24 Q76,18 55,30 Z M55,30 Q38,34 24,58 Q44,40 55,30 Z M55,30 Q72,38 84,60 Q66,40 55,30 Z"/>',
};

const SCENE_W = 900, SCENE_H = 560;
const HIDDEN_LEVELS = {
  1: { targets: 3, decoys: 5, size: 66 },
  2: { targets: 5, decoys: 12, size: 52 },
};

const rand = (a, b) => a + Math.random() * (b - a);

// Places a drawing so that its bottom centre stands at (x, y).
function art(name, x, y, scale, turn = 0) {
  return `<g transform="translate(${(x - 50 * scale).toFixed(0)} ${(y - 100 * scale).toFixed(0)}) rotate(${turn} ${50 * scale} ${100 * scale}) scale(${scale.toFixed(2)})">${ART[name]}</g>`;
}

// A wavy line from x0 to x1 at height y.
function wave(x0, x1, y, step = 30, h = 8) {
  let d = `M${x0},${y}`;
  for (let x = x0; x < x1; x += step) d += ` q${step / 2},${-h} ${step},0`;
  return `<path d="${d}"/>`;
}

// The park: sky, hills, trees and a house, a pond with fish, flowers and grass.
function parkScene() {
  const p = [];
  const pondX = rand(220, 680), pondY = rand(440, 480);
  const inPond = (x, y) => ((x - pondX) / 150) ** 2 + ((y - pondY) / 70) ** 2 < 1;
  p.push('<rect class="s" style="--fill:#e3f5ff" width="900" height="560"/>');
  p.push('<path class="s" style="--fill:#e2f4d6" d="M0,250 Q150,190 300,240 T600,230 T900,245 V560 H0 Z"/>');
  const sunLeft = Math.random() < 0.5;
  p.push(art('sun', sunLeft ? 90 : 810, 150, 1.3));
  for (let k = 0; k < 3; k++) p.push(art('cloud', rand(200, 700) + (k - 1) * 120, rand(90, 140), rand(0.9, 1.3)));
  for (let k = 0; k < 4; k++) p.push(art('bird', rand(180, 720), rand(70, 190), rand(0.5, 0.8)));
  shuffle([120, 300, 640, 790]).slice(0, 3).forEach(x => p.push(art('tree', x + rand(-30, 30), rand(250, 270), rand(1.6, 2))));
  p.push(art('house', rand(400, 520), 262, 1.5));
  p.push(`<ellipse class="s" style="--fill:#bde0fe" cx="${pondX.toFixed(0)}" cy="${pondY.toFixed(0)}" rx="150" ry="70"/>`);
  p.push(wave(pondX - 90, pondX + 60, pondY - 18, 24, 6), wave(pondX - 40, pondX + 90, pondY + 26, 24, 6));
  p.push(art('fish', pondX - 60, pondY + 20, 0.55), art('fish', pondX + 50, pondY + 5, 0.5, 10));
  const spot = () => { let x, y; do { x = rand(30, 870); y = rand(300, 550); } while (inPond(x, y)); return [x, y]; };
  ['flower', 'flower', 'flower', 'flower', 'mushroom', 'mushroom', 'cat', 'ball', 'butterfly', 'butterfly'].forEach(name => {
    const [x, y] = spot();
    p.push(art(name, x, y, name === 'cat' ? 1.1 : rand(0.6, 0.85), name === 'butterfly' ? Math.round(rand(-20, 20)) : 0));
  });
  for (let k = 0; k < 34; k++) { const [x, y] = spot(); p.push(art('grass', x, y, rand(0.35, 0.6))); }
  return p.join('');
}

// The beach: sky, the sea with boats and fish, the sand with an umbrella, a bucket and shells.
function beachScene() {
  const p = [];
  p.push('<rect class="s" style="--fill:#e3f5ff" width="900" height="560"/>');
  let sea = 'M0,215';
  for (let x = 0; x < 900; x += 50) sea += ' q25,-12 50,0';
  p.push(`<path class="s" style="--fill:#bde0fe" d="${sea} V420 H0 Z"/>`);
  p.push('<path class="s" style="--fill:#ffe8b0" d="M0,410 Q220,385 450,405 T900,400 V560 H0 Z"/>');
  const sunLeft = Math.random() < 0.5;
  p.push(art('sun', sunLeft ? 90 : 810, 150, 1.2));
  for (let k = 0; k < 3; k++) p.push(art('cloud', rand(200, 700) + (k - 1) * 120, rand(80, 130), rand(0.8, 1.2)));
  for (let k = 0; k < 4; k++) p.push(art('bird', rand(180, 720), rand(60, 170), rand(0.5, 0.8)));
  p.push(art('boat', rand(150, 380), 235, 1.2), art('boat', rand(520, 760), 228, 0.9));
  for (let k = 0; k < 7; k++) { const x = rand(20, 760); p.push(wave(x, x + rand(80, 160), rand(260, 395), 22, 5)); }   // little waves
  for (let k = 0; k < 5; k++) p.push(art('fish', rand(60, 840), rand(300, 400), rand(0.45, 0.65), Math.round(rand(-15, 15))));
  p.push(art('palm', Math.random() < 0.5 ? 60 : 840, 470, 2.1));
  ['umbrella', 'bucket', 'starfish', 'starfish', 'shell', 'shell', 'crab', 'ball'].forEach(name =>
    p.push(art(name, rand(120, 780), rand(450, 550), name === 'umbrella' ? 1.5 : rand(0.55, 0.8), Math.round(rand(-10, 10)))));
  for (let k = 0; k < 40; k++) p.push(`<circle cx="${rand(0, 900).toFixed(0)}" cy="${rand(420, 556).toFixed(0)}" r="1.6"/>`);
  return p.join('');
}

let hidden = null;

function startHidden(level) {
  hidden = { level, round: 0, used: [], letter: -1, found: 0, total: 0, locked: false, hint: 0, lastScene: -1 };
  $('hidden-done').hidden = true;
  $('hidden-play').hidden = false;
  preload('bravo');
  nextHiddenRound();
}

function nextHiddenRound() {
  const h = hidden;
  const cfg = HIDDEN_LEVELS[h.level];
  const all = LETTERS.map((_, i) => i);
  h.letter = pickOne(all.filter(i => !h.used.includes(i)));
  h.used.push(h.letter);
  h.found = 0;
  h.total = cfg.targets;
  h.locked = false;
  h.lastScene = h.lastScene === 0 ? 1 : 0;
  const ch = LETTERS[h.letter].ch;

  // Other letters to confuse: never ones too close to the target in this font.
  const banned = TOO_ALIKE.filter(pair => pair.includes(ch)).join('');
  const others = all.filter(i => i !== h.letter && !banned.includes(LETTERS[i].ch));
  const letters = [...Array(cfg.targets).fill(h.letter), ...Array.from({ length: cfg.decoys }, () => pickOne(others))];

  // Spread the letters out: each keeps a letter's width away from the others.
  const spots = [];
  letters.forEach(() => {
    let x, y, tries = 0;
    do { x = rand(50, SCENE_W - 50); y = rand(50, SCENE_H - 45); tries++; }
    while (tries < 200 && spots.some(([a, b]) => Math.hypot(a - x, b - y) < cfg.size * 1.5));
    spots.push([x, y]);
  });
  const marks = letters.map((i, k) => {
    const [x, y] = spots[k];
    const size = cfg.size * rand(0.8, 1.15);
    return `<g class="hidden-letter ${i === h.letter ? 'target' : 'decoy'}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${Math.round(rand(-30, 30))})">` +
      `<circle class="hidden-hit" r="${(size * 0.62).toFixed(0)}"/>` +
      `<text font-size="${size.toFixed(0)}" text-anchor="middle" dominant-baseline="central">${LETTERS[i].ch}</text></g>`;
  });

  renderDots('hidden-dots', h.round, NUM_ROUNDS);
  $('hidden-target').textContent = ch;
  $('hidden-boxes').innerHTML = Array(cfg.targets).fill('<i></i>').join('');
  $('hidden-scene').innerHTML =
    `<svg viewBox="0 0 ${SCENE_W} ${SCENE_H}" class="hidden-svg" role="img" aria-label="תמונה שמסתתרות בה אותיות">` +
    `<g class="hidden-drawing">${h.lastScene === 0 ? parkScene() : beachScene()}</g>${marks.join('')}</svg>`;
  preload(letterAudio(h.letter));
  armHiddenHint();
}

// If the child is stuck for a while, one of the letters still hidden starts to glow.
function armHiddenHint() {
  const h = hidden;
  clearTimeout(h.hint);
  h.hint = setTimeout(() => {
    if (hidden === h && !h.locked) document.querySelector('#hidden-scene .target:not(.found)')?.classList.add('hint');
  }, 25000);
}

function pickHidden(g) {
  const h = hidden;
  if (!h || h.locked || !g || g.classList.contains('found')) return;

  if (!g.classList.contains('target')) {
    boop();
    restartAnimation(g.querySelector('text'), 'shake');
    return;
  }

  // One more found: colour it, tick a box, say the letter.
  g.classList.remove('hint');
  g.classList.add('found');
  const box = $('hidden-boxes').children[h.found];
  box.textContent = LETTERS[h.letter].ch;
  box.classList.add('on');
  h.found++;
  ding();
  play(letterAudio(h.letter), LETTERS[h.letter].name);
  armHiddenHint();
  if (h.found < h.total) return;

  // All found: the whole picture is coloured in.
  h.locked = true;
  h.round++;
  clearTimeout(h.hint);
  $('hidden-scene').querySelector('svg').classList.add('colored');
  renderDots('hidden-dots', h.round, NUM_ROUNDS);
  setTimeout(() => {
    if (hidden !== h) return;
    if (h.round >= NUM_ROUNDS) finishGame('hidden');
    else nextHiddenRound();
  }, 3000);
}

// ---------- Rhymes ----------

// A picture is shown and its word spoken; the child picks, from three more pictures, the one
// whose word rhymes with it. The children can't read, so every answer is a picture: each card
// says its word from its own 🔊, and tapping the card chooses it.
// RHYME_GROUPS are rhyme families, every member a picture [emoji, word, sound file number],
// each family with a `sound` tag shared by families that sound alike. The word's recording is
// audio/rhymes/<nn>.m4a, nn being its file number, so pictures can be removed or moved freely.
const RHYME_GROUPS = [
  { sound: 'on', words: [['🎈', 'בלון', 1], ['🍋', 'לימון', 2], ['⏰', 'שעון', 3], ['☎️', 'טלפון', 4], ['🏰', 'ארמון', 5], ['🧼', 'סבון', 6], ['🥒', 'מלפפון', 7], ['✏️', 'עיפרון', 8]] },
  { sound: 'im', words: [['🚲', 'אופניים', 9], ['✂️', 'מספריים', 10], ['🧦', 'גרביים', 11], ['👓', 'משקפיים', 12], ['👀', 'עיניים', 13], ['👖', 'מכנסיים', 14], ['🙌', 'ידיים', 15], ['👟👟', 'נעליים', 16]] },
  { sound: 'ach', words: [['🌸', 'פרח', 18], ['🧊', 'קרח', 22]] },
  { sound: 'ach', words: [['🌙', 'ירח', 17], ['🔑', 'מפתח', 20]] },
  { sound: 'a', words: [['🥚', 'ביצה', 23], ['img:feather', 'נוצה', 62]] },
  { sound: 'a', words: [['🐜', 'נמלה', 25], ['👗', 'שמלה', 26]] },
  { sound: 'et', words: [['🐔', 'תרנגולת', 27], ['img:comb', 'כרבולת', 63]] },
  { sound: 'er', words: [['🐆', 'נמר', 30], ['🎹', 'פסנתר', 64], ['img:nail', 'מסמר', 67]] },
  { sound: 'av', words: [['⭐', 'כוכב', 34], ['🐰', 'ארנב', 33]] },
  { sound: 'av', words: [['🐢', 'צב', 32], ['img:back', 'גב', 65]] },
  { sound: 'of', words: [['🐵', 'קוף', 35], ['🥁', 'תוף', 36], ['🏖️', 'חוף', 37]] },
  { sound: 'ev', words: [['🐶', 'כלב', 38], ['❤️', 'לב', 39]] },
  { sound: 'gel', words: [['🦵', 'רגל', 40], ['🚩', 'דגל', 41]] },
  { sound: 'esh', words: [['☀️', 'שמש', 42], ['img:freckles', 'נמש', 66]] },
  { sound: 'af', words: [['👃', 'אף', 44], ['img:flipflops', 'כפכף', 68]] },
  { sound: 'us', words: [['🐴', 'סוס', 46], ['🚌', 'אוטובוס', 47]] },
  { sound: 'a', words: [['🧀', 'גבינה', 48], ['🚢', 'ספינה', 49], ['🎁', 'מתנה', 50], ['🖼️', 'תמונה', 51]] },
  { sound: 'a', words: [['👧', 'ילדה', 52], ['🍦', 'גלידה', 53]] },
  { sound: 'ag', words: [['🐟', 'דג', 69], ['img:roof', 'גג', 70]] },
  { sound: 'im', words: [['👧👦', 'ילדים', 56], ['🌹🌹', 'ורדים', 57], ['⚽🏀', 'כדורים', 58], ['💐', 'פרחים', 59], ['👫', 'חברים', 60], ['🎨', 'ציורים', 61]] },
];
const RHYME_ITEMS = RHYME_GROUPS.flatMap(({ sound, words }, group) => words.map(([pic, word, file]) =>
  ({ pic, word, group, sound, audio: `rhymes/${String(file).padStart(2, '0')}` })));

// A picture is an emoji, or 'img:<name>' for a drawing in images/rhymes/ (for words that have
// no emoji every computer can show: נוצה, כרבולת, גב, נמש, מסמר, כפכף, גג).
function picHTML(pic) {
  return pic.startsWith('img:') ? `<img class="rhyme-img" src="images/rhymes/${pic.slice(4)}.svg" alt="">` : pic;
}

// True for a picture made of two emoji (🌹🌹), counted as the eye sees them.
function isTwoPics(pic) {
  if (pic.startsWith('img:')) return false;
  if (window.Intl && Intl.Segmenter) return [...new Intl.Segmenter().segment(pic)].length > 1;
  return [...pic.replace(/[\uFE0F\u200D\u20E3]/g, '')].length > 1;
}

let rhyme = null;

function startRhyme() {
  rhyme = { round: 0, used: [], item: null, answer: null, locked: false };
  $('rhyme-done').hidden = true;
  $('rhyme-play').hidden = false;
  preload('bravo');
  nextRhymeRound();
}

function nextRhymeRound() {
  const r = rhyme;
  // A picture from a family not used yet in this game, and another member of its family.
  r.item = pickOne(RHYME_ITEMS.filter(it => !r.used.includes(it.group)));
  r.used.push(r.item.group);
  r.answer = pickOne(RHYME_ITEMS.filter(it => it.group === r.item.group && it !== r.item));
  r.locked = false;

  // Two wrong pictures, each from a different other family that doesn't even sound close
  // (all the "-ָה" families share one sound, as do "-ִים" and "-ַיִם"), so nothing else rhymes.
  const others = [];
  for (const g of shuffle(RHYME_GROUPS.map((_, g) => g))) {
    const sound = RHYME_GROUPS[g].sound;
    if (sound === r.item.sound || others.some(o => RHYME_GROUPS[o].sound === sound)) continue;
    others.push(g);
    if (others.length === 2) break;
  }
  const choices = shuffle([r.answer, ...others.map(g => pickOne(RHYME_ITEMS.filter(it => it.group === g)))]);

  renderDots('rhyme-dots', r.round, NUM_ROUNDS);
  $('rhyme-pic').innerHTML = picHTML(r.item.pic);
  $('rhyme-pic').classList.toggle('rhyme-two', isTwoPics(r.item.pic));
  $('rhyme-pic').setAttribute('aria-label', `להשמיע: ${r.item.word}`);
  $('rhyme-cards').innerHTML = choices.map(it => {
    const n = RHYME_ITEMS.indexOf(it);
    return `<div class="rhyme-card" data-n="${n}">` +
      `<button class="rhyme-pick${isTwoPics(it.pic) ? ' rhyme-two' : ''}" type="button" data-n="${n}" aria-label="${it.word}">${picHTML(it.pic)}</button>` +
      `<button class="rhyme-say" type="button" data-say="${n}" aria-label="להשמיע: ${it.word}">🔊</button></div>`;
  }).join('');

  [r.item, ...choices].forEach(it => preload(it.audio));
  setTimeout(() => { if (rhyme === r && !r.locked) sayRhymeWord(); }, 400);
}

function sayRhymeWord() {
  if (rhyme) play(rhyme.item.audio, rhyme.item.word);
}

function sayRhymeItem(n) {
  const it = RHYME_ITEMS[n];
  play(it.audio, it.word);
}

function pickRhyme(btn) {
  const r = rhyme;
  const card = btn.closest('.rhyme-card');
  if (!r || r.locked || card.classList.contains('off')) return;

  if (RHYME_ITEMS[+btn.dataset.n] !== r.answer) {
    boop();
    restartAnimation(card, 'shake');
    card.classList.add('off');
    setTimeout(() => { if (rhyme === r && !r.locked) sayRhymeWord(); }, 700);
    return;
  }

  // Right: say the pair, the picture's word and then its rhyme.
  r.locked = true;
  r.round++;
  card.classList.add('right');
  $('rhyme-cards').querySelectorAll('.rhyme-card:not(.right)').forEach(c => c.classList.add('off'));
  ding();
  renderDots('rhyme-dots', r.round, NUM_ROUNDS);
  setTimeout(() => { if (rhyme === r) sayRhymeWord(); }, 400);
  setTimeout(() => { if (rhyme === r) play(r.answer.audio, r.answer.word); }, 1300);
  setTimeout(() => {
    if (rhyme !== r) return;
    if (r.round >= NUM_ROUNDS) finishGame('rhyme');
    else nextRhymeRound();
  }, 2900);
}

// ---------- Letter road ----------

// The car drives through the letters in alphabet order (no final letters). At each stop three
// letter bubbles wait in the three lanes; the child taps the next letter. Right: the car drives
// into it, it bursts and its name is spoken. Wrong: the car bumps it and backs up to try again.
// The car stays put on screen: the road, the trees and the bubbles move under it.

const ROAD_LANES = 3;

let road = null;

function startRoad() {
  road = { next: 0, lane: 1, locked: true };
  $('road-done').hidden = true;
  $('road-play').hidden = false;
  $('road-car').style.setProperty('--lane', 1);
  preload('bravo');
  renderRoadMap();
  placeGates(true);
}

// The whole alphabet along the top, so the child sees where the car is on its trip.
function renderRoadMap() {
  $('road-map').innerHTML = LETTERS.map((l, i) =>
    `<i class="${i < road.next ? 'done' : i === road.next ? 'now' : ''}">${l.ch}</i>`).join('');
}

// Three bubbles: the next letter and two of its neighbours in the alphabet, which makes the
// choice about order. They drive in from the far side of the road.
function placeGates(first) {
  const r = road;
  const n = r.next;
  const near = shuffle(range(Math.max(0, n - 3), Math.min(LETTERS.length - 1, n + 3)).filter(i => i !== n)).slice(0, ROAD_LANES - 1);
  const letters = shuffle([n, ...near]);
  const world = $('road-world');

  world.style.transition = 'none';
  world.style.transform = first ? 'translateX(0)' : 'translateX(-70%)';
  world.innerHTML = letters.map((i, lane) =>
    `<button class="gate" type="button" data-letter="${i}" style="--lane: ${lane}; --hue: ${(n + lane) % 6}" aria-label="${LETTERS[i].name}">${LETTERS[i].ch}</button>`).join('');
  preload(letterAudio(n));

  if (first) { r.locked = false; return; }
  void world.offsetWidth;
  drive(world, 'translateX(0)', 900, 'ease-out');
  setTimeout(() => { if (road === r) r.locked = false; }, 900);
}

// Moves the bubbles (and with them the road) under the car for `ms`; reversed when backing up.
function drive(world, transform, ms, easing, reverse) {
  const scene = $('road-scene');
  world.style.transition = `transform ${ms}ms ${easing}`;
  world.style.transform = transform;
  scene.classList.add('driving');
  scene.classList.toggle('reversing', !!reverse);
  engine(ms, reverse);
  clearTimeout(drive.stop);
  drive.stop = setTimeout(() => scene.classList.remove('driving', 'reversing'), ms);
}

function pickGate(gate) {
  const r = road;
  if (!r || r.locked || gate.classList.contains('off')) return;
  r.locked = true;

  // Change lane first, then drive up to the bubble's edge.
  const lane = +gate.style.getPropertyValue('--lane');
  const car = $('road-car');
  const world = $('road-world');
  const laneDelay = lane === r.lane ? 0 : 400;
  r.lane = lane;
  car.style.setProperty('--lane', lane);

  setTimeout(() => {
    if (road !== r) return;
    const gap = car.getBoundingClientRect().left - gate.getBoundingClientRect().right + 4;
    const right = +gate.dataset.letter === r.next;
    drive(world, `translateX(${gap}px)`, 1000, 'ease-in');

    setTimeout(() => {
      if (road !== r) return;
      if (!right) {
        // Bump, then back up a little for another try; that bubble is out of the race.
        boop();
        car.classList.add('bump');
        gate.classList.add('off');
        setTimeout(() => {
          car.classList.remove('bump');
          if (road !== r) return;
          drive(world, 'translateX(0)', 900, 'ease-out', true);
          setTimeout(() => { if (road === r) r.locked = false; }, 900);
        }, 450);
        return;
      }

      gate.classList.add('popped');
      ding();
      play(letterAudio(r.next), LETTERS[r.next].name);
      r.next++;
      renderRoadMap();
      if (r.next >= LETTERS.length) { setTimeout(() => { if (road === r) finishGame('road'); }, 1600); return; }
      // Drive on past the stop; the next bubbles arrive.
      setTimeout(() => {
        if (road !== r) return;
        world.querySelectorAll('.gate:not(.popped)').forEach(g => g.classList.add('gone'));
        drive(world, `translateX(calc(${gap}px + 40%))`, 700, 'linear');
        setTimeout(() => { if (road === r) placeGates(false); }, 700);
      }, 900);
    }, 1000);
  }, laneDelay);
}

// A soft engine hum while the car moves; lower when backing up.
function engine(ms, reverse) {
  const ctx = getAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  const now = ctx.currentTime, end = now + ms / 1000;
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(reverse ? 95 : 70, now);
  osc.frequency.linearRampToValueAtTime(reverse ? 65 : 115, end);
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.07, now + 0.12);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);
  osc.connect(filter).connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(end);
}

// ---------- Games: shared pieces ----------

const GAME_ROUNDS = 5;

// Plays the names of a run of items one after another.
function sayInTurn(items, gap) {
  items.forEach((item, k) => setTimeout(() => play(item.audio, item.name), k * gap));
}

// A two-note train whistle.
function toot() {
  const ctx = getAudio();
  if (!ctx) return;
  [0, 0.32].forEach(start => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t = ctx.currentTime + start;
    osc.type = 'square';
    osc.frequency.setValueAtTime(start ? 523 : 659, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.08, t + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.3);
  });
}

function restartAnimation(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

// ---------- Train (letters or numbers) ----------

// A train arrives with empty wagons; the child taps the items from the pile in order and each
// one jumps into the next wagon. A full train whistles and leaves. The engine always leads:
// letters fill right to left and the train leaves to the right, numbers the other way round.
const TRAIN_ROUNDS = 4;

let train = null;

// cfg: { items, run, ltr, title, hint }
function startTrain(cfg) {
  train = { cfg, round: 0, lastStart: -1, run: [], pos: 0, locked: true };
  $('train-title').textContent = cfg.title;
  $('train-back').href = cfg.ltr ? '#numbers' : '#abc';
  $('train-hint').textContent = cfg.hint;
  $('train-scene').dir = $('train-pile').dir = cfg.ltr ? 'ltr' : 'rtl';
  $('train-done').hidden = true;
  $('train-play').hidden = false;
  preload('bravo');
  nextTrainRound();
}

function nextTrainRound() {
  const t = train;
  const { items, run } = t.cfg;
  let start;
  do { start = Math.floor(Math.random() * (items.length - run + 1)); } while (start === t.lastStart && items.length > run);
  t.lastStart = start;
  t.run = range(start, start + run - 1);
  t.pos = 0;
  t.locked = true;

  renderDots('train-dots', t.round, TRAIN_ROUNDS);
  $('train-wagons').innerHTML = t.run.map(() => '<div class="wagon"><span></span></div>').join('');
  $('train-pile').innerHTML = shuffle([...t.run]).map(i =>
    `<button class="namecard pile-tile" type="button" data-item="${i}" aria-label="${items[i].name}">${items[i].ch}</button>`).join('');
  t.run.forEach(i => preload(items[i].audio));

  const el = $('train');
  el.className = 'train arriving';
  setTimeout(() => {
    if (train !== t) return;
    el.className = 'train';
    t.locked = false;
  }, 1300);
}

function pickTrain(btn) {
  const t = train;
  if (!t || t.locked || btn.classList.contains('used')) return;
  const idx = +btn.dataset.item;
  const item = t.cfg.items[idx];

  if (idx !== t.run[t.pos]) {
    boop();
    restartAnimation(btn, 'shake');
    return;
  }

  btn.classList.add('used');
  const wagon = $('train-wagons').children[t.pos];
  wagon.firstChild.textContent = item.ch;
  wagon.classList.add('full');
  play(item.audio, item.name);
  t.pos++;
  if (t.pos < t.run.length) return;

  t.locked = true;
  t.round++;
  cheerTick();
  renderDots('train-dots', t.round, TRAIN_ROUNDS);
  setTimeout(() => {
    if (train !== t) return;
    toot();
    $('train').className = 'train leaving';
  }, 700);
  setTimeout(() => {
    if (train !== t) return;
    if (t.round >= TRAIN_ROUNDS) finishGame('train');
    else nextTrainRound();
  }, 2600);
}

// ---------- Monkey and bananas ----------

// The voice names a letter; the child taps the banana that carries it, and it drops to the monkey.
const BANANA_SPOTS = [[12, 18], [34, 8], [58, 10], [80, 20], [24, 40], [68, 38]];

let monkey = null;

function startMonkey() {
  monkey = { round: 0, used: [], letter: -1, locked: false };
  $('monkey-done').hidden = true;
  $('monkey-play').hidden = false;
  preload('bravo');
  nextMonkeyRound();
}

function nextMonkeyRound() {
  const m = monkey;
  const all = LETTERS.map((_, i) => i);
  m.letter = pickOne(all.filter(i => !m.used.includes(i)));
  m.used.push(m.letter);
  m.locked = false;
  const letters = shuffle([m.letter, ...shuffle(all.filter(i => i !== m.letter)).slice(0, BANANA_SPOTS.length - 1)]);

  renderDots('monkey-dots', m.round, GAME_ROUNDS);
  $('monkey').className = 'monkey';
  $('monkey-bananas').innerHTML = letters.map((i, k) =>
    `<button class="banana" type="button" data-letter="${i}" style="left: ${BANANA_SPOTS[k][0]}%; top: ${BANANA_SPOTS[k][1]}%" aria-label="${LETTERS[i].name}">` +
    `<span class="banana-fruit" aria-hidden="true">🍌</span><b>${LETTERS[i].ch}</b></button>`).join('');
  preload(letterAudio(m.letter));
  setTimeout(() => { if (monkey === m && !m.locked) sayMonkey(); }, 400);
}

function sayMonkey() {
  if (monkey) play(letterAudio(monkey.letter), LETTERS[monkey.letter].name);
}

function pickBanana(btn) {
  const m = monkey;
  if (!m || m.locked) return;
  const face = $('monkey');

  if (+btn.dataset.letter !== m.letter) {
    boop();
    restartAnimation(btn, 'shake');
    restartAnimation(face, 'no');
    setTimeout(() => { if (monkey === m && !m.locked) sayMonkey(); }, 700);
    return;
  }

  // The banana drops into the monkey's hands, then the monkey eats it happily.
  m.locked = true;
  m.round++;
  renderDots('monkey-dots', m.round, GAME_ROUNDS);
  const from = btn.getBoundingClientRect(), to = face.getBoundingClientRect();
  btn.style.transition = 'transform 0.7s cubic-bezier(0.5, 0, 0.9, 0.6)';
  btn.style.transform = `translate(${to.left + to.width / 2 - from.left - from.width / 2}px, ${to.top + to.height * 0.3 - from.top - from.height / 2}px)`;
  btn.classList.add('falling');
  ding();
  sayMonkey();
  setTimeout(() => {
    if (monkey !== m) return;
    btn.classList.add('eaten');
    face.className = 'monkey yum';
    popSound();
  }, 700);
  setTimeout(() => {
    if (monkey !== m) return;
    if (m.round >= GAME_ROUNDS) finishGame('monkey');
    else nextMonkeyRound();
  }, 2200);
}

// ---------- The hungry fish ----------

// The big fish shows (and says) the letter it wants; small fish carrying letters swim past.
// Tapping a right one sends it into the big fish's mouth. FISH_NEED right fish end a round.
const FISH_NEED = 2;
const FISH_KINDS = ['🐟', '🐠', '🐡'];

let fish = null;

function startFish() {
  if (fish) clearInterval(fish.timer);
  const f = fish = { round: 0, used: [], letter: -1, got: 0, sinceRight: 3, locked: false, timer: 0 };
  $('fish-done').hidden = true;
  $('fish-play').hidden = false;
  preload('bravo');
  f.timer = setInterval(() => {
    if (fish !== f) clearInterval(f.timer);   // the child left the game
    else spawnFish();
  }, 1500);
  nextFishRound();
}

function nextFishRound() {
  const f = fish;
  f.letter = pickOne(LETTERS.map((_, i) => i).filter(i => !f.used.includes(i)));
  f.used.push(f.letter);
  f.got = 0;
  f.sinceRight = 3;
  f.locked = false;
  $('fish-swim').innerHTML = '';
  $('fish-target').textContent = LETTERS[f.letter].ch;
  renderDots('fish-dots', f.round, GAME_ROUNDS);
  renderDots('fish-marks', 0, FISH_NEED);
  preload(letterAudio(f.letter));
  spawnFish();
  setTimeout(() => { if (fish === f && !f.locked) sayFish(); }, 400);
}

function sayFish() {
  if (fish) play(letterAudio(fish.letter), LETTERS[fish.letter].name);
}

function spawnFish() {
  const f = fish;
  if (!f || f.locked || document.hidden) return;
  const right = f.sinceRight >= 2 || Math.random() < 0.35;
  f.sinceRight = right ? 0 : f.sinceRight + 1;
  const letter = right ? f.letter : pickOne(LETTERS.map((_, i) => i).filter(i => i !== f.letter));
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'swimmer';
  el.dataset.letter = letter;
  el.style.top = `${8 + Math.floor(Math.random() * 3) * 20}%`;
  el.innerHTML = `<span class="swimmer-fish" aria-hidden="true">${pickOne(FISH_KINDS)}</span><b>${LETTERS[letter].ch}</b>`;
  el.addEventListener('animationend', e => { if (e.target === el && e.animationName === 'swim') el.remove(); });
  $('fish-swim').appendChild(el);
}

function hitFish(el) {
  const f = fish;
  if (!f || f.locked || el.classList.contains('caught')) return;

  if (+el.dataset.letter !== f.letter) {
    boop();
    restartAnimation(el, 'flip');
    setTimeout(() => { if (fish === f && !f.locked) sayFish(); }, 700);
    return;
  }

  // Freeze it where it is, then let it swim into the big fish's mouth.
  const tank = $('fish-tank').getBoundingClientRect();
  const box = el.getBoundingClientRect();
  const mouth = $('big-fish').getBoundingClientRect();
  el.classList.add('caught');
  el.style.left = `${box.left - tank.left}px`;
  el.style.top = `${box.top - tank.top}px`;
  void el.offsetWidth;
  el.style.left = `${mouth.left - tank.left + mouth.width * 0.15}px`;
  el.style.top = `${mouth.top - tank.top + mouth.height * 0.25}px`;
  ding();
  sayFish();
  setTimeout(() => {
    el.remove();
    popSound();
    restartAnimation($('big-fish'), 'chomp');
  }, 650);

  f.got++;
  renderDots('fish-marks', f.got, FISH_NEED);
  if (f.got < FISH_NEED) return;
  f.locked = true;
  f.round++;
  renderDots('fish-dots', f.round, GAME_ROUNDS);
  $('fish-swim').querySelectorAll('.swimmer:not(.caught)').forEach(s => s.classList.add('away'));
  setTimeout(() => {
    if (fish !== f) return;
    if (f.round < GAME_ROUNDS) { nextFishRound(); return; }
    clearInterval(f.timer);
    $('fish-swim').innerHTML = '';
    finishGame('fish');
  }, 1800);
}

// ---------- Letter tower ----------

// Three blocks float above the tower: the next letter and two of its neighbours. The right one
// drops onto the top of the tower. After ת a rocket lands on top and takes off.
const TOWER_SHOWN = 4;   // blocks of the tower kept on screen; the rest have scrolled down

let tower = null;

function startTower() {
  tower = { next: 0, locked: false };
  $('tower-done').hidden = true;
  $('tower-play').hidden = false;
  $('tower-stack').innerHTML = '';
  preload('bravo');
  renderDots('tower-dots', 0, 0);
  nextTowerChoices();
}

function nextTowerChoices() {
  const t = tower;
  const n = t.next;
  const near = shuffle(range(Math.max(0, n - 3), Math.min(LETTERS.length - 1, n + 3)).filter(i => i !== n)).slice(0, 2);
  $('tower-choices').innerHTML = shuffle([n, ...near]).map(i =>
    `<button class="block" type="button" data-letter="${i}" style="--hue: ${i % 6}" aria-label="${LETTERS[i].name}">${LETTERS[i].ch}</button>`).join('');
  preload(letterAudio(n));
  t.locked = false;
}

function pickBlock(btn) {
  const t = tower;
  if (!t || t.locked) return;
  const letter = +btn.dataset.letter;

  if (letter !== t.next) {
    boop();
    restartAnimation(btn, 'shake');
    return;
  }

  t.locked = true;
  const stack = $('tower-stack');
  const block = document.createElement('div');
  block.className = 'block placed';
  block.style.setProperty('--hue', letter % 6);
  block.textContent = LETTERS[letter].ch;
  stack.appendChild(block);
  while (stack.children.length > TOWER_SHOWN) stack.firstChild.remove();
  $('tower-choices').innerHTML = '';
  ding();
  play(letterAudio(letter), LETTERS[letter].name);
  t.next++;

  if (t.next < LETTERS.length) {
    setTimeout(() => { if (tower === t) nextTowerChoices(); }, 700);
    return;
  }
  const rocket = document.createElement('div');
  rocket.className = 'block-rocket';
  rocket.textContent = '🚀';
  stack.appendChild(rocket);
  setTimeout(() => { if (tower === t) { rocket.classList.add('launch'); toot(); } }, 900);
  setTimeout(() => { if (tower === t) finishGame('tower'); }, 2600);
}

// ---------- Frog and stones ----------

// Stones numbered 1-10 lie scattered in the river. The frog jumps from stone to stone in order;
// a wrong stone makes a splash and the frog climbs back onto the last one.
let frog = null;

function startFrog() {
  frog = { next: 1, at: null, locked: false };
  $('frog-done').hidden = true;
  $('frog-play').hidden = false;
  preload('bravo');
  range(1, 10).forEach(n => preload(numAudio(n)));

  // Ten places on a 5 x 2 grid across the river, shaken a little, numbers in random places.
  const spots = shuffle(range(0, 9)).map(k => [20 + (k % 5) * 15 + (Math.random() * 6 - 3), (k < 5 ? 30 : 70) + (Math.random() * 12 - 6)]);
  $('frog-stones').innerHTML = range(1, 10).map(n =>
    `<button class="stone" type="button" data-n="${n}" style="left: ${spots[n - 1][0]}%; top: ${spots[n - 1][1]}%" aria-label="${NUMBERS[n]}">${n}</button>`).join('');
  moveFrog(6, 50, false);
  renderDots('frog-dots', 0, 0);
}

function moveFrog(x, y, hop) {
  const el = $('frog');
  frog.at = [x, y];
  el.style.left = `${x}%`;
  el.style.top = `${y}%`;
  if (hop) restartAnimation(el, 'hop');
}

function pickStone(stone) {
  const f = frog;
  if (!f || f.locked || stone.classList.contains('visited')) return;
  const n = +stone.dataset.n;
  const x = parseFloat(stone.style.left), y = parseFloat(stone.style.top);
  f.locked = true;

  if (n !== f.next) {
    // Jump at it, splash, and climb back.
    const back = f.at;
    moveFrog(x, y, true);
    setTimeout(() => {
      if (frog !== f) return;
      boop();
      popSound();
      restartAnimation(stone, 'splash');
      $('frog').classList.add('wet');
    }, 450);
    setTimeout(() => {
      if (frog !== f) return;
      $('frog').classList.remove('wet');
      moveFrog(back[0], back[1], true);
      f.locked = false;
    }, 1150);
    return;
  }

  moveFrog(x, y, true);
  setTimeout(() => {
    if (frog !== f) return;
    stone.classList.add('visited');
    ding();
    play(numAudio(n), NUMBERS[n]);
    f.next++;
    if (f.next <= 10) { f.locked = false; return; }
    setTimeout(() => {
      if (frog !== f) return;
      moveFrog(94, 50, true);
      $('frog').classList.add('happy');
    }, 700);
    setTimeout(() => { if (frog === f) finishGame('frog'); }, 2200);
  }, 450);
}

// ---------- Feeding the animals ----------

// An animal holds a number and wants that much food. The child moves food from the pile to
// the plate (each piece is counted aloud; a piece on the plate can be taken back) and taps ✔.
const ANIMALS = [['🐰', '🥕'], ['🐻', '🍯'], ['🐶', '🦴'], ['🐵', '🍌'], ['🐭', '🧀'], ['🐼', '🎋']];
const FEED_PILE = 12;

let feed = null;

function startFeed() {
  feed = { round: 0, used: [], n: 0, animal: null, locked: false };
  $('feed-done').hidden = true;
  $('feed-play').hidden = false;
  preload('bravo');
  range(1, 10).forEach(n => preload(numAudio(n)));
  nextFeedRound();
}

function nextFeedRound() {
  const f = feed;
  f.n = pickOne(range(1, 10).filter(v => !f.used.includes(v)));
  f.used.push(f.n);
  f.animal = pickOne(ANIMALS.filter(a => a !== f.animal));
  f.locked = false;

  renderDots('feed-dots', f.round, GAME_ROUNDS);
  $('feed-face').textContent = f.animal[0];
  $('feed-face').className = 'feed-face';
  $('feed-sign').textContent = f.n;
  $('feed-plate').innerHTML = '';
  $('feed-pile').innerHTML = Array(FEED_PILE).fill(`<button class="food" type="button" aria-label="אוכל">${f.animal[1]}</button>`).join('');
  setTimeout(() => { if (feed === f && !f.locked) sayFeed(); }, 400);
}

function sayFeed() {
  if (feed) play(numAudio(feed.n), NUMBERS[feed.n]);
}

function moveFood(btn) {
  const f = feed;
  if (!f || f.locked) return;
  const toPlate = btn.parentElement.id === 'feed-pile';
  (toPlate ? $('feed-plate') : $('feed-pile')).appendChild(btn);
  restartAnimation(btn, 'land');
  const count = $('feed-plate').children.length;
  if (toPlate) play(numAudio(count), NUMBERS[count]);
}

function checkFeed() {
  const f = feed;
  if (!f || f.locked) return;
  const count = $('feed-plate').children.length;
  const face = $('feed-face');

  if (count !== f.n) {
    boop();
    restartAnimation(face, 'no');
    setTimeout(() => { if (feed === f && !f.locked) sayFeed(); }, 700);
    return;
  }

  f.locked = true;
  f.round++;
  renderDots('feed-dots', f.round, GAME_ROUNDS);
  ding();
  sayFeed();
  face.className = 'feed-face yum';
  setTimeout(() => {
    if (feed !== f) return;
    if (f.round >= GAME_ROUNDS) finishGame('feed');
    else nextFeedRound();
  }, 2200);
}

// ---------- The lift ----------

// The voice says "קומה" and a number; the child presses that button. The lift travels floor by
// floor, saying each floor, and opens its doors on arrival.
const LIFT_FLOORS = 10;

let lift = null;

function startLift() {
  lift = { round: 0, floor: 1, target: 0, locked: false };
  $('lift-done').hidden = true;
  $('lift-play').hidden = false;
  preload('bravo');
  preload('q-floor');
  range(1, LIFT_FLOORS).forEach(n => preload(numAudio(n)));
  // Each floor: its number, then a window on each side of the shaft (the <b> keeps the shaft's place).
  $('lift-floors').innerHTML = range(1, LIFT_FLOORS).reverse().map(n =>
    `<div class="lift-floor"><span>${n}</span><i></i><b></b><i></i></div>`).join('');
  // Buttons in two columns, low floors at the bottom, as in a real lift.
  const rows = range(0, LIFT_FLOORS / 2 - 1).reverse();
  $('lift-panel').innerHTML = rows.map(r => [2 * r + 1, 2 * r + 2].map(n =>
    `<button class="lift-btn" type="button" data-n="${n}" aria-label="${NUMBERS[n]}">${n}</button>`).join('')).join('');
  placeLift(1);
  $('lift-car').classList.add('open');
  nextLiftRound();
}

// Moves the car to a floor and shows it on the display; `dir` is the arrow while riding.
function placeLift(floor, dir) {
  $('lift-car').style.bottom = `${(floor - 1) * 100 / LIFT_FLOORS}%`;
  $('lift-now').textContent = floor;
  $('lift-arrow').textContent = dir > 0 ? '▲' : dir < 0 ? '▼' : '';
}

function nextLiftRound() {
  const l = lift;
  l.target = pickOne(range(1, LIFT_FLOORS).filter(n => n !== l.floor));
  l.locked = false;
  renderDots('lift-dots', l.round, GAME_ROUNDS);
  document.querySelectorAll('.lift-btn').forEach(b => b.classList.remove('lit', 'wrong'));
  setTimeout(() => { if (lift === l && !l.locked) sayLift(); }, 400);
}

function sayLift() {
  if (!lift) return;
  const n = lift.target;
  play('q-floor', 'קומה');
  setTimeout(() => { if (lift && lift.target === n) play(numAudio(n), NUMBERS[n]); }, 700);
}

function pickLift(btn) {
  const l = lift;
  if (!l || l.locked) return;
  const n = +btn.dataset.n;

  if (n !== l.target) {
    boop();
    restartAnimation(btn, 'wrong');
    setTimeout(() => { if (lift === l && !l.locked) sayLift(); }, 700);
    return;
  }

  // Close the doors, ride one floor at a time saying each floor, then open up.
  l.locked = true;
  btn.classList.add('lit');
  const car = $('lift-car');
  car.classList.remove('open');
  const step = n > l.floor ? 1 : -1;
  $('lift-arrow').textContent = step > 0 ? '▲' : '▼';
  const floors = range(Math.min(l.floor, n), Math.max(l.floor, n)).filter(v => v !== l.floor);
  if (step < 0) floors.reverse();
  floors.forEach((floor, k) => setTimeout(() => {
    if (lift !== l) return;
    placeLift(floor, floor === n ? 0 : step);
    play(numAudio(floor), NUMBERS[floor]);
  }, 600 + k * 650));
  const ride = 600 + floors.length * 650;
  setTimeout(() => {
    if (lift !== l) return;
    l.floor = n;
    car.classList.add('open');
    ding();
    l.round++;
    renderDots('lift-dots', l.round, GAME_ROUNDS);
  }, ride);
  setTimeout(() => {
    if (lift !== l) return;
    if (l.round >= GAME_ROUNDS) finishGame('lift');
    else nextLiftRound();
  }, ride + 1500);
}

// ---------- Celebration ----------

// Every few right answers (a random number from CHEER_MIN to CHEER_MAX, counted across all the
// exercises) Sivan appears with a thumbs-up and says "כל הכבוד!" or "עבודה טובה!", in one of
// three animations picked at random: peeking from the corner, in a spotlight with sun rays, or
// on a gold medal. It never blocks a tap. Right answers are counted where ding() plays, plus the
// few games that celebrate with another sound; tracing (which dings per stroke) doesn't count.
const CHEER_MIN = 3, CHEER_MAX = 6;
const CHEER_MS = 5200;                 // how long it stays on screen
const CHEER_KINDS = ['peek', 'spotlight', 'medal'];

const CHEER_DELAY = 900;               // ms from a right answer to its celebration
let cheerDelay = CHEER_DELAY;          // an exercise with longer feedback raises it for its answer
let cheerCount = 0;
let cheerAt = CHEER_MIN + Math.floor(Math.random() * (CHEER_MAX - CHEER_MIN + 1));
let cheerTimer = 0;

function cheerTick() {
  if (trace) return;
  if (++cheerCount < cheerAt) return;
  cheerCount = 0;
  cheerAt = CHEER_MIN + Math.floor(Math.random() * (CHEER_MAX - CHEER_MIN + 1));
  setTimeout(celebrate, cheerDelay);   // after the answer's own feedback
}

function stopCheer() {
  clearTimeout(cheerTimer);
  $('cheer').className = 'cheer-layer';
  $('cheer').innerHTML = '';
}

function celebrate() {
  if (document.querySelector('.order-done:not([hidden])')) return;   // the finish screen is celebrating already
  const kind = pickOne(CHEER_KINDS);
  const good = Math.random() < 0.5;
  const text = good ? 'עבודה טובה!' : 'כל הכבוד!';
  const sivan = '<img class="cheer-sivan" src="images/sivan.png" alt="">';
  const parts = {
    peek: `<div class="cheer-who">${sivan}<span class="cheer-thumb">👍</span></div><div class="cheer-bubble cheer-say">${text}</div>`,
    spotlight: `<div class="cheer-shade"></div><div class="cheer-rays"></div><div class="cheer-disc">${sivan}</div><span class="cheer-thumb">👍</span><div class="cheer-say">${text}</div>`,
    medal: `<div class="cheer-medal"><div class="cheer-ribbon l"></div><div class="cheer-ribbon r"></div><div class="cheer-star"></div><div class="cheer-face">${sivan}</div>` +
      `<span class="cheer-thumb">👍</span><div class="cheer-say">${text}</div>` +
      '<span class="cheer-spark" style="left:-12%;top:-6%">✨</span><span class="cheer-spark" style="right:-10%;top:4%;animation-delay:-.5s">⭐</span><span class="cheer-spark" style="right:-4%;top:70%;animation-delay:-.2s">✨</span></div>',
  };
  const el = $('cheer');
  el.className = 'cheer-layer';
  void el.offsetWidth;                 // restart the animation if one is still showing
  el.innerHTML = parts[kind];
  el.className = `cheer-layer cheer-${kind}`;
  jingle();
  if (kind !== 'peek') confetti();
  setTimeout(() => play(good ? 'good-job' : 'bravo', text), 700);
  clearTimeout(cheerTimer);
  cheerTimer = setTimeout(() => { el.className = 'cheer-layer'; el.innerHTML = ''; }, CHEER_MS);
}

// A bright rising arpeggio with a shimmer on top: the "you did it" sound.
function jingle() {
  const ctx = getAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, k) => {
    const t = now + k * 0.09;
    [1, 2.01].forEach((mult, h) => {       // a bell-like tone: the note and a soft overtone
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = h ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f * mult, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(h ? 0.04 : 0.16, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + (k === 4 ? 1.2 : 0.5));
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 1.3);
    });
  });
  // shimmer: quick high sparkles after the arpeggio
  for (let k = 0; k < 6; k++) {
    const t = now + 0.5 + k * 0.06;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2000 + Math.random() * 1500, t);
    gain.gain.setValueAtTime(0.05, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.16);
  }
}

// ---------- Shapes: data ----------

// Every shape, drawn in a 100 x 100 box. `icon` is the shape as it is shown on cards (with a margin);
// `box` fills the whole box, for scenes and puzzles where a shape is stretched to any size.
const SHAPES = {
  circle:   { name: 'עיגול',   icon: 'M8,50 a42,42 0 1,0 84,0 a42,42 0 1,0 -84,0 Z', box: 'M0,50 a50,50 0 1,0 100,0 a50,50 0 1,0 -100,0 Z' },
  square:   { name: 'ריבוע',   icon: 'M14,14 H86 V86 H14 Z', box: 'M0,0 H100 V100 H0 Z' },
  triangle: { name: 'משולש',   icon: 'M50,10 L92,86 H8 Z', box: 'M50,0 L100,100 H0 Z' },
  rect:     { name: 'מלבן',    icon: 'M4,26 H96 V74 H4 Z', box: 'M0,0 H100 V100 H0 Z' },
  oval:     { name: 'אליפסה',  icon: 'M4,50 a46,30 0 1,0 92,0 a46,30 0 1,0 -92,0 Z', box: 'M0,50 a50,50 0 1,0 100,0 a50,50 0 1,0 -100,0 Z' },
  rhombus:  { name: 'מעוין',   icon: 'M50,4 L86,50 L50,96 L14,50 Z', box: 'M50,0 L100,50 L50,100 L0,50 Z' },
  star:     { name: 'כוכב',    icon: 'M50,6 L61,38 L95,38 L67,58 L78,92 L50,72 L22,92 L33,58 L5,38 L39,38 Z' },
  heart:    { name: 'לב',      icon: 'M50,88 C14,64 4,40 18,24 C30,10 46,16 50,30 C54,16 70,10 82,24 C96,40 86,64 50,88 Z' },
  pentagon: { name: 'מחומש',   icon: 'M50,6 L94,38 L77,92 H23 L6,38 Z' },
  hexagon:  { name: 'משושה',   icon: 'M27,10 H73 L96,50 L73,90 H27 L4,50 Z' },
};
Object.values(SHAPES).forEach(s => { s.box = s.box || s.icon; });
const SHAPE_KEYS = Object.keys(SHAPES);
const BASIC_SHAPES = ['circle', 'square', 'triangle', 'rect'];
const SHAPE_COLORS = ['#ff7a59', '#3aa0e8', '#4cc38a', '#f5b400', '#9b7bea', '#ff8fb8', '#2bb5b0'];
// Pairs that are too easily mixed up to put side by side as a wrong answer.
const SHAPE_CLOSE = [['square', 'rect'], ['circle', 'oval'], ['square', 'rhombus']];
const shapesClose = (a, b) => SHAPE_CLOSE.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
const shapeAudio = key => `shapes/${key}`;
const sayShape = key => play(shapeAudio(key), SHAPES[key].name);

// A shape as a small picture for cards and tiles.
function shapeSVG(key, color, extra = '') {
  return `<svg class="shape-svg" viewBox="0 0 100 100" aria-hidden="true"${extra}><path d="${SHAPES[key].icon}" fill="${color}" ` +
    'stroke="rgba(43,45,91,0.6)" stroke-width="3.5" stroke-linejoin="round"/></svg>';
}
// The same shape stretched over a box in a bigger drawing (scene, puzzle), as an SVG <path>.
function shapeInBox(key, x, y, w, h, rot = 0, attrs = '') {
  return `<path d="${SHAPES[key].box}" transform="translate(${x} ${y}) rotate(${rot} ${w / 2} ${h / 2}) scale(${w / 100} ${h / 100})" ` +
    `vector-effect="non-scaling-stroke" ${attrs}/>`;
}

// Shape items for the shared games (names, memory, balloons), each with its own colour.
const SHAPE_ITEMS = SHAPE_KEYS.map((key, k) => ({
  key, name: SHAPES[key].name, audio: shapeAudio(key), ch: shapeSVG(key, SHAPE_COLORS[k % SHAPE_COLORS.length]),
}));

// ---------- Drawing shapes ----------

// Shapes to trace, written like LETTERS on the 200 x 200 board.
const SHAPE_TRACE = [
  { key: 'circle', strokes: ['M100,40 C67,40 40,67 40,100 C40,133 67,160 100,160 C133,160 160,133 160,100 C160,67 133,40 100,40'] },
  { key: 'square', strokes: ['M45,45 L45,155 L155,155 L155,45 L45,45'] },
  { key: 'triangle', strokes: ['M100,35 L35,160 L165,160 L100,35'] },
  { key: 'rect', strokes: ['M25,60 L25,140 L175,140 L175,60 L25,60'] },
  { key: 'oval', strokes: ['M100,55 C50,55 28,80 28,100 C28,120 50,145 100,145 C150,145 172,120 172,100 C172,80 150,55 100,55'] },
  { key: 'rhombus', strokes: ['M100,28 L45,100 L100,172 L155,100 L100,28'] },
  { key: 'star', strokes: ['M100,25 L136,160 L40,78 L160,78 L64,160 L100,25'] },
  { key: 'heart', strokes: ['M100,72 C82,34 30,42 38,90 C44,122 78,140 100,166', 'M100,72 C118,34 170,42 162,90 C156,122 122,140 100,166'] },
].map(s => ({ ...s, ch: SHAPES[s.key].name, name: SHAPES[s.key].name }));
// There is no picker: the shapes come one after another in a random order, straight onto the
// tracing board. The arrows step back and forth; past the last one a new random order begins.
let shapeDraw = null;   // { order, pos } while shapes are being traced

function startShapeDraw() {
  shapeDraw = { order: shuffle(SHAPE_TRACE.map((_, n) => n)), pos: 0 };
  openShapeTrace();
}

function openShapeTrace() {
  const s = SHAPE_TRACE[shapeDraw.order[shapeDraw.pos]];
  $('trace-title').textContent = s.name;
  $('trace-back').href = '#shapes';
  $('prev-btn').href = $('next-btn').href = '#shdraw';   // stepping is handled by stepShapeDraw()
  startTrace(s, shapeAudio(s.key), { inShapes: true, reopen: openShapeTrace });
}

function stepShapeDraw(by) {
  const d = shapeDraw;
  d.pos = Math.max(0, d.pos + by);
  if (d.pos >= d.order.length) {   // all done: a new order, not starting with the shape just drawn
    const last = d.order[d.order.length - 1];
    do { d.order = shuffle(d.order); } while (d.order[0] === last);
    d.pos = 0;
  }
  openShapeTrace();
}

// ---------- Find the shape ----------

// A big shape on top and eight shapes below in different colours, sizes and angles; the child
// finds the 3 or 4 that are the same shape.
let shfind = null;

function startShapeFind() {
  shfind = { round: 0, used: [], key: '', left: 0, total: 0, locked: false };
  $('shfind-done').hidden = true;
  $('shfind-play').hidden = false;
  preload('bravo');
  nextShapeFindRound();
}

function nextShapeFindRound() {
  const f = shfind;
  f.key = pickOne(SHAPE_KEYS.filter(k => !f.used.includes(k)));
  f.used.push(f.key);
  f.total = f.left = pickOne([3, 4]);
  f.locked = false;
  const others = shuffle(SHAPE_KEYS.filter(k => k !== f.key));
  const keys = shuffle([...Array(f.total).fill(f.key), ...Array.from({ length: 8 - f.total }, (_, k) => others[k % others.length])]);

  renderDots('shfind-dots', f.round, NUM_ROUNDS);
  renderDots('shfind-marks', 0, f.total);
  $('shfind-target').innerHTML = shapeSVG(f.key, pickOne(SHAPE_COLORS));
  $('shfind-tiles').classList.remove('cheer');
  $('shfind-tiles').innerHTML = keys.map(k => {
    const turn = k === 'square' || k === 'rhombus' ? Math.round(Math.random() * 16 - 8) : Math.round(Math.random() * 40 - 20);
    return `<button class="findtile" type="button" data-shape="${k}" aria-label="${SHAPES[k].name}">` +
      shapeSVG(k, pickOne(SHAPE_COLORS), ` style="width:${55 + Math.round(Math.random() * 30)}%; rotate:${turn}deg"`) + '</button>';
  }).join('');
  preload(shapeAudio(f.key));
  setTimeout(() => { if (shfind === f && !f.locked) sayShape(f.key); }, 400);
}

function pickShapeFind(btn) {
  const f = shfind;
  if (!f || f.locked || btn.classList.contains('found')) return;
  if (btn.dataset.shape !== f.key) { boop(); restartAnimation(btn, 'shake'); return; }
  btn.classList.add('found');
  f.left--;
  ding();
  renderDots('shfind-marks', f.total - f.left, f.total);
  if (f.left > 0) return;
  f.locked = true;
  f.round++;
  renderDots('shfind-dots', f.round, NUM_ROUNDS);
  $('shfind-tiles').classList.add('cheer');
  setTimeout(() => { if (shfind === f) sayShape(f.key); }, 350);
  setTimeout(() => {
    if (shfind !== f) return;
    if (f.round >= NUM_ROUNDS) finishGame('shfind');
    else nextShapeFindRound();
  }, 2000);
}

// ---------- What shape is it? ----------

// An everyday object; the child picks its shape from three.
const SHAPE_OBJECTS = [
  ['⚽', 'circle'], ['🍪', 'circle'], ['⏰', 'circle'], ['🌕', 'circle'], ['🍩', 'circle'], ['🏀', 'circle'],
  ['🎁', 'square'], ['🎲', 'square'], ['🧇', 'square'],
  ['🍕', 'triangle'], ['⛺', 'triangle'], ['📐', 'triangle'],
  ['🚪', 'rect'], ['📱', 'rect'], ['📕', 'rect'], ['🍫', 'rect'], ['📺', 'rect'],
  ['🥚', 'oval'], ['🏉', 'oval'],
  ['⭐', 'star'], ['🌟', 'star'], ['❤️', 'heart'], ['💝', 'heart'],
];

let shobject = null;

function startShapeObject() {
  shobject = { round: 0, used: [], item: null, locked: false };
  $('shobject-done').hidden = true;
  $('shobject-play').hidden = false;
  preload('bravo');
  preload('q-shape');
  nextShapeObjectRound();
}

function nextShapeObjectRound() {
  const o = shobject;
  o.item = pickOne(SHAPE_OBJECTS.filter(([, k]) => !o.used.includes(k)));
  o.used.push(o.item[1]);
  o.locked = false;
  const answer = o.item[1];
  const kinds = [...new Set(SHAPE_OBJECTS.map(([, k]) => k))];
  const wrong = [];
  for (const k of shuffle(kinds)) {   // two wrong shapes, none like the answer or like each other
    if (k === answer || [answer, ...wrong].some(o => shapesClose(o, k))) continue;
    wrong.push(k);
    if (wrong.length === 2) break;
  }
  const choices = shuffle([answer, ...wrong]);

  renderDots('shobject-dots', o.round, NUM_ROUNDS);
  $('shobject-pic').textContent = o.item[0];
  $('shobject-cards').innerHTML = choices.map(k =>
    `<button class="namecard shape-card" type="button" data-value="${SHAPE_KEYS.indexOf(k)}" aria-label="${SHAPES[k].name}">${shapeSVG(k, pickOne(SHAPE_COLORS))}</button>`).join('');
  preload(shapeAudio(answer));
  setTimeout(() => { if (shobject === o && !o.locked) play('q-shape', 'איזו צורה זו?'); }, 400);
}

function pickShapeObject(btn) {
  const o = shobject;
  if (!o || o.locked || btn.classList.contains('off')) return;
  if (!answerCard(btn, SHAPE_KEYS.indexOf(o.item[1]), 'shobject-cards')) return;
  o.locked = true;
  o.round++;
  renderDots('shobject-dots', o.round, NUM_ROUNDS);
  setTimeout(() => { if (shobject === o) sayShape(o.item[1]); }, 350);
  setTimeout(() => {
    if (shobject !== o) return;
    if (o.round >= NUM_ROUNDS) finishGame('shobject');
    else nextShapeObjectRound();
  }, 2000);
}

// ---------- Shape hunt ----------

// A picture made of shapes (drawn as pale outlines). The child finds every shape of one kind;
// each one found fills in with colour. Scenes: [shape, x, y, w, h, rotation, colour] on 900 x 560.
const HUNT_SCENES = [
  [ // a house in the garden
    ['square', 300, 250, 230, 230, 0, '#ffd6a5'], ['triangle', 280, 110, 270, 140, 0, '#ff7a59'], ['rect', 390, 370, 50, 110, 0, '#9b7bea'],
    ['square', 325, 290, 55, 55, 0, '#bde0fe'], ['square', 450, 290, 55, 55, 0, '#bde0fe'], ['rect', 470, 120, 30, 70, 0, '#b5651d'],
    ['circle', 720, 50, 110, 110, 0, '#ffd23f'], ['oval', 80, 60, 150, 70, 0, '#f1f8ff'], ['oval', 520, 40, 130, 60, 0, '#f1f8ff'],
    ['rect', 700, 330, 34, 150, 0, '#b5651d'], ['circle', 640, 200, 150, 150, 0, '#4cc38a'], ['triangle', 60, 300, 120, 180, 0, '#4cc38a'],
    ['rect', 105, 470, 30, 40, 0, '#b5651d'], ['rhombus', 790, 230, 70, 100, 15, '#ff8fb8'], ['circle', 600, 450, 50, 50, 0, '#3aa0e8'],
    ['star', 230, 60, 50, 50, 0, '#ffd23f'], ['heart', 820, 470, 50, 50, 0, '#ff7a59'], ['triangle', 160, 470, 40, 40, 0, '#ffd23f'],
  ],
  [ // a train in the countryside
    ['rect', 80, 300, 200, 110, 0, '#ff7a59'], ['square', 200, 220, 80, 80, 0, '#ff7a59'], ['rect', 110, 230, 30, 70, 0, '#2f3e9e'],
    ['square', 215, 235, 50, 50, 0, '#bde0fe'], ['rect', 310, 310, 180, 100, 0, '#3aa0e8'], ['rect', 520, 310, 180, 100, 0, '#4cc38a'],
    ['square', 335, 330, 50, 50, 0, '#fff3b0'], ['square', 415, 330, 50, 50, 0, '#fff3b0'], ['square', 545, 330, 50, 50, 0, '#fff3b0'], ['square', 625, 330, 50, 50, 0, '#fff3b0'],
    ['circle', 100, 400, 60, 60, 0, '#2b2d5b'], ['circle', 200, 400, 60, 60, 0, '#2b2d5b'], ['circle', 330, 400, 55, 55, 0, '#2b2d5b'],
    ['circle', 425, 400, 55, 55, 0, '#2b2d5b'], ['circle', 540, 400, 55, 55, 0, '#2b2d5b'], ['circle', 635, 400, 55, 55, 0, '#2b2d5b'],
    ['oval', 90, 150, 90, 55, 0, '#e5e7ef'], ['oval', 60, 80, 110, 60, 0, '#e5e7ef'], ['circle', 760, 60, 100, 100, 0, '#ffd23f'],
    ['triangle', 730, 200, 140, 200, 0, '#4cc38a'], ['triangle', 600, 170, 110, 140, 0, '#4cc38a'], ['star', 400, 70, 50, 50, 0, '#ffd23f'],
    ['heart', 300, 110, 50, 50, 0, '#ff8fb8'], ['rhombus', 520, 60, 60, 90, 0, '#9b7bea'],
  ],
];

let shhunt = null;

function startShapeHunt() {
  shhunt = { round: 0, used: [], scene: 0, key: '', found: 0, total: 0, locked: false };
  $('shhunt-done').hidden = true;
  $('shhunt-play').hidden = false;
  preload('bravo');
  nextShapeHuntRound();
}

function nextShapeHuntRound() {
  const h = shhunt;
  h.scene = h.round % HUNT_SCENES.length;
  const scene = HUNT_SCENES[h.scene];
  const counts = {};
  scene.forEach(([k]) => { counts[k] = (counts[k] || 0) + 1; });
  h.key = pickOne(Object.keys(counts).filter(k => counts[k] >= 2 && !h.used.includes(`${h.scene}${k}`)));
  h.used.push(`${h.scene}${h.key}`);
  h.total = counts[h.key];
  h.found = 0;
  h.locked = false;

  renderDots('shhunt-dots', h.round, NUM_ROUNDS);
  $('shhunt-target').innerHTML = shapeSVG(h.key, pickOne(SHAPE_COLORS));
  $('shhunt-boxes').innerHTML = Array(h.total).fill('<i></i>').join('');
  $('shhunt-scene').innerHTML = `<svg viewBox="0 0 900 560" class="hidden-svg hunt-svg" role="img" aria-label="תמונה מצורות">` +
    '<rect width="900" height="560" fill="#ffffff"/><path d="M0,470 Q450,440 900,470 V560 H0 Z" fill="#eef8ea"/>' +
    scene.map(([k, x, y, w, hh, rot, c]) => shapeInBox(k, x, y, w, hh, rot, `class="hunt-shape" data-shape="${k}" style="--fill:${c}"`)).join('') + '</svg>';
  preload(shapeAudio(h.key));
  setTimeout(() => { if (shhunt === h && !h.locked) sayShape(h.key); }, 400);
}

function pickShapeHunt(el) {
  const h = shhunt;
  if (!h || h.locked || !el || el.classList.contains('found')) return;
  if (el.dataset.shape !== h.key) { boop(); el.classList.remove('nope'); void el.getBoundingClientRect(); el.classList.add('nope'); return; }
  el.classList.add('found');
  const box = $('shhunt-boxes').children[h.found];
  box.classList.add('on');
  h.found++;
  ding();
  sayShape(h.key);
  if (h.found < h.total) return;
  h.locked = true;
  h.round++;
  $('shhunt-scene').querySelector('svg').classList.add('colored');
  renderDots('shhunt-dots', h.round, NUM_ROUNDS);
  setTimeout(() => {
    if (shhunt !== h) return;
    if (h.round >= NUM_ROUNDS) finishGame('shhunt');
    else nextShapeHuntRound();
  }, 2600);
}

// ---------- Puzzles: build a picture, fill the train ----------

// A board with shape holes (a dashed outline each); the child drags the shapes from the tray into
// the matching holes. A finished picture comes to life. Pictures are [shape, x, y, w, h, rotation,
// colour] on a 300 x 300 board; `decor` is drawn under the holes.
const PUZZLE_PICTURES = [
  { name: 'house', holes: [['square', 70, 140, 160, 140, 0, '#ffd6a5'], ['triangle', 50, 40, 200, 100, 0, '#ff7a59'], ['rect', 130, 200, 40, 80, 0, '#9b7bea'], ['circle', 210, 15, 70, 70, 0, '#ffd23f']] },
  { name: 'rocket', holes: [['rect', 120, 90, 60, 140, 0, '#e5e7ef'], ['triangle', 110, 20, 80, 70, 0, '#ff7a59'], ['circle', 132, 115, 36, 36, 0, '#3aa0e8'], ['triangle', 70, 180, 50, 60, 0, '#9b7bea'], ['triangle', 180, 180, 50, 60, 0, '#9b7bea']] },
  { name: 'fish', holes: [['oval', 40, 90, 170, 110, 0, '#ffb347'], ['triangle', 200, 100, 70, 90, -90, '#ff7a59'], ['circle', 75, 125, 22, 22, 0, '#2b2d5b'], ['heart', 230, 30, 40, 40, 0, '#ff8fb8']] },
  { name: 'car', holes: [['rect', 30, 140, 240, 70, 0, '#3aa0e8'], ['rect', 80, 90, 130, 55, 0, '#bde0fe'], ['circle', 55, 185, 60, 60, 0, '#2b2d5b'], ['circle', 185, 185, 60, 60, 0, '#2b2d5b']] },
  { name: 'tree', holes: [['rect', 130, 190, 40, 90, 0, '#b5651d'], ['triangle', 60, 50, 180, 150, 0, '#4cc38a'], ['star', 125, 8, 50, 50, 0, '#ffd23f']] },
];
const PUZZLE_ROUNDS = 4;

let puzzle = null;

// kind: 'build' (pictures) or 'train' (a train whose wagons have shape holes)
function startPuzzle(kind) {
  puzzle = { kind, round: 0, order: shuffle(PUZZLE_PICTURES.map((_, k) => k)), left: 0, locked: false, drag: null };
  $('puzzle-title').textContent = kind === 'build' ? 'בונים מצורות' : 'רכבת הצורות';
  $('puzzle-hint').textContent = kind === 'build' ? 'גוררים כל צורה למקום שלה בתמונה' : 'גוררים כל צורה לחור שלה בקרון, והרכבת יוצאת לדרך';
  $('puzzle-done').hidden = true;
  $('puzzle-play').hidden = false;
  preload('bravo');
  nextPuzzle();
}

// A train: the engine, then three wagons, each with one shape hole.
function trainPicture() {
  const keys = shuffle(SHAPE_KEYS.filter(k => k !== 'rect' && k !== 'oval')).slice(0, 3);
  const decor = '<rect x="0" y="262" width="300" height="8" fill="#8a5a3b"/>' +
    '<g stroke="#2b2d5b" stroke-width="2.5"><rect x="214" y="150" width="70" height="90" rx="8" fill="#e5283c"/><rect x="226" y="120" width="18" height="30" fill="#2b2d5b"/>' +
    '<rect x="230" y="165" width="40" height="30" rx="4" fill="#bde0fe"/>' +
    [0, 1, 2].map(w => `<rect x="${10 + w * 68}" y="170" width="62" height="70" rx="8" fill="${['#9b7bea', '#f5b400', '#4cc38a'][w]}"/>`).join('') +
    [20, 52, 88, 120, 156, 188, 228, 262].map(x => `<circle cx="${x}" cy="248" r="13" fill="#2b2d5b"/>`).join('') + '</g>';
  return { name: 'train', decor, holes: keys.map((k, w) => [k, 18 + w * 68, 178, 46, 46, 0, SHAPE_COLORS[w + 1]]) };
}

function nextPuzzle() {
  const p = puzzle;
  p.pic = p.kind === 'build' ? PUZZLE_PICTURES[p.order[p.round % p.order.length]] : trainPicture();
  p.left = p.pic.holes.length;
  p.locked = false;

  renderDots('puzzle-dots', p.round, PUZZLE_ROUNDS);
  const board = $('puzzle-board');
  board.className = `puzzle-board pic-${p.pic.name}`;
  board.innerHTML = '<svg viewBox="0 0 300 300" class="puzzle-svg"><g class="puzzle-art">' + (p.pic.decor || '') +
    p.pic.holes.map(([k, x, y, w, h, rot, c], n) => shapeInBox(k, x, y, w, h, rot, `class="puzzle-hole" data-shape="${k}" data-n="${n}" style="--fill:${c}"`)).join('') + '</g></svg>';
  // The tray: one piece per hole, and on the train one extra shape that fits nowhere.
  const pieces = p.pic.holes.map(([k, , , , , , c]) => [k, c]);
  if (p.kind === 'train') pieces.push([pickOne(SHAPE_KEYS.filter(k => !p.pic.holes.some(hh => hh[0] === k) && k !== 'rect' && k !== 'oval')), pickOne(SHAPE_COLORS)]);
  $('puzzle-tray').innerHTML = shuffle(pieces).map(([k, c]) =>
    `<button class="puzzle-piece" type="button" data-shape="${k}" data-color="${c}" aria-label="${SHAPES[k].name}">${shapeSVG(k, c)}</button>`).join('');
  $('puzzle-tray').querySelectorAll('.puzzle-piece').forEach(makePieceDraggable);
}

// Drag a piece with a finger or the mouse; a tap without moving lights up where it could go.
function makePieceDraggable(piece) {
  let ghost = null, sx = 0, sy = 0, moved = false;
  piece.addEventListener('pointerdown', e => {
    if (!puzzle || puzzle.locked) return;
    e.preventDefault();
    piece.setPointerCapture?.(e.pointerId);
    sx = e.clientX; sy = e.clientY; moved = false;
    const r = piece.getBoundingClientRect();
    ghost = piece.cloneNode(true);
    ghost.className = 'puzzle-piece puzzle-ghost';
    Object.assign(ghost.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    document.body.appendChild(ghost);
    piece.classList.add('lifting');
  });
  piece.addEventListener('pointermove', e => {
    if (!ghost) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.hypot(dx, dy) > 8) moved = true;
    ghost.style.transform = `translate(${dx}px, ${dy}px) scale(1.1)`;
    document.querySelectorAll('.puzzle-hole.over').forEach(h => h.classList.remove('over'));
    holeAt(e.clientX, e.clientY, piece.dataset.shape)?.classList.add('over');
  });
  const end = (e, dropped) => {
    if (!ghost) return;
    ghost.remove(); ghost = null;
    piece.classList.remove('lifting');
    document.querySelectorAll('.puzzle-hole.over').forEach(h => h.classList.remove('over'));
    if (!dropped) return;
    if (!moved) { hintHoles(piece.dataset.shape); return; }
    dropPiece(piece, holeAt(e.clientX, e.clientY, piece.dataset.shape));
  };
  piece.addEventListener('pointerup', e => end(e, true));
  piece.addEventListener('pointercancel', e => end(e, false));
}

// The empty hole under a point, with a margin around it. Where holes overlap (a window inside a
// wall), one that fits the dragged shape wins; otherwise the one on top.
function holeAt(x, y, key) {
  const under = [...document.querySelectorAll('#puzzle-board .puzzle-hole:not(.filled)')].filter(h => {
    const b = h.getBoundingClientRect();
    const pad = Math.max(14, Math.min(b.width, b.height) * 0.2);
    return x > b.left - pad && x < b.right + pad && y > b.top - pad && y < b.bottom + pad;
  });
  return under.find(h => h.dataset.shape === key) || under[under.length - 1] || null;
}

function hintHoles(key) {
  document.querySelectorAll(`#puzzle-board .puzzle-hole[data-shape="${key}"]:not(.filled)`).forEach(h => restartAnimation(h, 'hint'));
  sayShape(key);
}

function dropPiece(piece, hole) {
  const p = puzzle;
  if (!hole) return;                          // let go away from any hole: the piece goes back
  if (hole.dataset.shape !== piece.dataset.shape) { boop(); restartAnimation(piece, 'shake'); return; }
  hole.classList.add('filled');
  piece.classList.add('used');
  ding();
  sayShape(piece.dataset.shape);
  if (--p.left > 0) return;

  // Done: the picture comes to life, then the next one.
  p.locked = true;
  p.round++;
  renderDots('puzzle-dots', p.round, PUZZLE_ROUNDS);
  $('puzzle-tray').querySelectorAll('.puzzle-piece:not(.used)').forEach(x => x.classList.add('used'));
  setTimeout(() => {
    if (puzzle !== p) return;
    $('puzzle-board').classList.add('alive');
    if (p.kind === 'train') toot(); else jingle();
  }, 400);
  setTimeout(() => {
    if (puzzle !== p) return;
    if (p.round >= PUZZLE_ROUNDS) finishGame('puzzle');
    else nextPuzzle();
  }, 3000);
}

// ---------- Patterns ----------

// A row of shapes in a repeating pattern with the last one missing; the child picks it.
// Level 1: AB patterns. Level 2: ABC, AAB or ABB.
let pattern = null;

function startPattern(level) {
  pattern = { level, round: 0, answer: null, locked: false };
  $('pattern-done').hidden = true;
  $('pattern-play').hidden = false;
  preload('bravo');
  preload('q-next');
  nextPatternRound();
}

function nextPatternRound() {
  const p = pattern;
  const unit = pickOne(p.level === 1 ? ['AB'] : ['ABC', 'AAB', 'ABB']);
  const letters = [...new Set(unit)];
  const keys = shuffle(BASIC_SHAPES.concat(['star', 'heart'])).slice(0, letters.length);
  const colors = shuffle([...SHAPE_COLORS]).slice(0, letters.length);
  const items = Object.fromEntries(letters.map((l, k) => [l, { key: keys[k], color: colors[k] }]));
  const length = unit.length === 2 ? 6 : 7;
  const seq = Array.from({ length }, (_, k) => items[unit[k % unit.length]]);
  p.answer = seq[length - 1];
  p.locked = false;

  // Choices: the answer and two others, one of them another shape of the pattern.
  const pool = [...Object.values(items).filter(it => it !== p.answer),
    ...shuffle(SHAPE_KEYS.filter(k => !keys.includes(k))).slice(0, 2).map(key => ({ key, color: pickOne(SHAPE_COLORS) }))];
  const choices = shuffle([p.answer, ...pool.slice(0, 2)]);

  renderDots('pattern-dots', p.round, NUM_ROUNDS);
  $('pattern-row').innerHTML = seq.map((it, k) => k === length - 1
    ? '<span class="pattern-slot" id="pattern-slot">?</span>'
    : `<span class="pattern-item">${shapeSVG(it.key, it.color)}</span>`).join('');
  $('pattern-cards').innerHTML = choices.map((it, k) =>
    `<button class="namecard shape-card" type="button" data-value="${it === p.answer ? 1 : 0}" data-k="${k}" aria-label="${SHAPES[it.key].name}">${shapeSVG(it.key, it.color)}</button>`).join('');
  setTimeout(() => { if (pattern === p && !p.locked) play('q-next', 'מה בא אחר כך?'); }, 400);
}

function pickPattern(btn) {
  const p = pattern;
  if (!p || p.locked || btn.classList.contains('off')) return;
  if (!answerCard(btn, 1, 'pattern-cards')) return;
  p.locked = true;
  p.round++;
  const slot = $('pattern-slot');
  slot.innerHTML = shapeSVG(p.answer.key, p.answer.color);
  slot.classList.add('filled');
  renderDots('pattern-dots', p.round, NUM_ROUNDS);
  setTimeout(() => { if (pattern === p) sayShape(p.answer.key); }, 350);
  setTimeout(() => {
    if (pattern !== p) return;
    if (p.round >= NUM_ROUNDS) finishGame('pattern');
    else nextPatternRound();
  }, 2000);
}

// ---------- Sorting shapes ----------

// Shapes come one at a time in different colours, sizes and angles; the child taps the basket
// with that shape on it. `level` is the number of baskets.
const SORT_TOTAL = 10;

let sorting = null;

function startSort(level) {
  const keys = shuffle([...BASIC_SHAPES, 'star', 'heart']).filter((k, n, all) => !all.slice(0, n).some(o => shapesClose(o, k))).slice(0, level);
  sorting = { level, keys, done: 0, key: '', locked: false };
  $('sort-done').hidden = true;
  $('sort-play').hidden = false;
  preload('bravo');
  keys.forEach(k => preload(shapeAudio(k)));
  $('sort-baskets').innerHTML = keys.map(k =>
    `<button class="sort-basket" type="button" data-shape="${k}" aria-label="${SHAPES[k].name}">${shapeSVG(k, '#ffffff')}<span class="sort-count">0</span></button>`).join('');
  nextSortShape();
}

function nextSortShape() {
  const s = sorting;
  s.key = pickOne(s.keys);
  s.locked = false;
  renderDots('sort-dots', s.done, SORT_TOTAL);
  const turn = s.key === 'square' ? Math.round(Math.random() * 16 - 8) : Math.round(Math.random() * 50 - 25);
  $('sort-current').innerHTML = `<span class="sort-shape">${shapeSVG(s.key, pickOne(SHAPE_COLORS), ` style="width:${60 + Math.round(Math.random() * 40)}%; rotate:${turn}deg"`)}</span>`;
}

function pickSort(btn) {
  const s = sorting;
  if (!s || s.locked) return;
  if (btn.dataset.shape !== s.key) { boop(); restartAnimation(btn, 'shake'); return; }
  s.locked = true;
  s.done++;
  // The shape hops up, then flies in an arc into the basket, spinning and shrinking; the basket
  // gulps it with a bounce and a burst of sparkles.
  const shape = $('sort-current').firstElementChild;
  const from = shape.getBoundingClientRect(), to = btn.getBoundingClientRect();
  const dx = to.left + to.width / 2 - from.left - from.width / 2;
  const dy = to.top + to.height * 0.45 - from.top - from.height / 2;
  const spin = dx < 0 ? -1 : 1;
  shape.animate([
    { transform: 'translate(0, 0) scale(1) rotate(0deg)', offset: 0 },
    { transform: `translate(${dx * 0.05}px, -26px) scale(1.12) rotate(${spin * -10}deg)`, offset: 0.18 },
    { transform: `translate(${dx * 0.55}px, ${Math.min(dy * 0.25, -40)}px) scale(0.8) rotate(${spin * 200}deg)`, offset: 0.62 },
    { transform: `translate(${dx}px, ${dy}px) scale(0.28) rotate(${spin * 360}deg)`, offset: 1 },
  ], { duration: 750, easing: 'cubic-bezier(0.45, 0, 0.55, 1)', fill: 'forwards' });
  const count = btn.querySelector('.sort-count');
  setTimeout(() => {
    if (sorting !== s) return;
    shape.style.visibility = 'hidden';
    count.textContent = +count.textContent + 1;
    restartAnimation(btn, 'got');
    restartAnimation(count, 'bump');
    sortBurst(btn);
    ding();
    sayShape(s.key);
    renderDots('sort-dots', s.done, SORT_TOTAL);
  }, 750);
  setTimeout(() => {
    if (sorting !== s) return;
    if (s.done >= SORT_TOTAL) finishGame('sort');
    else nextSortShape();
  }, 1700);
}

// Little coloured sparks flying out of the basket's mouth.
function sortBurst(basket) {
  const burst = document.createElement('span');
  burst.className = 'sort-burst';
  burst.innerHTML = range(0, 9).map(k => {
    const a = Math.PI * (1.05 + k * 0.09);   // a fan pointing upwards
    return `<i style="--x:${(Math.cos(a) * 70).toFixed(0)}px; --y:${(Math.sin(a) * 70).toFixed(0)}px; background:${SHAPE_COLORS[k % SHAPE_COLORS.length]}"></i>`;
  }).join('');
  basket.appendChild(burst);
  setTimeout(() => burst.remove(), 800);
}

// ---------- Big and small ----------

// Three of the same shape in three sizes. Level 1: the voice asks which is bigger or smaller.
// Level 2: the child taps them from the smallest to the biggest.
const SIZE_SCALES = [0.45, 0.72, 1];

let sizing = null;

function startSize(level) {
  sizing = { level, round: 0, ask: '', next: 0, locked: false };
  $('size-done').hidden = true;
  $('size-play').hidden = false;
  preload('bravo');
  ['q-big', 'q-small', 'q-order'].forEach(preload);
  nextSizeRound();
}

function nextSizeRound() {
  const z = sizing;
  const key = pickOne(SHAPE_KEYS);
  const color = pickOne(SHAPE_COLORS);
  z.ask = z.level === 1 ? pickOne(['big', 'small']) : 'order';
  z.next = 0;
  z.locked = false;
  renderDots('size-dots', z.round, NUM_ROUNDS);
  $('size-row').innerHTML = shuffle([0, 1, 2]).map(n =>
    `<button class="size-item" type="button" data-rank="${n}" aria-label="${SHAPES[key].name}" style="--s:${SIZE_SCALES[n]}">${shapeSVG(key, color)}<span class="size-badge"></span></button>`).join('');
  setTimeout(() => { if (sizing === z && !z.locked) saySize(); }, 400);
}

function saySize() {
  if (!sizing) return;
  const q = { big: ['q-big', 'איזו צורה גדולה יותר?'], small: ['q-small', 'איזו צורה קטנה יותר?'], order: ['q-order', 'מהקטן אל הגדול'] }[sizing.ask];
  play(...q);
}

function pickSize(btn) {
  const z = sizing;
  if (!z || z.locked || btn.classList.contains('picked')) return;
  const rank = +btn.dataset.rank;
  const want = z.ask === 'big' ? 2 : z.ask === 'small' ? 0 : z.next;
  if (rank !== want) { boop(); restartAnimation(btn, 'shake'); return; }
  btn.classList.add('picked');
  ding();
  if (z.ask === 'order') {
    btn.querySelector('.size-badge').textContent = ++z.next;
    play(numAudio(z.next), NUMBERS[z.next]);
    if (z.next < 3) return;
  }
  z.locked = true;
  z.round++;
  renderDots('size-dots', z.round, NUM_ROUNDS);
  setTimeout(() => {
    if (sizing !== z) return;
    if (z.round >= NUM_ROUNDS) finishGame('size');
    else nextSizeRound();
  }, 1800);
}

// ---------- Categories (חשיבה) ----------

// A picture is shown and named; the child picks which of three categories it belongs to. Each
// category card shows three of its pictures and its name (for the teacher), with its own 🔊.
// Sounds: audio/cats/<key>.m4a is the category's name, audio/cats/<key>-<n>.m4a its n-th item.
// A picture is an emoji, or 'img:<name>' for a drawing in images/think/.
const CATEGORIES = [
  { key: 'toys', name: 'צעצועים', items: [['🧸', 'דובי'], ['🪀', 'יויו'], ['🪁', 'עפיפון'], ['🧩', 'פאזל'], ['🎲', 'קובייה'], ['🎈', 'בלון'], ['🤖', 'רובוט']] },
  { key: 'animals', name: 'בעלי חיים', items: [['🐶', 'כלב'], ['🐱', 'חתול'], ['🐘', 'פיל'], ['🦁', 'אריה'], ['🐟', 'דג'], ['🦋', 'פרפר'], ['🐢', 'צב'], ['🐸', 'צפרדע']] },
  { key: 'furniture', name: 'רהיטים', items: [['🛏️', 'מיטה'], ['🪑', 'כיסא'], ['🛋️', 'ספה'], ['img:table', 'שולחן'], ['img:cupboard', 'ארון'], ['img:shelf', 'מדף']] },
  { key: 'food', name: 'מאכלים', items: [['🍕', 'פיצה'], ['🍞', 'לחם'], ['🧀', 'גבינה'], ['🥚', 'ביצה'], ['🍝', 'פסטה'], ['🍦', 'גלידה'], ['🍪', 'עוגייה']] },
  { key: 'vehicles', name: 'כלי רכב', items: [['🚗', 'מכונית'], ['🚌', 'אוטובוס'], ['✈️', 'מטוס'], ['🚲', 'אופניים'], ['🚂', 'רכבת'], ['⛵', 'סירה'], ['🚁', 'מסוק']] },
  { key: 'plants', name: 'צמחים', items: [['🌳', 'עץ'], ['🌵', 'קקטוס'], ['🌻', 'חמנייה'], ['🌷', 'צבעוני'], ['🌴', 'דקל'], ['🌹', 'ורד']] },
  { key: 'clothes', name: 'בגדים', items: [['👕', 'חולצה'], ['👖', 'מכנסיים'], ['👗', 'שמלה'], ['🧦', 'גרביים'], ['👟', 'נעל'], ['🧢', 'כובע'], ['🧤', 'כפפות']] },
  { key: 'fruit', name: 'פירות', items: [['🍎', 'תפוח'], ['🍌', 'בננה'], ['🍇', 'ענבים'], ['🍓', 'תות'], ['🍉', 'אבטיח'], ['🍊', 'תפוז']] },
  { key: 'veg', name: 'ירקות', items: [['🥕', 'גזר'], ['🥒', 'מלפפון'], ['🌽', 'תירס'], ['🥦', 'ברוקולי'], ['🍅', 'עגבנייה'], ['🍆', 'חציל']] },
  { key: 'music', name: 'כלי נגינה', items: [['🎸', 'גיטרה'], ['🥁', 'תוף'], ['🎹', 'פסנתר'], ['🎺', 'חצוצרה'], ['🎻', 'כינור']] },
  { key: 'body', name: 'חלקי גוף', items: [['👃', 'אף'], ['👂', 'אוזן'], ['✋', 'יד'], ['🦶', 'רגל'], ['👁️', 'עין'], ['🦷', 'שן'], ['👄', 'פה']] },
  { key: 'writing', name: 'כלי כתיבה', items: [['✏️', 'עיפרון'], ['🖍️', 'צבע'], ['🖊️', 'עט'], ['📏', 'סרגל'], ['🖌️', 'מכחול']] },
  { key: 'dishes', name: 'סכו״ם', items: [['🥄', 'כף'], ['🍴', 'מזלג וסכין'], ['🔪', 'סכין']] },
];
// Categories that overlap in a child's mind are never offered together as answers.
const CAT_CLASH = [['food', 'fruit'], ['food', 'veg'], ['plants', 'fruit'], ['plants', 'veg'], ['food', 'dishes']];
const catsClash = (a, b) => CAT_CLASH.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
const catPic = pic => pic.startsWith('img:') ? `<img class="think-img" src="images/think/${pic.slice(4)}.svg" alt="">` : pic;

let cats = null;

function startCats() {
  cats = { round: 0, used: [], cat: -1, item: 0, locked: false };
  $('cats-done').hidden = true;
  $('cats-play').hidden = false;
  preload('bravo');
  nextCatsRound();
}

function nextCatsRound() {
  const c = cats;
  const all = CATEGORIES.map((_, k) => k);
  c.cat = pickOne(all.filter(k => !c.used.includes(k)));
  c.used.push(c.cat);
  c.item = Math.floor(Math.random() * CATEGORIES[c.cat].items.length);
  c.locked = false;

  const wrong = [];
  for (const k of shuffle(all)) {   // two other categories that clash with nothing chosen so far
    if (k === c.cat || [c.cat, ...wrong].some(o => catsClash(CATEGORIES[o].key, CATEGORIES[k].key))) continue;
    wrong.push(k);
    if (wrong.length === 2) break;
  }
  const [pic, word] = CATEGORIES[c.cat].items[c.item];

  renderDots('cats-dots', c.round, NUM_ROUNDS);
  $('cats-pic').innerHTML = catPic(pic);
  $('cats-pic').setAttribute('aria-label', `להשמיע: ${word}`);
  $('cats-cards').innerHTML = shuffle([c.cat, ...wrong]).map(k => {
    const cat = CATEGORIES[k];
    return `<div class="rhyme-card" data-k="${k}"><button class="rhyme-pick cat-pick" type="button" data-k="${k}" aria-label="${cat.name}">` +
      `<span class="cat-pics" aria-hidden="true">${cat.items.slice(0, 3).map(i => `<i>${catPic(i[0])}</i>`).join('')}</span>` +
      `<span class="cat-name">${cat.name}</span></button>` +
      `<button class="rhyme-say" type="button" data-say="${k}" aria-label="להשמיע: ${cat.name}">🔊</button></div>`;
  }).join('');

  preload(`cats/${CATEGORIES[c.cat].key}-${c.item + 1}`);
  [c.cat, ...wrong].forEach(k => preload(`cats/${CATEGORIES[k].key}`));
  setTimeout(() => { if (cats === c && !c.locked) sayCatItem(); }, 400);
}

function sayCatItem() {
  if (!cats) return;
  const cat = CATEGORIES[cats.cat];
  play(`cats/${cat.key}-${cats.item + 1}`, cat.items[cats.item][1]);
}

function sayCat(k) {
  play(`cats/${CATEGORIES[k].key}`, CATEGORIES[k].name);
}

function pickCat(btn) {
  const c = cats;
  const card = btn.closest('.rhyme-card');
  if (!c || c.locked || card.classList.contains('off')) return;

  if (+btn.dataset.k !== c.cat) {
    boop();
    restartAnimation(card, 'shake');
    card.classList.add('off');
    return;
  }

  // Right: say the pair, the picture's name and then its category.
  c.locked = true;
  c.round++;
  card.classList.add('right');
  $('cats-cards').querySelectorAll('.rhyme-card:not(.right)').forEach(x => x.classList.add('off'));
  ding();
  renderDots('cats-dots', c.round, NUM_ROUNDS);
  setTimeout(() => { if (cats === c) sayCatItem(); }, 400);
  setTimeout(() => { if (cats === c) sayCat(c.cat); }, 1400);
  setTimeout(() => {
    if (cats !== c) return;
    if (c.round >= NUM_ROUNDS) finishGame('cats');
    else nextCatsRound();
  }, 3100);
}

// ---------- Opposites ----------

// A picture and its word ("חם"); the child picks its opposite from three picture cards, each with
// its own 🔊. Pairs are [picture, word] twice; sounds are audio/opp/<n>-a.m4a and <n>-b.m4a.
const OPPOSITES = [
  [['☀️', 'יום'], ['🌙', 'לילה']],
  [['🔥', 'חם'], ['❄️', 'קר']],
  [['😀', 'שמח'], ['😢', 'עצוב']],
  [['🐘', 'גדול'], ['🐜', 'קטן']],
  [['🐇', 'מהיר'], ['🐢', 'איטי']],
  [['⬆️', 'למעלה'], ['⬇️', 'למטה']],
  [['📖', 'פתוח'], ['📕', 'סגור']],
  [['img:glass-full', 'מלא'], ['img:glass-empty', 'ריק']],
  [['img:pencil-long', 'ארוך'], ['img:pencil-short', 'קצר']],
  [['⚪', 'לבן'], ['⚫', 'שחור']],
  [['img:many', 'הרבה'], ['img:few', 'מעט']],
  [['📢', 'רועש'], ['🤫', 'שקט']],
  [['🏖️', 'קיץ'], ['⛄', 'חורף']],
  [['👴', 'זקן'], ['👶', 'צעיר']],
];
const oppAudio = (pair, side) => `opp/${pair + 1}-${side ? 'b' : 'a'}`;

let opp = null;

function startOpposites() {
  opp = { round: 0, used: [], pair: -1, side: 0, locked: false };
  $('opp-done').hidden = true;
  $('opp-play').hidden = false;
  preload('bravo');
  preload('q-opp');
  nextOppRound();
}

function nextOppRound() {
  const o = opp;
  const all = OPPOSITES.map((_, k) => k);
  o.pair = pickOne(all.filter(k => !o.used.includes(k)));
  o.used.push(o.pair);
  o.side = Math.random() < 0.5 ? 0 : 1;
  o.locked = false;
  const others = shuffle(all.filter(k => k !== o.pair)).slice(0, 2).map(k => [k, Math.random() < 0.5 ? 0 : 1]);
  const choices = shuffle([[o.pair, 1 - o.side], ...others]);

  renderDots('opp-dots', o.round, NUM_ROUNDS);
  $('opp-pic').innerHTML = catPic(OPPOSITES[o.pair][o.side][0]);
  $('opp-pic').setAttribute('aria-label', `להשמיע: ${OPPOSITES[o.pair][o.side][1]}`);
  $('opp-cards').innerHTML = choices.map(([k, side]) => {
    const [pic, word] = OPPOSITES[k][side];
    return `<div class="rhyme-card" data-id="${k}-${side}"><button class="rhyme-pick opp-pick" type="button" data-id="${k}-${side}" aria-label="${word}">${catPic(pic)}</button>` +
      `<button class="rhyme-say" type="button" data-say="${k}-${side}" aria-label="להשמיע: ${word}">🔊</button></div>`;
  }).join('');

  [[o.pair, o.side], ...choices].forEach(([k, side]) => preload(oppAudio(k, side)));
  // "מה ההפך מ…" and then the word
  setTimeout(() => { if (opp === o && !o.locked) play('q-opp', 'מה ההפך מ'); }, 400);
  setTimeout(() => { if (opp === o && !o.locked) sayOppWord(); }, 1700);
}

function sayOpp(k, side) {
  play(oppAudio(k, side), OPPOSITES[k][side][1]);
}

function sayOppWord() {
  if (opp) sayOpp(opp.pair, opp.side);
}

function pickOpp(btn) {
  const o = opp;
  const card = btn.closest('.rhyme-card');
  if (!o || o.locked || card.classList.contains('off')) return;

  if (btn.dataset.id !== `${o.pair}-${1 - o.side}`) {
    boop();
    restartAnimation(card, 'shake');
    card.classList.add('off');
    return;
  }

  // Right: say the pair, the word and then its opposite.
  o.locked = true;
  o.round++;
  card.classList.add('right');
  $('opp-cards').querySelectorAll('.rhyme-card:not(.right)').forEach(x => x.classList.add('off'));
  ding();
  renderDots('opp-dots', o.round, NUM_ROUNDS);
  setTimeout(() => { if (opp === o) sayOppWord(); }, 400);
  setTimeout(() => { if (opp === o) sayOpp(o.pair, 1 - o.side); }, 1400);
  setTimeout(() => {
    if (opp !== o) return;
    if (o.round >= NUM_ROUNDS) finishGame('opp');
    else nextOppRound();
  }, 3000);
}

// ---------- Whose shadow? ----------

// A black silhouette (the emoji with its brightness turned to zero) and three pictures; the child
// picks whose shadow it is. Pictures with a clear outline only, taken from the categories game so
// their names are already recorded: [picture, word, sound].
const SHADOWS = [
  ['🐘', 'פיל', 'cats/animals-3'], ['🐟', 'דג', 'cats/animals-5'], ['🦋', 'פרפר', 'cats/animals-6'], ['🐢', 'צב', 'cats/animals-7'], ['🚗', 'מכונית', 'cats/vehicles-1'],
  ['🚌', 'אוטובוס', 'cats/vehicles-2'], ['✈️', 'מטוס', 'cats/vehicles-3'], ['🚲', 'אופניים', 'cats/vehicles-4'], ['🚂', 'רכבת', 'cats/vehicles-5'], ['⛵', 'סירה', 'cats/vehicles-6'],
  ['🚁', 'מסוק', 'cats/vehicles-7'], ['🌳', 'עץ', 'cats/plants-1'], ['🌵', 'קקטוס', 'cats/plants-2'], ['🌻', 'חמנייה', 'cats/plants-3'], ['🌷', 'צבעוני', 'cats/plants-4'],
  ['🌴', 'דקל', 'cats/plants-5'], ['🧸', 'דובי', 'cats/toys-1'], ['🪁', 'עפיפון', 'cats/toys-3'], ['🎈', 'בלון', 'cats/toys-6'], ['🤖', 'רובוט', 'cats/toys-7'],
  ['👕', 'חולצה', 'cats/clothes-1'], ['👖', 'מכנסיים', 'cats/clothes-2'], ['👗', 'שמלה', 'cats/clothes-3'], ['🧦', 'גרביים', 'cats/clothes-4'], ['👟', 'נעל', 'cats/clothes-5'],
  ['🧤', 'כפפות', 'cats/clothes-7'], ['🍌', 'בננה', 'cats/fruit-2'], ['🍇', 'ענבים', 'cats/fruit-3'], ['🍓', 'תות', 'cats/fruit-4'], ['🥕', 'גזר', 'cats/veg-1'],
  ['🥦', 'ברוקולי', 'cats/veg-4'], ['🎸', 'גיטרה', 'cats/music-1'], ['🎺', 'חצוצרה', 'cats/music-4'], ['🎻', 'כינור', 'cats/music-5'], ['🛏️', 'מיטה', 'cats/furniture-1'],
  ['🪑', 'כיסא', 'cats/furniture-2'], ['🥄', 'כף', 'cats/dishes-1'], ['☕', 'ספל', 'cats/mug'],
];

let shadow = null;

function startShadow() {
  shadow = { round: 0, used: [], item: -1, locked: false };
  $('shadow-done').hidden = true;
  $('shadow-play').hidden = false;
  preload('bravo');
  preload('q-shadow');
  nextShadowRound();
}

function nextShadowRound() {
  const s = shadow;
  const all = SHADOWS.map((_, k) => k);
  s.item = pickOne(all.filter(k => !s.used.includes(k)));
  s.used.push(s.item);
  s.locked = false;
  const choices = shuffle([s.item, ...shuffle(all.filter(k => k !== s.item)).slice(0, 2)]);

  renderDots('shadow-dots', s.round, NUM_ROUNDS);
  $('shadow-pic').innerHTML = `<span class="silhouette">${SHADOWS[s.item][0]}</span>`;
  $('shadow-cards').innerHTML = choices.map(k =>
    `<button class="pic" type="button" data-k="${k}" aria-label="${SHADOWS[k][1]}">${SHADOWS[k][0]}</button>`).join('');
  preload(SHADOWS[s.item][2]);
  setTimeout(() => { if (shadow === s && !s.locked) play('q-shadow', 'צל של מה?'); }, 400);
}

function pickShadow(btn) {
  const s = shadow;
  if (!s || s.locked || btn.classList.contains('off')) return;
  if (+btn.dataset.k !== s.item) {
    boop();
    restartAnimation(btn, 'shake');
    btn.classList.add('off');
    return;
  }
  // Right: the shadow lights up into the real picture, and its name is said.
  s.locked = true;
  s.round++;
  btn.classList.add('right');
  $('shadow-pic').firstElementChild.classList.add('lit');
  ding();
  renderDots('shadow-dots', s.round, NUM_ROUNDS);
  setTimeout(() => { if (shadow === s) play(SHADOWS[s.item][2], SHADOWS[s.item][1]); }, 400);
  setTimeout(() => {
    if (shadow !== s) return;
    if (s.round >= NUM_ROUNDS) finishGame('shadow');
    else nextShadowRound();
  }, 2400);
}

// ---------- What changed? ----------

// A row of pictures to look at; they are covered for a moment and one of them is swapped for a
// new picture; the child taps the one that changed. `level` is the number of pictures.
const CHANGE_POOL = CATEGORIES.flatMap(c => c.items.map(([pic, word], n) => ({ pic, word, cat: c.key, audio: `cats/${c.key}-${n + 1}` })))
  .filter(it => !it.pic.startsWith('img:'));

let changed = null;

function startChanged(level) {
  changed = { level, round: 0, items: [], at: -1, locked: true };
  $('changed-done').hidden = true;
  $('changed-play').hidden = false;
  preload('bravo');
  ['q-look', 'q-changed'].forEach(preload);
  nextChangedRound();
}

function renderChanged(cover) {
  $('changed-row').innerHTML = changed.items.map((it, k) => cover
    ? '<button class="pic cover" type="button" disabled>🙈</button>'
    : `<button class="pic" type="button" data-k="${k}" aria-label="${it.word}">${it.pic}</button>`).join('');
}

function nextChangedRound() {
  const c = changed;
  // One picture per category, so the pictures are easy to tell apart.
  const cats = shuffle([...new Set(CHANGE_POOL.map(it => it.cat))]).slice(0, c.level + 1);
  const picks = cats.map(cat => pickOne(CHANGE_POOL.filter(it => it.cat === cat)));
  c.items = picks.slice(0, c.level);
  const fresh = picks[c.level];
  c.at = Math.floor(Math.random() * c.level);
  c.locked = true;

  renderDots('changed-dots', c.round, NUM_ROUNDS);
  renderChanged(false);
  $('changed-hint').textContent = 'הסתכלו טוב על התמונות';
  setTimeout(() => { if (changed === c) play('q-look', 'הסתכלו טוב'); }, 400);
  const look = 2600 + c.level * 500;
  setTimeout(() => { if (changed === c) { renderChanged(true); popSound(); } }, look);
  setTimeout(() => {
    if (changed !== c) return;
    c.items[c.at] = fresh;
    renderChanged(false);
    $('changed-hint').textContent = 'מה השתנה? לוחצים על התמונה החדשה';
    preload(fresh.audio);
    play('q-changed', 'מה השתנה?');
    c.locked = false;
  }, look + 1500);
}

function pickChanged(btn) {
  const c = changed;
  if (!c || c.locked || btn.classList.contains('off')) return;
  if (+btn.dataset.k !== c.at) {
    boop();
    restartAnimation(btn, 'shake');
    btn.classList.add('off');
    return;
  }
  c.locked = true;
  c.round++;
  btn.classList.add('right');
  ding();
  renderDots('changed-dots', c.round, NUM_ROUNDS);
  setTimeout(() => { if (changed === c) play(c.items[c.at].audio, c.items[c.at].word); }, 400);
  setTimeout(() => {
    if (changed !== c) return;
    if (c.round >= NUM_ROUNDS) finishGame('changed');
    else nextChangedRound();
  }, 2300);
}

// ---------- What happened first? ----------

// Three pictures of one story lie mixed up; the child taps them into three places, right to left,
// in the order things happened, and then tells the story aloud (nothing is recorded or checked).
// Each story's pictures, in order, are images/stories/<key>-1..3.svg; `steps` are their
// descriptions. To add a story: three pictures and a line here.
const STORIES = [
  { key: 'tower',    steps: ['קובייה אחת', 'שתי קוביות זו על זו', 'מגדל של שלוש קוביות'] },
  { key: 'drawing',  steps: ['דף ריק', 'פרח מצויר בקווים', 'הפרח צבוע'] },
  { key: 'plant',    steps: ['זרע בכף היד', 'משקים את האדמה בעציץ', 'נבט צומח בעציץ'] },
  { key: 'puzzle',   steps: ['חלקי פאזל מפוזרים', 'פאזל מורכב חלקית', 'פאזל שלם של בית'] },
  { key: 'doughnut', steps: ['סופגנייה שלמה', 'סופגנייה אחרי ביס אחד', 'חצי סופגנייה'] },
  { key: 'balloon',  steps: ['בלון ריק', 'בלון מנופח ופתוח', 'בלון קשור בסרט'] },
];
const STORY_WORDS = ['בהתחלה', 'אחר כך', 'בסוף'];
// Xylophone notes: placing a picture in places 1-3, and taking one back.
const STORY_NOTES = [523.25, 659.25, 783.99], STORY_BACK = 392;
const storyPic = (story, step) => `images/stories/${story.key}-${step + 1}.svg`;

let before = null;

function startBefore() {
  // A new random order of stories, not opening with the story just played.
  const last = before ? before.queue[before.round] : null;
  let queue;
  do { queue = shuffle([...STORIES]); } while (queue[0] === last);
  before = { queue, round: 0, solved: false };
  $('before-done').hidden = true;
  $('before-play').hidden = false;
  ['bravo', 'q-story', 'q-story-retry', 'q-story-tell'].forEach(preload);
  STORIES.forEach(story => story.steps.forEach((_, k) => { new Image().src = storyPic(story, k); }));
  nextBeforeStory();
  const b = before;
  setTimeout(() => { if (before === b && b.round === 0 && !b.solved) sayStoryHint(); }, 400);
}

function nextBeforeStory() {
  const b = before;
  const story = b.queue[b.round];
  b.solved = false;
  let mixed;
  do { mixed = shuffle([0, 1, 2]); } while (mixed.every((step, k) => step === k));

  renderDots('before-dots', b.round, b.queue.length);
  $('before-play').classList.remove('solved');
  $('before-hint').textContent = 'לחצו על התמונות בסדר הנכון.';
  $('before-slots').innerHTML = STORY_WORDS.map((word, k) =>
    `<li class="before-place"><span class="before-word">${word}</span><div class="before-slot" data-k="${k}"><b aria-hidden="true">${k + 1}</b></div></li>`).join('');
  $('before-pool').innerHTML = mixed.map(step =>
    `<div class="before-cell" data-step="${step}"><button class="before-card" type="button" data-step="${step}">` +
    `<img src="${storyPic(story, step)}" alt="${story.steps[step]}" draggable="false"></button></div>`).join('');
  $('before-next').textContent = b.round + 1 < b.queue.length ? 'לסיפור הבא ⬅' : 'סיימנו! ⭐';
  beforeMessage('');
  updateBefore();
}

const beforeSlots = () => [...document.querySelectorAll('#before-slots .before-slot')];
const beforePlaced = () => beforeSlots().map(slot => slot.querySelector('.before-card'));

function updateBefore() {
  $('before-check').disabled = before.solved || beforePlaced().some(card => !card);
  $('before-check').hidden = before.solved;
  $('before-next').hidden = !before.solved;
}

function beforeMessage(text, kind = '') {
  $('before-msg').textContent = text;
  $('before-msg').className = `before-msg ${kind}`;
}

function sayStoryHint() {
  if (!before) return;
  if (before.solved) play('q-story-tell', 'ספרו מה קרה לפי הסדר');
  else play('q-story', 'לחצו על התמונות בסדר הנכון');
}

// A card in the pool goes to the next free place; a card already placed goes back to the pool.
function tapStoryCard(card, byKeyboard) {
  const b = before;
  if (!b || b.solved) return;
  const placed = card.closest('.before-slot');
  const target = placed
    ? document.querySelector(`#before-pool .before-cell[data-step="${card.dataset.step}"]`)
    : beforeSlots().find(slot => !slot.querySelector('.before-card'));
  if (!target) return;
  if (placed) xylophoneNote(STORY_BACK, 0.8);
  else xylophoneNote(STORY_NOTES[+target.dataset.k]);
  target.appendChild(card);
  restartAnimation(card, 'land');
  if (byKeyboard) card.focus();
  beforeMessage('');
  updateBefore();
}

function checkBefore() {
  const b = before;
  const cards = beforePlaced();
  if (!b || b.solved || cards.some(card => !card)) return;

  if (!cards.every((card, k) => +card.dataset.step === k)) {
    boop();
    restartAnimation($('before-slots'), 'shake');
    beforeMessage('נסו שוב. איזו תמונה צריכה להיות ראשונה?', 'bad');
    setTimeout(() => { if (before === b && !b.solved) play('q-story-retry', 'נסו שוב. איזו תמונה צריכה להיות ראשונה?'); }, 400);
    return;
  }

  // Right: the pictures stay, the three words appear above them, and the child tells the story.
  // (No ding(): Sivan's celebration would cover the pictures and talk over the storytelling.)
  b.solved = true;
  const round = b.round;
  const still = () => before === b && b.solved && b.round === round;
  renderDots('before-dots', b.round + 1, b.queue.length);
  $('before-play').classList.add('solved');
  $('before-hint').textContent = 'ספרו מה קרה לפי הסדר.';
  beforeMessage('כל הכבוד! 🌟', 'good');
  cards.forEach(card => { card.disabled = true; });
  updateBefore();
  [0, 1, 2].forEach(k => setTimeout(() => { if (still()) starDing(k * 2); }, k * 180));
  setTimeout(() => { if (still()) play('bravo', 'כל הכבוד'); }, 800);
}

function leaveBeforeStory() {
  const b = before;
  if (!b || !b.solved) return;
  if (b.round + 1 >= b.queue.length) { finishGame('before'); return; }
  b.round++;
  nextBeforeStory();
}

// ---------- Greeting ----------

// Sivan's greeting on the landing page follows the clock: morning 05–12, noon 12–17, evening otherwise.
function greeting() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return ['בוקר טוב', 'hello'];
  if (h >= 12 && h < 17) return ['צהריים טובים', 'hello-noon'];
  return ['ערב טוב', 'hello-evening'];
}

// Puts the current greeting in the speech bubble and returns it.
function showGreeting() {
  const g = greeting();
  $('home-greeting').textContent = `${g[0]}!`;
  $('sivan-hello').setAttribute('aria-label', `סיון אומרת ${g[0]}`);
  return g;
}

// ---------- Song ----------

// The kindergarten's song plays on the landing page only, so it never talks over an exercise.
// It is streamed by an <audio> element rather than decoded like the short clips.
const song = new Audio('audio/song.m4a');
song.preload = 'none';

function showSong(playing) {
  const btn = $('song-btn');
  btn.classList.toggle('playing', playing);
  btn.setAttribute('aria-pressed', playing);
  btn.setAttribute('aria-label', playing ? 'לעצור את השיר' : 'לנגן את השיר של הגן');
  dance(playing);
}

// While the song plays, Sivan's portrait gives way to her dancing: the DANCE_POSES pictures side by
// side in images/sivan-dance.png, one pose per DANCE_BEAT (two beats of the song), each with a bounce.
const DANCE_POSES = 8;
const DANCE_BEAT = 0.7532;
let danceTimer = 0;
let danceSheet = null;

function dance(on) {
  const btn = $('sivan-hello');
  const box = $('sivan-dance');
  clearInterval(danceTimer);
  btn.classList.remove('dancing');
  if (!on) return;
  if (!danceSheet) {
    danceSheet = new Image();
    danceSheet.src = 'images/sivan-dance.png';
  }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let last = -1;
  danceTimer = setInterval(() => {
    if (!danceSheet.naturalWidth) return;   // still loading: the portrait stays
    const pose = Math.floor(song.currentTime / DANCE_BEAT) % DANCE_POSES;
    if (pose === last) return;
    last = pose;
    box.firstElementChild.style.backgroundPositionX = `${pose / (DANCE_POSES - 1) * 100}%`;
    btn.classList.add('dancing');
    if (box.animate && !calm) {
      box.animate([{ transform: 'scale(1.05, 0.93)' }, { transform: 'scale(0.985, 1.02)', offset: 0.5 }, { transform: 'none' }],
        { duration: 300, easing: 'ease-out' });
    }
  }, 50);
}

function stopSong() {
  song.pause();
  try { song.currentTime = 0; } catch {}
  showSong(false);
}

function toggleSong() {
  if (!song.paused) { stopSong(); return; }
  showSong(true);
  song.play().catch(() => showSong(false));
}

song.addEventListener('ended', () => showSong(false));

// ---------- Screens ----------

function renderGrid() {
  const done = loadDone();
  $('letter-grid').innerHTML = LETTERS.map((l, i) =>
    `<a class="tile${done.has(i) ? ' done' : ''}" href="#letter-${i + 1}" aria-label="${l.name}">${l.ch}</a>`).join('');
}

function renderAll() {
  const grid = $('all-grid');
  grid.innerHTML = '';
  LETTERS.forEach((letter, i) => {
    const cell = document.createElement('a');
    cell.href = `#letter-${i + 1}`;
    grid.appendChild(cell);
    buildLetter(cell, letter);
  });
  [...FINALS, ...DIGITS].forEach(glyph => buildLetter(grid.appendChild(document.createElement('a')), glyph));
}

function show(id) {
  document.querySelectorAll('.screen').forEach(s => { s.hidden = s.id !== id; });
  window.scrollTo(0, 0);
}

// Every exercise screen gets a 🏠 beside its ✖. The two sides of the top bar are made the same
// width so the title stays centred.
function addHomeButtons() {
  document.querySelectorAll('.screen .topbar').forEach(bar => {
    const first = bar.firstElementChild;
    if (!first || first.getAttribute('href') === '#') return;          // menus already have 🏠 there
    const right = document.createElement('div');
    right.className = 'topbar-side';
    bar.insertBefore(right, first);
    right.append(first);
    right.insertAdjacentHTML('beforeend', '<a class="btn btn-round btn-home" href="#" aria-label="לדף הבית">🏠</a>');
    const last = bar.lastElementChild;
    const left = document.createElement('div');
    left.className = 'topbar-side topbar-side-end';
    bar.append(left);
    left.append(last);
  });
}

function route() {
  const hash = location.hash.slice(1);
  if (hash && !song.paused) stopSong();
  const m = hash.match(/^letter-(\d+)$/);
  const level = hash.match(/^order-([12])$/);
  const pictures = hash.match(/^first-([234])$/);
  const letters = hash.match(/^names-([234])$/);
  const houseGroup = hash.match(/^houses-(\d+)$/);
  trace = null;
  order = null;
  first = null;
  leaveHouses();
  names = null;
  const cards = hash.match(/^memory-(6|8|12)$/);
  find = null;
  const speed = hash.match(/^pop-([12])$/);
  memory = null;
  pop = null;
  finals = null;
  count = null;
  more = null;
  add = null;
  const digit = hash.match(/^digit-(\d)$/);
  const countTo = hash.match(/^count-(5|10)$/);
  const moreTo = hash.match(/^more-(5|10)$/);
  const addTo = hash.match(/^add-(5|10)$/);
  const numNames = hash.match(/^numnames-([234])$/);
  const numOrder = hash.match(/^numorder-(10|20)$/);
  beats = null;
  road = null;
  cats = null;
  opp = null;
  shadow = null;
  changed = null;
  before = null;
  const changedLevel = hash.match(/^changed-([346])$/);
  shfind = null;
  shobject = null;
  shhunt = null;
  puzzle = null;
  pattern = null;
  sorting = null;
  sizing = null;
  const shapeLevel = hash.match(/^(shnames|shmemory|pattern|sort|size|shpop)-(\d+)$/);
  rhyme = null;
  spell = null;
  if (hidden) clearTimeout(hidden.hint);
  hidden = null;
  train = null;
  monkey = null;
  fish = null;
  tower = null;
  frog = null;
  feed = null;
  lift = null;
  const spellLevel = hash.match(/^spell-([12])$/);
  const hiddenLevel = hash.match(/^hidden-([12])$/);
  if (hash === 'opposites') {
    show('opp-game');
    startOpposites();
  } else if (hash === 'shadow') {
    show('shadow-game');
    startShadow();
  } else if (hash === 'before') {
    show('before-game');
    startBefore();
  } else if (changedLevel) {
    show('changed-game');
    startChanged(+changedLevel[1]);
  } else if (hash === 'think' || hash === 'changed') {
    show(hash);
  } else if (hash === 'cats') {
    show('cats-game');
    startCats();
  } else if (shapeLevel) {
    const [, kind, lv] = shapeLevel;
    const n = +lv;
    if (kind === 'shnames') { show('names-game'); startNames({ items: SHAPE_ITEMS, level: n, title: 'שמות הצורות', back: '#shnames' }); }
    if (kind === 'shmemory') { show('memory-game'); startMemory(n, 'shapes'); }
    if (kind === 'shpop') { show('pop-game'); startPop(n, 'shapes'); }
    if (kind === 'pattern') { show('pattern-game'); startPattern(n); }
    if (kind === 'sort') { show('sort-game'); startSort(n); }
    if (kind === 'size') { show('size-game'); startSize(n); }
  } else if (hash === 'shdraw') {
    show('trace');
    startShapeDraw();
  } else if (hash === 'shfind') {
    show('shfind-game');
    startShapeFind();
  } else if (hash === 'shobject') {
    show('shobject-game');
    startShapeObject();
  } else if (hash === 'shhunt') {
    show('shhunt-game');
    startShapeHunt();
  } else if (hash === 'build' || hash === 'shtrain') {
    show('puzzle-game');
    startPuzzle(hash === 'build' ? 'build' : 'train');
  } else if (['shapes', 'shnames', 'shmemory', 'pattern', 'sort', 'size', 'shpop'].includes(hash)) {
    show(hash);
  } else if (spellLevel) {
    show('spell-game');
    startSpell(+spellLevel[1]);
  } else if (hiddenLevel) {
    show('hidden-game');
    startHidden(+hiddenLevel[1]);
  } else if (hash === 'spell' || hash === 'hidden') {
    show(hash);
  } else if (hash === 'rhyme') {
    show('rhyme');
    startRhyme();
  } else if (hash === 'train' || hash === 'numtrain') {
    show('train-game');
    startTrain(hash === 'train'
      ? { items: LETTER_ITEMS, run: 4, ltr: false, title: 'רכבת האותיות', hint: 'לוחצים על האותיות לפי הסדר כדי למלא את הקרונות' }
      : { items: NUMBER_ITEMS.slice(1, 11), run: 5, ltr: true, title: 'רכבת המספרים', hint: 'לוחצים על המספרים לפי הסדר כדי למלא את הקרונות' });
  } else if (hash === 'monkey') {
    show('monkey-game');
    startMonkey();
  } else if (hash === 'fish') {
    show('fish-game');
    startFish();
  } else if (hash === 'tower') {
    show('tower-game');
    startTower();
  } else if (hash === 'frog') {
    show('frog-game');
    startFrog();
  } else if (hash === 'feed') {
    show('feed-game');
    startFeed();
  } else if (hash === 'lift') {
    show('lift-game');
    startLift();
  } else if (hash === 'road') {
    show('road');
    startRoad();
  } else if (hash === 'beats') {
    show('beats');
    startBeats();
  } else if (digit) {
    show('trace');
    openDigit(+digit[1]);
  } else if (hash === 'digits') {
    renderDigitGrid();
    show('digits');
  } else if (countTo) {
    show('count-game');
    startCount(+countTo[1]);
  } else if (moreTo) {
    show('more-game');
    startMore(+moreTo[1]);
  } else if (addTo) {
    show('add-game');
    startAdd(+addTo[1]);
  } else if (numNames) {
    show('names-game');
    startNames({ items: NUMBER_ITEMS.slice(0, 11), level: +numNames[1], title: 'שמות המספרים', back: '#numnames' });
  } else if (numOrder) {
    show('order-game');
    startOrder({
      items: NUMBER_ITEMS.slice(1, +numOrder[1] + 1), missing: numOrder[1] === '10' ? 1 : 2,
      title: 'השלמת סדר מספרים', back: '#numorder', ltr: true,
    });
  } else if (hash === 'numfind') {
    show('find');
    startFind({
      items: NUMBER_ITEMS.slice(0, 10), pool: range(0, 9).map(String), alike: DIGITS_ALIKE, tooAlike: [],
      title: 'מצא את המספר', back: '#numbers', ltr: true,
    });
  } else if (['count', 'more', 'add', 'numnames', 'numorder'].includes(hash)) {
    show(hash);
  } else if (hash === 'name-trace' && myName) {
    show('trace');
    openNameLetter(0);
  } else if (hash === 'name' || hash === 'name-trace') {
    myName = null;
    renderNames();
    show('name');
  } else if (hash === 'final') {
    show('final');
    startFinals();
  } else if (speed) {
    show('pop-game');
    startPop(+speed[1]);
  } else if (hash === 'pop') {
    show('pop');
  } else if (cards) {
    show('memory-game');
    startMemory(+cards[1]);
  } else if (hash === 'memory') {
    show('memory');
  } else if (hash === 'find') {
    show('find');
    startFind({
      items: LETTER_ITEMS, pool: [...LETTERS, ...FINALS].map(l => l.ch),   // final letters only ever appear as wrong tiles
      alike: LOOK_ALIKE, tooAlike: TOO_ALIKE, title: 'מצא את האות', back: '#abc',
    });
  } else if (letters) {
    show('names-game');
    startNames({ items: LETTER_ITEMS, level: +letters[1], title: 'שמות האותיות', back: '#names' });
  } else if (hash === 'names') {
    show('names');
  } else if (pictures) {
    show('first-game');
    startFirst(+pictures[1]);
  } else if (hash === 'first') {
    show('first');
  } else if (houseGroup && HOUSE_GROUPS[houseGroup[1] - 1]) {
    show('houses-game');
    startHouses(houseGroup[1] - 1);
  } else if (hash === 'houses') {
    show('houses');
  } else if (level) {
    show('order-game');
    startOrder({ items: LETTER_ITEMS, missing: +level[1], title: 'השלמת סדר אותיות', back: '#order' });
  } else if (hash === 'order') {
    show('order');
  } else if (m && LETTERS[m[1] - 1]) {
    show('trace');
    openLetter(m[1] - 1);
  } else if (hash === 'letters') {
    renderGrid();
    show('letters');
  } else if (hash === 'abc' || hash === 'numbers') {
    show(hash);
  } else if (hash === 'all') {
    show('all');
    renderAll();
  } else {
    showGreeting();
    show('home');
  }
}

// ---------- Init ----------

$('version').textContent = APP_VERSION;
buildFinishStages();
addHomeButtons();
$('erase-btn').addEventListener('click', () => { if (trace) trace.reopen(); });
$('prev-btn').addEventListener('click', e => { if (trace?.inName) { e.preventDefault(); stepName(-1); } });
$('next-btn').addEventListener('click', e => { if (trace?.inName) { e.preventDefault(); stepName(1); } });
$('prev-btn').addEventListener('click', e => { if (trace?.inShapes) { e.preventDefault(); stepShapeDraw(-1); } });
$('next-btn').addEventListener('click', e => { if (trace?.inShapes) { e.preventDefault(); stepShapeDraw(1); } });
$('name-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = $('name-input');
  if (startName(input.value)) { input.value = ''; return; }
  input.classList.remove('shake');
  void input.offsetWidth;
  input.classList.add('shake');
});
$('name-chips').addEventListener('click', e => {
  const { name, remove } = e.target.dataset;
  if (name) startName(name);
  if (remove) { saveNames(loadNames().filter(n => n !== remove)); renderNames(); }
});
$('final-again').addEventListener('click', () => { if (finals) startFinals(); });
$('final-speak').addEventListener('click', sayFinalBase);
$('final-letter').addEventListener('click', sayFinalBase);
$('final-choices').addEventListener('click', e => {
  const btn = e.target.closest('.pic');
  if (btn) pickFinal(btn);
});
$('order-again').addEventListener('click', () => { if (order) startOrder(order.cfg); });
$('first-again').addEventListener('click', () => { if (first) startFirst(first.level); });
$('first-speak').addEventListener('click', sayFirstLetter);
$('first-letter').addEventListener('click', sayFirstLetter);
$('first-choices').addEventListener('click', e => {
  const btn = e.target.closest('.pic');
  if (btn) pickFirst(btn);
});
renderHouseGroups();
$('houses-speak').addEventListener('click', askHouse);
$('houses-pic').addEventListener('click', sayHouseWord);
$('houses-say').addEventListener('click', sayHouseWord);
$('houses-next').addEventListener('click', () => { if (house) nextHouseRound(); });
$('houses-again').addEventListener('click', () => { if (house) startHouses(house.g); });
$('houses-row').addEventListener('click', e => {
  const btn = e.target.closest('.house');
  if (btn) pickHouse(btn);
});
$('names-again').addEventListener('click', () => { if (names) startNames(names.cfg); });
$('names-speak').addEventListener('click', sayName);
$('names-cards').addEventListener('click', e => {
  const btn = e.target.closest('.namecard');
  if (btn) pickName(btn);
});
$('find-again').addEventListener('click', () => { if (find) startFind(find.cfg); });
$('find-speak').addEventListener('click', sayFindLetter);
$('find-letter').addEventListener('click', sayFindLetter);
$('find-tiles').addEventListener('click', e => {
  const btn = e.target.closest('.findtile');
  if (btn) pickFind(btn);
});
$('memory-again').addEventListener('click', () => { if (memory) startMemory(memory.cards, memory.set); });
$('memory-grid').addEventListener('click', e => {
  const btn = e.target.closest('.memcard');
  if (btn) flipCard(btn);
});
$('pop-again').addEventListener('click', () => { if (pop) startPop(pop.level, pop.set); });
$('pop-speak').addEventListener('click', sayPopLetter);
$('pop-sky').addEventListener('pointerdown', e => {
  const b = e.target.closest('.balloon');
  if (b) hitBalloon(b);
});
$('count-again').addEventListener('click', () => { if (count) startCount(count.max); });
$('count-speak').addEventListener('click', () => play('q-count', 'כמה יש?'));
$('count-box').addEventListener('click', e => { if (count && !count.locked) countObject(e.target.closest('.obj'), count.tally); });
$('count-cards').addEventListener('click', e => {
  const btn = e.target.closest('.namecard');
  if (btn) pickCount(btn);
});
$('more-again').addEventListener('click', () => { if (more) startMore(more.max); });
$('more-speak').addEventListener('click', () => play('q-more', 'איפה יש יותר?'));
['more-a', 'more-b'].forEach(id => $(id).addEventListener('click', () => pickMore($(id))));
$('add-again').addEventListener('click', () => { if (add) startAdd(add.max); });
$('add-speak').addEventListener('click', () => play('q-add', 'כמה יש ביחד?'));
['add-a', 'add-b'].forEach(id => $(id).addEventListener('click', e => {
  if (add && !add.locked) countObject(e.target.closest('.obj'), add.tally);
}));
$('add-cards').addEventListener('click', e => {
  const btn = e.target.closest('.namecard');
  if (btn) pickAdd(btn);
});
$('beats-again').addEventListener('click', () => { if (beats) startBeats(); });
$('beats-pic').addEventListener('click', sayBeatsWord);
$('beats-cards').addEventListener('click', e => {
  const btn = e.target.closest('.namecard');
  if (btn) pickBeats(btn);
});
$('road-again').addEventListener('click', () => { if (road) startRoad(); });
$('road-world').addEventListener('click', e => {
  const gate = e.target.closest('.gate');
  if (gate) pickGate(gate);
});
$('train-again').addEventListener('click', () => { if (train) startTrain(train.cfg); });
$('train-pile').addEventListener('click', e => {
  const btn = e.target.closest('.pile-tile');
  if (btn) pickTrain(btn);
});
$('monkey-again').addEventListener('click', startMonkey);
$('monkey-speak').addEventListener('click', sayMonkey);
$('monkey-bananas').addEventListener('click', e => {
  const btn = e.target.closest('.banana');
  if (btn) pickBanana(btn);
});
$('fish-again').addEventListener('click', startFish);
$('fish-speak').addEventListener('click', sayFish);
$('big-fish').addEventListener('click', sayFish);
$('fish-swim').addEventListener('pointerdown', e => {
  const el = e.target.closest('.swimmer');
  if (el) hitFish(el);
});
$('tower-again').addEventListener('click', startTower);
$('tower-choices').addEventListener('click', e => {
  const btn = e.target.closest('.block');
  if (btn) pickBlock(btn);
});
$('frog-again').addEventListener('click', startFrog);
$('frog-stones').addEventListener('click', e => {
  const stone = e.target.closest('.stone');
  if (stone) pickStone(stone);
});
$('feed-again').addEventListener('click', startFeed);
$('feed-speak').addEventListener('click', sayFeed);
$('feed-sign').addEventListener('click', sayFeed);
$('feed-check').addEventListener('click', checkFeed);
['feed-pile', 'feed-plate'].forEach(id => $(id).addEventListener('click', e => {
  const btn = e.target.closest('.food');
  if (btn) moveFood(btn);
}));
$('lift-again').addEventListener('click', startLift);
$('lift-speak').addEventListener('click', sayLift);
$('lift-panel').addEventListener('click', e => {
  const btn = e.target.closest('.lift-btn');
  if (btn) pickLift(btn);
});
$('rhyme-again').addEventListener('click', startRhyme);
$('rhyme-pic').addEventListener('click', sayRhymeWord);
$('rhyme-cards').addEventListener('click', e => {
  const say = e.target.closest('.rhyme-say');
  if (say) { sayRhymeItem(+say.dataset.say); return; }
  const pick = e.target.closest('.rhyme-pick');
  if (pick) pickRhyme(pick);
});
$('spell-again').addEventListener('click', () => { if (spell) startSpell(spell.level); });
$('spell-pic').addEventListener('click', saySpellWord);
$('spell-tiles').addEventListener('click', e => {
  const btn = e.target.closest('.spell-tile');
  if (btn) pickSpell(btn);
});
$('hidden-again').addEventListener('click', () => { if (hidden) startHidden(hidden.level); });
$('hidden-scene').addEventListener('click', e => pickHidden(e.target.closest('.hidden-letter')));
$('shfind-again').addEventListener('click', startShapeFind);
$('shfind-speak').addEventListener('click', () => { if (shfind) sayShape(shfind.key); });
$('shfind-target').addEventListener('click', () => { if (shfind) sayShape(shfind.key); });
$('shfind-tiles').addEventListener('click', e => { const b = e.target.closest('.findtile'); if (b) pickShapeFind(b); });
$('shobject-again').addEventListener('click', startShapeObject);
$('shobject-speak').addEventListener('click', () => play('q-shape', 'איזו צורה זו?'));
$('shobject-pic').addEventListener('click', () => play('q-shape', 'איזו צורה זו?'));
$('shobject-cards').addEventListener('click', e => { const b = e.target.closest('.namecard'); if (b) pickShapeObject(b); });
$('shhunt-again').addEventListener('click', startShapeHunt);
$('shhunt-speak').addEventListener('click', () => { if (shhunt) sayShape(shhunt.key); });
$('shhunt-scene').addEventListener('click', e => pickShapeHunt(e.target.closest('.hunt-shape')));
$('puzzle-again').addEventListener('click', () => { if (puzzle) startPuzzle(puzzle.kind); });
$('pattern-again').addEventListener('click', () => { if (pattern) startPattern(pattern.level); });
$('pattern-speak').addEventListener('click', () => play('q-next', 'מה בא אחר כך?'));
$('pattern-cards').addEventListener('click', e => { const b = e.target.closest('.namecard'); if (b) pickPattern(b); });
$('sort-again').addEventListener('click', () => { if (sorting) startSort(sorting.level); });
$('sort-baskets').addEventListener('click', e => { const b = e.target.closest('.sort-basket'); if (b) pickSort(b); });
$('size-again').addEventListener('click', () => { if (sizing) startSize(sizing.level); });
$('size-speak').addEventListener('click', saySize);
$('size-row').addEventListener('click', e => { const b = e.target.closest('.size-item'); if (b) pickSize(b); });
$('cats-again').addEventListener('click', startCats);
$('cats-pic').addEventListener('click', sayCatItem);
$('cats-cards').addEventListener('click', e => {
  const say = e.target.closest('.rhyme-say');
  if (say) { sayCat(+say.dataset.say); return; }
  const pick = e.target.closest('.cat-pick');
  if (pick) pickCat(pick);
});
$('opp-again').addEventListener('click', startOpposites);
$('opp-pic').addEventListener('click', sayOppWord);
$('opp-cards').addEventListener('click', e => {
  const say = e.target.closest('.rhyme-say');
  if (say) { sayOpp(...say.dataset.say.split('-').map(Number)); return; }
  const pick = e.target.closest('.opp-pick');
  if (pick) pickOpp(pick);
});
$('shadow-again').addEventListener('click', startShadow);
$('shadow-pic').addEventListener('click', () => play('q-shadow', 'צל של מה?'));
$('shadow-cards').addEventListener('click', e => { const b = e.target.closest('.pic'); if (b) pickShadow(b); });
$('before-again').addEventListener('click', startBefore);
$('before-speak').addEventListener('click', sayStoryHint);
$('before-check').addEventListener('click', checkBefore);
$('before-next').addEventListener('click', leaveBeforeStory);
$('before-play').addEventListener('click', e => {
  const card = e.target.closest('.before-card');
  if (card) tapStoryCard(card, e.detail === 0);
});
$('changed-again').addEventListener('click', () => { if (changed) startChanged(changed.level); });
$('changed-row').addEventListener('click', e => { const b = e.target.closest('.pic'); if (b) pickChanged(b); });
$('song-btn').addEventListener('click', toggleSong);
// Tapping Sivan on the landing page: she bounces and says the greeting for this time of day.
$('sivan-hello').addEventListener('click', () => {
  const [text, audio] = showGreeting();
  restartAnimation($('sivan-hello'), 'hello');
  play(audio, text);
});
$('speak-btn').addEventListener('click', () => {
  if (trace) play(trace.audio, trace.letter.name);
});
window.addEventListener('hashchange', route);
route();
