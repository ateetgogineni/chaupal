import { h, s, sleep, place, frame, hop, depthSort } from '../lib.js';
import { DEFS, piece3d } from '../art.js';

// Board: index = row * 8 + col, row 0 at the top. Side 0 = you (ivory, bottom), side 1 = computer (indigo, top).
const LABEL = { K: 'रा', M: 'मं', G: 'ग', A: 'अ', R: 'र', P: 'प' };
const NAME = { K: 'Raja', M: 'Mantri', G: 'Gaja', A: 'Ashva', R: 'Ratha', P: 'Padati' };
const VAL = { K: 0, M: 2, G: 1.6, A: 3.2, R: 5, P: 1 };
const KING_D = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
const DIAG1 = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const DIAG2 = [[-2, -2], [-2, 2], [2, -2], [2, 2]];
const KNIGHT = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
const ORTHO = [[-1, 0], [1, 0], [0, -1], [0, 1]];

function initial() {
  const b = Array(64).fill(null);
  const back = ['R', 'A', 'G', 'M', 'K', 'G', 'A', 'R'];
  let id = 0;
  for (let c = 0; c < 8; c++) {
    b[c] = { t: back[c], c: 1, id: ++id };
    b[8 + c] = { t: 'P', c: 1, id: ++id };
    b[48 + c] = { t: 'P', c: 0, id: ++id };
    b[56 + c] = { t: back[c], c: 0, id: ++id };
  }
  return b;
}

function pseudo(b, side) {
  const out = [];
  for (let i = 0; i < 64; i++) {
    const p = b[i];
    if (!p || p.c !== side) continue;
    const r = i >> 3, c = i & 7;
    const add = (rr, cc) => {
      if (rr < 0 || rr > 7 || cc < 0 || cc > 7) return false;
      const j = rr * 8 + cc, q = b[j];
      if (q && q.c === side) return false;
      out.push({ f: i, t: j, cap: q });
      return !q;
    };
    switch (p.t) {
      case 'K': KING_D.forEach(([dr, dc]) => add(r + dr, c + dc)); break;
      case 'M': DIAG1.forEach(([dr, dc]) => add(r + dr, c + dc)); break;
      case 'G': DIAG2.forEach(([dr, dc]) => add(r + dr, c + dc)); break;
      case 'A': KNIGHT.forEach(([dr, dc]) => add(r + dr, c + dc)); break;
      case 'R': ORTHO.forEach(([dr, dc]) => { let rr = r + dr, cc = c + dc; while (add(rr, cc)) { rr += dr; cc += dc; } }); break;
      case 'P': {
        const d = side === 0 ? -1 : 1, rr = r + d;
        if (rr < 0 || rr > 7) break;
        if (!b[rr * 8 + c]) out.push({ f: i, t: rr * 8 + c, cap: null });
        for (const dc of [-1, 1]) {
          const cc = c + dc;
          if (cc < 0 || cc > 7) continue;
          const q = b[rr * 8 + cc];
          if (q && q.c !== side) out.push({ f: i, t: rr * 8 + cc, cap: q });
        }
      }
    }
  }
  return out;
}

function make(b, m) {
  const n = b.slice();
  let p = n[m.f];
  n[m.f] = null;
  const r = m.t >> 3;
  if (p.t === 'P' && ((p.c === 0 && r === 0) || (p.c === 1 && r === 7))) p = { ...p, t: 'M' };
  n[m.t] = p;
  return n;
}

const kingAt = (b, side) => b.findIndex((p) => p && p.t === 'K' && p.c === side);
function attacked(b, sq, by) { return pseudo(b, by).some((m) => m.t === sq); }
function inCheck(b, side) { const k = kingAt(b, side); return k < 0 || attacked(b, k, 1 - side); }
function legal(b, side) { return pseudo(b, side).filter((m) => !inCheck(make(b, m), side)); }
const onlyKing = (b, side) => b.every((p) => !p || p.c !== side || p.t === 'K');

