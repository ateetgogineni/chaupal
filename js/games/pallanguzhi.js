import { h, s, sleep } from '../lib.js';
import { DEFS, seed } from '../art.js';

// Pits 0..6 are yours (bottom row, left to right); 7..13 are the rival's (top row, right to left).
// Sowing goes to the next index, which is anticlockwise on screen.
const START = 5;
const owner = (i) => (i < 7 ? 0 : 1);

export function sow(pits, side, idx) {
  pits = pits.slice();
  const score = [0, 0];
  const ev = [];
  let hand = pits[idx]; pits[idx] = 0; ev.push({ t: 'pick', i: idx, n: hand });
  let i = idx, laps = 0;
  for (;;) {
    while (hand > 0) {
      i = (i + 1) % 14; pits[i]++; hand--; ev.push({ t: 'drop', i });
      if (pits[i] === 4) { const o = owner(i); score[o] += 4; pits[i] = 0; ev.push({ t: 'pasu', i, o }); }
    }
    const n1 = (i + 1) % 14;
    if (pits[n1] > 0 && laps < 40) { hand = pits[n1]; pits[n1] = 0; i = n1; laps++; ev.push({ t: 'pick', i, n: hand }); continue; }
    const n2 = (n1 + 1) % 14;
    if (pits[n1] === 0 && pits[n2] > 0) { score[side] += pits[n2]; ev.push({ t: 'cap', i: n2, n: pits[n2], skip: n1 }); pits[n2] = 0; }
    else ev.push({ t: 'stop', i: n1 });
    break;
  }
  return { pits, score, ev };
}

const legalPits = (pits, side) => [...Array(7)].map((_, k) => (side === 0 ? k : 7 + k)).filter((i) => pits[i] > 0);
const gain = (r, side) => r.score[side] - r.score[1 - side];

function best(pits, side, depth) {
  const moves = legalPits(pits, side);
  if (!moves.length || depth === 0) return { v: 0, m: moves[0] };
  let bestV = -Infinity, bestM = moves[0];
  for (const m of moves) {
    const r = sow(pits, side, m);
    let v = gain(r, side);
    if (depth > 1) v -= best(r.pits, 1 - side, depth - 1).v;
    if (v > bestV) { bestV = v; bestM = m; }
  }
  return { v: bestV, m: bestM };
}

