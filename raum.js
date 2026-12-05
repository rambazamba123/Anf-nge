/* ==========================================================================
   Skipper – Raum-Bühne (v5.88, docs/film-regeln.md FK22–FK24, Auftrag A57/A7/A14/A33)
   Nutzer 04.12.2026: „Grafisch brauchen wir eine geschickte Methode, wie wir eine 2D-Welt dreidimensional aussehen
   lassen. Vogelperspektive, bisschen schräg.“
   So funktioniert es:
   - Eine Kamera schaut schräg von oben (Neigung K.e, leicht gedreht K.yaw) mit milder Perspektive. P() rechnet jeden
     Weltpunkt (x rechts, y zum Betrachter, z hoch) auf den Bildschirm.
   - Boote, Kaimauern, Häuser und Stege sind echte Körper: Grundriss plus Höhe. Sichtbare Seitenwände werden mit Licht
     schattiert (Sonne von links hinten), weit Entferntes zuerst gezeichnet.
   - Die Figuren kommen aus dem Baukasten (figuren.js) und stehen aufrecht auf ihrem Platz an Bord; je nach Blickrichtung
     von der Seite, von vorn oder von hinten. Sie laufen über Wegpunkte (geh), auch über Bord.
   - Zwei Zeichenweisen: „laviert“ (Tusche-Umriss und Wasserfarbe wie die Figuren) und „weich“ (wie die Glasbühne heute).
   RAUM.buehne(el, o) → {stop, stil, geh, ding, kamera, szene}
   ========================================================================== */
