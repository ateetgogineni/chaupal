// Chaupal art: lamp-lit materials (wood, brass, ivory, cloth, stone, chalk) built from SVG
// gradients and lighting filters, plus the pieces and the card / hero scenes.

export const DEFS = `<defs>
<radialGradient id="g-shadow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".6" stop-color="#000" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="g-bevel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
<linearGradient id="g-gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4c2"/><stop offset=".25" stop-color="#f2c45a"/><stop offset=".5" stop-color="#b9821f"/><stop offset=".75" stop-color="#f6d77c"/><stop offset="1" stop-color="#8a5a0a"/></linearGradient>
<linearGradient id="g-gold-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".45" stop-color="#e3aa3c"/><stop offset="1" stop-color="#7d4f08"/></linearGradient>
<radialGradient id="g-cowrie" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#fffdf7"/><stop offset=".35" stop-color="#f6ead2"/><stop offset=".75" stop-color="#d9bc8c"/><stop offset="1" stop-color="#9c7748"/></radialGradient>
<linearGradient id="g-ivory" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".45" stop-color="#f1e3c3"/><stop offset="1" stop-color="#c3a06a"/></linearGradient>
<linearGradient id="g-wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8e4a22"/><stop offset=".5" stop-color="#6a3216"/><stop offset="1" stop-color="#43190a"/></linearGradient>
<linearGradient id="g-rosewood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e2a17"/><stop offset="1" stop-color="#3a110a"/></linearGradient>
<linearGradient id="g-wood-side" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a2410"/><stop offset="1" stop-color="#2a0e05"/></linearGradient>
<radialGradient id="g-tok-a" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#ff9a7a"/><stop offset=".35" stop-color="#d9452f"/><stop offset=".8" stop-color="#8e2016"/><stop offset="1" stop-color="#55100a"/></radialGradient>
<radialGradient id="g-tok-b" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#8fa2ff"/><stop offset=".35" stop-color="#3a4fb0"/><stop offset=".8" stop-color="#1a2462"/><stop offset="1" stop-color="#0b1033"/></radialGradient>
<radialGradient id="g-tok-c" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#9be3b9"/><stop offset=".35" stop-color="#3a9a6a"/><stop offset=".8" stop-color="#1d5a3c"/><stop offset="1" stop-color="#0c2a1b"/></radialGradient>
<radialGradient id="g-tok-d" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#fff0a8"/><stop offset=".35" stop-color="#f2b632"/><stop offset=".8" stop-color="#a86d08"/><stop offset="1" stop-color="#5e3a02"/></radialGradient>
<radialGradient id="g-tok-ivory" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#f7ecd2"/><stop offset=".8" stop-color="#cfb184"/><stop offset="1" stop-color="#8f6d40"/></radialGradient>
<radialGradient id="g-seed" cx="33%" cy="28%" r="75%"><stop offset="0" stop-color="#ffb199"/><stop offset=".3" stop-color="#ef3b24"/><stop offset=".8" stop-color="#9a1309"/><stop offset="1" stop-color="#4d0703"/></radialGradient>
<radialGradient id="g-pit" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="#1a0802"/><stop offset=".7" stop-color="#3e1a08"/><stop offset="1" stop-color="#7a4520"/></radialGradient>
<radialGradient id="g-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".95"/><stop offset=".4" stop-color="#ff9d2e" stop-opacity=".35"/><stop offset="1" stop-color="#ff7a00" stop-opacity="0"/></radialGradient>
<radialGradient id="g-flame" cx="50%" cy="70%" r="60%"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#fff2a8"/><stop offset=".65" stop-color="#ffb02e"/><stop offset="1" stop-color="#ff5a00" stop-opacity=".1"/></radialGradient>
<linearGradient id="g-clay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9773f"/><stop offset=".5" stop-color="#a64a1f"/><stop offset="1" stop-color="#5c230b"/></linearGradient>
<radialGradient id="g-vignette" cx="50%" cy="45%" r="70%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<radialGradient id="g-lamp" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#fff2cf" stop-opacity=".5"/><stop offset="1" stop-color="#fff2cf" stop-opacity="0"/></radialGradient>
<filter id="f-wood" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.004 0.11" numOctaves="4" seed="7" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 .1  0 0 0 0 .03  0 0 0 0 0  2.6 0 0 0 -1.15" result="streak"/>
  <feComposite in="streak" in2="SourceGraphic" operator="in" result="s2"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.5 0.015" numOctaves="2" seed="3" result="fine"/>
  <feColorMatrix in="fine" type="matrix" values="0 0 0 0 1  0 0 0 0 .85  0 0 0 0 .6  .7 0 0 0 -.38" result="sheen"/>
  <feComposite in="sheen" in2="SourceGraphic" operator="in" result="s3"/>
  <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="s2"/><feMergeNode in="s3"/></feMerge>
</filter>
<filter id="f-cloth" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".7 .7" numOctaves="2" seed="4" result="n"/>
  <feDiffuseLighting in="n" surfaceScale="1.4" lighting-color="#ffffff" result="lit"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting>
  <feComposite in="lit" in2="SourceGraphic" operator="arithmetic" k1="1.12" result="mul"/>
  <feComposite in="mul" in2="SourceAlpha" operator="in"/>
</filter>
<filter id="f-paper" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".006" numOctaves="3" seed="9" result="big"/>
  <feColorMatrix in="big" type="matrix" values="0 0 0 0 .55  0 0 0 0 .34  0 0 0 0 .12  0 0 0 -1.3 .62" result="stain"/>
  <feComposite in="stain" in2="SourceGraphic" operator="in" result="st"/>
  <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5" result="fine"/>
  <feDiffuseLighting in="fine" surfaceScale="1" lighting-color="#fff" result="lit"><feDistantLight azimuth="235" elevation="62"/></feDiffuseLighting>
  <feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="st"/></feMerge>
  <feComposite in="lit" in2="m" operator="arithmetic" k1="1.08" result="mul"/>
  <feComposite in="mul" in2="SourceAlpha" operator="in"/>
</filter>
<filter id="f-stone" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="6" seed="11" result="n"/>
  <feDiffuseLighting in="n" surfaceScale="4.5" lighting-color="#f3ead9" result="lit"><feDistantLight azimuth="225" elevation="42"/></feDiffuseLighting>
  <feComposite in="lit" in2="SourceGraphic" operator="arithmetic" k1="1.25" result="mul"/>
  <feComposite in="mul" in2="SourceAlpha" operator="in"/>
</filter>
<filter id="f-chalk" x="-2%" y="-2%" width="104%" height="104%">
  <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="21" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -2.6 1.95" result="holes"/>
  <feComposite in="d" in2="holes" operator="in"/>
</filter>
<filter id="f-metal" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
  <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="b"/>
  <feSpecularLighting in="b" surfaceScale="3.5" specularConstant="1.15" specularExponent="18" lighting-color="#fff4d6" result="spec"><feDistantLight azimuth="225" elevation="38"/></feSpecularLighting>
  <feComposite in="spec" in2="SourceAlpha" operator="in" result="s"/>
  <feComposite in="SourceGraphic" in2="s" operator="arithmetic" k2="1" k3=".9"/>
</filter>
<filter id="f-soft" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000" flood-opacity=".55"/></filter>
<filter id="f-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="f-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<linearGradient id="gl-ivory" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5e4424"/><stop offset=".18" stop-color="#c9ad7e"/><stop offset=".32" stop-color="#fffaf0"/><stop offset=".46" stop-color="#f1e2c0"/><stop offset=".78" stop-color="#b8955f"/><stop offset=".92" stop-color="#d8c095"/><stop offset="1" stop-color="#4a3418"/></linearGradient><linearGradient id="gl-ebony" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#03050f"/><stop offset=".18" stop-color="#1b2560"/><stop offset=".32" stop-color="#7d92f0"/><stop offset=".46" stop-color="#2a3786"/><stop offset=".78" stop-color="#0e1540"/><stop offset=".92" stop-color="#33438f"/><stop offset="1" stop-color="#02030a"/></linearGradient><linearGradient id="gl-a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a0804"/><stop offset=".18" stop-color="#a8281a"/><stop offset=".32" stop-color="#ffb39c"/><stop offset=".46" stop-color="#d9452f"/><stop offset=".78" stop-color="#7a1a10"/><stop offset=".92" stop-color="#c0402c"/><stop offset="1" stop-color="#2a0503"/></linearGradient><linearGradient id="gl-b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#05081c"/><stop offset=".18" stop-color="#26348a"/><stop offset=".32" stop-color="#9fb0ff"/><stop offset=".46" stop-color="#3a4fb0"/><stop offset=".78" stop-color="#141d55"/><stop offset=".92" stop-color="#3d52b5"/><stop offset="1" stop-color="#03050f"/></linearGradient><linearGradient id="gl-c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#06180f"/><stop offset=".18" stop-color="#1d6a45"/><stop offset=".32" stop-color="#b4f0cf"/><stop offset=".46" stop-color="#3a9a6a"/><stop offset=".78" stop-color="#134a30"/><stop offset=".92" stop-color="#3f9c6e"/><stop offset="1" stop-color="#04100a"/></linearGradient><linearGradient id="gl-d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a2c00"/><stop offset=".18" stop-color="#c98a12"/><stop offset=".32" stop-color="#fff1b0"/><stop offset=".46" stop-color="#f2b632"/><stop offset=".78" stop-color="#8a5a08"/><stop offset=".92" stop-color="#e8ab2c"/><stop offset="1" stop-color="#2e1b00"/></linearGradient><linearGradient id="gl-spec" x1="0" y1="0" x2="1" y2="0"><stop offset=".2" stop-color="#fff" stop-opacity="0"/><stop offset=".29" stop-color="#fff" stop-opacity=".75"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".88" stop-color="#fff" stop-opacity="0"/><stop offset=".93" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="gl-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient><filter id="f-cshadow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5"/></filter>
</defs>`;

