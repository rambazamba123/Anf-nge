/* ==========================================================================
   Skipper – Wellen-Kulissen für die Raum-Bühne (v5.95, Aufträge A120, A121)
   Nutzer 05.12.2026: „Die Wellen sind scheiße. Ich denke, diese mehrschichtigen hintereinander würden dem Ganzen gut tun, wie in dem
   alten Glasscheibenstil … bei rauer See müssen die Wellen wirklich deutlich sichtbar sein.“
   So funktioniert es (wie die Wellenstreifen der alten Glasbühne in film.js, streifen()):
   - Das Wasser besteht aus vielen Wellenreihen hintereinander. Jede Reihe ist eine flache Farbfläche mit gerundeten Kämmen,
     hinten klein und dunstig, vorn groß und kräftig; die Reihen gleiten verschieden schnell zur Seite.
   - Auf den Kämmen sitzen Glanzstriche. Bei mittlerer und rauer See kommen weiße Schaumkronen und Gischt dazu.
   - Unter den Kämmen liegt die Dünung aus wasser.js (WASSERGL.hoehe): Dieselben langen Wellen heben und kippen das Boot,
     darum reitet die Frieda sichtbar auf den Reihen.
   - Von der Seite und von achtern stehen die vorderen Reihen vor dem Boot und verdecken den Rumpf unten (wie Kulissen im Theater).
     Von oben liegen alle Reihen unter dem Boot.
   - Zwei Arten: „glas“ (weiche Glasscheiben mit Dunst) und „papier“ (Papiertheater: klare Kante, Tuschelinie, Schatten über jeder Reihe).
   KULISSEN.zeichne(K, o) → {hinten, vorn} (SVG-Text). o: {P, hoehe, see, zeit, wetter, art, seite, hY, eW, frontY, uid, lichter, t}
   ========================================================================== */