(() => {
'use strict';
if (window.RAUM) return;
if (!window.WASSERGL && typeof nachladen === 'function') nachladen('wasser.js').catch(() => {});   /* v5.93: Wellen (und Wasser auf der Grafikkarte) */
if (!window.KULISSEN && typeof nachladen === 'function') nachladen('kulissen.js').catch(() => {});   /* v5.95: Wellen-Kulissen */
const r1 = n => Math.round(n * 10) / 10;
const TINTE = '#4a2f1c';
const norm = v => { const l = Math.hypot(...v); return v.map(a => a / l); };
const LICHT_OBEN = norm([-.45, -.55, .7]), LICHT_VORN = norm([-.35, .75, .55]);
let LICHT = LICHT_OBEN;   /* in den Ansichten von der Seite und achtern kommt das Licht von vorn links (sonst wäre die sichtbare Wand grau) */

/* ---------- Kamera und Projektion ---------- */
function P(K, x, y, z = 0) {
  const dx = x - K.x, dy = y - K.y, c = Math.cos(K.yaw), s = Math.sin(K.yaw);
  const xr = dx * c - dy * s, yr = dx * s + dy * c, se = Math.sin(K.e), ce = Math.cos(K.e);
  const tiefe = K.D - yr * ce - z * se, f = K.s * K.D / Math.max(40, tiefe);
  return [K.W / 2 + f * xr, K.cy + f * (yr * se - z * ce), tiefe, f];
}
/* Blickrichtung der Kamera in Weltkoordinaten (für die Frage: zeigt eine Wand zu uns?) */
function blick(K) { const c = Math.cos(K.yaw), s = Math.sin(K.yaw), ce = Math.cos(K.e), se = Math.sin(K.e); return [-ce * s, -ce * c, -se]; }
const pfad = pts => 'M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z';
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function hell(n) { return Math.max(0, dot(n, LICHT)); }
/* Füllung mit Licht: Grundfarbe plus dunkle Lasur je nach Lichteinfall */
function flaeche(pts, farbe, n, st, extra = '') {
  const d = pfad(pts), sch = n ? (1 - hell(n)) * .5 : 0;
  const strich = st.laviert ? ` stroke="${TINTE}" stroke-width="${st.w}" stroke-linejoin="round"` : '';
  return `<path d="${d}" fill="${farbe}"${strich}${extra}/>` + (sch > .02 ? `<path d="${d}" fill="#1b1209" opacity="${r1(sch * 100) / 100}"/>` : '');
}

/* ---------- Körper: Prisma und Loft ---------- */
/* Seitenwände zwischen zwei Ringen (unten, oben) mit gleicher Punktzahl; nur die zu uns zeigenden Wände */
function loft(K, unten, oben, farbe, st, mitte, wandDeko) {
  const b = blick(K), out = [];
  for (let i = 0; i < unten.length; i++) {
    const j = (i + 1) % unten.length, a = oben[i], c = oben[j];
    const ex = c[0] - a[0], ey = c[1] - a[1];
    let n = [ey, -ex, 0]; const l = Math.hypot(n[0], n[1]) || 1; n = [n[0] / l, n[1] / l, 0];
    const mx = (a[0] + c[0]) / 2 - mitte[0], my = (a[1] + c[1]) / 2 - mitte[1];
    if (n[0] * mx + n[1] * my < 0) n = [-n[0], -n[1], 0];
    if (dot(n, b) >= 0) continue;
    const q = [unten[i], unten[j], oben[j], oben[i]].map(p => P(K, p[0], p[1], p[2]));
    const t = (q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4;
    out.push({t, s: flaeche(q, farbe, n, st) + (wandDeko ? wandDeko(unten[i], unten[j], oben[j], oben[i], n) : '')});
  }
  return out.sort((u, v) => v.t - u.t).map(o => o.s).join('');
}
function deckel(K, ring, farbe, st, extra) { return flaeche(ring.map(p => P(K, p[0], p[1], p[2])), farbe, [0, 0, 1], st, extra); }
const ringZ = (pts, z) => pts.map(p => [p[0], p[1], typeof z === 'function' ? z(p) : z]);
/* einfacher Quader mit Satteldach (Häuser) */
function haus(K, x, y, w, t, h, dach, farbe, dachFarbe, st, dreh = 0) {
  const c = Math.cos(dreh), s = Math.sin(dreh), L = (u, v) => [x + u * c - v * s, y + u * s + v * c];
  const g = [L(-w / 2, -t / 2), L(w / 2, -t / 2), L(w / 2, t / 2), L(-w / 2, t / 2)];
  let o = loft(K, ringZ(g, 0), ringZ(g, h), farbe, st, [x, y]);
  /* Satteldach: First in der langen Richtung */
  const f1 = L(-w / 2, 0), f2 = L(w / 2, 0), b = blick(K);
  const seiten = [[g[0], g[1], f2, f1, [-s, -c]], [g[3], g[2], f2, f1, [s, c]]];
  const giebel = [[g[0], g[3], f1, [-c, -s]], [g[1], g[2], f2, [c, s]]];
  const teile = [];
  for (const [a, bb, p2, p1, nn] of seiten) { const n = [nn[0] * .7, nn[1] * .7, .7]; teile.push({t: P(K, (a[0] + bb[0]) / 2, (a[1] + bb[1]) / 2, h)[2], s: flaeche([P(K, a[0], a[1], h), P(K, bb[0], bb[1], h), P(K, p2[0], p2[1], h + dach), P(K, p1[0], p1[1], h + dach)], dachFarbe, n, st)}); }
  for (const [a, bb, p, nn] of giebel) { const n = [nn[0], nn[1], 0]; if (dot(n, b) < 0) teile.push({t: P(K, a[0], a[1], h)[2] + 1, s: flaeche([P(K, a[0], a[1], h), P(K, bb[0], bb[1], h), P(K, p[0], p[1], h + dach)], farbe, n, st)}); }
  /* Fenster auf der zu uns zeigenden Längsseite */
  const vorn = dot([s, c, 0].map(v => -v), b) < 0 ? [g[0], g[1]] : [g[3], g[2]];
  let fen = '';
  for (let i = 1; i < 4; i++) { const u = i / 4, px = vorn[0][0] + (vorn[1][0] - vorn[0][0]) * u, py = vorn[0][1] + (vorn[1][1] - vorn[0][1]) * u, p = P(K, px, py, h * .55), ff = p[3];
    fen += `<rect x="${r1(p[0] - 2.4 * ff)}" y="${r1(p[1] - 3 * ff)}" width="${r1(4.8 * ff)}" height="${r1(5 * ff)}" fill="#3d4f5f" opacity=".75"${st.laviert ? ` stroke="${TINTE}" stroke-width="${st.w * .6}"` : ''}/>`; }
  return o + fen + teile.sort((u, v) => v.t - u.t).map(q => q.s).join('');
}

/* ---------- Die Frieda als Körper (Maße wie die Draufsicht in boot.js: Länge 100, Bug y -50) ---------- */
const SB = [[0, -50], [6, -44], [11, -36], [15, -26], [17.5, -14], [18.8, -2], [19, 10], [18.8, 22], [18.3, 34], [18, 46], [14, 50]];
const RING = [...SB, ...SB.slice(1).reverse().map(([x, y]) => [-x, y])].slice(0, -1);
const SPRUNG = y => 12.5 + 6 * Math.pow(Math.max(0, (-y - 8) / 42), 1.6);
const KAB = {y0: -4, y1: 20, x: 11, z1: 27};
const PLAETZE = {
  steuer: {p: [-7, 41], tief: -4.5, pose: 'pinne'}, cockpit: {p: [6, 32], tief: -4.5}, niedergang: {p: [0, 23.5], tief: -4.5},
  gangbb: {p: [-15.2, 8]}, gangsb: {p: [15.2, 8]}, vorschiff: {p: [0, -33]}, bug: {p: [0, -42]},
  bordbb: {p: [-18.6, 30], tief: -1}, bordsb: {p: [18.6, 30], tief: -1}, wasser: {p: [34, 26], wasser: true}, wasserbb: {p: [-34, 26], wasser: true}
};
const WEGE = [['steuer', 'cockpit'], ['cockpit', 'niedergang'], ['cockpit', 'gangsb'], ['cockpit', 'gangbb'], ['gangsb', 'vorschiff'], ['gangbb', 'vorschiff'], ['vorschiff', 'bug'], ['cockpit', 'bordsb'], ['cockpit', 'bordbb'], ['bordsb', 'wasser'], ['bordbb', 'wasserbb'], ['steuer', 'bordbb']];
function weg(von, nach) {
  const nb = {}; WEGE.forEach(([a, b]) => { (nb[a] = nb[a] || []).push(b); (nb[b] = nb[b] || []).push(a); });
  const vor = {[von]: null}, q = [von];
  while (q.length) { const k = q.shift(); if (k === nach) break; (nb[k] || []).forEach(n => { if (!(n in vor)) { vor[n] = k; q.push(n); } }); }
  if (!(nach in vor)) return [von, nach];
  const w = []; for (let k = nach; k; k = vor[k]) w.unshift(k); return w;
}
function deckZ(x, y) { const z = SPRUNG(y); return (y > 21 && y < 47 && Math.abs(x) < 14) ? z - 4.5 : z; }
const FARBE = n => `var(--frieda-${n},${({rumpf: '#fbf8f2', streifen: '#c0392b', unterwasser: '#1f3b63', dach: '#cfd6db', fenster: '#7fa6c2', deck: '#e9dcc0', motor: '#3b3f44', holz: '#a9754b', fender: '#2f6f8f'})[n]})`;

/* Boot zeichnen. b = {x, y, kurs (Bug-Richtung, rad; 0 = nach Norden, also -y), farbe:{…} für fremde Boote, crew:[…], t} */
function boot(K, b, st, t, figuren) {
  const c = Math.cos(b.kurs), s = Math.sin(b.kurs);
  /* v5.93 (A109, Nutzer: „Können wir machen, dass das Boot in den Wellen schaukelt“): b.lage kommt aus denselben Wellen wie das Wasser (wasser.js, lage) */
  const lg = b.lage, nick = lg ? lg.nick : Math.sin(t * 1.25 + (b.ph || 0)) * (b.fahrt ? 1.1 : .5), roll = lg ? lg.roll : Math.sin(t * .9 + 1 + (b.ph || 0)) * .5, hub = lg ? lg.hub : Math.sin(t * 1.6 + (b.ph || 0)) * .5;
  /* lokal (u quer, v längs, Bug bei v -50) → Welt; Bug zeigt in Richtung kurs. Spiegelbild im Wasser (b.spiegel, A108): Höhe umgedreht */
  const W = b.spiegel ? (u, v, z) => [b.x + u * c - v * s, b.y + u * s + v * c, -(z + hub + nick * (-v / 50) + roll * (u / 19))]
    : (u, v, z) => [b.x + u * c - v * s, b.y + u * s + v * c, z + hub + nick * (-v / 50) + roll * (u / 19)];
  const F = (k, std) => b.farbe && b.farbe[k] ? b.farbe[k] : FARBE(k) || std;
  const mitte = [b.x, b.y], teile = [];
  if (b.spiegel) return spiegelBoot(K, b, st, W, F, mitte);
  /* Schatten auf dem Wasser */
  const sch = RING.map(([u, v]) => { const w = W(u * 1.02, v * 1.02, 0); return P(K, w[0] + 5, w[1] + 7, 0); });
  let unten = b.unterwasser ? '' : `<path d="${pfad(sch)}" fill="#0d2233" opacity=".2"/>`;
  if (b.unterwasser) { /* Unterwasserschiff für Erklärungen (Seite, achtern): Rumpf bis zum Kiel, Skeg, Motorschaft mit Schraube */
    const wl = RING.map(([u, v]) => W(u * .9, v * .97, -.5)), kiel = RING.map(([u, v]) => W(u * .34, v * .8 + 6, -9));
    unten += loft(K, kiel, wl, F('unterwasser'), st, mitte) + deckel(K, kiel, F('unterwasser'), st);
    const sk = [[-1.2, 20], [1.2, 20], [1.2, 44], [-1.2, 44]];
    unten += loft(K, sk.map(([u, v]) => W(u, v, -13)), sk.map(([u, v]) => W(u, v, -8)), F('unterwasser'), st, [b.x - s * 32, b.y + c * 32]);
    const a = P(K, ...W(0, 53.5, 4)), e = P(K, ...W(0, 53.5, -12)), sr = P(K, ...W(0, 51, -12));
    unten += `<path d="M${r1(a[0])} ${r1(a[1])}L${r1(e[0])} ${r1(e[1])}" stroke="${F('motor')}" stroke-width="${r1(2.6 * a[3])}" stroke-linecap="round"/><ellipse cx="${r1(sr[0])}" cy="${r1(sr[1])}" rx="${r1(3.6 * sr[3] * Math.abs(Math.cos(b.kurs - K.yaw)) + .8 * sr[3])}" ry="${r1(3.6 * sr[3])}" fill="#b98b3c"${st.laviert ? ` stroke="${TINTE}" stroke-width="${st.w}"` : ''}/>`;
  }
  /* Rumpf: Loft von der Wasserlinie (schmaler) zum Deck (Sprung) */
  const ru = RING.map(([u, v]) => W(u * .9, v * .97, b.wasserblick ? -5 : -.5)), ro = RING.map(([u, v]) => W(u, v, SPRUNG(v)));   /* v5.93: in der Ansicht aufs Wasser reicht der Rumpf tiefer; die Wasserlinie schneidet ihn ab */
  const streifen = (a, bb, c2, d, n) => { /* Zierstreifen knapp unter der Deckskante */
    const m = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k];
    const band = (k0, k1, farbe, o = '') => `<path d="${pfad([m(a, d, k0), m(bb, c2, k0), m(bb, c2, k1), m(a, d, k1)].map(p => P(K, p[0], p[1], p[2])))}" fill="${farbe}"${o}/>`;
    /* v5.91 (A95): Wasserpass an der Wasserlinie, Zierstreifen, Scheuerleiste aus Holz an der Deckskante */
    return band(0, .07, F('unterwasser')) + band(.72, .84, F('streifen')) + band(.93, 1, '#6b4426') + band(.93, .95, '#fff', ' opacity=".25"'); };
  unten += rumpfGlatt(K, ru, ro, F, st, mitte, true);   /* v5.94 (A115, Nutzer: „man sieht die einzelnen Stückelungen in der Rundung … als ein Teil“): eine Fläche mit weichem Licht */
  /* Deck mit Cockpit */
  unten += deckel(K, ro, F('deck'), st);
  const ck = [[-13, 22], [13, 22], [13, 45], [-13, 45]];
  const ckO = ck.map(([u, v]) => W(u, v, SPRUNG(v))), ckU = ck.map(([u, v]) => W(u, v, SPRUNG(v) - 4.5));
  /* Innenwände des Cockpits: nur die, die von uns weg zeigen (die nahen verdeckt das Deck) */
  const bl = blick(K);
  ck.forEach((_, i) => { const j = (i + 1) % 4, ex = ckO[j][0] - ckO[i][0], ey = ckO[j][1] - ckO[i][1]; let n = [ey, -ex, 0]; const l = Math.hypot(n[0], n[1]); n = [n[0] / l, n[1] / l, 0];
    const mx = (ckO[i][0] + ckO[j][0]) / 2 - b.x, my = (ckO[i][1] + ckO[j][1]) / 2 - b.y; const cx = (ckO[0][0] + ckO[2][0]) / 2 - b.x, cy = (ckO[0][1] + ckO[2][1]) / 2 - b.y;
    if (n[0] * (mx - cx) + n[1] * (my - cy) > 0) n = [-n[0], -n[1], 0]; /* nach innen */
    if (dot(n, bl) < 0) unten += flaeche([ckU[i], ckU[j], ckO[j], ckO[i]].map(p => P(K, p[0], p[1], p[2])), F('holz'), n, st); });
  unten += flaeche(ckU.map(p => P(K, p[0], p[1], p[2])), '#b88a5f', [0, 0, 1], st);
  /* Bänke im Cockpit */
  for (const sd of [-1, 1]) { const bk = [[sd * 13, 26], [sd * 8.5, 26], [sd * 8.5, 44], [sd * 13, 44]].map(([u, v]) => W(u, v, SPRUNG(v) - 2)); unten += flaeche(bk.map(p => P(K, p[0], p[1], p[2])), F('holz'), [0, 0, 1], st); }
  teile.push({t: P(K, ...W(0, 30, 10))[2] + 30, s: unten});
  /* Kajüte mit Frontscheibe und Dach */
  const kab = [[-KAB.x, KAB.y0 + 3], [KAB.x, KAB.y0 + 3], [KAB.x, KAB.y1], [-KAB.x, KAB.y1]];
  const kabU = [[-KAB.x, KAB.y0], [KAB.x, KAB.y0], [KAB.x, KAB.y1], [-KAB.x, KAB.y1]].map(([u, v]) => W(u, v, SPRUNG(v)));
  const kabO = kab.map(([u, v]) => W(u * .96, v, KAB.z1));
  /* v5.91 (A96, Nutzer 05.12.2026: „runde Bullaugen“): an den Seiten drei runde Bullaugen mit Messingring wie in boot.js und in der Kajüte; vorn die Frontscheibe mit Wischer, hinten die Niedergangstür */
  const vorwaerts = [s, -c, 0];
  const fenster = (a, bb, c2, d, n) => { const m = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k];
    const fw = dot(n, vorwaerts), tin = st.laviert ? ` stroke="${TINTE}" stroke-width="${st.w * .7}"` : '';
    const scheibe = (u0, u1, h0, h1, farbe, o = '') => { const q = [m(m(a, bb, u0), m(d, c2, u0), h0), m(m(a, bb, u1), m(d, c2, u1), h0), m(m(a, bb, u1), m(d, c2, u1), h1), m(m(a, bb, u0), m(d, c2, u0), h1)].map(p => P(K, p[0], p[1], p[2])); return {q, s: `<path d="${pfad(q)}" fill="${farbe}"${o}/>`}; };
    if (fw > .6) { return [[.1, .48], [.52, .9]].map(([u0, u1]) => { const sc = scheibe(u0, u1, .3, .82, F('fenster'), tin), q = sc.q;
        return sc.s + `<path d="${pfad([q[0], q[1], q[2]].map((p, i) => i === 2 ? [p[0], p[1] + (q[3][1] - p[1]) * .4] : p))}" fill="#fff" opacity=".22"/><path d="M${r1((q[0][0] + q[1][0]) / 2)} ${r1((q[0][1] + q[1][1]) / 2)}L${r1(q[0][0] + (q[3][0] - q[0][0]) * .7)} ${r1(q[0][1] + (q[3][1] - q[0][1]) * .7)}" stroke="#2a2d31" stroke-width="${r1(.35 * q[0][3])}"/>`; }).join(''); }
    if (fw < -.6) { const tuer = scheibe(.3, .7, .02, .9, F('holz'), tin), fe = scheibe(.38, .62, .55, .78, F('fenster'), tin), gr = m(m(a, bb, .64), m(d, c2, .64), .45), g2 = P(K, gr[0], gr[1], gr[2]);
      return tuer.s + fe.s + `<circle cx="${r1(g2[0])}" cy="${r1(g2[1])}" r="${r1(.45 * g2[3])}" fill="#c9a24a"/>`; }
    const al = (() => { const v = [bb[0] - a[0], bb[1] - a[1], bb[2] - a[2]], l = Math.hypot(...v) || 1; return v.map(x => x / l); })();
    const hoch = (() => { const v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], l = Math.hypot(...v) || 1; return v.map(x => x / l); })();
    const ring = (mid, r) => Array.from({length: 16}, (_, i) => { const w = i / 16 * Math.PI * 2; return P(K, mid[0] + (al[0] * Math.cos(w) + hoch[0] * Math.sin(w)) * r, mid[1] + (al[1] * Math.cos(w) + hoch[1] * Math.sin(w)) * r, mid[2] + (al[2] * Math.cos(w) + hoch[2] * Math.sin(w)) * r); });
    return [.22, .5, .78].map(u => { const mid = m(m(a, bb, u), m(d, c2, u), .55), aussen = ring(mid, 3.4), innen = ring(mid, 2.5);
      return `<path d="${pfad(aussen)}" fill="#c9a24a"${tin}/><path d="${pfad(innen)}" fill="${F('fenster')}"${tin}/><path d="M${r1(innen[10][0])} ${r1(innen[10][1])}L${r1(innen[13][0])} ${r1(innen[13][1])}" stroke="#fff" stroke-width="${r1(.5 * innen[0][3])}" opacity=".5"/>`; }).join(''); };
  let kajuete = loft(K, kabU, kabO, F('rumpf'), st, [b.x + (-s) * 8, b.y + c * 8], fenster);
  const dach = [[-12.5, KAB.y0 + 2], [12.5, KAB.y0 + 2], [12.5, KAB.y1 + 1.5], [-12.5, KAB.y1 + 1.5]];
  const dU = dach.map(([u, v]) => W(u, v, KAB.z1)), dO = dach.map(([u, v]) => W(u, v, KAB.z1 + 1.6));
  kajuete += loft(K, dU, dO, F('dach'), st, [b.x - s * 9, b.y + c * 9]) + deckel(K, dO, F('dach'), st);
  /* Handlauf auf dem Dach, Mast mit Topplicht */
  for (const sd of [-1, 1]) { const a = P(K, ...W(sd * 9, 0, KAB.z1 + 3.4)), e = P(K, ...W(sd * 9, 17, KAB.z1 + 3.4)); kajuete += `<path d="M${r1(a[0])} ${r1(a[1])}L${r1(e[0])} ${r1(e[1])}" stroke="${F('holz')}" stroke-width="${r1(1.6 * a[3])}" stroke-linecap="round"/>`; }
  const m0 = P(K, ...W(0, 12, KAB.z1 + 1.6)), m1 = P(K, ...W(0, 12, KAB.z1 + 21));
  kajuete += `<path d="M${r1(m0[0])} ${r1(m0[1])}L${r1(m1[0])} ${r1(m1[1])}" stroke="${F('motor')}" stroke-width="${r1(.9 * m0[3])}" stroke-linecap="round"/><circle cx="${r1(m1[0])}" cy="${r1(m1[1])}" r="${r1(1.2 * m1[3])}" fill="#fffbe6"${st.laviert ? ` stroke="${TINTE}" stroke-width="${st.w * .6}"` : ''}/>`;
  teile.push({t: P(K, ...W(0, 8, 14))[2], s: kajuete});
  /* v5.91 (A95, Nutzer 05.12.2026: „wenn man nah ranzoomt, ist es noch sehr detaillos“): Fußleiste, Cockpitplanken, Seereling, Vorluk, Pinne, Lichter.
     (A94: „lass es customizable sein“) Farben und Name kamen schon aus der Werft; jetzt auch die Extras (S.cfg.look.up wie in boot.js, ein Teil je Platz).
     b.extras (Liste) ersetzt die Wahl der Werft, z. B. in den Grafik-Tests. Fremde Boote (b.farbe) haben keine Extras. */
  const eigen = !b.farbe, uAx = [c, s, 0], vAx = [-s, c, 0], zAx = [0, 0, 1];
  const Pw = (u, v, z) => P(K, ...W(u, v, z)), tin = st.laviert ? ` stroke="${TINTE}" stroke-width="${st.w * .6}"` : '';
  const linie = (a, e, farbe, w) => `<path d="M${r1(a[0])} ${r1(a[1])}L${r1(e[0])} ${r1(e[1])}" stroke="${farbe}" stroke-width="${r1(w * a[3])}" stroke-linecap="round"/>`;
  const zug = (pts, farbe, w) => `<path d="M${pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}" fill="none" stroke="${farbe}" stroke-width="${r1(w * pts[0][3])}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const kreis = (mid, a1, a2, r, n = 16) => Array.from({length: n}, (_, i) => { const w = i / n * Math.PI * 2, wm = W(...mid); return P(K, wm[0] + (a1[0] * Math.cos(w) + a2[0] * Math.sin(w)) * r, wm[1] + (a1[1] * Math.cos(w) + a2[1] * Math.sin(w)) * r, wm[2] + (a1[2] * Math.cos(w) + a2[2] * Math.sin(w)) * r); });
  const TT = window.BOOT && BOOT.TEILE, lookUp = () => { try { return (window.S && S.cfg && S.cfg.look && Array.isArray(S.cfg.look.up)) ? S.cfg.look.up : []; } catch (e) { return []; } };
  const teilAuf = n => !eigen ? null : b.extras ? (b.extras.find(x => TT && TT[x] && TT[x].platz === n) || null) : (window.BOOT && BOOT.belegt ? BOOT.belegt(n) : null);
  const hat = id => eigen && (b.extras || lookUp()).includes(id);
  const tRumpf = P(K, ...W(0, 30, 10))[2] + 29;
  /* Fußleiste an der Deckskante, Planken im Cockpit */
  teile.push({t: tRumpf, s: zug([...ro, ro[0]].map(p => P(K, p[0], p[1], p[2] + .6)), F('holz'), .5)
    + [-5, -2.5, 0, 2.5, 5].map(u => linie(Pw(u, 23, SPRUNG(23) - 4.5), Pw(u, 44, SPRUNG(44) - 4.5), '#8a6a45', .18)).join('')});
  /* Seereling: Stützen und Draht vom Bugkorb zum Heckkorb */
  for (const sd of [-1, 1]) { const st2 = [[14.5, -22], [17.3, -6], [18.2, 10], [17.9, 26]];
    const oben = [Pw(sd * 9, -36, SPRUNG(-36) + 5), ...st2.map(([u, v]) => Pw(sd * u, v, SPRUNG(v) + 5.5)), Pw(sd * 15, 34, SPRUNG(34) + 5.5)];
    teile.push({t: Pw(sd * 17, 0, 15)[2], s: st2.map(([u, v]) => linie(Pw(sd * u, v, SPRUNG(v)), Pw(sd * u, v, SPRUNG(v) + 5.5), '#8d969c', .45)).join('') + zug(oben, '#8d969c', .3)}); }
  /* Vorluk auf dem Vordeck */
  { const g = [[-5, -31], [5, -31], [5, -23], [-5, -23]], u0 = g.map(([u, v]) => W(u, v, SPRUNG(v) - .2)), o0 = g.map(([u, v]) => W(u, v, SPRUNG(v) + 1.5));
    teile.push({t: Pw(0, -27, 14)[2], s: loft(K, u0, o0, F('dach'), st, [b.x + s * 27, b.y - c * 27]) + deckel(K, o0, F('fenster'), st) + linie(Pw(-4, -29, SPRUNG(-29) + 1.6), Pw(3, -25, SPRUNG(-25) + 1.6), '#fff', .3)}); }
  /* Pinne am Außenborder (ohne Steuerrad) */
  const pinneAn = teilAuf('steuer') !== 'steuerrad';   /* gezeichnet nach der Crew: sitzt jemand an der Pinne, endet sie in seiner Hand (A117) */
  /* Laternen (Ausbau „laternen“): Seitenlichter rot und grün an der Kajütfront, Hecklicht */
  if (hat('laternen')) for (const [sd, farbe] of [[-1, '#d6362b'], [1, '#2f9e55']]) { const p = Pw(sd * KAB.x * .97, KAB.y0 + 3.4, KAB.z1 - 4);
    teile.push({t: p[2] - 1, s: `<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(1.2 * p[3])}" ry="${r1(.9 * p[3])}" fill="${farbe}"${tin}/>`}); }
  if (hat('laternen')) { const p = Pw(0, 50, SPRUNG(50) + 6.6); teile.push({t: p[2] - 5, s: `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r1(.9 * p[3])}" fill="#fffbe6"${tin}/>`}); }
  /* Extras je Platz (wie boot.js) */
  const roof = KAB.z1 + 1.6, fz = deckZ(-7, 32), sd0 = dot(uAx, bl) < 0 ? 1 : -1;
  const ex = {
    anker: () => { const e = Pw(0, -50.3, SPRUNG(-50) - 6.5); return linie(Pw(0, -49.7, SPRUNG(-49.7) - .6), e, '#4a4a4a', .6) + linie(Pw(-1.8, -50.1, SPRUNG(-50) - 2.2), Pw(1.8, -50.1, SPRUNG(-50) - 2.2), '#4a4a4a', .5)
      + `<path d="M${r1(e[0] - 2.4 * e[3])} ${r1(e[1] - 1.8 * e[3])}Q${r1(e[0])} ${r1(e[1] + 1.8 * e[3])} ${r1(e[0] + 2.4 * e[3])} ${r1(e[1] - 1.8 * e[3])}" fill="none" stroke="#4a4a4a" stroke-width="${r1(.6 * e[3])}" stroke-linecap="round"/>`; },
    bordkanone: () => { const g = [[-2.4, -36], [2.4, -36], [2.4, -31], [-2.4, -31]]; return loft(K, g.map(([u, v]) => W(u, v, SPRUNG(v))), g.map(([u, v]) => W(u, v, SPRUNG(v) + 1.6)), '#6b4a2a', st, [b.x + s * 33.5, b.y - c * 33.5])
      + [[-2.7, -35], [2.7, -35], [-2.7, -32], [2.7, -32]].map(([u, v]) => { const p = Pw(u, v, SPRUNG(v) + .8); return `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r1(.9 * p[3])}" fill="#4a3424"/>`; }).join('') + linie(Pw(0, -32, SPRUNG(-32) + 2.2), Pw(0, -44, SPRUNG(-44) + 3.6), '#b8893a', 2.2); },
    glocke: () => { const z0 = SPRUNG(-38), g = Pw(5, -40.4, z0 + 5.4); return linie(Pw(5, -38, z0), Pw(5, -38, z0 + 7.2), '#5f5446', .6) + linie(Pw(5, -38, z0 + 7), Pw(5, -40.4, z0 + 7), '#5f5446', .5)
      + `<path d="M${r1(g[0] - 1 * g[3])} ${r1(g[1] - 1.4 * g[3])}H${r1(g[0] + 1 * g[3])}L${r1(g[0] + 1.6 * g[3])} ${r1(g[1] + 1.2 * g[3])}H${r1(g[0] - 1.6 * g[3])}Z" fill="#d9a93b"${tin}/>`; },
    radar: () => { const p = Pw(0, 10, roof + 5.4); return linie(Pw(0, 10, roof), Pw(0, 10, roof + 4.4), '#5f5446', .6) + `<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(3.6 * p[3])}" ry="${r1(2 * p[3])}" fill="#f3f1ea"${tin}/>`; },
    suchscheinwerfer: () => { const p = Pw(5, 0, roof + 3); return linie(Pw(5, 0, roof), Pw(5, 0, roof + 2), '#5f5446', .7) + `<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(1.8 * p[3])}" ry="${r1(1.4 * p[3])}" fill="#c9ced2"${tin}/><ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(.9 * p[3])}" ry="${r1(.8 * p[3])}" fill="#fff6c8"/>`; },
    kajak: () => { const li = [], re = []; for (let v = -1; v <= 17.01; v += 1.5) { const w = 2.3 * Math.sin(Math.PI * (v + 1) / 18); li.push(Pw(-w, v, roof + 1.4)); re.unshift(Pw(w, v, roof + 1.4)); }
      const o = Pw(0, 8, roof + 1.6); return `<path d="${pfad([...li, ...re])}" fill="#e8a33a"${tin}/><ellipse cx="${r1(o[0])}" cy="${r1(o[1])}" rx="${r1(1.1 * o[3])}" ry="${r1(1.8 * o[3])}" fill="#3a2e24"/>`; },
    solar: () => deckel(K, [[-8, 2], [8, 2], [8, 15], [-8, 15]].map(([u, v]) => W(u, v, roof + .9)), '#2a3f5a', st) + [-2.7, 2.7].map(u => linie(Pw(u, 2, roof + 1), Pw(u, 15, roof + 1), '#6f8fb0', .15)).join('') + linie(Pw(-8, 8.5, roof + 1), Pw(8, 8.5, roof + 1), '#6f8fb0', .15),
    antenne: () => linie(Pw(.8, 12, KAB.z1 + 19), Pw(.8, 12, KAB.z1 + 33), '#3a3a3a', .35),
    wimpel: () => `<path d="${pfad([Pw(0, 12, KAB.z1 + 20.4), Pw(4.4, 16.6, KAB.z1 + 19.4), Pw(0, 12, KAB.z1 + 18.2)])}" fill="#2f4f80"${tin}/>`,
    bimini: () => { const ec = [[-14, 25, 38], [14, 25, 38], [14, 45, 36], [-14, 45, 36]]; return [[-16, 24], [16, 24], [-16, 46], [16, 46]].map(([u, v]) => linie(Pw(u, v, SPRUNG(v)), Pw(Math.sign(u) * 14, v < 30 ? 25 : 45, v < 30 ? 38 : 36), '#8a8f93', .45)).join('')
      + deckel(K, ec.map(p => W(...p)), '#2f6f8f', st, ' opacity=".86"') + [31, 38].map(v => linie(Pw(-14, v, 37.4), Pw(14, v, 37.4), '#25596f', .25)).join(''); },
    steuerrad: () => { const g = [[-10, 30], [-4, 30], [-4, 34], [-10, 34]], r = kreis([-7, 34.6, fz + 9.4], uAx, zAx, 3.2);
      return loft(K, g.map(([u, v]) => W(u, v, fz)), g.map(([u, v]) => W(u, v, fz + 7)), F('holz'), st, [b.x + (-7) * c - 32 * s, b.y + (-7) * s + 32 * c]) + deckel(K, g.map(([u, v]) => W(u, v, fz + 7)), F('holz'), st)
        + zug([...r, r[0]], '#7a4d2a', .8) + [0, 4, 8, 12].map(i => linie(r[i], r[i + 8 > 15 ? i - 8 : i + 8], '#7a4d2a', .35)).join(''); },
    flagge: () => { const z0 = SPRUNG(50), top = [6.5, 56, z0 + 15]; return linie(Pw(4, 50.5, z0 + 1), Pw(...top), '#5f5446', .45)
      + ['#222', '#dd0000', '#ffce00'].map((fa, i) => `<path d="${pfad([Pw(top[0], top[1], top[2] - i * 1.4), Pw(top[0] + 5, top[1] + 5, top[2] - i * 1.4 - .6), Pw(top[0] + 5, top[1] + 5, top[2] - (i + 1) * 1.4 - .6), Pw(top[0], top[1], top[2] - (i + 1) * 1.4)])}" fill="${fa}"${i === 0 && st.laviert ? '' : ''}/>`).join(''); },   /* Flagge weht schräg nach achtern, damit man sie von der Seite und von achtern sieht */
    angel: () => { const tip = Pw(-20, 60, SPRUNG(47) + 24); return linie(Pw(-13, 47, SPRUNG(47) + 5.5), tip, '#6b4a2a', .5) + linie(tip, Pw(-22, 66, 0), '#e8e8e8', .12); },
    grill: () => { const p = Pw(12.5, 49, SPRUNG(49) + 6.4); return linie(Pw(12.5, 49, SPRUNG(49) + 5.5), p, '#5f5446', .5) + `<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(2.2 * p[3])}" ry="${r1(1.5 * p[3])}" fill="#333"${tin}/>`; },
    badeleiter: () => { const z0 = SPRUNG(50) - 1, z1 = b.unterwasser ? -4 : 0; return [9, 12.6].map(u => linie(Pw(u, 50.7, z0), Pw(u, 51.4, z1), '#c9ced2', .4)).join('') + [0, 1, 2, 3, 4].map(i => { const z = z0 - i * 2.4; return z < z1 ? '' : linie(Pw(9, 50.8 + i * .14, z), Pw(12.6, 50.8 + i * .14, z), '#c9ced2', .35); }).join(''); },
    rettungsring: () => { const r = kreis([sd0 * 18.6, 27, SPRUNG(27) + 2.6], vAx, zAx, 2.8); return zug([...r, r[0]], '#e8642c', 1.1) + `<path d="M${r.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}Z" fill="none" stroke="#fff" stroke-width="${r1(1.1 * r[0][3])}" stroke-dasharray="${r1(1.6 * r[0][3])} ${r1(1.6 * r[0][3])}"/>`; },
    fenderset: () => [['#e8642c', -14], ['#2f6f8f', -6], ['#e2b23c', 2]].map(([fa, v]) => { const p = Pw(sd0 * 19.7, v, SPRUNG(v) - 5.2); return linie(Pw(sd0 * 19, v, SPRUNG(v) + .4), p, '#5f5446', .2) + `<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(1.8 * p[3])}" ry="${r1(3.4 * p[3])}" fill="${fa}"${tin}/>`; }).join('')
  };
  const ORT = {bug: [0, -40, 12], dach: [0, 8, 30], mast: [0, 12, 46], ueber: [0, 35, 38], steuer: [-7, 32, 14], heck: [0, 50, 18], spiegel: [11, 51, 6], bordwand: [sd0 * 19, 10, 10]};
  for (const [pl, o] of Object.entries(ORT)) { const id = teilAuf(pl); if (!id || !ex[id]) continue; let t = Pw(...o)[2]; if (pl === 'ueber') t -= 40; if (pl === 'bordwand' || pl === 'spiegel') t -= 3; teile.push({t, s: ex[id]()}); }
  /* v5.90 (A90): Einzelheiten für die nahen Einstellungen: Name und Heimathafen am Spiegel, Heckkorb, Klampen */
  const hn = [-s, c, 0];
  /* Name am Spiegel links und rechts vom Motorschaft geteilt (wie in boot.js), Heimathafen darunter */
  if (dot(hn, bl) < 0) { const nm = (window.BOOT && BOOT.name && BOOT.name()) || 'FRIEDA', sx = Math.abs(Math.cos(b.kurs - K.yaw)), n2 = Math.ceil(nm.length / 2);
    if (sx > .35) { const txt = (u, z, t2, gr, farbe, anker) => { const m = P(K, ...W(u, 50.3, z)); return `<g transform="translate(${r1(m[0])} ${r1(m[1])}) scale(${r1(sx * 100) / 100} 1)"><text text-anchor="${anker}" font-family="Georgia,serif" font-weight="700" font-size="${r1(gr * m[3])}" fill="${farbe}">${t2}</text></g>`; };
      const vorn = Math.cos(b.kurs - K.yaw) > 0, l = vorn ? 'end' : 'start', r = vorn ? 'start' : 'end';
      teile.push({t: P(K, ...W(0, 50.3, 8))[2] - 1, s: txt(-5, 4.6, nm.slice(0, n2), 3.2, F('streifen'), l) + txt(5, 4.6, nm.slice(n2), 3.2, F('streifen'), r) + txt(-5, 2.2, 'KUTTERS-', 1.5, F('unterwasser'), l) + txt(5, 2.2, 'HAVEN', 1.5, F('unterwasser'), r)}); } }
  const heckkorb = [[-15, 34], [-15.5, 46], [-11, 50], [11, 50], [15.5, 46], [15, 34]].map(([u, v]) => P(K, ...W(u, v, SPRUNG(v) + 5.5)));
  const stuetzen = [[-15.5, 46], [-11, 50], [11, 50], [15.5, 46]].map(([u, v]) => [P(K, ...W(u, v, SPRUNG(v))), P(K, ...W(u, v, SPRUNG(v) + 5.5))]);
  teile.push({t: P(K, ...W(0, 46, 16))[2] - 4, s: `<path d="M${heckkorb.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}" fill="none" stroke="#8d969c" stroke-width="${r1(.9 * heckkorb[2][3])}" stroke-linejoin="round"/>` + stuetzen.map(([a, e]) => `<path d="M${r1(a[0])} ${r1(a[1])}L${r1(e[0])} ${r1(e[1])}" stroke="#8d969c" stroke-width="${r1(.7 * a[3])}"/>`).join('')});
  for (const [u, v] of [[-8, -40], [8, -40], [-14, 46], [14, 46]]) { const p = P(K, ...W(u, v, SPRUNG(v) + .6)); teile.push({t: p[2], s: `<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(1.6 * p[3])}" ry="${r1(.8 * p[3])}" fill="#4a4f55"/>`}); }
  /* Bugkorb */
  const korb = [[-9, -36], [-4, -45], [0, -49], [4, -45], [9, -36]].map(([u, v]) => P(K, ...W(u, v, SPRUNG(v) + 5)));
  teile.push({t: P(K, ...W(0, -44, 18))[2], s: `<path d="M${korb.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L')}" fill="none" stroke="#8d969c" stroke-width="${r1(1.1 * korb[2][3])}" stroke-linejoin="round"/>`});
  /* Außenborder am Heck */
  const mo = [[-4, 50], [4, 50], [4, 57], [-4, 57]];
  const moU = mo.map(([u, v]) => W(u, v, 4)), moO = mo.map(([u, v]) => W(u, v, 15));
  const motorBand = (a, bb, c2, d) => { const m = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k]; return `<path d="${pfad([m(a, d, .62), m(bb, c2, .62), m(bb, c2, .7), m(a, d, .7)].map(p => P(K, p[0], p[1], p[2])))}" fill="#c0392b"/>`; };
  teile.push({t: P(K, ...W(0, 54, 8))[2], s: deckel(K, [[-2.6, 50.6], [2.6, 50.6], [2.6, 56], [-2.6, 56]].map(([u, v]) => W(u, v, .8)), '#2a2d31', st) + loft(K, moU, moO, F('motor'), st, [b.x - s * 53.5, b.y + c * 53.5], motorBand) + deckel(K, moO, F('motor'), st) + (() => { const a = P(K, ...W(0, 53, 4)), e = P(K, ...W(0, 53, b.wasserblick ? 0 : -3)); return `<path d="M${r1(a[0])} ${r1(a[1])}L${r1(e[0])} ${r1(e[1])}" stroke="${F('motor')}" stroke-width="${r1(2.2 * a[3])}"/>`; })()});
  /* Fender an der Seite, die zu uns zeigt */
  for (const [u, v] of [[19.6, -6], [19.6, 18], [-19.6, -6], [-19.6, 18]]) { const n = [c * Math.sign(u), s * Math.sign(u), 0]; if (dot(n, bl) >= 0 || !b.fender) continue; const p = P(K, ...W(u, v, SPRUNG(v) - 6));
    teile.push({t: p[2] - 2, s: `<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(2.3 * p[3])}" ry="${r1(4.2 * p[3])}" fill="${F('fender')}"${st.laviert ? ` stroke="${TINTE}" stroke-width="${st.w * .6}"` : ''}/>`}); }
  /* Crew als aufrechte Figuren */
  let handAn = null;
  for (const m of (b.crew || [])) {
    const tauch = m.ab != null ? Math.max(0, (m.ab - .35) / .65) : m.auf != null ? Math.max(0, 1 - m.auf / .65) : 0;   /* v5.94 (A118): beim Hinuntergehen in die Kajüte bücken, tiefer, ausblenden; beim Herauskommen umgekehrt */
    const z = m.wasser ? -16 + Math.sin(t * 2.2) * .8 : (m.z != null ? m.z : deckZ(m.u, m.v)) + (m.sprung || 0) - tauch * 11;
    const w = W(m.u, m.v, z), p = P(K, w[0], w[1], w[2]);
    if (m.weg || b.spiegel) continue;
    /* Blickrichtung auf dem Bildschirm: Richtung der Figur (lokal) → Welt → Bildschirm */
    const rh = m.richt != null ? m.richt : 0, gx = Math.cos(b.kurs + rh), gy = Math.sin(b.kurs + rh);
    const vx = -gy * 0 + Math.sin(b.kurs + rh), vy = -Math.cos(b.kurs + rh);
    const a = P(K, w[0], w[1], w[2]), e2 = P(K, w[0] + vx * 10, w[1] + vy * 10, w[2]), sx = e2[0] - a[0], sy = e2[1] - a[1];
    let bl2 = 'seite', spiegel = sx < 0;
    if (Math.abs(sy) > Math.abs(sx) * 1.15) { bl2 = sy > 0 ? 'vorn' : 'ruecken'; spiegel = false; }
    if (m.blick) bl2 = m.blick;
    const id = figurenId(figuren, m.id, bl2, m.pose || 'stehen', m.gang);
    const sc = p[3] * .245 * (m.gross || 1);
    const deck = tauch > .4 ? ` opacity="${r1(Math.max(0, 1 - (tauch - .4) / .6) * 100) / 100}"` : '';
    let use = `<use href="#${id}" transform="translate(${r1(p[0])} ${r1(p[1])}) scale(${r1((spiegel ? -sc : sc) * 1000) / 1000} ${r1(sc * 1000) / 1000})"${deck}/>`;
    if (m.pose === 'pinne' && !m.gehWeg && window.FIGUREN && FIGUREN.handPinne) { const hl = FIGUREN.handPinne(m.id, {blick: bl2}); if (hl) handAn = [p[0] + (spiegel ? -hl[0] : hl[0]) * sc, p[1] + hl[1] * sc, p[2] + (m.vorn || 0)]; }
    if (m.wasser) { const wl = P(K, w[0], w[1], 0)[1] + 1, cid = 'rclip' + m.id; use = `<clipPath id="${cid}"><rect x="${r1(p[0] - 60 * sc)}" y="${r1(p[1] - 130 * sc)}" width="${r1(120 * sc)}" height="${r1(wl - (p[1] - 130 * sc))}"/></clipPath><g clip-path="url(#${cid})">${use}</g><ellipse cx="${r1(a[0])}" cy="${r1(P(K, w[0], w[1], 0)[1])}" rx="${r1(9 * p[3])}" ry="${r1(9 * p[3] * Math.sin(K.e) * .5)}" fill="none" stroke="#fff" stroke-width="${r1(.9 * p[3])}" opacity=".7"/>`; }
    teile.push({t: p[2] + (m.vorn || 0), s: use, nass: !!m.wasser});
  }
  /* Pinne am Außenborder: frei liegend oder bis in die Hand dessen, der steuert (A117) */
  if (pinneAn && !b.spiegel) { const kopf = Pw(0, 50.5, 13.2);
    if (handAn) { const g = [kopf[0] + (handAn[0] - kopf[0]) * .82, kopf[1] + (handAn[1] - kopf[1]) * .82, 0, kopf[3]];
      teile.push({t: handAn[2] + .05, s: linie(kopf, [handAn[0], handAn[1], 0, kopf[3]], F('holz'), 1.1) + `<path d="M${r1(g[0])} ${r1(g[1])}L${r1(handAn[0])} ${r1(handAn[1])}" stroke="#2a2d31" stroke-width="${r1(1.4 * kopf[3])}" stroke-linecap="round"/>`}); }
    else teile.push({t: Pw(-3, 46, 13)[2] - 2, s: linie(kopf, Pw(-5.6, 41.8, 12.4), F('holz'), 1.1) + linie(Pw(-4.4, 43.6, 12.6), Pw(-5.6, 41.8, 12.4), '#2a2d31', 1.4)}); }
  /* v5.89 (Nutzer: „Wenn Hinnerk nach vorne geht, dann verschwindet er am Ende unterm Deck“): Das Boot wird als ein Gegenstand sortiert.
     Rumpf und Deck kommen immer zuerst, alles an Bord danach von hinten nach vorn; wer im Wasser hinter dem Boot ist, kommt vor den Rumpf. */
  const mitteT = P(K, b.x, b.y, 0)[2], [rumpf, ...rest] = teile;
  rest.sort((x, y) => y.t - x.t);
  const davor = rest.filter(q => q.nass && q.t > mitteT), dahinter = rest.filter(q => !(q.nass && q.t > mitteT));
  return [{t: mitteT, s: davor.map(q => q.s).join('') + rumpf.s + dahinter.map(q => q.s).join('')}];
}
/* v5.94 (A115): Rumpfwand als eine Fläche. Früher war jede Teilfläche einzeln schattiert (sichtbare Stückelung in der Rundung, Haarlinien
   zwischen den Flächen). Jetzt: je zusammenhängendem sichtbarem Stück ein Pfad, Licht als weicher Verlauf über die Breite, Streifen als ein Band. */