// ---------------------------------------------------------------- pieces
export const TEAM = {
  a: { fill: 'url(#g-tok-a)', side: '#55100a', ink: '#fff1dc' },
  b: { fill: 'url(#g-tok-b)', side: '#0b1033', ink: '#f6e7c3' },
  c: { fill: 'url(#g-tok-c)', side: '#0c2a1b', ink: '#f4ecd6' },
  d: { fill: 'url(#g-tok-d)', side: '#5e3a02', ink: '#3a2205' },
  ivory: { fill: 'url(#g-tok-ivory)', side: '#7a5a32', ink: '#7a1d12' },
};

/** Glossy, bevelled playing piece with thickness, drawn at the origin. */
export function token(r, team, label = '', fontScale = 1) {
  const t = TEAM[team];
  const f = (n) => (r * n).toFixed(1);
  const engrave = label ? `<text y="${f(0.39)}" text-anchor="middle" font-family="'Rozha One', 'Mukta', serif" font-size="${f(fontScale)}" fill="#000" opacity=".35">${label}</text>
<text y="${f(0.36)}" text-anchor="middle" font-family="'Rozha One', 'Mukta', serif" font-size="${f(fontScale)}" fill="${t.ink}">${label}</text>` : '';
  return `<ellipse cx="${f(0.06)}" cy="${f(0.42)}" rx="${f(1.18)}" ry="${f(0.95)}" fill="url(#g-shadow)"/>
<circle cy="${f(0.16)}" r="${r}" fill="${t.side}"/>
<circle r="${r}" fill="${t.fill}"/>
<circle r="${f(0.9)}" fill="none" stroke="url(#g-bevel)" stroke-width="${f(0.16)}"/>
<circle r="${f(0.7)}" fill="none" stroke="${t.ink}" stroke-opacity=".32" stroke-width="${f(0.035)}"/>
${engrave}
<ellipse cx="${f(-0.22)}" cy="${f(-0.5)}" rx="${f(0.5)}" ry="${f(0.26)}" fill="url(#g-gloss)" opacity=".75"/>
<circle cx="${f(-0.38)}" cy="${f(-0.46)}" r="${f(0.07)}" fill="#fff" opacity=".9"/>`;
}

