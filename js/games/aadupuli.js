import { h, s, sleep, place, frame, hop, depthSort } from '../lib.js';
import { DEFS, tiger, goat, pedestal, aaduPuliLayout, AADU_LINES } from '../art.js';

const N = 23, GOATS = 15, TIGER_WIN = 6, EMPTY = 0, G = 1, T = 2;
const ADJ = Array.from({ length: N }, () => new Set());
const JUMPS = Array.from({ length: N }, () => []); // [over, to]
for (const line of AADU_LINES) {
  for (let i = 0; i + 1 < line.length; i++) { ADJ[line[i]].add(line[i + 1]); ADJ[line[i + 1]].add(line[i]); }
  for (let i = 0; i + 2 < line.length; i++) {
    JUMPS[line[i]].push([line[i + 1], line[i + 2]]);
    JUMPS[line[i + 2]].push([line[i + 1], line[i]]);
  }
}

function start() {
  const b = Array(N).fill(EMPTY);
  b[0] = T; b[3] = T; b[4] = T;
  return { b, toPlace: GOATS, captured: 0, turn: G, plies: 0 };
}
function moves(st) {
  const out = [];
  const { b } = st;
  if (st.turn === G) {
    if (st.toPlace > 0) { for (let i = 0; i < N; i++) if (b[i] === EMPTY) out.push({ to: i }); return out; }
    for (let i = 0; i < N; i++) if (b[i] === G) for (const j of ADJ[i]) if (b[j] === EMPTY) out.push({ from: i, to: j });
    return out;
  }
  for (let i = 0; i < N; i++) {
    if (b[i] !== T) continue;
    for (const [o, j] of JUMPS[i]) if (b[o] === G && b[j] === EMPTY) out.push({ from: i, to: j, over: o });
    for (const j of ADJ[i]) if (b[j] === EMPTY) out.push({ from: i, to: j });
  }
  return out;
}
function apply(st, m) {
  const b = st.b.slice();
  let { toPlace, captured } = st;
  if (m.from == null) { b[m.to] = G; toPlace--; } else { b[m.to] = b[m.from]; b[m.from] = EMPTY; }
  if (m.over != null) { b[m.over] = EMPTY; captured++; }
  return { b, toPlace, captured, turn: st.turn === G ? T : G, plies: st.plies + 1 };
}
function winner(st) {
  if (st.captured >= TIGER_WIN) return T;
  if (!moves(st).length) return st.turn === G ? T : G;
  return 0;
}
function evalTiger(st) {
  if (st.captured >= TIGER_WIN) return 10000;
  let mob = 0, jumps = 0, stuck = 0;
  for (let i = 0; i < N; i++) {
    if (st.b[i] !== T) continue;
    let m = 0;
    for (const j of ADJ[i]) if (st.b[j] === EMPTY) m++;
    for (const [o, j] of JUMPS[i]) if (st.b[o] === G && st.b[j] === EMPTY) { jumps++; m++; }
    mob += m; if (!m) stuck++;
  }
  if (stuck === 3) return -10000;
  return st.captured * 120 + mob * 4 + jumps * 22 - stuck * 30;
}
function negamax(st, depth, alpha, beta) {
  const sign = st.turn === T ? 1 : -1;
  if (st.captured >= TIGER_WIN) return sign * (10000 + depth);
  const ms = moves(st);
  if (!ms.length) return -(10000 + depth); // side to move is stuck and loses
  if (depth === 0) return sign * evalTiger(st);
  if (st.turn === T) ms.sort((a, b) => (b.over != null) - (a.over != null));
  let best = -Infinity;
  for (const m of ms) {
    const v = -negamax(apply(st, m), depth - 1, -beta, -alpha);
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta) break;
  }
  return best;
}
function choose(st, level) {
  const ms = moves(st);
  if (level === 0) {
    if (st.turn === T) { const j = ms.filter((m) => m.over != null); if (j.length && Math.random() < 0.7) return j[Math.floor(Math.random() * j.length)]; }
    return ms[Math.floor(Math.random() * ms.length)];
  }
  const depth = level === 1 ? 2 : (ms.length > 14 ? 3 : 4);
  let best = null, bestV = -Infinity;
  for (const m of ms) {
    const v = -negamax(apply(st, m), depth - 1, -Infinity, Infinity) + Math.random() * 2;
    if (v > bestV) { bestV = v; best = m; }
  }
  return best;
}