let verlaufNr = 0;
function rumpfGlatt(K, ru, ro, F, st, mitte, streifen, spiegel) {
  const b = blick(K), n = ru.length, sicht = [], licht = [];
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = ro[i], c = ro[j]; let nn = [c[1] - a[1], -(c[0] - a[0]), 0]; const l = Math.hypot(nn[0], nn[1]) || 1; nn = [nn[0] / l, nn[1] / l, 0];
    if (nn[0] * ((a[0] + c[0]) / 2 - mitte[0]) + nn[1] * ((a[1] + c[1]) / 2 - mitte[1]) < 0) nn = [-nn[0], -nn[1], 0];
    sicht[i] = dot(nn, b) < 0; licht[i] = hell(nn); }
  const laeufe = [];
  for (let i = 0; i < n; i++) if (sicht[i] && !sicht[(i - 1 + n) % n]) { const r = []; for (let k = i; sicht[k] && r.length < n; k = (k + 1) % n) r.push(k); laeufe.push(r); }
  if (!laeufe.length && sicht[0]) laeufe.push([...Array(n).keys()]);
  const mix = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k];
  const zug = pts => pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L');
  let out = '';
  for (const r of laeufe) {
    const ecken = [...r, (r[r.length - 1] + 1) % n], oben = ecken.map(k => P(K, ...ro[k])), unten = ecken.map(k => P(K, ...ru[k]));
    const d = 'M' + zug([...oben, ...unten.slice().reverse()]) + 'Z', xs = [...oben, ...unten].map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), id = 'rgl' + (verlaufNr = (verlaufNr + 1) % 1e6);
    const stops = r.map((k, i) => [((oben[i][0] + oben[i + 1][0]) / 2 - x0) / ((x1 - x0) || 1), (1 - licht[k]) * .5]).sort((u, v) => u[0] - v[0]);
    out += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${r1(x0)}" y1="0" x2="${r1(x1)}" y2="0">${stops.map(([o, dd]) => `<stop offset="${Math.round(o * 1000) / 1000}" stop-color="#1b1209" stop-opacity="${Math.round(dd * 100) / 100}"/>`).join('')}</linearGradient>`
      + `<path d="${d}" fill="${F('rumpf')}"/><path d="${d}" fill="url(#${id})"/>`;
    if (streifen) { const band = (k0, k1, farbe, o = '') => `<path d="M${zug([...ecken.map(k => P(K, ...mix(ru[k], ro[k], k0))), ...ecken.slice().reverse().map(k => P(K, ...mix(ru[k], ro[k], k1)))])}Z" fill="${farbe}"${o}/>`;
      out += band(0, .07, F('unterwasser')) + band(.72, .84, F('streifen')) + band(.93, 1, '#6b4426'); }
    if (st.laviert && !spiegel) out += `<path d="M${zug([oben[0], ...unten, oben[oben.length - 1]])}" fill="none" stroke="${TINTE}" stroke-width="${st.w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  return out;
}
/* v5.93 (A108, Nutzer: „Bei Nacht sollte das Boot auch eine leichte Spiegelung vom Wasser geben“): Spiegelbild = dasselbe Boot mit umgedrehter Höhe,
   nur die großen Formen (Rumpf mit Streifen, Kajüte, Dach, Mast, Motor); erst Kajüte, dann Rumpf, weil von unten gesehen der Rumpf davor liegt */
function spiegelBoot(K, b, st, W, F, mitte) {
  const st2 = {...st, laviert: false}, c = Math.cos(b.kurs), s = Math.sin(b.kurs);
  const ru = RING.map(([u, v]) => W(u * .9, v * .97, -.5)), ro = RING.map(([u, v]) => W(u, v, SPRUNG(v)));
  const streifen = (a, bb, c2, d) => { const m = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k];
    return `<path d="${pfad([m(a, d, .72), m(bb, c2, .72), m(bb, c2, .84), m(a, d, .84)].map(p => P(K, p[0], p[1], p[2])))}" fill="${F('streifen')}"/>`; };
  const kabU = [[-KAB.x, KAB.y0], [KAB.x, KAB.y0], [KAB.x, KAB.y1], [-KAB.x, KAB.y1]].map(([u, v]) => W(u, v, SPRUNG(v)));
  const kabO = [[-KAB.x, KAB.y0 + 3], [KAB.x, KAB.y0 + 3], [KAB.x, KAB.y1], [-KAB.x, KAB.y1]].map(([u, v]) => W(u * .96, v, KAB.z1));
  const m0 = P(K, ...W(0, 12, KAB.z1 + 1.6)), m1 = P(K, ...W(0, 12, KAB.z1 + 21));
  const mo = [[-4, 50], [4, 50], [4, 57], [-4, 57]];
  let x = `<path d="M${r1(m0[0])} ${r1(m0[1])}L${r1(m1[0])} ${r1(m1[1])}" stroke="${F('motor')}" stroke-width="${r1(.9 * m0[3])}"/>`
    + loft(K, kabU, kabO, F('rumpf'), st2, [b.x - s * 8, b.y + c * 8]) + deckel(K, kabO, F('dach'), st2)
    + loft(K, mo.map(([u, v]) => W(u, v, 4)), mo.map(([u, v]) => W(u, v, 15)), F('motor'), st2, [b.x - s * 53.5, b.y + c * 53.5])
    + rumpfGlatt(K, ru, ro, F, st2, mitte, true, true);
  return [{t: P(K, b.x, b.y, 0)[2], s: x}];
}
/* Figuren einmal als <g> in <defs> anlegen, dann nur noch mit <use> zeigen (schnell) */
function figurenId(figuren, id, blick2, pose, gang) {
  const ph = gang ? Math.round((gang.t % 1) * 12) % 12 : -1, key = `rf-${id}-${blick2}-${pose}-${gang ? gang.art + ph : 'x'}`;
  if (!figuren.has(key) && window.FIGUREN) {
    const o = {blick: blick2, pose, dreh: false}; if (gang) o.gang = {art: gang.art, t: ph / 12};
    const g = `<g id="${key}">${FIGUREN.figur(id, o)}</g>`; figuren.set(key, g); (figuren.neuListe = figuren.neuListe || []).push(g);
  }
  return key;
}

/* ---------- Wasser ---------- */
const zufall = (a, b) => { const h = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return h - Math.floor(h); };
/* große, ruhige Farbflecken auf dem Wasser (wie lasierte Wasserfarbe) und lange Dünungsbänder */
function wasserFlecken(K, t, st) {
  const g = 150, out = [], R = 640 / K.s;
  for (let gy = Math.floor((K.y - R * 1.4) / g); gy <= Math.ceil((K.y + R) / g); gy++) for (let gx = Math.floor((K.x - R) / g); gx <= Math.ceil((K.x + R) / g); gx++) {
    const r = zufall(gx, gy), x = gx * g + r * g, y = gy * g + zufall(gy, gx) * g, p = P(K, x, y, 0); if (p[1] < -200 || p[1] > K.H + 200) continue;
    const hell = r > .5, rx = (60 + r * 90) * p[3], ry = rx * Math.sin(K.e) * (.5 + zufall(gx + 3, gy) * .4);
    out.push(`<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(rx)}" ry="${r1(ry)}" fill="url(#raum-fl-${hell ? 'h' : 'd'})"/>`);
  }
  /* Dünung: lange, leicht gebogene Bänder quer zur Windrichtung, wandern langsam */
  const dg = 70;
  for (let i = Math.floor((K.y - R * 1.4) / dg); i <= Math.ceil((K.y + R) / dg); i++) {
    const y = i * dg + ((t * 9) % dg), a = P(K, K.x - R, y + 25, 0), m = P(K, K.x, y + Math.sin(i) * 12, 0), e = P(K, K.x + R, y - 25, 0);
    out.push(`<path d="M${r1(a[0])} ${r1(a[1])}Q${r1(m[0])} ${r1(m[1])} ${r1(e[0])} ${r1(e[1])}" fill="none" stroke="#21566f" stroke-width="${r1(2.2 * m[3])}" opacity=".07" stroke-linecap="round"/>`);
  }
  return out.join('');   /* v5.90: ohne Filter (A91 Flackern) */
}
/* ---------- v5.92 (A103, Nutzer 05.12.2026: „Liebe reinstecken, besonders für die Wellen … mehrere Vorschläge … vom Stil her wieder ein bisschen zurück“) ----------
   Vier Wasser-Stile zum Vergleichen, alle ohne SVG-Filter (Flackern): Feder laviert (Waschungen und Tusche-Kringel), Glasplatten (weiche Bänder und
   Lichtfunken wie die Filmbühne), Kinderbuch (flache Farbe, Bogenreihen wie bei Pettersson und Findus), Aquarell (nasse Flecken, Körnung). */