/** Short cylinder piece for the isometric scenes. */
export function cyl(x, y, r, team, label = '') {
  const t = TEAM[team]; const ry = r * 0.55; const hgt = r * 0.55;
  const side = `M${-r} 0v${hgt.toFixed(1)}a${r} ${ry.toFixed(1)} 0 0 0 ${2 * r} 0v${(-hgt).toFixed(1)}z`;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
<ellipse cy="${(hgt + 2).toFixed(1)}" rx="${(r * 1.5).toFixed(1)}" ry="${(ry * 1.25).toFixed(1)}" fill="url(#g-shadow)"/>
<path d="${side}" fill="${t.side}"/><path d="${side}" fill="url(#g-bevel)" opacity=".35"/>
<ellipse rx="${r}" ry="${ry.toFixed(1)}" fill="${t.fill}"/>
<ellipse rx="${(r * 0.86).toFixed(1)}" ry="${(ry * 0.86).toFixed(1)}" fill="none" stroke="url(#g-bevel)" stroke-width="${(r * 0.12).toFixed(1)}"/>
${label ? `<text y="${(ry * 0.42).toFixed(1)}" text-anchor="middle" font-family="'Rozha One', serif" font-size="${(r * 0.95).toFixed(1)}" fill="${t.ink}" transform="scale(1 .62)">${label}</text>` : ''}
<ellipse cx="${(-r * 0.25).toFixed(1)}" cy="${(-ry * 0.45).toFixed(1)}" rx="${(r * 0.45).toFixed(1)}" ry="${(ry * 0.25).toFixed(1)}" fill="url(#g-gloss)" opacity=".7"/>
</g>`;
}

/** Cowrie shell at the origin. up = mouth (slit) facing up. */
export function cowrie(up = true) {
  const body = `<ellipse cx="2" cy="6" rx="17" ry="21" fill="url(#g-shadow)"/><ellipse rx="13" ry="18" fill="url(#g-cowrie)" stroke="#8a6338" stroke-width="1"/>`;
  const gloss = `<ellipse cx="-4.5" cy="-8" rx="4.5" ry="7" fill="url(#g-gloss)" opacity=".8" transform="rotate(14 -4.5 -8)"/>`;
  if (up) {
    let teeth = '';
    for (const y of [-9, -5.5, -2, 1.5, 5, 8.5]) teeth += `<path d="M-1.6 ${y}h-3.2M1.6 ${y}h3.2"/>`;
    return `${body}<path d="M0-14C4.6-6 4.6 6 0 14C-4.6 6-4.6-6 0-14Z" fill="#3a1f0c"/><g stroke="#fbf1dc" stroke-width="1.5" stroke-linecap="round">${teeth}</g>${gloss}`;
  }
  return `${body}<g fill="#b0834a" opacity=".55"><circle cx="-4" cy="-4" r="2.6"/><circle cx="4" cy="1" r="2.2"/><circle cx="-2" cy="7" r="2.8"/><circle cx="5" cy="10" r="1.7"/><circle cx="3" cy="-10" r="1.4"/></g>${gloss}`;
}

const PASA_PIPS = {
  1: [[0, 0]], 2: [[-14, 0], [14, 0]],
  5: [[-22, -5], [-22, 5], [0, 0], [22, -5], [22, 5]],
  6: [[-22, -5], [-22, 5], [0, -5], [0, 5], [22, -5], [22, 5]],
};
/** Long four-sided ivory pasa with brass caps, horizontal at the origin. */
export function pasa(v) {
  const pips = (PASA_PIPS[v] || []).map(([x, y]) => `<circle cx="${x}" cy="${y + 0.8}" r="3.6" fill="#fff" opacity=".6"/><circle cx="${x}" cy="${y}" r="3.4" fill="#5c1209"/><circle cx="${x}" cy="${y}" r="1.6" fill="#a8281a"/>`).join('');
  return `<ellipse cx="3" cy="11" rx="52" ry="10" fill="url(#g-shadow)"/>
<rect x="-44" y="-12" width="88" height="24" rx="6" fill="url(#g-ivory)" stroke="#8a6338" stroke-width="1"/>
<rect x="-43" y="-11" width="86" height="7" rx="4" fill="url(#g-gloss)" opacity=".7"/>
<rect x="-44" y="-12" width="11" height="24" rx="5" fill="url(#g-gold-v)"/><rect x="33" y="-12" width="11" height="24" rx="5" fill="url(#g-gold-v)"/>
<path d="M-33-12v24M33-12v24" stroke="#6a4006" stroke-width="1.2"/><path d="M-41-9h5M36-9h5" stroke="#fff6cf" stroke-width="1.5" stroke-linecap="round"/>${pips}`;
}

const D6 = { 1: [[0, 0]], 2: [[-9, -9], [9, 9]], 3: [[-9, -9], [0, 0], [9, 9]], 4: [[-9, -9], [9, -9], [-9, 9], [9, 9]], 5: [[-9, -9], [9, -9], [0, 0], [-9, 9], [9, 9]], 6: [[-9, -10], [9, -10], [-9, 0], [9, 0], [-9, 10], [9, 10]] };
/** Carved rosewood die with inlaid ivory pips. */
export function woodDie(v) {
  const pips = (D6[v] || []).map(([x, y]) => `<circle cx="${x}" cy="${y + 0.9}" r="4" fill="#1d0702"/><circle cx="${x}" cy="${y}" r="3.6" fill="url(#g-ivory)"/>`).join('');
  return `<ellipse cx="3" cy="22" rx="27" ry="8" fill="url(#g-shadow)"/>
<rect x="-21" y="-17" width="42" height="42" rx="10" fill="#2a0e05"/>
<rect x="-21" y="-21" width="42" height="42" rx="10" fill="url(#g-rosewood)"/>
<rect x="-21" y="-21" width="42" height="42" rx="10" fill="none" stroke="url(#g-bevel)" stroke-width="3"/>
<rect x="-17" y="-19" width="34" height="10" rx="5" fill="url(#g-gloss)" opacity=".35"/>${pips}`;
}

/** Glossy red manjadi seed. */
export function seed(r = 6) {
  return `<ellipse cx="${(r * 0.2).toFixed(1)}" cy="${(r * 0.55).toFixed(1)}" rx="${(r * 1.1).toFixed(1)}" ry="${(r * 0.6).toFixed(1)}" fill="#000" opacity=".35"/><circle r="${r}" fill="url(#g-seed)"/><ellipse cx="${(-r * 0.3).toFixed(1)}" cy="${(-r * 0.38).toFixed(1)}" rx="${(r * 0.38).toFixed(1)}" ry="${(r * 0.26).toFixed(1)}" fill="#fff" opacity=".85"/>`;
}

export function tiger(r = 26) {
  const k = r / 26;
  return `<g transform="scale(${k.toFixed(3)})">
<ellipse cx="2" cy="12" rx="33" ry="26" fill="url(#g-shadow)"/>
<circle cx="-17" cy="-18" r="9" fill="#d96a12" stroke="#3a1804" stroke-width="1.6"/><circle cx="17" cy="-18" r="9" fill="#d96a12" stroke="#3a1804" stroke-width="1.6"/>
<circle cx="-17" cy="-18" r="4.5" fill="#f8d1a2"/><circle cx="17" cy="-18" r="4.5" fill="#f8d1a2"/>
<circle r="25" fill="url(#g-tok-d)"/><circle r="25" fill="#e8741a" opacity=".55"/>
<circle r="23" fill="none" stroke="url(#g-bevel)" stroke-width="3.5"/>
<g fill="#1f0d03"><path d="M-3-24q3 6 0 11q3-5 6-11z"/><path d="M-13-20q6 4 5 10q-3-5-9-6z"/><path d="M13-20q-6 4-5 10q3-5 9-6z"/><path d="M-25-2q8 0 10 4q-6-1-10 1z"/><path d="M25-2q-8 0-10 4q6-1 10 1z"/><path d="M-24 8q7-1 9 3q-6-1-9 0z"/><path d="M24 8q-7-1-9 3q6-1 9 0z"/></g>
<ellipse cy="9" rx="13" ry="10" fill="#fff5e6"/>
<ellipse cx="-9" cy="-4" rx="4" ry="4.4" fill="#ffe14a" stroke="#1f0d03" stroke-width="1.3"/><ellipse cx="9" cy="-4" rx="4" ry="4.4" fill="#ffe14a" stroke="#1f0d03" stroke-width="1.3"/>
<ellipse cx="-9" cy="-4" rx="1.3" ry="3.2" fill="#1f0d03"/><ellipse cx="9" cy="-4" rx="1.3" ry="3.2" fill="#1f0d03"/><circle cx="-10" cy="-6" r="1" fill="#fff"/><circle cx="8" cy="-6" r="1" fill="#fff"/>
<path d="M-4 4h8l-4 4.5z" fill="#3a1408"/><path d="M0 8.5v3M0 11.5q-4 3-7 0M0 11.5q4 3 7 0" stroke="#3a1408" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<ellipse cx="-8" cy="-15" rx="9" ry="4.5" fill="url(#g-gloss)" opacity=".5"/>
</g>`;
}

export function goat(r = 22) {
  const k = r / 22;
  return `<g transform="scale(${k.toFixed(3)})">
<ellipse cx="2" cy="10" rx="28" ry="22" fill="url(#g-shadow)"/>
<path d="M-8-16q-7-15 4-19q-7 6-1 17z" fill="#7d6648" stroke="#3a2a16" stroke-width="1.2"/><path d="M8-16q7-15-4-19q7 6 1 17z" fill="#7d6648" stroke="#3a2a16" stroke-width="1.2"/>
<ellipse cx="-20" cy="-4" rx="9" ry="4.5" fill="#efe3cb" stroke="#6a5436" stroke-width="1.3" transform="rotate(20 -20 -4)"/><ellipse cx="20" cy="-4" rx="9" ry="4.5" fill="#efe3cb" stroke="#6a5436" stroke-width="1.3" transform="rotate(-20 20 -4)"/>
<circle r="21" fill="url(#g-tok-ivory)"/><circle r="19.5" fill="none" stroke="url(#g-bevel)" stroke-width="3"/>
<ellipse cy="9" rx="10" ry="8.5" fill="#e6d3ad"/>
<ellipse cx="-7.5" cy="-4" rx="3.2" ry="3.6" fill="#2a1c0c"/><ellipse cx="7.5" cy="-4" rx="3.2" ry="3.6" fill="#2a1c0c"/><circle cx="-6.6" cy="-5.2" r="1.1" fill="#fff"/><circle cx="8.4" cy="-5.2" r="1.1" fill="#fff"/>
<path d="M-3 7q3 3 6 0" stroke="#5a4630" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="-2.5" cy="5" rx="1.2" ry=".8" fill="#5a4630"/><ellipse cx="2.5" cy="5" rx="1.2" ry=".8" fill="#5a4630"/>
<path d="M-3 17q3 6 6 0" fill="#e6d3ad" stroke="#6a5436" stroke-width="1"/>
<ellipse cx="-6" cy="-13" rx="8" ry="4" fill="url(#g-gloss)" opacity=".55"/>
</g>`;
}

/** Marigold flower. hue 1 gives the yellow variety. */
export function marigold(r = 14, hue = 0) {
  const outer = hue ? '#f6c12a' : '#f08a12';
  const inner = hue ? '#ffdf5e' : '#f9a925';
  let p = '';
  for (let ring = 0; ring < 3; ring++) {
    const rr = r * (1 - ring * 0.28), n = 12 - ring * 2;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + ring * 0.3;
      const cx = (Math.cos(a) * rr * 0.55).toFixed(1), cy = (Math.sin(a) * rr * 0.55).toFixed(1);
      p += `<ellipse cx="${cx}" cy="${cy}" rx="${(rr * 0.42).toFixed(1)}" ry="${(rr * 0.3).toFixed(1)}" transform="rotate(${(a * 180 / Math.PI).toFixed(0)} ${cx} ${cy})" fill="${ring === 2 ? inner : outer}" stroke="#a84300" stroke-width=".5" stroke-opacity=".55"/>`;
    }
  }
  return `<ellipse cx="2" cy="${(r * 0.5).toFixed(1)}" rx="${(r * 1.1).toFixed(1)}" ry="${(r * 0.55).toFixed(1)}" fill="url(#g-shadow)"/>${p}<circle r="${(r * 0.18).toFixed(1)}" fill="#c25a00"/><ellipse cx="${(-r * 0.3).toFixed(1)}" cy="${(-r * 0.35).toFixed(1)}" rx="${(r * 0.4).toFixed(1)}" ry="${(r * 0.22).toFixed(1)}" fill="#fff" opacity=".22"/>`;
}

/** Clay oil lamp (diya) with a flickering flame and a pool of light. */
export function diya(scale = 1) {
  return `<g transform="scale(${scale})">
<ellipse cx="20" cy="-30" rx="90" ry="90" fill="url(#g-glow)" class="flame-glow"/>
<ellipse cx="0" cy="18" rx="48" ry="11" fill="url(#g-shadow)"/>
<path d="M-40 0q4 18 40 18q36 0 40-18q-8 4-40 4q-32 0-40-4z" fill="url(#g-clay)"/>
<ellipse cx="0" cy="0" rx="40" ry="7" fill="#7a3210"/><ellipse cx="0" cy="0" rx="34" ry="5" fill="#2a0e04"/><ellipse cx="-4" cy="0" rx="26" ry="3" fill="#c98a3a" opacity=".45"/>
<path d="M-40 0q4 18 40 18q36 0 40-18" fill="none" stroke="#f0a060" stroke-opacity=".55" stroke-width="1.5"/>
<path d="M-28 8q28 10 56 0" stroke="#f6c78a" stroke-width="1.6" fill="none" stroke-dasharray="2 4" opacity=".6"/>
<path d="M30-2q14-4 18-2q-6 5-18 6z" fill="url(#g-clay)"/>
<g transform="translate(42 -4)"><g class="flame"><path d="M0 0c-10-8-9-22 0-38c9 16 10 30 0 38z" fill="url(#g-flame)"/><path d="M0-2c-4-4-4-11 0-18c4 7 4 14 0 18z" fill="#fff"/></g></g>
</g>`;
}

// ---------------------------------------------------------------- scene helpers
function iso(cx, cy, k, sq = 0.56) {
  const a = k * Math.SQRT1_2;
  return (x, y) => [cx + (x - y) * a, cy + (x + y) * a * sq];
}
const pts = (P, list) => list.map(([x, y]) => P(x, y).map((n) => n.toFixed(1)).join(',')).join(' ');
const ARM = [['#1f5a3e', '#2a7350'], ['#9a2a1f', '#b8392a'], ['#1d2a6e', '#2c3d94'], ['#c98a12', '#e2a52a']];

function crossCloth(P) {
  const N = 19, arm = 8, o = N / 2;
  const outline = [[arm - o, -o], [arm + 3 - o, -o], [arm + 3 - o, arm - o], [o, arm - o], [o, arm + 3 - o], [arm + 3 - o, arm + 3 - o], [arm + 3 - o, o], [arm - o, o], [arm - o, arm + 3 - o], [-o, arm + 3 - o], [-o, arm - o], [arm - o, arm - o]];
  const inside = (rr, cc) => rr >= 0 && rr < N && cc >= 0 && cc < N && ((cc >= arm && cc < arm + 3) || (rr >= arm && rr < arm + 3));
  const xy = (x, y) => P(x, y).map((n) => n.toFixed(1)).join(' ');
  let out = `<polygon points="${pts(P, outline)}" fill="#000" opacity=".55" filter="url(#f-blur)" transform="translate(4 12)"/>`;
  let cells = '';
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const inV = c >= arm && c < arm + 3, inH = r >= arm && r < arm + 3;
    if (!(inV || inH) || (inV && inH)) continue;
    const pal = r < arm ? ARM[0] : r >= arm + 3 ? ARM[1] : c < arm ? ARM[2] : ARM[3];
    const mid = (inV && c === arm + 1) || (inH && r === arm + 1);
    cells += `<polygon points="${pts(P, [[c - o, r - o], [c + 1 - o, r - o], [c + 1 - o, r + 1 - o], [c - o, r + 1 - o]])}" fill="${mid ? pal[1] : pal[0]}"/>`;
  }
  out += `<g filter="url(#f-cloth)">${cells}<polygon points="${pts(P, [[arm - o, arm - o], [arm + 3 - o, arm - o], [arm + 3 - o, arm + 3 - o], [arm - o, arm + 3 - o]])}" fill="#efdcb2"/></g>`;
  let grid = '';
  for (let r = 0; r <= N; r++) for (let c = 0; c < N; c++) if (inside(r, c) || inside(r - 1, c)) grid += `M${xy(c - o, r - o)}L${xy(c + 1 - o, r - o)}`;
  for (let c = 0; c <= N; c++) for (let r = 0; r < N; r++) if (inside(r, c) || inside(r, c - 1)) grid += `M${xy(c - o, r - o)}L${xy(c - o, r + 1 - o)}`;
  out += `<path d="${grid}" stroke="#f3cf73" stroke-width="1" opacity=".7" fill="none"/>`;
  out += `<polygon points="${pts(P, outline)}" fill="none" stroke="url(#g-gold)" stroke-width="2.6" filter="url(#f-metal)"/>`;
  const [cx, cy] = P(0, 0);
  const s = Math.abs(P(1, 0)[0] - P(0, 0)[0]);
  out += `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(1 .56)">${[...Array(8)].map((_, i) => `<path d="M0-${(s * 1.45).toFixed(1)}q${(s * 0.35).toFixed(1)} ${(s * 0.65).toFixed(1)} 0 ${(s * 1.1).toFixed(1)}q-${(s * 0.35).toFixed(1)}-${(s * 0.45).toFixed(1)} 0-${(s * 1.1).toFixed(1)}z" fill="#a8281a" transform="rotate(${i * 45})"/>`).join('')}<circle r="${(s * 0.35).toFixed(1)}" fill="url(#g-gold)"/></g>`;
  for (const [r, c] of [[3, 8], [3, 10], [15, 8], [15, 10], [8, 3], [10, 3], [8, 15], [10, 15]]) {
    const [x, y] = P(c + 0.5 - o, r + 0.5 - o);
    out += `<path d="M${(x - s * 0.5).toFixed(1)} ${(y - s * 0.28).toFixed(1)}l${s.toFixed(1)} ${(s * 0.56).toFixed(1)}M${(x + s * 0.5).toFixed(1)} ${(y - s * 0.28).toFixed(1)}l${(-s).toFixed(1)} ${(s * 0.56).toFixed(1)}" stroke="#ffe7a6" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  return out;
}

function backdrop(w, h, base, glowColor) {
  return `<rect width="${w}" height="${h}" fill="${base}"/>
<ellipse cx="${w / 2}" cy="${h * 0.42}" rx="${w * 0.5}" ry="${h * 0.55}" fill="${glowColor}" opacity=".55" filter="url(#f-blur)"/>
<rect width="${w}" height="${h}" fill="url(#g-vignette)"/>`;
}
function frame(content, w = 400, h = 250) {
  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${DEFS}${content}</svg>`;
}

export function ladder(x0, y0, x1, y1, half = 14) {
  const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), px = -dy / len * half, py = dx / len * half;
  const rails = `M${(x0 + px).toFixed(1)} ${(y0 + py).toFixed(1)}L${(x1 + px).toFixed(1)} ${(y1 + py).toFixed(1)}M${(x0 - px).toFixed(1)} ${(y0 - py).toFixed(1)}L${(x1 - px).toFixed(1)} ${(y1 - py).toFixed(1)}`;
  let s = `<g stroke-linecap="round"><path d="${rails}" stroke="#000" stroke-width="${(half * 0.7).toFixed(1)}" opacity=".4" filter="url(#f-blur)" transform="translate(4 7)"/>`;
  const rungs = Math.max(3, Math.floor(len / (half * 2)));
  for (let i = 1; i < rungs; i++) { const t = i / rungs; s += `<path d="M${(x0 + dx * t + px).toFixed(1)} ${(y0 + dy * t + py).toFixed(1)}L${(x0 + dx * t - px).toFixed(1)} ${(y0 + dy * t - py).toFixed(1)}" stroke="url(#g-gold-v)" stroke-width="${(half * 0.32).toFixed(1)}"/>`; }
  s += `<path d="${rails}" stroke="url(#g-gold)" stroke-width="${(half * 0.42).toFixed(1)}" filter="url(#f-metal)"/></g>`;
  return s;
}

