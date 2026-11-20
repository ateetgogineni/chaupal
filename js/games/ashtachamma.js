import { h, s, sleep, rand, place, hop, depthSort } from '../lib.js';
import { DEFS, piece3d, cowrie } from '../art.js';

const C = 120;
const PIECES = 2;
const OUTER = [[4, 2], [4, 3], [4, 4], [3, 4], [2, 4], [1, 4], [0, 4], [0, 3], [0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1]];
const INNER = [[3, 1], [2, 1], [1, 1], [1, 2], [1, 3], [2, 3], [3, 3], [3, 2]];
const PATH0 = [...OUTER, ...INNER, [2, 2]]; // 25 squares, 0..24
const END = 24;
const PATHS = [PATH0, PATH0.map(([r, c]) => [4 - r, 4 - c])];
const SAFE = new Set(['4,2', '0,2', '2,0', '2,4', '2,2']);
const key = (q) => q.join(',');

function throwShells() {
  const up = [0, 1, 2, 3].map(() => Math.random() < 0.5);
  const n = up.filter(Boolean).length;
  const v = n === 0 ? 8 : n;
  return { up, v, extra: n === 0 || n === 4, name: n === 0 ? 'Ashta! 8' : n === 4 ? 'Chamma! 4' : String(n) };
}

