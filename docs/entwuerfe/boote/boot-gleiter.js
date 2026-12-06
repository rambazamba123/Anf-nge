/* ==========================================================================
   Boots-Baukasten: „Flitzer“ – Konsolenboot / Daycruiser (Gleiter, 6,5 m), Entwurf v5.97 (A127–A131)
   Schnell, frech, kantig: scharfer V-Rumpf mit Knickspant (zwei Rumpf-Flächen übereinander: Kiel→Knick, Knick→Deck),
   offene Wanne mit Mittelkonsole, Windschutzscheibe und Steuerrad, Anlehnsitz, Sitzbank achtern, Bugdeck mit Ankerkasten,
   großer Außenborder auf einem Motorbock zwischen zwei Badeplattformen.
   Zeichen-Reihenfolge (offenes Boot!): alles in der Wanne (Konsole, Sitze, Dach, Schandeck-Stücke) wird nach Tiefe sortiert
   VOR der Bordwand gezeichnet, damit die Bordwand es verdeckt; Heckteile kommen nach vorn, wenn der Spiegel zu uns zeigt.
   ========================================================================== */
(() => {
'use strict';
const BK = window.BOOTKERN; if (!BK) return;
const lerp = (a, b, k) => a + (b - a) * k;
const tab = (xs, ys) => x => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
/* Steuerbord-Hälfte (Bug zuerst) zum geschlossenen Ring: Bug, Steuerbord bis Spiegel, quer, Backbord zurück */
const spiegeln = sb => [...sb, ...sb.slice(1).reverse().map(([u, v, z]) => [-u, v, z])];

/* ---------- Maße (1 Einheit ≈ 8 cm; Bug bei v = −41, Spiegel bei v = +41) ---------- */
const HL = 41, BODEN = 4.4, BUGDECK = 9.2, BANK = 7.6;
const SPRUNG = v => { const s = Math.min(1, Math.max(0, (HL - v) / 82)); return 9.2 + 1.6 * s + 3.8 * s * s * s; };
/* Deckskante (Schergang) */
const vD = [-41, -38.5, -35, -30.5, -25, -18.5, -11, -3, 5, 13, 21, 29, 36, 41];
const bD = [0, 3.0, 6.0, 8.9, 11.4, 13.3, 14.5, 15.0, 15.1, 15.0, 14.8, 14.5, 14.2, 14.0];
/* Knickspant (Chine) */
const vC = [-37.5, -35.5, -32.5, -28.5, -23.5, -17.5, -10.5, -3, 5, 13, 21, 29, 36, 41];
const bC = [0, 2.0, 4.6, 7.4, 10.0, 12.0, 13.2, 13.8, 14.0, 13.9, 13.8, 13.6, 13.4, 13.2];
const zC = [6.6, 5.6, 4.4, 3.2, 2.2, 1.5, 1.0, .7, .55, .5, .45, .45, .45, .45];
/* Kiel (schmal, vorn hochgezogen: Steven) – Aufkimmung achtern etwa 19° */
const vK = [-33.5, -31.5, -28.5, -24.5, -19.5, -13.5, -7, -1, 6, 13, 21, 29, 36, 41];
const bK = [0, .3, .45, .5, .5, .5, .5, .5, .5, .5, .5, .5, .5, .5];
const zK = [.6, -.5, -1.6, -2.5, -3.1, -3.4, -3.55, -3.6, -3.6, -3.6, -3.6, -3.55, -3.5, -3.5];
const DECK = spiegeln(vD.map((v, i) => [bD[i], v, SPRUNG(v)]));
const KNICK = spiegeln(vC.map((v, i) => [bC[i], v, zC[i]]));
const KIEL = spiegeln(vK.map((v, i) => [bK[i], v, zK[i]]));
const bDv = tab(vD, bD);
/* Linie gleicher Höhe auf dem Unterwasserschiff (zwischen Kiel und Knick) */
const hoehenRing = z0 => KIEL.map((p, i) => { const q = KNICK[i], k = Math.min(1, Math.max(0, (z0 - p[2]) / ((q[2] - p[2]) || 1))); return BK.mix(p, q, k); });
const WL = hoehenRing(0);
/* Innenkante des Schandecks (1,5 breit) und Boden der Wanne */
const vI = [-35.5, -33, -29.5, -25, -18.5, -11, -3, 5, 13, 21, 29, 36, 39.3];
const bIo = v => v <= -35.5 ? 0 : bDv(v) - 1.5;
const bIv = tab(vI, vI.map(bIo));
const INNEN = spiegeln(vI.map(v => [bIo(v), v, SPRUNG(v)]));
const BODENRING = INNEN.map(([u, v]) => [u * .97, v, BODEN]);
const deckZ = (u, v) => (v > -35.5 && v < 39.3 && Math.abs(u) < bIv(v)) ? (v < -21.3 ? BUGDECK : BODEN) : SPRUNG(v);
/* Bordwand außen in Höhe z an Station 7 (v = −3) */
const wandPkt = z => { const a = KNICK[7], e = DECK[7], k = (z - a[2]) / (e[2] - a[2]); return lerp(a[0], e[0], k); };
const kante = v => bDv(v) - .75;   /* Mitte des Schandecks */

BK.neuesBoot({
  id: 'gleiter', name: 'Flitzer', untertitel: 'Konsolenboot (Gleiter), 6,5 m, Außenborder',
  idee: 'Das schnelle Spaßboot: Gleitfahrt, Wasserski und Angeln, aber Achtung bei Wellen und Sog.',
  laenge: 82, breite: 30,
  farben: {rumpf: '#f7f3ea', streifen: '#e8642c', unterwasser: '#263142', deck: '#e2d4b4', dach: '#2f6f8f', polster: '#efe2c6', motor: '#2b2f36',
    innen: '#f6f1e6', metall: '#b4bcc2', dunkel: '#3b3f44', fenster: '#8fb3c8', holz: '#b07a4b'},
  farbNamen: {rumpf: 'Rumpf', streifen: 'Streifen', unterwasser: 'Unterwasser', deck: 'Deck', dach: 'Sonnendach', polster: 'Polster', motor: 'Motor'},
  upgrades: {
    motor: {name: 'Motor', wahl: {klein: '1 × 60 PS', gross: '1 × 150 PS', zwei: '2 × 150 PS'}, std: 'klein'},
    dach: {name: 'Sonnendach', wahl: {ohne: 'Ohne', bimini: 'Bimini', ttop: 'T-Top mit Lampen'}, std: 'ohne'},
    bug: {name: 'Bug', wahl: {anker: 'Ankerkasten', liege: 'Sonnenliege mit Polster'}, std: 'anker'},
    heck: {name: 'Badeplattform', wahl: {platte: 'Plattform', leiter: 'Mit Badeleiter', teak: 'Leiter und Teakbelag'}, std: 'platte'},
    elektronik: {name: 'Elektronik', wahl: {kompass: 'Kompass', plotter: 'Plotter', zwei: 'Zwei Plotter und Funk'}, std: 'kompass'},
    ausbau: {name: 'Ausbau', wahl: {ohne: 'Ohne', wake: 'Wakeboard-Bügel', angel: 'Angler (Rutenhalter)'}, std: 'ohne'}
  },
  wasserlinie: WL.map(([u, v]) => [u, v]),
  plaetze: {
    vordeck: {art: 'vordeck', name: 'Bugdeck (Ankerkasten)', u: 0, v: -31.6, z: BUGDECK, dreh: 0, w: 7, d: 3.6},
    dach: {art: 'dach', name: 'Konsole vorn', u: 0, v: -4.3, z: 15, dreh: 0, w: 9, d: 3},
    mast: {art: 'mast', name: 'Lampenmast achtern', u: -12.6, v: 38.4, z: 24.7},
    cockpit: {art: 'cockpit', name: 'Cockpit', u: 0, v: 22, z: BODEN, dreh: 0, w: 10, d: 8},
    bank: {art: 'cockpit', name: 'Sitzbank achtern', u: 6, v: 35.8, z: BANK + 1.1, dreh: 0, w: 7, d: 4},
    relingSb: {art: 'reling', name: 'Bordkante Steuerbord', u: bDv(8) - .2, v: 8, z: SPRUNG(8), dreh: -Math.PI / 2, w: 22, haengen: 5.5},
    relingBb: {art: 'reling', name: 'Bordkante Backbord', u: -(bDv(8) - .2), v: 8, z: SPRUNG(8), dreh: Math.PI / 2, w: 22, haengen: 5.5},
    relingBug: {art: 'reling', name: 'Bugreling Steuerbord', u: kante(-27), v: -27, z: SPRUNG(-27) + 4.2, dreh: -Math.PI / 2, w: 10, haengen: 5},
    wandSb: {art: 'wand', name: 'Bordwand Steuerbord', u: wandPkt(5.5), v: -3, z: 5.5, dreh: -Math.PI / 2, w: 26},
    wandBb: {art: 'wand', name: 'Bordwand Backbord', u: -wandPkt(5.5), v: -3, z: 5.5, dreh: Math.PI / 2, w: 26},
    spiegel: {art: 'spiegel', name: 'Spiegel', u: 10.2, v: 41.05, z: 6.4, dreh: 0, w: 5},
    heckSb: {art: 'heck', name: 'Badeplattform Steuerbord', u: 11.2, v: 43.6, z: 3.6, dreh: 0, w: 3.6, d: 3.4},
    heckBb: {art: 'heck', name: 'Badeplattform Backbord', u: -11.2, v: 43.4, z: 3.6, dreh: 0, w: 3.6, d: 3},
    klampeBug: {art: 'klampe', name: 'Bugklampe', u: 0, v: -38.2, z: SPRUNG(-38.2), dreh: Math.PI},
    klampeMitteSb: {art: 'klampe', name: 'Springklampe Steuerbord', u: kante(-6), v: -6, z: SPRUNG(-6), dreh: -Math.PI / 2},
    klampeMitteBb: {art: 'klampe', name: 'Springklampe Backbord', u: -kante(-6), v: -6, z: SPRUNG(-6), dreh: Math.PI / 2},
    klampeAchternSb: {art: 'klampe', name: 'Heckklampe Steuerbord', u: kante(37), v: 37, z: SPRUNG(37), dreh: -Math.PI / 2},
    klampeAchternBb: {art: 'klampe', name: 'Heckklampe Backbord', u: -kante(37), v: 37, z: SPRUNG(37), dreh: Math.PI / 2}
  },
  crew: {
    steuer: {u: -2, v: 8.6, z: BODEN, pose: 'rad'},
    beifahrer: {u: 2.8, v: 8.8, z: BODEN},
    konsole: {u: 0, v: -9.6, z: BANK + 1.1, pose: 'sitzen'},
    bug: {u: 0, v: -27, z: BUGDECK, pose: 'sitzen'},
    heck: {u: -5.5, v: 35.6, z: BANK + 1.1, pose: 'sitzen'}
  },
  deckZ,
  bauen(c, b) {
    const up = Object.assign({motor: 'klein', dach: 'ohne', bug: 'anker', heck: 'platte', elektronik: 'kompass', ausbau: 'ohne'}, b.upgrades);
    const F = c.F, uw = !!b.unterwasser, MET = F('metall'), DUN = F('dunkel'), r1 = c.r1;
    const innen = [], hinten = [], kDeko = [];
    const rein = (pos, svg) => { if (svg) innen.push({t: c.Pw(...pos)[2], s: svg}); };
    const vonAchtern = c.zuUns([0, 1, 0]), vonVorn = c.zuUns([0, -1, 0]);
    /* Heckteile: vor dem Boot, wenn der Spiegel zu uns zeigt, sonst hinter dem Rumpf */
    const amHeck = (pos, svg) => { if (!svg) return; if (vonAchtern) c.teil(pos, svg); else hinten.push({t: c.Pw(...pos)[2], s: svg}); };
    const sortiert = l => l.sort((x, y) => y.t - x.t).map(x => x.s).join('');
    const lin = q => 'M' + q.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L');
    const zyl = (u, v, z0, z1, r, farbe, top, n = 12) => { const a = c.ring([u, v, z0], [1, 0, 0], [0, 1, 0], r, n), e = c.ring([u, v, z1], [1, 0, 0], [0, 1, 0], r, n); return c.loft(a, e, farbe) + c.deckel(e, top || farbe); };
    const rohrZug = (pts, r, farbe) => pts.slice(1).map((p, i) => c.rohr(pts[i], p, r, farbe)).join('');
    const sicht = n => BK.dot(c.R(n), c.bl);   /* < 0: zeigt zu uns */

    /* ===== 1. Wanne: Innenwände (nur die, deren Innenseite zu uns zeigt) und Boden ===== */
    const wand = [], nI = INNEN.length, mv = INNEN.reduce((a, p) => a + p[1], 0) / nI;
    for (let i = 0; i < nI; i++) {
      const j = (i + 1) % nI, a = INNEN[i], e = INNEN[j];
      let nn = BK.norm([e[1] - a[1], -(e[0] - a[0]), 0]);
      if (nn[0] * (a[0] + e[0]) / 2 + nn[1] * ((a[1] + e[1]) / 2 - mv) < 0) nn = [-nn[0], -nn[1], 0];
      const ni = [-nn[0], -nn[1], 0]; if (!c.zuUns(ni)) continue;
      const q = [BODENRING[i], BODENRING[j], INNEN[j], INNEN[i]], d = BK.pfad(q.map(p => c.Pw(...p))), dd = Math.round((1 - c.hell(c.R(BK.norm([ni[0], ni[1], .7])))) * 30) / 100;
      /* ohne Tuschelinie zwischen den Stücken (sonst Facetten); Kanten zeichnen Schandeck und Boden */
      wand.push({t: q.reduce((s, p) => s + c.Pw(...p)[2], 0) / 4, s: `<path d="${d}" fill="${F('innen')}" stroke="${F('innen')}" stroke-width=".6"/>` + (dd > .02 ? `<path d="${d}" fill="#1b1209" opacity="${dd}" stroke="#1b1209" stroke-opacity="${dd}" stroke-width=".3"/>` : '')});
    }
    /* Boden mit Bodenluken (Tank, Stauraum) und Lenzrinne */
    const luke = (u0, v0, v1) => { const z = BODEN + .03, q = [[-u0, v0, z], [u0, v0, z], [u0, v1, z], [-u0, v1, z]];
      return c.flaeche(q, F('deck'), [0, 0, 1]) + c.zug(q.map(([u, v]) => [u * .86, (v0 + v1) / 2 + (v - (v0 + v1) / 2) * .86, z + .01]), 'rgba(60,40,20,.3)', .2, true) + c.scheibe([0, v1 - .9, z + .02], [1, 0, 0], [0, 1, 0], .45, MET, 10); };
    const boden = c.deckel(BODENRING, F('deck')) + luke(3.4, 17.4, 25.2) + luke(2.6, -18.4, -13.6)
      + c.zug([[-bIv(32) * .92, 32, BODEN + .02], [bIv(32) * .92, 32, BODEN + .02]], 'rgba(60,40,20,.25)', .35);

    /* ===== 2. Bugdeck mit Ankerkasten oder Sonnenliege ===== */
    {
      const st = [-35.5, -33, -29.5, -25, -21.3], ring = z => spiegeln(st.map(v => [bIv(v) * .97, v, z]));
      let s = c.loft(ring(BODEN), ring(BUGDECK), F('innen')) + c.deckel(ring(BUGDECK), F('deck'));
      const luke = (u0, v0, v1) => { const z = BUGDECK + .05, q = [[-u0, v0, z], [u0, v0, z], [u0, v1, z], [-u0, v1, z]];
        return c.flaeche(q, F('innen'), [0, 0, 1]) + c.zug(q.map(([u, v]) => [u * .82, lerp(v0, v1, .5) + (v - lerp(v0, v1, .5)) * .8, z + .02]), 'rgba(60,40,20,.35)', .2, true)
          + c.box(-u0 * .6 - .5, -u0 * .6 + .5, v0 + .1, v0 + .7, z, z + .3, MET) + c.box(u0 * .6 - .5, u0 * .6 + .5, v0 + .1, v0 + .7, z, z + .3, MET)
          + c.scheibe([0, v1 - 1.1, z + .04], [1, 0, 0], [0, 1, 0], .6, MET); };
      if (up.bug === 'liege') {
        s += luke(2.4, -33.6, -29.9);
        const vs = [-29.6, -25, -21.7], w = vs.map(v => bIv(v) * .93 - .3);
        const kr = z => [[-w[0], vs[0], z], [w[0], vs[0], z], [w[1], vs[1], z], [w[2], vs[2], z], [-w[2], vs[2], z], [-w[1], vs[1], z]];
        s += c.loft(kr(BUGDECK), kr(BUGDECK + 1.7), F('polster')) + c.deckel(kr(BUGDECK + 1.7), F('polster'));
        const zt = BUGDECK + 1.72;
        s += c.zug([[0, vs[0] + .2, zt], [0, vs[2] - .2, zt]], 'rgba(60,40,20,.4)', .2) + c.zug([[-w[1] + .4, -25.4, zt], [w[1] - .4, -25.4, zt]], 'rgba(60,40,20,.4)', .2);
        for (const [u, v] of [[-3, -27.6], [3, -27.6], [-4.2, -23.4], [4.2, -23.4]]) s += c.scheibe([u, v, zt + .01], [1, 0, 0], [0, 1, 0], .22, 'rgba(60,40,20,.45)', 8);
        for (const sd of [-1, 1]) s += c.rohr([sd * (w[2] - 1), -22.6, zt + .65], [sd * .7, -22.6, zt + .65], .7, F('polster'));
      } else s += luke(3.4, -31.6, -23.6);
      rein([0, -27, 6], s);
    }

    /* ===== 3. Mittelkonsole mit Sitz davor, Scheibe, Armaturen, Steuerrad ===== */
    const KZ = 15;
    {
      const kU = [[-5.5, -8], [5.5, -8], [5.5, 4.5], [-5.5, 4.5]].map(([u, v]) => [u, v, BODEN]);
      const kO = [[-5.2, -6], [5.2, -6], [5.2, 4.5], [-5.2, 4.5]].map(([u, v]) => [u, v, KZ]);
      const deko = (a, e, o2, d, n) => {
        const P = (k, h) => c.mix(c.mix(a, e, k), c.mix(d, o2, k), h);
        if (n[1] < -.5) return c.zug([P(.22, .1), P(.78, .1), P(.78, .78), P(.22, .78)], 'rgba(60,40,20,.5)', .22, true) + c.linie(P(.7, .44), P(.7, .54), MET, .35);
        if (Math.abs(n[0]) > .5) { const m = P(.42, .66).map((x, i) => i === 0 ? x + Math.sign(n[0]) * .08 : x);
          return c.scheibe(m, [0, 1, 0], [0, 0, 1], 1.15, MET) + c.scheibe(m.map((x, i) => i === 0 ? x + Math.sign(n[0]) * .06 : x), [0, 1, 0], [0, 0, 1], .8, F('fenster'))
            + [.2, .32].map(h => c.linie(P(.72, h), P(.88, h), 'rgba(40,30,20,.55)', .3)).join(''); }
        if (n[1] > .5) return [[.62, .8], [.8, .8]].map(([k, h]) => { const m = P(k, h).map((x, i) => i === 1 ? x + .05 : x); return c.scheibe(m, [1, 0, 0], [0, 0, 1], .72, '#26292d') + c.scheibe(m.map((x, i) => i === 1 ? x + .03 : x), [1, 0, 0], [0, 0, 1], .52, '#f4efe2') + c.linie(m.map((x, i) => i === 1 ? x + .06 : x), [m[0] + .35, m[1] + .06, m[2] + .2], '#c0392b', .14); }).join('')
          + [.58, .66, .74, .82].map(k => { const m = P(k, .62); return c.box(m[0] - .25, m[0] + .25, m[1], m[1] + .15, m[2] - .3, m[2] + .3, '#26292d'); }).join('');
        return '';
      };
      const band = (a, e, o2, d) => { const P = (k, h) => c.mix(c.mix(a, e, k), c.mix(d, o2, k), h); return `<path d="${BK.pfad([P(0, .84), P(1, .84), P(1, .9), P(0, .9)].map(p => c.Pw(...p)))}" fill="${F('streifen')}"/>`; };
      const koerper = c.loft(kU, kO, F('innen'), (a, e, o2, d, n) => band(a, e, o2, d) + deko(a, e, o2, d, n)) + c.deckel(kO, F('innen'));
      const brett = c.deckel([[-4.7, -2.3], [4.7, -2.3], [4.7, 4.1], [-4.7, 4.1]].map(([u, v]) => [u, v, KZ + .05]), DUN);
      /* Windschutzscheibe (getönt) mit Haltegriff aus Edelstahl */
      const zg = KZ + 5.4, gF = [[-5.3, -2.6, KZ], [5.3, -2.6, KZ], [4.5, .4, zg], [-4.5, .4, zg]];
      let glas = c.flaeche(gF, F('fenster'), [0, -.87, .5], ' opacity=".5"');
      for (const sd of [-1, 1]) glas += c.flaeche([[sd * 5.3, -2.6, KZ], [sd * 4.5, .4, zg], [sd * 5.1, 2.9, KZ]], F('fenster'), [sd, 0, .25], ' opacity=".45"');
      { const g1 = c.Pw(...c.mix(gF[0], gF[3], .25)), g2 = c.Pw(...c.mix(gF[1], gF[2], .7)), g3 = c.Pw(...c.mix(gF[0], gF[3], .55)), g4 = c.Pw(...c.mix(gF[1], gF[2], .95));
        glas += `<path d="M${r1(c.mix(g1, g2, .3)[0])} ${r1(c.mix(g1, g2, .3)[1])}L${r1(c.mix(g1, g2, .5)[0])} ${r1(c.mix(g1, g2, .5)[1])}M${r1(c.mix(g3, g4, .32)[0])} ${r1(c.mix(g3, g4, .32)[1])}L${r1(c.mix(g3, g4, .42)[0])} ${r1(c.mix(g3, g4, .42)[1])}" stroke="#fff" stroke-width="${r1(.5 * g1[3])}" stroke-linecap="round" opacity=".7"/>`; }
      glas += rohrZug([[-5.1, 2.9, KZ + .1], [-4.5, .4, zg + .2], [4.5, .4, zg + .2], [5.1, 2.9, KZ + .1]], .2, MET);
      /* Kompass, Plotter, Gashebel */
      let instr = '';
      const kompass = (u, v) => zyl(u, v, KZ + .05, KZ + .9, .85, '#26292d') + c.scheibe([u, v, KZ + 1.05], [1, 0, 0], [0, 1, 0], .62, '#dfe9ee') + c.linie([u, v - .45, KZ + 1.1], [u, v + .2, KZ + 1.1], '#c0392b', .14);
      const schirm = (u0, w, h) => {
        const v0 = 3, z0 = KZ + .5, a2 = [0, -.36, .93], n = [0, .93, .36];
        const P = (x, y, aus = 0) => [u0 + x, v0 + a2[1] * y + n[1] * aus, z0 + a2[2] * y + n[2] * aus];
        let s = c.box(u0 - .5, u0 + .5, v0 - .2, v0 + .6, KZ, z0 + .3, '#26292d') + c.flaeche([P(-w / 2, 0), P(w / 2, 0), P(w / 2, h), P(-w / 2, h)], '#26292d', n);
        if (c.zuUns(n)) { const m = .28, I = (x, y) => P(x, y, .06);
          s += c.flaeche([I(-w / 2 + m, m), I(w / 2 - m, m), I(w / 2 - m, h - m), I(-w / 2 + m, h - m)], '#5d9cc0', null);
          const kueste = [I(-w / 2 + m, h * .66), I(-w * .12, h * .52), I(w * .08, h * .74), I(w / 2 - m, h * .58)];
          s += c.flaeche([...kueste, I(w / 2 - m, h - m), I(-w / 2 + m, h - m)], '#e9d38a', null) + c.zug([I(-w * .28, h * .2), I(-w * .05, h * .36), I(w * .2, h * .3)], '#f4efe2', .16);
          s += c.flaeche([I(-w * .3, h * .16), I(-w * .22, h * .2), I(-w * .3, h * .28)], '#c0392b', null); }
        return s; };
      if (up.elektronik === 'kompass') instr += kompass(0, 1.4);
      else if (up.elektronik === 'plotter') instr += kompass(-3.3, 1.2) + schirm(1, 4.4, 2.9);
      else instr += kompass(0, -.6) + schirm(-2.35, 4.4, 3) + schirm(2.35, 4.4, 3);
      const hebel = up.motor === 'zwei' ? [3.5, 4.3] : [3.9];
      instr += c.box(2.9, 4.8, 2.4, 4.2, KZ, KZ + .8, '#26292d') + hebel.map(u => c.rohr([u, 3, KZ + .8], [u, 4.6, KZ + 2.6], .14, MET) + c.box(u - .3, u + .3, 4.4, 4.9, KZ + 2.4, KZ + 2.9, '#26292d')).join('');
      rein([0, -1, 9], koerper + brett + (vonAchtern ? glas + instr : instr + glas));
      /* Griffe an den Konsolenseiten */
      for (const sd of [-1, 1]) rein([sd * 5.8, -1, 12], rohrZug([[sd * 5.4, -5.2, 12.2], [sd * 6, -4.7, 12.6], [sd * 6, 3.2, 12.6], [sd * 5.4, 3.7, 12.2]], .2, MET));
      /* Funkantenne (Zwei Plotter und Funk) */
      if (up.elektronik === 'zwei') rein([-4.6, 4, 22], c.rohr([-4.6, 4, KZ], [-4.6, 4, KZ + 1.2], .35, '#26292d') + c.rohr([-4.6, 4, KZ + 1.2], [-5.2, 5.6, KZ + 17], .12, '#f4efe2'));
      /* Steuerrad an der Rückwand, nach achtern-oben geneigt */
      const rm = [-2, 5.8, 12.2], a1 = [1, 0, 0], a2 = [0, -.55, .84];
      const kranz = c.ring(rm, a1, a2, 2.15, 20);
      let rad = c.rohr([-2, 4.5, 11.5], rm, .3, '#26292d') + c.zug(kranz, '#26292d', .62, true) + c.zug(kranz, '#565b61', .25, true);
      for (let i = 0; i < 3; i++) { const w = i * Math.PI * 2 / 3 + .5; rad += c.linie(rm, [rm[0] + (a1[0] * Math.cos(w) + a2[0] * Math.sin(w)) * 2.1, rm[1] + a2[1] * Math.sin(w) * 2.1, rm[2] + a2[2] * Math.sin(w) * 2.1], MET, .22); }
      rad += c.scheibe(rm, a1, a2, .5, MET);
      rein([-2, 6.4, 12.2], rad);
      /* Sitz vor der Konsole (Kühlbox mit Polster und Lehne) */
      let sitz = c.box(-4.2, 4.2, -11.4, -8, BODEN, BANK, F('innen')) + c.box(-4.3, 4.3, -11.5, -8.1, BANK, BANK + 1.1, F('polster'));
      const lr = (z, v0, v1) => [[-4, v0, z], [4, v0, z], [4, v1, z], [-4, v1, z]];
      sitz += c.loft(lr(BANK + 1.2, -9.2, -8.2), lr(13, -7.4, -6.4), F('polster')) + c.flaeche(lr(13, -7.4, -6.4), F('polster'), [0, -.3, .95]);
      rein([0, -9.8, 7], sitz);
    }

    /* ===== 4. Anlehnsitz, Sitzbank achtern ===== */
    {
      let s = c.box(-4.1, 4.1, 10.8, 14.6, BODEN, 10.4, F('innen')) + c.box(-4.5, 4.5, 10.6, 14.4, 10.4, 11.6, F('polster')) + c.box(-4.5, 4.5, 14.4, 15.4, 11.2, 15.6, F('polster'));
      s += c.zug([[-3, 10.78, 5.2], [3, 10.78, 5.2], [3, 10.78, 8.4], [-3, 10.78, 8.4]], 'rgba(60,40,20,.45)', .2, true) + c.rohr([-3.6, 10, 5], [3.6, 10, 5], .22, MET);
      rein([0, 12.6, 9], s);
      const vb = 33.2, w = Math.min(bIv(vb), bIv(39.3)) * .93;
      let bank = c.box(-w, w, vb, 39.2, BODEN, BANK, F('innen')) + c.box(-w + .2, w - .2, vb - .1, 38.4, BANK, BANK + 1.1, F('polster')) + c.box(-w + .4, w - .4, 38.2, 39.2, BANK + 1.1, 9.8, F('polster'));
      bank += c.zug([[0, vb - .1, BANK + 1.12], [0, 38.4, BANK + 1.12]], 'rgba(60,40,20,.4)', .2);
      rein([0, 36.2, 6], bank);
    }

    /* ===== 5. Sonnendach: Bimini oder T-Top mit Lampen ===== */
    if (up.dach === 'ttop') {
      const Z = 27.2;
      for (const [sd, vb, vt] of [[-1, -2.2, -3.4], [1, -2.2, -3.4], [-1, 7, 10.4], [1, 7, 10.4]]) rein([sd * 6.8, (vb + vt) / 2, 15], c.rohr([sd * 6.2, vb, BODEN], [sd * 7.4, vt, Z], .34, MET));
      for (const sd of [-1, 1]) rein([sd * 7, 3.5, 20], c.rohr([sd * 6.9, -2.9, 20.5], [sd * 6.9, 9.2, 20.5], .26, MET));
      let dach = c.box(-8.6, 8.6, -5.2, 12.8, Z, Z + 1, F('dach'));
      dach += c.box(-3.2, 3.2, -4.7, -3.7, Z + 1, Z + 1.7, '#26292d');
      if (vonVorn) { for (const u of [-2.1, 0, 2.1]) dach += c.scheibe([u, -4.75, Z + 1.35], [1, 0, 0], [0, 0, 1], .3, '#fff6c8', 10);
        for (const sd of [-1, 1]) dach += c.scheibe([sd * 5.6, -5.3, Z + .5], [1, 0, 0], [0, 0, 1], .85, '#26292d') + c.scheibe([sd * 5.6, -5.35, Z + .5], [1, 0, 0], [0, 0, 1], .6, '#fff3b0'); }
      for (const sd of [-1, 1]) dach += c.rohr([sd * 7.8, 12, Z + 1], [sd * 8.4, 13.6, Z + 12], .13, '#f4efe2');
      dach += c.zug([[-8.62, -5.22, Z + .45], [8.62, -5.22, Z + .45], [8.62, 12.82, Z + .45], [-8.62, 12.82, Z + .45]], 'rgba(255,255,255,.55)', .18, true);
      rein([0, 3.8, Z + .6], dach);
      rein([0, -3.2, Z - 1], c.box(-3.4, 3.4, -4.6, -1.8, Z - 2, Z, '#26292d') + (vonAchtern ? c.scheibe([-1.8, -1.75, Z - 1], [1, 0, 0], [0, 0, 1], .55, '#4a4f55') + c.scheibe([1.8, -1.75, Z - 1], [1, 0, 0], [0, 0, 1], .55, '#4a4f55') : ''));
    } else if (up.dach === 'bimini') {
      const Zb = 25.4, uB = 11.2, v0 = -2.6, v1 = 13, zb = u => Zb - .018 * u * u;
      const us = Array.from({length: 9}, (_, i) => -uB + i * uB / 4);
      const tuch = [...us.map(u => [u, v0, zb(u)]), ...us.slice().reverse().map(u => [u, v1, zb(u) - .4])];
      let s = c.flaeche(tuch, F('dach'), [0, 0, 1]) + c.flaeche([...us.map(u => [u, v0, zb(u)]), ...us.slice().reverse().map(u => [u, v0 - .1, zb(u) - 1])], F('dach'), [0, -1, 0]);
      for (const v of [3.2, 8.6]) s += c.zug(us.map(u => [u, v, zb(u) - .2 * (v - v0) / (v1 - v0) + .03]), 'rgba(20,20,20,.25)', .25);
      rein([0, 5, Zb], s);
      for (const sd of [-1, 1]) {
        rein([sd * 12.6, 1, 18], c.rohr([sd * uB, v0 + 1.4, zb(uB) - .1], [sd * kante(3.5), 3.5, SPRUNG(3.5)], .26, MET));
        rein([sd * 12.6, 15, 18], c.rohr([sd * uB, v1 - 1.4, zb(uB) - .4], [sd * kante(17), 17, SPRUNG(17)], .26, MET));
        rein([sd * 12, 22, 16], c.linie([sd * uB * .85, v1, zb(uB * .85) - .4], [sd * kante(30), 30, SPRUNG(30)], '#3b3f44', .16));
      }
    }

    /* ===== 6. Ausbau: Wakeboard-Bügel oder Angler ===== */
    if (up.ausbau === 'wake') {
      const Zw = 25.8, vw = 27.4;
      for (const sd of [-1, 1]) {
        rein([sd * 11, vw, 18], c.rohr([sd * kante(26.4), 26.4, SPRUNG(26.4)], [sd * 8, vw, Zw], .55, MET) + c.rohr([sd * kante(31.6), 31.6, SPRUNG(31.6)], [sd * 9.6, vw + .4, Zw - 2.2], .4, MET));
      }
      let s = c.rohr([-8, vw, Zw], [8, vw, Zw], .55, MET) + c.box(-1.1, 1.1, vw - .5, vw + .5, Zw - .2, Zw + .7, '#26292d') + c.scheibe([0, vw + .6, Zw + .25], [1, 0, 0], [0, 0, 1], .4, MET);
      rein([0, vw, Zw], s);
      /* Wakeboard im Halter am Steuerbord-Bein */
      const bu = 11.6, bv0 = 26.2, bv1 = 29.4, bz0 = 13.6, bz1 = 24.4, brett = [];
      for (let i = 0; i <= 16; i++) { const w = i / 16 * Math.PI * 2, cs = Math.cos(w), sn = Math.sin(w); brett.push([bu, lerp(bv0, bv1, .5) + (bv1 - bv0) / 2 * Math.sign(cs) * Math.pow(Math.abs(cs), .45), lerp(bz0, bz1, .5) + (bz1 - bz0) / 2 * Math.sign(sn) * Math.pow(Math.abs(sn), .35)]); }
      rein([bu, 27.8, 19], c.flaeche(brett, F('streifen'), null) + c.zug([[bu + .05, 27.8, bz0 + 1.2], [bu + .05, 27.8, bz1 - 1.2]], F('unterwasser'), .5) + c.box(bu - .6, bu + .2, 26, 29.6, 20.6, 21.1, '#26292d'));
    }
    const halter = up.ausbau === 'angel' ? [[1, 23.5], [1, 31], [-1, 23.5], [-1, 31]] : [];
    for (const [sd, v] of halter) {
      const u = sd * kante(v), z = SPRUNG(v);
      kDeko.push({s: sd, v, svg: c.scheibe([u, v, z + .03], [1, 0, 0], [0, 1, 0], .5, '#26292d', 10)});
      rein([u * 1.15, v + 4, z + 8], c.rohr([u, v, z], [u * 1.3, v + 7.5, z + 16], .12, '#2a2a2a') + c.rohr([u, v, z + .2], [u * 1.06, v + 1.4, z + 3.2], .28, '#c9a26a') + c.scheibe([u * 1.08 + sd * .4, v + 1.9, z + 4], [0, 1, 0], [0, 0, 1], .6, MET, 10));
    }
    if (up.ausbau === 'angel') {
      let s = c.rohr([-4.2, 15.6, 15.2], [4.2, 15.6, 15.2], .25, MET);
      for (const u of [-3.6, -1.8, 0, 1.8, 3.6]) s += c.rohr([u, 15.6, 15.2], [u, 16.4, 17.4], .28, MET) + c.rohr([u, 16.2, 16.6], [u * 1.3, 21, 31], .1, '#2a2a2a') + c.rohr([u, 16.3, 17], [u * 1.02, 17.1, 19.2], .24, '#c9a26a');
      for (const sd of [-1, 1]) s += c.rohr([sd * 4.2, 15.4, 11.4], [sd * 4.2, 15.6, 15.2], .25, MET);
      rein([0, 16.4, 18], s);
    }

    /* ===== 7. Bugreling, Lampenmast, Schandeck (in Stücken, nach Tiefe sortiert) ===== */
    {
      const relZ = v => SPRUNG(v) + 4.2, stuetzen = [-22.5, -30, -36.6];
      const bahn = [...stuetzen.map(v => [kante(v), v]), [0, -40.2], ...stuetzen.slice().reverse().map(v => [-kante(v), v])].map(([u, v]) => [u, v, relZ(v)]);
      let s = rohrZug(bahn, .22, MET);
      for (const v of stuetzen) for (const sd of [-1, 1]) s += c.rohr([sd * kante(v), v, SPRUNG(v)], [sd * kante(v), v, relZ(v)], .18, MET);
      s += c.rohr([0, -39.6, SPRUNG(-39.6)], [0, -40.2, relZ(-40.2)], .18, MET);
      rein([0, -31, 17], s);
      /* Lampenmast mit Rundumlicht */
      rein([-12.6, 38.4, 18], c.rohr([-12.6, 38.4, SPRUNG(38.4)], [-12.6, 38.4, 23.6], .26, '#f4efe2') + zyl(-12.6, 38.4, 23.6, 24.4, .5, '#fff4d0') + c.scheibe([-12.6, 38.4, 24.7], [1, 0, 0], [0, 1, 0], .55, '#26292d'));
    }
    /* Klampen (Teil des Bootes) auf dem Schandeck */
    for (const pl of Object.values(this.plaetze)) if (pl.art === 'klampe') {
      const R = c.rahmen(pl);
      kDeko.push({s: Math.abs(pl.u) < 1 ? 0 : Math.sign(pl.u), v: pl.v, svg: R.box(-1.5, 1.5, -.42, .42, 0, .28, '#7f878d') + R.box(-.9, -.5, -.26, .26, .28, .95, MET) + R.box(.5, .9, -.26, .26, .28, .95, MET) + R.box(-1.9, 1.9, -.3, .3, .95, 1.3, MET)});
    }
    {
      const kappe = (aussen, innenK, mitInnen) => { const A = aussen.map(p => c.Pw(...p)), I = innenK.map(p => c.Pw(...p)), fb = F('innen');
        return `<path d="${BK.pfad([...A, ...I.slice().reverse()])}" fill="${fb}" stroke="${fb}" stroke-width=".6" stroke-linejoin="round"/>`
          + (c.st.tinte ? `<path d="${lin(A)}" fill="none"${c.tin()}/>` + (mitInnen ? `<path d="${lin(I)}" fill="none"${c.tin()}/>` : '') : ''); };
      const S = [...new Set([...vI, ...vD.filter(v => v > -35.5 && v < 39.3)])].sort((a, e) => a - e);
      const stuecke = [[0, 4], [4, 6], [6, 8], [8, 10], [10, 12], [12, S.length - 1]];
      for (const sd of [1, -1]) for (const [i0, i1] of stuecke) {
        const vs = S.slice(i0, i1 + 1), A = vs.map(v => [sd * bDv(v), v, SPRUNG(v)]), I = vs.map(v => [sd * bIv(v), v, SPRUNG(v)]);
        const deko = kDeko.filter(k => k.s === sd && k.v >= vs[0] && k.v < vs[vs.length - 1]).map(k => k.svg).join('');
        rein(mitte([...A, ...I]), kappe(A, I, true) + deko);
      }
      /* Bugspitze und Spiegelkante */
      const vorn = DECK.filter(p => p[1] < -35.5), bugA = [[-bDv(-35.5), -35.5, SPRUNG(-35.5)], ...vorn.filter(p => p[0] < 0).reverse(), vorn[0], ...vorn.filter(p => p[0] > 0), [bDv(-35.5), -35.5, SPRUNG(-35.5)]];
      rein(mitte(bugA), kappe(bugA, [[0, -35.5, SPRUNG(-35.5)]], false) + kDeko.filter(k => k.s === 0 && k.v < 0).map(k => k.svg).join(''));
      const zS = SPRUNG(41), hA = [[bDv(39.3), 39.3, SPRUNG(39.3)], [14, 41, zS], [-14, 41, zS], [-bDv(39.3), 39.3, SPRUNG(39.3)]], hI = [[bIv(39.3), 39.3, SPRUNG(39.3)], [-bIv(39.3), 39.3, SPRUNG(39.3)]];
      rein(mitte([...hA, ...hI]), kappe(hA, hI, true));
    }
    function mitte(pts) { return [0, 1, 2].map(k => pts.reduce((a, p) => a + p[k], 0) / pts.length); }

    /* ===== 8. Heck: Motorbock, Badeplattform, Leiter, Außenborder ===== */
    const MOT = up.motor === 'zwei' ? [-5.2, 5.2] : [0], gr = up.motor !== 'klein', mw = gr ? 3.6 : 2.8;
    const pl0 = up.motor === 'zwei' ? 9.2 : mw + .8;
    amHeck([0, 42.2, 2], c.box(-pl0 + .2, pl0 - .2, 41, 43.4, uw ? -2.6 : -.6, 4.4, F('rumpf'), F('innen')));
    for (const sd of [-1, 1]) {
      const u0 = sd > 0 ? pl0 : -13.4, u1 = sd > 0 ? 13.4 : -pl0, teak = up.heck === 'teak';
      let s = c.box(u0, u1, 41, 46.8, 1.6, 3.6, F('innen'), teak ? F('holz') : F('deck'));
      if (teak) for (let k = 1; k < 6; k++) { const u = lerp(u0, u1, k / 6); s += c.zug([[u, 41.2, 3.62], [u, 46.6, 3.62]], '#5a3a1e', .14); }
      else s += c.zug([[lerp(u0, u1, .15), 46.2, 3.62], [lerp(u0, u1, .85), 46.2, 3.62]], 'rgba(60,40,20,.3)', .2);
      s += c.zug([[u0, 46.85, 2.6], [u1, 46.85, 2.6]], '#3b3f44', .45);
      amHeck([sd * 11, 44, 2.6], s);
    }
    if (up.heck !== 'platte') {
      const lu = -11.4, zu = uw ? -4.6 : -.4;
      let s = '';
      for (const d of [-.9, .9]) s += c.rohr([lu + d, 46.5, 3.6], [lu + d, 47.4, zu], .2, MET);
      for (const z of [1.4, -.8, -3]) if (z > zu) s += c.linie([lu - .9, 46.5 + (3.6 - z) / (3.6 - zu) * .9, z], [lu + .9, 46.5 + (3.6 - z) / (3.6 - zu) * .9, z], MET, .3);
      s += rohrZug([[lu - .9, 45.4, 3.6], [lu - .9, 46.2, 7.4], [lu + .9, 46.2, 7.4], [lu + .9, 45.4, 3.6]], .2, MET);
      amHeck([lu, 47, 2], s);
    }
    /* Außenborder: Haube (glatt), Mittelteil, Schaft; im Schnitt Antiventilationsplatte, Getriebe, Skeg und die Schraube HINTER dem Getriebe */
    const ps = up.motor === 'klein' ? '60' : '150';
    for (const u0 of MOT) {
      const v0 = 43.4, v1 = gr ? 51.4 : 49.6, z0 = 5.6, z1 = gr ? 15.6 : 12.8, vm = (v0 + v1) / 2, lv = (v1 - v0) / 2;
      const hr = (z, k, dv = 0) => Array.from({length: 16}, (_, i) => { const w = i / 16 * Math.PI * 2, cs = Math.cos(w), sn = Math.sin(w); return [u0 + mw * k * Math.sign(cs) * Math.pow(Math.abs(cs), .7), vm + dv + lv * k * Math.sign(sn) * Math.pow(Math.abs(sn), .7), z]; });
      const zm = z0 + (z1 - z0) * .55;
      let s = c.box(u0 - 2.2, u0 + 2.2, 42.9, 44.4, 3.4, 6.6, '#55595e') + c.box(u0 - 1.7, u0 + 1.7, 44.2, 47.8, 1.8, z0 + .2, '#4a4f55');
      s += c.rumpf(hr(z0, .74), hr(zm, 1), F('motor')) + c.rumpf(hr(zm, 1), hr(z1 - .7, .9, .3), F('motor'), {baender: [[.18, .42, F('streifen')]]}) + c.rumpf(hr(z1 - .7, .9, .3), hr(z1, .62, .5), F('motor')) + c.deckel(hr(z1, .62, .5), F('motor'));
      const zt = zm + (z1 - zm) * .3;
      for (const sd of [-1, 1]) if (sicht([sd, 0, 0]) < -.55) s += c.text([u0 + sd * mw * 1.02, vm, zt - .7], ps, 1.9, '#f4efe2', {sx: .9});
      if (sicht([0, 1, 0]) < -.55) s += c.text([u0, v1 + .05, zt - .7], ps, 1.9, '#f4efe2');
      s += c.rohr([u0, 45.8, 1.9], [u0, 45.8, uw ? -5.7 : -.9], 1.05, F('motor'));
      if (uw) {
        s += c.box(u0 - 2.5, u0 + 2.5, 44, 49.4, -3.95, -3.65, F('motor'))
          + c.rohr([u0, 44, -5.7], [u0, 48.5, -5.7], 1.15, F('motor')) + c.scheibe([u0, 43.9, -5.7], [1, 0, 0], [0, 0, 1], .9, '#3a3e44')
          + c.flaeche([[u0, 46.4, -6.6], [u0, 48.4, -6.6], [u0, 48.9, -8.7], [u0, 47.7, -8.7]], F('motor'), [1, 0, 0])
          + c.schraube({u: u0, v: 49.9, z: -5.7, r: gr ? 2.9 : 2.5, n: 3, dreh: b.fahrt ? c.t * 9 : .4});
      }
      amHeck([u0, 47.5, 8], s);
    }
    if (uw) {
      for (const sd of [-1, 1]) amHeck([sd * 9, 42, -2], c.box(sd > 0 ? 6.6 : -11.2, sd > 0 ? 11.2 : -6.6, 41, 43.6, -2.2, -1.9, '#4a4f55'));
      if (up.elektronik !== 'kompass') amHeck([-8.6, 41.6, -2.6], c.box(-9.4, -7.8, 41, 42.4, -3.1, -1.9, '#26292d'));
    }

    /* ===== 9. Anker in der Bugrolle (nur mit Ankerkasten) ===== */
    {
      const z = SPRUNG(-40);
      let s = c.box(-.65, .65, -43.2, -39.4, z - .2, z + .55, MET) + c.scheibe([0, -42.9, z + .7], [0, 1, 0], [0, 0, 1], .55, '#26292d');
      if (up.bug === 'anker') s += c.rohr([0, -38.4, z + .9], [0, -43.7, z + .7], .22, MET) + c.flaeche([[-1.2, -43.5, z + .4], [1.2, -43.5, z + .4], [0, -44.5, z - 2.4]], MET, [0, -1, 0]) + c.zug([[0, -38.4, z + .9], [0, -37.4, z + .4]], '#4a4f55', .35);
      c.teil([0, -42, z], s);
    }

    /* ===== Zusammensetzen: hinten, Wanne, Inneres, Rumpf ===== */
    c.rumpfTeil(sortiert(hinten));
    c.rumpfTeil(sortiert(wand) + boden);
    c.rumpfTeil(sortiert(innen));
    const W03 = hoehenRing(.3);
    c.rumpfTeil(c.rumpf(uw ? KIEL : hoehenRing(-1.2), W03, F('unterwasser')));
    c.rumpfTeil(c.rumpf(W03, KNICK, F('rumpf')));
    /* Spritzleisten am Unterwasserschiff (auf der Seite, die zu uns zeigt) */
    for (const sd of [-1, 1]) if (c.zuUns([sd * .55, 0, -.83])) for (const k of [.36, .68]) {
      const pts = vK.map((_, i) => [sd * lerp(bK[i], bC[i], k), lerp(vK[i], vC[i], k), lerp(zK[i], zC[i], k)]).slice(1).filter(p => uw || p[2] > -1.1);
      if (pts.length > 1) c.rumpfTeil(c.zug(pts, 'rgba(27,18,9,.3)', .3));
    }
    c.rumpfTeil(c.rumpf(KNICK, DECK, F('rumpf'), {baender: [[.44, .6, F('streifen')], [.65, .69, F('unterwasser')], [.92, 1, '#3b3f44']]}));
    /* Positionslaternen am Bug: Steuerbord grün, Backbord rot */
    for (const sd of [-1, 1]) if (c.zuUns([sd, -.45, .3])) {
      const m = [sd * 5.4, -35, 12.6], a1 = [sd * .65, .76, 0], aus = [sd * .76, -.65, 0];
      c.rumpfTeil(c.scheibe(m, a1, [0, 0, 1], 1, '#26292d', 10) + c.scheibe(m.map((x, i) => x + aus[i] * .12), a1, [0, 0, 1], .7, sd > 0 ? '#3fae5a' : '#d8433a', 10));
    }
    /* Name und Heimathafen am Spiegel, links und rechts vom Motor */
    if (vonAchtern) {
      const p0 = c.Pw(0, 41.05, 6.8), pl = c.Pw(-1, 41.05, 6.8), pr = c.Pw(1, 41.05, 6.8), sx = Math.abs(pr[0] - pl[0]) / (2 * p0[3]);
      if (sx > .35) {
        const nm = ((window.BOOT && BOOT.name && BOOT.name()) || 'FRIEDA').toUpperCase(), n2 = Math.ceil(nm.length / 2), lk = pl[0] < pr[0];
        const gap = (up.motor === 'zwei' ? 8.6 : mw) + .7, gN = up.motor === 'zwei' ? 2.1 : 2.6;
        const t = (u, z, txt, g, fb, links) => c.text([u, 41.05, z], txt, g, fb, {sx, anker: links === lk ? 'end' : 'start'});
        c.rumpfTeil(t(-gap, 6.4, nm.slice(0, n2), gN, F('streifen'), true) + t(gap, 6.4, nm.slice(n2), gN, F('streifen'), false)
          + t(-gap, 4.6, 'KUTTERS-', 1.15, F('unterwasser'), true) + t(gap, 4.6, 'HAVEN', 1.15, F('unterwasser'), false));
      }
    }
  }
});
})();
