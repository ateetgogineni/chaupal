import { h, sfx, store } from './lib.js';
import { cardArt, heroArt, MARK } from './art.js';
import { startAmbient, burst, shimmer, celebrate, svgPoint, dust, floatText, banner } from './fx.js';

export const GAMES = [
  {
    id: 'chaturanga', name: 'Chaturanga', aka: 'The ancestor of chess', era: 'c. 600 CE',
    origin: 'Northern India. Bāṇa’s Harshacharita, written in the 7th century, is one of its earliest clear mentions.',
    blurb: 'Chaturanga means “four limbs”: the elephants, horses, chariots and foot soldiers of an Indian army. It travelled west to Persia as shatranj, and on to Europe as chess.',
    skills: ['Strategy', 'Foresight'],
    rules: [
      'You command the ivory army at the bottom and move first. Tap a piece, then a glowing square.',
      'Raja (रा) steps one square any way. Mantri (मं) steps one square diagonally.',
      'Gaja (ग), the elephant, leaps exactly two squares diagonally, over anything in between.',
      'Ashva (अ), the horse, jumps like a chess knight. Ratha (र), the chariot, runs straight like a rook.',
      'Padati (प) steps one square forward, captures one square diagonally forward, and becomes a Mantri on the far row.',
      'Checkmate the enemy Raja to win. As in the old rules, you also win by stalemating it, or by taking every piece except the Raja.',
    ],
    levels: ['Easy', 'Normal', 'Hard'],
    load: () => import('./games/chaturanga.js'),
  },
  {
    id: 'gyanchaupar', name: 'Gyan Chaupar', aka: 'The game of knowledge, later Snakes and Ladders', era: 'Boards survive from the 1700s',
    origin: 'Played across India in Hindu, Jain and Sufi versions. British players turned it into Snakes and Ladders in the 1890s.',
    blurb: 'A race to liberation. Virtues are ladders that lift you; vices are snakes that drag you down. Every square was a step on the soul’s journey.',
    skills: ['Luck', 'Patience'],
    rules: [
      'Tap the die to throw. Your madder token climbs from square 1 toward 72, Vaikuntha.',
      'Land at the foot of a ladder, a virtue such as Daya (compassion) or Satya (truth), and climb it.',
      'Land on a snake’s head, a vice such as Krodha (anger) or Lobha (greed), and slide down to its tail.',
      'A six earns another throw. You need the exact number to reach 72; throw too high and you wait.',
    ],
    levels: ['1 rival', '2 rivals', '3 rivals'],
    levelNote: 'More rivals, more stars.',
    load: () => import('./games/gyanchaupar.js'),
  },
  {
    id: 'chausar', name: 'Chausar', aka: 'Pachisi’s sibling, played with long dice', era: 'Royal courts, 1500s',
    origin: 'North India. The giant paved board at Fatehpur Sikri is traditionally linked to Emperor Akbar.',
    blurb: 'Instead of cowries, Chausar uses three long four-sided dice called pasa, marked 1, 2, 5 and 6. Many retellings of the Mahabharata set its fateful dice match on a board like this.',
    skills: ['Planning', 'Risk'],
    rules: [
      'You play madder, the bottom arm. Each of your two pieces starts in the centre, runs down your arm, all the way round the cross, and back up to the centre.',
      'Throw the three pasa. Use each die on any piece: the highlighted die is used next (tap another die to switch), then tap a glowing piece.',
      'Land on a rival piece to send it back to the centre and earn another throw.',
      'Squares marked with a cross are safe: nobody can be captured there.',
      'You need the exact count to reach the centre. First to bring both pieces home wins.',
    ],
    levels: ['Easy', 'Normal', 'Hard'],
    load: () => import('./games/chausar.js'),
  },
  {
    id: 'ashtachamma', name: 'Ashta Chamma', aka: 'Chowka Bara, Daayakattam', era: 'Folk game, centuries old',
    origin: 'South India: Ashta Chamma in Telugu, Chowka Bara in Kannada, Daayakattam in Tamil. Often drawn in chalk on the floor.',
    blurb: 'A five-by-five race played with four cowrie shells. Pieces spiral round the outer ring, then turn inward toward the centre.',
    skills: ['Luck', 'Timing'],
    rules: [
      'Throw four cowries and count those that land mouth-up. 1, 2 or 3 moves that many. All four up is Chamma (4); none up is Ashta (8). Both earn another throw.',
      'Your two madder pieces start on your home square at the bottom. Tap a glowing piece to move it.',
      'Go anticlockwise round the outer ring, then clockwise round the inner ring, then into the centre.',
      'Land on a rival to send it home and throw again. Squares marked with a cross are safe.',
      'You need the exact count to enter the centre. First with both pieces in wins.',
    ],
    levels: ['Easy', 'Normal', 'Hard'],
    load: () => import('./games/ashtachamma.js'),
  },
  {
    id: 'pallanguzhi', name: 'Pallanguzhi', aka: 'A mancala game', era: 'Folk game, centuries old',
    origin: 'Tamil Nadu and Kerala, played on a wooden board of fourteen pits, often with red manjadi or tamarind seeds.',
    blurb: 'Two rows of seven pits, five seeds in each. Sow, keep sowing, and harvest what lies beyond the empty pit.',
    skills: ['Counting', 'Foresight'],
    rules: [
      'Your row is the bottom one. Tap one of your pits to pick up its seeds and sow them one by one, anticlockwise.',
      'When your last seed falls, pick up the next pit and keep sowing.',
      'If the next pit is empty, you capture the pit just after it, and your turn ends. Two empty pits in a row capture nothing.',
      'Any pit that reaches four seeds during sowing is pasu: its owner takes them at once.',
      'When the player to move has no seeds left, each side keeps what is in its own row. Most seeds wins.',
    ],
    levels: ['Easy', 'Normal', 'Hard'],
    load: () => import('./games/pallanguzhi.js'),
  },
  {
    id: 'aadupuli', name: 'Aadu Puli Aattam', aka: 'Goats and Tigers', era: 'Folk game, centuries old',
    origin: 'Tamil Nadu and across South India. Hunt-game boards like this one are found scratched into old stone.',
    blurb: 'Three tigers against fifteen goats on a mountain-shaped board. Tigers hunt by jumping; goats win by hemming them in.',
    skills: ['Strategy', 'Teamwork'],
    rules: [
      'Goats place one goat per turn on any empty point. Once all fifteen are down, goats move one step along a line.',
      'Tigers move one step along a line, or jump over a goat to the empty point straight beyond it, capturing it.',
      'Goats win when no tiger can move. Tigers win after capturing six goats.',
      'Tap a piece, then a glowing point. Goats is the harder side; tigers make a good warm-up.',
    ],
    levels: ['Easy', 'Normal', 'Hard'],
    sides: ['Play the goats', 'Play the tigers'],
    load: () => import('./games/aadupuli.js'),
  },
];