/** A patterned, glossy snake following a smooth curve through the points (head first). */
export function snake(points, [outline, body, spot], width = 13) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i];
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    d += i === 1 ? `L${mx.toFixed(1)} ${my.toFixed(1)}` : `Q${x0.toFixed(1)} ${y0.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = points[points.length - 1];
  d += `L${last[0]} ${last[1]}`;
  const [hx, hy] = points[0], [nx, ny] = points[1];
  const ang = Math.atan2(ny - hy, nx - hx) * 180 / Math.PI + 180;
  const w = width, f = (n) => (w * n).toFixed(1);
  return `<path d="${d}" stroke="#000" stroke-width="${f(1.3)}" fill="none" stroke-linecap="round" opacity=".45" filter="url(#f-blur)" transform="translate(4 8)"/>
<path d="${d}" stroke="${outline}" stroke-width="${f(1.25)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${d}" stroke="${body}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${d}" stroke="#000" stroke-width="${f(0.35)}" fill="none" stroke-linecap="round" opacity=".2" transform="translate(${f(0.12)} ${f(0.18)})"/>
<path d="${d}" stroke="${spot}" stroke-width="${f(0.45)}" fill="none" stroke-dasharray="${f(0.3)} ${f(0.75)}" stroke-linecap="round" class="slither"/>
<path d="${d}" stroke="#fff" stroke-width="${f(0.16)}" fill="none" stroke-linecap="round" opacity=".35" transform="translate(${f(-0.12)} ${f(-0.2)})"/>
<g transform="translate(${hx} ${hy}) rotate(${ang.toFixed(1)})">
<path d="M${f(-1.5)} 0l${f(-0.7)} ${f(-0.35)}m${f(0.7)} ${f(0.35)}l${f(-0.7)} ${f(0.35)}" stroke="#d6261a" stroke-width="${f(0.14)}" stroke-linecap="round" class="tongue"/>
<ellipse rx="${f(1.05)}" ry="${f(0.78)}" fill="${outline}"/><ellipse rx="${f(0.92)}" ry="${f(0.66)}" fill="${body}"/>
<ellipse cx="${f(-0.2)}" cy="${f(-0.25)}" rx="${f(0.5)}" ry="${f(0.2)}" fill="#fff" opacity=".35"/>
<circle cx="${f(-0.42)}" cy="${f(-0.36)}" r="${f(0.2)}" fill="#ffe14a"/><circle cx="${f(-0.42)}" cy="${f(0.36)}" r="${f(0.2)}" fill="#ffe14a"/>
<ellipse cx="${f(-0.45)}" cy="${f(-0.36)}" rx="${f(0.06)}" ry="${f(0.16)}" fill="#000"/><ellipse cx="${f(-0.45)}" cy="${f(0.36)}" rx="${f(0.06)}" ry="${f(0.16)}" fill="#000"/>
</g>`;
}

/** Point layout for the 23-point Aadu Puli Aattam board, fitted to w × h with padding. */
export function aaduPuliLayout(w, h, pad) {
  const apex = [w / 2, pad];
  const bottomY = h - pad;
  const spread = (w - pad * 2) * 0.86;
  const bottoms = [-0.5, -1 / 6, 1 / 6, 0.5].map((f) => w / 2 + f * spread);
  const points = [apex];
  [0.36, 0.6, 0.82].forEach((f) => {
    const y = pad + (bottomY - pad) * f;
    points.push([pad, y]);
    bottoms.forEach((bx) => points.push([w / 2 + (bx - w / 2) * f, y]));
    points.push([w - pad, y]);
  });
  bottoms.forEach((bx) => points.push([bx, bottomY]));
  return points;
}
export const AADU_LINES = [
  [0, 2, 8, 14, 19], [0, 3, 9, 15, 20], [0, 4, 10, 16, 21], [0, 5, 11, 17, 22],
  [1, 2, 3, 4, 5, 6], [7, 8, 9, 10, 11, 12], [13, 14, 15, 16, 17, 18], [19, 20, 21, 22],
  [1, 7, 13], [6, 12, 18],
];
function boardLines(w, h, pad) {
  const points = aaduPuliLayout(w, h, pad);
  const lines = AADU_LINES.map((l) => `<polyline points="${l.map((i) => points[i].map((n) => n.toFixed(1)).join(',')).join(' ')}"/>`).join('');
  return { points, lines };
}

// ---------------------------------------------------------------- card scenes
const CARD = {
  chaturanga() {
    const P = iso(200, 80, 20);
    const L = (x, y) => P(x, y).map((n) => n.toFixed(1)).join(',');
    const dn = (x, y) => `${P(x, y)[0].toFixed(1)},${(P(x, y)[1] + 14).toFixed(1)}`;
    let s = backdrop(400, 250, '#0d1230', '#3a4fb0');
    s += `<polygon points="${L(4.4, -4.4)} ${L(4.4, 4.4)} ${L(-4.4, 4.4)} ${dn(-4.4, 4.4)} ${dn(4.4, 4.4)} ${dn(4.4, -4.4)}" fill="url(#g-wood-side)"/>`;
    s += `<polygon points="${pts(P, [[-4.4, -4.4], [4.4, -4.4], [4.4, 4.4], [-4.4, 4.4]])}" fill="url(#g-rosewood)" filter="url(#f-wood)"/>`;
    s += `<polygon points="${pts(P, [[-4, -4], [4, -4], [4, 4], [-4, 4]])}" fill="#f1e2bf" filter="url(#f-cloth)"/>`;
    let g = '';
    for (let i = -3; i <= 3; i++) g += `M${L(i, -4)}L${L(i, 4)}M${L(-4, i)}L${L(4, i)}`;
    s += `<path d="${g.replace(/,/g, ' ')}" stroke="#a8281a" stroke-width="1.1" fill="none"/>`;
    s += `<polygon points="${pts(P, [[-4, -4], [4, -4], [4, 4], [-4, 4]])}" fill="none" stroke="url(#g-gold)" stroke-width="2.5" filter="url(#f-metal)"/>`;
    const pieces = [
      [-3.5, -3.5, 'b', 'र'], [-0.5, -3.5, 'b', 'रा'], [0.5, -2.5, 'b', 'मं'], [-2.5, -1.5, 'b', 'प'], [2.5, -2.5, 'b', 'अ'], [-1.5, -2.5, 'b', 'प'],
      [-1.5, 0.5, 'ivory', 'ग'], [1.5, 0.5, 'ivory', 'अ'], [0.5, 3.5, 'ivory', 'रा'], [2.5, 2.5, 'ivory', 'प'], [-2.5, 2.5, 'ivory', 'प'], [3.5, 3.5, 'ivory', 'र'],
    ].map(([x, y, t, l]) => ({ p: P(x, y), t, l })).sort((a, b) => a.p[1] - b.p[1]);
    const KIND = { 'र': 'R', 'रा': 'K', 'मं': 'M', 'प': 'P', 'अ': 'A', 'ग': 'G' };
    for (const q of pieces) s += `<g transform="translate(${q.p[0].toFixed(1)} ${(q.p[1] + 3).toFixed(1)})">${piece3d(KIND[q.l], q.t === 'b' ? 'ebony' : 'ivory', 0.3)}</g>`;
    return frame(s);
  },
  gyanchaupar() {
    let s = backdrop(400, 250, '#2a0a08', '#b8392a');
    s += `<g transform="translate(70 28) rotate(-5)"><rect width="262" height="186" rx="4" fill="#000" opacity=".6" filter="url(#f-blur)" transform="translate(6 14)"/>