/* v5.93/v5.94: Stile auf der Grafikkarte (wasser.js) und gezeichnet (SVG, wie v5.92). Ohne WebGL fallen die neuen auf „Glasplatten (gezeichnet)“ zurück. */
const WASSER = {kulisse: 'Glasscheiben-Reihen (neu)', papier: 'Papiertheater (neu)', glas: 'Glasplatten (gezeichnet)', feder: 'Feder laviert (gezeichnet)', kind: 'Kinderbuch (gezeichnet)', aqua: 'Aquarell (gezeichnet)', jetzt: 'Bisher (gezeichnet)', scheiben: 'Grafikkarte (v5.94)'};
const WASSER_GL = {scheiben: 1, comic: 1, baender: 1, natur: 1};   /* v5.94 (A112): nur diese rechnet die Grafikkarte; die gezeichneten Wellen von v5.92 sind wieder da */
const WETTER = {klar: 'Klar', dunst: 'Diesig', nebel: 'Nebel', regen: 'Regen'};
const ZEIT = {morgen: 'Morgen', tag: 'Tag', abend: 'Abend', nacht: 'Nacht'};
const SEE = ['Spiegelglatt', 'Leicht', 'Mittel', 'Rau'];
function rasterWasser(K, g, fn) {
  const R = 560 / K.s, out = [];
  for (let gy = Math.floor((K.y - R * 1.4) / g); gy <= Math.ceil((K.y + R) / g); gy++) for (let gx = Math.floor((K.x - R) / g); gx <= Math.ceil((K.x + R) / g); gx++) {
    const rnd = zufall(gx, gy), x = gx * g + rnd * g * .8, y = gy * g + zufall(gy, gx) * g * .7, p = P(K, x, y, 0);
    if (p[0] < -40 || p[0] > K.W + 40 || p[1] < -40 || p[1] > K.H + 40) continue; const q = fn(p, rnd, gx, gy, x, y); if (q) out.push(q); }
  return out.join('');
}
function baender(K, t, dg, farben, op, wellig, breit) {
  const R = 620 / K.s, out = [];
  for (let i = Math.floor((K.y - R * 1.4) / dg); i <= Math.ceil((K.y + R) / dg); i++) {
    const y = i * dg + ((t * 7) % dg), a = P(K, K.x - R, y + wellig, 0), m = P(K, K.x, y + Math.sin(i * 1.7) * wellig, 0), e = P(K, K.x + R, y - wellig, 0);
    const a2 = P(K, K.x - R, y + wellig + breit, 0), m2 = P(K, K.x, y + Math.sin(i * 1.7) * wellig + breit, 0), e2 = P(K, K.x + R, y - wellig + breit, 0);
    out.push(`<path d="M${r1(a[0])} ${r1(a[1])}Q${r1(m[0])} ${r1(m[1])} ${r1(e[0])} ${r1(e[1])}L${r1(e2[0])} ${r1(e2[1])}Q${r1(m2[0])} ${r1(m2[1])} ${r1(a2[0])} ${r1(a2[1])}Z" fill="${farben[((i % farben.length) + farben.length) % farben.length]}" opacity="${op}"/>`); }
  return out.join('');
}
function wasserStil(K, t, ws) {
  if (ws === 'feder') return baender(K, t, 58, ['#4f8696', '#a7cbcc'], .14, 16, 26) + rasterWasser(K, 34, (p, rnd) => { const f = p[3], w = (4 + rnd * 7) * f, h = 2.6 * f, a = .5 + .5 * Math.sin(t * 1.2 + rnd * 9);
    if (rnd < .45) return ''; if (rnd > .93) return `<ellipse cx="${r1(p[0])}" cy="${r1(p[1] - h)}" rx="${r1(1.6 * f)}" ry="${r1(1 * f)}" fill="#fbfaf3" opacity="${r1((.4 + a * .4) * 100) / 100}"/>`;
    return `<path d="M${r1(p[0] - w)} ${r1(p[1])}q${r1(w / 2)} ${r1(-h)} ${r1(w)} 0t${r1(w)} 0" fill="none" stroke="#2c5f78" stroke-width="${r1(Math.max(.5, .7 * f))}" opacity="${r1((.35 + a * .25) * 100) / 100}" stroke-linecap="round"/>`; });
  if (ws === 'glas') return baender(K, t, 44, ['#c6dcd8', '#6f9a9c', '#a9c7c3'], .16, 6, 18) + rasterWasser(K, 40, (p, rnd) => { if (rnd < .8) return ''; const f = p[3], a = .5 + .5 * Math.sin(t * 2.1 + rnd * 20);
    return `<path d="M${r1(p[0] - 4 * f)} ${r1(p[1])}h${r1(8 * f)}" stroke="#fffdf2" stroke-width="${r1(Math.max(.6, 1.1 * f))}" opacity="${r1(a * 70) / 100}" stroke-linecap="round"/>`; });
  if (ws === 'kind') { const R = 560 / K.s, out = []; const dg = 30, dx = 26;
    for (let i = Math.floor((K.y - R * 1.4) / dg); i <= Math.ceil((K.y + R) / dg); i++) for (let j = Math.floor((K.x - R) / dx); j <= Math.ceil((K.x + R) / dx); j++) {
      if (j % 4 !== 0 || zufall(i, j) < .3) continue; const x = j * dx + (i % 2 ? dx * 1.5 : 0) + Math.sin(t * .8 + i) * 4, y = i * dg, p = P(K, x, y, 0), f = p[3]; if (p[0] < -60 || p[0] > K.W + 60 || p[1] < -30 || p[1] > K.H + 30) continue;
      /* Bogenkette wie im Kinderbuch: drei Bögen aneinander */
      out.push(`<path d="M${r1(p[0] - 21 * f)} ${r1(p[1])}q${r1(7 * f)} ${r1(-5 * f)} ${r1(14 * f)} 0q${r1(7 * f)} ${r1(-5 * f)} ${r1(14 * f)} 0q${r1(7 * f)} ${r1(-5 * f)} ${r1(14 * f)} 0" fill="none" stroke="#e1f0ee" stroke-width="${r1(Math.max(.7, 1.5 * f))}" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`); }
    return out.join(''); }
  if (ws === 'aqua') return rasterWasser(K, 110, (p, rnd, gx, gy) => { const rx = (80 + rnd * 120) * p[3], ry = rx * Math.sin(K.e) * (.45 + zufall(gx + 5, gy) * .4);
      return `<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(rx)}" ry="${r1(ry)}" fill="url(#raum-aq-${Math.floor(rnd * 4)})"/>`; })
    + rasterWasser(K, 22, (p, rnd) => rnd > .7 ? `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r1(Math.max(.5, .8 * p[3]))}" fill="${rnd > .9 ? '#fbfaf3' : '#1f4f66'}" opacity="${rnd > .9 ? .55 : .18}"/>` : '');
  return null;
}
/* v5.93 (A105, A107): Tageszeit und Wetter getrennt. Die Welt (SVG) wird je Tageszeit mit einem CSS-Filter getönt (kein SVG-Filter, kein Flackern);
   Nebel, Regen und die Lichter liegen als eigene Ebene davor. Ohne WebGL zeichnet glitzerSVG den Pfad von Sonne und Mond, aber nur auf dem Wasser (A107). */