const MAX_STARS = GAMES.length * 3;
const app = document.getElementById('app');
const dlg = document.getElementById('dlg');
let stars = store.get('stars', {});
let current = null; // running game handle

function totalStars() { return GAMES.reduce((n, g) => n + (stars[g.id] || 0), 0); }
function starRow(n, max = 3) {
  return h('span', { class: 'star-row', 'aria-label': `${n} of ${max} stars` },
    ...Array.from({ length: max }, (_, i) => h('span', { class: i < n ? 'on' : '' }, '★')));
}
function updatePill() {
  document.getElementById('starsPill').textContent = `★ ${totalStars()}/${MAX_STARS}`;
}

// ---------------- header ----------------
document.getElementById('brandMark').innerHTML = MARK;
const soundBtn = document.getElementById('soundBtn');
function paintSound() {
  soundBtn.setAttribute('aria-label', sfx.muted ? 'Sound off' : 'Sound on');
  soundBtn.setAttribute('aria-pressed', String(!sfx.muted));
  soundBtn.innerHTML = sfx.muted
    ? '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    : '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
}
soundBtn.addEventListener('click', () => { sfx.muted = !sfx.muted; paintSound(); sfx.tap(); });
paintSound();
updatePill();
document.getElementById('brand').addEventListener('click', (e) => { e.preventDefault(); goHall(); });

