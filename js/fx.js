// Visual effects: drifting lamp dust behind the page, spark bursts and marigold-petal showers on top.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function makeCanvas(cls) {
  const c = document.createElement('canvas');
  c.className = cls;
  c.setAttribute('aria-hidden', 'true');
  document.body.append(c);
  const ctx = c.getContext('2d');
  const fit = () => {
    const d = Math.min(2, devicePixelRatio || 1);
    c.width = innerWidth * d; c.height = innerHeight * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  fit(); addEventListener('resize', fit);
  return ctx;
}

// ---------------- ambient dust ----------------
export function startAmbient() {
  const ctx = makeCanvas('fx-ambient');
  const n = reduce ? 18 : Math.round(Math.min(70, innerWidth / 18));
  const motes = Array.from({ length: n }, () => spawnMote(true));
  function spawnMote(anywhere) {
    return {
      x: Math.random() * innerWidth,
      y: anywhere ? Math.random() * innerHeight : innerHeight + 10,
      r: 0.6 + Math.random() * 2.2,
      vy: -(0.08 + Math.random() * 0.35),
      sway: Math.random() * Math.PI * 2,
      tw: Math.random() * Math.PI * 2,
      hue: Math.random() < 0.8 ? 40 : 18,
    };
  }
  let last = performance.now();
  function tick(now) {
    const dt = Math.min(50, now - last) / 16.7; last = now;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalCompositeOperation = 'lighter';
    for (const m of motes) {
      if (!reduce) { m.y += m.vy * dt; m.sway += 0.01 * dt; m.x += Math.sin(m.sway) * 0.15 * dt; m.tw += 0.03 * dt; }
      if (m.y < -10) Object.assign(m, spawnMote(false));
      const a = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(m.tw));
      const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 5);
      g.addColorStop(0, `hsla(${m.hue}, 95%, 75%, ${a})`);
      g.addColorStop(1, `hsla(${m.hue}, 95%, 60%, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    if (!reduce) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ---------------- overlay bursts ----------------
let octx = null;
const parts = [];
let running = false;
function ensure() { if (!octx) octx = makeCanvas('fx-overlay'); }
function loop() {
  running = true;
  let last = performance.now();
  const step = (now) => {
    const dt = Math.min(50, now - last) / 16.7; last = now;
    octx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life -= dt;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      p.vx *= p.drag; p.vy = p.vy * p.drag + p.g * dt;
      if (p.kind === 'petal') { p.sway += 0.05 * dt; p.x += (p.vx + Math.sin(p.sway) * 0.8) * dt; } else p.x += p.vx * dt;
      p.y += p.vy * dt; p.rot += p.vr * dt;
      const k = Math.min(1, p.life / p.fade);
      octx.save();
      octx.globalAlpha = k;
      octx.translate(p.x, p.y); octx.rotate(p.rot);
      if (p.kind === 'spark') {
        octx.globalCompositeOperation = 'lighter';
        const g = octx.createRadialGradient(0, 0, 0, 0, 0, p.size * 3);
        g.addColorStop(0, '#fff'); g.addColorStop(0.25, p.color); g.addColorStop(1, 'rgba(0,0,0,0)');
        octx.fillStyle = g; octx.beginPath(); octx.arc(0, 0, p.size * 3, 0, Math.PI * 2); octx.fill();
      } else if (p.kind === 'petal') {
        const sx = Math.cos(p.sway * 1.7);
        octx.scale(1, 0.35 + 0.65 * Math.abs(sx));
        const g = octx.createLinearGradient(-p.size, 0, p.size, 0);
        g.addColorStop(0, p.color); g.addColorStop(1, p.color2);
        octx.fillStyle = g;
        octx.beginPath(); octx.ellipse(0, 0, p.size, p.size * 0.62, 0, 0, Math.PI * 2); octx.fill();
        octx.fillStyle = 'rgba(255,255,255,.35)'; octx.beginPath(); octx.ellipse(-p.size * 0.3, -p.size * 0.15, p.size * 0.4, p.size * 0.18, 0, 0, Math.PI * 2); octx.fill();
      } else if (p.kind === 'ring') {
        const r = p.size * (1 - k) + 6;
        octx.strokeStyle = p.color; octx.lineWidth = 3 * k + 0.5;
        octx.beginPath(); octx.arc(0, 0, r, 0, Math.PI * 2); octx.stroke();
      }
      octx.restore();
    }
    if (parts.length) requestAnimationFrame(step); else { running = false; octx.clearRect(0, 0, innerWidth, innerHeight); }
  };
  requestAnimationFrame(step);
}
function kick() { if (!running) loop(); }

const PALETTES = {
  gold: ['#ffe39a', '#ffc24a', '#ff9d2e'],
  red: ['#ff8a6a', '#ff4a2a', '#ffc24a'],
  green: ['#a8f0c4', '#4ad08a', '#ffe39a'],
  blue: ['#a8b8ff', '#6a84ff', '#ffe39a'],
};

/** Spark burst at a screen point. */
export function burst(x, y, palette = 'gold', count = 26) {
  if (reduce) return;
  ensure();
  const cols = PALETTES[palette] || PALETTES.gold;
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 5.5;
    parts.push({ kind: 'spark', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.5, g: 0.12, drag: 0.94, life: 30 + Math.random() * 30, fade: 25, size: 1.5 + Math.random() * 2.5, color: cols[i % cols.length], rot: 0, vr: 0 });
  }
  parts.push({ kind: 'ring', x, y, vx: 0, vy: 0, g: 0, drag: 1, life: 28, fade: 28, size: 70, color: cols[0], rot: 0, vr: 0 });
  kick();
}

/** A soft gold shimmer, for ladders and lucky throws. */
export function shimmer(x, y) {
  if (reduce) return;
  ensure();
  for (let i = 0; i < 16; i++) {
    parts.push({ kind: 'spark', x: x + (Math.random() - 0.5) * 40, y: y + (Math.random() - 0.5) * 20, vx: (Math.random() - 0.5) * 1.2, vy: -1 - Math.random() * 2.5, g: -0.02, drag: 0.98, life: 40 + Math.random() * 30, fade: 30, size: 1.2 + Math.random() * 2, color: '#ffd36a', rot: 0, vr: 0 });
  }
  kick();
}

/** Marigold petals and gold sparks raining down: the win celebration. */
export function celebrate() {
  ensure();
  const n = reduce ? 0 : 160;
  const cols = [['#ff9a1f', '#e8650a'], ['#ffc72a', '#f29a0a'], ['#ff7a1a', '#c44a06'], ['#fff1a8', '#f2c45a']];
  for (let i = 0; i < n; i++) {
    const [c1, c2] = cols[i % cols.length];
    parts.push({ kind: 'petal', x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * 0.8, vx: (Math.random() - 0.5) * 1.5, vy: 1.2 + Math.random() * 2.2, g: 0.01, drag: 0.995, life: 260 + Math.random() * 120, fade: 60, size: 5 + Math.random() * 6, color: c1, color2: c2, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.12, sway: Math.random() * 6 });
  }
  for (let k = 0; k < 4; k++) setTimeout(() => burst(innerWidth * (0.2 + 0.2 * k), innerHeight * (0.3 + 0.15 * (k % 2)), 'gold', 40), k * 220);
  kick();
}

/** Converts a point in an SVG's user units to a screen point. */
export function svgPoint(svg, x, y) {
  const m = svg.getScreenCTM();
  if (!m) return [x, y];
  return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f];
}

/** A soft puff of dust where a piece lands. */
export function dust(x, y) {
  if (reduce) return;
  ensure();
  for (let i = 0; i < 12; i++) {
    const dir = i % 2 ? 1 : -1;
    parts.push({ kind: 'spark', x: x + dir * 6, y, vx: dir * (0.6 + Math.random() * 1.8), vy: -Math.random() * 0.8, g: 0.02, drag: 0.92, life: 18 + Math.random() * 14, fade: 16, size: 1.2 + Math.random() * 1.8, color: 'rgba(255,225,170,.8)', rot: 0, vr: 0 });
  }
  kick();
}

/** Text that rises and fades from a screen point, e.g. "+7" or "Captured!". */
export function floatText(x, y, text, tone = 'gold') {
  const el = document.createElement('div');
  el.className = `float-text ${tone}`;
  el.textContent = text;
  el.style.left = `${x}px`; el.style.top = `${y}px`;
  document.body.append(el);
  setTimeout(() => el.remove(), 1500);
}

/** Big centred banner for key moments: "Your turn", "Check!", "Victory". */
export function banner(text, tone = 'gold', sub = '') {
  document.querySelectorAll('.banner').forEach((b) => b.remove());
  const el = document.createElement('div');
  el.className = `banner ${tone}`;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<span class="banner-rule"></span><b></b>${sub ? '<small></small>' : ''}<span class="banner-rule"></span>`;
  el.querySelector('b').textContent = text;
  if (sub) el.querySelector('small').textContent = sub;
  document.body.append(el);
  setTimeout(() => el.remove(), 1700);
}