const TINT_Z = {morgen: 'sepia(.12) saturate(1.05) brightness(1.03)', tag: '', abend: 'sepia(.3) saturate(1.22) brightness(.9) hue-rotate(-12deg)', nacht: 'brightness(.45) saturate(.55) hue-rotate(15deg)'};
const TINT_W = {klar: '', dunst: 'saturate(.88) contrast(.94) brightness(1.03)', nebel: 'saturate(.6) contrast(.82) brightness(1.08)', regen: 'saturate(.72) brightness(.9) contrast(.95)'};
function atmoVorn(K, t, zeit, w, lichter, mitGL, uid) {
  const W = K.W, H = K.H, nacht = zeit === 'nacht'; let s = '';
  const nf = nacht ? '#3a4766' : zeit === 'abend' ? '#f3d2b4' : zeit === 'morgen' ? '#fbe9dc' : '#f2f3ef';
  const banken = (n, op, tempo) => `<defs><radialGradient id="${uid}-bk"><stop offset="0" stop-color="${nf}" stop-opacity=".6"/><stop offset="1" stop-color="${nf}" stop-opacity="0"/></radialGradient></defs>`
    + Array.from({length: n}, (_, i) => { const x = ((i * 230 + t * (tempo + i * 3)) % (W + 500)) - 250, y = H * (.1 + i * (.8 / n)); return `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${W * .85}" ry="${H * .08}" fill="url(#${uid}-bk)" opacity="${op}"/>`; }).join('');
  if (w === 'dunst') s += `<rect width="${W}" height="${H}" fill="${nf}" opacity="${mitGL ? .1 : .2}"/>` + banken(3, .45, 5);
  if (w === 'nebel') s += `<rect width="${W}" height="${H}" fill="${nf}" opacity="${mitGL ? .28 : .42}"/>` + banken(5, .9, 8);
  if (w === 'regen') { s += `<rect width="${W}" height="${H}" fill="#5f6f78" opacity="${nacht ? .1 : .16}"/>`;
    for (let i = 0; i < 90; i++) { const x = ((i * 97.3 + t * 40) % (W + 40)) - 20, y = ((i * 53.7 + t * 620) % (H + 40)) - 20; s += `<path d="M${r1(x)} ${r1(y)}l-4 16" stroke="#e8eef2" stroke-width="1" opacity="${nacht ? .25 : .42}"/>`; } }
  if (nacht) for (const l of lichter || []) s += `<circle cx="${r1(l.p[0])}" cy="${r1(l.p[1])}" r="${r1(l.r * l.p[3])}" fill="url(#raum-glut-${l.f})"/><circle cx="${r1(l.p[0])}" cy="${r1(l.p[1])}" r="${r1(Math.max(1.2, .9 * l.p[3]))}" fill="${l.f === 'w' ? '#fffbe6' : l.f === 'r' ? '#ff6a5a' : '#6dff9a'}"/>`;
  return s;
}
function glitzerSVG(K, t, zeit, yMin) {
  if (zeit !== 'abend' && zeit !== 'nacht' && zeit !== 'morgen') return '';
  const W = K.W, H = K.H, y0 = Math.max(yMin, 0), n = zeit === 'nacht' ? 30 : 46, xs = zeit === 'abend' ? .62 : zeit === 'morgen' ? .74 : .3, farbe = zeit === 'nacht' ? '#dfe8f2' : '#fff1c4';
  let s = '';
  for (let i = 0; i < n; i++) { const k = i / n, y = y0 + (H - y0) * k, x = W * (xs - k * .12) + Math.sin(i * 7.3 + t * 2) * (6 + k * 26), bw = (2.5 + zufall(i, 1) * 9) * (.4 + k * 1.5), a = .35 + .45 * (.5 + .5 * Math.sin(t * 3 + i * 1.7));
    s += `<path d="M${r1(x - bw)} ${r1(y)}h${r1(bw * 2)}" stroke="${farbe}" stroke-width="${r1(1 + k * 2)}" opacity="${r1(a * 100) / 100}" stroke-linecap="round"/>`; }
  return s;
}
function wellen(K, t, st, fahrtV, ws) {
  const neu = ws && ws !== 'jetzt' ? wasserStil(K, t, ws) : null; if (neu != null) return neu;
  const g = 30, out = [wasserFlecken(K, t, st)], ux = K.x, uy = K.y, R = 520 / K.s;
  for (let gy = Math.floor((uy - R * 1.3) / g); gy <= Math.ceil((uy + R * .9) / g); gy++) {
    for (let gx = Math.floor((ux - R) / g); gx <= Math.ceil((ux + R) / g); gx++) {
      const h = Math.sin(gx * 12.9898 + gy * 78.233) * 43758.5453, rnd = h - Math.floor(h);
      const x = gx * g + rnd * g * .8 + Math.sin(t * .6 + gy) * 3, y = gy * g + ((rnd * 7) % 1) * g * .7;
      const p = P(K, x, y, 0); if (p[0] < -30 || p[0] > K.W + 30 || p[1] < -30 || p[1] > K.H + 30) continue;
      const f = p[3], a = .5 + .5 * Math.sin(t * 1.3 + rnd * 9);
      if (rnd < .18) continue;   /* Lücken, damit es kein Muster wird */
      const w = (3 + rnd * rnd * 11) * f, schief = (zufall(gy, gx + 7) - .5) * 2.4 * f;
      if (rnd > .93) { /* kleine Schaumkrone */ out.push(`<path d="M${r1(p[0] - w)} ${r1(p[1])}q${r1(w)} ${r1(-3.2 * f)} ${r1(w * 2)} ${r1(schief)}" fill="#fbfaf3" opacity="${r1((.35 + a * .4) * 100) / 100}"/>`); continue; }
      out.push(`<path d="M${r1(p[0] - w)} ${r1(p[1])}q${r1(w * .5)} ${r1(-2.2 * f * (.6 + a * .4))} ${r1(w)} ${r1(schief * .5)}${rnd > .6 ? `q${r1(w * .5)} ${r1(1.4 * f)} ${r1(w)} ${r1(schief * .5)}` : ''}" fill="none" stroke="${st.laviert ? '#f4f0e2' : '#e9f4f7'}" stroke-width="${r1(Math.max(.5, (.6 + rnd * .7) * f))}" stroke-linecap="round" opacity="${r1((.18 + a * .32) * Math.min(1, f) * 100) / 100}"/>`);
      if (st.laviert && rnd > .72) out.push(`<path d="M${r1(p[0] - w * .8)} ${r1(p[1] + 3 * f)}q${r1(w * .8)} ${r1(-2 * f)} ${r1(w * 1.6)} 0" fill="none" stroke="#2c5f78" stroke-width="${r1(.7 * f)}" opacity=".35"/>`);
    }
  }
  return out.join('');
}
/* Kielwasser: Spur der letzten Heckpositionen als weißer, breiter werdender Streifen; Bugwelle als zwei Striche */
function kielwasser(K, b, spur, st) {
  if (!b.fahrt || spur.length < 3) return '';
  let s = '';
  const n = spur.length;
  for (let i = 1; i < n; i++) {
    const p0 = spur[i - 1], p1 = spur[i], k = i / n, alt = 1 - k, o = .7 * k;
    const dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    /* Propellerwasser: heller Streifen in der Mitte, hinten breiter und blasser */
    const br = 5 + alt * 12, a = P(K, p0[0] + nx * br, p0[1] + ny * br), c = P(K, p1[0] + nx * br, p1[1] + ny * br), d = P(K, p1[0] - nx * br, p1[1] - ny * br), e = P(K, p0[0] - nx * br, p0[1] - ny * br);
    s += `<path d="${pfad([a, c, d, e])}" fill="#d9eef0" opacity="${r1(o * 45) / 100}"/>`;
    /* Heckwellen: zwei Schaumkanten, die schräg auseinanderlaufen, aus losen Flecken */
    for (const sd of [-1, 1]) for (let j = 0; j < 2; j++) {
      const r = zufall(i * 3 + j, sd + p1[0] * .01), w = 10 + alt * 34 + r * 4, q = P(K, p1[0] + nx * sd * w + (r - .5) * 5, p1[1] + ny * sd * w + (zufall(j, i) - .5) * 5, 0);
      s += `<ellipse cx="${r1(q[0])}" cy="${r1(q[1])}" rx="${r1((1.6 + r * 2.4) * q[3])}" ry="${r1((1 + r) * q[3] * .6)}" fill="#fff" opacity="${r1(o * (.6 + r * .4) * 100) / 100}"/>`;
    }
  }
  const c = Math.cos(b.kurs), sn = Math.sin(b.kurs), W = (u, v) => [b.x + u * c - v * sn, b.y + u * sn + v * c];
  /* Bugwelle: schäumt am Bug auf und läuft gebogen nach achtern aus */
  for (const sd of [-1, 1]) {
    const a = P(K, ...W(sd * 2, -49)), m = P(K, ...W(sd * 21, -30)), e = P(K, ...W(sd * 36, 6));
    s += `<path d="M${r1(a[0])} ${r1(a[1])}Q${r1(m[0])} ${r1(m[1])} ${r1(e[0])} ${r1(e[1])}" fill="none" stroke="#fff" stroke-width="${r1(1.6 * a[3])}" opacity=".55" stroke-linecap="round"/>`;
    for (let i = 0; i < 7; i++) { const k = i / 7, u = sd * (3 + k * 30 + Math.sin(i * 7.1) * 1.5), v = -48 + k * 50, q = P(K, ...W(u + sd * 2, v)); s += `<ellipse cx="${r1(q[0])}" cy="${r1(q[1])}" rx="${r1((2.6 - k * 1.4) * q[3])}" ry="${r1((1.4 - k * .6) * q[3])}" fill="#fff" opacity="${r1((.75 - k * .5) * 100) / 100}"/>`; }
  }
  return s;
}

