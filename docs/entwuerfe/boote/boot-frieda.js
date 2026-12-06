/* ==========================================================================
   Boots-Baukasten: Frieda wie heute (Vergleich und Vorlage für neue Boote)
   Kleiner Motorkreuzer, 8 m, Kajüte mittschiffs, Cockpit achtern, Außenborder mit Pinne.
   Vereinfachte Fassung von raum.js boot(); zeigt, wie ein Boot im Baukasten aufgebaut wird:
   1. Maße und Plätze festlegen  2. bauen(): Rumpf (rumpfTeil), Aufbauten und Upgrades (teil)  3. Plätze für Dinge anbieten
   ========================================================================== */
(() => {
'use strict';
const SB = [[0, -50], [6, -44], [11, -36], [15, -26], [17.5, -14], [18.8, -2], [19, 10], [18.8, 22], [18.3, 34], [18, 46], [14, 50]];
const RING = [...SB, ...SB.slice(1).reverse().map(([x, y]) => [-x, y])].slice(0, -1);
const SPRUNG = v => 12.5 + 6 * Math.pow(Math.max(0, (-v - 8) / 42), 1.6);
const KAB = {v0: -4, v1: 20, u: 11, z1: 27};
const deckZ = (u, v) => (v > 21 && v < 47 && Math.abs(u) < 13) ? SPRUNG(v) - 4.5 : SPRUNG(v);

BOOTKERN.neuesBoot({
  id: 'frieda', name: 'Frieda (heute)', untertitel: 'Kleiner Motorkreuzer, 8 m, Außenborder', laenge: 100, breite: 38,
  farben: {rumpf: '#fbf8f2', streifen: '#c0392b', unterwasser: '#1f3b63', deck: '#e9dcc0', dach: '#cfd6db', holz: '#a9754b', dunkel: '#3b3f44', fenster: '#7fa6c2'},
  farbNamen: {rumpf: 'Rumpf', streifen: 'Streifen', unterwasser: 'Unterwasser', deck: 'Deck', dach: 'Dach'},
  upgrades: {
    motor: {name: 'Motor', wahl: {klein: 'Außenborder 15 PS', gross: 'Außenborder 40 PS'}, std: 'klein'},
    verdeck: {name: 'Verdeck', wahl: {ohne: 'Ohne', bimini: 'Bimini'}, std: 'ohne'}
  },
  wasserlinie: RING.map(([u, v]) => [u * .9, v * .97]),
  plaetze: {
    vordeck: {art: 'vordeck', name: 'Vordeck', u: 0, v: -34, z: SPRUNG(-34), w: 12, d: 8},
    dach: {art: 'dach', name: 'Kajütdach', u: 0, v: 9, z: KAB.z1 + 1.6, w: 18, d: 14},
    mast: {art: 'mast', name: 'Mast', u: 0, v: 12, z: KAB.z1 + 21},
    cockpit: {art: 'cockpit', name: 'Cockpit', u: 6, v: 36, z: SPRUNG(36) - 4.5, w: 8, d: 8},
    relingSb: {art: 'reling', name: 'Reling Steuerbord', u: 17.6, v: 10, z: SPRUNG(10) + 5.5, dreh: -Math.PI / 2, w: 26},
    relingBb: {art: 'reling', name: 'Reling Backbord', u: -17.6, v: 10, z: SPRUNG(10) + 5.5, dreh: Math.PI / 2, w: 26},
    wandSb: {art: 'wand', name: 'Bordwand Steuerbord', u: 19, v: 0, z: SPRUNG(0) - 3, dreh: -Math.PI / 2, w: 30},
    spiegel: {art: 'spiegel', name: 'Spiegel', u: 10, v: 50.3, z: 6, dreh: 0, w: 8},
    heck: {art: 'heck', name: 'Heckkorb', u: 0, v: 49, z: SPRUNG(49) + 5.5, dreh: 0, w: 22},
    klampeVorn: {art: 'klampe', name: 'Klampe vorn', u: 8, v: -40, z: SPRUNG(-40) + .6, dreh: .5},
    klampeHinten: {art: 'klampe', name: 'Klampe achtern', u: 14, v: 46, z: SPRUNG(46) + .6, dreh: 1.2}
  },
  crew: {steuer: {u: -7, v: 41, z: SPRUNG(41) - 4.5, pose: 'pinne'}, cockpit: {u: 6, v: 32, z: SPRUNG(32) - 4.5}, vorschiff: {u: 0, v: -33, z: SPRUNG(-33)}},
  deckZ,
  bauen(c, b) {
    const up = Object.assign({motor: 'klein', verdeck: 'ohne'}, b.upgrades);
    /* 1. Unterwasserschiff (nur im Schnitt): Kiel, Skeg */
    if (b.unterwasser) {
      const wl = RING.map(([u, v]) => [u * .9, v * .97, -.5]), kiel = RING.map(([u, v]) => [u * .34, v * .8 + 6, -9]);
      c.rumpfTeil(c.rumpf(kiel, wl, c.F('unterwasser')));
      const sk = [[-1.2, 20], [1.2, 20], [1.2, 44], [-1.2, 44]];
      c.rumpfTeil(c.loft(sk.map(([u, v]) => [u, v, -13]), sk.map(([u, v]) => [u, v, -8]), c.F('unterwasser')));
    }
    /* 2. Rumpf von der Wasserlinie zum Deck, mit Wasserpass, Zierstreifen und Scheuerleiste */
    const ru = RING.map(([u, v]) => [u * .9, v * .97, b.unterwasser ? -.5 : -5]), ro = RING.map(([u, v]) => [u, v, SPRUNG(v)]);
    c.rumpfTeil(c.rumpf(ru, ro, c.F('rumpf'), {baender: [[0, .07, c.F('unterwasser')], [.72, .84, c.F('streifen')], [.93, 1, '#6b4426']]}));
    c.rumpfTeil(c.deckel(ro, c.F('deck')));
    /* Cockpit: Boden und Bänke */
    const ck = [[-13, 22], [13, 22], [13, 45], [-13, 45]];
    c.rumpfTeil(c.deckel(ck.map(([u, v]) => [u, v, SPRUNG(v) - 4.5]), '#b88a5f'));
    for (const sd of [-1, 1]) c.rumpfTeil(c.deckel([[sd * 13, 26], [sd * 8.5, 26], [sd * 8.5, 44], [sd * 13, 44]].map(([u, v]) => [u, v, SPRUNG(v) - 2]), c.F('holz')));
    /* 3. Kajüte mit Bullaugen */
    const kU = [[-KAB.u, KAB.v0], [KAB.u, KAB.v0], [KAB.u, KAB.v1], [-KAB.u, KAB.v1]].map(([u, v]) => [u, v, SPRUNG(v)]);
    const kO = [[-KAB.u, KAB.v0 + 3], [KAB.u, KAB.v0 + 3], [KAB.u, KAB.v1], [-KAB.u, KAB.v1]].map(([u, v]) => [u * .96, v, KAB.z1]);
    const bull = (a, e, o2, d, n) => { if (Math.abs(n[1]) > .5) return ''; return [.25, .5, .75].map(k => { const m = c.mix(c.mix(a, e, k), c.mix(d, o2, k), .55); return c.scheibe(m, [0, 1, 0], [0, 0, 1], 3.2, '#c9a24a') + c.scheibe(m.map((x, i) => i === 0 ? x + Math.sign(n[0]) * .1 : x), [0, 1, 0], [0, 0, 1], 2.3, c.F('fenster')); }).join(''); };
    c.teil([0, 8, 14], c.loft(kU, kO, c.F('rumpf'), bull) + c.box(-12.5, 12.5, KAB.v0 + 2, KAB.v1 + 1.5, KAB.z1, KAB.z1 + 1.6, c.F('dach')));
    c.teil([0, 12, 40], c.rohr([0, 12, KAB.z1 + 1.6], [0, 12, KAB.z1 + 21], .45, c.F('dunkel')));
    /* 4. Außenborder: Kopf, Schaft, Getriebe und Schraube hinter dem Getriebe (A125) */
    const gross = up.motor === 'gross', mw = gross ? 5 : 4, mh = gross ? 17 : 15;
    c.teil([0, 54, 8], c.box(-mw, mw, 50, 57.5, 4, mh, c.F('dunkel')) + c.box(-mw + .4, mw - .4, 50.5, 57, mh * .62, mh * .7, '#c0392b'));
    const zG = b.unterwasser ? -11 : -3;
    c.teil([0, 53.5, 0], c.rohr([0, 53.5, 4], [0, 53.5, zG], 1.1, c.F('dunkel')));
    if (b.unterwasser) {
      c.teil([0, 53.5, -8], c.box(-3, 3, 50.5, 57, -7.6, -7.1, c.F('dunkel')));   /* Antiventilationsplatte */
      c.teil([0, 54, zG], c.rohr([0, 51, zG], [0, 56.4, zG], 1.5, c.F('dunkel')) + c.schraube({v: 57.6, z: zG, r: gross ? 4.2 : 3.6, dreh: (b.fahrt ? c.t * 9 : .4)}), 2);
    }
    /* Pinne */
    c.teil([-3, 46, 13], c.linie([0, 50.5, 13.2], [-5.6, 41.8, 12.4], c.F('holz'), 1.1));
    /* Bugkorb und Heckkorb */
    c.teil([0, -44, 18], c.zug([[-9, -36], [-4, -45], [0, -49], [4, -45], [9, -36]].map(([u, v]) => [u, v, SPRUNG(v) + 5]), c.F('metall') || '#8d969c', .9));
    c.teil([0, 46, 16], c.zug([[-15, 34], [-15.5, 46], [-11, 50], [11, 50], [15.5, 46], [15, 34]].map(([u, v]) => [u, v, SPRUNG(v) + 5.5]), '#8d969c', .9), -4);
    if (up.verdeck === 'bimini') c.teil([0, 35, 38], c.deckel([[-14, 25, 38], [14, 25, 38], [14, 45, 36], [-14, 45, 36]], '#2f6f8f', ' opacity=".9"'), -40);
  }
});
})();
