import { h, s, sleep, rand, place, hop, depthSort } from '../lib.js';
import { DEFS, piece3d, woodDie, ladder, snake, marigold } from '../art.js';

const LADDERS = {
  4: [18, 'Daya', 'compassion'], 10: [28, 'Dana', 'charity'], 17: [36, 'Satya', 'truth'], 27: [46, 'Bhakti', 'devotion'],
  37: [55, 'Tapas', 'discipline'], 45: [63, 'Gyana', 'knowledge'], 52: [68, 'Sadbuddhi', 'good sense'],
};
const SNAKES = {
  24: [7, 'Krodha', 'anger'], 33: [14, 'Lobha', 'greed'], 43: [22, 'Irshya', 'envy'], 50: [31, 'Asatya', 'falsehood'],
  58: [39, 'Moha', 'delusion'], 66: [47, 'Kama', 'craving'], 71: [53, 'Ahankara', 'pride'],
};
const GOAL = 72;
const C = 100;
const TEAMS = ['a', 'b', 'c', 'd'];
const NAMES = ['You', 'Indigo', 'Leaf', 'Turmeric'];

function centre(n) {
  if (n <= 0) return [0, 0];
  const r = Math.floor((n - 1) / 9), k = (n - 1) % 9;
  const col = r % 2 === 0 ? k : 8 - k;
  return [col * C + 50, (7 - r) * C + 50];
}

function snakePoints(a, b, bend) {
  const [x0, y0] = centre(a), [x3, y3] = centre(b);
  const dx = x3 - x0, dy = y3 - y0, len = Math.hypot(dx, dy) || 1;
  const px = -dy / len, py = dx / len, w = Math.min(60, len * 0.28) * bend;
  const pts = [];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6, wav = Math.sin(t * Math.PI * 2) * w;
    pts.push([x0 + dx * t + px * wav, y0 + dy * t + py * wav]);
  }
  return pts;
}

const PALETTE = { normal: ['#f7e9c8', '#efdbb0'], ladder: '#d6ead0', snake: '#f4cfc2', goal: '#ffe08a' };
function boardArt() {
  let a = DEFS + `<rect x="-26" y="-26" width="952" height="852" rx="16" fill="url(#g-rosewood)" filter="url(#f-wood)"/>
<rect x="-14" y="-14" width="928" height="828" rx="6" fill="none" stroke="url(#g-gold)" stroke-width="6" filter="url(#f-metal)"/>`;
  let cells = '';
  for (let n = 1; n <= GOAL; n++) {
    const [x, y] = centre(n);
    let fill = PALETTE.normal[(Math.floor((n - 1) / 9) + n) % 2];
    if (LADDERS[n]) fill = PALETTE.ladder;
    if (SNAKES[n]) fill = PALETTE.snake;
    if (n === GOAL) fill = PALETTE.goal;
    cells += `<rect x="${x - 50}" y="${y - 50}" width="${C}" height="${C}" fill="${fill}"/>`;
  }
  a += `<g filter="url(#f-paper)">${cells}</g>`;
  let grid = '';
  for (let i = 0; i <= 9; i++) grid += `M${i * C} 0v800`;
  for (let i = 0; i <= 8; i++) grid += `M0 ${i * C}h900`;
  a += `<path d="${grid}" stroke="#a8812f" stroke-width="1.6" opacity=".7"/>`;
  for (let n = 1; n <= GOAL; n++) {
    const [x, y] = centre(n);
    a += `<text x="${x - 42}" y="${y - 30}" font-family="'Rozha One', serif" font-size="19" fill="#7a5a2a" opacity=".85">${n}</text>`;
    if (LADDERS[n]) a += `<text x="${x + 44}" y="${y - 32}" text-anchor="end" font-family="Mukta, sans-serif" font-weight="700" font-size="14" fill="#1f6a43">${LADDERS[n][1]}</text>`;
    if (SNAKES[n]) a += `<text x="${x + 44}" y="${y - 32}" text-anchor="end" font-family="Mukta, sans-serif" font-weight="700" font-size="14" fill="#a8281a">${SNAKES[n][1]}</text>`;
  }
  const [gx, gy] = centre(GOAL);
  a += `<circle cx="${gx}" cy="${gy}" r="46" fill="url(#g-glow)" class="flame-glow"/><g transform="translate(${gx} ${gy + 4})">${marigold(26)}</g><text x="${gx}" y="${gy + 44}" text-anchor="middle" font-family="'Rozha One', serif" font-size="14" fill="#7a1d12">Vaikuntha</text>`;
  for (const [from, [to]] of Object.entries(LADDERS)) {
    const [x0, y0] = centre(+from), [x1, y1] = centre(to);
    a += ladder(x0, y0, x1, y1, 15);
  }
  const colours = [['#0c2a1b', '#2a8a5a', '#f2c45a'], ['#0b1033', '#3a4fb0', '#ffd877'], ['#4a0d08', '#c0392b', '#ffe7a6']];
  Object.entries(SNAKES).forEach(([head, [tail]], i) => {
    a += snake(snakePoints(+head, tail, i % 2 ? 1 : -1), colours[i % 3], 20);
  });
  a += `<rect x="-14" y="826" width="928" height="96" rx="12" fill="#1c1129" stroke="url(#g-gold)" stroke-width="2" opacity=".95"/><text x="22" y="884" font-family="'Rozha One', serif" font-size="26" fill="#f2c45a">Start</text>`;
  return a;
}

