/* ==========================================================================
   Boots-Baukasten: Gegenstände (Entwurf v5.97, Auftrag A127)
   Nutzer 05.12.2026: „Schiff in 3D mit wechselbaren Items versehen, gut platzierte Dinge, die auf dem Schiffsrumpf sind, Leinen etc.
   An den Stil, der gewünscht ist, anpassen. Die Tiere etc.“
   Jedes Ding zeichnet in den Koordinaten seines Platzes (x quer zum Platz, y längs bzw. nach außen, z hoch) und passt damit auf
   jedes Boot, das einen Platz dieser Art hat. Arten: vordeck, dach, cockpit, mast, reling, wand, spiegel, heck, klampe.
   ========================================================================== */
(() => {
'use strict';
const BK = window.BOOTKERN; if (!BK) return;
const r1 = BK.r1, TINTE = BK.TINTE;
const FLACH = ['vordeck', 'dach', 'cockpit', 'heck'];

/* ---------- Helfer ---------- */
/* Seil: dunkle Kante, helle Mitte, ein paar Schlagstriche (gedrehtes Tauwerk) */
function seil(c, pts, farbe, w = .45, zu = false) {
  if (pts.length < 2) return '';
  const q = pts.map(p => c.Pw(...p)), d = 'M' + q.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + (zu ? 'Z' : ''), b = Math.max(.6, w * q[0][3]);
  return `<path d="${d}" fill="none" stroke="${TINTE}" stroke-width="${r1(b + .9)}" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/>`
    + `<path d="${d}" fill="none" stroke="${farbe}" stroke-width="${r1(b)}" stroke-linejoin="round" stroke-linecap="round"/>`
    + (b > 1.6 ? `<path d="${d}" fill="none" stroke="#fff" stroke-width="${r1(b * .35)}" stroke-dasharray="${r1(b * .5)} ${r1(b * .9)}" stroke-linecap="round" opacity=".35"/>` : '');
}
/* senkrechter Zylinder im Platz-Rahmen */
function zyl(R, x, y, z0, z1, ra, rb, farbe, deckel, n = 14) {
  const ring = (r, z) => Array.from({length: n}, (_, i) => { const w = i / n * Math.PI * 2; return [x + Math.cos(w) * r, y + Math.sin(w) * r, z]; });
  return R.loft(ring(ra, z0), ring(rb, z1), farbe) + (deckel === false ? '' : R.flaeche(ring(rb, z1), deckel || farbe, [0, 0, 1]));
}
/* Tiere aus dem Figuren-Baukasten (figuren.js), sonst eine einfache Silhouette */
const tierCache = {};
function tier(c, R, id, pose, gross = 1, dx = 0, dy = 0, dz = 0) {
  const p = R.p(dx, dy, dz), q = R.p(dx + 1, dy, dz), flip = q[0] < p[0], sc = p[3] * .245 * gross;
  const key = id + pose;
  if (!(key in tierCache)) tierCache[key] = window.FIGUREN ? FIGUREN.figur(id, {blick: 'seite', pose, dreh: false}) : '';
  const inner = tierCache[key] || `<ellipse cx="0" cy="-6" rx="9" ry="6" fill="#d8742c" stroke="${TINTE}"/>`;
  return `<g transform="translate(${r1(p[0])} ${r1(p[1])}) scale(${Math.round((flip ? -sc : sc) * 1000) / 1000} ${Math.round(sc * 1000) / 1000})">${inner}</g>`;
}
/* Richtung nach außen für Klampen (lokal am Boot): an der Seite quer, auf der Mittellinie nach vorn oder achtern */
const aussen = pl => Math.abs(pl.u) > 3 ? [Math.sign(pl.u), 0] : [0, pl.v < 0 ? -1 : 1];
const def = d => BK.neuesDing(d);

/* ---------- Leinen ---------- */
for (const [id, name, farbe] of [['leine', 'Leine aufgeschossen (Hanf)', '#d9c48f'], ['leineBlau', 'Leine aufgeschossen (blau)', '#3f74a8'], ['leineRot', 'Leine aufgeschossen (rot)', '#c8463a']])
  def({id, name, gruppe: 'Leinen', arten: FLACH, zeichne(c, R) {
    let s = '';
    for (let k = 0; k < 4; k++) { const r = 2.6 - k * .42, pts = Array.from({length: 18}, (_, i) => { const w = i / 18 * Math.PI * 2; return R.L(Math.cos(w) * r + k * .12, Math.sin(w) * r * .92, .25 + k * .12); }); s += seil(c, pts, farbe, .5, true); }
    return s + seil(c, [R.L(2.6, 0, .25), R.L(3.6, 1, .2), R.L(4.2, 2.6, .2)], farbe, .5);
  }});
/* Belegt: Leine mit Kreuzschlägen über der Klampe, Rest als Kringel daneben */
def({id: 'belegt', name: 'Leine belegt', gruppe: 'Leinen', arten: ['klampe'], zeichne(c, R, pl) {
  const [ox, oy] = aussen(pl), qx = -oy, qy = ox, P0 = (a, b, z) => [pl.u + qx * a + ox * b, pl.v + qy * a + oy * b, pl.z + z];
  let s = c.box(pl.u - 1.6, pl.u + 1.6, pl.v - .5, pl.v + .5, pl.z - .3, pl.z + .5, '#4a4f55');
  s += seil(c, [P0(-1.4, -.6, .6), P0(1.4, .6, .6)], '#d9c48f', .45) + seil(c, [P0(-1.4, .6, .6), P0(1.4, -.6, .6)], '#d9c48f', .45) + seil(c, [P0(-1.2, 0, .8), P0(1.2, 0, .8)], '#d9c48f', .45);
  const pts = Array.from({length: 16}, (_, i) => { const w = i / 16 * Math.PI * 2; return P0(Math.cos(w) * 1.6, -2.8 + Math.sin(w) * 1.4, .2); });
  return s + seil(c, pts, '#d9c48f', .45, true);
}});
/* Festmacher: Leine von der Klampe über Bord nach unten, leicht durchhängend (als läge das Boot an einem Steg) */
def({id: 'festmacher', name: 'Festmacher über Bord', gruppe: 'Leinen', arten: ['klampe'], zeichne(c, R, pl) {
  const [ox, oy] = aussen(pl), L = 16, pts = [];
  for (let i = 0; i <= 12; i++) { const k = i / 12, d = L * k, z = pl.z + .6 - (pl.z + 1.5) * k - Math.sin(Math.PI * k) * 3 + Math.sin(c.t * 1.3 + k * 3) * .3 * k; pts.push([pl.u + ox * (1.2 + d), pl.v + oy * (1.2 + d), z]); }
  return c.box(pl.u - 1.6, pl.u + 1.6, pl.v - .5, pl.v + .5, pl.z - .3, pl.z + .5, '#4a4f55') + seil(c, [[pl.u, pl.v, pl.z + .7], ...pts], '#e8dfc4', .55);
}});

/* ---------- Fender ---------- */
const fenderEins = (c, R, x, farbe, haengen, gr = 1) => {
  const oben = [x, .9, 0], unten = [x, 1.4, -haengen];
  return R.linie([x, 0, .2], oben, '#e8dfc4', .25) + R.linie(oben, [x, 1.2, -haengen + 2.8 * gr], '#e8dfc4', .25)
    + R.rohr([x, 1.3, -haengen + 2.6 * gr], [x, 1.4, -haengen - 2.6 * gr], 1.25 * gr, farbe) + R.linie([x - .6 * gr, 1.3, -haengen + 1.2], [x - .6 * gr, 1.4, -haengen - 1.6], '#fff', .25 * gr);
};
/* Wie tief ein Fender hängt: an der Wand knapp darunter, an der Reling bis kurz über das Wasser (Platz-Höhe minus 5) */
const tiefe = pl => pl.art === 'wand' ? 3 : (pl.haengen || Math.max(4, pl.z - 5));
def({id: 'fender', name: 'Fender (blau)', gruppe: 'Fender', arten: ['reling', 'wand'], zeichne(c, R, pl) { return fenderEins(c, R, 0, '#2f6f8f', tiefe(pl)); }});
def({id: 'fenderSet', name: 'Drei bunte Fender', gruppe: 'Fender', arten: ['reling', 'wand'], zeichne(c, R, pl) { const w = Math.min(14, (pl.w || 16) * .6), h = tiefe(pl); return [['#e8642c', -w / 2], ['#2f6f8f', 0], ['#e2b23c', w / 2]].map(([f, x]) => fenderEins(c, R, x, f, h, .9)).join(''); }});
def({id: 'reifen', name: 'Alter Autoreifen', gruppe: 'Fender', arten: ['reling', 'wand'], zeichne(c, R, pl) {
  const h = tiefe(pl) - .5, m = [0, 1.3, -h], aus = R.ring(m, [1, 0, 0], [0, 0, 1], 2.6, 18), inn = R.ring(m, [1, 0, 0], [0, 0, 1], 1.3, 18);
  return R.linie([0, 0, .2], [0, 1.2, -h + 2.6], '#e8dfc4', .3) + `<path d="${c.pfad(aus.map(p => c.Pw(...p)))} ${c.pfad(inn.map(p => c.Pw(...p)))}" fill="#2a2a2a" fill-rule="evenodd"${c.tin(.7)}/>`
    + `<path d="${c.pfad(R.ring(m, [1, 0, 0], [0, 0, 1], 2, 18).map(p => c.Pw(...p)))}" fill="none" stroke="#555" stroke-width="${r1(.5 * R.f)}" stroke-dasharray="${r1(.6 * R.f)} ${r1(.5 * R.f)}"/>`;
}});

/* ---------- Rettung ---------- */
def({id: 'rettungsring', name: 'Rettungsring', gruppe: 'Rettung', arten: ['reling', 'wand', 'heck', 'spiegel'], zeichne(c, R, pl) {
  const m = pl.art === 'heck' ? [0, .6, 2.8] : pl.art === 'reling' ? [0, .7, -2.4] : [0, .4, 0], r = 2.7;
  const pts = R.ring(m, [1, 0, 0], [0, 0, 1], r, 20).map(p => c.Pw(...p)), d = 'M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z', w = r1(1.25 * R.f);
  return (pl.art === 'heck' ? R.linie([-1.6, .6, 0], [-1.6, .6, 1], '#8d969c', .4) + R.linie([1.6, .6, 0], [1.6, .6, 1], '#8d969c', .4) : '')
    + `<path d="${d}" fill="none" stroke="${TINTE}" stroke-width="${r1(1.25 * R.f + 1.2)}"/><path d="${d}" fill="none" stroke="#e8642c" stroke-width="${w}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-dasharray="${r1(1.9 * R.f)} ${r1(2.4 * R.f)}"/>`
    + seil(c, R.ring(m, [1, 0, 0], [0, 0, 1], r * 1.08, 20), '#e8dfc4', .12, true);
}});
def({id: 'rettungsinsel', name: 'Rettungsinsel', gruppe: 'Rettung', arten: ['vordeck', 'dach', 'heck'], zeichne(c, R) {
  return R.box(-3.2, 3.2, -1.6, 1.6, 0, .6, '#8d969c') + R.rohr([-2.8, 0, 2], [2.8, 0, 2], 1.9, '#f3f1ea')
    + R.rohr([-.3, 0, 2], [.3, 0, 2], 1.95, '#c0392b');
}});
def({id: 'bootshaken', name: 'Bootshaken', gruppe: 'Rettung', arten: ['reling', 'dach', 'vordeck'], zeichne(c, R, pl) {
  const L = Math.min(12, (pl.w || 14) * .5), z = pl.art === 'reling' ? -.3 : .6;
  return R.rohr([-L, 0, z], [L, 0, z], .3, '#a9754b') + R.linie([L, 0, z], [L + 1.2, 0, z + .6], '#8d969c', .45) + R.linie([L + .4, 0, z], [L + .9, 0, z - .6], '#8d969c', .4);
}});

/* ---------- Ausrüstung ---------- */
def({id: 'puetz', name: 'Pütz (Eimer)', gruppe: 'Ausrüstung', arten: FLACH, zeichne(c, R) {
  const p0 = R.p(-1.5, 0, 2.7), p1 = R.p(1.5, 0, 2.7), pm = R.p(0, 0, 4.4);
  return zyl(R, 0, 0, 0, 2.7, 1.15, 1.5, '#e8642c', '#7a2e12') + `<path d="M${r1(p0[0])} ${r1(p0[1])}Q${r1(pm[0])} ${r1(pm[1] - 6 * pm[3] * .2)} ${r1(p1[0])} ${r1(p1[1])}" fill="none" stroke="#8d969c" stroke-width="${r1(.3 * pm[3])}"/>`;
}});
def({id: 'fischkiste', name: 'Fischkisten', gruppe: 'Ausrüstung', arten: FLACH, zeichne(c, R) {
  return R.box(-2.8, 2.8, -1.9, 1.9, 0, 1.8, '#3b6e9e', '#2c5478') + R.box(-2.6, 2.6, -1.7, 1.7, 1.8, 3.4, '#3b6e9e', '#2c5478') + R.box(-2.4, 2.4, -1.5, 1.5, 3.2, 3.3, '#9fb9c9');
}});
def({id: 'holzkiste', name: 'Holzkiste', gruppe: 'Ausrüstung', arten: FLACH, zeichne(c, R) {
  return R.box(-2.2, 2.2, -1.6, 1.6, 0, 2.6, '#b58350', '#c99764') + R.linie([-2.2, 1.6, 1.3], [2.2, 1.6, 1.3], '#7a4d2a', .25) + R.linie([2.2, -1.6, 1.3], [2.2, 1.6, 1.3], '#7a4d2a', .25);
}});
def({id: 'kanister', name: 'Reservekanister', gruppe: 'Ausrüstung', arten: FLACH, zeichne(c, R) {
  return R.box(-1, 1, -1.6, 1.6, 0, 3.2, '#c0392b', '#a8301f') + R.rohr([-.2, -.9, 3.3], [-.2, .9, 3.3], .3, '#8e2a1d') + R.rohr([.3, 1.1, 3.2], [.3, 1.4, 3.8], .35, '#e2b23c');
}});
def({id: 'hummerkorb', name: 'Hummerkorb', gruppe: 'Ausrüstung', arten: FLACH, zeichne(c, R) {
  let s = R.flaeche([[-3, -1.8, .05], [3, -1.8, .05], [3, 1.8, .05], [-3, 1.8, .05]], '#5d4a36', [0, 0, 1]);
  const bog = x => Array.from({length: 9}, (_, i) => { const w = Math.PI * i / 8; return [x, -Math.cos(w) * 1.8, Math.sin(w) * 2.2]; });
  for (const x of [-3, -1, 1, 3]) s += R.zug(bog(x), '#3a6b5a', .32);
  for (let i = 1; i < 8; i++) { const w = Math.PI * i / 8; s += R.linie([-3, -Math.cos(w) * 1.8, Math.sin(w) * 2.2], [3, -Math.cos(w) * 1.8, Math.sin(w) * 2.2], '#b7c4a8', .12); }
  return s + R.zug(bog(3), '#3a6b5a', .32);
}});
def({id: 'kuehlbox', name: 'Kühlbox', gruppe: 'Ausrüstung', arten: FLACH, zeichne(c, R) { return R.box(-2.2, 2.2, -1.5, 1.5, 0, 2.4, '#f3f1ea') + R.box(-2.3, 2.3, -1.6, 1.6, 2.4, 3, '#2f6f8f'); }});
def({id: 'schlauchboot', name: 'Beiboot (Schlauchboot)', gruppe: 'Ausrüstung', arten: ['vordeck', 'dach'], zeichne(c, R) {
  const n = 16, ring = (sx, sy, z) => Array.from({length: n}, (_, i) => { const w = i / n * Math.PI * 2; return [Math.cos(w) * sx * (Math.cos(w) > 0 ? 1 : .8), Math.sin(w) * sy, z]; });
  return R.loft(ring(5, 2.2, .2), ring(5.4, 2.6, 1.6), '#8f949a') + R.flaeche(ring(5.4, 2.6, 1.6), '#8f949a', [0, 0, 1]) + R.flaeche(ring(4.2, 1.6, 1.62), '#c9ced2', [0, 0, 1]) + R.linie([-4, 0, 1.7], [4, 0, 1.7], '#6f7479', .3);
}});
def({id: 'grill', name: 'Relinggrill', gruppe: 'Gemütlich', arten: ['reling', 'heck'], zeichne(c, R) {
  const z0 = R.pl.art === 'reling' ? -.6 : 1, sm = [0, 1, 2].map(i => { const k = (c.t * .4 + i / 3) % 1; return R.p(Math.sin(k * 6 + i) * .8, .8, z0 + 3 + k * 7); });
  return R.linie([0, .8, z0 - 2], [0, .8, z0], '#8d969c', .4) + R.rohr([-1.6, .8, z0 + .9], [1.6, .8, z0 + .9], 1.1, '#2b2b2b') + sm.map((p, i) => `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r1((1 + i * .5) * p[3])}" fill="#d9d4ca" opacity="${.45 - i * .12}"/>`).join('');
}});
def({id: 'angel', name: 'Angel im Halter', gruppe: 'Gemütlich', arten: ['reling', 'heck', 'cockpit'], zeichne(c, R) {
  const tip = [5, 9, 12], tipW = R.L(...tip), wasser = [tipW[0] + 2, tipW[1] + 4, 0];
  return R.rohr([0, 0, 0], [0, .3, 1.6], .35, '#8d969c') + R.linie([0, .2, .8], tip, '#6b4a2a', .3) + c.linie(tipW, wasser, '#f2f2f2', .1);
}});
def({id: 'laterne', name: 'Sturmlaterne', gruppe: 'Gemütlich', arten: ['dach', 'heck', 'cockpit', 'vordeck'], zeichne(c, R) {
  const m = R.p(0, 0, 2), fl = .7 + .1 * Math.sin(c.t * 7);
  return zyl(R, 0, 0, 0, .5, 1.1, 1.1, '#5f6b4a') + zyl(R, 0, 0, .5, 2.8, .9, .9, '#f7e3a1', '#5f6b4a') + `<ellipse cx="${r1(m[0])}" cy="${r1(m[1])}" rx="${r1(.5 * m[3])}" ry="${r1(.8 * m[3] * fl)}" fill="#ffb43a"/>` + R.linie([0, 0, 2.8], [0, 0, 3.6], '#5f6b4a', .4);
}});
def({id: 'blumen', name: 'Geranien im Topf', gruppe: 'Gemütlich', arten: ['dach', 'heck', 'cockpit'], zeichne(c, R) {
  let s = zyl(R, 0, 0, 0, 1.8, .9, 1.25, '#c46a3d', '#5a3a22');
  [[-.6, -.3, 2.6], [.5, .2, 2.9], [0, .5, 3.4], [-.2, -.6, 3.2], [.7, -.4, 2.4]].forEach(([x, y, z], i) => { const p = R.p(x, y, z); s += `<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r1(.75 * p[3])}" fill="${i % 2 ? '#5f8f3a' : '#d9343a'}"${c.tin(.5)}/>`; });
  return s;
}});
def({id: 'waesche', name: 'Wäscheleine', gruppe: 'Gemütlich', arten: ['reling'], zeichne(c, R, pl) {
  const L = Math.min(12, (pl.w || 16) * .45), z = 3, durch = x => z - (1 - (x / L) ** 2) * .8;
  let s = R.linie([-L, 0, 0], [-L, 0, z + .3], '#8d969c', .3) + R.linie([L, 0, 0], [L, 0, z + .3], '#8d969c', .3) + R.zug(Array.from({length: 9}, (_, i) => { const x = -L + 2 * L * i / 8; return [x, 0, durch(x)]; }), '#e8dfc4', .12);
  [['#c0392b', -L * .65, 2.4, 2.2], ['#f3f1ea', -L * .2, 2, 2.8], ['#2f6f8f', L * .25, 1.4, 3.2], ['#e2b23c', L * .62, .8, 1.4]].forEach(([f, x, b, h]) => {
    const wehen = Math.sin(c.t * 2.2 + x) * .5;
    s += R.flaeche([[x - b / 2, 0, durch(x)], [x + b / 2, 0, durch(x)], [x + b / 2, wehen, durch(x) - h], [x - b / 2, wehen, durch(x) - h]], f, [0, 1, 0]);
  });
  return s;
}});

/* ---------- Flaggen und Mast ---------- */
/* Flagge am Stock: weht in Richtung dir (im Platz-Rahmen, z. B. nach achtern und etwas seitlich), Streifen von oben nach unten */
const flagge = (c, R, fuss, top, farben, dir, b = 5, h = 3.4, spitz = false) => {
  const n = farben.length, l = Math.hypot(dir[0], dir[1]), dx = dir[0] / l, dy = dir[1] / l;
  const at = (k, z) => { const w = Math.sin(c.t * 3.2 - k * 2.6) * .55 * k; return [top[0] + dx * b * k - dy * w, top[1] + dy * b * k + dx * w, z - .25 * k]; };
  let s = R.linie(fuss, [top[0], top[1], top[2] + .4], '#6b4a2a', .35);
  for (let i = 0; i < n; i++) { const z0 = top[2] - h * i / n, z1 = top[2] - h * (i + 1) / n, pts = [];
    for (let k = 0; k <= 4; k++) pts.push(at(k / 4, spitz ? top[2] - h / 2 + (z0 - top[2] + h / 2) * (1 - k / 4) : z0));
    for (let k = 4; k >= 0; k--) pts.push(at(k / 4, spitz ? top[2] - h / 2 + (z1 - top[2] + h / 2) * (1 - k / 4) : z1));
    s += R.flaeche(pts, farben[i], null); }
  return s;
};
def({id: 'heckflagge', name: 'Nationalflagge am Flaggenstock', gruppe: 'Flaggen', arten: ['heck', 'spiegel'], zeichne(c, R, pl) {
  const sp = pl.art === 'spiegel', fuss = sp ? [0, .4, 1] : [0, 0, 0], top = sp ? [0, 2.4, 12] : [0, 1.8, 10];
  /* am Spiegel zeigt y nach außen (achtern), auf dem Heck nach achtern: weht nach achtern und etwas zur Seite, damit man sie von der Seite und von achtern sieht */
  return flagge(c, R, fuss, top, ['#222', '#dd0000', '#ffce00'], [.6, .8]);
}});
def({id: 'stander', name: 'Stander (Wimpel)', gruppe: 'Flaggen', arten: ['mast'], zeichne(c, R) {
  return flagge(c, R, [0, 0, 0], [0, 0, 3.2], ['#2f4f80', '#f3f1ea', '#2f4f80'], [.45, .9], 5.5, 2.4, true);
}});
def({id: 'radarreflektor', name: 'Radarreflektor', gruppe: 'Flaggen', arten: ['mast'], zeichne(c, R) {
  const z = -3, a = 1.7;
  return R.flaeche([[0, 0, z + a], [a, 0, z], [0, 0, z - a], [-a, 0, z]], '#c9ced2', [0, -1, 0]) + R.flaeche([[0, 0, z + a], [0, a, z], [0, 0, z - a], [0, -a, z]], '#9ea6ac', [1, 0, 0]) + R.linie([0, 0, z + a], [0, 0, 0], '#5f5446', .25);
}});
def({id: 'windex', name: 'Windanzeiger', gruppe: 'Flaggen', arten: ['mast'], zeichne(c, R) {
  const w = Math.sin(c.t * .7) * .5 + .4, e = [Math.cos(w) * 3, Math.sin(w) * 3, 1.6];
  return R.linie([0, 0, 0], [0, 0, 1.6], '#3a3a3a', .25) + R.linie([0, 0, 1.6], e, '#3a3a3a', .2) + R.flaeche([e, [e[0] + .8, e[1] + .4, 2.4], [e[0] + .8, e[1] + .4, 1.2]], '#d6362b', null);
}});
def({id: 'ukwantenne', name: 'UKW-Antenne', gruppe: 'Flaggen', arten: ['mast', 'dach', 'heck'], zeichne(c, R) { return R.linie([0, 0, 0], [0, 0, 12], '#f3f1ea', .35) + R.linie([0, 0, 0], [0, 0, 1.6], '#3a3a3a', .5); }});

/* ---------- Tiere (aus figuren.js, im selben Stil wie die Crew) ---------- */
def({id: 'katzeSchlaeft', name: 'Backbord schläft', gruppe: 'Tiere', arten: FLACH, zeichne(c, R) { return tier(c, R, 'backbord', 'liegen', 1); }});
def({id: 'katzeSitzt', name: 'Backbord sitzt', gruppe: 'Tiere', arten: [...FLACH, 'reling'], zeichne(c, R, pl) { return tier(c, R, 'backbord', 'sitzen', 1, 0, 0, pl.art === 'reling' ? .1 : 0); }});
def({id: 'katzePutzt', name: 'Backbord putzt sich', gruppe: 'Tiere', arten: FLACH, zeichne(c, R) { return tier(c, R, 'backbord', 'putzen', 1); }});
def({id: 'klabauter', name: 'Klabauter sitzt', gruppe: 'Tiere', arten: ['reling', 'mast', 'heck', 'dach'], zeichne(c, R) { return tier(c, R, 'klabauter', 'sitzen', .8); }});
def({id: 'moewe', name: 'Möwe', gruppe: 'Tiere', arten: ['mast', 'reling', 'heck', 'dach', 'vordeck'], zeichne(c, R) { return tier(c, R, 'moewe', Math.sin(c.t * .5) > .6 ? 'schreien' : 'sitzen', 1.1); }});
})();
