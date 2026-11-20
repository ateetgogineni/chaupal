// Small DOM, SVG, timing and sound helpers shared by every game.
export const NS = 'http://www.w3.org/2000/svg';

export function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) e.append(k);
  return e;
}

export function s(tag, attrs = {}, ...kids) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null) continue;
    if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k != null) e.append(k);
  return e;
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const rand = (n) => Math.floor(Math.random() * n);
export const pick = (a) => a[rand(a.length)];
export const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/** Moves an SVG group to (x, y) in viewBox units, animated by CSS. */
export function place(g, x, y) {
  g.style.transform = `translate(${x}px, ${y}px)`;
}

/** Waits for the next frame pair so a freshly inserted element can animate. */
export const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

// ---------- storage (always optional) ----------
export const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem('chaupal.' + key); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('chaupal.' + key, JSON.stringify(value)); } catch { /* private mode */ }
  },
};

// ---------- sound: tiny synthesized effects, no files ----------
let actx = null;
let muted = store.get('muted', false);
function ac() {
  if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}
function tone(freq, dur, { type = 'sine', gain = 0.15, when = 0, slide = 0 } = {}) {
  const a = ac(); if (!a) return;
  const t = a.currentTime + when;
  const o = a.createOscillator(); const g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur, { gain = 0.12, when = 0, freq = 1800 } = {}) {
  const a = ac(); if (!a) return;
  const t = a.currentTime + when;
  const buf = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
  const src = a.createBufferSource(); src.buffer = buf;
  const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2;
  const g = a.createGain(); g.gain.value = gain;
  src.connect(f).connect(g).connect(a.destination); src.start(t);
}
export const sfx = {
  get muted() { return muted; },
  set muted(v) { muted = v; store.set('muted', v); },
  tap() { if (!muted) tone(660, 0.08, { type: 'triangle', gain: 0.09 }); },
  step() { if (!muted) tone(520 + Math.random() * 60, 0.06, { type: 'triangle', gain: 0.06 }); },
  roll() { if (muted) return; for (let i = 0; i < 6; i++) noise(0.05, { when: i * 0.055, gain: 0.16, freq: 1400 + Math.random() * 1600 }); },
  seed() { if (!muted) tone(900 + Math.random() * 300, 0.05, { type: 'sine', gain: 0.07 }); },
  capture() { if (muted) return; tone(220, 0.25, { type: 'sawtooth', gain: 0.06, slide: -120 }); noise(0.12, { gain: 0.15, freq: 500 }); },
  climb() { if (muted) return; [0, 1, 2, 3].forEach((i) => tone(440 * 2 ** (i * 4 / 12), 0.12, { type: 'triangle', gain: 0.08, when: i * 0.07 })); },
  slide() { if (!muted) tone(700, 0.5, { type: 'sine', gain: 0.08, slide: -520 }); },
  win() { if (muted) return; [0, 4, 7, 12, 16].forEach((n, i) => tone(392 * 2 ** (n / 12), 0.35, { type: 'triangle', gain: 0.1, when: i * 0.11 })); },
  lose() { if (muted) return; [7, 3, 0].forEach((n, i) => tone(330 * 2 ** (n / 12), 0.4, { type: 'sine', gain: 0.08, when: i * 0.18 })); },
};

/** Restarts the little hop animation on a standing piece. */
export function hop(g) {
  if (!g) return;
  g.classList.remove('hop'); void g.getBoundingClientRect(); g.classList.add('hop');
}

/** Keeps nearer pieces (lower on screen) drawn in front. Runs after movement settles. */
const sortTimers = new WeakMap();
export function depthSort(layer, delay = 380) {
  clearTimeout(sortTimers.get(layer));
  sortTimers.set(layer, setTimeout(() => {
    const yOf = (g) => { const m = /translate\([^,]+,\s*([-\d.]+)px/.exec(g.style.transform); return m ? +m[1] : 0; };
    const kids = [...layer.children];
    const sorted = kids.slice().sort((a, b) => yOf(a) - yOf(b));
    if (sorted.every((k, i) => k === kids[i])) return;
    sorted.forEach((k) => layer.append(k));
  }, delay));
}