export default {
  mount(root, ctx) {
    const nPlayers = ctx.level + 2;
    const pos = Array(nPlayers).fill(0);
    let busy = false, over = false;

    const svg = s('svg', { viewBox: '-26 -26 952 956', class: 'board', role: 'img', 'aria-label': 'Gyan Chaupar board' });
    svg.innerHTML = boardArt();
    const tokLayer = s('g'); svg.append(tokLayer);
    const toks = TEAMS.slice(0, nPlayers).map((t, i) => {
      const g = s('g', { class: 'mover' }); g.innerHTML = `<g transform="translate(0 24)">${piece3d('pawn', t, 1.0)}</g>`; tokLayer.append(g); return g;
    });

    const dieSvg = s('svg', { viewBox: '-26 -26 52 56', width: 64, height: 68 });
    dieSvg.innerHTML = DEFS + woodDie(1);
    const dieBtn = h('button', { class: 'die-big', type: 'button', 'aria-label': 'Throw the die', onclick: () => yourTurn() }, dieSvg, h('span', {}, 'Throw'));
    const scores = TEAMS.slice(0, nPlayers).map((t, i) => h('span', { class: 'score' + (i === 0 ? ' turn' : '') }, h('span', { class: `dot ${t}` }), NAMES[i], h('b', {}, ' 0')));
    root.append(h('div', { class: 'board-wrap' }, svg), h('div', { class: 'controls' }, dieBtn, h('div', { class: 'scoreboard' }, scores)));

    function layout(animIdx = -1) {
      const groups = {};
      pos.forEach((p, i) => { (groups[p] ||= []).push(i); });
      for (const [p, list] of Object.entries(groups)) {
        list.forEach((i, k) => {
          let x, y;
          if (+p === 0) { x = 160 + i * 70; y = 872; } else {
            [x, y] = centre(+p);
            if (list.length > 1) { const off = [[-20, -14], [20, -14], [-20, 18], [20, 18]][k]; x += off[0]; y += off[1]; }
          }
          toks[i].classList.toggle('fast', i === animIdx);
          place(toks[i], x, y);
        });
      }
      depthSort(tokLayer);
      scores.forEach((el, i) => { el.querySelector('b').textContent = ' ' + pos[i]; });
    }

    async function throwDie() {
      ctx.sfx.roll();
      let v = 1;
      dieSvg.classList.remove('tumble'); void dieSvg.getBoundingClientRect(); dieSvg.classList.add('tumble');
      for (let i = 0; i < 7; i++) { v = 1 + rand(6); dieSvg.innerHTML = DEFS + woodDie(v); await sleep(60); }
      dieSvg.classList.remove('shake');
      return v;
    }

    async function moveSteps(i, n) {
      for (let k = 0; k < n; k++) { pos[i]++; layout(i); hop(toks[i]); ctx.sfx.step(); await sleep(200); if (!ctx.alive()) return; }
    }

    async function takeTurn(i) {
      const who = i === 0 ? 'You' : NAMES[i];
      scores.forEach((el, j) => el.classList.toggle('turn', j === i));
      const v = await throwDie();
      if (!ctx.alive()) return 'dead';
      if (pos[i] + v > GOAL) {
        ctx.setStatus(`${who} threw ${v}. Too high: you need exactly ${GOAL - pos[i]} to reach Vaikuntha.`.replace('you need', i === 0 ? 'you need' : 'needs'));
        await sleep(900);
        return v === 6 ? 'again' : 'done';
      }
      ctx.setStatus(`${who} threw ${v}.`);
      await moveSteps(i, v);
      ctx.land(svg, centre(pos[i])[0], centre(pos[i])[1] + 24);
      if (!ctx.alive()) return 'dead';
      const here = pos[i];
      if (LADDERS[here]) {
        const [to, name, mean] = LADDERS[here];
        ctx.float(svg, centre(here)[0], centre(here)[1] - 40, `${name} ↑`, 'green');
        ctx.setStatus(`${who} landed on ${name} (${mean}) and climb${i === 0 ? '' : 's'} to ${to}.`);
        ctx.sfx.climb(); ctx.shimmer(svg, ...centre(here)); await sleep(350);
        pos[i] = to; layout(); await sleep(450); ctx.shimmer(svg, ...centre(to)); await sleep(200);
      } else if (SNAKES[here]) {
        const [to, name, mean] = SNAKES[here];
        ctx.float(svg, centre(here)[0], centre(here)[1] - 40, `${name} ↓`, 'red');
        ctx.setStatus(`${who} met ${name} (${mean}) and slide${i === 0 ? '' : 's'} down to ${to}.`);
        ctx.sfx.slide(); ctx.burst(svg, ...centre(here), 'red'); await sleep(350);
        pos[i] = to; layout(); await sleep(600);
      } else await sleep(250);
      if (pos[i] === GOAL) return 'win';
      return v === 6 ? 'again' : 'done';
    }

    async function yourTurn() {
      if (busy || over) return;
      busy = true; dieBtn.disabled = true;
      let r = await takeTurn(0);
      while (r === 'again' && ctx.alive()) { ctx.setStatus('A six! Throw again.'); ctx.banner('Six!', 'gold', 'Throw again'); dieBtn.disabled = false; busy = false; return; }
      if (r === 'dead') return;
      if (r === 'win') { over = true; ctx.setStatus('You reached Vaikuntha!'); ctx.end('win', 'Your virtues carried you all the way to Vaikuntha.'); return; }
      for (let i = 1; i < nPlayers; i++) {
        await sleep(400);
        let q;
        do { q = await takeTurn(i); if (q === 'again') { await sleep(300); } } while (q === 'again' && ctx.alive());
        if (q === 'dead') return;
        if (q === 'win') { over = true; ctx.setStatus(`${NAMES[i]} reached Vaikuntha first.`); ctx.end('lose', `${NAMES[i]} reached Vaikuntha first. The snakes were unkind; throw again?`); return; }
      }
      scores.forEach((el, j) => el.classList.toggle('turn', j === 0));
      ctx.setStatus(`Your turn. You are on ${pos[0] || 'the start'}. Tap the die.`);
      busy = false; dieBtn.disabled = false;
    }

    layout();
    ctx.setStatus('Your turn. Tap the die to throw.');
    return { destroy() {} };
  },
};
