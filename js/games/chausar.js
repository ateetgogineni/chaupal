import { h, s, sleep, rand, pick, place, hop, depthSort } from '../lib.js';
import { DEFS, piece3d, pasa, diya, marigold, cowrie } from '../art.js';

// 19 × 19 grid; the cross has four 3 × 8 arms around a 3 × 3 centre.
const C = 40;
const FACES = [1, 2, 5, 6];
const PIECES = 2;
const HOME = 83; // index of the centre on a player's path

// The 68-square loop, counter-clockwise on screen, starting at the end of the bottom arm's middle column.
const LOOP = [];
LOOP.push([18, 9], [18, 10]);
for (let r = 17; r >= 11; r--) LOOP.push([r, 10]);
for (let c = 11; c <= 18; c++) LOOP.push([10, c]);
LOOP.push([9, 18]);
for (let c = 18; c >= 11; c--) LOOP.push([8, c]);
for (let r = 7; r >= 0; r--) LOOP.push([r, 10]);
LOOP.push([0, 9]);
for (let r = 0; r <= 7; r++) LOOP.push([r, 8]);
for (let c = 7; c >= 0; c--) LOOP.push([8, c]);
LOOP.push([9, 0]);
for (let c = 0; c <= 7; c++) LOOP.push([10, c]);
for (let r = 11; r <= 18; r++) LOOP.push([r, 8]);

const MID_DOWN = []; for (let r = 11; r <= 17; r++) MID_DOWN.push([r, 9]);
const PATH0 = [...MID_DOWN, ...LOOP, [18, 9], ...MID_DOWN.slice().reverse(), [9, 9]]; // 84 squares, 0..83
const rot = ([r, c]) => [18 - r, 18 - c];
const PATHS = [PATH0, PATH0.map(rot)];

const SAFE = new Set();
for (const sq of [[15, 8], [15, 10], [18, 9]]) {
  let q = sq;
  for (let k = 0; k < 4; k++) { SAFE.add(q.join(',')); q = [q[1], 18 - q[0]]; }
}
const key = (sq) => sq.join(',');
const onLoop = (side, i) => i >= 7 && i <= 75; // squares shared with the rival