export default {
  mount(root, ctx) {
    const pieces = [Array(PIECES).fill(0), Array(PIECES).fill(0)];
    let busy = false, over = false, roll = null;

    const svg = s('svg', { viewBox: '-30 -30 660 660', class: 'board', role: 'img', 'aria-label': 'Ashta Chamma board' });
    let a = DEFS + `<rect x="-30" y="-30" width="660" height="660" rx="26" fill="#000" opacity=".55" filter="url(#f-blur)" transform="translate(6 14)"/>
<rect x="-30" y="-30" width="660" height="660" rx="26" fill="#5e554b" filter="url(#f-stone)"/>
<rect x="-30" y="-30" width="660" height="660" rx="26" fill="url(#g-lamp)"/>
<rect x="-30" y="-30" width="660" height="660" rx="26" fill="none" stroke="url(#g-bevel)" stroke-width="5" opacity=".6"/>`;
    let chalk = `<rect x="0" y="0" width="600" height="600" stroke-width="7"/>`;
    for (let i = 1; i < 5; i++) chalk += `<path d="M${i * C} 4v592M4 ${i * C}h592" stroke-width="5"/>`;
    for (const sq of SAFE) {
      const [r, c] = sq.split(',').map(Number); const x = c * C + 60, y = r * C + 60;
      chalk += `<path d="M${x - 36} ${y - 36}L${x + 36} ${y + 36}M${x + 36} ${y - 36}L${x - 36} ${y + 36}" stroke-width="5"/>`;
    }
    chalk += `<circle cx="300" cy="300" r="44" stroke-width="4"/>`;
    a += `<g fill="none" stroke="#fbf6ea" stroke-linecap="round" stroke-linejoin="round" filter="url(#f-chalk)" opacity=".95">${chalk}</g>`;
    a += `<g transform="translate(300 300)" opacity=".9">${[...Array(10)].map((_, i) => `<path d="M0-26q7 12 0 22q-7-10 0-22z" fill="#e8b04a" transform="rotate(${i * 36})"/>`).join('')}<circle r="6" fill="#d9452f"/></g>`;
    a += `<path d="M305 548h56l-12-10m12 10l-12 10" stroke="#f2c45a" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>`;
    svg.innerHTML = a;
    const hl = s('g'); const tokLayer = s('g'); svg.append(hl, tokLayer);
    const toks = [0, 1].map((side) => pieces[side].map((_, k) => {
      const g = s('g', { class: 'mover clickable' }); g.innerHTML = `<g transform="translate(0 30)">${piece3d('pawn', side === 0 ? 'a' : 'b', 1.15)}</g>`;
      g.addEventListener('click', () => onPiece(side, k)); tokLayer.append(g); return g;
    }));

    const shellSvgs = [0, 1, 2, 3].map(() => s('svg', { viewBox: '-17 -22 34 44' }));
    const tally = h('span', { class: 'tally' }, '–');
    const throwBtn = h('button', { class: 'btn primary', type: 'button', onclick: () => yourThrow() }, 'Throw the cowries');
    const scoreYou = h('span', { class: 'score turn' }, h('span', { class: 'dot a' }), 'You ', h('b', {}, '0/2'));
    const scoreCpu = h('span', { class: 'score' }, h('span', { class: 'dot b' }), 'Rival ', h('b', {}, '0/2'));
    root.append(h('div', { class: 'board-wrap' }, svg), h('div', { class: 'controls' },
      h('div', { class: 'shell-tray', 'aria-hidden': 'true' }, shellSvgs), tally, throwBtn, h('div', { class: 'scoreboard' }, scoreYou, scoreCpu)));

    function paintShells(up) { shellSvgs.forEach((sv, i) => { sv.innerHTML = DEFS + `<g transform="rotate(${(i * 37) % 30 - 15})">${cowrie(up ? up[i] : i % 2 === 0)}</g>`; }); }

    function layout() {
      const count = {};
      for (const side of [0, 1]) pieces[side].forEach((p, k) => {
        const [r, c] = PATHS[side][p];
        const kk = `${r},${c}`; const n = (count[kk] = (count[kk] || 0) + 1);
        const off = [[0, 0], [22, -18], [-22, 18], [22, 18]][n - 1] || [0, 0];
        place(toks[side][k], c * C + 60 + off[0], r * C + 60 + off[1]);
      });
      depthSort(tokLayer);
      scoreYou.querySelector('b').textContent = `${pieces[0].filter((p) => p === END).length}/2`;
      scoreCpu.querySelector('b').textContent = `${pieces[1].filter((p) => p === END).length}/2`;
    }
    function moves(side, v) {
      const seen = new Set(); const out = [];
      pieces[side].forEach((p, k) => {
        if (p + v > END || seen.has(p)) return; seen.add(p);
        out.push({ k, from: p, to: p + v });
      });
      return out;
    }
    function victims(side, to) {
      const sq = PATHS[side][to];
      if (SAFE.has(key(sq))) return [];
      const o = 1 - side;
      return pieces[o].map((p, k) => [p, k]).filter(([p]) => key(PATHS[o][p]) === key(sq)).map(([, k]) => k);
    }
    function paintTargets(list) {
      hl.innerHTML = list.map((m) => {
        const [r, c] = PATHS[0][m.from], [tr, tc] = PATHS[0][m.to];
        return `<ellipse cx="${c * C + 60}" cy="${r * C + 90}" rx="44" ry="20" fill="#ffd877" opacity=".3" class="glow"/><ellipse cx="${c * C + 60}" cy="${r * C + 90}" rx="48" ry="22" fill="none" stroke="#ffd877" stroke-width="5" class="glow"/><circle cx="${tc * C + 60}" cy="${tr * C + 60}" r="12" fill="#ffd877" stroke="#7a2418" stroke-width="2.5" class="glow"/>`;
      }).join('');
    }

    async function doThrow() {
      ctx.sfx.roll();
      shellSvgs.forEach((sv, k) => { sv.classList.remove('tumble'); void sv.getBoundingClientRect(); sv.style.animationDelay = `${k * 50}ms`; sv.classList.add('tumble'); });
      for (let i = 0; i < 6; i++) { paintShells([0, 1, 2, 3].map(() => Math.random() < 0.5)); await sleep(80); }
      const r = throwShells();
      paintShells(r.up); tally.textContent = r.v;
      if (r.extra) ctx.banner(r.v === 8 ? 'Ashta!' : 'Chamma!', 'gold', `${r.v} steps and another throw`);
      if (r.extra) { const b = tally.getBoundingClientRect(); import('../fx.js').then((fx) => fx.shimmer(b.left + b.width / 2, b.top + b.height / 2)); }
      return r;
    }
    async function apply(side, m) {
      for (let st = m.from + 1; st <= m.to; st++) { pieces[side][m.k] = st; layout(); hop(toks[side][m.k]); ctx.sfx.step(); await sleep(190); if (!ctx.alive()) return { text: '' }; }
      { const [r, c] = PATHS[side][m.to]; ctx.land(svg, c * C + 60, r * C + 90); }
      const vs = victims(side, m.to);
      const who = side === 0 ? 'You' : 'Rival';
      if (vs.length) {
        vs.forEach((k) => { pieces[1 - side][k] = 0; });
        { const [r, c] = PATHS[side][m.to]; ctx.burst(svg, c * C + 60, r * C + 60, side === 0 ? 'gold' : 'red'); }
        ctx.sfx.capture(); layout();
        { const [r, c] = PATHS[side][m.to]; ctx.float(svg, c * C + 60, r * C - 10, 'Captured!', side === 0 ? 'gold' : 'red'); }
        return { text: `${who} captured ${side === 0 ? 'a rival piece' : 'your piece'}! It goes back home.`, cap: true };
      }
      return { text: m.to === END ? `${who} reached the centre!` : '', cap: false };
    }
    const won = (side) => pieces[side].every((p) => p === END);

    async function yourThrow() {
      if (busy || over) return;
      busy = true; throwBtn.disabled = true;
      roll = await doThrow();
      if (!ctx.alive()) return;
      const list = moves(0, roll.v);
      if (!list.length) {
        ctx.setStatus(`You threw ${roll.name}. No piece can move that far.`);
        await sleep(900);
        return roll.extra ? again() : rivalTurn();
      }
      if (list.length === 1 && pieces[0].every((p) => p === pieces[0][0])) { await yourMove(list[0]); return; }
      paintTargets(list);
      ctx.setStatus(`You threw ${roll.name}. Tap a glowing piece.`);
      busy = false;
    }
    async function onPiece(side, k) {
      if (busy || over || side !== 0 || !roll) return;
      const m = moves(0, roll.v).find((x) => x.from === pieces[0][k]);
      if (!m) return;
      busy = true;
      await yourMove(m);
    }
    async function yourMove(m) {
      hl.innerHTML = '';
      const r = await apply(0, m);
      if (!ctx.alive()) return;
      if (won(0)) { over = true; ctx.setStatus('Both your pieces reached the centre!'); ctx.end('win', 'Both your pieces reached the centre first.'); return; }
      const extra = roll.extra || r.cap;
      if (extra) { ctx.setStatus(`${r.text ? r.text + ' ' : ''}Throw again!`); return again(); }
      if (r.text) ctx.setStatus(r.text);
      await sleep(500);
      rivalTurn();
    }
    function again() { roll = null; busy = false; throwBtn.disabled = false; if (!/again/i.test(document.querySelector('.status')?.textContent || '')) ctx.setStatus('Throw again!'); }

    function score(m) {
      if (ctx.level === 0) return Math.random();
      let sc = m.to - m.from;
      if (m.to === END) sc += 20;
      sc += victims(1, m.to).length * 25;
      const sq = key(PATHS[1][m.to]);
      if (SAFE.has(sq)) sc += 4;
      // risk: your pieces 1..8 squares behind the landing square
      const mine = PATHS[0].findIndex((q) => key(q) === sq);
      if (!SAFE.has(sq) && mine >= 0) {
        for (const p of pieces[0]) { const gap = mine - p; if (gap >= 1 && gap <= 8) sc -= ctx.level === 2 ? (gap <= 3 ? 9 : 5) : 3; }
      }
      if (ctx.level === 2 && !SAFE.has(key(PATHS[1][m.from]))) {
        const at = PATHS[0].findIndex((q) => key(q) === key(PATHS[1][m.from]));
        for (const p of pieces[0]) { const gap = at - p; if (at >= 0 && gap >= 1 && gap <= 4) sc += 5; }
      }
      return sc + Math.random() * 0.3;
    }
    async function rivalTurn() {
      roll = null;
      scoreYou.classList.remove('turn'); scoreCpu.classList.add('turn');
      let more = true;
      while (more && ctx.alive() && !over) {
        ctx.setStatus('Rival throws the cowries…');
        await sleep(450);
        const r = await doThrow();
        await sleep(450);
        if (!ctx.alive()) return;
        const list = moves(1, r.v);
        more = r.extra;
        if (!list.length) { ctx.setStatus(`Rival threw ${r.name} but cannot move.`); await sleep(800); continue; }
        const m = list.reduce((b, x) => (score(x) > score(b) ? x : b));
        const res = await apply(1, m);
        if (!ctx.alive()) return;
        if (won(1)) { over = true; ctx.setStatus('The rival got both pieces to the centre.'); ctx.end('lose', 'The rival reached the centre first. The cowries will be kinder next time.'); return; }
        more = more || res.cap;
        ctx.setStatus(`Rival threw ${r.name}. ${res.text}${more ? ' It throws again.' : ''}`);
        await sleep(700);
      }
      if (!ctx.alive()) return;
      scoreCpu.classList.remove('turn'); scoreYou.classList.add('turn');
      ctx.setStatus('Your turn. Throw the cowries.'); ctx.banner('Your turn', 'gold');
      busy = false; throwBtn.disabled = false;
    }

    paintShells(null); layout();
    ctx.setStatus('Your turn. Throw the four cowries.');
    return { destroy() {} };
  },
};