<rect width="262" height="186" rx="4" fill="#f3e2bd" filter="url(#f-paper)"/>`;
    const cw = 236 / 7, ch = 160 / 4;
    const tints = ['#f6e7c6', '#ead2a4', '#e3c79a', '#f1dcb2'];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) s += `<rect x="${(13 + c * cw).toFixed(1)}" y="${13 + r * ch}" width="${cw.toFixed(1)}" height="${ch}" fill="${tints[(r * 3 + c) % 4]}" stroke="#a8812f" stroke-width=".6" opacity=".8"/>`;
    s += `<rect x="5" y="5" width="252" height="176" fill="none" stroke="url(#g-gold)" stroke-width="5" filter="url(#f-metal)"/>`;
    s += ladder(52, 168, 112, 30, 12);
    s += snake([[226, 34], [262, 78], [160, 92], [200, 132], [236, 164], [176, 174]], ['#0c2a1b', '#2a8a5a', '#f2c45a']);
    s += `</g><g transform="translate(344 200) rotate(-12)">${woodDie(5)}</g><g transform="translate(48 210)">${marigold(13)}</g><g transform="translate(372 46)">${marigold(9, 1)}</g>`;
    return frame(s);
  },
  chausar() {
    const P = iso(200, 92, 15, 0.52);
    let s = backdrop(400, 250, '#2a1602', '#c98a12');
    s += crossCloth(P);
    s += `<g transform="translate(86 204) rotate(-14)">${pasa(6)}</g><g transform="translate(206 222) rotate(8)">${pasa(2)}</g><g transform="translate(318 198) rotate(-24)">${pasa(5)}</g>`;
    for (const [x, y, t] of [[-0.5, -6.5, 'd'], [5.5, -0.5, 'c'], [-5.5, 0.5, 'a'], [0.5, 5.5, 'b']]) { const p = P(x, y); s += `<g transform="translate(${p[0].toFixed(1)} ${(p[1] + 2).toFixed(1)})">${piece3d('pawn', t, 0.32)}</g>`; }
    return frame(s);
  },
  ashtachamma() {
    let s = `<rect width="400" height="250" fill="#5b5249" filter="url(#f-stone)"/><ellipse cx="200" cy="110" rx="230" ry="150" fill="url(#g-lamp)"/><rect width="400" height="250" fill="url(#g-vignette)"/>`;
    s += `<g transform="translate(200 104) scale(1 .56) rotate(45)" filter="url(#f-chalk)" stroke="#fbf6ea" stroke-linecap="round" fill="none"><rect x="-84" y="-84" width="168" height="168" stroke-width="5"/>`;
    for (let i = 1; i < 5; i++) s += `<path d="M${(-84 + i * 33.6).toFixed(1)} -84v168M-84 ${(-84 + i * 33.6).toFixed(1)}h168" stroke-width="3.6"/>`;
    for (const [c, r] of [[2, 0], [0, 2], [4, 2], [2, 4], [2, 2]]) { const x = -84 + c * 33.6 + 16.8, y = -84 + r * 33.6 + 16.8; s += `<path d="M${(x - 11).toFixed(1)} ${(y - 11).toFixed(1)}L${(x + 11).toFixed(1)} ${(y + 11).toFixed(1)}M${(x + 11).toFixed(1)} ${(y - 11).toFixed(1)}L${(x - 11).toFixed(1)} ${(y + 11).toFixed(1)}" stroke-width="3.6"/>`; }
    s += `</g>`;
    for (const [x, y, up, r] of [[100, 200, true, -30], [150, 218, false, 15], [254, 212, true, 70], [304, 192, true, 24]]) s += `<g transform="translate(${x} ${y}) rotate(${r}) scale(1.1)">${cowrie(up)}</g>`;
    for (const [x, y, t] of [[200, 58, 'a'], [262, 104, 'b'], [148, 130, 'd']]) s += `<g transform="translate(${x} ${y})">${piece3d('pawn', t, 0.4)}</g>`;
    s += `<g transform="translate(40 50)">${marigold(14)}</g><g transform="translate(362 120)">${marigold(11, 1)}</g>`;
    return frame(s);
  },
  pallanguzhi() {
    let s = backdrop(400, 250, '#1e0a16', '#8a2a5a');
    const hull = 'M-180 0c0-36 26-58 62-60h236c36 2 62 24 62 60s-26 58-62 60h-236c-36-2-62-24-62-60z';
    s += `<g transform="translate(200 122)"><path d="${hull}" fill="#000" opacity=".6" filter="url(#f-blur)" transform="translate(4 16)"/>