(() => {
'use strict';
if (window.KULISSEN) return;
const r1 = n => Math.round(n * 10) / 10;
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const zz = (a, b) => { const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return v - Math.floor(v); };
/* Farben wie die Lichter der alten Glasbühne (film.js LICHT): h = Himmel oben, Mitte, Horizont; w = Wasser hinten, vorn */
const PAL = {
  tag: {h: ['#9cbccb', '#d5e2e1', '#efe7d1'], w: ['#9db7b4', '#4f7779'], nebel: '#f1eee4', sonne: '#fff4d2', glanz: '#f4f0e2', ferne: '#a9b2a6', ferne2: '#8f9a90', wolke: '#f4efe2', sx: .74, hoch: 999},
  morgen: {h: ['#c4b9cc', '#efd6c4', '#f7e9d6'], w: ['#aebfc2', '#5f8089'], nebel: '#f6e7dc', sonne: '#ffdcb2', glanz: '#ffe8cf', ferne: '#bdb4bc', ferne2: '#a69fab', wolke: '#fbe3d2', sx: .72, hoch: 110},
  abend: {h: ['#4f5384', '#e3946a', '#f7cf94'], w: ['#8f8aa2', '#3c4866'], nebel: '#f3cfad', sonne: '#ffbe72', glanz: '#ffd29a', ferne: '#7d7692', ferne2: '#6a6382', wolke: '#f6c49c', sx: .3, hoch: 70},
  nacht: {h: ['#0b142c', '#1f2f57', '#34466e'], w: ['#2b3e5e', '#0f1b33'], nebel: '#46557a', sonne: '#e6ecfb', glanz: '#c6d4f0', ferne: '#2b3553', ferne2: '#222a45', wolke: '#58668a', sx: .66, hoch: 190}
};
const WET = {
  nebel: {h: ['#c6cbc7', '#dde0db', '#e8e9e4'], w: ['#aab6b3', '#7c8e8c'], nebel: '#eceee9', ferne: '#c7ccc7', ferne2: '#b8beb9', wolke: '#eef0ec'},
  regen: {h: ['#7c8891', '#a6b0b6', '#c3cacc'], w: ['#7e9396', '#3e5658'], nebel: '#c8cfd1', ferne: '#98a1a0', ferne2: '#87918f', wolke: '#b9c1c4'}
};
function farben(zeit, wetter) {
  const p = JSON.parse(JSON.stringify(PAL[zeit] || PAL.tag)), nacht = zeit === 'nacht';
  if (WET[wetter]) { const w = WET[wetter], k = nacht ? .35 : .85; for (const key of Object.keys(w)) p[key] = Array.isArray(w[key]) ? w[key].map((c, i) => mix(p[key][i], c, k)) : mix(p[key], w[key], k); }
  if (wetter === 'dunst') { p.w = p.w.map(c => mix(c, p.nebel, .22)); p.h = p.h.map(c => mix(c, p.nebel, .35)); p.ferne = mix(p.ferne, p.nebel, .45); p.ferne2 = mix(p.ferne2, p.nebel, .35); }
  p.sonnig = !WET[wetter];
  return p;
}
/* Seegang: Kammhöhe (amp), Wellenlänge (per), Dünung sichtbar verstärkt (vis), Schaum ab (schaum, Anteil der Höhe), Abstand der Reihen von oben (ab) */
const SEE = [{amp: .3, per: 1.3, vis: .8, schaum: 9, ab: 18, gisch: 0}, {amp: 1, per: 1, vis: 1.1, schaum: 9, ab: 22, gisch: 0},
  {amp: 2, per: 1.15, vis: 1.6, schaum: .45, ab: 30, gisch: .25}, {amp: 3.4, per: 1.35, vis: 2.3, schaum: .2, ab: 40, gisch: .8}];

/* v5.96 (A122): Arten des Papier-Stils. schatten = Deckkraft der zwei Schatten über jeder Reihe (auf die Platte dahinter), linie = Tusche,
   rand = helle Schnittkante, glanz = Glanzstriche, papier/korn = Papierstruktur, kreme = Papierton in den Farben, zittern = von Hand geschnitten,
   pinsel = Pinselstriche in jeder Reihe, kontrast = Reihen hell und dunkel im Wechsel, weissKamm = weiße Linie auf dem Kamm */
const ARTEN = {
  papier: {name: 'Papiertheater', schatten: [.34, .15], linie: .7, rand: .4, glanz: .5, papier: .2, korn: .12, kreme: .06, zittern: 0, pinsel: 0, kontrast: .04},
  schere: {name: 'Scherenschnitt', schatten: [.42, 0], linie: 0, rand: 0, glanz: 0, papier: .26, korn: .16, kreme: 0, zittern: 1, pinsel: 0, kontrast: .3},
  karton: {name: 'Bemalter Karton', schatten: [.2, .09], linie: .45, rand: .25, glanz: .25, papier: .32, korn: .2, kreme: .16, zittern: .35, pinsel: 1, kontrast: .06},
  pastell: {name: 'Kinderbuch-Papier', schatten: [.16, .07], linie: 0, rand: .45, glanz: 0, papier: .18, korn: .08, kreme: .32, zittern: 0, pinsel: 0, kontrast: .05, weissKamm: true}
};
const KAMM = {rund: 'Rund', spitz: 'Spitz', locke: 'Mit Locke'};
const DICHTE = [.7, 1, 1.45];

/* Eine Wellenreihe auf dem Bildschirm (wie film.js streifen): Grundlinie basis(x) mit Dünung, darüber Kämme.
   rund = Bögen (Q … T), spitz = breite Täler und spitze Kämme, locke = spitzer Kamm mit überhängender Locke; zittern = von Hand geschnitten */
function reihe(xa, xb, per, amp, ph, basis, form = 'rund', zittern = 0, saat = 0) {
  const x0 = xa - (((ph % per) + per) % per) - per, zit = i => zittern ? (zz(i + saat * 13, saat) - .5) * amp * .9 * zittern : 0;
  let d = `M${r1(x0)} ${r1(basis(x0))}`, x = x0, i = Math.floor(ph / per); const kamm = [];
  for (; x < xb + per; x += per, i++) {
    const yq = basis(x + per * .25), ym = basis(x + per * .5), ye = basis(x + per), ai = amp * (.68 + .64 * zz(i, saat + 5));   /* jeder Kamm etwas anders hoch */
    if (form === 'rund') { d += `Q${r1(x + per * .25)} ${r1(yq - ai * 2 + zit(i))} ${r1(x + per * .5)} ${r1(ym + zit(i + 7) * .4)}T${r1(x + per)} ${r1(ye)}`; kamm.push([x + per * .25, yq - ai]); }
    else { const xk = x + per * .45, yk = basis(xk) - ai * 1.9 + zit(i), yt = basis(x + per) + amp * .35;
      d += `Q${r1(x + per * .3)} ${r1(basis(x + per * .3) + amp * .2)} ${r1(xk)} ${r1(yk)}`;
      if (form === 'locke') d += `Q${r1(xk + per * .16)} ${r1(yk - amp * .7)} ${r1(xk + per * .13)} ${r1(yk + amp * .55)}Q${r1(xk + per * .1)} ${r1(yk + amp * .2)} ${r1(xk + per * .05)} ${r1(yk + amp * .4)}`;
      d += `Q${r1(x + per * .62)} ${r1(yt)} ${r1(x + per)} ${r1(yt - amp * .1 + zit(i + 3) * .3)}`; kamm.push([xk, yk + amp * .25]); }
  }
  return {d, kamm, x0, xe: x};
}
/* Eine Reihe malen: Schatten auf die Platte dahinter (zwei Stufen, weich ohne Filter), Fläche, Pinselstriche, helle Schnittkante, Tusche, Glanz */
function malReihe(r, flaeche, fill, q, A, p, per, deck = 1) {
  const schatten = mix(p.w[1], '#000000', .55), ab = 3.5 + 7 * q; let s = '';
  if (A.schatten[1]) s += `<path d="${flaeche}" fill="${schatten}" opacity="${r1(A.schatten[1] * deck * 100) / 100}" transform="translate(${r1(ab * .9)} ${r1(-ab * 1.9)})"/>`;
  if (A.schatten[0]) s += `<path d="${flaeche}" fill="${schatten}" opacity="${r1(A.schatten[0] * deck * 100) / 100}" transform="translate(${r1(ab * .4)} ${r1(-ab * .95)})"/>`;
  s += `<path d="${flaeche}" fill="${fill}"${deck < 1 ? ` opacity="${r1(deck * 100) / 100}"` : ''}/>`;
  if (A.pinsel) [1, 2].forEach(n => { s += `<path d="${r.d}" fill="none" stroke="${mix(fill, n === 1 ? '#ffffff' : '#000000', .14)}" stroke-width="${r1(1.4 + 2.2 * q)}" stroke-dasharray="${r1(per * .7)} ${r1(per * .3)}" stroke-dashoffset="${r1(per * n * .37)}" opacity="${r1(.5 * deck * 100) / 100}" stroke-linecap="round" transform="translate(${r1(n * 2)} ${r1((5 + 9 * q) * n)})"/>`; });
  if (A.rand) s += `<path d="${r.d}" fill="none" stroke="${mix(fill, '#ffffff', .38)}" stroke-width="${r1(.7 + .9 * q)}" opacity="${r1(A.rand * deck * 100) / 100}" transform="translate(0 1.3)"/>`;
  if (A.linie) s += `<path d="${r.d}" fill="none" stroke="${mix(p.w[1], '#000000', .5)}" stroke-width="${r1(.5 + .65 * q)}" opacity="${r1(A.linie * deck * 100) / 100}" stroke-linejoin="round"/>`;
  if (A.weissKamm) s += `<path d="${r.d}" fill="none" stroke="#fdfbf4" stroke-width="${r1(1 + 1.6 * q)}" opacity="${r1(.85 * deck * 100) / 100}" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (A.glanz) s += `<path d="${r.d}" fill="none" stroke="${p.glanz}" stroke-width="${r1(.7 + 1.4 * q)}" stroke-dasharray="${r1(per * .26)} ${r1(per * .74)}" stroke-dashoffset="${r1(per * .1)}" opacity="${r1((.3 + .45 * q) * A.glanz * 1.6 * deck * 100) / 100}" stroke-linecap="round"/>`;
  return s;
}
/* Farbe einer Reihe aus Tiefe q, Wechsel und Papierton */
function reihenFarbe(p, A, q, k, dunst) {
  let f = mix(p.w[0], p.w[1], Math.pow(q, .85)); f = mix(f, p.nebel, dunst);
  if (A.kontrast) f = mix(f, k % 2 ? '#ffffff' : '#000000', A.kontrast * (k % 2 ? .5 : .35));
  return A.kreme ? mix(f, '#f3e6c8', A.kreme) : f;
}
/* Papierstruktur einmal erzeugen (Flecken und Körnung, statisch) */
let papierUrl = null;
function papierBild() {
  if (papierUrl) return papierUrl;
  try { const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); x.fillStyle = '#f4ead6'; x.fillRect(0, 0, n, n);
    for (let i = 0; i < 70; i++) { const px = zz(i, 5) * n, py = zz(i, 6) * n, r = 10 + zz(i, 7) * 46, g = x.createRadialGradient(px, py, 0, px, py, r), dk = zz(i, 8) > .5;
      g.addColorStop(0, dk ? 'rgba(150,120,80,.16)' : 'rgba(255,250,236,.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g;
      for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { x.save(); x.translate(ox, oy); x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); x.restore(); } }
    const d = x.getImageData(0, 0, n, n); for (let i = 0; i < d.data.length; i += 4) { const v = (Math.random() - .5) * 26; d.data[i] += v; d.data[i + 1] += v; d.data[i + 2] += v * .8; }
    x.putImageData(d, 0, 0); papierUrl = c.toDataURL(); } catch (e) { papierUrl = ''; }
  return papierUrl;
}
function schaumKrone(x, y, w, a, farbe, op) {
  w = Math.min(w, 34); a = Math.min(a, 12);   /* ganz vorn nicht riesig */
  return `<path d="M${r1(x - w)} ${r1(y + a * .5)}Q${r1(x - w * .3)} ${r1(y - a * .9)} ${r1(x + w * .2)} ${r1(y - a * .2)}Q${r1(x + w * .55)} ${r1(y - a * .55)} ${r1(x + w)} ${r1(y + a * .4)}" fill="none" stroke="${farbe}" stroke-width="${r1(Math.max(1.2, a * .9))}" stroke-linecap="round" opacity="${op}"/>`;
}

/* ---------- Von der Seite und von achtern: Himmel, Küste, Reihen bis zum Horizont, die vorderen vor dem Boot ---------- */
function seite(K, o, p, S) {
  const {P, hoehe, t, uid} = o, W = K.W, H = K.H, hY = o.hY, A = ARTEN[o.art] || ARTEN.papier, papier = !!(A.linie || A.zittern);
  const se = Math.sin(o.eW), ce = Math.cos(o.eW), sD = K.s * K.D, gr = Math.max(.6, Math.min(2.6, K.s / 2.7));
  let hin = `<defs><linearGradient id="${uid}-kh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.h[0]}"/><stop offset=".62" stop-color="${p.h[1]}"/><stop offset="1" stop-color="${p.h[2]}"/></linearGradient>
    <radialGradient id="${uid}-ks"><stop offset="0" stop-color="${p.sonne}" stop-opacity=".55"/><stop offset="1" stop-color="${p.sonne}" stop-opacity="0"/></radialGradient></defs>
    <rect x="-10" y="-10" width="${W + 20}" height="${r1(hY + 14)}" fill="url(#${uid}-kh)"/>`;
  /* Sterne, Sonne oder Mond, Wolken */
  if (o.zeit === 'nacht' && p.sonnig) for (let i = 0; i < 46; i++) { const x = zz(i, 1) * W, y = zz(i, 2) * (hY - 30); hin += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(.6 + zz(i, 3) * 1.1)}" fill="#eef3ff" opacity="${r1((.4 + .5 * (.5 + .5 * Math.sin(t * (1 + zz(i, 4) * 2) + i))) * 100) / 100}"/>`; }
  const sx = W * p.sx, sy = hY - p.hoch;
  if (p.sonnig && sy > -40) { const rr = o.zeit === 'nacht' ? 11 : 15; hin += `<circle cx="${r1(sx)}" cy="${r1(sy)}" r="${rr * 4}" fill="url(#${uid}-ks)"/><circle cx="${r1(sx)}" cy="${r1(sy)}" r="${rr}" fill="${mix(p.sonne, '#ffffff', .25)}"/>`; }
  if (o.zeit !== 'nacht' || !p.sonnig) [[.18, .16, 1], [.62, .3, .8], [.42, .08, .6], [.88, .22, .7]].forEach(([fx, fy, sk], i) => { const x = ((fx * W + t * (3 + i)) % (W + 140)) - 70, y = fy * hY, k = sk * 1.1;
    hin += `<path transform="translate(${r1(x)} ${r1(y)}) scale(${r1(k * 100) / 100})" d="M-46 0Q-40 -18 -22 -16Q-14 -32 6 -27Q20 -38 32 -22Q50 -22 48 0Z" fill="${p.wolke}" opacity="${papier ? .95 : .72}"${papier ? ` stroke="${mix(p.wolke, '#000000', .35)}" stroke-width=".8"` : ''}/>`; });
  /* Küste in zwei Lagen (hinten heller) */
  const kueste = (hoch, farbe, s0) => { let d = `M-20 ${r1(hY + 1)}`; for (let x = -20; x <= W + 20; x += 20) { const h = (hoch * (.55 + .45 * Math.sin(x * .011 + s0) * Math.sin(x * .023 + s0 * 2)) + 3) * gr; d += `L${x} ${r1(hY - h)}`; } return `<path d="${d}L${W + 20} ${r1(hY + 1)}Z" fill="${farbe}"/>`; };
  hin += kueste(16, p.ferne, 1.3) + kueste(8, p.ferne2, 4.1);
  /* v6.00 (A161, Nutzer 06.12.2026: „Früher war auch ein netter Hintergrund mit diesen Häusern. Das wieder so herstellen.“): Hafenstädtchen am Ufer, Giebelhäuser im Papier-Stil, nachts Licht in den Fenstern */
  if (o.haeuser) { const FB = ['#d9543f', '#e8c35a', '#6f9fc2', '#f3ead6', '#b5654a', '#8fb37a', '#e59a6b'], nacht = o.zeit === 'nacht', tusche = papier ? ` stroke="#4a2f1c" stroke-width="${r1(.9 * gr)}" stroke-linejoin="round"` : '';
    let hs = `<rect x="-20" y="${r1(hY - 3 * gr)}" width="${W + 40}" height="${r1(5 * gr)}" fill="${mix(p.ferne2, '#5a4636', .5)}"/>`;
    for (let i = 0, x = -10; x < W + 10; i++) { const w = (22 + zz(i, 7) * 16) * gr, h = (20 + zz(i, 8) * 22) * gr, f = mix(FB[i % FB.length], p.ferne, .28), dach = mix(i % 3 ? '#8c3b2e' : '#4f5a66', p.ferne, .25), y0 = hY - 2 * gr;
      if (zz(i, 9) < .12) { hs += `<path d="M${r1(x + w * .4)} ${r1(y0)} V${r1(y0 - h * 1.9)}" stroke="${mix('#6b5a48', p.ferne, .3)}" stroke-width="${r1(1.2 * gr)}"/>`; x += w * .8; continue; }   /* Mast eines Bootes im Hafen */
      hs += `<path d="M${r1(x)} ${r1(y0)} V${r1(y0 - h)} L${r1(x + w / 2)} ${r1(y0 - h - w * .55)} L${r1(x + w)} ${r1(y0 - h)} V${r1(y0)}Z" fill="${f}"${tusche}/>`
        + `<path d="M${r1(x - 1.5 * gr)} ${r1(y0 - h + 1)} L${r1(x + w / 2)} ${r1(y0 - h - w * .55 - 1.5 * gr)} L${r1(x + w + 1.5 * gr)} ${r1(y0 - h + 1)}" fill="none" stroke="${dach}" stroke-width="${r1(3.4 * gr)}" stroke-linejoin="round"/>`;
      for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { const fx = x + w * (.22 + c * .38), fy = y0 - h * (.78 - r * .42); hs += `<rect x="${r1(fx)}" y="${r1(fy)}" width="${r1(w * .18)}" height="${r1(h * .2)}" fill="${nacht && zz(i * 4 + r * 2 + c, 3) > .45 ? '#ffd76a' : mix('#3d4f5f', p.ferne, .3)}"/>`; }
      x += w + 2 * gr; }
    hin += hs; }
  /* Wellenreihen vom Horizont bis unter den Bildrand */
  let vorn = ''; const N = Math.round(15 * DICHTE[o.dichte != null ? o.dichte : 1]), sonnenBahn = p.sonnig && o.zeit !== 'tag'; let ersteVorn = true;
  for (let k = 0; k < N; k++) {
    const q = k / (N - 1), yb = hY + 1.5 + (H + 40 - hY) * Math.pow(q, 1.7), dyS = yb - K.cy, den = sD * se + dyS * ce; if (den <= 1e-3) continue;
    const yr = dyS * K.D / den, wy = K.y + yr, f = sD / Math.max(40, K.D - yr * ce);
    /* von der Seite: Dünung in echter Höhe (wie das Schaukeln des Boots), die Kämme als Zeichnung darüber */
    const per = Math.max(7, 26 * S.per * f * (.82 + .36 * zz(k, 3))), amp = Math.max(.5, S.amp * 1.15 * f), sp = (5 + 30 * q) * S.per * (k % 3 === 1 ? -.6 : 1);
    const basis = x => yb - hoehe(o.see, K.x + (x - W / 2) / f, wy, t, 55) * f * ce;
    const r = reihe(-30, W + 30, per, amp, t * sp + k * 37, basis, o.kamm, A.zittern, k);
    const fill = reihenFarbe(p, A, q, k, Math.pow(1 - q, 3) * .5);
    const flaeche = `M${r.d.slice(1)}L${r1(r.xe)} ${H + 60}L${r1(r.x0)} ${H + 60}Z`;
    /* v5.96 (A123): Im Schnitt sind die vorderen Reihen dieselben Wellen, nur durchsichtig: die erste als Wasserkörper, die übrigen nur als Kämme */
    const vor = wy > o.frontY, deck = vor && o.schnitt ? (ersteVorn ? .34 : .07) : 1; if (vor && o.schnitt) ersteVorn = false;
    let s = malReihe(r, flaeche, fill, q, A, p, per, deck);
    if (deck < 1 && !ersteVorn) s += `<path d="${r.d}" fill="none" stroke="${mix(fill, '#ffffff', .4)}" stroke-width="${r1(.8 + q)}" opacity=".7"/>`;
    /* Schaumkronen und Gischt bei mittlerer und rauer See; Lichtbahn unter Sonne oder Mond */
    for (const [cx, cy] of r.kamm) {
      const hN = (yb - (cy + amp)) / Math.max(1, f * ce * 9), rnd = zz(Math.round(cx / per) + k * 31, k);
      if (deck === 1 && hN + rnd * .5 > S.schaum + .5) s += schaumKrone(cx, cy, per * .22, amp * .75, '#fbfbf6', r1((.7 + .2 * q) * 100) / 100);
      if (deck === 1 && S.gisch && rnd > 1 - S.gisch * .25 && q > .3) for (let g = 0; g < 3; g++) s += `<circle cx="${r1(cx + (zz(g, rnd * 9) - .5) * per * .5)}" cy="${r1(cy - amp * (1 + zz(rnd, g) * 2.5) - ((t * 20 + g * 7) % (amp * 3)))}" r="${r1(.6 + q * 1.4)}" fill="#ffffff" opacity=".8"/>`;
      if (sonnenBahn && Math.abs(cx - sx) < 14 + q * 46) s += `<path d="M${r1(cx - per * .18)} ${r1(cy + amp * .3)}h${r1(per * .36)}" stroke="${mix(p.sonne, '#ffffff', .3)}" stroke-width="${r1(.8 + q * 1.8)}" stroke-linecap="round" opacity="${r1((.5 + .45 * Math.sin(t * 3 + cx * .3 + k)) * 100) / 100}"/>`;
    }
    for (const l of o.lichter || []) if (o.zeit === 'nacht' && yb > l.y && yb < l.y + 90 * gr) s += `<path d="M${r1(l.x - 3 - q * 4 + Math.sin(t * 2 + k) * 2)} ${r1(basis(l.x) - amp * .4)}h${r1(6 + q * 8)}" stroke="${l.farbe}" stroke-width="${r1(1 + q * 1.5)}" stroke-linecap="round" opacity=".75"/>`;
    if (vor) vorn += s; else hin += s;
  }
  return {hinten: hin, vorn};
}

/* ---------- Von oben (schräg): Reihen quer übers Wasser, hinten dunstig; alles unter den Booten ---------- */
function oben(K, o, p, S) {
  const {P, hoehe, t} = o, W = K.W, H = K.H, A = ARTEN[o.art] || ARTEN.papier, R = 640 / K.s, ab = S.ab / DICHTE[o.dichte != null ? o.dichte : 1], ce = Math.cos(K.e);
  let s = `<rect x="-10" y="-10" width="${W + 20}" height="${H + 20}" fill="${mix(p.w[0], p.w[1], .55)}"/>`;
  const y0 = Math.floor((K.y - R * 1.5) / ab), y1 = Math.ceil((K.y + R * 1.15) / ab), xa = K.x - R * 1.5, xb = K.x + R * 1.5;
  const sx = W * p.sx, sonnenBahn = p.sonnig && o.zeit !== 'tag', toene = [.42, .6, .5, .68];
  for (let j = y0; j <= y1; j++) {
    const y = j * ab, q = Math.max(0, Math.min(1, (y - (K.y - R * 1.5)) / (R * 2.65)));
    const A0 = P(K, xa, y, 0), B0 = P(K, xb, y, 0), A2 = P(K, xa, y + ab * 1.9, 0), B2 = P(K, xb, y + ab * 1.9, 0);
    if (Math.max(A0[1], B0[1]) < -60 || Math.min(A2[1], B2[1]) > H + 80) continue;
    const f = (A0[3] + B0[3]) / 2, per = Math.max(8, (24 + S.ab * .5) * S.per * f * (.82 + .36 * zz(j, 3))), amp = Math.max(.6, S.amp * 1.4 * f * (.55 + ce * .6));
    const lin = (x, P1, P2) => { const u = (x - P1[0]) / ((P2[0] - P1[0]) || 1); return [u, P1[1] + u * (P2[1] - P1[1])]; };
    const basis = x => { const [u, yy] = lin(x, A0, B0); return yy - hoehe(o.see, xa + u * (xb - xa), y, t, 55) * S.vis * f * ce; };
    const sp = (j % 2 ? 1 : -1) * (4 + 5 * (((j % 3) + 3) % 3)) * S.per;
    const r = reihe(Math.min(A0[0], B0[0]) - 20, Math.max(A0[0], B0[0]) + 20, per, amp, t * sp + j * 29, basis, o.kamm, A.zittern, j);
    const fill = reihenFarbe(p, A, .35 + toene[((j % 4) + 4) % 4] * .5, j, Math.pow(1 - q, 2.2) * .3);
    const unten = x => lin(x, A2, B2)[1];
    const flaeche = `${r.d}L${r1(r.xe)} ${r1(unten(r.xe))}L${r1(r.x0)} ${r1(unten(r.x0))}Z`;
    s += malReihe(r, flaeche, fill, .3 + q * .7, A, p, per);
    for (const [cx, cy] of r.kamm) {
      const rnd = zz(Math.round(cx / per) + j * 17, j), hN = (lin(cx, A0, B0)[1] - (cy + amp)) / Math.max(1, S.vis * f * ce * 9);
      if (hN + rnd * .5 > S.schaum + .5) s += schaumKrone(cx, cy, per * .24, amp * .8, '#fbfbf6', .85);
      if (S.gisch && rnd > 1 - S.gisch * .2) for (let g = 0; g < 2; g++) s += `<circle cx="${r1(cx + (zz(g, rnd * 7) - .5) * per * .6)}" cy="${r1(cy - amp * (.6 + zz(rnd, g) * 1.6))}" r="${r1(.6 + f * .35)}" fill="#ffffff" opacity=".75"/>`;
      if (sonnenBahn && Math.abs(cx - sx + (cy - H * .5) * .25) < 22 + q * 30) s += `<path d="M${r1(cx - per * .2)} ${r1(cy + amp * .4)}h${r1(per * .4)}" stroke="${mix(p.sonne, '#ffffff', .3)}" stroke-width="${r1(Math.max(.9, f * .7))}" stroke-linecap="round" opacity="${r1((.45 + .45 * Math.sin(t * 3 + cx * .2 + j)) * 100) / 100}"/>`;
    }
  }
  /* Lichter spiegeln sich nachts als Streifen unter der Lampe */
  if (o.zeit === 'nacht') for (const l of o.lichter || []) for (let i = 0; i < 7; i++) { const k = i / 7, x = l.x + Math.sin(t * 2.2 + i * 1.7) * (2 + k * 3), y = l.y + (l.y2 - l.y) * k;
    s += `<path d="M${r1(x - 3 - k * 4)} ${r1(y)}h${r1(6 + k * 8)}" stroke="${l.farbe}" stroke-width="1.6" stroke-linecap="round" opacity="${r1((.75 - k * .45) * 100) / 100}"/>`; }
  return {hinten: s, vorn: ''};
}

function zeichne(K, o) {
  const p = farben(o.zeit, o.wetter), S = SEE[Math.max(0, Math.min(3, o.see | 0))];
  return o.seite ? seite(K, o, p, S) : oben(K, o, p, S);
}
window.KULISSEN = {zeichne, farben, papierBild, PAL, SEE, ARTEN, KAMM, DICHTE};
})();