export default {
  mount(root, ctx) {
    const pieces = [Array(PIECES).fill(-1), Array(PIECES).fill(-1)]; // -1 = waiting in the centre, HOME = finished
    let dice = [], used = [], selDie = 0, turn = 0, busy = true, over = false, capturedThisTurn = false;

    const svg = s('svg', { viewBox: '-20 -20 800 800', class: 'board', role: 'img', 'aria-label': 'Chausar cross board' });
    const ARMC = (r, c) => (r < 8 ? ['#1f5a3e', '#2a7350'] : r > 10 ? ['#9a2a1f', '#b8392a'] : c < 8 ? ['#1d2a6e', '#2c3d94'] : ['#c98a12', '#e2a52a']);
    const CROSS = 'M320 0h120v320h320v120H440v320H320V440H0V320h320z';
    let a = DEFS + `<path d="${CROSS}" fill="#000" opacity=".6" filter="url(#f-blur)" transform="translate(6 16)"/>`;
    let cells = '';
    for (let r = 0; r < 19; r++) for (let c = 0; c < 19; c++) {
      const inV = c >= 8 && c <= 10, inH = r >= 8 && r <= 10;
      if (!(inV || inH) || (inV && inH)) continue;
      const [c1, c2] = ARMC(r, c);
      cells += `<rect x="${c * C}" y="${r * C}" width="${C}" height="${C}" fill="${(inV && c === 9) || (inH && r === 9) ? c2 : c1}"/>`;
    }
    a += `<g filter="url(#f-cloth)">${cells}<rect x="320" y="320" width="120" height="120" fill="#efdcb2"/></g>`;
    let grid = '';
    for (let r = 0; r < 19; r++) for (let c = 0; c < 19; c++) {
      const inV = c >= 8 && c <= 10, inH = r >= 8 && r <= 10;
      if (!(inV || inH) || (inV && inH)) continue;
      grid += `M${c * C} ${r * C}h${C}v${C}h-${C}z`;
    }
    a += `<path d="${grid}" fill="none" stroke="#f6d27a" stroke-width="1.6" opacity=".75"/><path d="${grid}" fill="none" stroke="#000" stroke-width="1" opacity=".25" transform="translate(1 1.5)"/>`;
    for (const sq of SAFE) {
      const [r, c] = sq.split(',').map(Number), x = c * C + 20, y = r * C + 20;
      a += `<g transform="translate(${x} ${y})"><path d="M-11-11L11 11M11-11L-11 11" stroke="#000" stroke-width="5" stroke-linecap="round" opacity=".3" transform="translate(1 2)"/><path d="M-11-11L11 11M11-11L-11 11" stroke="url(#g-gold)" stroke-width="4" stroke-linecap="round"/></g>`;
    }
    a += `<path d="${CROSS}" fill="none" stroke="url(#g-gold)" stroke-width="7" filter="url(#f-metal)"/><rect x="320" y="320" width="120" height="120" fill="none" stroke="url(#g-gold)" stroke-width="4" filter="url(#f-metal)"/>`;
    a += `<g transform="translate(380 380)">${[...Array(8)].map((_, i) => `<path d="M0-54q13 23 0 42q-13-19 0-42z" fill="#a8281a" transform="rotate(${i * 45})"/>`).join('')}${[...Array(8)].map((_, i) => `<path d="M0-40q8 14 0 26q-8-12 0-26z" fill="#e2a52a" transform="rotate(${i * 45 + 22.5})"/>`).join('')}<circle r="14" fill="url(#g-gold)" filter="url(#f-metal)"/></g>`;
    a += `<g font-family="'Rozha One', serif" font-size="24" fill="#f2c45a"><text x="34" y="742">You</text><text x="630" y="40">Rival</text></g>`;
    a += `<g transform="translate(150 190)">${diya(1.05)}</g><g transform="translate(600 600)">${diya(1.05)}</g>`;
    for (const [x, y, r, h] of [[230, 90, 16, 0], [262, 128, 11, 1], [70, 250, 13, 1], [540, 260, 15, 0], [690, 220, 12, 1], [500, 690, 16, 1], [690, 470, 14, 0], [260, 520, 13, 0]]) a += `<g transform="translate(${x} ${y})">${marigold(r, h)}</g>`;
    for (const [x, y, up, r] of [[100, 560, true, -30], [150, 600, false, 40], [610, 150, true, 20], [660, 110, false, -40]]) a += `<g transform="translate(${x} ${y}) rotate(${r})">${cowrie(up)}</g>`;
    svg.innerHTML = a;
    const hl = s('g'); const tokLayer = s('g'); svg.append(hl, tokLayer);

    const toks = [0, 1].map((side) => pieces[side].map((_, i) => {
      const g = s('g', { class: 'mover clickable' });
      g.innerHTML = `<circle r="30" fill="transparent"/><g transform="translate(0 13)">${piece3d('pawn', side === 0 ? 'a' : 'b', 0.56)}</g>`;
      g.addEventListener('click', () => onPiece(side, i));
      tokLayer.append(g);
      return g;
    }));

    const diceBtns = [0, 1, 2].map((k) => {
      const sv = s('svg', { viewBox: '-48 -16 96 34' });
      const b = h('button', { class: 'die-btn', type: 'button', 'aria-label': 'Die', onclick: () => pickDie(k) }, sv);
      return b;
    });
    const throwBtn = h('button', { class: 'btn primary', type: 'button', onclick: () => yourThrow() }, 'Throw the pasa');
    const scoreYou = h('span', { class: 'score turn' }, h('span', { class: 'dot a' }), 'You ', h('b', {}, '0/2'));
    const scoreCpu = h('span', { class: 'score' }, h('span', { class: 'dot b' }), 'Rival ', h('b', {}, '0/2'));
    root.append(h('div', { class: 'board-wrap' }, svg),
      h('div', { class: 'controls' }, h('div', { class: 'dice-tray' }, diceBtns), throwBtn, h('div', { class: 'scoreboard' }, scoreYou, scoreCpu)));

    function xy(side, i, k) {
      if (i === -1) { // waiting: tucked into a corner tray
        return side === 0 ? [50 + k * 44, 690] : [710 - k * 44, 70];
      }
      if (i === HOME) return side === 0 ? [360 + k * 22, 410] : [400 - k * 22, 350];
      const [r, c] = PATHS[side][i];
      return [c * C + 20, r * C + 20];
    }
    function layout() {
      const count = {};
      for (const side of [0, 1]) pieces[side].forEach((p, k) => {
        let [x, y] = xy(side, p, k);
        if (p >= 0 && p < HOME) {
          const kk = key(PATHS[side][p]);
          const n = (count[kk] = (count[kk] || 0) + 1);
          if (n > 1) { x += (n - 1) * 9; y -= (n - 1) * 9; }
        }
        place(toks[side][k], x, y);
      });
      depthSort(tokLayer);
      scoreYou.querySelector('b').textContent = `${pieces[0].filter((p) => p === HOME).length}/2`;
      scoreCpu.querySelector('b').textContent = `${pieces[1].filter((p) => p === HOME).length}/2`;
    }
    function paintDice() {
      diceBtns.forEach((b, k) => {
        const sv = b.querySelector('svg');
        sv.innerHTML = DEFS + (dice.length ? pasa(dice[k]) : pasa(0));
        b.classList.toggle('used', !!used[k]);
        b.classList.toggle('sel', dice.length > 0 && k === selDie && !used[k] && turn === 0);
        b.disabled = !dice.length || used[k] || turn !== 0;
        b.setAttribute('aria-label', dice.length ? `Die showing ${dice[k]}${used[k] ? ', used' : ''}` : 'Die');
      });
    }
    function target(side, p, v) {
      if (p === HOME) return null;
      const n = p === -1 ? v - 1 : p + v;
      return n > HOME ? null : n;
    }
    function movesFor(side, v) {
      const out = [];
      const seen = new Set();
      pieces[side].forEach((p, k) => {
        const t = target(side, p, v);
        if (t == null) return;
        const sig = `${p}`; // identical pieces on one square give the same move
        if (seen.has(sig)) return; seen.add(sig);
        out.push({ k, from: p, to: t });
      });
      return out;
    }
    function victims(side, to) {
      if (to === HOME || !onLoop(side, to)) return [];
      const sq = PATHS[side][to];
      if (SAFE.has(key(sq))) return [];
      const o = 1 - side;
      return pieces[o].map((p, k) => ({ p, k })).filter(({ p }) => p >= 0 && p < HOME && key(PATHS[o][p]) === key(sq)).map(({ k }) => k);
    }
    function paintTargets() {
      let out = '';
      if (turn === 0 && dice.length && !used[selDie]) {
        for (const m of movesFor(0, dice[selDie])) {
          const [x, y] = xy(0, m.from, m.k);
          out += `<ellipse cx="${x}" cy="${y + 10}" rx="17" ry="8" fill="#ffd877" opacity=".35" class="glow"/><ellipse cx="${x}" cy="${y + 10}" rx="19" ry="9" fill="none" stroke="#ffd877" stroke-width="3" class="glow"/>`;
          const [tx, ty] = xy(0, m.to, m.k);
          out += `<circle cx="${tx}" cy="${ty}" r="8" fill="#ffd877" stroke="#7a2418" stroke-width="2" class="glow"/>`;
        }
      }
      hl.innerHTML = out;
    }

    async function roll() {
      ctx.sfx.roll();
      used = [false, false, false];
      diceBtns.forEach((b, k) => { const sv = b.querySelector('svg'); sv.classList.remove('tumble'); void sv.getBoundingClientRect(); sv.style.animationDelay = `${k * 60}ms`; sv.classList.add('tumble'); });
      for (let i = 0; i < 6; i++) { dice = [pick(FACES), pick(FACES), pick(FACES)]; paintDice(); await sleep(80); }
      dice = [pick(FACES), pick(FACES), pick(FACES)];
      paintDice();
    }

    async function apply(side, m, v) {
      const who = side === 0 ? 'You' : 'Rival';
      const vs = victims(side, m.to);
      // step animation
      const start = m.from;
      const steps = m.from === -1 ? [m.to] : Array.from({ length: m.to - m.from }, (_, i) => m.from + i + 1);
      for (const st of steps) {
        pieces[side][m.k] = st; layout(); hop(toks[side][m.k]); ctx.sfx.step();
        await sleep(steps.length > 8 ? 90 : 140);
        if (!ctx.alive()) return '';
      }
      let msg = start === -1 ? `${who} brought a piece out with ${v}.` : `${who} moved ${v}.`;
      if (vs.length) {
        for (const k of vs) pieces[1 - side][k] = -1;
        capturedThisTurn = true;
        ctx.sfx.capture();
        { const [r, c] = PATHS[side][m.to]; ctx.burst(svg, c * C + 20, r * C + 20, side === 0 ? 'gold' : 'red'); }
        { const [r, c] = PATHS[side][m.to]; ctx.float(svg, c * C + 20, r * C - 10, side === 0 ? 'Captured!' : 'Captured!', side === 0 ? 'gold' : 'red'); }
        msg = `${who} captured ${side === 0 ? 'a rival piece' : 'your piece'}! It goes back to the centre.`;
        layout();
      }
      if (m.to !== HOME && m.to >= 0) { const [r, c] = PATHS[side][m.to]; ctx.land(svg, c * C + 20, r * C + 30); }
      if (m.to === HOME) { ctx.float(svg, 380, 340, 'Home!', side === 0 ? 'gold' : 'red');
        msg = `${who} brought a piece home!`; ctx.shimmer(svg, 380, 380); }
      return msg;
    }

    function won(side) { return pieces[side].every((p) => p === HOME); }

    // ---------- you ----------
    async function yourThrow() {
      if (busy || over) return;
      busy = true; throwBtn.disabled = true; capturedThisTurn = false;
      await roll();
      if (!ctx.alive()) return;
      selDie = bestDieIndex();
      busy = false;
      await afterYourMove('');
    }
    function bestDieIndex() {
      // Default to the first unused die that can be played.
      for (let k = 0; k < 3; k++) if (!used[k] && movesFor(0, dice[k]).length) return k;
      return used.findIndex((u) => !u);
    }
    function pickDie(k) {
      if (busy || turn !== 0 || used[k]) return;
      selDie = k; ctx.sfx.tap(); paintDice(); paintTargets();
      ctx.setStatus(movesFor(0, dice[k]).length ? `Using ${dice[k]}. Tap a glowing piece.` : `No piece can use the ${dice[k]}.`);
    }
    async function onPiece(side, k) {
      if (busy || over || side !== 0 || turn !== 0 || !dice.length || used[selDie]) return;
      const v = dice[selDie];
      const m = movesFor(0, v).find((x) => pieces[0][x.k] === pieces[0][k]);
      if (!m) { ctx.setStatus(`That piece can’t use the ${v}.`); return; }
      busy = true; hl.innerHTML = '';
      used[selDie] = true; paintDice();
      const msg = await apply(0, m, v);
      if (!ctx.alive()) return;
      busy = false;
      if (won(0)) { over = true; ctx.setStatus('Both your pieces are home!'); ctx.end('win', 'Both your pieces reached the centre first.'); return; }
      await afterYourMove(msg);
    }
    async function afterYourMove(msg) {
      const playable = [0, 1, 2].filter((k) => !used[k] && movesFor(0, dice[k]).length);
      if (playable.length) {
        if (used[selDie] || !movesFor(0, dice[selDie]).length) selDie = playable[0];
        paintDice(); paintTargets();
        const left = playable.map((k) => dice[k]).join(', ');
        ctx.setStatus(`${msg ? msg + ' ' : ''}Dice to use: ${left}. Tap a glowing piece${playable.length > 1 ? ', or tap another die' : ''}.`);
        return;
      }
      if (dice.some((_, k) => !used[k])) msg = `${msg ? msg + ' ' : ''}No move for the rest.`;
      hl.innerHTML = '';
      if (capturedThisTurn) {
        ctx.setStatus(`${msg} You earned another throw.`); ctx.banner('Extra throw', 'gold');
        dice = []; paintDice(); throwBtn.disabled = false; return;
      }
      ctx.setStatus(msg);
      dice = []; turn = 1; paintDice();
      await sleep(700);
      if (ctx.alive()) await rivalTurn();
    }

    // ---------- rival ----------
    function danger(sideAt, to) {
      // How exposed a square is to the opponent's pieces behind it.
      if (to === HOME || !onLoop(sideAt, to) || SAFE.has(key(PATHS[sideAt][to]))) return 0;
      const sq = key(PATHS[sideAt][to]);
      const o = 1 - sideAt;
      let d = 0;
      const oi = PATHS[o].findIndex((q, i) => onLoop(o, i) && key(q) === sq);
      if (oi < 0) return 0;
      for (const p of pieces[o]) {
        const gap = oi - (p === -1 ? -1 : p);
        if (p < HOME && gap >= 1 && gap <= 18) d += (19 - gap) / 18;
      }
      return d;
    }
    function scoreMove(side, m, v) {
      if (ctx.level === 0) return Math.random();
      let sc = (m.to - Math.max(m.from, 0)) * 0.4;
      if (m.from === -1) sc += 6;
      if (m.to === HOME) sc += 30;
      sc += victims(side, m.to).length * 40;
      if (SAFE.has(key(PATHS[side][Math.min(m.to, HOME - 1)]))) sc += 6;
      if (ctx.level === 2) {
        sc -= danger(side, m.to) * 14;
        if (m.from >= 0) sc += danger(side, m.from) * 10;
        if (m.to > 75) sc += 8; // safe home column
      } else sc -= danger(side, m.to) * 5;
      return sc + Math.random() * 0.5;
    }
    async function rivalTurn() {
      scoreYou.classList.remove('turn'); scoreCpu.classList.add('turn');
      let again = true;
      while (again && ctx.alive() && !over) {
        again = false; capturedThisTurn = false;
        ctx.setStatus('Rival throws the pasa…');
        await roll();
        await sleep(500);
        let msgs = [];
        for (let n = 0; n < 3; n++) {
          let best = null, bestS = -Infinity;
          [0, 1, 2].forEach((k) => {
            if (used[k]) return;
            for (const m of movesFor(1, dice[k])) { const sc = scoreMove(1, m, dice[k]); if (sc > bestS) { bestS = sc; best = { m, k }; } }
          });
          if (!best) break;
          used[best.k] = true; paintDice();
          const t = await apply(1, best.m, dice[best.k]);
          if (!ctx.alive()) return;
          msgs.push(t);
          if (won(1)) { over = true; ctx.setStatus('The rival brought both pieces home.'); ctx.end('lose', 'The rival reached the centre first. One lucky throw can change everything; try again?'); return; }
          await sleep(350);
        }
        ctx.setStatus(msgs.filter(Boolean).slice(-1)[0] || 'Rival could not move.');
        if (capturedThisTurn) { again = true; await sleep(700); }
      }
      turn = 0; dice = []; paintDice();
      scoreCpu.classList.remove('turn'); scoreYou.classList.add('turn');
      await sleep(400);
      if (!ctx.alive()) return;
      ctx.setStatus('Your turn. Throw the pasa.'); ctx.banner('Your turn', 'gold');
      busy = false; throwBtn.disabled = false;
    }

    layout(); paintDice();
    busy = false;
    ctx.setStatus('Your turn. Throw the three pasa.');
    return { destroy() {} };
  },
};
