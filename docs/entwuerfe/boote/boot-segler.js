/* ==========================================================================
   Boots-Baukasten: Segler (Entwurf v5.97, Auftrag A127–A131)
   Kleine Fahrtensegelyacht, 8 m: flacher Kajütaufbau, Cockpit mit Pinne, Flossenkiel und Spatenruder, Mast mit Wanten,
   Vorstag und Achterstag, Baum mit Persenning; fährt auch unter Motor (Außenborder am Heckbügel oder Einbau-Diesel mit Saildrive).
   Für den SKS und die Wahl „Segeln oder Motor“. Leinen (Wanten, Stagen, Schoten, Fallen) als dünne Linien.
   Koordinaten wie im Kern: u quer (+ = Steuerbord), v längs (Bug bei v < 0), z hoch (0 = Wasserlinie). 1 Einheit ≈ 8 cm.
   ========================================================================== */
(() => {
'use strict';
const BK = window.BOOTKERN; if (!BK) return;
const norm = BK.norm, dot = BK.dot;
const sub = (a, e) => [a[0] - e[0], a[1] - e[1], a[2] - e[2]];
const add = (a, e, k = 1) => [a[0] + e[0] * k, a[1] + e[1] * k, a[2] + e[2] * k];
const kreuz = (a, e) => [a[1] * e[2] - a[2] * e[1], a[2] * e[0] - a[0] * e[2], a[0] * e[1] - a[1] * e[0]];

/* ---------- Maße ---------- */
/* Deckslinie Steuerbord (u, v): feiner Bug, größte Breite knapp hinter der Mitte, mittelbreiter Spiegel */
const SB = [[0, -50], [4.6, -45], [8.8, -38.5], [12.4, -30], [15, -20], [16.5, -9], [17, 2], [16.7, 13], [15.8, 24], [14.4, 34], [12.8, 42], [11.6, 47.5]];
const RING = [...SB, ...SB.slice(1).reverse().map(([u, v]) => [-u, v])];
/* Deckssprung: vorn deutlich höher, achtern ein wenig */
const SPRUNG = v => 9.6 + 4.2 * Math.pow(Math.max(0, (-v - 4) / 46), 1.6) + 1.2 * Math.pow(Math.max(0, (v - 10) / 38), 2);
/* halbe Decksbreite bei v */
const HB = v => { if (v <= SB[0][1]) return 0; for (let i = 1; i < SB.length; i++) if (v <= SB[i][1]) { const [u0, v0] = SB[i - 1], [u1, v1] = SB[i]; return u0 + (u1 - u0) * (v - v0) / (v1 - v0); } return SB[SB.length - 1][0]; };
/* Steven mit Überhang (Neigung .5), Spiegel nach achtern geneigt (.3): beide bleiben eben, egal in welcher Höhe */
const BUG = z => -50 + (SPRUNG(-50) - z) * .5, HECK = z => 47.5 - (SPRUNG(47.5) - z) * .3;
const uS = z => .88 + .12 * z / 9.6;
const ringAt = z => { const vb = BUG(z), vs = HECK(z); return RING.map(([u, v]) => [u * uS(z), vb + (v + 50) / 97.5 * (vs - vb), z]); };
/* Unterwasserschiff: flacher Rumpfboden, achtern und vorn ansteigend */
const BZ = v => -5.2 + (v > 16 ? 3.5 * Math.pow(Math.min(1, (v - 16) / 26), 1.4) : 0) + (v < -16 ? 3.4 * Math.pow(Math.min(1, (-v - 16) / 21), 1.2) : 0);
const boden = () => { const w = ringAt(-.5), vb = BUG(-.5), vs = HECK(-.5); return w.map(([u, v]) => { const vv = -37 + (v - vb) / (vs - vb) * 79; return [u * .3, vv, BZ(vv)]; }); };

/* Kajüte (flacher Aufbau) */
const KAB = [[-6, -23], [6, -23], [9.4, -16], [10.4, -6], [10.6, 13], [-10.6, 13], [-10.4, -6], [-9.4, -16]];
const RZ = 17.4, RZ2 = 17.9;
/* Cockpit: Süll, Bänke, Fußraum */
const CK = {u: 12.2, v0: 14, v1: 40.2, w: 7, wv0: 14.6, wv1: 39.6};
const bankZ = v => SPRUNG(v) - 1.3, bodenZ = v => SPRUNG(v) - 4.6, suellZ = v => SPRUNG(v) + 2.2;
/* Mast und Baum */
const MV = -11, MZ = 116.5, GZ = 26.5, BL = 41;
const STUETZEN = [-30, -16, -2, 12, 26];
const sU = v => HB(v) - .8;
const imPoly = (u, v, poly) => { let drin = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [ui, vi] = poly[i], [uj, vj] = poly[j]; if ((vi > v) !== (vj > v) && u < (uj - ui) * (v - vi) / (vj - vi) + ui) drin = !drin; } return drin; };
const deckZ = (u, v) => {
  if (Math.abs(u) < CK.w && v > CK.wv0 && v < CK.wv1) return bodenZ(v);
  if (Math.abs(u) < CK.u && v > CK.v0 && v < CK.v1) return bankZ(v);
  if (imPoly(u, v, KAB)) return RZ2;
  return SPRUNG(v);
};
const AB_U = -6.5;   /* Außenborder am Heckbügel, Backbordseite (das Ruder sitzt mittig) */

const DEF = BK.neuesBoot({
  id: 'segler', name: 'Segler', untertitel: 'Fahrtensegelyacht, 8 m, Segel und Motor (Außenborder oder Diesel)', laenge: 100, breite: 34,
  idee: 'Steht für den SKS: Segeln oder Motor, Leinen, Wind und Segelstellung, Kiel und Ruder unter Wasser.',
  farben: {rumpf: '#f3eee0', streifen: '#1f3b63', unterwasser: '#8e3b2f', deck: '#e4d6b6', dach: '#f6f1e4', persenning: '#2a6390',
    holz: '#a9754b', dunkel: '#3b3f44', metall: '#9aa3a9', mast: '#c4cace', segel: '#f8f3e6', fenster: '#35505e', bronze: '#c9a24a'},
  farbNamen: {rumpf: 'Rumpf', streifen: 'Streifen', unterwasser: 'Unterwasser', deck: 'Deck', dach: 'Kajütdach', persenning: 'Persenning und Sprayhood'},
  upgrades: {
    gross: {name: 'Großsegel', wahl: {persenning: 'Geborgen, Persenning', lazybag: 'Lazy Jacks und Lazybag', gesetzt: 'Gesetzt', reff: 'Gesetzt, 1. Reff'}, std: 'persenning'},
    vorsegel: {name: 'Vorsegel', wahl: {rollfock: 'Rollfock eingerollt', fock: 'Fock ausgerollt', genua: 'Genua ausgerollt'}, std: 'rollfock'},
    antrieb: {name: 'Antrieb', wahl: {aussenborder: 'Außenborder 6 PS', elektro: 'Elektro-Außenborder', diesel: 'Einbau-Diesel 15 PS, Saildrive'}, std: 'aussenborder'},
    verdeck: {name: 'Sprayhood', wahl: {ohne: 'Ohne', sprayhood: 'Sprayhood', bimini: 'Sprayhood und Bimini'}, std: 'ohne'},
    kiel: {name: 'Kiel', wahl: {flosse: 'Flossenkiel 1,55 m', kimm: 'Kimmkiel 1,05 m', bombe: 'Kurzkiel mit Bombe 1,25 m'}, std: 'flosse'},
    heckbuegel: {name: 'Heckbügel', wahl: {ohne: 'Ohne', wind: 'Windgenerator', solar: 'Solarpaneel', beide: 'Wind und Solar'}, std: 'ohne'}
  },
  wasserlinie: ringAt(0).map(([u, v]) => [u, v]),
  plaetze: {
    vordeck: {art: 'vordeck', name: 'Vordeck', u: 0, v: -36, z: SPRUNG(-36), dreh: 0, w: 8, d: 5},
    dachVorn: {art: 'dach', name: 'Kajütdach vor dem Mast', u: 0, v: -16.5, z: RZ2, dreh: 0, w: 8, d: 5},
    dach: {art: 'dach', name: 'Kajütdach', u: 0, v: -6, z: RZ2, dreh: 0, w: 10, d: 6},
    saling: {art: 'mast', name: 'Saling', u: 0, v: MV, z: 66, dreh: 0},
    masttop: {art: 'mast', name: 'Mastspitze', u: 0, v: MV, z: MZ + 1, dreh: 0},
    cockpit: {art: 'cockpit', name: 'Cockpitboden', u: 0, v: 21, z: bodenZ(21), dreh: 0, w: 7, d: 6},
    cockpitBank: {art: 'cockpit', name: 'Cockpitbank Steuerbord', u: 9.6, v: 25, z: bankZ(25), dreh: 0, w: 4.5, d: 8},
    relingSb: {art: 'reling', name: 'Reling Steuerbord', u: sU(-9), v: -9, z: SPRUNG(-9) + 6.4, dreh: -Math.PI / 2, w: 13},
    relingBb: {art: 'reling', name: 'Reling Backbord', u: -sU(-9), v: -9, z: SPRUNG(-9) + 6.4, dreh: Math.PI / 2, w: 13},
    wandSb: {art: 'wand', name: 'Bordwand Steuerbord', u: HB(4) * uS(6.6) + .1, v: 4, z: 6.6, dreh: -Math.PI / 2, w: 26},
    wandBb: {art: 'wand', name: 'Bordwand Backbord', u: -(HB(4) * uS(6.6) + .1), v: 4, z: 6.6, dreh: Math.PI / 2, w: 26},
    spiegel: {art: 'spiegel', name: 'Spiegel', u: 8.6, v: HECK(5) + .15, z: 5, dreh: 0, w: 5},
    heck: {art: 'heck', name: 'Heckkorb', u: 0, v: 46.6, z: SPRUNG(46.6) + 6.5, dreh: 0, w: 18},
    klampeBugSb: {art: 'klampe', name: 'Bugklampe Steuerbord', u: 3.4, v: -42.5, z: SPRUNG(-42.5) + .6, dreh: -Math.PI / 2},
    klampeBugBb: {art: 'klampe', name: 'Bugklampe Backbord', u: -3.4, v: -42.5, z: SPRUNG(-42.5) + .6, dreh: Math.PI / 2},
    klampeMitteSb: {art: 'klampe', name: 'Mittelklampe Steuerbord', u: HB(2) - 1.3, v: 2, z: SPRUNG(2) + .6, dreh: -Math.PI / 2},
    klampeMitteBb: {art: 'klampe', name: 'Mittelklampe Backbord', u: -(HB(2) - 1.3), v: 2, z: SPRUNG(2) + .6, dreh: Math.PI / 2},
    klampeHeckSb: {art: 'klampe', name: 'Heckklampe Steuerbord', u: HB(44.6) - 1.3, v: 44.6, z: SPRUNG(44.6) + .6, dreh: -Math.PI / 2},
    klampeHeckBb: {art: 'klampe', name: 'Heckklampe Backbord', u: -(HB(44.6) - 1.3), v: 44.6, z: SPRUNG(44.6) + .6, dreh: Math.PI / 2}
  },
  crew: {
    steuer: {u: -4.3, v: 31, z: bodenZ(31), pose: 'pinne'},
    cockpit: {u: 4, v: 21, z: bodenZ(21)},
    niedergang: {u: 0, v: 15.6, z: bodenZ(15.6)},
    mast: {u: 2.6, v: -7, z: RZ2},
    vorschiff: {u: 0, v: -37, z: SPRUNG(-37)}
  },
  deckZ,
  bauen(c, b) {
    const up = {}; for (const [g, u] of Object.entries(DEF.upgrades)) up[g] = (b.upgrades && b.upgrades[g]) || u.std;
    const F = c.F, uw = !!b.unterwasser, T = c.TINTE, tinte = c.st.tinte && !b.spiegel;
    const MET = F('metall'), MAST = F('mast'), HOLZ = F('holz'), PERS = F('persenning'), SEGEL = F('segel'), DUNKEL = F('dunkel');
    const TAU = '#f1ead6', ROT = '#c4553a', BLAU = '#3d6f99', STAG = '#4b5156';
    /* Tauwerk: helle Leine mit feiner Tuschekante, damit sie vor Himmel und Wasser sichtbar bleibt */
    const tau = (pts, farbe = TAU, w = .3) => (tinte ? c.zug(pts, T, w * 2) : '') + c.zug(pts, farbe, w);
    const draht = (pts, w = .32) => c.zug(pts, STAG, w);
    const lampe = (u, v, z, farbe, g = .5) => c.box(u - g, u + g, v - g, v + g, z, z + g * 1.8, farbe, farbe);
    const nachTiefe = arr => arr.sort((x, y) => y.t - x.t).map(o => o.s).join('');
    /* Innenwände einer Wanne (Cockpit): nur die Wände, die zu uns zeigen */
    const innen = (pts, zU, zO, farbe) => {
      const cu = pts.reduce((a, p) => a + p[0], 0) / pts.length, cv = pts.reduce((a, p) => a + p[1], 0) / pts.length, out = [];
      pts.forEach((a, i) => { const e = pts[(i + 1) % pts.length]; let n = norm([e[1] - a[1], -(e[0] - a[0]), 0]);
        if (n[0] * (cu - (a[0] + e[0]) / 2) + n[1] * (cv - (a[1] + e[1]) / 2) < 0) n = n.map(x => -x);
        if (!c.zuUns(n)) return;
        const q = [[a[0], a[1], zU(a[1])], [e[0], e[1], zU(e[1])], [e[0], e[1], zO(e[1])], [a[0], a[1], zO(a[1])]];
        out.push({t: q.reduce((s, p) => s + c.Pw(...p)[2], 0) / 4, s: c.flaeche(q, farbe, n)}); });
      return nachTiefe(out);
    };
    const auf = (pts, zf, farbe) => c.flaeche(pts.map(([u, v]) => [u, v, zf(v)]), farbe, [0, 0, 1]);
    /* Schale aus Querschnitten (Sprayhood, Bimini): außen Farbe mit Licht, innen dunkler, Vierecke nach Tiefe */
    const schale = (schnitte, farbe, fensterFn) => {
      const out = [];
      for (let s = 0; s < schnitte.length - 1; s++) { const A = schnitte[s], B = schnitte[s + 1];
        for (let i = 0; i < A.length - 1; i++) {
          const q = [A[i], A[i + 1], B[i + 1], B[i]], m = q.reduce((a, p) => add(a, p, .25), [0, 0, 0]), zb = Math.min(A[0][2], B[0][2]);
          let n = norm(kreuz(sub(q[1], q[0]), sub(q[3], q[0]))); if (dot(n, [m[0], 0, m[2] - zb]) < 0) n = n.map(x => -x);
          const fe = fensterFn && fensterFn(s, i), aussen = c.zuUns(n);
          out.push({t: c.Pw(...m)[2], s: c.flaeche(q, fe ? (aussen ? fe : '#2b3b44') : (aussen ? farbe : '#173a52'), aussen ? n : n.map(x => -x))});
        }
      }
      return nachTiefe(out);
    };
    const bogen = (v, bu, zb, zt, n = 9) => Array.from({length: n}, (_, i) => { const th = Math.PI * i / (n - 1); return [-Math.cos(th) * bu, v, zb + (zt - zb) * Math.pow(Math.sin(th), .55)]; });
    /* flache Fläche mit eigenem, sanftem Licht (Segel): Normale zeigt immer zu uns */
    const segelFlaeche = (pts, farbe, n0) => { let n = n0; if (!c.zuUns(n)) n = n.map(x => -x);
      const d = c.pfad(pts.map(p => c.Pw(...p))), sch = Math.round((1 - c.hell(c.R(n))) * 22) / 100;
      return `<path d="${d}" fill="${farbe}"${c.tin()}/>` + (sch > .02 ? `<path d="${d}" fill="#1b1209" opacity="${sch}"/>` : ''); };
    /* Profil (Kiel, Ruder): sechs Punkte, spitz vorn und hinten */
    const profil = (v0, v1, t, z, u = 0) => { const L = v1 - v0; return [[u, v0, z], [u + t, v0 + .25 * L, z], [u + t * .7, v0 + .7 * L, z], [u, v1, z], [u - t * .7, v0 + .7 * L, z], [u - t, v0 + .25 * L, z]]; };
    const flosse = (oben, unten, farbe) => c.rumpf(unten, oben, farbe);

    /* ===== 1. Unterwasserschiff im Schnitt: Kiel, Ruder, Saildrive ===== */
    if (uw) {
      const UWF = F('unterwasser');
      if (up.kiel === 'kimm') {
        for (const sd of [-1, 1]) {
          const o = profil(-8, 5, .75, -4.9, sd * 3.8).map(p => [p[0], p[1], p[2]]), un = profil(-5, 3.6, .55, -13.4, sd * 7.6);
          c.teil([sd * 6, -1, -9], flosse(o, un, UWF));
        }
        c.teil([0, 24, -6], flosse(profil(20, 30, .45, BZ(25) + .1), profil(24, 30, .35, -7.4), UWF));   /* kleiner Skeg vor dem Ruder */
      } else if (up.kiel === 'bombe') {
        c.teil([0, 0, -10], flosse(profil(-7, 7, .8, -5), profil(-3, 5.5, .6, -13.4), UWF)
          + c.rohr([0, -6.5, -14.4], [0, 7, -14.4], 1.9, UWF) + c.rohr([0, 6, -14.4], [0, 10, -14.2], 1, UWF));
      } else {
        c.teil([0, 0, -11], flosse(profil(-9, 7.5, .8, -5), profil(-3.5, 5.8, .55, -19.5), UWF)
          + c.zug([[0, -3.3, -19.4], [0, 5.6, -19.4]], '#5c241b', .5));
      }
      /* Spatenruder hinter allem anderen, vor dem Spiegel */
      const rO = profil(35.6, 41, .55, 0).map(p => [p[0], p[1], BZ(p[1]) + .02]), rU = profil(36.8, 40.6, .38, -15.2);
      c.teil([0, 38.5, -8], flosse(rO, rU, UWF));
      /* Saildrive: Bein senkrecht unter dem Rumpf, Getriebe-Torpedo, Schraube dahinter (größeres v), vor dem Ruder */
      if (up.antrieb === 'diesel') {
        const zt = -11.2;
        c.teil([0, 17, -8], flosse(profil(13.8, 18.4, .6, BZ(16) + .05), profil(14.2, 18.2, .5, zt + .4), '#b9bec2')
          + c.rohr([0, 13.2, zt], [0, 19.4, zt], 1.3, '#b9bec2') + c.box(-.4, .4, 16, 18.6, zt - 2.6, zt - 1, '#b9bec2')
          + c.schraube({v: 20.7, z: zt, r: 3.1, n: 3, dreh: b.fahrt ? c.t * 9 : .5}), -1);
      }
    }

    /* ===== 2. Rumpf aus einem Stück: Antifouling, Wasserpass, Zierstreifen, Scheuerleiste ===== */
    const z0 = uw ? -.5 : -2.5, ru = ringAt(z0), ro = RING.map(([u, v]) => [u, v, SPRUNG(v)]), kz = z => (z - z0) / (9.6 - z0);
    if (uw) c.rumpfTeil(c.rumpf(boden(), ru, F('unterwasser')));
    c.rumpfTeil(c.rumpf(ru, ro, F('rumpf'), {baender: [[0, kz(.25), F('unterwasser')], [kz(.25), kz(.85), F('streifen')], [kz(7.7), kz(8.6), F('streifen')], [kz(9.15), 1, '#6b4426']]}));
    c.rumpfTeil(c.deckel(ro, F('deck')));
    /* Fußleiste aus Teak an der Deckskante */
    for (const sd of [-1, 1]) c.rumpfTeil(c.zug(SB.slice(1).map(([u, v]) => [sd * (u - .3), v, SPRUNG(v) + .45]), '#7a5032', .55));
    /* Ankerkasten-Deckel vorn */
    c.rumpfTeil(auf([[-2.5, -45.4], [2.5, -45.4], [3.6, -39.6], [-3.6, -39.6]], v => SPRUNG(v) + .05, '#d6c7a3'));

    /* ===== 3. Cockpit: Süll innen, Fußraum mit Gräting, Bänke aus Teak, Süll außen ===== */
    /* Alles im Cockpit liegt unter dem Süll und ist nur durch die Öffnung zu sehen: eine Maske aus dem Süllrand, damit es nicht durch Bordwand und Spiegel scheint */
    const ckId = (c.st.uid || 'bk') + 'sgck', rand = [[-CK.u, CK.v0], [CK.u, CK.v0], [CK.u, CK.v1], [-CK.u, CK.v1]];
    const maske = svg => `<g clip-path="url(#${ckId})">${svg}</g>`;
    const well = [[-CK.w, CK.wv0], [CK.w, CK.wv0], [CK.w, CK.wv1], [-CK.w, CK.wv1]];
    let ck = `<clipPath id="${ckId}"><path d="${c.pfad(rand.map(([u, v]) => c.Pw(u, v, suellZ(v))))}"/></clipPath>`;
    ck += innen(rand, bankZ, suellZ, F('rumpf'));
    ck += auf(well, bodenZ, '#c9a679') + [-4.2, -1.4, 1.4, 4.2].map(u => c.linie([u, CK.wv0 + .6, bodenZ(CK.wv0)], [u, CK.wv1 - .6, bodenZ(CK.wv1)], '#9c7448', .22)).join('');
    ck += innen(well, bodenZ, bankZ, '#efe7d4');
    ck += auf([[-CK.u, CK.v0], [CK.u, CK.v0], [CK.w, CK.wv0], [-CK.w, CK.wv0]], bankZ, HOLZ) + auf([[-CK.w, CK.wv1], [CK.w, CK.wv1], [CK.u, CK.v1], [-CK.u, CK.v1]], bankZ, HOLZ);
    for (const sd of [-1, 1]) ck += auf([[sd * CK.w, CK.wv0], [sd * CK.u, CK.v0], [sd * CK.u, CK.v1], [sd * CK.w, CK.wv1]], bankZ, HOLZ)
      + [8.7, 10.4].map(u => c.linie([sd * u, CK.v0 + 1, bankZ(CK.v0 + 1)], [sd * u, CK.v1 - 1, bankZ(CK.v1 - 1)], '#83582f', .2)).join('');
    c.rumpfTeil(ck.replace('</clipPath>', '</clipPath>' + '<g clip-path="url(#' + ckId + ')">') + '</g>');
    const sa = [[-12.8, 12], [12.8, 12], [12.8, 40.8], [-12.8, 40.8]];
    c.rumpfTeil(c.loft(sa.map(([u, v]) => [u, v, SPRUNG(v) - .1]), sa.map(([u, v]) => [u, v, suellZ(v)]), F('rumpf')));
    let suell = auf([[-CK.u, CK.v1], [CK.u, CK.v1], [12.8, 40.8], [-12.8, 40.8]], suellZ, HOLZ);
    for (const sd of [-1, 1]) suell += auf([[sd * CK.u, CK.v0], [sd * 12.8, 12], [sd * 12.8, 40.8], [sd * CK.u, CK.v1]], suellZ, HOLZ);
    c.rumpfTeil(suell);

    /* ===== 4. Kajüte: Fenster, Steckschott, Dach mit Antirutsch, Handläufe, Luk, Traveller, Klemmen, Winschen ===== */
    const fen = (P, k0, k1, h0, h1) => { const rk = (k1 - k0) * .1, rh = (h1 - h0) * .32;
      const pts = [[k0 + rk, h0], [k1 - rk, h0], [k1, h0 + rh], [k1, h1 - rh], [k1 - rk, h1], [k0 + rk, h1], [k0, h1 - rh], [k0, h0 + rh]].map(([k, h]) => P(k, h));
      return c.flaeche(pts, F('fenster')) + c.linie(P(k0 + (k1 - k0) * .14, h0 + (h1 - h0) * .7), P(k0 + (k1 - k0) * .38, h0 + (h1 - h0) * .7), '#a9c8d8', .28); };
    const kabDeko = (a, e, o2, d, n) => {
      const P = (k, h) => c.mix(c.mix(a, e, k), c.mix(d, o2, k), h), vm = (a[1] + e[1]) / 2;
      if (vm > 12) {   /* Niedergang: Steckschott aus Holz mit Fugen */
        const pts = [P(.33, .02), P(.67, .02), P(.67, 1), P(.33, 1)];
        return c.flaeche(pts, HOLZ) + [.34, .67].map(h => c.linie(P(.34, h), P(.66, h), '#7a5032', .25)).join('') + c.linie(P(.5, .78), P(.5, .9), '#3b3f44', .35);
      }
      if (vm < -22) return fen(P, .1, .42, .36, .74) + fen(P, .58, .9, .36, .74);
      if (vm < -18) { const m = P(.5, .56), ax = norm(sub(e, a)); return c.scheibe(m, ax, [0, 0, 1], 1.45, '#b8bfc4') + c.scheibe(m, ax, [0, 0, 1], 1.05, F('fenster')); }
      if (vm < -5) return fen(P, .1, .9, .4, .76);
      return fen(P, .05, .47, .36, .78) + fen(P, .53, .95, .36, .78);
    };
    const kU = KAB.map(([u, v]) => [u, v, SPRUNG(v) - .2]), kO = KAB.map(([u, v]) => [u * .93, v < -20 ? v + 2.6 : v, RZ]);
    const pl = kO.map(([u, v]) => [u * 1.035, v < -19 ? v - .35 : v > 12 ? v + .35 : v]);
    let kab = c.loft(kU, kO, F('rumpf'), kabDeko) + c.loft(pl.map(([u, v]) => [u, v, RZ]), pl.map(([u, v]) => [u, v, RZ2]), F('dach')) + c.deckel(pl.map(([u, v]) => [u, v, RZ2]), F('dach'));
    kab += c.flaeche([[-4.4, -18.6], [4.4, -18.6], [7.6, -12.5], [8.3, -4], [8.3, 3.6], [-8.3, 3.6], [-8.3, -4], [-7.6, -12.5]].map(([u, v]) => [u, v, RZ2 + .02]), F('deck'), [0, 0, 1]);
    for (const sd of [-1, 1]) {   /* Handläufe aus Teak auf kleinen Füßen */
      const hu = sd * 7.9; kab += c.zug([[hu, -14, RZ2 + 1], [hu, 2.5, RZ2 + 1]], HOLZ, .55) + [-14, -8.5, -3, 2.5].map(v => c.linie([hu, v, RZ2], [hu, v, RZ2 + 1], HOLZ, .5)).join('');
    }
    kab += c.box(-5, 5, 4.6, 6.3, RZ2, RZ2 + 1.3, F('dach')) + c.box(-4.2, 4.2, 6.3, 13.35, RZ2, RZ2 + .9, '#ece4d1')
      + c.flaeche([[-2.8, 7.3], [2.8, 7.3], [2.8, 12.2], [-2.8, 12.2]].map(([u, v]) => [u, v, RZ2 + .92]), '#4f6470', [0, 0, 1])
      + c.box(-1.2, 1.2, MV - 1.2, MV + 1.2, RZ2, RZ2 + .6, DUNKEL);
    /* Großschot-Traveller quer über das Dach, Fallen zu den Klemmen, Winschen */
    kab += c.rohr([-6.2, 2.6, RZ2 + .3], [6.2, 2.6, RZ2 + .3], .32, MET);
    for (const sd of [-1, 1]) {
      kab += c.box(sd * 1.2 - .55, sd * 1.2 + .55, -2.9, -1.5, RZ2, RZ2 + .7, DUNKEL) + c.box(sd * 2.6 - .55, sd * 2.6 + .55, -2.9, -1.5, RZ2, RZ2 + .7, DUNKEL);
      kab += tau([[sd * .5, MV + .9, RZ2 + .9], [sd * 1.2, -3.4, RZ2 + .5], [sd * 1.2, -1, RZ2 + .5]], sd < 0 ? TAU : ROT, .28)
        + tau([[sd * .7, MV + .9, RZ2 + .7], [sd * 2.6, -3.4, RZ2 + .5], [sd * 2.6, -1, RZ2 + .5], [sd * 4.6, -.4, RZ2 + .4]], TAU, .28);
      kab += c.rohr([sd * 5.4, -.8, RZ2], [sd * 5.4, -.8, RZ2 + 1.1], .7, MET) + c.scheibe([sd * 5.4, -.8, RZ2 + 1.1], [1, 0, 0], [0, 1, 0], .7, '#c9d0d4');
    }
    c.teil([0, -4, 13], kab);
    /* Vorluk mit getöntem Glas */
    c.teil([0, -29, 12], c.box(-3.6, 3.6, -32, -26.4, 10.7, 12.6, F('dach')) + c.flaeche([[-2.7, -31.2], [2.7, -31.2], [2.7, -27.2], [-2.7, -27.2]].map(([u, v]) => [u, v, 12.62]), '#4f6470', [0, 0, 1]));

    /* ===== 5. Winschen am Süll, Ruderschaft und Pinne ===== */
    for (const sd of [-1, 1]) { const wz = suellZ(22.5);
      c.teil([sd * 12.5, 22.5, wz], c.rohr([sd * 12.5, 22.5, wz], [sd * 12.5, 22.5, wz + 1.5], .95, MET) + c.scheibe([sd * 12.5, 22.5, wz + 1.5], [1, 0, 0], [0, 1, 0], .95, '#c9d0d4'));
    }
    /* Ruderschaft und Pinne liegen im Cockpit unter dem Süll: nur durch die Cockpitöffnung sichtbar (sonst schienen sie durch Spiegel und Bordwand) */
    c.teil([0, 33, 10], maske(c.rohr([0, 39, bodenZ(39)], [0, 39, bankZ(39) + .8], .7, MET) + c.rohr([0, 39, bankZ(39) + .8], [-1.4, 27.2, bankZ(27) + 2.9], .42, HOLZ)
      + c.rohr([-1.4, 27.2, bankZ(27) + 2.9], [-1.55, 26.6, bankZ(27) + 3], .5, '#2b2b2b')));

    /* ===== 6. Mast, Salinge, Wanten, Vorstag, Achterstag, Laternen ===== */
    const FT = [0, MV - .7, 105], FB = [0, -49.3, SPRUNG(-49.3) + .9], vs = f => c.mix(FB, FT, f);
    let mast = c.rohr([0, MV, RZ2 + .5], [0, MV, MZ], .78, MAST) + c.box(-.5, .5, MV - 1.3, MV + .7, MZ - .4, MZ + .6, DUNKEL)
      + lampe(0, MV, MZ + .6, '#fff3c4', .42) + c.linie([0, MV + .3, MZ + 1.3], [0, MV + .3, MZ + 5], STAG, .18)
      + lampe(0, MV - 1.1, 61.4, '#fff3c4', .42);   /* Dreifarbenlaterne, UKW-Antenne, Dampferlicht */
    for (const sd of [-1, 1]) mast += c.rohr([sd * .6, MV, 66], [sd * 11.2, MV, 66], .26, MAST);
    c.teil([0, -4, 13], mast, -.6);
    for (const sd of [-1, 1]) {
      const pu = sd * 15.4, z = SPRUNG(MV + .5);
      c.teil([sd * 9, MV, 40], draht([[0, MV, 105], [sd * 11.2, MV, 66], [pu, MV + .5, z + .4]]) + draht([[sd * .6, MV - .2, 65.5], [pu, MV - 2.5, SPRUNG(MV - 2.5) + .4]], .26)
        + draht([[sd * .6, MV + .2, 65.5], [pu, MV + 3, SPRUNG(MV + 3) + .4]], .26)
        + [MV - 2.5, MV + .5, MV + 3].map(v => c.box(pu - .35, pu + .35, v - .5, v + .5, SPRUNG(v), SPRUNG(v) + .7, MET)).join('')
        + (sd > 0 ? tau([[sd * 11, MV + .2, 65.6], [pu - .4, MV + 1.2, SPRUNG(MV + 1.2) + 1.2]], TAU, .2) : ''));   /* Flaggenleine an der Saling */
    }
    c.teil([0, 20, 60], draht([[0, MV + .4, MZ - .2], [0, 47.1, SPRUNG(47.1) + .5]], .3) + c.rohr([0, 46.2, 12], [0, 45.6, 14.2], .22, MET));
    /* Bugbeschlag mit Ankerrolle, Rollanlage am Vorstag */
    c.teil([0, -49.5, 14], c.box(-.9, .9, -51.2, -47.4, SPRUNG(-49) - .1, SPRUNG(-49) + .9, MET) + c.scheibe([0, -51, SPRUNG(-49) + .4], [0, 1, 0], [0, 0, 1], .7, DUNKEL)
      + c.rohr(add(FB, [0, 0, -.6]), add(FB, [0, 0, .6]), 1.05, MET));

    /* ===== 7. Großsegel und Baum ===== */
    const gesetzt = up.gross === 'gesetzt' || up.gross === 'reff', al = gesetzt ? .24 : 0, bd = [-Math.sin(al), Math.cos(al), 0];
    const S = (x, z) => [bd[0] * x, MV + .75 + bd[1] * x, z], bz = x => GZ + .8 * x / BL;
    let baum = c.rohr(S(0, GZ), S(BL, bz(BL)), .62, MAST) + c.box(-.4, .4, MV + .4, MV + 1.4, GZ - .6, GZ + .6, DUNKEL)
      + c.rohr([0, MV + .8, RZ2 + 1.8], S(8.5, bz(8.5) - .4), .32, MET);   /* Baumniederholer */
    baum += tau([[0, MV + .5, MZ - .6], S(BL - .4, bz(BL) + .3)], TAU, .2);   /* Dirk */
    /* Großschot vom Baum zum Traveller (vierfache Talje) */
    const sx = 13.3, bb = S(sx, bz(sx) - .5), car = [bb[0] * .82, 2.6, RZ2 + .7];
    baum += c.box(car[0] - .7, car[0] + .7, 2.1, 3.1, RZ2 + .1, RZ2 + .8, DUNKEL) + c.box(bb[0] - .45, bb[0] + .45, bb[1] - .45, bb[1] + .45, bb[2] - .9, bb[2], DUNKEL)
      + [-.3, -.1, .1, .3].map(o => tau([[bb[0] + o, bb[1], bb[2] - .8], [car[0] + o * 1.2, car[1], car[2]]], BLAU, .2)).join('');
    if (up.gross === 'persenning' || up.gross === 'lazybag') {
      const lz = up.gross === 'lazybag', r = lz ? 1.75 : 1.45, zb = x => bz(x) + r * .85;
      baum += c.rohr(S(.6, zb(.6) + (lz ? .3 : 0)), S(BL - 2.5, zb(BL - 2.5)), r, PERS) + c.rohr([0, MV + .55, GZ + 1], [0, MV + .55, GZ + (lz ? 3.8 : 5.4)], lz ? 1.3 : 1.1, PERS);
      if (lz) {   /* Lazybag mit Reißverschluss, Lazy Jacks fächern vom Mast herunter */
        baum += tau([S(.8, zb(.8) + r + .3), S(BL - 3, zb(BL - 3) + r)], '#1b2f3e', .22);
        for (const sd of [-1, 1]) {
          const kante = x => [S(x, 0)[0] + sd * (r + .1), S(x, 0)[1], zb(x) + r * .7];
          for (const [xs, xa, xb, hz] of [[12, 6, 18, 46], [27, 22, 33, 41]]) {
            const sp = [sd * 1.6, S(xs, 0)[1], hz];
            baum += tau([[sd * .6, MV, 70], sp], '#e2d9c2', .2) + tau([kante(xa), sp, kante(xb)], '#e2d9c2', .2);
          }
        }
      } else for (let x = 3.5; x < BL - 3; x += 4.6) baum += c.zug([[-r - .02, S(x, 0)[1], zb(x)], [0, S(x, 0)[1], zb(x) + r + .02], [r + .02, S(x, 0)[1], zb(x)]], '#163a52', .26);
      c.teil([0, 12, 27], baum);
    } else {
      /* gesetzt: flache Fläche mit Querbahnen (Nähte), Latten, Reffreihe, Zeichen; im Reff ist der Kopf tiefer und ein Bündel liegt auf dem Baum */
      const rf = up.gross === 'reff' ? 16 : 0, zT = GZ + .7, zH = 112.6, CL = BL - 1.8, ZC = bz(CL) + .6, HX = 2.1;
      const lee = f => [CL + (HX - CL) * f + 3.1 * Math.pow(Math.sin(Math.PI * f), .9) * (1 - f * .35), ZC + (zH - .3 - ZC) * f];
      const fr = rf / (zH - .3 - ZC), dz = -rf, Sz = (x, z) => S(x, z + dz), fs = [];
      for (let i = 0; i <= 10; i++) { const f = fr + (1 - fr) * i / 10; fs.push(f); }
      const pts = [Sz(.35, zT + rf), ...fs.map(f => Sz(...lee(f))), Sz(.35, zH)];
      const n0 = [Math.cos(al), Math.sin(al), 0];
      let sg = segelFlaeche(pts, SEGEL, n0);
      const luff = f => [.35, zT + (zH - zT) * f];
      for (let i = 1; i < 10; i++) { const f = i / 10; if (f <= fr + .02) continue; sg += c.linie(Sz(...luff(f)), Sz(...lee(f)), '#d3c8ac', .2); }
      for (const [f, L] of [[.2, 6.5], [.4, 7], [.6, 6], [.8, 4.2]]) if (f > fr + .03) { const p = lee(f); sg += c.linie(Sz(p[0] - .4, p[1]), Sz(p[0] - L, p[1] - .4), '#c9bc9c', .42); }
      /* Reffreihe (bei gesetztem Segel die 1., im Reff die 2.) */
      const r2 = fr + 16 / (zH - .3 - ZC), lp = luff(rf ? (zT + 32 - zT) / (zH - zT) : 16 / (zH - zT)), lq = lee(r2 > 1 ? 1 : r2);
      for (let k = 1; k < 8; k++) { const q = BK.mix(lp, lq, k / 8); sg += c.linie(Sz(q[0], q[1] + .4), Sz(q[0], q[1] - .6), '#8e8670', .22); }
      const em = Sz(8.5, zH - 22);
      sg += c.scheibe(em, bd, [0, 0, 1], 2.3, PERS) + c.zug([Sz(6.9, zH - 22), Sz(7.7, zH - 21.3), Sz(8.5, zH - 22), Sz(9.3, zH - 22.7), Sz(10.1, zH - 22)], '#f8f3e6', .35);
      if (rf) {   /* Bündel des eingerefften Tuchs mit Reffbändseln */
        sg = c.rohr(S(.8, bz(.8) + 1.2), S(CL - 1, bz(CL) + 1), 1.2, SEGEL) + sg;
        for (let x = 5; x < CL - 2; x += 5) sg += c.linie(S(x, bz(x) + 2.1), S(x, bz(x) - .4), '#8e8670', .22);
      }
      c.teil(S(14, 50), baum + sg);
    }

    /* ===== 8. Vorsegel: Rollfock eingerollt oder ausgerollt (Fock, Genua), Schoten zu den Winschen ===== */
    const fl = (sd, genua) => genua ? [sd * 14.6, 20.5, SPRUNG(20.5) + .8] : [sd * 13.9, 3.5, SPRUNG(3.5) + .8];
    const winsch = sd => [sd * 12.5, 22.5, suellZ(22.5) + 1.2];
    let vor = draht([FB, FT], .3);
    if (up.vorsegel === 'rollfock') {
      vor += c.rohr(vs(.012), vs(.4), .62, PERS) + c.rohr(vs(.4), vs(.75), .5, PERS) + c.rohr(vs(.75), vs(.9), .38, PERS) + c.rohr(vs(.9), vs(.93), .26, '#e9e2cf');
      const kl = vs(.03);
      for (const sd of [-1, 1]) { const f = fl(sd, false), m = c.mix(kl, f, .5); vor += tau([kl, [m[0], m[1], m[2] - 1.6], f, winsch(sd)], ROT, .26); }
      vor += tau([add(FB, [0, 0, -.2]), [-4.8, -40.5, SPRUNG(-40.5) + 1.1], ...STUETZEN.slice(0, 4).map(v => [-sU(v) + .2, v, SPRUNG(v) + 1.1]), [-12.8, 13, suellZ(13)]], TAU, .2);   /* Reffleine der Rollanlage */
    } else {
      const genua = up.vorsegel === 'genua', JT = vs(.014), JH = vs(genua ? .9 : .86), JC = genua ? [-11.6, 8.4, 17.6] : [-7.4, -7.6, 20.6];
      const fm = add(c.mix(JT, JC, .5), [0, 0, -1.1]), n0 = norm(kreuz(sub(JH, JT), sub(JC, JT)));
      let js = segelFlaeche([JT, fm, JC, JH], SEGEL, n0);
      for (let i = 1; i < 8; i++) { const f = i / 8; js += c.linie(c.mix(JT, JH, f), c.mix(JC, JH, f), '#d3c8ac', .2); }
      const vorw = norm(sub(JT, JC)), hoch = [0, 0, 1.2];
      js += c.flaeche([JT, fm, JC, add(JC, hoch), add(fm, hoch), add(JT, hoch)], PERS) + c.flaeche([JC, JH, add(JH, vorw, .4), add(add(JC, hoch), vorw, 1.2)], PERS);
      /* Leeschot belegt (Backbord), Luvschot lose nach Steuerbord */
      const fb = fl(-1, genua), fs2 = fl(1, genua), m = c.mix(JC, fs2, .5);
      js += tau([JC, fb, winsch(-1)], ROT, .26) + tau([JC, [m[0], m[1], m[2] - 2.2], fs2, winsch(1)], ROT, .26);
      vor += js;
    }
    c.teil(up.vorsegel === 'rollfock' ? [0, -30, 50] : [up.vorsegel === 'genua' ? -5 : -3, -20, 45], vor);

    /* ===== 9. Bugkorb, Relingsstützen mit zwei Drähten, Heckkorb, Positionslaternen ===== */
    const korb = [[-5.2, -40.5], [-3.6, -46], [0, -48.6], [3.6, -46], [5.2, -40.5]];
    c.teil([0, -45, 18], c.zug(korb.map(([u, v]) => [u, v, SPRUNG(v) + 6.2]), MET, .5) + c.zug(korb.map(([u, v]) => [u, v, SPRUNG(v) + 3.2]), MET, .4)
      + korb.map(([u, v]) => c.linie([u, v, SPRUNG(v)], [u, v, SPRUNG(v) + 6.2], MET, .4)).join(''));
    /* Seitenlaternen rot (Backbord) und grün (Steuerbord) am Bugkorb, je eigenes Teil, damit die vordere vorn liegt */
    for (const sd of [-1, 1]) c.teil([sd * .5, -48.9, 20], c.box(sd < 0 ? -.95 : 0, sd < 0 ? 0 : .95, -49.4, -48.3, SPRUNG(-48.6) + 6.4, SPRUNG(-48.6) + 7.3, sd < 0 ? '#c0392b' : '#2f8f4e'), -1);
    for (const sd of [-1, 1]) {
      const ob = [[sd * 5.2, -40.5, SPRUNG(-40.5) + 6.2], ...STUETZEN.map(v => [sd * sU(v), v, SPRUNG(v) + 6.4]), [sd * 13.6, 35, SPRUNG(35) + 6.5]];
      const mi = ob.map(([u, v, z]) => [u, v, z - 3.1]);
      c.teil([sd * 15, -2, 14], STUETZEN.map(v => c.linie([sd * sU(v), v, SPRUNG(v)], [sd * sU(v), v, SPRUNG(v) + 6.4], MET, .34)).join('') + c.zug(ob, '#7d868c', .2) + c.zug(mi, '#7d868c', .18));
    }
    const hk = [[-13.6, 35], [-13.4, 43.5], [-10.5, 46.6], [10.5, 46.6], [13.4, 43.5], [13.6, 35]];
    c.teil([0, 44, 16], c.zug(hk.map(([u, v]) => [u, v, SPRUNG(v) + 6.5]), MET, .5) + c.zug(hk.map(([u, v]) => [u, v, SPRUNG(v) + 3.4]), MET, .4)
      + hk.map(([u, v]) => c.linie([u, v, SPRUNG(v)], [u, v, SPRUNG(v) + 6.5], MET, .4)).join('') + lampe(0, 46.9, SPRUNG(46.6) + 6.7, '#fff8d8', .45), -2);
    /* Klampen */
    for (const id of Object.keys(DEF.plaetze)) { const p = DEF.plaetze[id]; if (p.art !== 'klampe') continue;
      const z = p.z - .6; c.teil([p.u, p.v, z], c.rohr([p.u, p.v - 1.6, z + .9], [p.u, p.v + 1.6, z + .9], .36, MET) + c.rohr([p.u, p.v - .65, z], [p.u, p.v - .65, z + .9], .32, MET) + c.rohr([p.u, p.v + .65, z], [p.u, p.v + .65, z + .9], .32, MET)); }

    /* ===== 10. Antrieb: Außenborder am Heckbügel (Benzin oder elektrisch) oder Diesel mit Auspuff im Spiegel ===== */
    const nameU = up.antrieb === 'diesel' ? 0 : 2.2;
    if (up.antrieb === 'diesel') {
      c.teil([-6.5, HECK(3), 3], c.scheibe([-6.5, HECK(3) + .1, 3], [1, 0, 0], [0, .29, .96], 1.05, MET) + c.scheibe([-6.5, HECK(3) + .15, 3], [1, 0, 0], [0, .29, .96], .65, '#222'), -1);
    } else {
      const el = up.antrieb === 'elektro', u = AB_U, vt = HECK(8);
      let ab = c.box(u - 2.6, u + 2.6, vt - .3, vt + 1.1, 4.6, 9.6, MET) + c.box(u - 1.2, u + 1.2, vt + 1.1, vt + 2.8, 6.4, 8.6, MET);   /* Heckbügel (Motorhalterung) */
      const zG = uw ? (el ? -6.2 : -5.8) : -3, vS = vt + 4.2;
      if (el) {
        ab += c.rohr([u, vS, 8.6], [u, vS, zG], .7, '#2e3236') + c.box(u - 1.7, u + 1.7, vS - 1.9, vS + 1.9, 8.6, 13.4, '#e4e8ea') + c.box(u - 1.75, u + 1.75, vS - 1.95, vS + 1.95, 11.6, 12.3, '#2f6f8f')
          + c.box(u - 1.3, u + 1.3, vS - 1.5, vS + 1.5, 13.4, 14.2, '#2e3236') + c.rohr([u, vS - 1.9, 12.4], [u, vS - 5.6, 12.9], .42, '#2e3236');
      } else {
        ab += c.rohr([u, vS, 7.6], [u, vS, zG], .85, DUNKEL) + c.box(u - 2.3, u + 2.3, vS - 2.4, vS + 2.6, 7.6, 13.6, DUNKEL) + c.box(u - 2.35, u + 2.35, vS - 2.45, vS + 2.65, 10.6, 11.4, '#c0392b')
          + c.box(u - 1.9, u + 1.9, vS - 2, vS + 2.2, 13.6, 14.3, DUNKEL) + c.rohr([u, vS - 2.4, 10.4], [u - .4, vS - 6.2, 11.2], .45, '#2e3236');
      }
      if (uw) {   /* Antiventilationsplatte, Getriebe-Torpedo, Finne; die Schraube sitzt hinter dem Getriebe */
        const col = el ? '#2e3236' : DUNKEL;
        ab += c.box(u - 2.8, u + 2.8, vS - 1.9, vS + 3, zG + 2.6, zG + 3, col) + c.rohr([u, vS - 1.3, zG], [u, vS + 2.6, zG], el ? 1.05 : 1.2, col)
          + c.box(u - .25, u + .25, vS + .2, vS + 2, zG - 2.4, zG - .6, col) + c.schraube({u, v: vS + 3.7, z: zG, r: el ? 2.4 : 2.7, n: 3, dreh: b.fahrt ? c.t * 9 : .3});
      }
      c.teil([u, vS, 6], ab, -1);
    }
    /* Name und Heimathafen am Spiegel */
    const hn = [0, .96, -.29], sxx = Math.abs(Math.cos(b.kurs - c.K.yaw));
    if (c.zuUns(hn) && sxx > .35) {
      const nm = (b.name || 'FRIEDA').toUpperCase();
      c.teil([0, HECK(6), 6], c.text([nameU, HECK(7.2) + .1, 6.6], nm, 2.5, F('streifen'), {sx: sxx}) + c.text([nameU, HECK(4.6) + .1, 4.4], 'KUTTERSHAVEN', 1.2, F('streifen'), {sx: sxx}), -1.5);
    }

    /* ===== 11. Sprayhood und Bimini ===== */
    if (up.verdeck !== 'ohne') {
      const sh = [bogen(5.6, 9.6, RZ2, RZ2 + .5), bogen(8.2, 9.8, RZ2, 22.4), bogen(12.3, 10.2, RZ2, 24.1), bogen(15.6, 12.4, suellZ(15.6), 24.3)];
      const fe = (s, i) => (s === 0 && (i === 1 || i === 2 || i === 5 || i === 6)) || (s === 2 && (i === 0 || i === 7)) ? '#5d7a88' : null;
      let hood = schale(sh, PERS, fe) + c.zug(sh[3], '#d0d6da', .3);
      if (up.verdeck === 'bimini') {
        const bi = [bogen(15.6, 11.8, 23.2, 24.6, 7), bogen(21.8, 12, 23.4, 25.2, 7), bogen(28.2, 11.8, 23, 24.7, 7)];
        hood += schale(bi, PERS) + [-1, 1].map(sd => c.rohr([sd * 12.6, 27.6, suellZ(27.6)], [sd * 11.8, 28.2, 23], .3, '#d0d6da') + c.rohr([sd * 12.6, 22, suellZ(22)], [sd * 12, 21.8, 23.4], .28, '#d0d6da')).join('');
      }
      c.teil([0, 14, 19], hood, -1);
    }

    /* ===== 12. Heckbügel (Geräteträger) mit Windgenerator und/oder Solarpaneel ===== */
    if (up.heckbuegel !== 'ohne') {
      const RS = '#d0d6da', zt = 27.6;
      let gt = '';
      for (const sd of [-1, 1]) gt += c.rohr([sd * 11, 41.5, SPRUNG(41.5)], [sd * 9.4, 47.6, zt], .45, RS) + c.rohr([sd * 10.4, 46.4, SPRUNG(46.4)], [sd * 9.4, 47.6, zt - .2], .38, RS);
      gt += c.rohr([-9.4, 47.6, zt], [9.4, 47.6, zt], .45, RS);
      if (up.heckbuegel === 'solar' || up.heckbuegel === 'beide') {
        gt += c.box(-8.4, 8.4, 44.8, 51, zt + .3, zt + .8, '#d0d6da', '#1f3550');
        for (const u of [-2.8, 2.8]) gt += c.linie([u, 45.2, zt + .82], [u, 50.6, zt + .82], '#6f8fb0', .18);
        gt += c.linie([-8, 47.9, zt + .82], [8, 47.9, zt + .82], '#6f8fb0', .18);
      }
      if (up.heckbuegel === 'wind' || up.heckbuegel === 'beide') {
        const wu = -9.4, wv = 47.6, wz = 36.2, ph = c.t * 7;
        gt += c.rohr([wu, wv, zt], [wu, wv, wz - .6], .42, RS) + c.rohr([wu, wv - 1.4, wz], [wu, wv + 1.8, wz], .95, '#e8ecee')
          + c.flaeche([[wu, wv + 1.6, wz], [wu, wv + 5, wz + 2.2], [wu, wv + 5.2, wz - .8], [wu, wv + 2.2, wz - .4]], '#e8ecee', [1, 0, 0]);
        for (let i = 0; i < 3; i++) { const a = ph + i * Math.PI * 2 / 3, ca = Math.cos(a), sa2 = Math.sin(a), qa = a + .16, qb = a - .1;
          gt += c.flaeche([[wu + .5 * ca, wv - 1.6, wz + .5 * sa2], [wu + 5.6 * Math.cos(qa), wv - 1.75, wz + 5.6 * Math.sin(qa)], [wu + 6 * ca, wv - 1.75, wz + 6 * sa2], [wu + 5.2 * Math.cos(qb), wv - 1.7, wz + 5.2 * Math.sin(qb)]], '#3b3f44', [0, -1, 0]); }
        gt += c.scheibe([wu, wv - 1.6, wz], [1, 0, 0], [0, 0, 1], .55, '#e8ecee');
      }
      c.teil([0, 47, 22], gt, -3);
    }
  }
});
})();
