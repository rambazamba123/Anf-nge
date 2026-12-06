/* ==========================================================================
   Boots-Baukasten: „Neue Frieda A“ (Entwurf)
   Vorschlag A für das neue Hauptboot der App: gemütlicher holländischer Stahl-Motorkreuzer, Verdränger, etwa 9 m.
   Vordeck mit Ankerwinsch, Vorschiffsaufbau mit Bullaugen, Steuerhaus mittschiffs mit großen Fenstern (innen Steuerstand
   mit Rad und zwei Sitzen), Achtercockpit mit U-Bank und Tisch, Badeplattform. Einbau-Diesel mit Welle:
   Welle schräg unter dem Rumpf nach achtern, Schraube hinter Kiel und Wellenbock, Ruderblatt dahinter (A125).
   Platz für vier sitzende Personen: Steuersitz, Beifahrersitz, zwei (drei) Plätze auf der Bank.

   Zeichen-Reihenfolge:
   - Alles, was unter der Deckskante liegt (Cockpitboden, Bänke, Tischfuß), kommt VOR den Rumpf, der Rumpf verdeckt es von der Seite.
   - Rumpf und Deck sind ein großes Teil mit sehr großer Tiefe (zuerst gezeichnet); Dinge auf der abgewandten Seite
     (Wand, Reling, Spiegel, Heck) bekommen pl.dt noch größer und liegen damit hinter dem Rumpf.
   - Steuerhaus als ein Teil: abgewandte Wände von innen, Boden, Steuerstand, zugewandte Wände mit echten Fensterlöchern, Dach.
   ========================================================================== */