// ---------------- hall ----------------
function renderHall() {
  stopGame();
  document.body.dataset.view = 'hall';
  const grid = h('div', { class: 'grid' }, GAMES.map((g, i) => {
    const card = h('button', { class: 'card', type: 'button', 'aria-label': `${g.name}: ${g.aka}`, onclick: () => openIntro(g) },
      h('div', { class: 'card-art', html: cardArt(g.id) }),
      h('span', { class: 'card-num' }, String(i + 1)),
      h('div', { class: 'card-body' },
        h('h3', {}, g.name),
        h('p', { class: 'aka' }, g.aka),
        h('div', { class: 'card-foot' }, h('span', { class: 'era' }, g.era), starRow(stars[g.id] || 0))));
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.classList.add('tilting');
      card.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
      card.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('tilting');
      card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg');
    });
    return card;
  }));

  app.replaceChildren(
    h('section', { class: 'hero' },
      h('div', { class: 'hero-text' },
        h('p', { class: 'eyebrow' }, 'Six games from India’s oldest play'),
        h('h1', { class: 'gold-text' }, 'Chaupal'),
        h('p', { class: 'lede' }, 'In Indian villages the chaupal was where people gathered, and where the cloth boards came out after work. Here are six of the oldest games, rebuilt with care, ready to play against the computer.'),
        h('div', { class: 'hero-cta' },
          h('a', { class: 'btn primary', href: '#games', onclick: (e) => { e.preventDefault(); document.getElementById('games').scrollIntoView({ behavior: 'smooth' }); } }, 'Choose a game'),
          h('span', { class: 'fine' }, 'No ads · No sign-up · Works offline once loaded'))),
      h('div', { class: 'hero-art', html: heroArt() })),
    h('div', { class: 'divider', 'aria-hidden': 'true' }, h('span', {}, '✦')),
    h('section', { class: 'hall', id: 'games' },
      h('div', { class: 'hall-head' },
        h('h2', {}, 'The games'),
        h('p', {}, 'Win on Easy, Normal or Hard to earn one, two or three stars in each.')),
      grid),
    h('footer', { class: 'foot' },
      h('h2', {}, 'A note on dates'),
      h('p', {}, 'Folk games rarely leave paperwork. Where a game is marked “centuries old”, nobody can honestly be more exact. Where a date is given, it is the earliest clear record we know of, not a legend. Rules vary from village to village; these are common versions, slightly simplified for a quicker game.'),
      h('p', { class: 'fine' }, 'Chaupal · made with respect for the families who kept these games alive.')),
  );
}

// ---------------- intro dialog ----------------
function openIntro(g) {
  sfx.tap();
  let level = store.get('level.' + g.id, 1);
  let side = store.get('side.' + g.id, 0);
  const seg = (labels, value, onPick, name) => {
    const wrap = h('div', { class: 'seg', role: 'radiogroup', 'aria-label': name });
    labels.forEach((l, i) => {
      const b = h('button', { type: 'button', role: 'radio', 'aria-checked': String(i === value), class: i === value ? 'on' : '', onclick: () => {
        wrap.querySelectorAll('button').forEach((x, j) => { x.classList.toggle('on', j === i); x.setAttribute('aria-checked', String(j === i)); });
        onPick(i); sfx.tap();
      } }, l);
      wrap.append(b);
    });
    return wrap;
  };
  dlg.replaceChildren(h('div', { class: 'intro' },
    h('button', { class: 'icon-btn close', type: 'button', 'aria-label': 'Close', onclick: () => dlg.close() }, '×'),
    h('div', { class: 'intro-art', html: cardArt(g.id) }),
    h('div', { class: 'intro-body' },
      h('p', { class: 'eyebrow' }, g.era),
      h('h2', {}, g.name),
      h('p', { class: 'aka' }, g.aka),
      h('p', {}, g.blurb),
      h('p', { class: 'origin' }, h('b', {}, 'Where it comes from. '), g.origin),
      h('div', { class: 'chips' }, g.skills.map((s) => h('span', { class: 'chip' }, s))),
      h('h3', {}, 'How to play'),
      h('ol', { class: 'rules' }, g.rules.map((r) => h('li', {}, r))),
      g.sides ? seg(g.sides, side, (i) => { side = i; }, 'Side') : null,
      seg(g.levels, level, (i) => { level = i; }, 'Difficulty'),
      g.levelNote ? h('p', { class: 'fine center' }, g.levelNote) : null,
      h('button', { class: 'btn primary wide', type: 'button', onclick: () => {
        store.set('level.' + g.id, level); store.set('side.' + g.id, side);
        dlg.close(); startGame(g, level, side);
      } }, 'Play against the computer'))));
  dlg.showModal();
  dlg.scrollTop = 0;
}
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

function showRules(g) {
  dlg.replaceChildren(h('div', { class: 'intro small' },
    h('button', { class: 'icon-btn close', type: 'button', 'aria-label': 'Close', onclick: () => dlg.close() }, '×'),
    h('div', { class: 'intro-body' },
      h('h2', {}, g.name),
      h('ol', { class: 'rules' }, g.rules.map((r) => h('li', {}, r))),
      h('button', { class: 'btn primary wide', type: 'button', onclick: () => dlg.close() }, 'Back to the game'))));
  dlg.showModal();
}