/* ---------- Szenen ---------- */
const PAUL = {rumpf: '#3f6b55', streifen: '#f3efe6', deck: '#d8cfb8', dach: '#e9e4d8', motor: '#2a2a2a'};
const CHARTER = {rumpf: '#f6f6f2', streifen: '#2f5f9a', deck: '#d9d4c8', dach: '#f0f0ec', motor: '#555'};
function hafenWelt(K, st, t) {
  /* Kai im Norden mit Häusern, Steg nach Süden, Molen mit Einfahrt im Süden */
  const obj = [];
  const kai = [[-420, -460], [420, -460], [420, -250], [-420, -250]];
  obj.push({t: P(K, 0, -250, 0)[2] + 400, s: loft(K, ringZ(kai, -2), ringZ(kai, 9), '#9e8f78', st, [0, -400]) + deckel(K, ringZ(kai, 9), '#cdbb98', st)
    + (() => { let p = ''; for (let x = -400; x <= 400; x += 26) { const a = P(K, x, -250, 9), e = P(K, x, -250, -1); p += `<path d="M${r1(a[0])} ${r1(a[1])}L${r1(e[0])} ${r1(e[1])}" stroke="#6e604c" stroke-width="${r1(.6 * a[3])}" opacity=".5"/>`; } return p; })()});
  const haeuser = [[-230, -330, 70, 46, 34, 22, '#c96f4a', '#7a3b2c'], [-140, -340, 60, 44, 40, 24, '#e8d9b5', '#5d4a3a'], [-55, -335, 54, 42, 30, 20, '#7fa0b5', '#3f4f5f'],
    [40, -345, 80, 48, 36, 24, '#d9b25c', '#6e4a2c'], [150, -330, 58, 40, 30, 22, '#f2ece0', '#8a3b30'], [240, -340, 66, 44, 38, 22, '#9fb38a', '#4d5a3c']];
  for (const [x, y, w, tt, h, d, f, df] of haeuser) obj.push({t: P(K, x, y + tt / 2, 0)[2], s: haus(K, x, y, w, tt, h, d, f, df, st)});
  /* Hafenmeisterei mit Fahne */
  obj.push({t: P(K, 300, -285, 0)[2], s: haus(K, 300, -300, 40, 30, 24, 14, '#f4efe6', '#2f5f9a', st) + (() => { const a = P(K, 322, -282, 9), e = P(K, 322, -282, 52); return `<path d="M${r1(a[0])} ${r1(a[1])}L${r1(e[0])} ${r1(e[1])}" stroke="#555" stroke-width="${r1(a[3])}"/><path d="M${r1(e[0])} ${r1(e[1])}l${r1(14 * e[3])} ${r1((2 + Math.sin(t * 3) * 2) * e[3])}l${r1(-14 * e[3])} ${r1(7 * e[3])}z" fill="#c0392b"/>`; })()});
  /* Bäume (aufrecht) */
  for (const [x, y] of [[-300, -300], [-100, -290], [100, -295], [200, -290], [380, -320], [-380, -330]]) { const p = P(K, x, y, 9), f = p[3];
    obj.push({t: p[2], s: `<path d="M${r1(p[0])} ${r1(p[1])}v${r1(-10 * f)}" stroke="#6b4b2e" stroke-width="${r1(2.4 * f)}"/><ellipse cx="${r1(p[0])}" cy="${r1(p[1] - 20 * f)}" rx="${r1(11 * f)}" ry="${r1(14 * f)}" fill="#5f8a4e"${st.laviert ? ` stroke="${TINTE}" stroke-width="${st.w}"` : ''}/><ellipse cx="${r1(p[0] - 3 * f)}" cy="${r1(p[1] - 24 * f)}" rx="${r1(5 * f)}" ry="${r1(6 * f)}" fill="#86ad6a" opacity=".7"/>`}); }
  /* Steg vom Kai nach Süden, Dalben */
  const steg = [[-46, -250], [-34, -250], [-34, -70], [-46, -70]];
  obj.push({t: 1e5, s: loft(K, ringZ(steg, 2), ringZ(steg, 4.5), '#8a6a45', st, [-40, -160]) + deckel(K, ringZ(steg, 4.5), '#b8915f', st)
    + (() => { let p = ''; for (let y = -244; y < -70; y += 7) { const a = P(K, -46, y, 4.6), e = P(K, -34, y, 4.6); p += `<path d="M${r1(a[0])} ${r1(a[1])}L${r1(e[0])} ${r1(e[1])}" stroke="#7a5a38" stroke-width="${r1(.5 * a[3])}" opacity=".6"/>`; } return p; })()});
  for (const y of [-230, -180, -130, -80]) for (const x of [-48, -32]) { const a = P(K, x, y, 7), e = P(K, x, y, -2);
    obj.push({t: a[2] - 1, s: `<path d="M${r1(a[0])} ${r1(a[1])}L${r1(e[0])} ${r1(e[1])}" stroke="#5a412a" stroke-width="${r1(2.6 * a[3])}" stroke-linecap="round"/>`}); }
  /* Molen mit Leuchtfeuern: Einfahrt im Süden (von See kommend rot an Backbord = Westen, grün an Steuerbord = Osten) */
  for (const [x0, x1, farbe] of [[-420, -70, '#c0392b'], [70, 420, '#2e8b57']]) {
    const m = [[x0, 230], [x1, 230], [x1, 262], [x0, 262]];
    obj.push({t: 1e5 - 1, s: loft(K, ringZ(m, -2), ringZ(m, 7), '#8f8a80', st, [(x0 + x1) / 2, 246]) + deckel(K, ringZ(m, 7), '#b9b3a6', st)});
    const tx = x0 < 0 ? x1 - 10 : x0 + 10, tw = [[tx - 6, 240], [tx + 6, 240], [tx + 6, 252], [tx - 6, 252]];
    obj.push({t: P(K, tx, 252, 0)[2] - 5, s: loft(K, ringZ(tw, 7), ringZ(tw, 34), farbe, st, [tx, 246]) + deckel(K, ringZ(tw, 34), '#f4efe6', st)});
  }
  return obj;
}
function offeneSeeWelt(K, st, t, see) {
  /* Küste weit hinten, zieht langsam mit (Parallaxe) */
  const obj = [], fern = K.y - 640, vx = K.x * .82;
  const kueste = [];
  for (let i = -12; i <= 12; i++) kueste.push([vx + i * 90, fern + Math.sin(i * 1.7) * 18]);
  const land = [...kueste.map(([x, y]) => [x, y]), [vx + 12 * 90, fern - 400], [vx - 12 * 90, fern - 400]];
  obj.push({t: 1e6, s: deckel(K, ringZ(land, 4), '#d9c79a', st) + (() => { let p = ''; for (let i = -10; i <= 10; i += 1) { const [x, y] = kueste[i + 12]; const a = P(K, x, y - 40, 4); const f = a[3]; p += `<ellipse cx="${r1(a[0])}" cy="${r1(a[1])}" rx="${r1(30 * f)}" ry="${r1(9 * f)}" fill="#8fae79" opacity=".8"/>`; } return p; })()
    + (() => { const a = P(K, vx + 140, fern - 30, 4), e = P(K, vx + 140, fern - 30, 70), f = a[3]; return `<path d="M${r1(a[0] - 5 * f)} ${r1(a[1])}L${r1(e[0] - 2.5 * f)} ${r1(e[1])}L${r1(e[0] + 2.5 * f)} ${r1(e[1])}L${r1(a[0] + 5 * f)} ${r1(a[1])}Z" fill="#f4efe6"${st.laviert ? ` stroke="${TINTE}" stroke-width="${st.w * .6}"` : ''}/><path d="M${r1(a[0] - 4.2 * f)} ${r1(a[1] - 20 * f)}h${r1(8.4 * f)}v${r1(-9 * f)}h${r1(-8.4 * f)}z" fill="#c0392b"/>`; })()});
  /* Tonnen am Fahrwasser, ziehen vorbei */
  const g = 260, base = Math.floor(K.y / g);
  for (let i = base - 4; i <= base + 3; i++) for (const sd of [-1, 1]) {
    const x = K.x * 0 + sd * 120 + Math.sin(i) * 10 + (K.x - (K.x % 1)), y = i * g;
    const p = P(K, x, y, 0), f = p[3], fb = sd < 0 ? '#c0392b' : '#2e8b57', hub = -(window.WASSERGL ? WASSERGL.hoehe(see, x, y, t, 30) : Math.sin(t * 1.4 + i) * 1.2) * f * Math.cos(K.e);   /* v5.93: Tonnen tanzen auf denselben Wellen */
    obj.push({t: p[2], s: `<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(7 * f)}" ry="${r1(7 * f * Math.sin(K.e))}" fill="#0d2233" opacity=".15"/>${sd < 0
      ? `<path d="M${r1(p[0] - 5 * f)} ${r1(p[1] + hub)}l${r1(1 * f)} ${r1(-16 * f)}h${r1(8 * f)}l${r1(1 * f)} ${r1(16 * f)}z" fill="${fb}"${st.laviert ? ` stroke="${TINTE}" stroke-width="${st.w * .7}"` : ''}/>`
      : `<path d="M${r1(p[0] - 5 * f)} ${r1(p[1] + hub)}L${r1(p[0])} ${r1(p[1] - 18 * f + hub)}L${r1(p[0] + 5 * f)} ${r1(p[1] + hub)}z" fill="${fb}"${st.laviert ? ` stroke="${TINTE}" stroke-width="${st.w * .7}"` : ''}/>`}`});
  }
  return obj;
}