<path d="${hull}" fill="url(#g-wood-side)" transform="translate(0 7)"/><path d="${hull}" fill="url(#g-wood)" filter="url(#f-wood)"/>
<path d="M-170 0c0-30 22-50 54-52h232c32 2 54 22 54 52" fill="none" stroke="#ffd9a8" stroke-opacity=".3" stroke-width="2"/>`;
    for (const x of [-160, 160]) s += `<circle cx="${x}" cy="0" r="11" fill="url(#g-gold)" filter="url(#f-metal)"/>`;
    const counts = [3, 5, 2, 6, 4, 5, 1, 4, 6, 3, 5, 2, 6, 4];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 7; c++) {
      const x = -126 + c * 42, y = r ? 24 : -24;
      s += `<ellipse cx="${x}" cy="${y}" rx="17" ry="15" fill="url(#g-pit)"/><path d="M${x - 17} ${y}a17 15 0 0 0 34 0" fill="none" stroke="#ffcf9a" stroke-opacity=".35" stroke-width="1.5"/>`;
      const n = counts[r * 7 + c];
      for (let i = 0; i < n; i++) { const a = i * 2.4 + c, rr = 2 + (i % 3) * 3.5; s += `<g transform="translate(${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr * 0.75).toFixed(1)})">${seed(4.4)}</g>`; }
    }
    s += `</g>`;
    for (const [x, y] of [[50, 222], [68, 232], [330, 228], [348, 214], [364, 232]]) s += `<g transform="translate(${x} ${y})">${seed(5.5)}</g>`;
    s += `<g transform="translate(34 40)">${marigold(12)}</g>`;
    return frame(s);
  },
  aadupuli() {
    let s = `<rect width="400" height="250" fill="#2a1a0c"/><ellipse cx="200" cy="120" rx="220" ry="150" fill="#c06a1a" opacity=".4" filter="url(#f-blur)"/>`;
    s += `<g transform="translate(36 16)"><rect width="328" height="220" rx="18" fill="#000" opacity=".55" filter="url(#f-blur)" transform="translate(5 12)"/><rect width="328" height="220" rx="18" fill="#9a8f80" filter="url(#f-stone)"/>`;
    const L = boardLines(328, 220, 30);
    s += `<g stroke="#2c261e" stroke-width="5" stroke-linecap="round" fill="none" opacity=".9">${L.lines}</g><g stroke="#e9e1d2" stroke-width="1.2" stroke-linecap="round" fill="none" transform="translate(-1.4 -1.6)" opacity=".75">${L.lines}</g>`;
    for (const [x, y] of L.points) s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#2c261e"/>`;
    const pt = L.points;
    s += `<g transform="translate(${pt[0][0]} ${pt[0][1]})">${tiger(17)}</g><g transform="translate(${pt[9][0].toFixed(1)} ${pt[9][1].toFixed(1)})">${tiger(17)}</g>`;
    for (const i of [8, 15, 10, 20, 14]) s += `<g transform="translate(${pt[i][0].toFixed(1)} ${pt[i][1].toFixed(1)})">${goat(14)}</g>`;
    s += `</g><rect width="400" height="250" fill="url(#g-vignette)"/>`;
    return frame(s);
  },
};

