/* ==========================================================================
   Boots-Baukasten: „Neue Frieda B“ – klassisches Kajütboot mit Außenborder (7,6 m), Entwurf v5.97 (A127–A131)
   Weiterentwicklung der heutigen Frieda: niedrige Kajüte vorn mit runden Bullaugen und Vorluk, Windschutzscheibe mit
   Steuerstand (Fahrer- und Beifahrersitz nebeneinander, Holzsteuerrad, Gashebel, Fernschaltung), großes offenes Cockpit
   mit Klapptisch und Sitzbank quer am Heck, Außenborder zwischen zwei Badeplattformen. Etwas Retro: Holzleisten,
   rundliche Formen, cremeweißer Rumpf mit rotem Zierstreifen. Platz für vier Personen.
   Zeichen-Reihenfolge wie boot-gleiter.js (offenes Cockpit): Deck, Wanne innen, alles im Boot nach Tiefe, dann die
   Außenhaut darüber; Heckteile davor, wenn der Spiegel zu uns zeigt. Das ganze Boot ist EIN Teil, damit Dinge auf der
   abgewandten Seite (pl.dt) dahinter und Dinge auf der sichtbaren Seite davor liegen.
   ========================================================================== */
(() => {
'use strict';
const BK = window.BOOTKERN; if (!BK) return;
const lerp = (a, b, k) => a + (b - a) * k;
const tab = (xs, ys) => x => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
const spiegeln = sb => [...sb, ...sb.slice(1).reverse().map(([u, v, z]) => [-u, v, z])];

/* ---------- Maße (1 Einheit ≈ 8 cm; Bug bei v = −47,5, Spiegel bei v = +46,3) ---------- */
const BODEN = 5, SITZ = 9.6, POL = 10.7, DACHZ = 19.8, SPIEGEL = 46.3;
const SPRUNG = v => v < -5 ? 11 + 5.5 * ((-v - 5) / 42.5) ** 2 : 11 + .5 * ((v + 5) / 51.3) ** 2;
/* Deckskante */
const vD = [-47.5, -45, -41, -35, -27, -18, -8, 4, 16, 28, 38, 44.5, SPIEGEL];
const bD = [0, 4, 8, 11.8, 14.8, 16.4, 17.1, 17.2, 17, 16.6, 16.2, 15.8, 14.8];
/* Wasserlinie (Bug zurückgesetzt: ausfallender Steven; Bordwand ausgestellt) */
const vW = [-42, -40.5, -37.5, -32.5, -25, -17, -7.5, 4, 16, 28, 38, 44.3, 45.9];
const bW = [0, 2.6, 5.6, 8.8, 11.8, 13.6, 14.6, 14.9, 14.8, 14.5, 14.2, 13.9, 13.0];
/* Kiel (Halbgleiter, rundliches V) */
const vK = [-41, -39.5, -36.5, -31.5, -24, -16, -6.5, 4, 16, 28, 38, 44.3, 45.9];
const bK = [0, .5, 1.2, 1.8, 2.4, 2.8, 3, 3, 3, 3, 3, 3, 2.8];
const zK = [-1.2, -2.6, -3.8, -4.8, -5.6, -6, -6.2, -6.2, -6.1, -5.9, -5.6, -5.4, -5.3];
const DECK = spiegeln(vD.map((v, i) => [bD[i], v, SPRUNG(v)]));
const WLR = spiegeln(vW.map((v, i) => [bW[i], v, 0]));
const KIEL = spiegeln(vK.map((v, i) => [bK[i], v, zK[i]]));
const bDv = tab(vD, bD), bWv = tab(vW, bW);
/* Ring gleicher Höhe zwischen Wasserlinie und Deck (unter 0 nach innen weitergeführt) */
const ringZ = z => WLR.map((p, i) => { const q = DECK[i], k = z / q[2]; return [lerp(p[0], q[0], k), lerp(p[1], q[1], k), z]; });
/* Bordwand außen in Höhe z an Station v */
const wandU = (v, z) => lerp(bWv(v), bDv(v), z / SPRUNG(v));
/* Cockpit-Öffnung (Süll innen) */
const vI = [2, 8, 16, 24, 32, 38, 41], SUELL = 1.8;
const wI = v => bDv(v) - SUELL;
const INNEN = (() => { const sb = vI.map(v => [wI(v), v, SPRUNG(v)]); return [...sb, ...sb.slice().reverse().map(([u, v, z]) => [-u, v, z])]; })();
const BODENRING = INNEN.map(([u, v]) => [u * .96, v, BODEN]);
const kante = v => bDv(v) - SUELL / 2;
/* Kajüte (Steuerbord-Hälfte, Bug zuerst; vorn rund) */
const vKab = [-27, -26.5, -25.2, -22.8, -19.5, -14.5, -6, 2], uKab = [0, 3.5, 6.8, 9.6, 11.4, 12.3, 12.6, 12.6];
const kabU = tab(vKab.slice(1), uKab.slice(1));
const KAB_U = spiegeln(vKab.map((v, i) => [uKab[i], v, SPRUNG(v) - .1]));
const kabTop = ([u, v]) => [u * .95, v + 1.6 * Math.max(0, (-v - 14) / 13), DACHZ];
const KAB_O = KAB_U.map(kabTop);
const DACH_U = KAB_O.map(([u, v]) => [u * 1.05, v - (v < -14 ? .6 : 0), DACHZ]), DACH_O = DACH_U.map(([u, v]) => [u, v, DACHZ + .8]);
const deckZ = (u, v) => {
  if (v > 2 && v < 41 && Math.abs(u) < wI(v)) return BODEN;
  if (v > -26 && v < 2 && Math.abs(u) < kabU(v) * .95) return DACHZ + .8;
  return SPRUNG(v);
};

BK.neuesBoot({
  id: 'friedaB', name: 'Neue Frieda B', untertitel: 'Kajütboot, 7,6 m, Außenborder mit Steuerrad',
  idee: 'Die neue Frieda: gemütliches Familien-Kajütboot für vier, mit Steuerstand, Klapptisch und Badeplattform, ideal für die Ausbildungsfahrt.',
  laenge: 95, breite: 34,
  farben: {rumpf: '#f8f2e4', streifen: '#c0392b', unterwasser: '#1f3b63', deck: '#e6d6b4', dach: '#f3ecdc', polster: '#2f6f8f', verdeck: '#2f5470',
    holz: '#a9754b', innen: '#f4eddd', metall: '#aab3b8', dunkel: '#3b3f44', fenster: '#7fa6c2', motor: '#3b3f44'},
  farbNamen: {rumpf: 'Rumpf', streifen: 'Zierstreifen', unterwasser: 'Unterwasser', deck: 'Deck', dach: 'Kajütdach', polster: 'Polster', verdeck: 'Verdeck', holz: 'Holz', motor: 'Motor'},
  upgrades: {
    motor: {name: 'Motor', wahl: {m40: 'Außenborder 40 PS', m90: 'Außenborder 90 PS'}, std: 'm40'},
    verdeck: {name: 'Verdeck', wahl: {ohne: 'Ohne', bimini: 'Bimini', kuchenbude: 'Kuchenbude rundum'}, std: 'ohne'},
    kajuete: {name: 'Kajüte', wahl: {bullaugen: 'Runde Bullaugen', fenster: 'Fensterband'}, std: 'bullaugen'},
    heck: {name: 'Heck', wahl: {bank: 'Sitzbank mit Lehne', polster: 'Sonnenpolster'}, std: 'bank'},
    anker: {name: 'Bug', wahl: {ohne: 'Ankerkasten', rolle: 'Ankerrolle mit Anker'}, std: 'ohne'},
    elektronik: {name: 'Steuerstand', wahl: {kompass: 'Kompass', plotter: 'Kompass und Plotter'}, std: 'kompass'}
  },
  std: {dinge: {relingSb: 'fenderSet', klampeAchternSb: 'belegt', klampeBug: 'belegt', mast: 'stander'}},
  wasserlinie: WLR.map(([u, v]) => [u, v]),
  plaetze: {
    vordeck: {art: 'vordeck', name: 'Vordeck', u: 0, v: -36.5, z: SPRUNG(-36.5), dreh: 0, w: 9, d: 5},
    dach: {art: 'dach', name: 'Kajütdach', u: 0, v: -10.5, z: DACHZ + .8, dreh: 0, w: 12, d: 6},
    mast: {art: 'mast', name: 'Lampenmast', u: 0, v: -4, z: 31},
    cockpit: {art: 'cockpit', name: 'Cockpit', u: -4.5, v: 29.5, z: BODEN, dreh: 0, w: 7, d: 4},
    tisch: {art: 'cockpit', name: 'Klapptisch', u: 0, v: 23, z: 12.25, dreh: 0, w: 5, d: 4},
    relingSb: {art: 'reling', name: 'Bordkante Steuerbord', u: bDv(22) - .2, v: 22, z: SPRUNG(22), dreh: -Math.PI / 2, w: 20, haengen: 6.5},
    relingBb: {art: 'reling', name: 'Bordkante Backbord', u: -(bDv(22) - .2), v: 22, z: SPRUNG(22), dreh: Math.PI / 2, w: 20, haengen: 6.5},
    relingBug: {art: 'reling', name: 'Bugkorb Steuerbord', u: bDv(-30) - .9, v: -30, z: SPRUNG(-30) + 5.2, dreh: -Math.PI / 2, w: 9, haengen: 9},
    wandSb: {art: 'wand', name: 'Bordwand Steuerbord', u: wandU(-10, 6) + .05, v: -10, z: 6, dreh: -Math.PI / 2, w: 24},
    wandBb: {art: 'wand', name: 'Bordwand Backbord', u: -(wandU(-10, 6) + .05), v: -10, z: 6, dreh: Math.PI / 2, w: 24},
    spiegel: {art: 'spiegel', name: 'Spiegel', u: 9.6, v: SPIEGEL + .05, z: 9.6, dreh: 0, w: 5},
    heckSb: {art: 'heck', name: 'Badeplattform Steuerbord', u: 9, v: 49, z: 3.8, dreh: 0, w: 4, d: 3.6},
    heckBb: {art: 'heck', name: 'Badeplattform Backbord', u: -9.5, v: 49, z: 3.8, dreh: 0, w: 4.5, d: 3.6},
    klampeBug: {art: 'klampe', name: 'Bugklampe', u: 0, v: -43.4, z: SPRUNG(-43.4), dreh: Math.PI},
    klampeMitteSb: {art: 'klampe', name: 'Springklampe Steuerbord', u: kante(4.5), v: 4.5, z: SPRUNG(4.5), dreh: -Math.PI / 2},
    klampeMitteBb: {art: 'klampe', name: 'Springklampe Backbord', u: -kante(4.5), v: 4.5, z: SPRUNG(4.5), dreh: Math.PI / 2},
    klampeAchternSb: {art: 'klampe', name: 'Heckklampe Steuerbord', u: 13.6, v: 43.8, z: SPRUNG(43.8), dreh: -Math.PI / 2},
    klampeAchternBb: {art: 'klampe', name: 'Heckklampe Backbord', u: -13.6, v: 43.8, z: SPRUNG(43.8), dreh: Math.PI / 2}
  },
  crew: {
    steuer: {u: 7.5, v: 11.8, z: POL, pose: 'rad'},
    beifahrer: {u: -7.5, v: 11.8, z: POL, pose: 'sitzen'},
    heckSb: {u: 6.5, v: 36.6, z: POL, pose: 'sitzen'},
    heckBb: {u: -6.5, v: 36.6, z: POL, pose: 'sitzen'},
    cockpit: {u: -10, v: 25, z: BODEN},
    vorschiff: {u: 0, v: -37, z: SPRUNG(-37)}
  },
  deckZ,
  bauen(c, b) {
    const up = Object.assign({motor: 'm40', verdeck: 'ohne', kajuete: 'bullaugen', heck: 'bank', anker: 'ohne', elektronik: 'kompass'}, b.upgrades);
    const F = c.F, uw = !!b.unterwasser, MET = F('metall'), DUN = F('dunkel'), HOLZ = F('holz'), r1 = c.r1, K = c.K;
    const sicht = n => BK.dot(c.R(n), c.bl);   /* < 0: zeigt zu uns */
    const vonAchtern = c.zuUns([0, 1, 0]), vonVorn = sicht([0, -1, 0]) < -.3, flach = K.e < .3;
    const innen = [], vorn = [], hinten = [], kDeko = [];
    const tiefe = pos => c.Pw(...pos)[2];
    const rein = (pos, svg) => { if (svg) innen.push({t: tiefe(pos), s: svg}); };
    const amHeck = (pos, svg) => { if (!svg) return; (vonAchtern ? vorn : hinten).push({t: tiefe(pos), s: svg}); };
    const sortiert = l => l.sort((x, y) => y.t - x.t).map(x => x.s).join('');
    const lin = q => 'M' + q.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L');
    const rohrZug = (pts, r, farbe) => pts.slice(1).map((p, i) => c.rohr(pts[i], p, r, farbe)).join('');
    const zyl = (u, v, z0, z1, r, farbe, top, n = 12) => { const a = c.ring([u, v, z0], [1, 0, 0], [0, 1, 0], r, n), e = c.ring([u, v, z1], [1, 0, 0], [0, 1, 0], r, n); return c.loft(a, e, farbe) + c.deckel(e, top || farbe); };
    const mitte = pts => [0, 1, 2].map(k => pts.reduce((a, p) => a + p[k], 0) / pts.length);
    const glanz = (a, e, k0, k1) => { const p = c.Pw(...BK.mix(a, e, k0)), q = c.Pw(...BK.mix(a, e, k1)); return `<path d="M${r1(p[0])} ${r1(p[1])}L${r1(q[0])} ${r1(q[1])}" stroke="#fff" stroke-width="${r1(Math.max(.4, .45 * p[3]))}" stroke-linecap="round" opacity=".7"/>`; };

    /* ===== Dinge: auf der abgewandten Seite hinter das Boot, sonst davor ===== */
    for (const pl of Object.values(this.plaetze)) {
      const y = [-Math.sin(pl.dreh || 0), Math.cos(pl.dreh || 0), 0];
      let sichtbar = true;
      if (pl.art === 'wand' || pl.art === 'reling') sichtbar = c.zuUns(y);
      else if (pl.art === 'klampe') sichtbar = !flach || ((pl.v > 10 ? !vonVorn : pl.v < -10 ? !vonAchtern : true) && (Math.abs(pl.u) < 1 || c.zuUns(y) || K.art === 'seite'));
      else if (pl.art === 'spiegel') sichtbar = sicht([0, 1, 0]) < .05;
      else if (pl.art === 'heck') sichtbar = !vonVorn;
      else if (pl.art === 'cockpit') sichtbar = !flach || (pl.z > 12 && K.art === 'seite');
      else if (pl.art === 'vordeck' || pl.art === 'dach') sichtbar = !(flach && vonAchtern);
      pl.dt = sichtbar ? -1000 : 1000;
    }

    /* ===== 1. Cockpit: Innenwände (nur die, deren Innenseite zu uns zeigt) und Boden mit Teakleisten ===== */
    const wand = [], nI = INNEN.length, mv = INNEN.reduce((a, p) => a + p[1], 0) / nI;
    for (let i = 0; i < nI; i++) {
      const j = (i + 1) % nI, a = INNEN[i], e = INNEN[j];
      let nn = BK.norm([e[1] - a[1], -(e[0] - a[0]), 0]);
      if (nn[0] * (a[0] + e[0]) / 2 + nn[1] * ((a[1] + e[1]) / 2 - mv) < 0) nn = [-nn[0], -nn[1], 0];
      const ni = [-nn[0], -nn[1], 0]; if (!c.zuUns(ni)) continue;
      const q = [BODENRING[i], BODENRING[j], INNEN[j], INNEN[i]], d = BK.pfad(q.map(p => c.Pw(...p))), dd = Math.round((1 - c.hell(c.R(BK.norm([ni[0], ni[1], .7])))) * 30) / 100;
      wand.push({t: q.reduce((s, p) => s + tiefe(p), 0) / 4, s: `<path d="${d}" fill="${F('innen')}" stroke="${F('innen')}" stroke-width=".6"/>` + (dd > .02 ? `<path d="${d}" fill="#1b1209" opacity="${dd}" stroke="#1b1209" stroke-opacity="${dd}" stroke-width=".3"/>` : '')});
    }
    let boden = c.deckel(BODENRING, '#c79a68');
    for (let k = -4; k <= 4; k++) { const u = k * 3; boden += c.zug([[u, 2.4, BODEN + .02], [u, 40.6, BODEN + .02]], 'rgba(70,40,15,.35)', .16); }

    /* ===== 2. Kajüte: Wände (Holzleiste oben), Dach mit Handläufen, Vorluk, Bullaugen oder Fensterband, Tür ===== */
    {
      let s = c.rumpf(KAB_U, KAB_O, F('rumpf'), {baender: [[.84, .92, HOLZ]]}) + c.rumpf(DACH_U, DACH_O, F('dach')) + c.deckel(DACH_O, F('dach'));
      const zt = DACHZ + .8;
      /* Handläufe aus Holz */
      for (const sd of [-1, 1]) { const u = sd * 8.6, fuss = [-20, -12, -4];
        s += fuss.map(v => c.rohr([u, v, zt], [u, v, zt + .9], .28, HOLZ)).join('') + c.rohr([u, -21, zt + .9], [u, -3, zt + .9], .32, HOLZ); }
      /* Vorluk mit Scheibe */
      s += c.box(-3.8, 3.8, -21.5, -15.5, zt, zt + .9, F('dach')) + c.flaeche([[-3.1, -20.8, zt + .92], [3.1, -20.8, zt + .92], [3.1, -16.2, zt + .92], [-3.1, -16.2, zt + .92]], '#5f7f96', [0, 0, 1])
        + glanz([-2, -20, zt + .95], [1.5, -17, zt + .95], .1, .5) + c.box(-1, 1, -15.6, -15.2, zt + .3, zt + .7, MET);
      /* Bullaugen oder Fensterband an den Seiten */
      const anWand = (sd, v, z, aus = .08) => { const k = (z - SPRUNG(v)) / (DACHZ - SPRUNG(v)); return [sd * (lerp(kabU(v), kabU(v) * .95, k) + aus), v, z]; };
      for (const sd of [-1, 1]) if (c.zuUns([sd, 0, 0])) {
        if (up.kajuete === 'fenster') {
          const zc = 16, h = 1.55, v0 = -19.5, v1 = -1, pts = [];
          for (let i = 0; i <= 8; i++) { const w = -Math.PI / 2 + i / 8 * Math.PI; pts.push([v1 - h + Math.cos(w) * h, zc + Math.sin(w) * h]); }
          for (let i = 0; i <= 8; i++) { const w = Math.PI / 2 + i / 8 * Math.PI; pts.push([v0 + h + Math.cos(w) * h, zc + Math.sin(w) * h]); }
          s += c.flaeche(pts.map(([v, z]) => anWand(sd, v, z, .06)), '#d9cfb8', null);
          s += c.flaeche(pts.map(([v, z]) => anWand(sd, v + Math.sign(v - (v0 + v1) / 2) * -.35, zc + (z - zc) * .72, .1)), F('fenster'), null);
          s += c.linie(anWand(sd, -16, zc + .5, .12), anWand(sd, -13, zc + .5, .12), '#fff', .3) + c.linie(anWand(sd, -5.5, zc - .2, .12), anWand(sd, -6.8, zc + .7, .12), '#fff', .25);
        } else for (const v of [-16, -9, -2]) {
          const m = anWand(sd, v, 15.8, .06), m2 = anWand(sd, v, 15.8, .12);
          s += c.scheibe(m, [0, 1, 0], [0, 0, 1], 1.95, F('bronze')) + c.scheibe(m2, [0, 1, 0], [0, 0, 1], 1.35, F('fenster'))
            + glanz(anWand(sd, v - .6, 16.5, .14), anWand(sd, v + .4, 16.9, .14), 0, 1);
        }
      }
      /* zwei kleine Bullaugen vorn */
      if (sicht([0, -1, 0]) < -.2) for (const sd of [-1, 1]) {
        const v = -25.7, uu = sd * 5.4, z = 16.6, n = [sd * .45, -.9, 0];
        const ax = BK.norm([1, sd * .5, 0]);
        s += c.scheibe([uu, v - .05, z], ax, [0, 0, 1], 1.3, F('bronze')) + c.scheibe([uu + n[0] * .1, v - .14, z], ax, [0, 0, 1], .9, F('fenster'));
      }
      rein([0, -12, 15], s);
      /* Rückwand zum Cockpit mit Tür (Niedergang) */
      if (vonAchtern) {
        const vt = 2.05, q = [[-2.6, vt, BODEN + .3], [2.6, vt, BODEN + .3], [2.6, vt, 16.6], [-2.6, vt, 16.6]];
        let d = c.flaeche(q, HOLZ, [0, 1, 0]) + c.zug([[-1.9, vt + .02, BODEN + 1.2], [1.9, vt + .02, BODEN + 1.2], [1.9, vt + .02, 15.8], [-1.9, vt + .02, 15.8]], 'rgba(60,35,15,.5)', .2, true);
        d += c.scheibe([0, vt + .05, 13.4], [1, 0, 0], [0, 0, 1], 1.2, F('bronze')) + c.scheibe([0, vt + .08, 13.4], [1, 0, 0], [0, 0, 1], .85, F('fenster')) + c.scheibe([1.6, vt + .1, 10.4], [1, 0, 0], [0, 0, 1], .3, F('bronze'), 8);
        rein([0, 2.4, 12], d);
      }
    }

    /* ===== 3. Mast mit Rundumlicht auf dem Kajütdach ===== */
    rein([0, -4, 26], c.rohr([0, -4, DACHZ + .8], [0, -4, 30.2], .32, '#f4efe2') + zyl(0, -4, 30.2, 31, .5, '#fff4d0') + c.scheibe([0, -4, 31.2], [1, 0, 0], [0, 1, 0], .55, '#26292d'));

    /* ===== 4. Windschutzscheibe: vorn über dem Dach, seitlich bis zur Bordkante; Holzleiste oben ===== */
    {
      const zb = DACHZ + .8, zo = 26.6, A = [-11.8, -1.2, zb], B = [11.8, -1.2, zb], C = [11.8, 2.6, zo], D = [-11.8, 2.6, zo];
      let glas = c.flaeche([A, B, C, D], F('fenster'), [0, -.87, .5], ' opacity=".42"') + glanz(BK.mix(A, D, .3), BK.mix(B, C, .55), .25, .4) + glanz(BK.mix(A, D, .55), BK.mix(B, C, .8), .3, .37);
      let rahmen = c.rohr(D, C, .38, HOLZ) + c.rohr(A, B, .25, MET);
      for (const sd of [-1, 1]) {
        const fl = [[sd * 11.8, -1.2, zb], [sd * 11.8, 2.6, zo], [sd * 13.6, 5.2, 24.6], [sd * (bDv(6.4) - .6), 6.4, SPRUNG(6.4) + .2], [sd * 12.7, 2.3, SPRUNG(2.3) + .1]];
        glas += c.flaeche(fl, F('fenster'), [sd, .25, .3], ' opacity=".38"');
        rahmen += rohrZug([fl[1], fl[2], fl[3]], .3, HOLZ) + c.rohr([sd * 11.8, -1.2, zb], [sd * 11.8, 2.6, zo], .3, MET);
      }
      rein([0, 1.4, 23.5], glas + rahmen);
    }

    /* ===== 5. Steuerstand: zwei Armaturenbretter aus Holz, Steuerrad, Gashebel, Kompass, Plotter, Haltegriff ===== */
    {
      const zd = 13.6;
      for (const sd of [-1, 1]) {
        const u0 = sd > 0 ? 2.8 : -wI(4) + .2, u1 = sd > 0 ? wI(4) - .2 : -2.8;
        let s = c.box(u0, u1, 2.1, 6.6, BODEN, zd, F('innen'), HOLZ) + c.box(u0 - .1, u1 + .1, 2, 6.9, zd, zd + .45, HOLZ);
        if (vonAchtern) s += c.flaeche([[u0 + .9, 6.62, BODEN + 1.4], [u1 - .9, 6.62, BODEN + 1.4], [u1 - .9, 6.62, zd - 1.6], [u0 + .9, 6.62, zd - 1.6]], '#ebe1cc', [0, 1, 0])
          + c.zug([[u0 + .9, 6.64, zd - 1.6], [u1 - .9, 6.64, zd - 1.6], [u1 - .9, 6.64, BODEN + 1.4], [u0 + .9, 6.64, BODEN + 1.4]], 'rgba(60,35,15,.4)', .18, true);
        if (sd < 0) {
          /* Beifahrer: Handschuhfach und Haltegriff */
          if (vonAchtern) s += c.box(-7.8, -6.2, 6.6, 6.9, zd - 3.4, zd - 3, MET);
          s += rohrZug([[-10.8, 6.4, zd + .45], [-10.4, 6.9, zd + 1.6], [-4.6, 6.9, zd + 1.6], [-4.2, 6.4, zd + .45]], .22, MET);
        }
        rein([sd * 8.9, 4.4, 9.3], s);
      }
      /* Instrumente oben auf dem Steuerbord-Brett */
      const zt = zd + .45;
      const kompass = (u, v) => zyl(u, v, zt, zt + .8, .9, '#26292d') + c.scheibe([u, v, zt + .95], [1, 0, 0], [0, 1, 0], .66, '#dfe9ee') + c.linie([u, v - .45, zt + 1], [u, v + .2, zt + 1], '#c0392b', .14);
      let instr = '';
      for (const u of [5.2, 7.5, 9.8]) instr += c.scheibe([u, 6.95, zd - .9], [1, 0, 0], [0, 0, 1], .7, '#26292d') + c.scheibe([u, 6.99, zd - .9], [1, 0, 0], [0, 0, 1], .5, '#f4efe2');
      if (!vonAchtern) instr = '';
      if (up.elektronik === 'plotter') {
        instr += kompass(10.6, 3.6);
        const u0 = 5.6, v0 = 3.2, z0 = zt + .3, w = 4.8, h = 3.2, a2 = [0, -.34, .94], n = [0, .94, .34];
        const P = (x, y, aus = 0) => [u0 + x, v0 + a2[1] * y + n[1] * aus, z0 + a2[2] * y + n[2] * aus];
        instr += c.box(u0 - .6, u0 + .6, v0 - .2, v0 + .6, zt, z0 + .3, '#26292d') + c.flaeche([P(-w / 2, 0), P(w / 2, 0), P(w / 2, h), P(-w / 2, h)], '#26292d', n);
        if (c.zuUns(n)) { const m = .3, I = (x, y) => P(x, y, .06);
          instr += c.flaeche([I(-w / 2 + m, m), I(w / 2 - m, m), I(w / 2 - m, h - m), I(-w / 2 + m, h - m)], '#5d9cc0', null)
            + c.flaeche([I(-w / 2 + m, h * .62), I(-w * .1, h * .5), I(w * .12, h * .72), I(w / 2 - m, h * .56), I(w / 2 - m, h - m), I(-w / 2 + m, h - m)], '#e9d38a', null)
            + c.zug([I(-w * .3, h * .22), I(-w * .05, h * .38), I(w * .22, h * .3)], '#f4efe2', .16) + c.flaeche([I(-w * .32, h * .16), I(-w * .22, h * .21), I(-w * .32, h * .28)], '#c0392b', null); }
      } else instr += kompass(7.5, 3.8);
      /* Gashebel mit Fernschaltung (Chrom, schwarzer Knauf) */
      instr += c.box(12.2, 14.4, 3.6, 6, zt, zt + .7, '#26292d') + c.rohr([13.3, 4.8, zt + .7], [13.3, 6.4, zt + 2.8], .16, MET) + c.box(12.9, 13.7, 6.1, 6.8, zt + 2.6, zt + 3.2, '#26292d');
      rein([9, 4.6, 15.5], instr);
      /* Holzsteuerrad, zum Fahrer geneigt */
      const rm = [7.5, 7.7, 13.2], a1 = [1, 0, 0], a2 = [0, -.45, .89], kranz = c.ring(rm, a1, a2, 2.35, 22);
      let rad = c.rohr([7.5, 6.6, 12.6], rm, .32, '#26292d') + c.zug(kranz, '#5a3820', .75, true) + c.zug(kranz, HOLZ, .42, true);
      for (let i = 0; i < 6; i++) { const w = i * Math.PI / 3 + .3, pk = [rm[0] + a1[0] * Math.cos(w) * 2.3, rm[1] + a2[1] * Math.sin(w) * 2.3, rm[2] + a2[2] * Math.sin(w) * 2.3];
        rad += c.linie(rm, pk, MET, .2) + c.linie(pk, [rm[0] + a1[0] * Math.cos(w) * 2.85, rm[1] + a2[1] * Math.sin(w) * 2.85, rm[2] + a2[2] * Math.sin(w) * 2.85], HOLZ, .35); }
      rad += c.scheibe(rm, a1, a2, .55, F('bronze'));
      rein([7.5, 8, 13.2], rad);
    }

    /* ===== 6. Fahrer- und Beifahrersitz ===== */
    for (const sd of [-1, 1]) {
      const uc = sd * 7.5, u0 = uc - 3.1, u1 = uc + 3.1;
      let s = c.box(uc - 1.8, uc + 1.8, 10, 13.4, BODEN, SITZ - 1, '#d9cdb4') + c.box(u0, u1, 9.4, 14, SITZ - 1, SITZ, F('innen')) + c.box(u0, u1, 9.3, 14, SITZ, POL, F('polster'));
      const lr = (z, v0, v1) => [[u0 + .1, v0, z], [u1 - .1, v0, z], [u1 - .1, v1, z], [u0 + .1, v1, z]];
      s += c.loft(lr(POL, 13, 14.2), lr(17.6, 14, 15.2), F('polster')) + c.flaeche(lr(17.6, 14, 15.2), F('polster'), [0, .3, .95]);
      s += c.zug([[uc, 9.35, POL + .02], [uc, 13.6, POL + .02]], 'rgba(20,30,40,.35)', .18);
      rein([uc, 12, 11], s);
    }

    /* ===== 7. Klapptisch ===== */
    {
      let s = c.rohr([0, 23, BODEN], [0, 23, 11.6], .45, MET) + c.scheibe([0, 23, BODEN + .05], [1, 0, 0], [0, 1, 0], 1.4, MET);
      s += c.box(-3.8, 3.8, 20.6, 25.4, 11.6, 12.25, HOLZ, '#b98656');
      for (const u of [-1.7, 1.7]) s += c.zug([[u, 20.7, 12.27], [u, 25.3, 12.27]], 'rgba(60,35,15,.45)', .16);
      s += c.zug([[-3.6, 20.8, 12.27], [3.6, 20.8, 12.27], [3.6, 25.2, 12.27], [-3.6, 25.2, 12.27]], 'rgba(255,240,210,.35)', .14, true);
      rein([0, 23, 9], s);
    }

    /* ===== 8. Heck: Sitzbank quer mit Lehne oder Sonnenpolster ===== */
    {
      const w = wI(37) * .97, v0 = up.heck === 'polster' ? 30.6 : 33.4, v1 = 40.8;
      let s = c.box(-w, w, v0, v1, BODEN, SITZ, F('innen'));
      if (vonAchtern || sicht([0, -1, 0]) < 0) s += c.zug([[-w + 1.5, v0 - .02, BODEN + 1.2], [w - 1.5, v0 - .02, BODEN + 1.2], [w - 1.5, v0 - .02, SITZ - 1], [-w + 1.5, v0 - .02, SITZ - 1]], 'rgba(60,35,15,.35)', .18, true);
      if (up.heck === 'polster') {
        s += c.box(-w + .2, w - .2, v0 - .1, v1, SITZ, POL + .5, F('polster'));
        const zt = POL + .52;
        for (const u of [-w / 3, w / 3]) s += c.zug([[u, v0, zt], [u, v1 - .2, zt]], 'rgba(20,30,40,.35)', .2);
        s += c.zug([[-w + .4, 36, zt], [w - .4, 36, zt]], 'rgba(20,30,40,.35)', .2);
        for (const [u, v] of [[-w / 1.5, 33.3], [0, 33.3], [w / 1.5, 33.3], [-w / 1.5, 38.6], [0, 38.6], [w / 1.5, 38.6]]) s += c.scheibe([u, v, zt + .01], [1, 0, 0], [0, 1, 0], .2, 'rgba(20,30,40,.45)', 8);
        /* Kopfkissen */
        s += c.box(-w + 1, -1.2, 38.6, 40.6, zt, zt + 1.1, F('polster')) + c.box(1.2, w - 1, 38.6, 40.6, zt, zt + 1.1, F('polster'));
      } else {
        s += c.box(-w + .2, w - .2, v0 - .1, 39.6, SITZ, POL, F('polster')) + c.box(-w + .2, w - .2, 39.4, 40.8, POL, 16.6, F('polster')) + c.box(-w, w, 39.3, 40.9, 16.6, 17.1, HOLZ);
        for (const u of [-w / 3, w / 3]) s += c.zug([[u, v0, POL + .02], [u, 39.4, POL + .02]], 'rgba(20,30,40,.35)', .2);
      }
      rein([0, 37, 9], s);
    }

    /* ===== 9. Süll mit Holzleiste, Achterdeck und Bugdeck (in Stücken, nach Tiefe sortiert); Klampen ===== */
    for (const pl of Object.values(this.plaetze)) if (pl.art === 'klampe') {
      const R = c.rahmen(pl);
      kDeko.push({s: Math.abs(pl.u) < 1 ? 0 : Math.sign(pl.u), v: pl.v, svg: R.box(-1.5, 1.5, -.42, .42, 0, .28, '#7f878d') + R.box(-.9, -.5, -.26, .26, .28, .95, MET) + R.box(.5, .9, -.26, .26, .28, .95, MET) + R.box(-1.9, 1.9, -.3, .3, .95, 1.3, MET)});
    }
    {
      const kappe = (aussen, innenK, mitInnen) => { const A = aussen.map(p => c.Pw(...p)), I = innenK.map(p => c.Pw(...p)), fb = F('deck');
        return `<path d="${BK.pfad([...A, ...I.slice().reverse()])}" fill="${fb}" stroke="${fb}" stroke-width=".6" stroke-linejoin="round"/>`
          + (c.st.tinte ? `<path d="${lin(A)}" fill="none"${c.tin()}/>` : '') + (mitInnen ? c.zug(innenK, HOLZ, .55) + (c.st.tinte ? `<path d="${lin(I)}" fill="none"${c.tin(.7)}/>` : '') : ''); };
      const S = [2, 5, 8, 12, 16, 20, 24, 28, 32, 36, 38.5, 41];
      for (const sd of [1, -1]) for (let i = 0; i < S.length - 1; i++) {
        const vs = [S[i], S[i + 1]], A = vs.map(v => [sd * bDv(v), v, SPRUNG(v)]), I = vs.map(v => [sd * wI(v), v, SPRUNG(v)]);
        const deko = kDeko.filter(k => k.s === sd && k.v >= vs[0] && k.v < vs[1]).map(k => k.svg).join('');
        rein(mitte([...A, ...I]), kappe(A, I, true) + deko);
      }
      /* Achterdeck mit Motorschacht */
      const zA = SPRUNG(41), hA = [[bDv(41), 41, zA], [15.8, 44.5, SPRUNG(44.5)], [14.8, SPIEGEL, SPRUNG(SPIEGEL)], [-14.8, SPIEGEL, SPRUNG(SPIEGEL)], [-15.8, 44.5, SPRUNG(44.5)], [-bDv(41), 41, zA]];
      const hI = [[wI(41), 41, zA], [-wI(41), 41, zA]];
      const zs = SPRUNG(SPIEGEL) + .02;
      rein([0, 43.6, zA], kappe(hA, hI, true) + c.flaeche([[-4.4, 42.4, zs], [4.4, 42.4, zs], [4.4, SPIEGEL, zs], [-4.4, SPIEGEL, zs]], '#6d6253', [0, 0, 1]) + kDeko.filter(k => k.s !== 0 && k.v > 41).map(k => k.svg).join(''));
      /* Bugdeck: Ankerkasten-Luke, Bugklampe, Bugkorb */
      const zL = SPRUNG(-38) + .04;
      let bug = c.flaeche([[-3.6, -41, zL + .4], [3.6, -41, zL + .4], [3.6, -34.5, zL - .3], [-3.6, -34.5, zL - .3]], F('deck'), [0, -.1, 1]) + c.zug([[-3.6, -41, zL + .42], [3.6, -41, zL + .42], [3.6, -34.5, zL - .28], [-3.6, -34.5, zL - .28]], 'rgba(60,35,15,.55)', .22, true)
        + c.box(-2.6, -1.6, -34.9, -34.4, zL - .3, zL, MET) + c.box(1.6, 2.6, -34.9, -34.4, zL - .3, zL, MET) + c.scheibe([0, -40, zL + .48], [1, 0, 0], [0, 1, 0], .5, MET, 10);
      bug += kDeko.filter(k => k.s === 0).map(k => k.svg).join('');
      rein([0, -39, 15], bug);
      const relZ = v => SPRUNG(v) + 5.2, st = [-24, -31, -38];
      const bahn = [...st.map(v => [kante(v) - .2, v]), [0, -46.6], ...st.slice().reverse().map(v => [-kante(v) + .2, v])].map(([u, v]) => [u, v, relZ(v)]);
      let korb = rohrZug(bahn, .22, MET);
      for (const v of st) for (const sd of [-1, 1]) korb += c.rohr([sd * (kante(v) - .2), v, SPRUNG(v)], [sd * (kante(v) - .2), v, relZ(v)], .18, MET);
      korb += c.rohr([0, -46.2, SPRUNG(-46.2)], [0, -46.6, relZ(-46.6)], .18, MET);
      rein([0, -34, 20], korb);
    }

    /* ===== 10. Verdeck: Bimini oder Kuchenbude rundum ===== */
    const VD = F('verdeck');
    let verdeck = '';
    if (up.verdeck === 'bimini') {
      const Zb = 28.4, uB = 14.2, v0 = 1.6, v1 = 21, zb = u => Zb - .016 * u * u;
      const us = Array.from({length: 9}, (_, i) => -uB + i * uB / 4);
      verdeck += c.flaeche([...us.map(u => [u, v0, zb(u)]), ...us.slice().reverse().map(u => [u, v1, zb(u) - .5])], VD, [0, 0, 1]);
      verdeck += c.flaeche([...us.map(u => [u, v1, zb(u) - .5]), ...us.slice().reverse().map(u => [u, v1 + .1, zb(u) - 1.6])], VD, [0, 1, 0]);
      for (const v of [7, 14]) verdeck += c.zug(us.map(u => [u, v, zb(u) - .5 * (v - v0) / (v1 - v0) + .03]), 'rgba(10,20,30,.3)', .25);
      for (const sd of [-1, 1]) {
        verdeck += c.rohr([sd * uB, v0 + 2, zb(uB) - .1], [sd * kante(9), 9, SPRUNG(9)], .26, MET) + c.rohr([sd * uB, v1 - 1.5, zb(uB) - .5], [sd * kante(24), 24, SPRUNG(24)], .26, MET)
          + c.linie([sd * uB * .85, v1, zb(uB * .85) - .5], [sd * kante(33), 33, SPRUNG(33)], '#3b3f44', .16);
      }
    } else if (up.verdeck === 'kuchenbude') {
      const zr = v => 27.4 - (v - 3) * .04, ur = 13.4, vh = 44.2, zd = v => SPRUNG(v) + .1;
      const dachP = [[-12, 2.6, 27.2], [12, 2.6, 27.2], [ur, 7, zr(7)], [ur, vh, zr(vh)], [-ur, vh, zr(vh)], [-ur, 7, zr(7)]];
      const teile2 = [];
      for (const sd of [-1, 1]) if (c.zuUns([sd, 0, .15])) {
        const u = (v, z) => sd * lerp(bDv(v) - .3, ur, (z - zd(v)) / (zr(v) - zd(v)));
        const seite = [[sd * 13.6, 5.2, 24.6], [sd * ur, 7, zr(7)], [sd * ur, vh, zr(vh)], [sd * (bDv(vh) - .3), vh, zd(vh)], [sd * (bDv(9.2) - .5), 9.2, zd(9.2)]];
        let s = c.flaeche(seite, VD, [sd, 0, .15]);
        for (const [a, e] of [[11, 24.5], [27.5, 41]]) { const z0 = 15.5, z1 = 22.6;
          s += c.flaeche([[u(a, z0) + sd * .05, a, z0], [u(e, z0) + sd * .05, e, z0], [u(e, z1) + sd * .05, e, z1], [u(a, z1) + sd * .05, a, z1]], '#b9d0dd', null, ' opacity=".85"')
            + c.linie([u(a + 2, z1 - 1.5) + sd * .1, a + 2, z1 - 1.5], [u(a + 6, z1 - 1) + sd * .1, a + 6, z1 - 1], '#fff', .25); }
        s += c.zug([[sd * (bDv(9.2) - .5), 9.2, zd(9.2) + .2], [sd * (bDv(vh) - .3), vh, zd(vh) + .2]], '#26292d', .3);
        teile2.push(s);
      }
      if (sicht([0, 1, .1]) < 0) {
        const back = [[ur, vh, zr(vh)], [-ur, vh, zr(vh)], [-(bDv(vh) - .3), vh, zd(vh)], [bDv(vh) - .3, vh, zd(vh)]];
        teile2.push(c.flaeche(back, VD, [0, 1, .1]) + c.flaeche([[-8, vh + .05, 15.6], [8, vh + .05, 15.6], [8, vh + .05, 22.4], [-8, vh + .05, 22.4]], '#b9d0dd', null, ' opacity=".85"')
          + c.zug([[0, vh + .07, zd(vh)], [0, vh + .07, zr(vh)]], '#26292d', .25));
      }
      const dach = c.flaeche(dachP, VD, [0, .05, 1]) + c.zug([[-ur, 20, zr(20) + .05], [ur, 20, zr(20) + .05]], 'rgba(10,20,30,.3)', .25) + c.zug([[-ur, 32, zr(32) + .05], [ur, 32, zr(32) + .05]], 'rgba(10,20,30,.3)', .25);
      verdeck = K.e > .3 ? teile2.join('') + dach : dach + teile2.join('');
    }
    if (verdeck) { if (vonVorn) innen.push({t: 1e9, s: verdeck}); else vorn.push({t: tiefe([0, 24, 22]), s: verdeck}); }

    /* ===== 11. Heck: Badeplattformen, Badeleiter, Außenborder ===== */
    const gr = up.motor === 'm90', mw = gr ? 3.9 : 3.2;
    for (const sd of [-1, 1]) {
      const u0 = sd > 0 ? 5 : -14.4, u1 = sd > 0 ? 14.4 : -5;
      let s = c.box(u0, u1, SPIEGEL, 51.6, 2.2, 3.8, F('rumpf'), HOLZ);
      for (let k = 1; k < 6; k++) { const u = lerp(u0, u1, k / 6); s += c.zug([[u, SPIEGEL + .2, 3.82], [u, 51.4, 3.82]], '#5a3a1e', .14); }
      s += c.zug([[u0, 51.65, 3], [u1, 51.65, 3]], '#3b3f44', .45);
      amHeck([sd * 9.7, 49, 3], s);
    }
    {
      const lu = 11.6, zu = uw ? -4.6 : -.6;
      let s = '';
      for (const d of [-.9, .9]) s += c.rohr([lu + d, 51.3, 3.8], [lu + d, 52.2, zu], .2, MET);
      for (const z of [1.6, -.6, -2.8]) if (z > zu) s += c.linie([lu - .9, 51.3 + (3.8 - z) / (3.8 - zu) * .9, z], [lu + .9, 51.3 + (3.8 - z) / (3.8 - zu) * .9, z], MET, .3);
      s += rohrZug([[lu - .9, 50.4, 3.8], [lu - .9, 51.1, 7.4], [lu + .9, 51.1, 7.4], [lu + .9, 50.4, 3.8]], .2, MET);
      amHeck([lu, 52, 2], s);
    }
    /* Außenborder: Spiegelhalter, Haube, Mittelteil, Schaft; im Schnitt Antiventilationsplatte, Getriebe, Skeg und die Schraube HINTER dem Getriebe */
    {
      const v0 = 47.4, v1 = gr ? 54 : 52.6, z0 = 9.6, z1 = gr ? 21 : 18.6, vm = (v0 + v1) / 2, lv = (v1 - v0) / 2, vs = 49.6;
      const hr = (z, k, dv = 0) => Array.from({length: 16}, (_, i) => { const w = i / 16 * Math.PI * 2, cs = Math.cos(w), sn = Math.sin(w); return [mw * k * Math.sign(cs) * Math.pow(Math.abs(cs), .7), vm + dv + lv * k * Math.sign(sn) * Math.pow(Math.abs(sn), .7), z]; });
      const zm = z0 + (z1 - z0) * .55;
      let s = c.box(-2.4, 2.4, SPIEGEL - .2, 47.8, 8.8, 12.2, '#55595e') + c.box(-1.8, 1.8, 47.6, 51.4, 3, z0 + .2, '#4a4f55');
      s += c.rumpf(hr(z0, .74), hr(zm, 1), F('motor')) + c.rumpf(hr(zm, 1), hr(z1 - .8, .9, .3), F('motor'), {baender: [[.16, .4, F('streifen')]]}) + c.rumpf(hr(z1 - .8, .9, .3), hr(z1, .62, .5), F('motor')) + c.deckel(hr(z1, .62, .5), F('motor'));
      const ps = gr ? '90' : '40';
      const zl = zm + 1.55;
      for (const sd of [-1, 1]) if (sicht([sd, 0, 0]) < -.55) s += c.text([sd * mw * 1.02, vm, zl], ps, 1.7, '#f4efe2', {sx: .9});
      if (sicht([0, 1, 0]) < -.55) s += c.text([0, v1 + .05, zl], ps, 1.7, '#f4efe2');
      /* Fernschaltung: Kabel vom Spiegel zum Motor */
      s += c.zug([[-1.2, SPIEGEL, 11.2], [-1.6, 47, 12.6], [-1.4, 48.2, z0 + .8]], '#26292d', .28);
      s += c.rohr([0, vs, 3], [0, vs, uw ? -7 : -1], 1.1, F('motor'));
      if (uw) {
        const zg = -8.2;
        s += c.box(-2.7, 2.7, 47.6, 53.4, -6.1, -5.75, F('motor'))
          + c.rohr([0, 47.8, zg], [0, 52.8, zg], 1.25, F('motor')) + c.scheibe([0, 47.7, zg], [1, 0, 0], [0, 0, 1], .95, '#3a3e44')
          + c.flaeche([[0, 50.2, zg - 1], [0, 52.4, zg - 1], [0, 53, zg - 3.2], [0, 51.6, zg - 3.2]], F('motor'), [1, 0, 0])
          + c.schraube({u: 0, v: 54.2, z: zg, r: gr ? 3.4 : 2.9, n: 3, dreh: b.fahrt ? c.t * 9 : .4});
      }
      amHeck([0, 50.5, 9], s);
    }
    if (uw) for (const sd of [-1, 1]) amHeck([sd * 9.7, 48, 0], c.rohr([sd * 9.7, SPIEGEL, -2.6], [sd * 9.7, 50.6, 2.2], .3, '#4a4f55'));

    /* ===== 12. Anker in der Bugrolle ===== */
    let anker = '';
    {
      const z = SPRUNG(-46);
      if (up.anker === 'rolle') {
        anker = c.box(-.75, .75, -50.4, -44.4, z - .1, z + .6, MET) + c.scheibe([0, -50, z + .75], [0, 1, 0], [0, 0, 1], .62, '#26292d')
          + c.rohr([0, -44, z + 1], [0, -50.6, z + .8], .24, MET) + c.flaeche([[-1.5, -50.4, z + .2], [1.5, -50.4, z + .2], [0, -51.2, z - 3]], MET, [0, -1, 0])
          + c.rohr([-1.6, -50.9, z - 2.4], [1.6, -50.9, z - 2.4], .18, MET) + c.zug([[0, -44, z + 1], [0, -42.6, z + .3]], '#4a4f55', .35)
          + c.box(-1.4, 1.4, -43.2, -41.2, z + .1, z + 1.3, '#4a4f55') + c.scheibe([0, -42.2, z + 1.4], [1, 0, 0], [0, 1, 0], .6, MET, 10);
      }
    }

    /* ===== Zusammensetzen ===== */
    let svg = sortiert(hinten);
    if (vonAchtern && anker) svg += anker;
    svg += c.deckel(DECK, F('deck'));
    svg += sortiert(wand) + boden;
    svg += sortiert(innen);
    /* Außenhaut: Unterwasser bis zum Wasserpass, darüber cremeweiß mit Zierstreifen und Scheuerleiste aus Holz */
    const WP = ringZ(1.2);
    svg += c.rumpf(uw ? KIEL : ringZ(-4), WP, F('unterwasser'));
    svg += c.rumpf(WP, DECK, F('rumpf'), {baender: [[.6, .7, F('streifen')], [.74, .77, F('streifen')], [.9, 1, HOLZ]]});
    if (uw) {
      const sk = [[-.7, -22], [.7, -22], [.7, 34], [-.7, 34]];
      svg += c.loft(sk.map(([u, v]) => [u, v, -7.6 + (v + 22) * .004]), sk.map(([u, v]) => [u, v, -6.1]), F('unterwasser'));
      for (const sd of [-1, 1]) if (c.zuUns([sd * .5, 0, -.85])) for (const k of [.4, .72]) {
        const pts = vK.map((_, i) => [sd * lerp(bK[i], bWv(vK[i]) * .98, k), vK[i], lerp(zK[i], 0, k)]).slice(1);
        svg += c.zug(pts, 'rgba(27,18,9,.28)', .3);
      }
    }
    /* Positionslaternen am Bug: Steuerbord grün, Backbord rot */
    for (const sd of [-1, 1]) if (c.zuUns([sd, -.45, .3])) {
      const v = -37, z = SPRUNG(v) - 1.4, m = [sd * (wandU(v, z) + .15), v, z], a1 = BK.norm([sd * .55, .83, 0]), aus = [sd * .83, -.55, 0];
      svg += c.scheibe(m, a1, [0, 0, 1], 1.05, '#26292d', 10) + c.scheibe(m.map((x, i) => x + aus[i] * .12), a1, [0, 0, 1], .72, sd > 0 ? '#3fae5a' : '#d8433a', 10);
    }
    /* Name klein vorn an beiden Seiten (nur, wenn die Seite gut zu sehen ist) */
    const nmB = ((window.BOOT && BOOT.name && BOOT.name()) || 'FRIEDA').toUpperCase();
    for (const sd of [-1, 1]) if (sicht([sd, 0, 0]) < -.6) {
      const z = 5, v = -31, p0 = c.Pw(sd * (wandU(v, z) + .1), v, z), p1 = c.Pw(sd * (wandU(v + 1, z) + .1), v + 1, z), sx = Math.abs(p1[0] - p0[0]) / p0[3];
      if (sx > .6) svg += c.text([sd * (wandU(v, z) + .1), v, z], nmB, 2, F('unterwasser'), {sx, font: 'Georgia,serif'});
    }
    /* Name und Heimathafen am Spiegel, links und rechts vom Motor */
    if (vonAchtern) {
      const p0 = c.Pw(0, SPIEGEL, 5), pl = c.Pw(-1, SPIEGEL, 5), pr = c.Pw(1, SPIEGEL, 5), sx = Math.abs(pr[0] - pl[0]) / (2 * p0[3]);
      if (sx > .35) {
        const nm = ((window.BOOT && BOOT.name && BOOT.name()) || 'FRIEDA').toUpperCase(), lk = pl[0] < pr[0], gap = mw + 1.3;
        const t = (u, z, txt, g, fb, links) => c.text([u, SPIEGEL + .05, z], txt, g, fb, {sx, anker: links === lk ? 'end' : 'start'});
        svg += t(-gap, 4.7, nm, nm.length > 6 ? 13 / nm.length : 2.2, F('streifen'), true) + t(gap, 5, 'KUTTERSHAVEN', 1.15, F('unterwasser'), false);
      }
    }
    if (!vonAchtern && anker) vorn.push({t: -1e9, s: anker});
    svg += sortiert(vorn);
    c.teil([0, 0, 0], svg);
  }
});
})();