(() => {
'use strict';
const BK = window.BOOTKERN; if (!BK) return;

/* ---------- Maße (1 Einheit ≈ 8 cm; v < 0 = Bug, u > 0 = Steuerbord, z = 0 Wasserlinie) ---------- */
const N = 22, HB = 20;
const T = Array.from({length: N}, (_, i) => .5 - .5 * Math.cos(Math.PI * (i + 1) / N));   /* dicht an Bug und Heck */
const c01 = x => Math.min(1, Math.max(0, x));
const SPRUNG = v => v < 25 ? 12.6 + 5.9 * ((25 - v) / 81) ** 2 : 12.6 + .6 * ((v - 25) / 29) ** 2;   /* Deckskante */
const fD = t => t <= .5 ? Math.sin(Math.PI * t) ** .55 : 1 - .13 * ((t - .5) / .5) ** 2.2;              /* Decksumriss */
const fW = t => t <= .5 ? .9 * Math.sin(Math.PI * t) ** .72 : .9 * (1 - .28 * ((t - .5) / .5) ** 2.2);   /* Wasserlinie */

/* Ring um das Boot: Bugpunkt, Steuerbordseite, leicht gebogener Spiegel, Backbordseite (gleiche Punktzahl für alle Ebenen) */
function ringVon(vB, vS, dS, uF, zF) {
  const sb = T.map(t => { const v = vB + (vS - vB) * t; return [uF(t), v, zF(t, v)]; });
  const [uL, vL] = sb[N - 1];
  const tr = [2 / 3, 1 / 3, 0].map(q => { const v = vL + dS * (1 - q * q); return [uL * q, v, zF(1, v)]; });
  const halb = [...sb, tr[0], tr[1]];
  return [[0, vB, zF(0, vB)], ...halb, tr[2], ...halb.slice().reverse().map(([u, v, z]) => [-u, v, z])];
}
const R_D = ringVon(-56, 54, .7, t => HB * fD(t), (t, v) => SPRUNG(v));
const R_W = ringVon(-50.5, 50.5, .6, t => HB * fW(t), () => 0);
const R_U = ringVon(-50.2, 50.3, .6, t => HB * fW(t) * .97, () => -2.5);
const R_K = ringVon(-48.5, 49.4, .5, t => HB * fW(t) * .82, t => t < .7 ? -4.6 : -4.6 + 2.2 * ((t - .7) / .3) ** 1.6);
const R_B = ringVon(-45.5, 46.5, .3, t => HB * fW(t) * .42, t => t < .62 ? -6.4 : -6.4 + 3.6 * ((t - .62) / .38) ** 1.5);
const R_KIEL = ringVon(-43, 35, .1, t => .9 * Math.min(1, t * 10, (1 - t) * 12 + .1), (t, v) => -7.8 - 3 * (v + 43) / 78);
const hbD = v => HB * fD(c01((v + 56) / 110));
const hbW = v => HB * fW(c01((v + 50.5) / 101));
const wandU = (v, z) => hbW(v) + (hbD(v) - hbW(v)) * z / SPRUNG(v);
const spiegelV = z => R_W[N + 3][1] + (R_D[N + 3][1] - R_W[N + 3][1]) * z / R_D[N + 3][2];
const NSP = (() => { const a = R_D[N], e = R_D[N + 6], o = R_D[N + 3], w = R_W[N + 3];
  const x = [e[0] - a[0], e[1] - a[1], e[2] - a[2]], y = [o[0] - w[0], o[1] - w[1], o[2] - w[2]];
  return BK.norm([x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]); })();   /* Spiegel zeigt nach achtern */

/* Aufbauten */
const COCK = 8.4, SITZ = 11.9, POL = 12.7, ZT = 31.8, Z1 = ZT + 1.2, TRZ = 19.8, HZ = 13.1, SUELL = 2.2;
const HAUS = {u: 13.4, ut: 12.6, v0: -9, v1: 16, vt0: -5.8};
const iw = v => hbD(v) - 3.4;                                   /* Cockpit: Innenkante */
const OV = [18, 24, 30, 36, 42, 47, 50];
const OFFEN = [...OV.map(v => [iw(v), v]), ...OV.slice().reverse().map(v => [-iw(v), v])];
const TRUNK = [[0, -36.5], [4.8, -35.6], [8.4, -32.4], [10.8, -27], [12.4, -19], [13, -9]];
const TRING = [...TRUNK, ...TRUNK.slice(1).reverse().map(([u, v]) => [-u, v])];
const RELING = 6.2, PV = [-40, -31, -22, -13, -4, 5, 14, 23, 32, 41, 50];
const ru = v => hbD(v) - .9;                                     /* Relingstützen */
const inCockpit = (u, v) => v > 18 && v < 50 && Math.abs(u) < iw(v);
const deckZ = (u, v) => inCockpit(u, v) ? COCK
  : (v > HAUS.v0 && v < HAUS.v1 && Math.abs(u) < HAUS.u) ? HZ
  : (v > -36 && v < -9 && Math.abs(u) < 11) ? TRZ : SPRUNG(v);
const KL = Math.PI / 2;
const STD = {motor: 'd40', dach: 'zu', achter: 'bank', bugstrahl: 'ohne', elektronik: 'kompass', beiboot: 'ohne'};

const def = BK.neuesBoot({
  id: 'friedaA', name: 'Neue Frieda A', untertitel: 'Holländischer Stahl-Motorkreuzer, 9 m, Verdränger, Einbau-Diesel mit Welle',
  idee: 'Das gemütliche Zuhause für sieben Tage: Steuerhaus mit Rundumblick, Cockpit mit Tisch, Platz für die ganze Crew.',
  laenge: 112, breite: 40,
  farben: {rumpf: '#fbf8f2', streifen: '#c0392b', unterwasser: '#1f3b63', deck: '#e9dcc0', haus: '#f5efe1', dach: '#dfe2dc', holz: '#a9754b', teak: '#c79b64',
    polster: '#2f6f8f', persenning: '#2c5675', innen: '#eee4cf', metall: '#9aa3a9', dunkel: '#3b3f44', fenster: '#8db4cf'},
  farbNamen: {rumpf: 'Rumpf', streifen: 'Zierstreifen', unterwasser: 'Unterwasser', deck: 'Deck', haus: 'Aufbau', dach: 'Dach', polster: 'Polster', persenning: 'Kuchenbude'},
  upgrades: {
    motor: {name: 'Motor', wahl: {d40: 'Diesel 40 PS', d75: 'Diesel 75 PS (Doppelauspuff, Lüfter)'}, std: 'd40'},
    dach: {name: 'Steuerhaus-Dach', wahl: {zu: 'Geschlossen', schiebe: 'Schiebedach offen', fly: 'Flybridge mit 2. Steuerstand'}, std: 'zu'},
    achter: {name: 'Achterdeck', wahl: {bank: 'U-Bank mit Tisch', bude: 'Kuchenbude (Persenning)'}, std: 'bank'},
    bugstrahl: {name: 'Bugstrahlruder', wahl: {ohne: 'Ohne', mit: 'Mit Bugstrahlruder'}, std: 'ohne'},
    elektronik: {name: 'Elektronik', wahl: {kompass: 'Kompass', radar: 'Radar und Plotter'}, std: 'kompass'},
    beiboot: {name: 'Beiboot', wahl: {ohne: 'Ohne', davits: 'Schlauchboot an Davits'}, std: 'ohne'}
  },
  wasserlinie: R_W.map(([u, v]) => [u, v]),
  plaetze: {
    vordeck: {art: 'vordeck', name: 'Vordeck', u: 0, v: -41.5, z: SPRUNG(-41.5), dreh: 0, w: 8, d: 4},
    dachVorn: {art: 'dach', name: 'Vorschiffsdach', u: 0, v: -16, z: TRZ, dreh: 0, w: 10, d: 8},
    dach: {art: 'dach', name: 'Steuerhausdach', u: -6.5, v: 10.5, z: Z1, dreh: 0, w: 9, d: 8},
    mast: {art: 'mast', name: 'Masttopp', u: 0, v: 12, z: 44.5},
    tisch: {art: 'cockpit', name: 'Cockpittisch', u: 0, v: 36, z: 14.2, dreh: 0, w: 6, d: 4},
    cockpit: {art: 'cockpit', name: 'Cockpitboden', u: 0, v: 25, z: COCK, dreh: 0, w: 8, d: 5},
    relingSb: {art: 'reling', name: 'Reling vorn Steuerbord', u: ru(-24), v: -24, z: SPRUNG(-24) + RELING, dreh: -KL, w: 14, haengen: 12},
    relingBb: {art: 'reling', name: 'Reling vorn Backbord', u: -ru(-24), v: -24, z: SPRUNG(-24) + RELING, dreh: KL, w: 14, haengen: 12},
    relingAchternSb: {art: 'reling', name: 'Reling Cockpit Steuerbord', u: ru(36), v: 36, z: SPRUNG(36) + RELING, dreh: -KL, w: 14, haengen: 11},
    relingAchternBb: {art: 'reling', name: 'Reling Cockpit Backbord', u: -ru(36), v: 36, z: SPRUNG(36) + RELING, dreh: KL, w: 14, haengen: 11},
    wandSb: {art: 'wand', name: 'Bordwand Steuerbord', u: wandU(4, 9.6) + .1, v: 4, z: 9.6, dreh: -KL, w: 26},
    wandBb: {art: 'wand', name: 'Bordwand Backbord', u: -(wandU(4, 9.6) + .1), v: 4, z: 9.6, dreh: KL, w: 26},
    spiegelSb: {art: 'spiegel', name: 'Spiegel Steuerbord', u: 10.8, v: spiegelV(7.4) + .2, z: 7.4, dreh: 0, w: 5},
    spiegelBb: {art: 'spiegel', name: 'Spiegel Backbord', u: -10.8, v: spiegelV(7.4) + .2, z: 7.4, dreh: 0, w: 5},
    heck: {art: 'heck', name: 'Badeplattform', u: -6.5, v: 56.2, z: 3.5, dreh: 0, w: 5, d: 4},
    heckReling: {art: 'heck', name: 'Heckreling', u: 10.5, v: 53.8, z: SPRUNG(53.8) + RELING, dreh: 0, w: 6},
    klampeVornSb: {art: 'klampe', name: 'Klampe vorn Steuerbord', u: hbD(-47) - 1.4, v: -47, z: SPRUNG(-47), dreh: -KL},
    klampeVornBb: {art: 'klampe', name: 'Klampe vorn Backbord', u: -(hbD(-47) - 1.4), v: -47, z: SPRUNG(-47), dreh: KL},
    klampeMitteSb: {art: 'klampe', name: 'Springklampe Steuerbord', u: hbD(17) - 1.4, v: 17, z: SPRUNG(17), dreh: -KL},
    klampeMitteBb: {art: 'klampe', name: 'Springklampe Backbord', u: -(hbD(17) - 1.4), v: 17, z: SPRUNG(17), dreh: KL},
    klampeAchternSb: {art: 'klampe', name: 'Klampe achtern Steuerbord', u: hbD(51) - 1.4, v: 51, z: SPRUNG(51), dreh: -KL},
    klampeAchternBb: {art: 'klampe', name: 'Klampe achtern Backbord', u: -(hbD(51) - 1.4), v: 51, z: SPRUNG(51), dreh: KL}
  },
  /* vier sitzende Figuren: Steuersitz, Beifahrersitz, zwei auf der Bank (dazu ein dritter Bankplatz und das Vorschiff) */
  crew: {
    steuer: {u: 6.5, v: .8, z: 19.3, pose: 'rad', sitzt: true},
    beifahrer: {u: -6.5, v: .8, z: 19.3, pose: 'sitzen'},
    bankSb: {u: iw(33) - 2, v: 33, z: POL, pose: 'sitzen'},
    bankBb: {u: -(iw(39) - 2), v: 39, z: POL, pose: 'sitzen'},
    achterbank: {u: 0, v: 47.6, z: POL, pose: 'sitzen'},
    vorschiff: {u: 0, v: -42, z: SPRUNG(-42)},
    flybridge: {u: 6, v: 6.4, z: Z1 + 4.2, pose: 'rad', sitzt: true, nur: {dach: 'fly'}}
  },
  deckZ,
  bauen(c, b) { bauen(c, b); }
});
const PL = def.plaetze;

/* ---------- kleine Zeichenhilfen ---------- */
const kreuz = (a, e) => [a[1] * e[2] - a[2] * e[1], a[2] * e[0] - a[0] * e[2], a[0] * e[1] - a[1] * e[0]];
const sub = (a, e) => [a[0] - e[0], a[1] - e[1], a[2] - e[2]];
const mitte = pts => [0, 1, 2].map(k => pts.reduce((a, p) => a + p[k], 0) / pts.length);
function laterne(c, p, n, glas) {
  const [u, v, z] = p, s = .7;
  let out = c.box(u - s, u + s, v - s, v + s, z - .85, z + .85, '#2b2b2b') + c.box(u - s * 1.15, u + s * 1.15, v - s * 1.15, v + s * 1.15, z + .85, z + 1.2, '#2b2b2b');
  if (c.zuUns(n)) { const m = [u + n[0] * (s + .05), v + n[1] * (s + .05), z], q = [-n[1], n[0], 0];
    out += c.flaeche([[m[0] - q[0] * .5, m[1] - q[1] * .5, z - .6], [m[0] + q[0] * .5, m[1] + q[1] * .5, z - .6], [m[0] + q[0] * .5, m[1] + q[1] * .5, z + .6], [m[0] - q[0] * .5, m[1] - q[1] * .5, z + .6]], glas); }
  return out;
}
/* dünne Platte in der v-z-Ebene (Ruderblatt, Wellenbock) */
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

/* ---------- Zeichnen ---------- */
function bauen(c, b) {
  const up = Object.assign({}, STD, b.upgrades), F = c.F, uw = !!b.unterwasser, MET = F('metall'), DUN = F('dunkel'), r1 = c.r1;
  const P = p => c.Pw(...p), pf = pts => BK.pfad(pts.map(P));
  const schatten = (n, extra = 0) => { const s = (n ? (1 - c.hell(c.R(n))) * .5 : 0) + extra; return s > .02 ? Math.round(s * 100) / 100 : 0; };
  /* Fläche mit Löchern (Fenster): evenodd */
  const loch = (pts, holes, farbe, n, extra = 0) => { const d = pf(pts) + holes.map(pf).join(''), s = schatten(n, extra);
    return `<path d="${d}" fill="${farbe}" fill-rule="evenodd"${c.tin()}/>` + (s ? `<path d="${d}" fill="#1b1209" fill-rule="evenodd" opacity="${s}"/>` : ''); };
  const sortiert = l => l.sort((x, y) => y.t - x.t).map(x => x.s).join('');
  const rohrZug = (pts, r, farbe) => pts.slice(1).map((p, i) => c.rohr(pts[i], p, r, farbe)).join('');
  const zyl = (u, v, z0, z1, r, farbe, top, n = 12) => { const a = c.ring([u, v, z0], [1, 0, 0], [0, 1, 0], r, n), e = c.ring([u, v, z1], [1, 0, 0], [0, 1, 0], r, n); return c.loft(a, e, farbe) + c.deckel(e, top || farbe); };
  const vonAchtern = c.zuUns([0, 1, 0]);
  const fly = up.dach === 'fly';

  /* Plätze, die vom Ausbau abhängen */
  Object.assign(PL.dach, fly ? {u: -7, v: 15.5, name: 'Flybridge achtern'} : {u: -6.5, v: 10.5, name: 'Steuerhausdach'});
  Object.assign(PL.mast, fly ? {v: 19.4, z: 50.5} : {v: 12, z: 44.5});
  PL.tisch.name = up.achter === 'bude' ? 'Cockpittisch (unter der Kuchenbude)' : 'Cockpittisch';
  /* Dinge auf der abgewandten Seite liegen hinter dem Rumpf (werden vor dem Rumpf gezeichnet) */
  for (const p of Object.values(PL)) {
    if (!['wand', 'reling', 'spiegel', 'heck'].includes(p.art)) continue;
    const y = p.art === 'heck' ? [0, 1, 0] : [-Math.sin(p.dreh || 0), Math.cos(p.dreh || 0), 0];
    p.dt = c.zuUns(y) ? 0 : 1e6;
  }

  const basis = [], hinten = [];
  const amHeck = (pos, svg) => { if (!svg) return; if (vonAchtern) c.teil(pos, svg); else hinten.push({t: P(pos)[2], s: svg}); };

  /* ===== 1. Cockpit unter Deck: Boden, Innenwände, Stufe, Bänke, Tischfuß (vor dem Rumpf) ===== */
  {
    const offen = OFFEN.map(([u, v]) => [u, v, SPRUNG(v)]), boden = OFFEN.map(([u, v]) => [u * .985, v, COCK]);
    let s = c.deckel(boden, F('teak'));
    for (let k = -4; k <= 4; k++) { const u = k * 3.1; if (Math.abs(u) < iw(50) - .6) s += c.zug([[u, 18.4, COCK + .02], [u, 49.7, COCK + .02]], 'rgba(90,55,25,.35)', .12); }
    const wand = [], nO = offen.length;
    for (let i = 0; i < nO; i++) { const j = (i + 1) % nO, a = offen[i], e = offen[j];
      let n = BK.norm([e[1] - a[1], -(e[0] - a[0]), 0]); const m = mitte([a, e]);
      if (n[0] * m[0] + n[1] * (m[1] - 34) > 0) n = n.map(x => -x);      /* Innenseite zeigt zur Mitte */
      if (!c.zuUns(n)) continue;
      const q = [boden[i], boden[j], e, a];
      wand.push({t: q.reduce((x, p) => x + P(p)[2], 0) / 4, s: c.flaeche(q, F('innen'), n)}); }
    s += sortiert(wand);
    /* Stufe vor der Steuerhaustür */
    s += c.box(-3.2, 3.2, 18.1, 20.6, COCK, 10.3, F('teak')) + c.box(-3.2, 3.2, 18.1, 19.2, 10.3, 11.9, F('teak'));
    /* U-Bank: zwei Seitenbänke und die Bank am Heck, mit Polstern */
    const bank = ring => c.loft(ring.map(([u, v]) => [u, v, COCK]), ring.map(([u, v]) => [u, v, SITZ]), F('innen')) + c.loft(ring.map(([u, v]) => [u, v, SITZ]), ring.map(([u, v]) => [u, v, POL]), F('polster')) + c.deckel(ring.map(([u, v]) => [u, v, POL]), F('polster'));
    const bs = [22, 30, 38, 45.2], baenke = [];
    for (const sd of [1, -1]) { const ring = [...bs.map(v => [sd * (iw(v) - 4.2), v]), ...bs.slice().reverse().map(v => [sd * (iw(v) - .1), v])];
      baenke.push({t: P([sd * 12, 34, SITZ])[2], s: bank(ring)}); }
    { const w0 = iw(45.2) - .1, w1 = iw(49.9) - .1; baenke.push({t: P([0, 47.5, SITZ])[2], s: bank([[-w0, 45.2], [w0, 45.2], [w1, 49.9], [-w1, 49.9]]) + c.zug([[-3.6, 45.25, POL + .02], [-3.6, 49.8, POL + .02]], 'rgba(10,25,40,.35)', .15) + c.zug([[3.6, 45.25, POL + .02], [3.6, 49.8, POL + .02]], 'rgba(10,25,40,.35)', .15)}); }
    s += sortiert(baenke);
    s += zyl(0, 36, COCK, 13.6, .7, MET) + zyl(0, 36, COCK, COCK + .3, 2, MET, MET);
    basis.push(s);
  }

  /* ===== 2. Unterwasserschiff und Rumpf ===== */
  if (uw) {
    basis.push(c.rumpf(R_KIEL, R_B, F('unterwasser')) + c.rumpf(R_B, R_K, F('unterwasser')) + c.rumpf(R_K, R_W, F('unterwasser')));
  } else basis.push(c.rumpf(R_U, R_W, F('unterwasser')));
  basis.push(c.rumpf(R_W, R_D, F('rumpf'), {baender: [[0, .065, F('unterwasser')], [.065, .085, '#f3ecd8'], [.74, .8, F('streifen')], [.83, .845, F('streifen')], [.9, 1, '#6b4426']]}));
  /* Bullaugen im Rumpf vorn, Name am Bug, Auspuff, Bugstrahlruder: nur auf der Seite, die zu uns zeigt */
  for (const sd of [1, -1]) {
    if (!c.zuUns([sd, -.15, .12])) continue;
    let s = '';
    for (const v of [-30, -23, -16]) { const z = SPRUNG(v) - 4.6, m = [sd * (wandU(v, z) + .08), v, z], m2 = [sd * (wandU(v, z) + .16), v, z];
      s += c.scheibe(m, [0, 1, 0], [0, 0, 1], 1.15, MET, 14) + c.scheibe(m2, [0, 1, 0], [0, 0, 1], .8, F('fenster'), 14); }
    { const v = -44, z = 9.6, f = Math.max(.2, Math.abs(BK.dot(c.R([sd, 0, 0]), c.bl)));
      s += c.text([sd * (wandU(v, z) + .2), v, z], 'FRIEDA', 2.3, F('unterwasser'), {sx: f}); }
    /* Auspuff an der Bordwand achtern (75 PS: auf beiden Seiten, größer) */
    if (sd > 0 || up.motor === 'd75') { const v = 44, z = 3.4, r = up.motor === 'd75' ? 1.15 : .75, m = [sd * (wandU(v, z) + .1), v, z];
      s += c.scheibe(m, [0, 1, 0], [0, 0, 1], r, '#c9ced2', 14) + c.scheibe([m[0] + sd * .08, v, z], [0, 1, 0], [0, 0, 1], r * .62, '#26292d', 14); }
    /* Bugstrahlruder: Tunnel quer durch den Bug (im Schnitt sichtbar) */
    if (uw && up.bugstrahl === 'mit') { const v = -40, z = -2.6, uu = sd * (hbW(v) * .93 + .1), m = [uu, v, z];
      s += c.scheibe(m, [0, 1, 0], [0, 0, 1], 1.7, '#c9ced2', 16) + c.scheibe([uu + sd * .05, v, z], [0, 1, 0], [0, 0, 1], 1.35, '#14181c', 16)
        + c.linie([uu + sd * .1, v - 1.2, z], [uu + sd * .1, v + 1.2, z], '#7d868c', .2) + c.linie([uu + sd * .1, v, z - 1.2], [uu + sd * .1, v, z + 1.2], '#7d868c', .2); }
    basis.push(s);
  }
  /* Spiegel: Name und Heimathafen */
  if (c.zuUns(NSP)) {
    const f = Math.max(.15, -BK.dot(c.R(NSP), c.bl));
    const nm = ((window.BOOT && BOOT.name && BOOT.name()) || 'FRIEDA').toUpperCase();
    basis.push(c.text([0, spiegelV(6.4) + .15, 6.4], nm, 2.5, F('unterwasser'), {sx: f}) + c.text([0, spiegelV(4.5) + .15, 4.5], 'KUTTERSHAVEN', 1.15, F('streifen'), {sx: f * .95}));
  }
  /* Deck mit Loch fürs Cockpit, Wassergang-Linie */
  {
    const loecher = [OFFEN.map(([u, v]) => [u, v, SPRUNG(v)])];
    let s = loch(R_D, loecher, F('deck'), [0, 0, 1]);
    const innen = R_D.map(([u, v, z]) => [u * .9, v * .985 - .3, z + .02]);
    s += c.zug(innen, 'rgba(110,75,40,.28)', .14, true);
    basis.push(s);
  }

  /* ===== 3. Süll ums Cockpit (in Stücken): zugewandt außen, abgewandt die Innenseite, Holzkappe oben ===== */
  {
    const n = OFFEN.length;
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, [ua, va] = OFFEN[i], [ue, ve] = OFFEN[j];
      const a = [ua, va, SPRUNG(va)], e = [ue, ve, SPRUNG(ve)], a2 = [ua, va, SPRUNG(va) + SUELL], e2 = [ue, ve, SPRUNG(ve) + SUELL];
      let nA = BK.norm([e[1] - a[1], -(e[0] - a[0]), 0]); const m = mitte([a, e]);
      if (nA[0] * m[0] + nA[1] * (m[1] - 34) < 0) nA = nA.map(x => -x);    /* nach außen */
      if (va === 18 && ve === 18 && Math.abs(ua) > 1) { /* vorne: Stück mit Stufe in der Mitte */ }
      let s = c.zuUns(nA) ? c.flaeche([a, e, e2, a2], F('haus'), nA) : c.flaeche([a, e, e2, a2], F('innen'), nA.map(x => -x));
      const o = x => [x[0] + nA[0] * .45, x[1] + nA[1] * .45, x[2] + .02], ii = x => [x[0] - nA[0] * .45, x[1] - nA[1] * .45, x[2] + .02];
      s += c.flaeche([ii(a2), ii(e2), o(e2), o(a2)], F('holz'), [0, 0, 1]);
      c.teil(m.map((x, k) => k === 2 ? x + 1 : x), s);
    }
  }
  /* Tischplatte (über der Deckskante, daher als Teil) */
  c.teil([0, 36, 14], c.box(-3.8, 3.8, 33, 39, 13.6, 14.2, F('holz')) + c.zug([[-3.3, 33.5, 14.22], [3.3, 33.5, 14.22], [3.3, 38.5, 14.22], [-3.3, 38.5, 14.22]], 'rgba(60,35,15,.3)', .12, true));

  /* ===== 4. Vorschiffsaufbau mit langen Bullaugen, Vorluk und Handläufen ===== */
  {
    const unten = TRING.map(([u, v]) => [u, v, SPRUNG(v) - .1]), oben = TRING.map(([u, v]) => [u * .94, v + (v < -30 ? .5 : 0), TRZ]);
    const deko = (a, e, o2, d, n) => {
      const Pq = (s, k) => BK.mix(BK.mix(a, e, s), BK.mix(d, o2, s), k);
      let s = c.flaeche([Pq(0, 0), Pq(1, 0), Pq(1, .1), Pq(0, .1)], F('holz'));
      if (Math.abs(n[0]) < .6) return s;
      const len = Math.hypot(e[0] - a[0], e[1] - a[1]), ks = len > 9 ? [.3, .72] : len > 5 ? [.5] : [];
      for (const k of ks) { const m = Pq(k, .56), m1 = m.map((x, i) => i === 0 ? x + n[0] * .1 : x), m2 = m.map((x, i) => i === 0 ? x + n[0] * .18 : x);
        const ax = BK.norm([e[0] - a[0], e[1] - a[1], 0]).map(x => x * 1.9);
        s += c.scheibe(m1, ax, [0, 0, 1], 1.15, DUN, 16) + c.scheibe(m2, ax.map(x => x * .86), [0, 0, 1], .85, F('fenster'), 16); }
      return s;
    };
    let s = c.loft(unten, oben, F('haus'), deko) + c.deckel(oben, F('dach'));
    /* Vorluk mit Rauchglas */
    s += c.box(-3.8, 3.8, -30, -24.4, TRZ, TRZ + .9, F('holz')) + c.flaeche([[-3.1, -29.4, TRZ + .92], [3.1, -29.4, TRZ + .92], [3.1, -25, TRZ + .92], [-3.1, -25, TRZ + .92]], '#4f5f69');
    s += c.zug([[-2.4, -28.6, TRZ + .95], [-.8, -26.2, TRZ + .95]], 'rgba(255,255,255,.4)', .2);
    /* Handläufe */
    for (const sd of [1, -1]) { let h = c.rohr([sd * 9, -28, TRZ + 1.3], [sd * 10.6, -12, TRZ + 1.3], .26, F('holz'));
      for (const v of [-27.5, -20, -12.5]) { const u = sd * (9 + 1.6 * (v + 28) / 16); h += c.linie([u, v, TRZ], [u, v, TRZ + 1.3], F('holz'), .3); }
      s += h; }
    c.teil([0, -22, 15], s);
  }

  /* ===== 5. Vordeck: Ankerwinsch, Bugbeschlag mit Rolle und Anker, Kette ===== */
  {
    const z = SPRUNG(-48.5);
    let s = c.box(-1.9, 1.9, -50, -47, z, z + 1.5, DUN) + c.rohr([-2.7, -48.5, z + 2.2], [2.7, -48.5, z + 2.2], 1.05, MET)
      + c.scheibe([2.75, -48.5, z + 2.2], [0, 1, 0], [0, 0, 1], 1.1, '#c9ced2') + c.scheibe([-2.75, -48.5, z + 2.2], [0, 1, 0], [0, 0, 1], 1.1, '#c9ced2')
      + c.box(-.9, .9, -50.6, -50, z, z + .4, DUN);
    const zb = SPRUNG(-56);
    s += c.zug([[0, -50.2, z + 1.4], [0, -53, SPRUNG(-53) + .5], [0, -56.4, zb + .9]], '#55595e', .5);
    s += c.box(-.9, .9, -58.6, -54.4, zb - .2, zb + .7, MET) + c.scheibe([0, -58.3, zb + .8], [1, 0, 0], [0, 0, 1], .55, '#26292d');
    /* Anker (Pflugschar) am Steven */
    s += c.rohr([0, -58.3, zb + .6], [0, -58.5, zb - 3.6], .3, MET) + platte(c, [[-58.2, zb - 3.2], [-58.9, zb - 3.4], [-59.4, zb - 5.6], [-58.4, zb - 4.8]], .25, MET)
      + c.flaeche([[-2, -58.9, zb - 3.2], [0, -58.5, zb - 3.8], [2, -58.9, zb - 3.2], [0, -59.5, zb - 5.6]], MET, [0, -1, 0]);
    c.teil([0, -53, z + 1], s, -2);
  }

  /* ===== 6. Steuerhaus ===== */
  steuerhaus(c, up, {loch, pf, P, schatten, zyl, rohrZug});

  /* ===== 7. Reling: Bugkorb, Seiten, Heck (in Feldern, nach Tiefe sortiert) ===== */
  {
    const top = (u, v) => [u, v, SPRUNG(v) + RELING], mid = (u, v) => [u, v, SPRUNG(v) + RELING * .52], fuss = (u, v) => [u, v, SPRUNG(v)];
    const feld = (pa, pe, pfosten) => { let s = c.rohr(top(...pa), top(...pe), .22, MET) + c.linie(mid(...pa), mid(...pe), MET, .2);
      for (const p of pfosten) s += c.rohr(fuss(...p), top(...p), .2, MET) + c.box(p[0] - .45, p[0] + .45, p[1] - .45, p[1] + .45, SPRUNG(p[1]), SPRUNG(p[1]) + .25, MET);
      c.teil(mitte([top(...pa), top(...pe)]).map((x, k) => k === 2 ? x - 3 : x), s); };
    for (const sd of [1, -1]) {
      const pts = PV.map(v => [sd * ru(v), v]);
      for (let i = 0; i < pts.length - 1; i++) feld(pts[i], pts[i + 1], i === 0 ? [pts[0], pts[1]] : [pts[i + 1]]);
      /* Bugkorb */
      const bug = [-40, -45, -50, -53.6].map(v => [sd * (hbD(v) - (v < -50 ? 1.4 : .9)), v]);
      for (let i = 0; i < bug.length - 1; i++) feld(bug[i], bug[i + 1], [bug[i + 1]]);
      feld(bug[bug.length - 1], [0, -56.4], sd > 0 ? [[0, -55.6]] : []);
      /* Heck: um die Ecke bis zum Durchgang */
      const heck = [[sd * ru(50), 50], [sd * (hbD(53) - 1.2), 53.3], [sd * 5.2, 54.1]];
      feld(heck[0], heck[1], [heck[1]]); feld(heck[1], heck[2], [heck[2]]);
    }
  }
  /* Klampen (Teil des Bootes) */
  for (const pl of Object.values(PL)) if (pl.art === 'klampe') {
    const R = c.rahmen(pl);
    c.teil([pl.u, pl.v, pl.z], R.box(-1.6, 1.6, -.45, .45, 0, .3, '#7f878d') + R.box(-1, -.55, -.28, .28, .3, 1, MET) + R.box(.55, 1, -.28, .28, .3, 1, MET) + R.box(-2, 2, -.32, .32, 1, 1.35, MET));
  }
  /* 75 PS: zwei Pilzlüfter für den Maschinenraum auf dem Seitendeck */
  if (up.motor === 'd75') for (const sd of [1, -1]) { const u = sd * 17.6, v = 27, z = SPRUNG(v);
    c.teil([u, v, z + 1], zyl(u, v, z, z + 1.4, .55, MET) + zyl(u, v, z + 1.4, z + 1.9, 1.35, '#c9ced2')); }
  /* Hecklicht auf der Spiegelkante */
  { const p = [0, 54.2, SPRUNG(54) + .1]; const s = c.box(-1.1, 1.1, 53.5, 54.4, p[2], p[2] + .5, MET) + laterne(c, [0, 54.3, p[2] + 1.3], [0, 1, 0], '#fff4c8');
    if (vonAchtern) c.teil(p, s); else c.teil(p, s); }

  /* ===== 8. Heck: Badeplattform mit Leiter, Davits mit Schlauchboot ===== */
  {
    let s = c.box(-14.2, 14.2, 51.5, 59.4, 2.4, 3.5, F('rumpf'), F('teak'));
    for (let k = 1; k < 9; k++) { const u = -14.2 + k * 28.4 / 9; s += c.zug([[u, 51.8, 3.52], [u, 59.2, 3.52]], 'rgba(90,55,25,.4)', .12); }
    s += c.zug([[-14.2, 59.45, 2.9], [14.2, 59.45, 2.9]], DUN, .4);
    amHeck([0, 56, 3], s);
    const lu = 9.6, zu = uw ? -4.4 : -1.2;
    let l = '';
    for (const d of [-.9, .9]) l += c.rohr([lu + d, 59.3, 3.5], [lu + d, 59.9, zu], .2, MET);
    for (const z of [1.5, -.6, -2.7]) if (z > zu) { const v = 59.3 + (3.5 - z) / (3.5 - zu) * .6; l += c.linie([lu - .9, v, z], [lu + .9, v, z], MET, .3); }
    l += rohrZug([[lu - .9, 58.2, 3.5], [lu - .9, 59.1, 7], [lu + .9, 59.1, 7], [lu + .9, 58.2, 3.5]], .2, MET);
    amHeck([lu, 59.6, 2], l);
  }
  if (up.beiboot === 'davits') {
    let s = '';
    for (const sd of [1, -1]) { const u = sd * 9.2;
      s += rohrZug([[u, 52.4, SPRUNG(52.4)], [u, 52.9, 20.5], [u, 55.6, 23], [u, 59.4, 23.2], [u, 61.4, 21.6]], .42, MET) + c.box(u - .5, u + .5, 52, 52.9, SPRUNG(52.4), SPRUNG(52.4) + .4, MET);
      s += c.linie([u, 61.3, 21.2], [u * .92, 61, 17.4], '#e8dfc4', .22) + c.box(u - .35, u + .35, 61, 61.7, 20.6, 21.4, DUN); }
    /* Schlauchboot quer am Heck */
    const el = (k, z, dv = 0) => Array.from({length: 18}, (_, i) => { const w = i / 18 * Math.PI * 2; return [10.6 * k * Math.cos(w), 61 + dv + 3.7 * k * Math.sin(w), z]; });
    s += c.deckel(el(.78, 15.6), '#7d7a72') + c.rumpf(el(.93, 14.2), el(1, 16.2), '#d9d3c5', {baender: [[.45, .62, '#e8642c']]});
    { const a = el(1, 16.2).map(P), i = el(.74, 16.2).map(P); s += `<path d="${BK.pfad(a)}${BK.pfad(i)}" fill="#e3ddcf" fill-rule="evenodd"${c.tin(.8)}/>`; }
    s += c.box(-1.4, 1.4, 63.6, 64.9, 14.6, 16.8, '#4a4f55');
    amHeck([0, 59, 18], s);
  }

  /* ===== 9. Kuchenbude über dem Cockpit ===== */
  if (up.achter === 'bude') {
    const vs = [21, 28, 35, 42, 50], zt = v => ZT - .3 - 6.6 * (v - 21) / 29;
    const sb = vs.map(v => [iw(v), v]), ringU = [...sb.map(([u, v]) => [u, v, SPRUNG(v) + SUELL]), ...sb.slice().reverse().map(([u, v]) => [-u, v, SPRUNG(v) + SUELL])];
    const ringO = [...sb.map(([u, v]) => [u * .95, v, zt(v)]), ...sb.slice().reverse().map(([u, v]) => [-u * .95, v, zt(v)])];
    const deko = (a, e, o2, d, n) => {
      const Pq = (s, k) => BK.mix(BK.mix(a, e, s), BK.mix(d, o2, s), k), aus = p => p.map((x, i) => x + n[i] * .08);
      const fenster = (s0, s1, k0, k1) => c.flaeche([Pq(s0, k0), Pq(s1, k0), Pq(s1, k1), Pq(s0, k1)].map(aus), '#c9dbe4', null, ' opacity=".55"');
      let s = c.zug([Pq(0, .97), Pq(1, .97)].map(aus), 'rgba(255,255,255,.35)', .2);
      if (n[1] > .7) return s + fenster(.08, .44, .3, .82) + fenster(.56, .92, .3, .82) + c.zug([Pq(.5, .02), Pq(.5, .9)].map(aus), '#1d3448', .25);
      if (Math.abs(n[0]) > .6 && Math.abs(e[1] - a[1]) > 3) return s + fenster(.08, .92, .32, .84);
      return s;
    };
    let s = c.loft(ringU, ringO, F('persenning'), deko) + c.deckel(ringO, F('persenning'));
    for (const v of [28, 35, 42]) s += c.zug([[-iw(v) * .95, v, zt(v) + .03], [iw(v) * .95, v, zt(v) + .03]], 'rgba(10,20,30,.3)', .2);
    c.teil([0, 36, 22], s);
  }

  /* ===== 10. Mast mit Lichtern, Radar oder Antenne ===== */
  {
    const mv = PL.mast.v, z0 = fly ? Z1 : Z1, z1 = PL.mast.z - .5;
    let s = c.box(-1, 1, mv - 1, mv + 1, z0, z0 + .5, MET) + c.rohr([0, mv, z0], [0, mv, z1], .5, '#f1ede4');
    s += laterne(c, [0, mv - .4, z1 - 3.2], [0, -1, 0], '#fff8d8') + zyl(0, mv, z1, z1 + 1, .5, '#fff4d0') + c.scheibe([0, mv, z1 + 1.1], [1, 0, 0], [0, 1, 0], .55, '#26292d');
    if (up.elektronik === 'radar') {
      const zr = z1 - 6.2;
      s += c.rohr([0, mv, zr - .6], [0, mv - 3, zr - .6], .3, MET) + zyl(0, mv - 3.4, zr - .3, zr + 1.1, 2.3, '#f4f1ea', '#fbfaf6', 16);
      s += c.rohr([0, mv, zr + 3], [0, mv + 2.4, zr + 3], .2, MET) + zyl(0, mv + 2.6, zr + 3, zr + 3.9, .55, '#f4f1ea');
    } else s += c.rohr([0, mv, z1 - 6], [1.6, mv + .6, z1 - 6], .18, MET) + c.linie([1.6, mv + .6, z1 - 6], [1.8, mv + .7, z1 + 3], '#f4f1ea', .22);
    c.teil([0, mv, (z0 + z1) / 2], s, -1);
  }

  /* ===== 11. Unterwasser (Schnitt): Welle, Wellenbock, Schraube, Ruder auf der Kielhacke ===== */
  if (uw) {
    const zW = -8.7, vS = 41.6, rS = up.motor === 'd75' ? 2.9 : 2.5, nB = up.motor === 'd75' ? 4 : 3;
    c.teil([0, 41, -11], c.box(-.7, .7, 34.6, 47.4, -10.9, -10.2, '#2a3440'), 1);
    c.teil([0, 37, zW], c.rohr([0, 31, -8], [0, vS - .8, zW], .4, '#9aa1a6') + c.rohr([0, 33.8, -8.3], [0, 35.2, -8.4], .75, '#c9a24a'), 1);
    c.teil([0, 39, -7.5], platte(c, [[38.4, -5.6], [39.6, -5.6], [39.9, -8.5], [39.1, -8.9]], .3, '#2a3440'), .5);
    c.teil([0, vS, zW], c.schraube({v: vS, z: zW, r: rS, n: nB, dreh: b.fahrt ? c.t * 9 : .4}), -1);
    const rud = [[44.2, -3.6], [47.6, -3.4], [49, -5], [49.2, -9.4], [48.2, -10.3], [44.2, -10.3]];
    c.teil([0, 46.6, -7], platte(c, rud, .55, F('unterwasser')) + c.rohr([0, 44.6, -10.2], [0, 44.6, -2], .45, '#4a4f54'), -2);
  }

  /* ===== Zusammensetzen: Heckteile hinten, dann Cockpit, Rumpf, Deck als ein Teil ganz hinten ===== */
  c.teil([0, 0, 0], sortiert(hinten) + basis.join(''), 5e5);
}

/* ---------- Steuerhaus: Wände mit echten Fenstern, Steuerstand innen, Dach (geschlossen, Schiebedach, Flybridge) ---------- */
function steuerhaus(c, up, h) {
  const F = c.F, MET = F('metall'), DUN = F('dunkel'), {loch, pf, P, zyl, rohrZug} = h;
  const {u: hu, ut, v0, v1, vt0} = HAUS, z0 = v => SPRUNG(v) - .05;
  const A = [-hu, v0, z0(v0)], B = [hu, v0, z0(v0)], C = [hu, v1, z0(v1)], D = [-hu, v1, z0(v1)];
  const At = [-ut, vt0, ZT], Bt = [ut, vt0, ZT], Ct = [ut, v1, ZT], Dt = [-ut, v1, ZT];
  const MID = [0, 3.5, 21];
  /* Wände: Ecken unten links, unten rechts, oben rechts, oben links; Fenster [s0, s1, k0, k1]; Tür [s0, s1, k0, k1] */
  const W = [
    {q: [A, B, Bt, At], fe: [[.04, .32, .4, .93], [.36, .64, .4, .93], [.68, .96, .4, .93]], wisch: true},
    {q: [B, C, Ct, Bt], fe: [[.07, .41, .42, .9], [.51, .7, .5, .86], [.8, .95, .46, .88]], tuer: [.47, .74, .03, .93]},
    {q: [C, D, Dt, Ct], fe: [[.06, .3, .48, .88], [.41, .59, .46, .88], [.7, .94, .48, .88]], tuer: [.37, .63, .02, .94]},
    {q: [D, A, At, Dt], fe: [[.05, .2, .46, .88], [.3, .49, .5, .86], [.59, .93, .42, .9]], tuer: [.26, .53, .03, .93]}
  ];
  for (const w of W) { const [a, e, , d] = w.q; let n = BK.norm(kreuz(sub(e, a), sub(d, a))); const m = mitte(w.q);
    if (BK.dot(n, sub(m, MID)) < 0) n = n.map(x => -x); w.n = n; w.vis = c.zuUns(n); }
  const Pq = (w, s, k) => { const [a, e, o2, d] = w.q; return BK.mix(BK.mix(a, e, s), BK.mix(d, o2, s), k); };
  const rect = (w, [s0, s1, k0, k1], x = 0, sgn = 1) => [Pq(w, s0, k0), Pq(w, s1, k0), Pq(w, s1, k1), Pq(w, s0, k1)].map(p => p.map((y, i) => y + w.n[i] * x * sgn));
  const glas = holes => holes.map(hh => `<path d="${pf(hh)}" fill="${F('fenster')}" opacity=".4"/>`).join('');
  let s = '';
  /* a) abgewandte Wände von innen (Holz) */
  for (const w of W) if (!w.vis) { const holes = w.fe.map(f => rect(w, f)); s += loch(w.q, holes, F('holz'), w.n.map(x => -x), .12) + glas(holes); }
  /* b) Boden, Steuerpult, Steuerrad, Sitze */
  s += c.deckel([[-hu + .3, v0 + .4, HZ], [hu - .3, v0 + .4, HZ], [hu - .3, v1 - .3, HZ], [-hu + .3, v1 - .3, HZ]], F('teak'));
  {
    const innen = [];
    const add = (pos, svg) => innen.push({t: P(pos)[2], s: svg});
    add([0, -7.2, 17], c.box(-hu + .5, hu - .5, -8.5, -5.6, HZ, 20.2, F('holz'), DUN));
    /* Kompass, Gashebel, Plotter */
    let pult = zyl(6.5, -7.6, 20.2, 20.9, .8, '#26292d') + c.scheibe([6.5, -7.6, 21], [1, 0, 0], [0, 1, 0], .6, '#dfe9ee');
    pult += c.box(9.4, 10.8, -6.8, -5.8, 20.2, 20.7, '#26292d') + c.rohr([10.1, -6.3, 20.7], [10.1, -5.4, 22.2], .14, MET) + c.box(9.8, 10.4, -5.6, -5.1, 22, 22.5, '#c0392b');
    if (up.elektronik === 'radar') { const a2 = [0, -.4, .92], nn = [0, .92, .4], o = [1.6, -6.4, 20.4];
      const Q = (x, y, aus = 0) => [o[0] + x, o[1] + a2[1] * y + nn[1] * aus, o[2] + a2[2] * y + nn[2] * aus];
      pult += c.flaeche([Q(-2.4, 0), Q(2.4, 0), Q(2.4, 3.2), Q(-2.4, 3.2)], '#26292d', nn);
      if (c.zuUns(nn)) pult += c.flaeche([Q(-2.1, .3, .05), Q(2.1, .3, .05), Q(2.1, 2.9, .05), Q(-2.1, 2.9, .05)], '#5d9cc0') + c.flaeche([Q(-2.1, 1.9, .07), Q(-.4, 1.5, .07), Q(.8, 2.2, .07), Q(2.1, 1.8, .07), Q(2.1, 2.9, .07), Q(-2.1, 2.9, .07)], '#e9d38a'); }
    add([3, -6.6, 21], pult);
    /* Steuerrad aus Holz, schräg zum Steuersitz */
    { const m = [6.5, -4.6, 21.8], a1 = [1, 0, 0], a2 = [0, -.42, .91], kranz = c.ring(m, a1, a2, 2.3, 20);
      let r = c.rohr([6.5, -5.6, 20.6], m, .3, DUN) + c.zug(kranz, '#4a2f1c', .7, true) + c.zug(kranz, F('holz'), .42, true);
      for (let k = 0; k < 6; k++) { const w = k * Math.PI / 3 + .3, d = [0, 1, 2].map(i => a1[i] * Math.cos(w) + a2[i] * Math.sin(w)); r += c.linie(m, m.map((x, i) => x + d[i] * 3.1), F('holz'), .3); }
      add(m, r + c.scheibe(m, a1, a2, .5, '#c9a24a')); }
    /* zwei Sitze mit Lehne */
    for (const u of [6.5, -6.5]) add([u, .8, 17], zyl(u, .8, HZ, 18, .45, MET) + c.box(u - 2, u + 2, -1.1, 2.4, 18, 19.3, F('polster')) + c.box(u - 2, u + 2, 2.4, 3.2, 19.3, 23.6, F('polster')));
    s += innen.sort((x, y) => y.t - x.t).map(x => x.s).join('');
  }
  /* c) zugewandte Wände außen: Fensterlöcher mit Holzrahmen, Glas, Tür, Holzleiste unten */
  for (const w of W) if (w.vis) {
    const holes = w.fe.map(f => rect(w, f));
    s += loch(w.q, holes, F('haus'), w.n) + glas(holes);
    s += c.flaeche([Pq(w, 0, 0), Pq(w, 1, 0), Pq(w, 1, .06), Pq(w, 0, .06)], F('holz'));
    if (w.tuer) { const t = rect(w, w.tuer, .06);
      s += c.zug([...t, t[0]], '#5a3a20', .3) + c.scheibe(Pq(w, w.tuer[0] + (w.tuer[1] - w.tuer[0]) * .14, .45).map((y, i) => y + w.n[i] * .14), w.q[1][0] === w.q[0][0] ? [0, 1, 0] : [1, 0, 0], [0, 0, 1], .3, '#c9a24a'); }
    for (const f of w.fe) { const [s0, s1, k0, k1] = f, ds = (s1 - s0) * .07 + .006, dk = (k1 - k0) * .06;
      const au = rect(w, [s0 - ds, s1 + ds, k0 - dk, k1 + dk], .05), inn = rect(w, f, .05);
      s += loch(au, [inn], F('holz'), w.n);
      const g1 = Pq(w, s0 + (s1 - s0) * .2, k0 + (k1 - k0) * .25), g2 = Pq(w, s0 + (s1 - s0) * .38, k1 - (k1 - k0) * .15);
      s += c.linie(g1.map((y, i) => y + w.n[i] * .08), g2.map((y, i) => y + w.n[i] * .08), 'rgba(255,255,255,.75)', .22);
      if (w.wisch) s += c.linie(Pq(w, s0 + (s1 - s0) * .5, k0 + .02).map((y, i) => y + w.n[i] * .1), Pq(w, s0 + (s1 - s0) * .2, k0 + (k1 - k0) * .55).map((y, i) => y + w.n[i] * .1), '#26292d', .2); }
  }
  /* d) Dach: Platte mit Überstand, oben mit Schiebedach (zu oder offen) */
  const RU = [[-14.6, -7.4], [14.6, -7.4], [14.6, 21.2], [-14.6, 21.2]];
  const ro = RU.map(([u, v]) => [u, v, Z1]);
  s += c.loft(RU.map(([u, v]) => [u, v, ZT]), ro, F('dach'));
  const SD = [[-5.5, -3.6], [5.5, -3.6], [5.5, 6], [-5.5, 6]].map(([u, v]) => [u, v, Z1 + .01]);
  if (up.dach === 'schiebe') {
    s += loch(ro, [SD], F('dach'), [0, 0, 1]);
    s += c.box(-5.9, 5.9, 6.2, 15.6, Z1, Z1 + .5, '#4f5f69') + c.zug([[-5.9, 6.2, Z1 + .52], [5.9, 6.2, Z1 + .52], [5.9, 15.6, Z1 + .52], [-5.9, 15.6, Z1 + .52]], MET, .25, true);
  } else {
    s += c.deckel(ro, F('dach'));
    if (up.dach === 'zu') s += c.box(-5.9, 5.9, -4, 6.4, Z1, Z1 + .45, F('dach')) + c.flaeche([[-4.9, -3.1, Z1 + .47], [4.9, -3.1, Z1 + .47], [4.9, 5.5, Z1 + .47], [-4.9, 5.5, Z1 + .47]], '#9fb4bf') + c.zug([[-3.6, -2, Z1 + .5], [-1.6, 3.2, Z1 + .5]], 'rgba(255,255,255,.6)', .22) + c.box(-1, 1, 5.6, 6.1, Z1 + .45, Z1 + .75, MET);
  }
  /* Handläufe und Horn */
  if (up.dach !== 'fly') for (const sd of [1, -1]) { s += c.rohr([sd * 12.4, -4, Z1 + 1.2], [sd * 12.4, 18, Z1 + 1.2], .26, F('holz'));
    for (const v of [-3.5, 7, 17.5]) s += c.linie([sd * 12.4, v, Z1], [sd * 12.4, v, Z1 + 1.2], F('holz'), .3); }
  s += c.rohr([-9, -5.6, Z1 + .3], [-9, -7.4, Z1 + .9], .3, '#c9a24a') + c.scheibe([-9, -7.6, Z1 + .95], [1, 0, 0], [0, 0, 1], .7, '#c9a24a');
  c.teil(MID, s);
  /* Seitenlaternen auf Brettern an den Steuerhauswänden */
  for (const sd of [1, -1]) { const u = sd * 12.85, brett = c.box(Math.min(u, u + sd * 1.6), Math.max(u, u + sd * 1.6), -5.4, -2.6, 25.4, 28.4, sd > 0 ? '#2f7a4f' : '#c0392b')
      + laterne(c, [u + sd * .9, -5.1, 26.9], [0, -1, 0], sd > 0 ? '#3fbf63' : '#e2412f');
    c.teil([u + sd * 1, -4, 27], brett); }
  /* e) Flybridge: Pult mit Scheibe und Rad, Bank, Reling, Leiter */
  if (up.dach === 'fly') {
    const teile = [], add = (pos, svg) => teile.push({t: P(pos)[2], s: svg});
    add([6, -2.8, Z1 + 2], c.box(1.6, 10.4, -4.6, -1.2, Z1, Z1 + 4.4, F('haus'), DUN) + c.flaeche([[1.4, -4.7, Z1 + 4.4], [10.6, -4.7, Z1 + 4.4], [10.2, -3.6, Z1 + 6.5], [1.8, -3.6, Z1 + 6.5]], F('fenster'), [0, -.9, .45], ' opacity=".5"')
      + zyl(4, -2.2, Z1 + 4.4, Z1 + 5, .6, '#26292d') + c.scheibe([4, -2.2, Z1 + 5.05], [1, 0, 0], [0, 1, 0], .45, '#dfe9ee'));
    { const m = [6.5, -.6, Z1 + 5.2], a1 = [1, 0, 0], a2 = [0, -.45, .89], kranz = c.ring(m, a1, a2, 1.8, 18);
      let r = c.rohr([6.5, -1.4, Z1 + 4.2], m, .25, DUN) + c.zug(kranz, '#26292d', .55, true);
      for (let k = 0; k < 3; k++) { const w = k * Math.PI * 2 / 3 + .5; r += c.linie(m, m.map((x, i) => x + (a1[i] * Math.cos(w) + a2[i] * Math.sin(w)) * 1.8), MET, .2); }
      add(m, r); }
    add([0, 6.6, Z1 + 2], c.box(-9, 9, 4.6, 8.4, Z1, Z1 + 3.4, F('haus')) + c.box(-9, 9, 4.4, 8.4, Z1 + 3.4, Z1 + 4.2, F('polster')) + c.box(-9, 9, 8.4, 9.3, Z1 + 3.4, Z1 + 7.4, F('polster')));
    /* Reling ums Flydeck, Durchgang zur Leiter achtern Backbord */
    const RZ = 5, ecke = [[-14, -6.6], [14, -6.6], [14, 20.6], [-8, 20.6]], weg = [[-12, 20.6], [-14, 20.6], [-14, -6.6]];
    const zugRel = pts => { for (let i = 0; i < pts.length - 1; i++) { const a = [...pts[i], Z1 + RZ], e = [...pts[i + 1], Z1 + RZ];
      add(mitte([a, e]).map((x, k) => k === 2 ? x - 2 : x), c.rohr(a, e, .2, MET) + c.rohr([...pts[i + 1], Z1], e, .18, MET) + (i === 0 ? c.rohr([...pts[0], Z1], a, .18, MET) : '')); } };
    zugRel(ecke); zugRel(weg);
    /* Leiter vom Cockpit an der Rückwand */
    let l = '';
    for (const u of [-11.2, -8.8]) l += c.rohr([u, 18.4, COCK], [u, 21, Z1 + 2.4], .2, MET);
    for (let k = 1; k < 8; k++) { const f = k / 8; l += c.linie([-11.2, 18.4 + 2.6 * f, COCK + (Z1 - COCK) * f], [-8.8, 18.4 + 2.6 * f, COCK + (Z1 - COCK) * f], MET, .3); }
    add([-10, 20, 20], l);
    c.teil([0, 6, Z1 + 3], teile.sort((x, y) => y.t - x.t).map(x => x.s).join(''));
  }
}
})();