function evaluate(b) { // positive is good for side 1 (the computer)
  let v = 0;
  for (let i = 0; i < 64; i++) {
    const p = b[i];
    if (!p) continue;
    const r = i >> 3, c = i & 7;
    let x = p.t === 'K' ? 0 : VAL[p.t];
    const centre = 3.5 - Math.max(Math.abs(r - 3.5), Math.abs(c - 3.5));
    if (p.t === 'A' || p.t === 'M' || p.t === 'G') x += centre * 0.05;
    if (p.t === 'P') x += (p.c === 1 ? r - 1 : 6 - r) * 0.06;
    v += p.c === 1 ? x : -x;
  }
  return v;
}

function search(b, side, depth, alpha, beta) {
  // Pseudo-legal negamax; a captured Raja ends the line.
  if (kingAt(b, side) < 0) return -1000 - depth;
  if (depth === 0) return side === 1 ? evaluate(b) : -evaluate(b);
  const moves = pseudo(b, side);
  if (!moves.length) return 0;
  moves.sort((x, y) => (y.cap ? VAL[y.cap.t] * 10 + 1 : 0) - (x.cap ? VAL[x.cap.t] * 10 + 1 : 0));
  let best = -Infinity;
  for (const m of moves) {
    if (m.cap && m.cap.t === 'K') return 1000 + depth;
    const v = -search(make(b, m), 1 - side, depth - 1, -beta, -alpha);
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta) break;
  }
  return best;
}

function chooseMove(b, level) {
  const moves = legal(b, 1);
  if (level === 0) {
    // Easy: grabs a free piece sometimes, otherwise plays a random sensible move.
    const caps = moves.filter((m) => m.cap);
    if (caps.length && Math.random() < 0.6) return caps[Math.floor(Math.random() * caps.length)];
    return moves[Math.floor(Math.random() * moves.length)];
  }
  const depth = level === 1 ? 2 : 3;
  let best = null, bestV = -Infinity;
  for (const m of moves) {
    const v = -search(make(b, m), 0, depth - 1, -Infinity, Infinity) + Math.random() * 0.08;
    if (v > bestV) { bestV = v; best = m; }
  }
  return best;
}