/* ---------- Bühne ---------- */
function buehne(el, o = {}) {
  if (window.FIGUREN) FIGUREN.css();
  const W = o.breite || 400, H = o.hoehe || 860;
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  /* v5.93: Ebenen von hinten nach vorn: Wasser und Himmel auf der Grafikkarte (wasser.js), die Welt als SVG (getönt je Tageszeit),
     Atmosphäre davor (Nebel, Regen, Lichter; nicht getönt), Papierkorn (statisch) */
  const LAGE = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  el.innerHTML = `<canvas class="raum-gl" style="${LAGE};display:none"></canvas><svg class="raum-hinten" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" style="${LAGE};pointer-events:none"></svg><svg class="raum" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" style="${LAGE};touch-action:manipulation">
    <style>svg.raum .cr,svg.raum .cr.stil{filter:none!important}</style>
    <defs><filter id="raum-lav" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="11" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="1.6"/></filter>
      <filter id="raum-papier" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .32  0 0 0 0 .24  0 0 0 0 .14  0 0 0 -.9 .5"/></filter>
      <filter id="raum-weich"><feGaussianBlur stdDeviation="1.4"/></filter><radialGradient id="raum-fl-h"><stop offset="0" stop-color="#b4d6da" stop-opacity=".2"/><stop offset="1" stop-color="#b4d6da" stop-opacity="0"/></radialGradient><radialGradient id="raum-fl-d"><stop offset="0" stop-color="#2f6a84" stop-opacity=".16"/><stop offset="1" stop-color="#2f6a84" stop-opacity="0"/></radialGradient>
      <linearGradient id="raum-luft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd6de"/><stop offset="1" stop-color="#f1e7d2"/></linearGradient><linearGradient id="raum-wasser" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7aa9b8"/><stop offset="1" stop-color="#3c7891"/></linearGradient><filter id="raum-fleck" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
      <linearGradient id="raum-see" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f9fb4"/><stop offset=".5" stop-color="#4f8aa6"/><stop offset="1" stop-color="#3b7591"/></linearGradient>
      <linearGradient id="raum-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9dfe5"/><stop offset=".5" stop-color="#f2e8d3"/><stop offset=".5" stop-color="#5f93a6"/><stop offset="1" stop-color="#2f6a84"/></linearGradient>
      <linearGradient id="raum-see-lav" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8db3bd"/><stop offset=".55" stop-color="#6b9fae"/><stop offset="1" stop-color="#55889a"/></linearGradient>
      <linearGradient id="raum-see-feder" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3c6c6"/><stop offset=".55" stop-color="#78a9b1"/><stop offset="1" stop-color="#5a8f9e"/></linearGradient>
      <linearGradient id="raum-see-glas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d1cd"/><stop offset=".5" stop-color="#8fb3b1"/><stop offset="1" stop-color="#5f8a8c"/></linearGradient>
      <linearGradient id="raum-see-kind" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb7c0"/><stop offset="1" stop-color="#5f9eab"/></linearGradient>
      <linearGradient id="raum-see-aqua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93c0c6"/><stop offset=".6" stop-color="#5b97a6"/><stop offset="1" stop-color="#3f7d93"/></linearGradient>
      <linearGradient id="raum-dunst" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4e0" stop-opacity=".62"/><stop offset=".6" stop-color="#fff4e0" stop-opacity=".2"/><stop offset="1" stop-color="#fff4e0" stop-opacity=".06"/></linearGradient>
      <linearGradient id="raum-nebel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef0ec" stop-opacity=".9"/><stop offset=".55" stop-color="#e6eae6" stop-opacity=".55"/><stop offset="1" stop-color="#e6eae6" stop-opacity=".3"/></linearGradient>
      <linearGradient id="raum-abend" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc77a" stop-opacity=".45"/><stop offset="1" stop-color="#ffc77a" stop-opacity="0"/></linearGradient>
<radialGradient id="raum-aq-0"><stop offset="0" stop-color="#b5dade" stop-opacity="0.32"/><stop offset=".6" stop-color="#b5dade" stop-opacity="0.14"/><stop offset="1" stop-color="#b5dade" stop-opacity="0"/></radialGradient><radialGradient id="raum-aq-1"><stop offset="0" stop-color="#2f6a84" stop-opacity="0.26"/><stop offset=".6" stop-color="#2f6a84" stop-opacity="0.12"/><stop offset="1" stop-color="#2f6a84" stop-opacity="0"/></radialGradient><radialGradient id="raum-aq-2"><stop offset="0" stop-color="#5e9aa5" stop-opacity="0.3"/><stop offset=".6" stop-color="#5e9aa5" stop-opacity="0.14"/><stop offset="1" stop-color="#5e9aa5" stop-opacity="0"/></radialGradient><radialGradient id="raum-aq-3"><stop offset="0" stop-color="#d3ebe3" stop-opacity="0.3"/><stop offset=".6" stop-color="#d3ebe3" stop-opacity="0.14"/><stop offset="1" stop-color="#d3ebe3" stop-opacity="0"/></radialGradient>
            <radialGradient id="raum-bank"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
      <radialGradient id="raum-glut-w"><stop offset="0" stop-color="#fff3c4" stop-opacity=".75"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
      <radialGradient id="raum-glut-r"><stop offset="0" stop-color="#ff6a5a" stop-opacity=".6"/><stop offset="1" stop-color="#ff6a5a" stop-opacity="0"/></radialGradient>
      <radialGradient id="raum-glut-g"><stop offset="0" stop-color="#6dff9a" stop-opacity=".55"/><stop offset="1" stop-color="#6dff9a" stop-opacity="0"/></radialGradient>
      <g id="raum-fig"></g></defs>
    <rect class="r-see" width="${W}" height="${H}"/><g class="r-welt"></g><rect class="r-papier" width="${W}" height="${H}" filter="url(#raum-papier)" pointer-events="none"/></svg>
    <svg class="raum-vorn" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" style="${LAGE};pointer-events:none"></svg><svg class="raum-atmo" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" style="${LAGE};pointer-events:none"></svg><div class="raum-korn" style="${LAGE};pointer-events:none;mix-blend-mode:multiply;opacity:0;background-size:160px 160px"></div>`;
  const svg = el.querySelector('svg.raum'), welt = svg.querySelector('.r-welt'), defsFig = svg.querySelector('#raum-fig'), see = svg.querySelector('.r-see'), papier = svg.querySelector('.r-papier');
  const hintenEl = el.querySelector('.raum-hinten'), vornEl = el.querySelector('.raum-vorn'), atmoEl = el.querySelector('.raum-atmo'), kornEl = el.querySelector('.raum-korn'), uid = 'rb' + Math.random().toString(36).slice(2, 7);
  let glCanvas = el.querySelector('.raum-gl'), glW = null, glVersucht = false, tint = null;
  const figuren = new Map();
  const K = {x: 0, y: 0, yaw: o.yaw != null ? o.yaw : -.22, e: o.neigung || .86, D: 1400, s: o.zoom || 1.35, W, H, cy: H * (o.mitte || .5)};
  /* v5.93 (A105): Stil, Seegang, Wetter und Tageszeit frei kombinierbar; alte Werte „abend“ und „nacht“ beim Wetter werden zur Tageszeit (R7) */
  let wasserW = WASSER[o.wasser] ? o.wasser : 'kulisse', kulAn = false, wetterW = 'klar', zeitW = ZEIT[o.zeit] ? o.zeit : 'tag', seeW = o.see != null ? Math.max(0, Math.min(3, o.see | 0)) : 1;
  const wetterSetzen = v => { if (v === 'abend' || v === 'nacht') { zeitW = v; wetterW = 'klar'; } else if (WETTER[v]) wetterW = v; };
  wetterSetzen(o.wetter);
  let stil = o.stil || 'laviert', szene = o.szene || 'hafen', lauf = true, t0 = performance.now(), letzt = 0, spur = [], msSumme = 0, msN = 0, dtSumme = 0, dtN = 0, leicht = !!o.leicht;
  const frieda = {x: -13, y: -170, kurs: 0, fahrt: 0, fender: true, crew: [
    {id: 'smilla', ort: 'cockpit', u: 6, v: 32, richt: 0}, {id: 'hinnerk', ort: 'steuer', u: -7, v: 41, pose: 'pinne', richt: 0}]};
  const andere = [{x: -66, y: -150, kurs: .02, farbe: PAUL, ph: 2, fender: true}, {x: 70, y: -204, kurs: -Math.PI / 2 + .03, farbe: CHARTER, ph: 4, fender: true}];
  /* Fahrt im Hafen: aus der Box rückwärts, drehen, zur Einfahrt und eine Runde zurück (Schleife) */
  const ROUTE = [[-13, -170], [-10, -60], [40, 30], [130, 80], [160, 170], [80, 200], [-60, 180], [-140, 90], [-120, -10], [-60, -60], [-18, -120], [-13, -170]];
  let routeT = 0, gangArt = o.gang || null;
  const leute = () => frieda.crew;
  /* Gehen: Weg über die Wegpunkte, Figur dreht sich in Laufrichtung */
  function geh(id, ziel, fertig) {
    const m = leute().find(x => x.id === id); if (!m || !PLAETZE[ziel]) return;
    const w = weg(m.ort || 'cockpit', ziel); m.gehWeg = w.map(k => PLAETZE[k]); m.gehI = 1; m.ort = ziel; m.weg = false; m.wasser = false; m.fertig = fertig; m.pose = 'stehen';
  }
  function ding(art, an) { frieda.dinge = frieda.dinge || []; frieda.dinge.push({art, an, t: 0}); if (art === 'fender') frieda.fender = !frieda.fender; }
  function schritt(dt, t) {
    for (const m of leute()) {
      if (m.ab != null) { m.ab += dt / 1.5; m.pose = 'buecken'; if (m.ab > .35) m.v = Math.max(21.2, m.v - dt * 3); if (m.ab >= 1) { m.ab = null; m.weg = true; m.runter = false; } continue; }   /* erst bücken, dann hinab */
      if (m.auf != null) { m.auf += dt / 1.4; m.weg = false; m.pose = m.auf < .75 ? 'buecken' : 'stehen'; if (m.auf >= 1) { m.auf = null; m.pose = 'stehen'; const f = m.nachAuf; m.nachAuf = null; if (f) f(); } continue; }
      if (!m.gehWeg) continue;
      const z = m.gehWeg[m.gehI]; if (!z) { m.gehWeg = null; continue; }
      const dx = z.p[0] - m.u, dy = z.p[1] - m.v, l = Math.hypot(dx, dy), v = 18 * dt;
      if (z.wasser) { /* Sprung über Bord */
        m.sprungT = (m.sprungT || 0) + dt; const k = Math.min(1, m.sprungT / .9);
        m.u += dx * Math.min(1, dt * 3); m.v += dy * Math.min(1, dt * 3); m.sprung = Math.sin(k * Math.PI) * 10 - k * 6; m.gang = null; m.pose = 'stehen';
        if (k >= 1) { m.wasser = true; m.sprung = 0; m.sprungT = 0; m.u = z.p[0]; m.v = z.p[1]; m.gehWeg = null; m.platsch = t; m.blick = 'vorn'; if (m.fertig) m.fertig(); }
        continue;
      }
      if (l < v) { m.u = z.p[0]; m.v = z.p[1]; m.gehI++; if (m.gehI >= m.gehWeg.length) { m.gehWeg = null; m.gang = null; const pl = PLAETZE[m.ort]; m.pose = pl.pose || 'stehen'; m.richt = 0; m.blick = null; if (m.ort === 'niedergang' && m.runter) { m.ab = 0; m.pose = 'buecken'; } if (m.fertig) m.fertig(); } continue; }
      m.u += dx / l * v; m.v += dy / l * v; m.richt = Math.atan2(dx, -dy); m.blick = null;
      const F0 = window.FIGUREN && FIGUREN.FIG[m.id], art = gangArt || (F0 && (F0.gang || F0.gangStd)) || (m.id === 'hinnerk' ? 'seemann' : 'flott');   /* v5.94: Gangart wählbar (gangArt), sonst die der Figur */
      m.gang = {art, t: ((m.gang && m.gang.t) || 0) + v / 22};
    }
  }
  /* v5.93: Wasser auf der Grafikkarte, sobald wasser.js geladen ist; „Bisher“ (jetzt) und o.gl === false bleiben beim SVG-Wasser.
     Geht der WebGL-Zugang verloren (Handy spart Speicher), fällt die Bühne still auf das SVG-Wasser zurück. */
  function glAn() {
    if (!WASSER_GL[wasserW] || o.gl === false) { if (glW) { glW.weg(); glW = null; } glCanvas.style.display = 'none'; glVersucht = false; return null; }
    if (glW && !glW.ok()) { glW = null; glCanvas.style.display = 'none'; }
    if (!glW && !glVersucht && window.WASSERGL) { glVersucht = true; const c2 = glCanvas.cloneNode(); glCanvas.replaceWith(c2); glCanvas = c2; glW = WASSERGL.neu(glCanvas); glCanvas.style.display = glW ? 'block' : 'none'; }
    return glW;
  }
  function bild(t) {
    const ans = szene === 'ansicht', wblick = ans && !frieda.unterwasser;
    LICHT = ans ? LICHT_VORN : LICHT_OBEN;
    const st = {laviert: stil === 'laviert', w: .9}, gw = glAn();
    /* Tönung je Tageszeit und Wetter: CSS-Filter auf der Welt-Ebene (das Wasser auf der Grafikkarte hat eigene Farben) */
    const tn = [TINT_Z[zeitW], TINT_W[wetterW]].filter(Boolean).join(' '); if (tn !== tint) { svg.style.filter = tn; tint = tn; }
    papier.style.display = st.laviert && !gw ? '' : 'none';
    if (gw) { if (!kornEl.style.backgroundImage) kornEl.style.backgroundImage = `url(${WASSERGL.korn()})`; const sw = WASSERGL.STILW[wasserW]; kornEl.style.opacity = sw ? sw.korn : 0; } else kornEl.style.opacity = 0;
    let teile = [];
    if (szene === 'hafen') teile = hafenWelt(K, st, t); else if (szene === 'fahrt') teile = offeneSeeWelt(K, st, t, seeW);
    if (szene === 'hafen') for (const b of andere) teile.push(...boot(K, b, st, t, figuren));
    const friedaT = boot(K, frieda, st, t, figuren);
    if (!wblick) teile.push(...friedaT);
    /* Platscher, Rettungsring */
    for (const m of leute()) if (m.platsch && t - m.platsch < 1.6) { const c = Math.cos(frieda.kurs), s = Math.sin(frieda.kurs), wx = frieda.x + m.u * c - m.v * s, wy = frieda.y + m.u * s + m.v * c, p = P(K, wx, wy, 0), k = (t - m.platsch) / 1.6;
      teile.push({t: p[2] - 3, s: [0, .25].map(d => { const kk = Math.max(0, k - d); return `<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1((6 + kk * 26) * p[3])}" ry="${r1((6 + kk * 26) * p[3] * Math.sin(K.e) * .55)}" fill="none" stroke="#fff" stroke-width="${r1(1.6 * p[3] * (1 - kk))}" opacity="${r1((1 - kk) * 80) / 100}"/>`; }).join('')}); }
    for (const d of (frieda.dinge || [])) if (d.art === 'ring') { const c = Math.cos(frieda.kurs), s = Math.sin(frieda.kurs), u = 30, v = 34, p = P(K, frieda.x + u * c - v * s, frieda.y + u * s + v * c, Math.sin(t * 2) * .6), f = p[3];
      teile.push({t: p[2] - 2, s: `<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(7 * f)}" ry="${r1(7 * f * Math.sin(K.e) * .8)}" fill="none" stroke="#e8662c" stroke-width="${r1(3.2 * f)}"/><ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="${r1(7 * f)}" ry="${r1(7 * f * Math.sin(K.e) * .8)}" fill="none" stroke="#fff" stroke-width="${r1(3.2 * f)}" stroke-dasharray="${r1(4 * f)} ${r1(7 * f)}"/>`}); }
    teile.sort((a, b) => b.t - a.t);
    /* Lichter: Topplicht immer, Seitenlichter mit dem Ausbau „laternen“, im Hafen die Molenfeuer (A108: spiegeln sich nachts im Wasser) */
    const c = Math.cos(frieda.kurs), s2 = Math.sin(frieda.kurs), lg = frieda.lage || {hub: 0, nick: 0, roll: 0};
    const Wl = (u, v, z) => [frieda.x + u * c - v * s2, frieda.y + u * s2 + v * c, z + lg.hub + lg.nick * (-v / 50) + lg.roll * (u / 19)];
    const up = frieda.extras || ((window.S && S.cfg && S.cfg.look && S.cfg.look.up) || []), lichtW = [{w: Wl(0, 12, KAB.z1 + 21), r: 13, f: 'w', farbe: '#fff3c4'}];
    if (up.includes('laternen')) lichtW.push({w: Wl(-KAB.x, KAB.y0 + 3.4, KAB.z1 - 4), r: 12, f: 'r', farbe: '#ff6a5a'}, {w: Wl(KAB.x, KAB.y0 + 3.4, KAB.z1 - 4), r: 12, f: 'g', farbe: '#6dff9a'});
    if (szene === 'hafen') lichtW.push({w: [-80, 246, 34], r: 16, f: 'r', farbe: '#ff5a4a'}, {w: [80, 246, 34], r: 16, f: 'g', farbe: '#5aff8a'});
    /* Wasser und Himmel auf der Grafikkarte. In der Ansicht aufs Wasser bekommt das Wasser eine flachere Kamera, damit der Horizont im Bild liegt */
    const kul = !gw && (wasserW === 'kulisse' || wasserW === 'papier') && window.KULISSEN && window.WASSERGL;
    if (!kul && kulAn) { hintenEl.innerHTML = ''; vornEl.innerHTML = ''; kulAn = false; }
    if (gw) {
      let eW = null;
      if (wblick) eW = Math.atan((K.cy - H * [.34, .3, .27][K.nah || 0]) / (K.s * K.D));
      else if (ans) eW = Math.atan(Math.max(20, K.cy - (P(K, frieda.x, frieda.y, 0)[1] - 60)) / (K.s * K.D));
      gw.zeichne(K, {stil: wasserW, see: seeW, zeit: zeitW, wetter: wetterW, e: eW, leicht, lichter: lichtW.map(l => ({x: l.w[0], y: l.w[1], z: l.w[2], farbe: l.farbe, i: .9}))}, t);
      see.setAttribute('fill', 'none');
    } else if (kul) {
      /* v5.95 (A120, A121): Wellenreihen hintereinander wie die alte Glasbühne; von der Seite stehen die vorderen Reihen vor dem Boot */
      let hY = null, eW = null;
      if (wblick) { hY = H * [.34, .3, .27][K.nah || 0]; eW = Math.atan((K.cy - hY) / (K.s * K.D)); }
      else if (ans) { hY = P(K, frieda.x, frieda.y, 0)[1] - 60; eW = Math.atan(Math.max(20, K.cy - hY) / (K.s * K.D)); }
      const frontY = Math.max(...RING.map(([u, v]) => frieda.y + u * s2 + v * c)) - 3;
      const li = lichtW.map(l => { const a = P(K, l.w[0], l.w[1], 0), b = P(K, l.w[0], l.w[1], -l.w[2]); return {x: a[0], y: a[1], y2: b[1], farbe: l.farbe}; });
      const r = KULISSEN.zeichne(K, {P, hoehe: WASSERGL.hoehe, t, uid, see: seeW, zeit: zeitW, wetter: wetterW, art: wasserW === 'papier' ? 'papier' : 'glas', seite: ans, hY, eW, frontY: wblick ? frontY : 1e9, lichter: li});
      hintenEl.innerHTML = r.hinten; vornEl.innerHTML = r.vorn; kulAn = true;
      see.setAttribute('fill', 'none');
    } else {
      const seeId = {feder: 'raum-see-feder', glas: 'raum-see-glas', kind: 'raum-see-kind', aqua: 'raum-see-aqua', scheiben: 'raum-see-glas', comic: 'raum-see-kind', baender: 'raum-see-glas'}[wasserW] || (st.laviert ? 'raum-see-lav' : 'raum-see');
      see.setAttribute('fill', ans ? 'url(#raum-himmel)' : `url(#${seeId})`);
    }
    /* Spiegelbild der Frieda (A108), in Streifen gebrochen; nachts und bei ruhigem Wasser deutlicher */
    let spiegel = '';
    const spSt = (zeitW === 'nacht' ? .42 : zeitW === 'tag' ? .2 : .3) * [1.25, 1, .65, .35][seeW] * (wetterW === 'nebel' ? .5 : 1);
    if (!frieda.unterwasser && window.WASSERGL) {
      const sb = boot(K, {...frieda, spiegel: true}, st, t, figuren)[0].s, p0 = P(K, frieda.x, frieda.y, 0), f0 = p0[3], dy = Math.max(2.2, 2.4 * f0); let rs = '';
      for (let y = p0[1] - 70 * f0; y < p0[1] + 95 * f0; y += dy) rs += `<rect x="-20" y="${r1(y)}" width="${W + 40}" height="${r1(Math.max(.5, dy * (.55 + .38 * Math.sin(y * .37 + t * 2.4) * (seeW ? 1 : .5))))}"/>`;
      spiegel = `<clipPath id="${uid}-sp">${rs}</clipPath><g clip-path="url(#${uid}-sp)" opacity="${r1(spSt * 100) / 100}">${sb}</g>`;
    }
    /* Ansicht aufs Wasser: die Wasserlinie folgt den Wellen und schneidet den Rumpf ab (Wellen laufen sichtbar am Boot entlang) */
    let wlClip = '', wlSchaum = '';
    if (wblick) {
      const hW = (x, y) => window.WASSERGL ? WASSERGL.hoehe(seeW, x, y, t) : 0;
      const pts = RING.map(([u, v]) => { const x = frieda.x + u * .92 * c - v * .97 * s2, y = frieda.y + u * .92 * s2 + v * .97 * c; return P(K, x, y, hW(x, y) + .3); });
      let iMin = 0, iMax = 0; pts.forEach((p, i) => { if (p[0] < pts[iMin][0]) iMin = i; if (p[0] > pts[iMax][0]) iMax = i; });
      const kette = (i0, i1) => { const r = []; for (let i = i0; ; i = (i + 1) % pts.length) { r.push(pts[i]); if (i === i1) break; } return r; };
      const k1 = kette(iMin, iMax), k2 = kette(iMax, iMin).reverse(), mY = k => k.reduce((a2, p) => a2 + p[1], 0) / k.length, nah = mY(k1) > mY(k2) ? k1 : k2;
      const last = nah[nah.length - 1], fs = P(K, frieda.x, frieda.y, 0)[3];
      wlClip = `<clipPath id="${uid}-wl"><path d="M-50 -50H${W + 50}V${H + 300}H${r1(last[0])}V${r1(last[1])}${nah.slice().reverse().map(p => `L${r1(p[0])} ${r1(p[1])}`).join('')}V${H + 300}H-50Z"/></clipPath>`;
      /* v5.94 (A114, Nutzer: „um das Boot so eine weiße Strichlinie, die macht keinen guten Eindruck“): keine Schaumlinie mehr, die Wasserlinie allein schneidet den Rumpf */
    }
    const bootWB = wblick ? `${wlClip}<g clip-path="url(#${uid}-wl)">${friedaT.map(q => q.s).join('')}</g>${wlSchaum}` : '';
    /* v5.89 (Nutzer: „der Bildschirm flackert“): neue Figuren nur anhängen; früher wurde der ganze Vorrat neu geschrieben, dann blitzten alle Figuren kurz weg */
    if (figuren.neuListe && figuren.neuListe.length) { defsFig.insertAdjacentHTML('beforeend', figuren.neuListe.join('')); figuren.neuListe = []; }
    const objekte = `<g>${teile.map(q => q.s).join('')}</g>`;
    if (gw || kul) welt.innerHTML = spiegel + (ans ? '' : `<g>${kielwasser(K, frieda, spur, st)}</g>`) + bootWB + objekte + (ans && !wblick ? glasFront(K, t) : '');
    else if (wblick) { /* v5.90 (A89): ohne WebGL wie bisher: Himmel, Küste, Wasser mit Wellenreihen */
      const y0 = P(K, frieda.x, frieda.y, 0)[1], hy = y0 - Math.min(150, H * .2);
      let reihen = '';
      for (let i = 0; i < 26; i++) { const k = i / 26, y = hy + (H - hy) * k * k, f = .3 + k * 2.2; for (let j = 0; j < 7; j++) { const x = ((j * 97 + i * 53 + t * (10 + k * 30)) % (W + 80)) - 40, w = 6 * f;
        reihen += `<path d="M${r1(x)} ${r1(y)}q${r1(w / 2)} ${r1(-1.6 * f)} ${r1(w)} 0" fill="none" stroke="#eef6f7" stroke-width="${r1(.5 + f * .5)}" opacity="${r1((.25 + k * .4) * 100) / 100}" stroke-linecap="round"/>`; } }
      welt.innerHTML = `<path d="M0 0 H${W} V${r1(hy)} H0Z" fill="url(#raum-luft)"/><path d="M0 ${r1(hy)} Q${W * .3} ${r1(hy - 26)} ${W * .55} ${r1(hy - 12)} T${W} ${r1(hy - 18)} V${r1(hy)} H0Z" fill="#a8bd8f"/><path d="M0 ${r1(hy)} H${W} V${H} H0Z" fill="url(#raum-wasser)"/>${reihen}`
        + glitzerSVG(K, t, zeitW, hy + 4) + spiegel + bootWB + objekte;
      welt.dataset.wasser = '1';
    } else welt.innerHTML = (ans ? huegel(K) : `<g>${wellen(K, t, st, frieda.fahrt, WASSER_GL[wasserW] && wasserW !== 'natur' ? (wasserW === 'comic' ? 'kind' : 'glas') : wasserW)}${kielwasser(K, frieda, spur, st)}</g>` + glitzerSVG(K, t, zeitW, 0)) + spiegel + objekte + (ans ? glasFront(K, t) : '');
    /* Atmosphäre davor: Nebel, Regen, Leuchten der Lichter */
    atmoEl.innerHTML = atmoVorn(K, t, zeitW, wetterW, lichtW.map(l => ({p: P(K, l.w[0], l.w[1], l.w[2]), r: l.r, f: l.f})), !!gw, uid);
  }
  /* Schnitt-Ansicht: Wasser als Glas vor dem Unterwasserschiff (wie bisher) */
  function glasFront(K, t) {
    const c = Math.cos(frieda.kurs), s = Math.sin(frieda.kurs), y0 = Math.max(...RING.map(([u, v]) => P(K, frieda.x + u * .9 * c - v * s, frieda.y + u * .9 * s + v * c, 0)[1])) - 1; let d = `M0 ${r1(y0)}`; for (let x = 0; x <= W; x += 20) d += `L${x} ${r1(y0 + Math.sin(x * .05 + t * 2) * 2.2)}`;
    return `<path d="${d}V${H}H0Z" fill="#3f7f99" opacity=".52"/><path d="${d}" fill="none" stroke="#e9f4f7" stroke-width="2" opacity=".8"/>`;
  }
  function huegel(K) { const c = Math.cos(frieda.kurs), s = Math.sin(frieda.kurs), y0 = Math.max(...RING.map(([u, v]) => P(K, frieda.x + u * .9 * c - v * s, frieda.y + u * .9 * s + v * c, 0)[1])) - 1;
    return `<path d="M0 ${r1(y0 - 70)} Q${W / 2} ${r1(y0 - 95)} ${W} ${r1(y0 - 72)} V${r1(y0)} H0Z" fill="#a8bd8f" opacity=".45"/>`; }
  function tick(now) {
    if (!lauf) return;
    const t = (now - t0) / 1000, dt = Math.min(.1, t - letzt);
    if (leicht && t - letzt < 1 / 30) { requestAnimationFrame(tick); return; }
    letzt = t;
    /* Leichte Stufe von selbst: Sind die Bilder im Mittel langsamer als 40 je Sekunde, nur noch 30 je Sekunde und ohne Wackel-Filter */
    if (!leicht && t > 1.5) { dtSumme += dt; dtN++; if (dtN >= 45) { if (dtSumme / dtN > 1 / 40) leicht = true; dtSumme = 0; dtN = 0; } }
    if (szene === 'hafen' && frieda.fahrt) {
      routeT = (routeT + dt * 22 / 120) % (ROUTE.length - 1);
      const i = Math.floor(routeT), k = routeT - i, a = ROUTE[Math.max(0, i - 1)], b0 = ROUTE[i], b1 = ROUTE[i + 1], c = ROUTE[Math.min(ROUTE.length - 1, i + 2)];
      const cr = (p0, p1, p2, p3, u) => .5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u);
      const nx = cr(a[0], b0[0], b1[0], c[0], k), ny = cr(a[1], b0[1], b1[1], c[1], k);
      const dx = nx - frieda.x, dy = ny - frieda.y; if (Math.hypot(dx, dy) > .01) { const rueck = routeT < .9, ziel = Math.atan2(dx, -dy) + (rueck ? Math.PI : 0);   /* aus der Box rückwärts heraus, dann vorwärts */ let d = ziel - frieda.kurs; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; frieda.kurs += d * Math.min(1, dt * 4); }
      frieda.x = nx; frieda.y = ny;
    }
    if (szene === 'fahrt') { frieda.fahrt = 1; const v = 64; frieda.x += Math.sin(frieda.kurs) * v * dt; frieda.y += -Math.cos(frieda.kurs) * v * dt; }
    if (frieda.fahrt) { const c = Math.cos(frieda.kurs), s = Math.sin(frieda.kurs); spur.push([frieda.x - 52 * s, frieda.y + 52 * c]); if (spur.length > 34) spur.shift(); }
    /* Kamera folgt weich */
    if (o.folgen !== false && szene !== 'ansicht') { const zx = frieda.x + (o.vor ? Math.sin(frieda.kurs) * o.vor : 0), zy = frieda.y - (o.vor ? Math.cos(frieda.kurs) * o.vor : 0); K.x += (zx - K.x) * Math.min(1, dt * (szene === 'fahrt' ? 8 : 1.6)); K.y += (zy - K.y) * Math.min(1, dt * (szene === 'fahrt' ? 8 : 1.6)); }
    schritt(dt, t);
    /* v5.93 (A109): Lage in den Wellen, mit etwas Trägheit; am Steg mit Fendern ruhiger, bei Spiegelglatt ein leichtes Atmen */
    if (window.WASSERGL) for (const b of szene === 'hafen' ? [frieda, ...andere] : [frieda]) {
      const z = WASSERGL.lage(seeW, b, t), ruhig = (b.fender && szene === 'hafen') ? .55 : 1, l = b.lage || (b.lage = {hub: z.hub, nick: z.nick, roll: z.roll}), k = Math.min(1, dt * 5), atem = seeW === 0 ? Math.sin(t * 1.3 + (b.ph || 0)) * .3 : 0;
      l.hub += (z.hub * ruhig + atem - l.hub) * k; l.nick += (z.nick * ruhig - l.nick) * k; l.roll += (z.roll * ruhig * (b.fender ? .6 : 1) - l.roll) * k;
    }
    const m0 = performance.now(); bild(t); msSumme += performance.now() - m0; msN++;
    requestAnimationFrame(tick);
  }
  function setSzene(n, o2) {
    if (o2) Object.assign(o, o2);   /* v5.91: Szene und Blick auch nach dem Start wechseln (Film: [[ORT]], [[KAMERA]]) */
    szene = n; spur = [];
    const schnitt = o.schnitt !== false;   /* v5.90 (A89): Schnitt (Unterwasserschiff sichtbar) oder aufs Wasser geschaut */
    frieda.unterwasser = n === 'ansicht' && schnitt;
    frieda.wasserblick = n === 'ansicht' && !schnitt;
    if (n === 'ansicht') { const heck = o.blick === 'heck'; Object.assign(frieda, {x: 0, y: 0, kurs: heck ? 0 : Math.PI / 2, fahrt: 0, fender: !schnitt});
      K.basis = heck ? 4.4 : 2.7; Object.assign(K, {x: 0, y: 0, yaw: 0, e: schnitt ? .08 : .2, s: K.basis, cy: H * (schnitt ? .5 : .62)}); nahSetzen(o.nah || 0); return; }
    K.e = o.neigung || .86; K.s = K.basisS || o.zoom || 1.35; K.cy = H * (o.mitte || .5); K.nah = 0;
    if (n === 'fahrt') { Object.assign(frieda, {x: 0, y: 0, kurs: .42, fahrt: 1, fender: false}); K.yaw = o.yaw != null ? o.yaw : -.22; K.x = 0; K.y = 0; }
    else { Object.assign(frieda, {x: -13, y: -170, kurs: 0, fahrt: o.fahrt ? 1 : 0, fender: !o.fahrt}); K.x = o.folgen === false ? 0 : frieda.x; K.y = o.folgen === false ? -60 : frieda.y; routeT = 0; }
  }
  /* v5.90 (A90): Einstellungen näher ans Boot: 0 Total, 1 Halbnah, 2 Nah (Mitte aufs Cockpit) */
  function nahSetzen(stufe) {
    const st = Math.max(0, Math.min(2, stufe | 0)); K.nah = st;
    if (szene === 'ansicht') { const heck = o.blick === 'heck', f = heck ? [1, 1.45, 2.05][st] : [1, 1.7, 2.7][st]; K.s = K.basis * f; K.x = heck ? 0 : [0, -8, -22][st]; K.cy = H * (frieda.unterwasser ? [.5, .55, .62][st] : [.62, .66, .72][st]); }
    else { K.s = (K.basisS || (K.basisS = K.s)) * [1, 1.6, 2.5][st]; }
  }
  setSzene(szene);
  if (o.kamera) Object.assign(K, o.kamera);
  /* Antippen des Boots: Rahmen aus den projizierten Rumpfpunkten */
  svg.addEventListener('click', e => {
    if (!o.tippBoot) return;
    const r = svg.getBoundingClientRect(), sc = Math.max(r.width / W, r.height / H), ox = (r.width - W * sc) / 2, oy = (r.height - H * sc) / 2;
    const x = (e.clientX - r.left - ox) / sc, y = (e.clientY - r.top - oy) / sc;
    const c = Math.cos(frieda.kurs), s = Math.sin(frieda.kurs), pts = RING.map(([u, v]) => P(K, frieda.x + u * c - v * s, frieda.y + u * s + v * c, 10));
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    if (x > Math.min(...xs) - 20 && x < Math.max(...xs) + 20 && y > Math.min(...ys) - 60 && y < Math.max(...ys) + 20) o.tippBoot();
  });
  requestAnimationFrame(tick);
  return {
    stop() { lauf = false; if (glW) { glW.weg(); glW = null; } },
    stil(v) { if (v) stil = v; return stil; },
    szene: setSzene,
    fahrt(v) { frieda.fahrt = v ? 1 : 0; if (v) frieda.fender = false; },
    kamera(v) { if (v) Object.assign(K, v); return K; },
    geh, ding,
    gang(v) { if (v !== undefined) gangArt = v || null; return gangArt; },
    pose(id, pose, sek) { const m = leute().find(x => x.id === id); if (!m || m.weg || m.gehWeg) return; const alt = m.pose; m.pose = pose; m.blick = 'vorn'; setTimeout(() => { if (m.pose === pose) { m.pose = alt; m.blick = null; } }, (sek || 2) * 1000); },
    /* v5.94 (A118): aus der Kajüte kommen (gebückt durch den Niedergang, dann aufrichten und ins Cockpit) */
    rauf(id, ziel) { const m = leute().find(x => x.id === id); if (!m) return; const np = PLAETZE.niedergang.p; Object.assign(m, {ort: 'niedergang', u: np[0], v: 21.5, weg: false, ab: null, auf: 0, richt: Math.PI, gehWeg: null, gang: null, blick: null});
      m.nachAuf = () => { m.richt = 0; if (ziel) geh(id, ziel); }; },
    crew(id) { return leute().find(x => x.id === id); },
    ms() { return msN ? msSumme / msN : 0; },
    nah(v) { if (v !== undefined) nahSetzen(v); return K.nah || 0; },
    leicht(v) { if (v !== undefined) leicht = !!v; return leicht; },
    extras(v) { if (v !== undefined) frieda.extras = Array.isArray(v) ? v : undefined; return frieda.extras; },
    wasser(v) { if (WASSER[v]) wasserW = v; return wasserW; }, wetter(v) { if (v) wetterSetzen(v); return wetterW; },
    zeit(v) { if (ZEIT[v]) zeitW = v; return zeitW; }, see(v) { if (v !== undefined) seeW = Math.max(0, Math.min(3, v | 0)); return seeW; },
    gl() { return !!(glW && glW.ok()); },
    frieda
  };
}

window.RAUM = {buehne, P, PLAETZE, weg, WASSER, WETTER, ZEIT, SEE};
})();