export default {
  mount(root, ctx) {
    let pits = Array(14).fill(START);
    const store = [0, 0];
    let busy = false, over = false;

    const W = 980, H = 420;
    const upright = innerWidth < 640 && innerHeight > innerWidth;
    const svg = s('svg', { viewBox: upright ? `0 0 ${H} ${W}` : `0 0 ${W} ${H}`, class: upright ? 'board upright' : 'board wide', role: 'img', 'aria-label': 'Pallanguzhi board' });
    const world = s('g', upright ? { transform: `translate(${H} 0) rotate(90)` } : {});
    const unrot = (x, y) => (upright ? `rotate(-90 ${x} ${y})` : null);
    const pitXY = (i) => {
      const k = i < 7 ? i : 13 - i;
      return [190 + k * 100, i < 7 ? 268 : 152];
    };
    const HULL = 'M40 210c0-74 54-118 128-122h644c74 4 128 48 128 122s-54 118-128 122H168c-74-4-128-48-128-122z';
    let a = DEFS + `<path d="${HULL}" fill="#000" opacity=".6" filter="url(#f-blur)" transform="translate(6 22)"/>
<path d="${HULL}" fill="url(#g-wood-side)" transform="translate(0 14)"/>
<path d="${HULL}" fill="url(#g-wood)" filter="url(#f-wood)"/>
<path d="${HULL}" fill="none" stroke="url(#g-bevel)" stroke-width="5" opacity=".65"/>
<path d="M60 210c0-62 46-100 110-104h640c64 4 110 42 110 104" fill="none" stroke="#ffd9a8" stroke-opacity=".28" stroke-width="2.5"/>
<path d="M150 210h680" stroke="url(#g-gold)" stroke-width="3" filter="url(#f-metal)" opacity=".85"/>`;
    for (const x of [96, 884]) a += `<g transform="translate(${x} 210)"><circle r="40" fill="url(#g-glow)" opacity=".35"/>${[...Array(8)].map((_, i) => `<path d="M0-32q10 17 0 30q-10-13 0-30z" fill="url(#g-gold)" transform="rotate(${i * 45})"/>`).join('')}<circle r="9" fill="#5c1209"/><circle r="5" fill="url(#g-seed)"/></g>`;
    for (let i = 0; i < 14; i++) {
      const [x, y] = pitXY(i);
      a += `<ellipse cx="${x}" cy="${y}" rx="44" ry="40" fill="url(#g-pit)"/><path d="M${x - 44} ${y}a44 40 0 0 0 88 0" fill="none" stroke="#ffcf9a" stroke-opacity=".35" stroke-width="2.5"/><path d="M${x - 40} ${y - 6}a40 34 0 0 1 80 0" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="3"/>`;
    }
    a += `<g font-family="'Rozha One', serif" font-size="22" fill="#f2c45a" opacity=".9"><text x="490" y="${upright ? 50 : 30}" text-anchor="middle"${upright ? ' transform="rotate(-90 490 50)"' : ''}>${upright ? 'Rival' : 'Rival’s row'}</text><text x="490" y="${upright ? 392 : 404}" text-anchor="middle"${upright ? ' transform="rotate(-90 490 392)"' : ''}>${upright ? 'You' : 'Your row'}</text></g>`;
    world.innerHTML = a;
    svg.append(world);
    const hl = s('g'); const seedLayer = s('g'); const labelLayer = s('g'); const hitLayer = s('g');
    world.append(hl, seedLayer, labelLayer, hitLayer);
    const pitGroups = [], labels = [];
    for (let i = 0; i < 14; i++) {
      const g = s('g'); seedLayer.append(g); pitGroups.push(g);
      const [x, y] = pitXY(i);
      const t = s('text', { x, y: i < 7 ? y + 60 : y - 46, 'text-anchor': 'middle', 'font-family': 'Mukta, sans-serif', 'font-weight': 700, 'font-size': upright ? 24 : 19, fill: '#f4e6c4', transform: unrot(x, i < 7 ? y + 60 : y - 46) });
      labelLayer.append(t); labels.push(t);
      const hit = s('ellipse', { cx: x, cy: y, rx: 48, ry: 44, class: 'hit' });
      hit.addEventListener('click', () => onPit(i));
      hitLayer.append(hit);
    }
    // a fixed scatter so seeds sit naturally in a pit
    const SPOTS = [...Array(40)].map((_, k) => { const ang = k * 2.39996; const r = 6 + Math.sqrt(k) * 5.2; return [Math.cos(ang) * r, Math.sin(ang) * r * 0.85]; });

    const handEl = h('span', { class: 'tally', title: 'Seeds in hand' }, '');
    const scoreYou = h('span', { class: 'score turn' }, h('span', { class: 'dot a' }), 'You ', h('b', {}, '0'));
    const scoreCpu = h('span', { class: 'score' }, h('span', { class: 'dot b' }), 'Rival ', h('b', {}, '0'));
    root.append(h('div', { class: 'board-wrap' }, svg), h('div', { class: 'controls' }, h('div', { class: 'scoreboard' }, scoreYou, scoreCpu), handEl));
    svg.style.color = getComputedStyle(document.body).color;

    function paint(i, n) {
      const shown = Math.min(n, SPOTS.length);
      pitGroups[i].innerHTML = SPOTS.slice(0, shown).map(([dx, dy]) => { const [x, y] = pitXY(i); return `<g transform="translate(${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)})">${seed(6.5)}</g>`; }).join('');
      labels[i].textContent = n;
    }
    const paintAll = () => { pits.forEach((n, i) => paint(i, n)); scoreYou.querySelector('b').textContent = store[0]; scoreCpu.querySelector('b').textContent = store[1]; };
    function paintTargets() {
      hl.innerHTML = legalPits(pits, 0).map((i) => { const [x, y] = pitXY(i); return `<ellipse cx="${x}" cy="${y}" rx="49" ry="45" fill="none" stroke="#d99a1e" stroke-width="5" class="glow"/>`; }).join('');
    }
    const flash = (i, colour) => { const [x, y] = pitXY(i); hl.innerHTML = `<ellipse cx="${x}" cy="${y}" rx="50" ry="46" fill="${colour}" opacity=".35"/>`; };

    async function play(side, idx) {
      const r = sow(pits, side, idx);
      let hand = 0, local = pits.slice();
      const speed = r.ev.length > 60 ? 45 : 85;
      let captured = 0, pasu = 0;
      for (const e of r.ev) {
        if (!ctx.alive()) return;
        if (e.t === 'pick') { hand = e.n; local[e.i] = 0; paint(e.i, 0); flash(e.i, '#d99a1e'); ctx.sfx.tap(); await sleep(speed * 2); }
        else if (e.t === 'drop') { hand--; local[e.i]++; paint(e.i, local[e.i]); ctx.sfx.seed(); await sleep(speed); }
        else if (e.t === 'pasu') { ctx.burst(world, ...pitXY(e.i), 'green'); ctx.float(world, pitXY(e.i)[0], pitXY(e.i)[1] - (upright ? 0 : 40), `+4 pasu`, 'green'); local[e.i] = 0; store[e.o] += 4; pasu += e.o === side ? 4 : 0; flash(e.i, '#2f6b4f'); paint(e.i, 0); ctx.sfx.capture(); paintAll2(); await sleep(speed * 4); }
        else if (e.t === 'cap') { flash(e.i, '#ad3529'); ctx.burst(world, ...pitXY(e.i), side === 0 ? 'gold' : 'red'); ctx.float(world, pitXY(e.i)[0], pitXY(e.i)[1] - (upright ? 0 : 40), `+${e.n}`, side === 0 ? 'gold' : 'red'); await sleep(250); local[e.i] = 0; store[side] += e.n; captured = e.n; paint(e.i, 0); ctx.sfx.capture(); paintAll2(); await sleep(400); }
        else if (e.t === 'stop') { flash(e.i, '#7a6446'); await sleep(250); }
        handEl.textContent = hand ? `✋ ${hand}` : '';
      }
      handEl.textContent = '';
      pits = r.pits; hl.innerHTML = '';
      paintAll();
      const who = side === 0 ? 'You' : 'Rival';
      if (captured) return `${who} captured ${captured} seed${captured === 1 ? '' : 's'}${pasu ? `, plus ${pasu} from pasu` : ''}.`;
      if (pasu) return `${who} took ${pasu} seeds from pasu.`;
      return `${who} sowed, but the turn ended on two empty pits.`;
      function paintAll2() { scoreYou.querySelector('b').textContent = store[0]; scoreCpu.querySelector('b').textContent = store[1]; }
    }

    function checkEnd(next) {
      if (legalPits(pits, next).length) return false;
      over = true;
      for (let i = 0; i < 14; i++) { store[owner(i)] += pits[i]; pits[i] = 0; }
      paintAll();
      const [y, r] = store;
      const msg = `Final count: you ${y}, rival ${r}.`;
      if (y > r) { ctx.setStatus(`You win, ${y} to ${r}!`); ctx.end('win', `${msg} A fine harvest.`); }
      else if (r > y) { ctx.setStatus(`The rival wins, ${r} to ${y}.`); ctx.end('lose', `${msg} Count ahead before you sow next time.`); }
      else { ctx.setStatus(`A tie at ${y} each.`); ctx.end('draw', msg); }
      return true;
    }

    async function onPit(i) {
      if (busy || over || owner(i) !== 0 || pits[i] === 0) return;
      busy = true; hl.innerHTML = '';
      const text = await play(0, i);
      if (!ctx.alive() || checkEnd(1)) return;
      scoreYou.classList.remove('turn'); scoreCpu.classList.add('turn');
      ctx.setStatus(`${text} Rival is choosing…`);
      await sleep(700);
      const m = ctx.level === 0 ? (() => { const l = legalPits(pits, 1); return l[Math.floor(Math.random() * l.length)]; })() : best(pits, 1, ctx.level === 1 ? 1 : 3).m;
      const t2 = await play(1, m);
      if (!ctx.alive() || checkEnd(0)) return;
      scoreCpu.classList.remove('turn'); scoreYou.classList.add('turn');
      ctx.setStatus(`${t2} Your turn: tap one of your pits.`);
      paintTargets();
      busy = false;
    }

    paintAll(); paintTargets();
    ctx.setStatus(`Your turn. Tap one of your pits ${upright ? 'on the left' : 'in the bottom row'}.`);
    return { destroy() {} };
  },
};