export default {
  mount(root, ctx) {
    const C = 100;
    let b = initial();
    let sel = -1, targets = [], last = null, busy = false, plies = 0, quiet = 0;

    const svg = s('svg', { viewBox: '-24 -24 848 848', class: 'board', role: 'img', 'aria-label': 'Chaturanga board' });
    let art = DEFS + `<rect x="-24" y="-24" width="848" height="848" rx="22" fill="url(#g-rosewood)" filter="url(#f-wood)"/>
<rect x="-24" y="-24" width="848" height="848" rx="22" fill="none" stroke="url(#g-bevel)" stroke-width="6" opacity=".7"/>
<rect x="-12" y="-12" width="824" height="824" rx="8" fill="none" stroke="url(#g-gold)" stroke-width="5" filter="url(#f-metal)"/>
<rect x="0" y="0" width="800" height="800" fill="#f2e4c2" filter="url(#f-cloth)"/>
<rect x="0" y="0" width="800" height="800" fill="url(#g-lamp)"/>`;
    for (let i = 1; i < 8; i++) art += `<path d="M${i * C} 0v800M0 ${i * C}h800" stroke="#9a2a1f" stroke-width="3" opacity=".8"/><path d="M${i * C} 0v800M0 ${i * C}h800" stroke="#f6d27a" stroke-width="1" stroke-dasharray="3 5" opacity=".7"/>`;
    for (const [r, c] of [[0, 0], [0, 7], [7, 0], [7, 7], [3, 3], [3, 4], [4, 3], [4, 4], [0, 3], [0, 4], [7, 3], [7, 4]]) {
      const x = c * C + 50, y = r * C + 50;
      art += `<g transform="translate(${x} ${y})" opacity=".42">${[0, 45, 90, 135].map((a) => `<path d="M0-34q8 17 0 34q-8-17 0-34z" fill="#9a2a1f" transform="rotate(${a})"/><path d="M0-34q8 17 0 34q-8-17 0-34z" fill="#9a2a1f" transform="rotate(${a + 180})"/>`).join('')}<circle r="6" fill="#c98a1f"/></g>`;
    }
    art += `<rect x="0" y="0" width="800" height="800" fill="none" stroke="#5a1a10" stroke-width="5"/>`;
    for (const [x, y] of [[-12, -12], [812, -12], [-12, 812], [812, 812]]) art += `<circle cx="${x}" cy="${y}" r="13" fill="url(#g-gold)" filter="url(#f-metal)"/>`;
    svg.innerHTML = art;
    const hlLayer = s('g'); const pieceLayer = s('g'); const hitLayer = s('g');
    svg.append(hlLayer, pieceLayer, hitLayer);
    for (let i = 0; i < 64; i++) {
      const r = s('rect', { x: (i & 7) * C, y: (i >> 3) * C, width: C, height: C, class: 'hit' });
      r.addEventListener('click', () => onSquare(i));
      hitLayer.append(r);
    }

    const turnYou = h('span', { class: 'score turn' }, h('span', { class: 'dot ivory' }), 'You');
    const turnCpu = h('span', { class: 'score' }, h('span', { class: 'dot b' }), 'Computer');
    const taken = [[], []]; // [pieces you took, pieces you lost]
    const trayYou = h('div', { class: 'tray' }, 'Taken: ');
    const trayCpu = h('div', { class: 'tray' }, 'Lost: ');
    const paintTrays = () => {
      [trayYou, trayCpu].forEach((el, k) => {
        el.replaceChildren(k ? 'Lost: ' : 'Taken: ', ...taken[k].map((t) => { const sv = s('svg', { viewBox: '-36 -104 72 116' }); sv.innerHTML = piece3d(t, k ? 'ivory' : 'ebony', 1); return sv; }));
        if (!taken[k].length) el.append(h('span', { class: 'fine' }, 'none yet'));
      });
    };
    paintTrays();
    root.append(h('div', { class: 'board-wrap' }, svg), h('div', { class: 'controls' }, h('div', { class: 'scoreboard' }, turnYou, turnCpu), h('div', { class: 'trays' }, trayYou, trayCpu)));

    const els = new Map();
    function render() {
      const seen = new Set();
      b.forEach((p, i) => {
        if (!p) return;
        seen.add(p.id);
        let g = els.get(p.id);
        const key = p.t;
        if (!g || g.dataset.t !== key) {
          const ng = s('g', { class: 'mover' });
          ng.innerHTML = `<g transform="translate(0 30)">${piece3d(p.t, p.c === 0 ? 'ivory' : 'ebony', 0.98)}</g><title>${p.c === 0 ? 'Your' : 'Computer'} ${NAME[p.t]}</title>`;
          ng.dataset.t = key;
          if (g) { ng.style.transform = g.style.transform; g.replaceWith(ng); } else pieceLayer.append(ng);
          els.set(p.id, ng); g = ng;
        }
        if (g.dataset.at !== String(i)) { if (g.dataset.at) hop(g); g.dataset.at = String(i); }
        place(g, (i & 7) * C + 50, (i >> 3) * C + 50);
      });
      depthSort(pieceLayer, 20);
      for (const [id, g] of els) if (!seen.has(id)) { g.style.opacity = '0'; setTimeout(() => g.remove(), 300); els.delete(id); }
      for (const [id, g] of els) g.classList.toggle('lift', sel >= 0 && b[sel] && b[sel].id === id);
      let hl = '';
      if (last) for (const q of [last.f, last.t]) hl += `<rect x="${(q & 7) * C + 3}" y="${(q >> 3) * C + 3}" width="${C - 6}" height="${C - 6}" rx="8" fill="#d99a1e" opacity=".28"/>`;
      if (sel >= 0) hl += `<rect x="${(sel & 7) * C + 4}" y="${(sel >> 3) * C + 4}" width="${C - 8}" height="${C - 8}" rx="10" fill="none" stroke="#d99a1e" stroke-width="7"/>`;
      for (const m of targets) {
        const x = (m.t & 7) * C + 50, y = (m.t >> 3) * C + 50;
        hl += m.cap ? `<circle cx="${x}" cy="${y}" r="44" fill="none" stroke="#2f6b4f" stroke-width="7" class="glow"/>` : `<circle cx="${x}" cy="${y}" r="15" fill="#2f6b4f" class="glow"/>`;
      }
      const k = kingAt(b, 0);
      if (k >= 0 && inCheck(b, 0)) hl += `<rect x="${(k & 7) * C + 3}" y="${(k >> 3) * C + 3}" width="${C - 6}" height="${C - 6}" rx="8" fill="#ad3529" opacity=".45"/>`;
      hlLayer.innerHTML = hl;
      const lost = (side) => 16 - b.filter((p) => p && p.c === side).length;
    }

    function setTurn(side) { turnYou.classList.toggle('turn', side === 0); turnCpu.classList.toggle('turn', side === 1); }

    function checkEnd(nextSide) {
      const mover = 1 - nextSide;
      if (kingAt(b, nextSide) < 0) { finish(mover); return true; }
      const moves = legal(b, nextSide);
      if (!moves.length) {
        const mate = inCheck(b, nextSide);
        finish(mover, mate ? 'Checkmate.' : 'Stalemate, which the old rules count as a win.');
        return true;
      }
      if (onlyKing(b, nextSide) && !onlyKing(b, mover)) { finish(mover, 'Bare Raja: every other piece is gone.'); return true; }
      if (plies >= 300 || quiet >= 80) { ctx.end('draw', 'Too long without a decisive blow. The armies withdraw.'); busy = true; return true; }
      return false;
    }
    function finish(winner, why = 'Checkmate.') {
      busy = true;
      if (winner === 0) { ctx.setStatus(`${why} You win!`); ctx.end('win', `${why} The enemy Raja has nowhere to go.`); }
      else { ctx.setStatus(`${why} The computer wins.`); ctx.end('lose', `${why} Your Raja is trapped. Try again?`); }
    }

    function describe(m, who) {
      const p = b[m.f];
      return `${who} ${NAME[p.t]}${m.cap ? ` takes ${who === 'Your' ? 'the' : 'your'} ${NAME[m.cap.t]}` : ' moves'}.`;
    }

    async function doMove(m, who) {
      const text = describe(m, who);
      if (m.cap) { ctx.sfx.capture(); setTimeout(() => ctx.burst(svg, (m.t & 7) * C + 50, (m.t >> 3) * C + 50, m.cap.c === 1 ? 'gold' : 'red'), 260); } else ctx.sfx.step();
      b = make(b, m); last = m; plies++; quiet = m.cap ? 0 : quiet + 1;
      sel = -1; targets = [];
      render();
      const tx = (m.t & 7) * C + 50, ty = (m.t >> 3) * C + 80;
      setTimeout(() => ctx.land(svg, tx, ty), 320);
      if (m.cap) {
        const mine = who === 'Your';
        taken[mine ? 0 : 1].push(m.cap.t); paintTrays();
        setTimeout(() => ctx.float(svg, tx, ty - 100, mine ? `Took the ${NAME[m.cap.t]}!` : `Lost your ${NAME[m.cap.t]}`, mine ? 'gold' : 'red'), 300);
      }
      return text;
    }

    async function onSquare(i) {
      if (busy) return;
      const p = b[i];
      const tgt = targets.find((m) => m.t === i);
      if (tgt) {
        busy = true;
        const text = await doMove(tgt, 'Your');
        if (checkEnd(1)) return;
        setTurn(1);
        ctx.setStatus(`${text} The computer is thinking…`);
        await sleep(450);
        if (!ctx.alive()) return;
        await frame();
        const m = chooseMove(b, ctx.level);
        const t2 = await doMove(m, 'Its');
        if (!ctx.alive() || checkEnd(0)) return;
        setTurn(0);
        if (inCheck(b, 0)) ctx.banner('Check!', 'red', 'Protect your Raja');
        ctx.setStatus(`${t2.replace('Its', 'The computer’s')} ${inCheck(b, 0) ? 'Check! Protect your Raja.' : 'Your move.'}`);
        busy = false;
        return;
      }
      if (p && p.c === 0) {
        ctx.sfx.tap();
        sel = i;
        targets = legal(b, 0).filter((m) => m.f === i);
        ctx.setStatus(targets.length ? `${NAME[p.t]} selected. Tap a glowing square.` : `That ${NAME[p.t]} has no safe move.`);
      } else { sel = -1; targets = []; }
      render();
    }

    render();
    setTurn(0);
    ctx.setStatus('Your move. Tap one of your ivory pieces.');
    return { destroy() {} };
  },
};