export function cardArt(id) { return CARD[id](); }

/** The lamp-lit hero scene. */
export function heroArt() {
  const P = iso(300, 176, 30, 0.54);
  let s = `<svg viewBox="0 0 600 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A Chausar cloth lit by two oil lamps, with long dice, cowrie shells, pieces and marigolds">${DEFS}`;
  s += `<ellipse cx="300" cy="230" rx="300" ry="200" fill="url(#g-glow)" opacity=".4"/>`;
  s += `<g class="hero-cloth">${crossCloth(P)}`;
  const tk = [[-6.5, 0.5, 'a'], [-4.5, -0.5, 'a'], [0.5, 6.5, 'b'], [6.5, -0.5, 'c'], [-0.5, -5.5, 'd'], [0.5, -7.5, 'd']]
    .map(([x, y, t]) => ({ p: P(x, y), t })).sort((a, b) => a.p[1] - b.p[1]);
  for (const q of tk) s += `<g transform="translate(${q.p[0].toFixed(1)} ${(q.p[1] + 3).toFixed(1)})">${piece3d('pawn', q.t, 0.5)}</g>`;
  s += `</g>`;
  s += `<g class="float f1"><g transform="translate(140 380) rotate(-12) scale(1.3)">${pasa(6)}</g></g>`;
  s += `<g class="float f2"><g transform="translate(305 412) rotate(6) scale(1.3)">${pasa(5)}</g></g>`;
  s += `<g class="float f3"><g transform="translate(470 372) rotate(-28) scale(1.3)">${pasa(2)}</g></g>`;
  for (const [x, y, up, r] of [[60, 318, true, -20], [92, 350, false, 30], [552, 312, true, 40], [528, 432, false, -10], [404, 434, true, 75], [212, 440, false, 50]]) {
    s += `<g transform="translate(${x} ${y}) rotate(${r})">${cowrie(up)}</g>`;
  }
  s += `<g transform="translate(40 214)">${diya(0.9)}</g><g transform="translate(556 200)">${diya(0.8)}</g>`;
  for (const [x, y, r, h] of [[112, 262, 16, 0], [494, 270, 14, 1], [36, 424, 18, 1], [578, 404, 15, 0], [250, 66, 10, 1]]) s += `<g transform="translate(${x} ${y})">${marigold(r, h)}</g>`;
  return s + '</svg>';
}

export const MARK = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="mk-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#e3aa3c"/><stop offset="1" stop-color="#8a5a0a"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#1a1230"/><path d="M25 6h14v19h19v14H39v19H25V39H6V25h19z" fill="none" stroke="url(#mk-g)" stroke-width="3.5" stroke-linejoin="round"/><rect x="27" y="27" width="10" height="10" rx="2" fill="#d9452f"/></svg>`;


// ---------------------------------------------------------------- standing 3D pieces
// Lathe-turned pieces seen from slightly above. Drawn with the base centre at (0, 0); the piece rises
// upward (negative y). Each has a soft contact shadow that stays put while the body (.pc) can lift or hop.
const PC_TEAM = {
  ivory: { lathe: 'url(#gl-ivory)', top: 'url(#g-tok-ivory)', edge: '#5e4424', eye: '#3a2208' },
  ebony: { lathe: 'url(#gl-ebony)', top: 'url(#g-tok-b)', edge: '#02030a', eye: '#f2c45a' },
  a: { lathe: 'url(#gl-a)', top: 'url(#g-tok-a)', edge: '#2a0503', eye: '#fff' },
  b: { lathe: 'url(#gl-b)', top: 'url(#g-tok-b)', edge: '#03050f', eye: '#fff' },
  c: { lathe: 'url(#gl-c)', top: 'url(#g-tok-c)', edge: '#04100a', eye: '#fff' },
  d: { lathe: 'url(#gl-d)', top: 'url(#g-tok-d)', edge: '#2e1b00', eye: '#3a2205' },
};