// ---------------- play ----------------
function stopGame() {
  if (current) { current.alive = false; try { current.handle?.destroy?.(); } catch { /* ignore */ } current = null; }
}

async function startGame(g, level, side, push = true) {
  stopGame();
  document.body.dataset.view = 'play';
  if (push) history.pushState({ play: g.id }, '', '#' + g.id);
  const status = h('p', { class: 'status', 'aria-live': 'polite' }, 'Setting up the board…');
  const stage = h('div', { class: 'stage' });
  app.replaceChildren(h('section', { class: 'play' },
    h('div', { class: 'play-bar' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Back to all games', onclick: () => history.back() },
        h('span', { html: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' })),
      h('div', { class: 'play-title' }, h('h2', {}, g.name), status),
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'How to play', onclick: () => showRules(g) }, '?'),
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Restart', onclick: () => { sfx.tap(); startGame(g, level, side, false); } },
        h('span', { html: '<svg viewBox="0 0 24 24"><path d="M5 12a7 7 0 1 0 2-5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M4 3v5h5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' }))),
    stage));
  window.scrollTo(0, 0);

  const run = { alive: true, handle: null };
  current = run;
  const mod = await g.load();
  if (!run.alive) return;
  const ctx = {
    level, side, sfx,
    burst: (svg, x, y, palette) => { const [sx, sy] = svgPoint(svg, x, y); burst(sx, sy, palette); },
    shimmer: (svg, x, y) => { const [sx, sy] = svgPoint(svg, x, y); shimmer(sx, sy); },
    land: (svg, x, y) => { const [sx, sy] = svgPoint(svg, x, y); dust(sx, sy); },
    float: (svg, x, y, text, tone) => { const [sx, sy] = svgPoint(svg, x, y); floatText(sx, sy, text, tone); },
    banner: (text, tone, sub) => { if (run.alive) banner(text, tone, sub); },
    alive: () => run.alive,
    setStatus: (t) => { if (run.alive) status.textContent = t; },
    end: (result, message) => { if (run.alive) finish(g, level, side, result, message); },
  };
  run.handle = mod.default.mount(stage, ctx);
}

function finish(g, level, side, result, message) {
  let earned = 0;
  if (result === 'win') {
    earned = level + 1;
    if (earned > (stars[g.id] || 0)) { stars[g.id] = earned; store.set('stars', stars); updatePill(); }
    sfx.win();
    celebrate();
    banner('Victory', 'gold', `${earned} star${earned > 1 ? 's' : ''} earned`);
  } else if (result === 'lose') { sfx.lose(); banner('Defeated', 'red'); } else banner('A draw', 'gold');
  const title = result === 'win' ? 'You won!' : result === 'lose' ? 'Not this time' : 'A draw';
  setTimeout(() => {
    if (!current) return;
    dlg.replaceChildren(h('div', { class: 'intro small result ' + result },
      h('div', { class: 'intro-body center' },
        h('p', { class: 'eyebrow' }, g.name),
        h('h2', {}, title),
        h('p', {}, message),
        result === 'win' ? h('div', { class: 'big-stars' }, starRow(earned)) : null,
        result === 'win' && level < 2 ? h('p', { class: 'fine' }, `Try ${g.levels[level + 1]} for ${level + 2} stars.`) : null,
        h('div', { class: 'row' },
          h('button', { class: 'btn', type: 'button', onclick: () => { dlg.close(); history.back(); } }, 'All games'),
          h('button', { class: 'btn primary', type: 'button', onclick: () => { dlg.close(); startGame(g, level, side, false); } }, 'Play again')))));
    dlg.showModal();
  }, 1800);
}

function goHall() {
  if (document.body.dataset.view === 'play') history.back();
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('popstate', () => {
  if (dlg.open) dlg.close();
  const id = location.hash.slice(1);
  const g = GAMES.find((x) => x.id === id);
  if (g) startGame(g, store.get('level.' + g.id, 1), store.get('side.' + g.id, 0), false);
  else renderHall();
});

// first load: a #game link opens that game's intro over the hall
startAmbient();
renderHall();
const first = GAMES.find((x) => x.id === location.hash.slice(1));
if (first) { history.replaceState(null, '', location.pathname); openIntro(first); }

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