export default {
  mount(root, ctx) {
    const tall = innerWidth < 640 && innerHeight > innerWidth;
    const W = tall ? 600 : 900, H = tall ? 760 : 640, PAD = tall ? 48 : 56;
    const P = aaduPuliLayout(W, H, PAD);
    const me = ctx.side === 1 ? T : G;
    let st = start(), sel = -1, busy = false, over = false, last = null;

    const svg = s('svg', { viewBox: `-30 -30 ${W + 60} ${H + 60}`, class: 'board wide', role: 'img', 'aria-label': 'Aadu Puli Aattam board' });
    const lines = AADU_LINES.map((l) => `<polyline points="${l.map((i) => P[i].join(',')).join(' ')}"/>`).join('');
    svg.innerHTML = DEFS + `<rect x="-30" y="-30" width="${W + 60}" height="${H + 60}" rx="34" fill="#000" opacity=".6" filter="url(#f-blur)" transform="translate(6 16)"/>
<rect x="-30" y="-30" width="${W + 60}" height="${H + 60}" rx="34" fill="#9a8f80" filter="url(#f-stone)"/>
<rect x="-30" y="-30" width="${W + 60}" height="${H + 60}" rx="34" fill="url(#g-lamp)"/>
<rect x="-30" y="-30" width="${W + 60}" height="${H + 60}" rx="34" fill="none" stroke="url(#g-bevel)" stroke-width="6" opacity=".7"/>
<g stroke="#241e17" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".85">${lines}</g>
<g stroke="#000" stroke-width="4" stroke-linecap="round" fill="none" opacity=".35" transform="translate(1.5 2.5)">${lines}</g>
<g stroke="#efe6d4" stroke-width="2" stroke-linecap="round" fill="none" transform="translate(-2.5 -3)" opacity=".7">${lines}</g>
${P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#241e17"/><circle cx="${x - 1.5}" cy="${y - 2}" r="7" fill="#b9ad9a"/><circle cx="${x - 3}" cy="${y - 4}" r="2.5" fill="#fff" opacity=".5"/>`).join('')}`;
    const hl = s('g'); const pieceLayer = s('g'); const hitLayer = s('g');
    svg.append(hl, pieceLayer, hitLayer);
    P.forEach(([x, y], i) => {
      const c = s('circle', { cx: x, cy: y, r: 40, class: 'hit' });
      c.addEventListener('click', () => onPoint(i));
      hitLayer.append(c);
    });

    const goatsLeft = h('b', {}, String(GOATS));
    const capEl = h('b', {}, '0');
    const youEl = h('span', { class: 'score turn' }, h('span', { class: me === G ? 'dot ivory' : 'dot d' }), me === G ? 'You: goats' : 'You: tigers');
    const cpuEl = h('span', { class: 'score' }, h('span', { class: me === G ? 'dot d' : 'dot ivory' }), me === G ? 'Computer: tigers' : 'Computer: goats');
    root.append(h('div', { class: 'board-wrap' }, svg), h('div', { class: 'controls' },
      h('div', { class: 'scoreboard' }, youEl, cpuEl),
      h('span', { class: 'fine' }, 'Goats to place: ', goatsLeft, ' · Captured: ', capEl, ` of ${TIGER_WIN}`)));

    // pieces are re-drawn from state; goats get stable elements by tracking positions
    let els = new Map(); // point -> g
    function render(m) {
      if (m && m.over != null && els.has(m.over)) {
        const g = els.get(m.over); els.delete(m.over);
        g.style.opacity = '0'; setTimeout(() => g.remove(), 320);
      }
      if (m && m.from != null && els.has(m.from)) {
        const g = els.get(m.from); els.delete(m.from); els.set(m.to, g); hop(g); place(g, P[m.to][0], P[m.to][1]);
      }
      for (const [pt, g] of [...els]) {
        if (st.b[pt] === EMPTY || g.dataset.kind !== String(st.b[pt])) { g.remove(); els.delete(pt); }
      }
      st.b.forEach((v, i) => {
        if (v === EMPTY || els.has(i)) return;
        const g = s('g', { class: 'mover pop-in' }); g.dataset.kind = String(v);
        g.innerHTML = v === T ? `<g transform="translate(0 26)">${pedestal(tiger(26), 'd', 1.08)}</g>` : `<g transform="translate(0 24)">${pedestal(goat(22), 'ivory', 0.98)}</g>`;
        place(g, P[i][0], P[i][1]);
        pieceLayer.append(g);
        els.set(i, g);
      });
      depthSort(pieceLayer);
      goatsLeft.textContent = st.toPlace; capEl.textContent = st.captured;
      paintHL();
    }
    function myMoves() { return st.turn === me ? moves(st) : []; }
    function paintHL() {
      for (const [pt, g] of els) g.classList.toggle('lift', pt === sel && !busy);
      let out = '';
      if (last) for (const q of [last.from, last.to]) if (q != null) out += `<circle cx="${P[q][0]}" cy="${P[q][1]}" r="44" fill="#d99a1e" opacity=".22"/>`;
      if (!busy && !over && st.turn === me) {
        const ms = myMoves();
        if (me === G && st.toPlace > 0) {
          for (const m of ms) out += `<circle cx="${P[m.to][0]}" cy="${P[m.to][1]}" r="13" fill="#f4e6c4" stroke="#2f6b4f" stroke-width="3" class="glow"/>`;
        } else if (sel >= 0) {
          out += `<circle cx="${P[sel][0]}" cy="${P[sel][1]}" r="44" fill="none" stroke="#ffd877" stroke-width="6"/>`;
          for (const m of ms.filter((x) => x.from === sel)) out += `<circle cx="${P[m.to][0]}" cy="${P[m.to][1]}" r="${m.over != null ? 22 : 15}" fill="${m.over != null ? '#ad3529' : '#2f6b4f'}" class="glow"/>`;
        } else {
          const from = new Set(ms.map((m) => m.from));
          for (const f of from) out += `<circle cx="${P[f][0]}" cy="${P[f][1]}" r="42" fill="none" stroke="#ffd877" stroke-width="4" opacity=".7" class="glow"/>`;
        }
      }
      hl.innerHTML = out;
    }

    function setTurn() { youEl.classList.toggle('turn', st.turn === me); cpuEl.classList.toggle('turn', st.turn !== me); }
    function checkEnd() {
      const w = winner(st);
      if (!w && st.plies >= 200) { over = true; ctx.setStatus('A long stand-off. It’s a draw.'); ctx.end('draw', 'Neither side could break through. A draw.'); return true; }
      if (!w) return false;
      over = true; paintHL();
      const youWin = w === me;
      const why = w === T ? (st.captured >= TIGER_WIN ? `The tigers captured ${TIGER_WIN} goats.` : 'The goats have no move left.') : 'Every tiger is hemmed in.';
      ctx.setStatus(`${why} ${youWin ? 'You win!' : 'The computer wins.'}`);
      ctx.end(youWin ? 'win' : 'lose', youWin ? `${why} Well played.` : `${why} Try again?`);
      return true;
    }
    function prompt() {
      if (st.turn !== me) return;
      if (me === G) ctx.setStatus(st.toPlace > 0 ? `Place a goat on any empty point (${st.toPlace} left). Block the tigers’ jumps.` : 'Move a goat one step along a line. Hem the tigers in.');
      else ctx.setStatus('Move a tiger, or jump over a goat to capture it.');
    }

    async function doMove(m, who) {
      last = m; st = apply(st, m); sel = -1;
      if (m.over != null) { ctx.sfx.capture(); ctx.burst(svg, P[m.over][0], P[m.over][1], who === 'you' ? 'gold' : 'red'); } else ctx.sfx.step();
      render(m);
      if (m.over != null) ctx.float(svg, P[m.over][0], P[m.over][1] - 60, 'Captured!', who === 'you' ? 'gold' : 'red');
      if (m.to != null) setTimeout(() => ctx.land(svg, P[m.to][0], P[m.to][1] + 26), 320);
      if (m.over != null) ctx.setStatus(who === 'you' ? 'Your tiger captured a goat!' : 'A tiger captured one of your goats!');
    }

    async function cpu() {
      busy = true; setTurn(); paintHL();
      ctx.setStatus(me === G ? 'The tigers are prowling…' : 'The goats are moving…');
      await sleep(550); await frame();
      if (!ctx.alive()) return;
      const m = choose(st, ctx.level);
      await doMove(m, 'cpu');
      await sleep(m.over != null ? 700 : 300);
      if (!ctx.alive() || checkEnd()) return;
      busy = false; setTurn(); paintHL();
      if (m.over == null) prompt();
      else setTimeout(() => { if (!busy && !over) prompt(); }, 1200);
    }

    async function onPoint(i) {
      if (busy || over || st.turn !== me) return;
      const ms = myMoves();
      let m = null;
      if (me === G && st.toPlace > 0) m = ms.find((x) => x.to === i);
      else if (sel >= 0) m = ms.find((x) => x.from === sel && x.to === i);
      if (m) {
        busy = true;
        await doMove(m, 'you');
        if (checkEnd()) return;
        await sleep(250);
        cpu();
        return;
      }
      if (st.b[i] === me && ms.some((x) => x.from === i)) { sel = i; ctx.sfx.tap(); paintHL(); return; }
      if (st.b[i] === me) ctx.setStatus('That one has nowhere to go.');
      sel = -1; paintHL();
    }

    render();
    setTurn();
    if (me === G) prompt(); else { ctx.setStatus('The goats place first.'); cpu(); }
    return { destroy() {} };
  },
};