function turned(d, T, extra = '') {
  return `<path d="${d}" fill="${T.lathe}" stroke="${T.edge}" stroke-width="1.2" stroke-linejoin="round"${extra}/><path d="${d}" fill="url(#gl-spec)"/><path d="${d}" fill="url(#gl-shade)"/>`;
}
function base(T, r = 30, h = 9) {
  const side = `M${-r} ${-h}v${h}a${r} ${r * 0.34} 0 0 0 ${2 * r} 0v${-h}z`;
  return `<path d="${side}" fill="${T.lathe}" stroke="${T.edge}" stroke-width="1.2"/><path d="${side}" fill="url(#gl-spec)"/>
<ellipse cy="${-h}" rx="${r}" ry="${(r * 0.34).toFixed(1)}" fill="${T.top}" stroke="${T.edge}" stroke-width="1.2"/>
<ellipse cy="${-h}" rx="${(r * 0.8).toFixed(1)}" ry="${(r * 0.26).toFixed(1)}" fill="none" stroke="url(#g-gold)" stroke-width="1.6" opacity=".85"/>`;
}
const collar = (T, y, r) => `<ellipse cy="${y}" rx="${r}" ry="${(r * 0.33).toFixed(1)}" fill="${T.top}" stroke="${T.edge}" stroke-width="1.1"/><ellipse cy="${y + 1}" rx="${r - 1}" ry="${(r * 0.28).toFixed(1)}" fill="none" stroke="url(#g-gold)" stroke-width="1.4"/>`;
const ball = (T, y, r) => `<circle cy="${y}" r="${r}" fill="${T.top}" stroke="${T.edge}" stroke-width="1.1"/><ellipse cx="${(-r * 0.35).toFixed(1)}" cy="${(y - r * 0.4).toFixed(1)}" rx="${(r * 0.38).toFixed(1)}" ry="${(r * 0.24).toFixed(1)}" fill="#fff" opacity=".75"/>`;
const shadowOf = (w = 36) => `<ellipse cx="6" cy="3" rx="${w}" ry="${(w * 0.36).toFixed(1)}" fill="#000" opacity=".55" filter="url(#f-cshadow)"/>`;

const BODY = {
  pawn(T) {
    return base(T, 26, 7) + turned('M-21-7C-24-28-15-44 0-48C15-44 24-28 21-7Z', T) + collar(T, -9, 21)
      + `<ellipse cy="-26" rx="19.5" ry="5.5" fill="none" stroke="url(#g-gold)" stroke-width="2.2" opacity=".9"/>` + ball(T, -53, 8.5);
  },
  P(T) {
    return base(T, 26, 8) + turned('M-15-8C-10-20-8-28-9-34H9C8-28 10-20 15-8Z', T) + collar(T, -34, 13) + ball(T, -47, 13);
  },
  M(T) {
    return base(T, 28, 8) + turned('M-17-8C-11-24-9-34-10-42H10C9-34 11-24 17-8Z', T) + collar(T, -42, 14)
      + turned('M-16-44C-24-58-10-72 0-82C10-72 24-58 16-44Z', T)
      + `<path d="M-14-52q14 6 28 0" stroke="url(#g-gold)" stroke-width="2" fill="none"/><circle cy="-60" r="3.6" fill="#d9452f" stroke="#ffe7a6" stroke-width="1.2"/>`;
  },
  K(T) {
    return base(T, 30, 9) + turned('M-19-9C-12-26-10-38-11-48H11C10-38 12-26 19-9Z', T) + collar(T, -48, 15)
      + turned('M-15-50C-17-64 17-64 15-50Z', T)
      + `<path d="M-17-58L-20-80L-11-70L-6-88L0-74L6-88L11-70L20-80L17-58Q0-62-17-58Z" fill="url(#g-gold)" stroke="#6a4006" stroke-width="1.2" filter="url(#f-metal)"/>
<circle cy="-66" r="3.2" fill="#d9452f" stroke="#fff3c4" stroke-width="1"/><circle cx="-6" cy="-88" r="2.6" fill="url(#g-gold)"/><circle cx="6" cy="-88" r="2.6" fill="url(#g-gold)"/><circle cx="0" cy="-96" r="3.5" fill="url(#g-gold)" stroke="#6a4006" stroke-width=".8"/><path d="M0-92v-12" stroke="url(#g-gold)" stroke-width="2"/>`;
  },
  R(T) {
    return base(T, 30, 9) + turned('M-20-9L-18-44H18L20-9Z', T)
      + `<circle cy="-24" r="11" fill="none" stroke="url(#g-gold)" stroke-width="3"/><g stroke="url(#g-gold)" stroke-width="1.6">${[0, 45, 90, 135].map((a) => `<path d="M0-35v22" transform="rotate(${a} 0 -24)"/>`).join('')}</g><circle cy="-24" r="3" fill="url(#g-gold)"/>`
      + collar(T, -44, 19) + turned('M-21-46C-22-66 22-66 21-46Z', T)
      + `<path d="M0-61v-16" stroke="url(#g-gold)" stroke-width="2.2"/><path d="M1-77l13 4-13 5z" fill="#d9452f" stroke="#7a1a10" stroke-width=".8"/>`;
  },
  G(T) {
    return base(T, 30, 9) + turned('M-16-9C-12-22-12-30-14-36H14C12-30 12-22 16-9Z', T) + collar(T, -36, 15)
      + `<ellipse cx="-21" cy="-54" rx="11" ry="14" fill="${T.lathe}" stroke="${T.edge}" stroke-width="1.1"/><ellipse cx="21" cy="-54" rx="11" ry="14" fill="${T.lathe}" stroke="${T.edge}" stroke-width="1.1"/>`
      + turned('M-15-38C-22-50-16-72 0-74C16-72 22-50 15-38Z', T)
      + `<path d="M-8-42q-8 6-12 2M8-42q8 6 12 2" stroke="#fffaf0" stroke-width="3.2" fill="none" stroke-linecap="round"/>
<path d="M0-52C-1-42 3-34 0-26C-2-22 3-18 7-21" stroke="${T.edge}" stroke-width="8.5" fill="none" stroke-linecap="round"/><path d="M0-52C-1-42 3-34 0-26C-2-22 3-18 7-21" stroke="${T.lathe}" stroke-width="6.5" fill="none" stroke-linecap="round"/>
<circle cx="-7" cy="-58" r="2" fill="${T.eye}"/><circle cx="7" cy="-58" r="2" fill="${T.eye}"/><path d="M-8-68q8-5 16 0" stroke="url(#g-gold)" stroke-width="2.4" fill="none"/><circle cy="-66" r="2.6" fill="#d9452f"/>`;
  },
  A(T) {
    return base(T, 28, 8) + turned('M-15-8C-11-20-10-28-11-34H11C10-28 11-20 15-8Z', T) + collar(T, -34, 14)
      + turned('M-11-36C-15-50-10-64 1-72L4-82L8-71C17-67 22-57 22-49C22-44 17-42 13-45C9-48 5-45 7-40L12-36Z', T)
      + `<path d="M-6-40C-10-52-6-64 2-70" stroke="url(#g-gold)" stroke-width="3" fill="none" stroke-dasharray="3 2.5" stroke-linecap="round"/>
<circle cx="9" cy="-60" r="2.2" fill="${T.eye}"/><path d="M17-49q3 1 4 3" stroke="${T.edge}" stroke-width="1.3" fill="none"/><path d="M4-62q8 4 16 13" stroke="url(#g-gold)" stroke-width="1.8" fill="none"/>`;
  },
};

/** A standing piece. kind: pawn | K M G A R P (Chaturanga). team: ivory ebony a b c d. */
export function piece3d(kind, team, scale = 1) {
  const T = PC_TEAM[team];
  return `<g transform="scale(${scale})">${shadowOf(kind === 'pawn' ? 30 : 34)}<g class="pc">${BODY[kind](T)}</g></g>`;
}

/** Tiger or goat face mounted on a turned stone pedestal. */
export function pedestal(face, team, scale = 1) {
  const T = PC_TEAM[team];
  return `<g transform="scale(${scale})">${shadowOf(30)}<g class="pc">${base(T, 26, 8)}${turned('M-12-8C-8-16-8-20-9-24H9C8-20 8-16 12-8Z', T)}<g transform="translate(0 -46)">${face}</g></g></g>`;
}
