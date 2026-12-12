/* ==========================================================================
   Boots-Baukasten: Kutter „Frieda“ (seit v6.02 das eine Hauptboot, A169–A171; vorher „Hertha“)
   Kleiner traditioneller Holzkutter, 9 m, Verdränger: breit und bauchig, runde Kimm, kräftiger Sprung, hoher Steven.
   Mast mit Ladebaum vorn, Kajütaufbau mittschiffs (v6.02: der frühere Laderaum ist Wohnraum, A171), Steuerhaus achtern, Einbau-Diesel mit Welle:
   Welle schräg durch den Achtersteven, Schraube dahinter, Ruderblatt hinter der Schraube (A125).
   Aufbau wie boot-frieda.js: 1. Maße und Ringe  2. Plätze  3. bauen()
   ========================================================================== */
(() => {
'use strict';
const BK = window.BOOTKERN; if (!BK) return;

/* ---------- Maße (1 Einheit ≈ 8 cm; v < 0 = Bug, u > 0 = Steuerbord, z = 0 Wasserlinie) ---------- */
const HB = 21, N = 20;
const T = Array.from({length: N}, (_, i) => .5 - .5 * Math.cos(Math.PI * (i + 1) / N));   /* dicht an Bug und Heck */
const SPRUNG = v => v < 12 ? 9 + 9 * ((12 - v) / 68.5) ** 2 : 9 + 3.6 * ((v - 12) / 44) ** 2;   /* Deck an der Bordwand */
const SCH = 4.2;                                                                           /* Schanzkleid */
const OBEN = v => SPRUNG(v) + SCH + (v < -32 ? (-32 - v) * .035 : 0);
const fD = t => t <= .5 ? Math.sin(Math.PI * t) ** .6 : 1 - .44 * ((t - .5) / .5) ** 1.8;   /* Decksumriss */
const fW = t => t <= .5 ? .98 * Math.sin(Math.PI * t) ** .68 : .98 * (1 - .92 * ((t - .5) / .5) ** 2.2);   /* Wasserlinie */
const KIELZ = v => -10.6 - 4.4 * (v + 43) / 86.8;                                          /* Kiel hinten tiefer */
/* v6.02 (A171, Nutzer 11.12.2026: „Mein Favorit ist der Kutter, etwas größere Kabine machen noch“): statt der Fischluke ein Kajütaufbau
   über dem früheren Laderaum, länger und breiter, mit Bullaugen. LUKE heißt weiter so, weil Beiboot und Plätze darauf stehen. */
/* v6.03 (A177, Nutzer 11.12.2026: „Wir können das Boot später an die Kajüte anpassen“): Kajütaufbau und Steuerhaus sind EIN erhöhter Salon
   (Plan docs/entwuerfe/kajuete-plan.html: Steuerstand vorn, Runde, Küche; Tür achtern aufs Achterdeck). Der Mast steht weiter vorn.
   Die Frieda gilt jetzt als rund 10,5 m lang (massstab 9,5 cm je Einheit; die Crew wird entsprechend kleiner gezeichnet). */
const HAUS = {u: 12.4, v0: -21, v1: 26, z: 31.5};                                           /* Salon im Steuerhaus */
const LUKE = {u: HAUS.u - 1.2, v0: HAUS.v0 + 3, v1: HAUS.v1 - 3, z: HAUS.z + .6};          /* Salondach: Beiboot und Plätze stehen darauf */
const MAST = {v: -35};

/* Ring um das Boot: Bugpunkt, Steuerbordseite, gebogener Spiegel, Backbordseite (gleiche Punktzahl für alle Ebenen) */
function ringVon(vB, vS, dS, uF, zF) {
  const sb = T.map(t => { const v = vB + (vS - vB) * t; return [uF(t), v, zF(t, v)]; });
  const [uL, vL] = sb[N - 1];
  const tr = [2 / 3, 1 / 3, 0].map(q => { const v = vL + dS * (1 - q * q); return [uL * q, v, zF(1, v)]; });
  const halb = [...sb, tr[0], tr[1]];
  return [[0, vB, zF(0, vB)], ...halb, tr[2], ...halb.slice().reverse().map(([u, v, z]) => [-u, v, z])];
}
const R_D = ringVon(-56, 55, .95, t => HB * fD(t), (t, v) => SPRUNG(v));
const R_O = ringVon(-56.4, 55.1, .95, t => HB * fD(t) * (1 + .03 * (1 - t) ** 3), (t, v) => OBEN(v));
const R_W = ringVon(-50.5, 49.6, .9, t => HB * fW(t), () => 0);
const R_U = ringVon(-49.6, 49.2, .8, t => HB * fW(t) * .96, () => -2.2);
const R_K = ringVon(-47.6, 48, .6, t => HB * fW(t) * .87, t => t < .5 ? -5 + 1.3 * (1 - 2 * t) ** 3 : -5 + 2.6 * (2 * t - 1) ** 3);
const R_G = ringVon(-45.4, 44.6, .2, t => HB * fW(t) * .45, t => t < .5 ? -9.6 + 3.2 * (1 - 2 * t) ** 2 : -9.6 + 3.8 * (2 * t - 1) ** 5);
const R_KIEL = ringVon(-43, 43.8, .2, t => 1.1 * Math.min(1, t * 10, (1 - t) * 14 + .05), (t, v) => KIELZ(v));
const NR = R_D.length, TR = [N, N + 1, N + 2, N + 3, N + 4, N + 5, N + 6];   /* Spiegel-Punkte im Ring */

/* Ring nach außen (d > 0) oder innen versetzen, waagerecht */
function versatz(ring, d) {
  const n = ring.length, mv = ring.reduce((a, p) => a + p[1], 0) / n;
  return ring.map((p, i) => { const a = ring[(i - 1 + n) % n], e = ring[(i + 1) % n];
    let nx = e[1] - a[1], ny = -(e[0] - a[0]); const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    if (nx * p[0] + ny * (p[1] - mv) < 0) { nx = -nx; ny = -ny; }
    return [p[0] + nx * d, p[1] + ny * d, p[2]]; });
}
/* waagerechte Außennormale je Abschnitt i → i+1 */
function normalen(ring) {
  const n = ring.length, mv = ring.reduce((a, p) => a + p[1], 0) / n;
  return ring.map((a, i) => { const e = ring[(i + 1) % n]; let nx = e[1] - a[1], ny = -(e[0] - a[0]); const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    if (nx * (a[0] + e[0]) / 2 + ny * ((a[1] + e[1]) / 2 - mv) < 0) { nx = -nx; ny = -ny; } return [nx, ny, 0]; });
}
const R_DI = versatz(R_D, -.8), R_OI = versatz(R_O, -.8), R_OA = versatz(R_O, .35), R_OK = versatz(R_O, -.95), N_O = normalen(R_O);
/* zusammenhängende Läufe (ringförmig) */
function laeufe(fl) {
  const n = fl.length, out = [];
  for (let i = 0; i < n; i++) if (fl[i] && !fl[(i - 1 + n) % n]) { const r = []; for (let k = i; fl[k] && r.length < n; k = (k + 1) % n) r.push(k); out.push(r); }
  if (!out.length && fl[0]) out.push([...Array(n).keys()]);
  return out;
}
const band = (A, B, r) => { const n = A.length, z = (r[r.length - 1] + 1) % n, ks = [...r, z]; return [...ks.map(k => A[k]), ...ks.slice().reverse().map(k => B[k])]; };
/* halbe Breite auf Höhe der Bordwand, an der Wasserlinie, und Bordwand auf beliebiger Höhe */
const hbD = v => HB * fD(Math.min(1, Math.max(0, (v + 56) / 111)));
const hbO = v => { const t = Math.min(1, Math.max(0, (v + 56.4) / 111.5)); return HB * fD(t) * (1 + .03 * (1 - t) ** 3); };
const hbW = v => HB * fW(Math.min(1, Math.max(0, (v + 50.5) / 100.1)));
const wandU = (v, z) => hbW(v) + (hbD(v) - hbW(v)) * z / SPRUNG(v);
const deckZ = (u, v) => (Math.abs(u) < LUKE.u && v > LUKE.v0 && v < LUKE.v1) ? LUKE.z + .5 : SPRUNG(v);
/* Spiegel: Mittellinie von der Wasserlinie (v 50.5) bis an Deck (v 55.95) */
const spiegelV = z => R_W[N + 3][1] + (R_D[N + 3][1] - R_W[N + 3][1]) * z / R_D[N + 3][2];

const STD = {motor: 'd30', steuerhaus: 'holz', rumpf: 'kraweel', ladebaum: 'baum', beiboot: 'ohne', anker: 'hand'};   /* Beiboot nicht von Anfang an (A149); v6.04: das Schlauchboot hat jetzt einen Außenborder */
const KL = Math.PI / 2;

const def = BK.neuesBoot({
  id: 'kutter', name: 'Frieda (Kutter)', untertitel: 'Umgebauter Fischkutter, 9 m, Verdränger, Einbau-Diesel mit Welle',
  idee: 'Hinnerks alter Fischkutter, zum Wohnboot umgebaut: langsam, robust, liegt ruhig in der See, unter Deck viel Platz.',
  laenge: 112, breite: 42, massstab: .095,
  farben: {rumpf: '#2f5f52', schanz: '#efe6cf', streifen: '#e2b23c', unterwasser: '#a5432f', deck: '#dcc8a0', dach: '#f1ead8', haus: '#a8693c',
    holz: '#8a5a33', mast: '#c9975a', fenster: '#86aec9', verdeck: '#5d7f99', metall: '#8d969c', dunkel: '#2f3236'},
  farbNamen: {rumpf: 'Rumpf', schanz: 'Schanzkleid', streifen: 'Zierstreifen', unterwasser: 'Unterwasser', deck: 'Deck', haus: 'Steuerhaus', dach: 'Dach'},
  upgrades: {
    motor: {name: 'Motor', wahl: {d30: 'Diesel 30 PS', d50: 'Diesel 50 PS mit Schalldämpfer', d75: 'Diesel 75 PS mit Schornstein'}, std: 'd30'},
    rumpf: {name: 'Rumpf', wahl: {kraweel: 'Holz glatt (kraweel)', klinker: 'Holz geklinkert', stahl: 'Stahl genietet'}, std: 'kraweel'},
    ladebaum: {name: 'Ladegeschirr', wahl: {ohne: 'Nur Mast', baum: 'Ladebaum mit Talje', winsch: 'Ladebaum mit Winsch'}, std: 'baum'},
    beiboot: {name: 'Beiboot', wahl: {ohne: 'Ohne', jolle: 'Holzjolle auf dem Salondach', schlauch: 'Schlauchboot mit Außenborder auf dem Salondach'}, std: 'ohne'},
    anker: {name: 'Anker', wahl: {hand: 'Stockanker am Kranbalken', winsch: 'Ankerwinsch mit Bugrolle'}, std: 'hand'}
  },
  wasserlinie: R_W.map(([u, v]) => [u, v]),
  plaetze: {
    vordeck: {art: 'vordeck', name: 'Vordeck', u: 0, v: -34, z: SPRUNG(-34), dreh: 0, w: 10, d: 7},
    luke: {art: 'dach', name: 'Lukendeckel', u: 0, v: -7, z: LUKE.z + .5, dreh: 0, w: 11, d: 14},
    dach: {art: 'dach', name: 'Steuerhausdach', u: 0, v: 28, z: HAUS.z + 1.1, dreh: 0, w: 16, d: 14},
    mast: {art: 'mast', name: 'Masttopp', u: 0, v: MAST.v, z: 58},
    cockpit: {art: 'cockpit', name: 'Achterdeck', u: -3, v: 45, z: SPRUNG(45), dreh: 0, w: 9, d: 6},
    relingSb: {art: 'reling', name: 'Schanzkleid Steuerbord', u: hbO(-4) - .3, v: -4, z: OBEN(-4), dreh: -KL, w: 24},
    relingBb: {art: 'reling', name: 'Schanzkleid Backbord', u: -(hbO(-4) - .3), v: -4, z: OBEN(-4), dreh: KL, w: 24},
    wandSb: {art: 'wand', name: 'Bordwand Steuerbord', u: wandU(2, SPRUNG(2) - 4) + .1, v: 2, z: SPRUNG(2) - 4, dreh: -KL, w: 30},
    wandBb: {art: 'wand', name: 'Bordwand Backbord', u: -(wandU(2, SPRUNG(2) - 4) + .1), v: 2, z: SPRUNG(2) - 4, dreh: KL, w: 30},
    spiegel: {art: 'spiegel', name: 'Spiegel', u: 0, v: spiegelV(3.4) + .15, z: 3.4, dreh: 0, w: 7},
    heck: {art: 'heck', name: 'Heck (Schanzkleid achtern)', u: 0, v: 55.3, z: OBEN(55.3), dreh: 0, w: 16},
    pollerVornSb: {art: 'klampe', name: 'Poller vorn Steuerbord', u: 6.5, v: -40.5, z: SPRUNG(-40.5) + 1.3, dreh: -KL},
    pollerVornBb: {art: 'klampe', name: 'Poller vorn Backbord', u: -6.5, v: -40.5, z: SPRUNG(-40.5) + 1.3, dreh: KL},
    klampeMitteSb: {art: 'klampe', name: 'Klampe mittschiffs Steuerbord', u: hbO(8) - .3, v: 8, z: OBEN(8) + .7, dreh: -KL},
    klampeMitteBb: {art: 'klampe', name: 'Klampe mittschiffs Backbord', u: -(hbO(8) - .3), v: 8, z: OBEN(8) + .7, dreh: KL},
    pollerAchternSb: {art: 'klampe', name: 'Poller achtern Steuerbord', u: 9, v: 47.5, z: SPRUNG(47.5) + 1.3, dreh: -KL},
    pollerAchternBb: {art: 'klampe', name: 'Poller achtern Backbord', u: -9, v: 47.5, z: SPRUNG(47.5) + 1.3, dreh: KL}
  },
  crew: {steuer: {u: -4, v: 32, z: SPRUNG(32), pose: 'rad'}, achterdeck: {u: 5, v: 44, z: SPRUNG(44)}, vorschiff: {u: -3, v: -42, z: SPRUNG(-42)}, seitendeck: {u: 15.5, v: -4, z: SPRUNG(-4)}},   /* v6.03: Hinnerk am Außenfahrstand achtern (drinnen stünde er hinter den Fenstern) */
  deckZ,
  bauen(c, b) { bauen(c, b); }
});
const PL = def.plaetze;
const PL_DACH = {holz: {u: 0, v: 16, z: HAUS.z + 1.1, w: 16, d: 14}, offen: {u: 0, v: 16, z: HAUS.z + 1.1, w: 16, d: 14}};

/* ---------- kleine Zeichenhilfen ---------- */
const offenD = q => 'M' + q.map(p => BK.r1(p[0]) + ' ' + BK.r1(p[1])).join('L');
/* Umrisslinie in Tusche (fest dünn wie im Kern) */
const tusche = (c, pts, zu = false, w = 1) => c.st.tinte ? `<path d="${zu ? c.pfad(pts.map(p => c.Pw(...p))) : offenD(pts.map(p => c.Pw(...p)))}" fill="none" stroke="${c.TINTE}" stroke-width="${BK.r1(c.st.w * w * 10) / 10}" stroke-linejoin="round" stroke-linecap="round"/>` : '';
/* Fläche mit Licht, ohne Umriss (für gewölbte Flächen aus vielen Stücken) */
function fuell(c, pts, farbe, n, ex = '') {
  const d = c.pfad(pts.map(p => c.Pw(...p))), sch = n ? (1 - c.hell(c.R(n))) * .5 : 0;
  return `<path d="${d}" fill="${farbe}"${ex}/>` + (sch > .02 ? `<path d="${d}" fill="#1b1209" opacity="${Math.round(sch * 100) / 100}"/>` : '');
}
const kreuz = (a, e) => [a[1] * e[2] - a[2] * e[1], a[2] * e[0] - a[0] * e[2], a[0] * e[1] - a[1] * e[0]];
const sub = (a, e) => [a[0] - e[0], a[1] - e[1], a[2] - e[2]];
/* Sichtbarkeit der Rumpfstücke wie im Kern (Normale mit Ausstellung) */
function sichtRumpf(c, ru, ro) {
  const n = ru.length, mu = ro.reduce((a, p) => a + p[0], 0) / n, mv = ro.reduce((a, p) => a + p[1], 0) / n;
  return ru.map((_, i) => { const j = (i + 1) % n, a = ro[i], e = ro[j], a2 = ru[i], e2 = ru[j];
    const h = [(a[0] + e[0] - a2[0] - e2[0]) / 2, (a[1] + e[1] - a2[1] - e2[1]) / 2, (a[2] + e[2] - a2[2] - e2[2]) / 2];
    let nn = BK.norm(kreuz(sub(e, a), h));
    if (nn[0] * ((a[0] + e[0]) / 2 - mu) + nn[1] * ((a[1] + e[1]) / 2 - mv) < 0) nn = nn.map(x => -x);
    return {vis: c.zuUns(nn), n: nn}; });
}
/* Punkt auf einer Ringseite bei v (seite +1 Steuerbord, -1 Backbord), mit Abschnitt-Index im Ring */
function seitePunkt(ring, v, seite) {
  for (let i = 1; i < N; i++) { const a = ring[i], e = ring[i + 1];
    if (v >= a[1] && v <= e[1]) { const f = (v - a[1]) / ((e[1] - a[1]) || 1), p = BK.mix(a, e, f);
      return seite > 0 ? {p, i} : {p: [-p[0], p[1], p[2]], i: NR - 1 - i}; } }
  return null;
}
/* dünne Platte (konvexer Umriss in der v-z-Ebene, Dicke quer): Ruderblatt, Kranbalken … */
function platte(c, umriss, d, farbe, u0 = 0) {
  const n = umriss.length, mv = umriss.reduce((a, p) => a + p[0], 0) / n, mz = umriss.reduce((a, p) => a + p[1], 0) / n;
  let s = '';
  for (let i = 0; i < n; i++) { const [v1, z1] = umriss[i], [v2, z2] = umriss[(i + 1) % n];
    let nv = z2 - z1, nz = -(v2 - v1); const l = Math.hypot(nv, nz) || 1; nv /= l; nz /= l;
    if (nv * ((v1 + v2) / 2 - mv) + nz * ((z1 + z2) / 2 - mz) < 0) { nv = -nv; nz = -nz; }
    if (c.zuUns([0, nv, nz])) s += c.flaeche([[u0 - d, v1, z1], [u0 + d, v1, z1], [u0 + d, v2, z2], [u0 - d, v2, z2]], farbe, [0, nv, nz]); }
  for (const sd of [-1, 1]) if (c.zuUns([sd, 0, 0])) s += c.flaeche(umriss.map(([v, z]) => [u0 + sd * d, v, z]), farbe, [sd, 0, 0]);
  return s;
}
/* Laterne: schwarzes Kästchen, Glas in Richtung n (lokal) */
function laterne(c, p, n, glas) {
  const [u, v, z] = p, s = .75;
  let out = c.box(u - s, u + s, v - s, v + s, z - .9, z + .9, '#2b2b2b') + c.box(u - s * 1.15, u + s * 1.15, v - s * 1.15, v + s * 1.15, z + .9, z + 1.25, '#2b2b2b');
  if (c.zuUns(n)) { const m = [u + n[0] * (s + .05), v + n[1] * (s + .05), z], q = [-n[1], n[0], 0];
    out += c.flaeche([[m[0] - q[0] * .55, m[1] - q[1] * .55, z - .65], [m[0] + q[0] * .55, m[1] + q[1] * .55, z - .65], [m[0] + q[0] * .55, m[1] + q[1] * .55, z + .65], [m[0] - q[0] * .55, m[1] - q[1] * .55, z + .65]], glas); }
  return out;
}
/* Doppelpoller auf Deck, x längs */
function poller(c, u, v) {
  const z = SPRUNG(v);
  let s = c.box(u - 1, u + 1, v - 2.2, v + 2.2, z, z + .45, '#2b2b2b');
  const p = [-1.1, 1.1].map(dv => [u, v + dv]).sort((a, e) => c.Pw(e[0], e[1], z)[2] - c.Pw(a[0], a[1], z)[2]);
  for (const [pu, pv] of p) s += c.rohr([pu, pv, z + .4], [pu, pv, z + 2.3], .62, '#34383c') + c.scheibe([pu, pv, z + 2.35], [1, 0, 0], [0, 1, 0], .8, '#4a4f54');
  return s;
}
/* Hornklampe auf der Schandeckel-Leiste, x längs */
function klampe(c, u, v) {
  const z = OBEN(v) + .05;
  return c.box(u - .45, u + .45, v - .9, v + .9, z, z + .8, '#34383c') + c.rohr([u, v - 1.9, z + 1.05], [u, v + 1.9, z + 1.05], .38, '#4a4f54');
}

/* ---------- Zeichnen ---------- */
function bauen(c, b) {
  const up = Object.assign({}, STD, b.upgrades), F = c.F, uw = b.unterwasser;

  /* Plätze, die vom Ausbau abhängen: Dach (Steuerhaus oder Maschinenkappe), Luke (Beiboot obendrauf) */
  Object.assign(PL.dach, PL_DACH.holz);
  PL.dach.name = 'Salondach achtern';
  PL.luke.z = up.beiboot === 'jolle' ? LUKE.z + 4.6 : up.beiboot === 'schlauch' ? LUKE.z + 1.2 : LUKE.z + .5;
  PL.luke.name = up.beiboot === 'jolle' ? 'Jolle (kieloben)' : up.beiboot === 'schlauch' ? 'Schlauchboot' : 'Kajütdach';

  /* 1. Unterwasserschiff: Kiel, Bauch, Kimm (nur im Schnitt), sonst nur ein Streifen Antifouling */
  if (uw) {
    c.rumpfTeil(c.rumpf(R_KIEL, R_G, F('unterwasser')));
    c.rumpfTeil(c.rumpf(R_G, R_K, F('unterwasser')));
    c.rumpfTeil(c.rumpf(R_K, R_W, F('unterwasser')));
  } else c.rumpfTeil(c.rumpf(R_U, R_W, F('unterwasser')));

  /* 2. Bordwand (Wasserlinie bis Deck) mit Wasserpass, Zierstreifen, Scheuerleiste und Planken je nach Rumpf */
  const kanten = [.2, .32, .44, .56, .68, .89];
  const pl = up.rumpf === 'klinker' ? kanten.flatMap(k => [[k - .022, k, 'rgba(30,18,8,.34)'], [k, k + .012, 'rgba(255,244,220,.22)']])
    : up.rumpf === 'stahl' ? [.36, .62].map(k => [k, k + .008, 'rgba(20,12,5,.38)'])
    : kanten.map(k => [k, k + .006, 'rgba(30,18,8,.13)']);
  const bnd = [[0, .065, F('unterwasser')], [.065, .1, '#f3ecd8'], ...pl, [.77, .82, F('streifen')], [.92, 1, '#5a3820']];
  c.rumpfTeil(c.rumpf(R_W, R_D, F('rumpf'), {baender: bnd}));
  const sicht = sichtRumpf(c, R_W, R_D);
  /* Stahl: Plattenstöße und Nieten */
  if (up.rumpf === 'stahl') {
    let s = '';
    for (let i = 0; i < NR; i++) { if (!sicht[i].vis) continue; const j = (i + 1) % NR;
      if (i % 3 === 0 && !TR.includes(i)) s += c.zug([BK.mix(R_W[i], R_D[i], .1), BK.mix(R_W[i], R_D[i], .77)], 'rgba(20,12,5,.38)', .1);
      const len = Math.hypot(R_D[j][0] - R_D[i][0], R_D[j][1] - R_D[i][1]), m = Math.max(1, Math.round(len / 2.4));
      for (const k of [.38, .64, .735]) for (let q = 0; q < m; q++) { const f = (q + .5) / m, p = c.Pw(...BK.mix(BK.mix(R_W[i], R_W[j], f), BK.mix(R_D[i], R_D[j], f), k));
        s += `<circle cx="${BK.r1(p[0])}" cy="${BK.r1(p[1])}" r="${BK.r1(Math.max(.35, .17 * p[3]) * 10) / 10}" fill="rgba(25,15,6,.5)"/>`; } }
    c.rumpfTeil(s);
  }
  /* Spiegel: eigene Fläche mit Kante, Zierstreifen und Name */
  const nSp = BK.norm(kreuz(sub(R_D[N + 6], R_D[N]), sub(R_D[N + 3], R_W[N + 3])));   /* zeigt nach achtern (und etwas nach unten) */
  if (c.zuUns(nSp)) {
    const top = TR.map(k => R_D[k]), bot = TR.map(k => R_W[k]), mk = k => TR.map((i, q) => BK.mix(bot[q], top[q], k));
    let s = c.flaeche([...top, ...bot.slice().reverse()], F('rumpf'), nSp);
    for (const [k0, k1, fb] of [[0, .065, F('unterwasser')], [.065, .1, '#f3ecd8'], [.77, .82, F('streifen')], [.92, 1, '#5a3820']]) s += fuell(c, [...mk(k0), ...mk(k1).reverse()], fb);
    const f = Math.max(.15, -BK.dot(c.R(nSp), c.bl));
    s += c.text([0, spiegelV(8.2) + .2, 8.2], 'FRIEDA', 2.7, '#f3ecd8', {sx: f}) + c.text([0, spiegelV(6.2) + .2, 6.2], 'KUTTERSHAVEN', 1.2, '#f3ecd8', {sx: f * .95});
    c.rumpfTeil(s);
  }
  /* Name am Bug */
  for (const sd of [1, -1]) { const sp = seitePunkt(R_D, -40.5, sd); if (!sp || !sicht[sp.i].vis) continue;
    const f = Math.max(.15, -BK.dot(c.R(sicht[sp.i].n), c.bl)), z = SPRUNG(-40.5) - 5.2;
    c.rumpfTeil(c.text([sd * (wandU(-40.5, z) + .15), -40.5, z], 'FRIEDA', 2.2, '#f3ecd8', {sx: f})); }

  /* Vorsteven unter Deck (wird vom Deck verdeckt, wo er hinter dem Bug liegt) */
  if (sicht[0].vis || sicht[NR - 1].vis) { const stv = uw ? [R_KIEL[0], R_G[0], R_K[0], R_W[0], R_D[0]] : [R_U[0], R_W[0], R_D[0]];
    let sv = ''; for (let i = 0; i < stv.length - 1; i++) sv += c.rohr(stv[i], stv[i + 1], .34, i < stv.length - 2 ? '#7a3424' : '#24453c');
    c.rumpfTeil(sv); }

  /* 3. Deck mit Planken und Wassergang */
  c.rumpfTeil(c.deckel(R_DI, F('deck')));
  let dk = tusche(c, versatz(R_D, -2.4).map(p => [p[0], p[1], p[2] + .02]), true, .6);
  for (let k = -7; k <= 7; k++) { const u = k * 2.5; let lauf = [];
    for (let v = -54; v <= 55; v += 2) { if (hbD(v) - 2.8 > Math.abs(u)) lauf.push([u, v, SPRUNG(v) + .02]); else if (lauf.length) { if (lauf.length > 1) dk += c.zug(lauf, 'rgba(110,75,40,.35)', .12); lauf = []; } }
    if (lauf.length > 1) dk += c.zug(lauf, 'rgba(110,75,40,.35)', .12); }
  c.rumpfTeil(dk);

  /* 4. Schanzkleid: vorn liegende Seite als ein Stück (glatt), hinten liegende Innenseiten in Abschnitten (wirken wie Stützen) */
  const nah = N_O.map(n => c.zuUns(n));
  let tNah = 1e9, pNah = R_O[0];
  for (const p of R_O) { const t = c.Pw(...p)[2]; if (t < tNah) { tNah = t; pNah = p; } }
  let sNah = c.rumpf(R_D, R_O, F('schanz'), {baender: [[0, .14, 'rgba(40,25,10,.16)']]});
  if (up.rumpf === 'stahl') for (let i = 0; i < NR; i++) if (nah[i]) { const p = c.Pw(...BK.mix(BK.mix(R_D[i], R_D[(i + 1) % NR], .5), BK.mix(R_O[i], R_O[(i + 1) % NR], .5), .55));
    sNah += `<circle cx="${BK.r1(p[0])}" cy="${BK.r1(p[1])}" r="${BK.r1(Math.max(.35, .17 * p[3]) * 10) / 10}" fill="rgba(25,15,6,.45)"/>`; }
  /* Wasserpforten (Speigatten) unten im Schanzkleid */
  for (const sd of [1, -1]) for (const v of [-14, -2, 10, 30]) { const a = seitePunkt(R_D, v - 1.3, sd), e = seitePunkt(R_D, v + 1.3, sd); if (!a || !e || !nah[a.i]) continue;
    const o = sd * .06, za = SPRUNG(v - 1.3), ze = SPRUNG(v + 1.3);
    sNah += c.flaeche([[a.p[0] + o, a.p[1], za + .3], [e.p[0] + o, e.p[1], ze + .3], [e.p[0] + o, e.p[1], ze + 1.3], [a.p[0] + o, a.p[1], za + 1.3]], '#2a1d12'); }
  for (const r of laeufe(nah)) sNah += c.flaeche(band(R_OA, R_OK, r), F('holz'), [0, 0, 1]);
  c.teil(pNah, sNah);
  /* hinten liegende Innenseiten und Leiste, je drei Abschnitte ein Teil */
  for (const r of laeufe(nah.map(x => !x))) for (let q = 0; q < r.length; q += 3) {
    const st = r.slice(q, q + 3); let s = '';
    for (const i of st) { const j = (i + 1) % NR, n = N_O[i].map(x => -x); if (c.zuUns(n)) s += c.flaeche([R_DI[i], R_DI[j], R_OI[j], R_OI[i]], F('schanz'), n); }
    s += c.flaeche(band(R_OA, R_OK, st), F('holz'), [0, 0, 1]);
    c.teil(R_OI[st[Math.floor(st.length / 2)]], s);
  }
  /* Dinge außen an Wand, Reling, Spiegel und Heck: auf der sichtbaren Seite nach dem Schanzkleid zeichnen */
  for (const p of Object.values(PL)) {
    if (!['wand', 'reling', 'spiegel', 'heck'].includes(p.art) && !(p.art === 'klampe' && p.name.includes('mittschiffs'))) continue;
    const y = [-Math.sin(p.dreh || 0), Math.cos(p.dreh || 0), 0];
    p.dt = c.zuUns(y) ? Math.min(0, tNah - c.Pw(p.u, p.v, p.z)[2] - 1.5) : 0;
  }

  /* 5. Steven: Kopf über dem Schanzkleid; von vorn auch die Kante am Schanzkleid */
  { const kopf = [0, R_O[0][1] - .1, R_O[0][2] + 1.4];
    c.teil(R_D[0], (c.zuUns([0, -1, 0]) ? c.rohr(R_D[0], R_O[0], .34, '#5a3820') : '') + c.rohr([0, R_O[0][1], R_O[0][2] - .3], kopf, .42, '#5a3820') + c.scheibe(kopf, [1, 0, 0], [0, 1, 0], .45, '#5a3820'), -3); }

  /* 6. Klampen und Poller */
  for (const [u, v] of [[6.5, -40.5], [-6.5, -40.5], [9, 47.5], [-9, 47.5]]) c.teil([u, v, SPRUNG(v)], poller(c, u, v));
  for (const sd of [1, -1]) { const u = sd * (hbO(8) - .3), p = [u, 8, OBEN(8)], t = c.Pw(...p)[2];
    c.teil(p, klampe(c, u, 8), nah[seitePunkt(R_O, 8, sd).i] ? Math.min(0, tNah - t - 1.4) : 0); }

  /* 7. (v6.03) Der Kajütaufbau ist im Salon aufgegangen (steuerHolz) */

  /* 8. Lüfter (Hutze) auf dem Vorschiff */
  { const p = [-7, -29, SPRUNG(-29)]; c.teil(p, c.rohr(p, [p[0], p[1], p[2] + 3.4], .7, '#efe6cf') + c.scheibe([p[0], p[1] - .5, p[2] + 3.9], [1, 0, 0], [0, .3, .95], 1.35, '#c0392b') + c.scheibe([p[0], p[1] - .7, p[2] + 3.85], [1, 0, 0], [0, .3, .95], .85, '#2b1d14')); }

  /* 9. Steuerstand */
  steuerHolz(c, up);   /* v6.03: immer der Salon im Steuerhaus (die Wahl „offen“ gibt es nicht mehr) */
  aussenfahrstand(c);

  /* 10. Motor: Abgas je nach Stärke */
  abgas(c, up);

  /* 11. Mast mit Wanten, Stag, Toplicht und Ladegeschirr */
  mastUndBaum(c, up);

  /* 12. Anker */
  anker(c, up, nah, tNah);

  /* 13. Beiboot */
  if (up.beiboot === 'jolle') jolle(c);
  else if (up.beiboot === 'schlauch') schlauchboot(c);

  /* 14. Hecklicht auf dem Schanzkleid achtern */
  { const p = [4.5, 54.4, OBEN(54.4)]; c.teil(p, c.rohr(p, [p[0], p[1], p[2] + 2], .25, '#2b2b2b') + laterne(c, [p[0], p[1], p[2] + 2.9], [0, 1, 0], '#fff4c8'), nah[seitePunkt(R_O, 54.4, 1).i] ? Math.min(0, tNah - c.Pw(...p)[2] - 1) : 0); }

  /* 15. Unterwasser: Achtersteven, Welle, Schraube, Ruder auf der Ruderhacke */
  if (uw) unterwasser(c, up, b);
}

/* ---------- Steuerhaus aus Holz ---------- */
function steuerHolz(c, up) {
  const {u: hu, v0, v1, z: zT} = HAUS, F = c.F;
  const unten = [[-hu, v0], [hu, v0], [hu, v1], [-hu, v1]].map(([u, v]) => [u, v, SPRUNG(v)]);
  const oben = [[-hu + .25, v0 - .7], [hu - .25, v0 - .7], [hu - .25, v1], [-hu + .25, v1]].map(([u, v]) => [u, v, zT]);
  const fenster = (P, n, s0, s1, k0, k1) => {
    const q = (s, k) => P(s, k).map((x, i) => x + n[i] * .1), r = (s, k) => P(s, k).map((x, i) => x + n[i] * .14);
    const ds = (s1 - s0) * .1, dk = (k1 - k0) * .09;
    return c.flaeche([q(s0 - ds, k0 - dk), q(s1 + ds, k0 - dk), q(s1 + ds, k1 + dk), q(s0 - ds, k1 + dk)], '#f4ecd6', n)
      + c.flaeche([r(s0, k0), r(s1, k0), r(s1, k1), r(s0, k1)], F('fenster'))
      + fuell(c, [r(s0 + (s1 - s0) * .15, k0 + (k1 - k0) * .2), r(s0 + (s1 - s0) * .32, k0 + (k1 - k0) * .2), r(s0 + (s1 - s0) * .62, k1 - (k1 - k0) * .1), r(s0 + (s1 - s0) * .45, k1 - (k1 - k0) * .1)], 'rgba(255,255,255,.5)');
  };
  const deko = (a, e, o2, d, n) => {
    const P = (s, k) => BK.mix(BK.mix(a, e, s), BK.mix(d, o2, s), k);
    const sv = v => (v - a[1]) / ((e[1] - a[1]) || 1);
    let s = fuell(c, [P(0, 0), P(1, 0), P(1, .07), P(0, .07)], 'rgba(40,22,8,.35)');
    if (n[1] < -.7) for (const [s0, s1] of [[.07, .33], [.37, .63], [.67, .93]]) s += fenster(P, n, s0, s1, .56, .88);
    else if (n[1] > .7) s += fenster(P, n, .58, .86, .58, .86) + c.flaeche([P(.14, .03), P(.44, .03), P(.44, .9), P(.14, .9)].map(p => p.map((x, i) => x + n[i] * .1)), '#7a4a2a', n) + fenster(P, n, .19, .39, .6, .82);
    else if (n[0] > .7) { for (const [va, vb] of [[v0 + 3, v0 + 12], [v0 + 14, v0 + 23], [v0 + 25, v0 + 34]]) s += fenster(P, n, sv(va), sv(vb), .5, .86);
      const d0 = sv(v1 - 10), d1 = sv(v1 - 4); s += c.flaeche([P(d0, .03), P(d1, .03), P(d1, .9), P(d0, .9)].map(p => p.map((x, i) => x + n[i] * .1)), '#7a4a2a', n) + fenster(P, n, d0 + (d1 - d0) * .18, d1 - (d1 - d0) * .18, .55, .8)
        + c.scheibe(P(d0 + (d1 - d0) * .15, .45).map((x, i) => x + n[i] * .2), [0, 1, 0], [0, 0, 1], .35, '#c9a24a'); }
    else if (n[0] < -.7) for (const [va, vb] of [[v0 + 3, v0 + 12], [v0 + 14, v0 + 23], [v0 + 25, v0 + 34], [v0 + 36, v0 + 44]]) s += fenster(P, n, sv(va), sv(vb), .5, .86);
    return s;
  };
  let s = c.loft(unten, oben, F('haus'), deko);
  /* Eckpfosten (nur sichtbare) */
  const ecken = [[-1, 0], [1, 0], [1, 1], [-1, 1]];
  for (const [sd, hv] of ecken) { const nU = [sd, 0, 0], nV = [0, hv ? 1 : -1, 0]; if (!c.zuUns(nU) && !c.zuUns(nV)) continue;
    const u0 = sd * hu, uo = sd * (hu - .25), va = hv ? v1 : v0, vo = hv ? v1 : v0 - .7;
    s += c.rohr([u0, va, SPRUNG(va)], [uo, vo, zT], .38, '#6e4326'); }
  /* Dach mit Überstand, Handläufe, Signalhorn */
  s += c.box(-hu - 1.1, hu + 1.1, v0 - 1.8, v1 + 1.1, zT, zT + 1.1, F('dach'));
  const hU = hu - 1, hl = [-1, 1].sort((a, e) => c.Pw(e * hU, v1 - 6, zT)[2] - c.Pw(a * hU, v1 - 6, zT)[2]);
  for (const sd of hl) { for (const v of [v0 + 2, (v0 + v1) / 2, v1 - 2]) s += c.linie([sd * hU, v, zT + 1.1], [sd * hU, v, zT + 2], '#6e4326', .3); s += c.rohr([sd * hU, v0 + 1.6, zT + 2], [sd * hU, v1 - 1.6, zT + 2], .3, '#8a5a33'); }
  s += c.rohr([-5, v0 + .6, zT + 1.6], [-5, v0 - 1, zT + 2.1], .3, '#c9a24a') + c.scheibe([-5, v0 - 1.2, zT + 2.15], [1, 0, 0], [0, 0, 1], .7, '#c9a24a');
  c.teil([0, (v0 + v1) / 2, zT * .6], s);
  /* Laternenbretter mit Seitenlaternen (grün Steuerbord, rot Backbord) */
  for (const sd of [1, -1]) { const u = sd * hu, p = [u + sd * .8, v0 + 2.4, zT - 5.5];
    const brett = c.box(Math.min(u, u + sd * 1.7), Math.max(u, u + sd * 1.7), v0 + 1, v0 + 4, zT - 7.1, zT - 3.9, sd > 0 ? '#2f7a4f' : '#c0392b')
      + laterne(c, [u + sd * .95, v0 + 1.3, zT - 5.5], [0, -1, 0], sd > 0 ? '#3fbf63' : '#e2412f');
    c.teil(p, brett); }
}

/* ---------- v6.03: Außenfahrstand auf dem Achterdeck (Säule mit Rad), dort steht Hinnerk an Deck ---------- */
function aussenfahrstand(c) {
  const F = c.F, u = -4, v = 30.4, z0 = SPRUNG(v);
  let s = c.box(u - 1.4, u + 1.4, v - 1.2, v + 1.2, z0, z0 + 9, F('holz')) + c.box(u - 1.8, u + 1.8, v - 1.6, v + 1.6, z0 + 9, z0 + 9.6, '#6e4326');
  s += c.zug(c.ring([u, v + 1.9, z0 + 11.5], [1, 0, 0], [0, 0, 1], 2.6, 16), '#8a5a33', .45, true) + c.scheibe([u, v + 2, z0 + 11.5], [1, 0, 0], [0, 0, 1], .55, '#c9a24a');
  for (let i = 0; i < 6; i++) { const w = i * Math.PI / 3; s += c.linie([u, v + 1.9, z0 + 11.5], [u + 3.1 * Math.cos(w), v + 1.9, z0 + 11.5 + 3.1 * Math.sin(w)], '#8a5a33', .28); }
  c.teil([u, v, z0 + 5], s);
}

/* ---------- Offener Steuerstand mit Sprayhood, Maschinenkappe dahinter ---------- */
function steuerOffen(c, up) {
  const F = c.F, zb = 15.8;
  const sockel = (u0, u1, v0, v1, z1, farbe) => { const g = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; return c.loft(g.map(([u, v]) => [u, v, SPRUNG(v)]), g.map(([u, v]) => [u, v, z1]), farbe) + c.deckel(g.map(([u, v]) => [u, v, z1]), farbe); };
  /* Pult vorn, Seitenwände */
  c.teil([0, 20.7, 13], sockel(-9, 9, 19.6, 21.8, zb, F('haus')) + c.box(-8.6, 8.6, 19.9, 21.5, zb, zb + .35, '#6e4326'));
  for (const sd of [1, -1]) c.teil([sd * 8.5, 29, 12], sockel(Math.min(sd * 8, sd * 9), Math.max(sd * 8, sd * 9), 21.8, 36.5, zb - 1.2, F('haus')));
  /* Seitenlaternen vorn auf den Ecken */
  for (const sd of [1, -1]) c.teil([sd * 9.6, 20.4, zb], laterne(c, [sd * 9.7, 20.4, zb + 1.2], [sd * .7, -.7, 0].map(x => x / Math.hypot(.7, .7)), sd > 0 ? '#3fbf63' : '#e2412f'));
  /* Steuerrad mit Griffen */
  { const m = [-3, 23.4, 19.2], a1 = [1, 0, 0], a2 = [0, -.36, .93];
    let s = c.rohr([m[0], 21.6, zb + .2], [m[0], m[1] + .3, m[2] - .1], .35, '#6e4326');
    const rad = c.ring(m, a1, a2, 2.9, 20); s += c.zug(rad, '#4a2f1c', .75, true) + c.zug(rad, F('holz'), .45, true);
    for (let k = 0; k < 8; k++) { const w = k * Math.PI / 4, d = [0, 1, 2].map(i => a1[i] * Math.cos(w) + a2[i] * Math.sin(w));
      s += c.linie(m, m.map((x, i) => x + d[i] * 3.9), F('holz'), .32); }
    s += c.scheibe(m, a1, a2, .55, '#c9a24a');
    c.teil(m, s); }
  /* Sprayhood: Bügel mit Persenning, Klarsichtfenster vorn, innen dunkel (drei Teile, damit das Steuerrad richtig davor oder dahinter liegt) */
  { const bv = [20.1, 22.7, 25.7, 28.8], bh = [5.6, 8.4, 9.6, 10], bw = [8.5, 8.8, 8.9, 8.9], M = 10;
    const A = bv.map((v, k) => Array.from({length: M + 1}, (_, m) => { const th = Math.PI * m / M; return [bw[k] * Math.cos(th), v, zb + bh[k] * Math.sin(th)]; }));
    if (c.zuUns([0, 1, 0])) c.teil([0, 20, zb + 4], fuell(c, A[3], '#3a4650') + fuell(c, A[0].map(([u, v, z]) => [u * .72, v + .05, zb + .9 + (z - zb) * .62]), 'rgba(160,195,215,.55)'));
    let s = '';
    for (let k = 0; k < 3; k++) for (let m = 0; m < M; m++) {
      const q = [A[k][m], A[k][m + 1], A[k + 1][m + 1], A[k + 1][m]], mid = q.reduce((x, p) => x.map((y, i) => y + p[i] / 4), [0, 0, 0]);
      let n = BK.norm(kreuz(sub(q[1], q[0]), sub(q[3], q[0]))); if (n[0] * mid[0] + n[2] * (mid[2] - zb) < 0) n = n.map(x => -x);
      if (!c.zuUns(n)) continue;
      s += fuell(c, q, F('verdeck'), n);
      if (k > 0) s += tusche(c, [q[0], q[1]], false, .7);
      if (k === 2) s += tusche(c, [q[3], q[2]]);
      if (m === 0) s += tusche(c, [q[0], q[3]]);
      if (m === M - 1) s += tusche(c, [q[1], q[2]]);
    }
    c.teil([0, 24.5, zb + 4], s);
    const nF = [0, -1, .35];
    if (c.zuUns(nF)) { const fe = A[0].map(([u, v, z]) => [u * .72, v - .05, zb + .9 + (z - zb) * .62]);
      c.teil([0, 20.1, zb + 3], fuell(c, A[0], F('verdeck'), nF) + tusche(c, A[0], true) + fuell(c, fe, F('fenster')) + tusche(c, fe, true, .7), -.5); }
  }
  /* Maschinenkappe hinter dem Steuerstand */
  { let s = sockel(-5.5, 5.5, 30, 36.5, 15.3, F('haus')) + c.box(-5.9, 5.9, 29.6, 36.9, 15.3, 15.9, F('dach'));
    for (const v of [31.5, 35]) s += c.scheibe([0, v, 15.95], [1, 0, 0], [0, 1, 0], .45, '#4a4f54');
    c.teil([0, 33.2, 13], s); }
}

/* ---------- Abgas: 30 PS dünnes Rohr, 50 PS mit Schalldämpfer, 75 PS Schornstein ---------- */
function abgas(c, up) {
  const offen = false, sw = '#2d2b29';
  if (up.motor === 'd75') {
    const u = 6, v = HAUS.v1 - 6, z0 = HAUS.z + 1.1, z1 = HAUS.z + 7.5;
    const ring = (z, k, dv) => Array.from({length: 16}, (_, i) => { const w = i / 16 * Math.PI * 2; return [u + 1.85 * k * Math.cos(w), v + dv + 2.4 * k * Math.sin(w), z]; });
    let s = c.rumpf(ring(z0, 1.05, 0), ring(z1, .92, 1.4), '#3a3633', {baender: [[.56, .74, '#c0392b'], [.74, .79, '#f4ecd6'], [.86, 1, '#1f1d1b']]});
    s += c.deckel(ring(z1, .92, 1.4), '#151312') + c.rohr([u, v + 1.5, z1 - .4], [u, v + 1.6, z1 + 1.6], .55, sw);
    c.teil([u, v, 20], s);
    return;
  }
  const u = HAUS.u - 3, v = HAUS.v1 - 3, z0 = HAUS.z + 1.1, top = HAUS.z + 8;
  let s = '';
  if (up.motor === 'd50') {
    s += c.rohr([u, v, z0], [u, v, top - 7], .72, sw) + c.rohr([u, v, top - 7], [u, v, top - 2.4], 1.4, '#45413d')
      + c.zug(c.ring([u, v, top - 6], [1, 0, 0], [0, 1, 0], 1.42, 12), '#2a2725', .12, true) + c.zug(c.ring([u, v, top - 3.4], [1, 0, 0], [0, 1, 0], 1.42, 12), '#2a2725', .12, true)
      + c.rohr([u, v, top - 2.4], [u, v, top + 1.6], .6, sw);
  } else s += c.rohr([u, v, z0], [u, v, top], .55, sw);
  const zk = up.motor === 'd50' ? top + 1.6 : top;
  s += c.scheibe([u, v + .3, zk + .35], [1, 0, 0], [0, .55, .84], up.motor === 'd50' ? .85 : .75, sw);
  c.teil([u, v, zk - 6], s);
}

/* ---------- Mast, Wanten, Stag, Toplicht, Ladebaum ---------- */
function mastUndBaum(c, up) {
  const F = c.F, v = MAST.v, z0 = SPRUNG(v), draht = '#3b3f44';
  /* Wanten und Stag zuerst als eigene Teile (dünn) */
  for (const sd of [1, -1]) for (const dv of [-2, 2]) { const vw = v + dv, a = [sd * .5, v, 47], e = [sd * (hbO(vw) + .25), vw, OBEN(vw) - .6];
    c.teil(BK.mix(a, e, .5), c.linie(a, e, draht, .2) + c.box(e[0] - sd * .2, e[0] + sd * .25, vw - .4, vw + .4, e[2] - 1.6, e[2] + .2, '#4a4f54')); }
  { const a = [0, v - .6, 51], e = [0, R_O[0][1] - .1, R_O[0][2] + 1.2]; c.teil(BK.mix(a, e, .5), c.linie(a, e, draht, .2)); }
  /* Mast mit Saling und Flaggenknopf */
  let s = c.box(-1.4, 1.4, v - 1.4, v + 1.4, z0, z0 + .8, F('holz')) + c.rohr([0, v, z0], [0, v, 46], .95, F('mast')) + c.rohr([0, v, 46], [0, v, 57.5], .55, F('mast'));
  s += c.rohr([-3.2, v, 46.5], [3.2, v, 46.5], .3, F('mast')) + c.scheibe([0, v, 57.9], [1, 0, 0], [0, 1, 0], .75, '#c0392b');
  s += laterne(c, [0, v - 1.6, 42.5], [0, -1, 0], '#fff4c8');
  c.teil([0, v, 30], s);
  if (up.ladebaum === 'ohne') return;
  /* Ladebaum, Hanger, Talje mit Haken */
  /* v6.02: höher, damit der Baum über dem neuen Kajütaufbau liegt */
  /* v6.03: der Baum zeigt nach vorn übers Vordeck (achtern steht jetzt der Salon) */
  const lb = [0, v - 1, z0 + 6], le = [0, v - 13, z0 + 13], blk = [0, v - 13, z0 + 12.1], hk = [0, v - 13, z0 + 5];
  let t = c.rohr([0, v - .9, z0 + 5.1], [0, v - .9, z0 + 6.9], .7, '#4a4f54') + c.rohr(lb, le, .55, F('mast'));
  t += c.linie([0, v - .5, 45], le, draht, .18);
  t += c.scheibe(blk, [0, 1, 0], [0, 0, 1], .7, '#6e4326') + c.linie([-.2, blk[1], blk[2]], [-.2, hk[1], hk[2] + 1.6], '#d8c7a0', .16) + c.linie([.2, blk[1], blk[2]], [.2, hk[1], hk[2] + 1.6], '#d8c7a0', .16);
  t += c.scheibe([0, hk[1], hk[2] + 1.6], [0, 1, 0], [0, 0, 1], .55, '#6e4326') + c.zug([[0, hk[1], hk[2] + 1], [0, hk[1], hk[2]], [0, hk[1] + .7, hk[2] - .5], [0, hk[1] + 1.3, hk[2] + .1]], '#3b3f44', .25);
  if (up.ladebaum === 'baum') t += c.linie([0, -1.3, 24.4], [0, v + .9, z0 + 4], '#d8c7a0', .16) + c.box(-.3, .3, v + .9, v + 1.5, z0 + 3.4, z0 + 4.2, '#6e4326');
  c.teil([0, -10, 22], t);
  if (up.ladebaum === 'winsch') {
    const zw = SPRUNG(v + 3.5), wv = v + 3.6;
    let w = c.box(-2.6, 2.6, wv - 1.3, wv + 1.3, zw, zw + .6, '#3d6b52');
    const seiten = [-1, 1].sort((a, e) => c.Pw(e * 2.2, wv, zw)[2] - c.Pw(a * 2.2, wv, zw)[2]);
    w += c.box(-1.9, 1.9, wv - .3, wv + 1.2, zw + .6, zw + 2, '#3d6b52');
    for (const sd of seiten) w += c.box(Math.min(sd * 1.9, sd * 2.4), Math.max(sd * 1.9, sd * 2.4), wv - 1.1, wv + 1.1, zw + .6, zw + 3.6, '#3d6b52');
    w += c.rohr([-1.9, wv, zw + 2.7], [1.9, wv, zw + 2.7], 1.15, '#4a4f54');
    for (const du of [-1.2, -.4, .4, 1.2]) w += c.linie([du, wv - .6, zw + 3.6], [du, wv + .6, zw + 1.8], '#2b2b2b', .12);
    for (const sd of seiten) w += c.linie([sd * 2.5, wv, zw + 2.7], [sd * 3.6, wv - 1.4, zw + 1.6], '#2b2b2b', .3) + c.linie([sd * 3.6, wv - 1.4, zw + 1.6], [sd * 3.6, wv - 1.4, zw + 2.6], '#c0392b', .32);
    w += c.zug([[0, wv - .4, zw + 3.7], [0, v + 1.1, z0 + 6.8], [0, -1.6, 24.5]], '#2b2b2b', .16);
    c.teil([0, wv, zw + 2], w);
  }
}

/* ---------- Anker: Stockanker am Kranbalken oder Ankerwinsch mit Bugrolle ---------- */
function anker(c, up, nah, tNah) {
  const eisen = '#34383c';
  if (up.anker === 'winsch') {
    const v = -45, z = SPRUNG(v), kopf = [0, R_O[0][1] - .1, R_O[0][2] + .6];
    let s = c.box(-2.4, 2.4, v - 1.6, v + 1.6, z, z + 1.3, '#3d6b52');
    s += c.rohr([-1.6, v, z + 2.4], [1.6, v, z + 2.4], 1.15, '#4a4f54');
    const seiten = [-1, 1].sort((a, e) => c.Pw(e * 3, v, z)[2] - c.Pw(a * 3, v, z)[2]);
    for (const sd of seiten) s += c.box(Math.min(sd * 1.6, sd * 2.1), Math.max(sd * 1.6, sd * 2.1), v - 1.3, v + 1.3, z + 1.3, z + 3.4, '#3d6b52') + c.rohr([sd * 2.1, v, z + 2.4], [sd * 3.6, v, z + 2.4], .8, '#5b6166') + c.scheibe([sd * 3.65, v, z + 2.4], [0, 1, 0], [0, 0, 1], .9, '#5b6166');
    s += c.linie([1.5, v + .6, z + 3.4], [3.2, v + 2.6, z + 5.4], '#2b2b2b', .3);
    s += c.zug([[0, v - .8, z + 3.3], [0, -50, OBEN(-50) + .4], [0, kopf[1] + .4, kopf[2] + .5]], '#2b2b2b', .32);
    c.teil([0, v, z + 2], s);
    /* Bugrolle und Pflugscharanker vor dem Steven */
    const r = [0, kopf[1] - 1.4, kopf[2] + .2];
    let a = c.box(-.8, .8, kopf[1] - 2.2, kopf[1] + .6, kopf[2] - .3, kopf[2] + .4, '#5b6166') + c.scheibe(r, [0, 1, 0], [0, 0, 1], .7, '#4a4f54');
    a += c.rohr([0, r[1] - .2, r[2] - .3], [0, r[1] + .4, r[2] - 4.6], .35, eisen);
    const fb = [0, r[1] + .5, r[2] - 5];
    a += c.flaeche([[0, r[1] + .2, r[2] - 3.2], [1.9, r[1] + .9, r[2] - 5.4], [0, r[1] + 2.4, r[2] - 6.3]], eisen, [0.6, -.6, .2]) + c.flaeche([[0, r[1] + .2, r[2] - 3.2], [-1.9, r[1] + .9, r[2] - 5.4], [0, r[1] + 2.4, r[2] - 6.3]], '#454a4f', [-.6, -.6, .2]);
    c.teil(fb, a, -4);
    return;
  }
  /* Kranbalken auf Steuerbord vorn, Anker hängt außen an der Bordwand, Kette zur Klüse */
  const v = -42.5, zo = OBEN(v), uo = hbO(v), sp = seitePunkt(R_O, v, 1), vorn = sp && nah[sp.i];
  const ende = [uo + 3.2, v - 1, zo + 1.3];
  let k = c.box(uo - 3, uo - .6, v - .7, v + .7, zo, zo + .9, '#6e4326') + c.rohr([uo - .8, v, zo + .5], ende, .45, '#6e4326');
  k += c.zug([[uo - 2, v - .2, zo + .95], [uo - 1, v - .5, zo + 1.2], [ende[0] - .4, ende[1], ende[2]]], '#2b2b2b', .3);
  c.teil([uo, v, zo], k, vorn ? Math.min(0, tNah - c.Pw(uo, v, zo)[2] - 1.5) : 0);
  /* Stockanker (hängt außen an Steuerbord: nur zeichnen, wenn diese Seite zu uns zeigt) */
  if (!vorn) return;
  const ua = uo + 2.6, zr = zo - .5, va = v - 1;
  let a = c.scheibe([ua, va, zr + .4], [0, 1, 0], [0, 0, 1], .55, eisen);
  a += c.rohr([ua - 2.2, va, zr - .8], [ua + 2.2, va, zr - .8], .32, '#6e4326');
  a += c.rohr([ua, va, zr], [ua, va, zr - 9], .38, eisen);
  a += c.zug([[ua, va - 3.6, zr - 6.6], [ua, va - 2.6, zr - 8.6], [ua, va, zr - 9.3], [ua, va + 2.6, zr - 8.6], [ua, va + 3.6, zr - 6.6]], eisen, .7);
  for (const sd of [-1, 1]) a += c.flaeche([[ua, va + sd * 3.6, zr - 6.6], [ua + .05, va + sd * 4.6, zr - 6.1], [ua + .05, va + sd * 4.2, zr - 7.8]], eisen, [1, 0, 0]);
  a += c.zug([[ua, va, zr + .9], [uo + .3, v - 1.6, zo + 1], [uo - 2.5, v - 2.5, SPRUNG(v - 2.5) + .3]], '#2b2b2b', .28);
  c.teil([ua, va, zr - 4], a, vorn ? Math.min(0, tNah - c.Pw(ua, va, zr - 4)[2] - 2) : 0);
}

/* ---------- Beiboote ---------- */
function jolle(c) {
  /* kleine Holzjolle kieloben auf der Luke: spitzer Bug nach vorn, Spiegel achtern, roter Boden mit Kielleiste */
  const z0 = LUKE.z + .55, hoch = 3.3, v0 = -17, v1 = 3.6;
  const X = [0, .06, .16, .3, .48, .66, .82, .94, 1], H = [0, 1.6, 2.9, 3.8, 4.3, 4.3, 4, 3.5, 3.1];
  const halb = X.map((x, i) => [H[i], v0 + (v1 - v0) * x]);
  const ringJ = (k, dz, kv) => [[0, v0 + kv, z0 + dz], ...halb.slice(1).map(([u, v]) => [u * k, v0 + kv + (v - v0) * (1 - kv * 2 / (v1 - v0)), z0 + dz]), ...halb.slice(1).reverse().map(([u, v]) => [-u * k, v0 + kv + (v - v0) * (1 - kv * 2 / (v1 - v0)), z0 + dz])];
  const rand = ringJ(1, 0, 0), boden = ringJ(.6, hoch, 1.4);
  let s = '';
  for (const v of [-12.5, -1]) s += c.box(-3.6, 3.6, v - .6, v + .6, LUKE.z + .5, z0 + .3, '#6e4326');
  s += c.rumpf(rand, boden, '#f1ead8', {baender: [[0, .14, '#8a5a33'], [.14, .2, '#2f6f8f']]});
  s += c.deckel(boden, '#a5432f') + c.zug([boden[0], BK.mix(boden[X.length - 1], boden[X.length], .5)].map(p => [p[0], p[1], p[2] + .08]), '#6e4326', .45);
  c.teil([0, -6.5, z0 + 2], s);
}
function schlauchboot(c) {
  const z0 = LUKE.z + .5, r = 1.55, n = 16;
  const pfadP = Array.from({length: n + 1}, (_, i) => { const w = -Math.PI / 2 + i / n * Math.PI; if (i === 0 || i === n) return null; return [4.4 * Math.cos(w) * -1, -6.5 + 4.6 * Math.sin(w), 0]; }).filter(Boolean);
  const bahn = [[4.4, 3.2], [4.4, -6.5], ...Array.from({length: 9}, (_, i) => { const w = i / 8 * Math.PI; return [4.4 * Math.cos(w), -6.5 - 6.6 * Math.sin(w)]; }), [-4.4, -6.5], [-4.4, 3.2]].map(([u, v]) => [u, v, z0 + r]);
  let s = c.deckel([[-3.6, 3], [3.6, 3], [3.6, -7], [0, -11.4], [-3.6, -7]].map(([u, v]) => [u, v, z0 + .25]), '#55606a');
  const stuecke = [];
  for (let i = 0; i < bahn.length - 1; i++) stuecke.push({t: c.Pw(...BK.mix(bahn[i], bahn[i + 1], .5))[2], s: c.rohr(bahn[i], bahn[i + 1], r, '#8a9096') + c.linie(bahn[i].map((x, k) => k === 2 ? x + r * .55 : x), bahn[i + 1].map((x, k) => k === 2 ? x + r * .55 : x), 'rgba(255,255,255,.35)', .35)});
  stuecke.push({t: c.Pw(0, 3.4, z0 + 1)[2], s: c.box(-4.4, 4.4, 3, 3.8, z0, z0 + 3, '#8a5a33')});
  /* v6.04 (A149): kleiner Außenborder am Spiegel, hochgeklappt (das Beiboot liegt an Deck); fünf PS, also ohne Schein (sbf:75) */
  stuecke.push({t: c.Pw(0, 5, z0 + 3)[2] - .1, s: c.rohr([0, 4.6, z0 + 2.4], [0, 10.4, z0 + 1.3], .42, '#3a3f44') + c.box(-.18, .18, 9.2, 11.2, z0 + .2, z0 + 1.6, '#3a3f44')
    + c.box(-1.15, 1.15, 3.8, 6.4, z0 + 2.2, z0 + 5.2, '#2b2f33') + c.box(-1.2, 1.2, 3.75, 6.45, z0 + 4.7, z0 + 5.6, '#c9372c') + c.box(-.3, .3, 1.2, 3.8, z0 + 3.4, z0 + 3.8, '#9aa1a6')});
  s += stuecke.sort((a, e) => e.t - a.t).map(x => x.s).join('');
  s += c.zug([[-4.4, -6.5, z0 + r * 1.9], [-3.3, -10.6, z0 + r * 2], [0, -13.1, z0 + r * 2], [3.3, -10.6, z0 + r * 2], [4.4, -6.5, z0 + r * 1.9]], '#d8c7a0', .14);
  c.teil([0, -6, z0 + 2], s);
  void pfadP;
}

/* ---------- Unterwasser: Achtersteven, Welle, Schraube, Ruder ---------- */
function unterwasser(c, up, b) {
  const F = c.F, zW = -9.8, vS = 46.7, rS = up.motor === 'd75' ? 3.8 : up.motor === 'd50' ? 3.4 : 3.05, nB = up.motor === 'd75' ? 4 : 3;
  /* Ruderhacke (Kielschuh) unter Schraube und Ruder */
  c.teil([0, 47, -15], c.box(-.8, .8, 43.4, 50.6, -15.5, -14.7, '#4a4f54'));
  /* Welle mit Stevenrohr */
  c.teil([0, 44.5, zW], c.rohr([0, 40, -8.9], [0, vS - 1, zW], .42, '#9aa1a6') + c.rohr([0, 43.4, -9.4], [0, 44.7, -9.55], .8, '#c9a24a'), 1);
  /* Schraube hinter dem Achtersteven */
  c.teil([0, vS, zW], c.schraube({v: vS, z: zW, r: rS, n: nB, dreh: b.fahrt ? c.t * 9 : .4}), -1);
  /* Ruderblatt hinter der Schraube, Ruderschaft durch den Rumpf */
  const ru = [[49.6, -1.4], [53.4, -1.9], [55.2, -3.6], [55.4, -12.4], [54.2, -14.3], [49.6, -14.5]];
  c.teil([0, 52.3, -8], platte(c, ru, .65, F('unterwasser')) + c.rohr([0, 49.6, -14.4], [0, 49.6, 1], .5, '#4a4f54'), -2);
}
})();
