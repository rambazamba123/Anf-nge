/* ==========================================================================
   Skipper – Boots-Baukasten, Kern (Entwurf v5.97, Auftrag A127–A131)
   Nutzer 05.12.2026: „Schiff in 3D mit wechselbaren Items versehen … Mehrere Vorschläge, auch das gesamte Schiff nochmal überdenken …
   3 ganz unterschiedliche Boote … die modular austauschbar sein müssen. Auch mit den Upgrades … Im nächsten Schritt integrieren wir das.“

   Gleiche Rechnung wie raum.js (Kamera schräg von oben, P() auf den Bildschirm, Körper als Loft zwischen Ringen), aber als
   Baukasten: Jedes Boot meldet sich mit BOOTKERN.neuesBoot({...}) an, jeder Gegenstand mit BOOTKERN.neuesDing({...}).
   Ein Boot hat Plätze (vordeck, dach, mast, reling, wand, heck, klampe …). Ein Ding passt auf jeden Platz der passenden Art,
   egal auf welchem Boot. So lassen sich Boote tauschen, ohne die Dinge neu zu zeichnen.

   Koordinaten am Boot (lokal): u quer (+ = Steuerbord), v längs (Bug bei v < 0, Heck bei v > 0), z hoch (0 = Wasserlinie).
   1 Einheit ≈ 8 cm (die Frieda ist 100 lang = 8 m).
   ========================================================================== */
(() => {
'use strict';
if (window.BOOTKERN) return;
const r1 = n => Math.round(n * 10) / 10;
const TINTE = '#4a2f1c';
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(a => a / l); };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const LICHT_OBEN = norm([-.45, -.55, .7]), LICHT_VORN = norm([-.35, .75, .55]);

/* ---------- Kamera ---------- */
function P(K, x, y, z = 0) {
  const dx = x - K.x, dy = y - K.y, c = Math.cos(K.yaw), s = Math.sin(K.yaw);
  const xr = dx * c - dy * s, yr = dx * s + dy * c, se = Math.sin(K.e), ce = Math.cos(K.e);
  const tiefe = K.D - yr * ce - z * se, f = K.s * K.D / Math.max(40, tiefe);
  return [K.W / 2 + f * xr, K.cy + f * (yr * se - z * ce), tiefe, f];
}
function blick(K) { const c = Math.cos(K.yaw), s = Math.sin(K.yaw), ce = Math.cos(K.e), se = Math.sin(K.e); return [-ce * s, -ce * c, -se]; }
/* Blick-Arten: schraeg (Standard der App), seite (Boot quer, Bug links), heck (von achtern), bug (von vorn), oben (Draufsicht).
   Gibt Kamera K und den Kurs, den das Boot dafür haben muss. nah: 0 Total, 1 Halbnah, 2 Nah */
function kamera(W, H, art = 'schraeg', nah = 0, laenge = 100) {
  const zoom = [1, 1.5, 2.2][nah] * 100 / Math.max(60, laenge);
  const K = {W, H, x: 0, y: 0, D: 900, yaw: 0, e: .62, s: 2.35 * zoom * W / 400, cy: H * .52};
  let kurs = 0;
  if (art === 'schraeg') { K.yaw = .55; K.e = .62; kurs = -.35; }
  else if (art === 'seite') { K.e = .07; kurs = -Math.PI / 2; K.s *= .95; K.cy = H * .6; }
  else if (art === 'heck') { K.e = .09; kurs = 0; K.s *= 1.55; K.cy = H * .62; }
  else if (art === 'bug') { K.e = .09; kurs = Math.PI; K.s *= 1.55; K.cy = H * .62; }
  else if (art === 'oben') { K.e = Math.PI / 2 - .04; kurs = -Math.PI / 2; K.s *= 1.05; K.cy = H * .5; }
  K.art = art; K.nah = nah;
  return {K, kurs};
}

/* ---------- Grundformen ---------- */
const pfad = pts => 'M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z';
const offen = pts => 'M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L');
const mix = (p, q, k) => p.map((a, i) => a + (q[i] - a) * k);

/* Kontext zum Zeichnen eines Bootes. b = {x, y, kurs, lage:{hub,nick,roll}, farben, upgrades, dinge, unterwasser, spiegel}.
   Liefert alles, was ein Boot und ein Ding zum Zeichnen braucht. */
function kontext(K, b, st, t, def) {
  const c = Math.cos(b.kurs), s = Math.sin(b.kurs), lg = b.lage || {hub: 0, nick: 0, roll: 0};
  const halbL = (def && def.laenge || 100) / 2, halbB = (def && def.breite || 38) / 2;
  const W = (u, v, z) => [b.x + u * c - v * s, b.y + u * s + v * c, z + lg.hub + lg.nick * (-v / halbL) + lg.roll * (u / halbB)];
  const Pw = (u, v, z) => P(K, ...W(u, v, z));
  const bl = blick(K), licht = (K.art === 'seite' || K.art === 'heck' || K.art === 'bug') ? LICHT_VORN : LICHT_OBEN;
  const hell = n => Math.max(0, dot(n, licht));
  const farben = Object.assign({}, def && def.farben, b.farben);
  const F = k => farben[k] || ({rumpf: '#fbf8f2', streifen: '#c0392b', unterwasser: '#1f3b63', deck: '#e9dcc0', holz: '#a9754b', metall: '#8d969c', dunkel: '#3b3f44', fenster: '#7fa6c2', dach: '#cfd6db', segel: '#f6f1e3', polster: '#2f6f8f', bronze: '#c9a24a'})[k] || '#999';
  const tin = (w = 1) => st.tinte ? ` stroke="${TINTE}" stroke-width="${r1(st.w * w * 10) / 10}" stroke-linejoin="round"` : '';
  /* lokale Richtung → Welt (für Normalen) */
  const R = n => [n[0] * c - n[1] * s, n[0] * s + n[1] * c, n[2]];
  const zuUns = nLokal => dot(R(nLokal), bl) < 0;
  /* Fläche mit Licht: pts lokal [u,v,z], n lokal (Normalen zeigen nach außen) */
  function flaeche(pts, farbe, n, extra = '') {
    const q = pts.map(p => Pw(...p)), d = pfad(q), sch = n ? (1 - hell(R(n))) * .5 : 0;
    return `<path d="${d}" fill="${farbe}"${tin()}${extra}/>` + (sch > .02 ? `<path d="${d}" fill="#1b1209" opacity="${Math.round(sch * 100) / 100}"/>` : '');
  }
  /* Seitenwände zwischen zwei Ringen gleicher Punktzahl (lokal), nur die sichtbaren, von hinten nach vorn */
  function loft(unten, oben, farbe, deko) {
    const mu = oben.reduce((a, p) => a + p[0], 0) / oben.length, mv = oben.reduce((a, p) => a + p[1], 0) / oben.length, out = [];
    for (let i = 0; i < unten.length; i++) {
      const j = (i + 1) % unten.length, a = oben[i], e = oben[j];
      let n = norm([e[1] - a[1], -(e[0] - a[0]), 0]);
      if (n[0] * ((a[0] + e[0]) / 2 - mu) + n[1] * ((a[1] + e[1]) / 2 - mv) < 0) n = [-n[0], -n[1], 0];
      if (!zuUns(n)) continue;
      const q = [unten[i], unten[j], oben[j], oben[i]];
      out.push({t: q.reduce((a2, p) => a2 + Pw(...p)[2], 0) / 4, s: flaeche(q, farbe, n) + (deko ? deko(unten[i], unten[j], oben[j], oben[i], n) : '')});
    }
    return out.sort((x, y) => y.t - x.t).map(o => o.s).join('');
  }
  const deckel = (ring, farbe, extra = '') => flaeche(ring, farbe, [0, 0, 1], extra);
  /* Quader (lokal, achsparallel): u0..u1, v0..v1, z0..z1 */
  const box = (u0, u1, v0, v1, z0, z1, farbe, dach) => { const g = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
    return loft(g.map(([u, v]) => [u, v, z0]), g.map(([u, v]) => [u, v, z1]), farbe) + deckel(g.map(([u, v]) => [u, v, z1]), dach || farbe); };
  const linie = (a, e, farbe, w = 1) => { const p = Pw(...a), q = Pw(...e); return `<path d="M${r1(p[0])} ${r1(p[1])}L${r1(q[0])} ${r1(q[1])}" stroke="${farbe}" stroke-width="${r1(Math.max(.3, w * p[3]) * 10) / 10}" stroke-linecap="round"/>`; };
  const zug = (pts, farbe, w = 1, zu = false) => { const q = pts.map(p => Pw(...p)); return `<path d="${zu ? pfad(q) : offen(q)}" fill="none" stroke="${farbe}" stroke-width="${r1(Math.max(.3, w * q[0][3]) * 10) / 10}" stroke-linejoin="round" stroke-linecap="round"/>`; };
  /* Kreis um mid (lokal) in der Ebene a1, a2 (lokale Richtungen), Radius r → lokale Punkte */
  const ring = (mid, a1, a2, r, n = 16) => Array.from({length: n}, (_, i) => { const w = i / n * Math.PI * 2; return [0, 1, 2].map(k => mid[k] + (a1[k] * Math.cos(w) + a2[k] * Math.sin(w)) * r); });
  const scheibe = (mid, a1, a2, r, farbe, n = 16) => `<path d="${pfad(ring(mid, a1, a2, r, n).map(p => Pw(...p)))}" fill="${farbe}"${tin(.7)}/>`;
  /* Zylinder entlang einer Achse (z.B. Mast, Rohr): von a nach e, Radius r; als breite Linie mit Lichtkante */
  const rohr = (a, e, r, farbe) => { const p = Pw(...a), q = Pw(...e), w = Math.max(.5, 2 * r * p[3]); return `<path d="M${r1(p[0])} ${r1(p[1])}L${r1(q[0])} ${r1(q[1])}" stroke="${st.tinte ? TINTE : farbe}" stroke-width="${r1(w + (st.tinte ? st.w * 1.4 : 0))}" stroke-linecap="round"/><path d="M${r1(p[0])} ${r1(p[1])}L${r1(q[0])} ${r1(q[1])}" stroke="${farbe}" stroke-width="${r1(w)}" stroke-linecap="round"/>`; };
  const text = (pos, txt, gr, farbe, o = {}) => { const p = Pw(...pos); const sx = o.sx != null ? o.sx : 1; return `<g transform="translate(${r1(p[0])} ${r1(p[1])}) scale(${Math.round(sx * 100) / 100} 1)"><text text-anchor="${o.anker || 'middle'}" font-family="${o.font || 'Georgia,serif'}" font-weight="700" font-size="${r1(gr * p[3])}" fill="${farbe}">${txt}</text></g>`; };

  /* Rumpf als eine glatte Fläche (wie raum.js rumpfGlatt, A115): zwischen Ring unten und Ring oben, je sichtbarem Stück ein Pfad mit weichem Lichtverlauf.
     o.baender = [[k0, k1, farbe], …] Streifen als Anteil der Höhe (0 = unten, 1 = oben). */
  let vNr = 0;
  function rumpf(ru, ro, farbe, o = {}) {
    const n = ru.length, sicht = [], li = [];
    const mu = ro.reduce((a, p) => a + p[0], 0) / n, mv = ro.reduce((a, p) => a + p[1], 0) / n;
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = ro[i], e = ro[j], a2 = ru[i], e2 = ru[j];
      /* Normale aus beiden Kanten: oben und unten (ausgestellte Bordwände zeigen etwas nach oben) */
      const kante = [e[0] - a[0], e[1] - a[1], e[2] - a[2]], hoch = [(a[0] + e[0] - a2[0] - e2[0]) / 2, (a[1] + e[1] - a2[1] - e2[1]) / 2, (a[2] + e[2] - a2[2] - e2[2]) / 2];
      let nn = norm([kante[1] * hoch[2] - kante[2] * hoch[1], kante[2] * hoch[0] - kante[0] * hoch[2], kante[0] * hoch[1] - kante[1] * hoch[0]]);
      if (nn[0] * ((a[0] + e[0]) / 2 - mu) + nn[1] * ((a[1] + e[1]) / 2 - mv) < 0) nn = nn.map(x => -x);
      sicht[i] = zuUns(nn); li[i] = hell(R(nn)); }
    const laeufe = [];
    for (let i = 0; i < n; i++) if (sicht[i] && !sicht[(i - 1 + n) % n]) { const r = []; for (let k = i; sicht[k] && r.length < n; k = (k + 1) % n) r.push(k); laeufe.push(r); }
    if (!laeufe.length && sicht[0]) laeufe.push([...Array(n).keys()]);
    const zugS = pts => pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L');
    let out = '';
    for (const r of laeufe) {
      const ecken = [...r, (r[r.length - 1] + 1) % n], oben = ecken.map(k => Pw(...ro[k])), unten = ecken.map(k => Pw(...ru[k]));
      const d = 'M' + zugS([...oben, ...unten.slice().reverse()]) + 'Z', xs = [...oben, ...unten].map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), id = (st.uid || 'bk') + 'r' + (vNr++);
      const stops = r.map((k, i) => [((oben[i][0] + oben[i + 1][0]) / 2 - x0) / ((x1 - x0) || 1), (1 - li[k]) * .5]).sort((a, e) => a[0] - e[0]);
      out += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${r1(x0)}" y1="0" x2="${r1(x1)}" y2="0">${stops.map(([of, dd]) => `<stop offset="${Math.round(of * 1000) / 1000}" stop-color="#1b1209" stop-opacity="${Math.round(dd * 100) / 100}"/>`).join('')}</linearGradient>`
        + `<path d="${d}" fill="${farbe}"/>` + (o.baender || []).map(([k0, k1, fb]) => `<path d="M${zugS([...ecken.map(k => Pw(...mix(ru[k], ro[k], k0))), ...ecken.slice().reverse().map(k => Pw(...mix(ru[k], ro[k], k1)))])}Z" fill="${fb}"/>`).join('')
        + `<path d="${d}" fill="url(#${id})"/>`;
      if (st.tinte && !b.spiegel) out += `<path d="${d}" fill="none" stroke="${TINTE}" stroke-width="${st.w}" stroke-linejoin="round"/>`;
    }
    return out;
  }

  /* Schiffsschraube (A125, Nutzer 05.12.2026: „ist in der Rückansicht eine Scheibe, Schraube machen“): Blätter mit Steigung um eine Achse längs v.
     o = {u, v, z, r (Radius), n (Blätter, 3), dreh (Winkel), nabe}. Von achtern sieht man die Blätter, von der Seite schmale, schräge Blätter. */
  function schraube(o) {
    const {u = 0, v, z, r = 3.6, n = 3, dreh = 0} = o, rh = r * .26, teile = [];
    for (let i = 0; i < n; i++) {
      const phi = dreh + i * Math.PI * 2 / n, vorn = [], hinten = [];
      for (let k = 0; k <= 8; k++) { const rho = rh + (r - rh) * k / 8, bt = .62 * Math.pow(Math.sin(Math.PI * Math.min(.98, k / 8 * .92 + .06)), .7) + .1;
        const pt = (th, dv) => [u + rho * Math.cos(th), v + dv, z + rho * Math.sin(th)];
        vorn.push(pt(phi + bt, -.55 * bt * rho)); hinten.unshift(pt(phi - bt * .75, .4 * bt * rho)); }
      const pts = [...vorn, ...hinten], mid = Pw(u + Math.cos(phi) * r * .6, v, z + Math.sin(phi) * r * .6);
      teile.push({t: mid[2], s: `<path class="rb-blatt" d="${pfad(pts.map(p => Pw(...p)))}" fill="${F('bronze')}"${tin(.6)}/>`});   /* Klasse wie raum.js (Rauchtest A125) */
    }
    const nb = Pw(u, v + 1.2, z), nv = Pw(u, v - 1.4, z), wN = Math.max(1, 2 * rh * 1.1 * nb[3]);
    const nabe = `<path d="M${r1(nv[0])} ${r1(nv[1])}L${r1(nb[0])} ${r1(nb[1])}" stroke="${st.tinte ? TINTE : '#7a5a1e'}" stroke-width="${r1(wN + (st.tinte ? st.w * 1.2 : 0))}" stroke-linecap="round"/><path d="M${r1(nv[0])} ${r1(nv[1])}L${r1(nb[0])} ${r1(nb[1])}" stroke="#a8812f" stroke-width="${r1(wN)}" stroke-linecap="round"/>`;
    const tN = Pw(u, v, z)[2];
    return teile.filter(x => x.t > tN).map(x => x.s).join('') + nabe + teile.filter(x => x.t <= tN).map(x => x.s).join('');
  }

  /* Teile sammeln: Grundkörper zuerst (rumpfTeil), alles andere nach Tiefe sortiert (teil) */
  const basis = [], teile = [];
  const rumpfTeil = svg => { basis.push(svg); };
  const teil = (pos, svg, dt = 0) => { if (svg) teile.push({t: Pw(...pos)[2] + dt, s: svg}); };

  /* Platz-Rahmen: ein Ding zeichnet in eigenen Koordinaten (x quer zum Platz, y längs, z hoch), der Rahmen setzt es aufs Boot.
     pl = {art, u, v, z, dreh (Drehung um z, rad, 0 = x zeigt nach Steuerbord, y nach achtern), w, d (Größe)}.
     Regel für Wand, Reling und Spiegel: y zeigt nach außen. Also Steuerbord dreh = -π/2, Backbord dreh = +π/2, Spiegel dreh = 0, vorn (Bug) dreh = π. */
  function rahmen(pl) {
    const dr = pl.dreh || 0, cd = Math.cos(dr), sd = Math.sin(dr);
    const ax = pl.ax || [cd, sd, 0], ay = pl.ay || [-sd, cd, 0], az = pl.az || [0, 0, 1];
    const L = (x, y, zz) => [pl.u + ax[0] * x + ay[0] * y + az[0] * zz, pl.v + ax[1] * x + ay[1] * y + az[1] * zz, pl.z + ax[2] * x + ay[2] * y + az[2] * zz];
    const p = (x, y, zz) => Pw(...L(x, y, zz));
    const Ln = n => [ax[0] * n[0] + ay[0] * n[1] + az[0] * n[2], ax[1] * n[0] + ay[1] * n[1] + az[1] * n[2], ax[2] * n[0] + ay[2] * n[1] + az[2] * n[2]];
    return {pl, L, p, f: p(0, 0, 0)[3],
      flaeche: (pts, farbe, n, ex) => flaeche(pts.map(q => L(...q)), farbe, n ? Ln(n) : null, ex),
      box: (x0, x1, y0, y1, z0, z1, farbe, dach) => { const g = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; return loft(g.map(([x, y]) => L(x, y, z0)), g.map(([x, y]) => L(x, y, z1)), farbe) + flaeche(g.map(([x, y]) => L(x, y, z1)), dach || farbe, az); },
      loft: (u0, o0, farbe, deko) => loft(u0.map(q => L(...q)), o0.map(q => L(...q)), farbe, deko),
      linie: (a, e, farbe, w) => linie(L(...a), L(...e), farbe, w),
      zug: (pts, farbe, w, zu) => zug(pts.map(q => L(...q)), farbe, w, zu),
      rohr: (a, e, r, farbe) => rohr(L(...a), L(...e), r, farbe),
      ring: (mid, a1, a2, r, n) => ring(L(...mid), Ln(a1), Ln(a2), r, n),
      scheibe: (mid, a1, a2, r, farbe, n) => scheibe(L(...mid), Ln(a1), Ln(a2), r, farbe, n),
      zuUns: n => zuUns(Ln(n))};
  }
  return {K, b, st, t, def, W, Pw, F, R, bl, hell, zuUns, tin, TINTE, flaeche, loft, deckel, box, linie, zug, ring, scheibe, rohr, text, rumpf, schraube, rumpfTeil, teil, rahmen, basis, teile, mix, pfad, r1};
}

/* ---------- Register ---------- */
const BOOTE = {}, DINGE = {};
/* Boot anmelden. def = {
     id, name, untertitel, laenge (Einheiten), breite, farben {…}, farbNamen {…},
     upgrades: {gruppe: {name, wahl: {id: name, …}, std}},
     plaetze: {id: {art, u, v, z, dreh, w, d, name}},   art ∈ vordeck, dach, cockpit, mast, reling, wand, spiegel, klampe, heck
     crew: {steuer: {u, v, z, pose}, …},
     wasserlinie: [[u, v], …]  (Umriss an der Wasserlinie, für Schatten und Schnitt),
     bauen(ctx, b)  zeichnet Rumpf, Aufbauten und gewählte Upgrades (ctx.rumpfTeil, ctx.teil) }  */
function neuesBoot(def) { BOOTE[def.id] = def; return def; }
/* Ding anmelden. def = {id, name, gruppe, arten: ['vordeck', …], zeichne(ctx, R, platz)}; R = ctx.rahmen(platz) */
function neuesDing(def) { DINGE[def.id] = def; return def; }

/* Ein Boot ganz zeichnen: Grundkörper, dann Upgrades und Dinge, nach Tiefe sortiert. Gibt einen SVG-Text zurück. */
function zeichneBoot(K, b, st, t) {
  const def = BOOTE[b.typ]; if (!def) return '';
  const ctx = kontext(K, b, st, t, def);
  def.bauen(ctx, b);
  /* v5.99 (A145): mehrere Dinge je Platz (Liste); sie stehen nebeneinander längs des Platzes */
  if (!b.spiegel) for (const [pid, wert] of Object.entries(b.dinge || {})) {
    const pl0 = def.plaetze[pid]; if (!pl0) continue;
    const liste = [].concat(wert || []).filter(did => DINGE[did] && DINGE[did].arten.includes(pl0.art)), n = liste.length;
    liste.forEach((did, k) => {
      const ab = n > 1 ? (k - (n - 1) / 2) * Math.min(7, Math.max(3.5, (pl0.w || 10) / n)) : 0, dr = pl0.dreh || 0;
      const pl = ab ? {...pl0, u: pl0.u + Math.cos(dr) * ab, v: pl0.v + Math.sin(dr) * ab} : pl0;
      const R = ctx.rahmen(pl); try { ctx.teil([pl.u, pl.v, pl.z], DINGE[did].zeichne(ctx, R, pl), pl.dt || 0); } catch (e) { console.warn('Ding', did, e); }
    });
  }
  ctx.teile.sort((x, y) => y.t - x.t);
  return ctx.basis.join('') + ctx.teile.map(x => x.s).join('');
}
/* Schatten des Bootes auf dem Wasser (Umriss der Wasserlinie, etwas versetzt) */
function schatten(K, b) {
  const def = BOOTE[b.typ]; if (!def || !def.wasserlinie) return '';
  const ctx = kontext(K, b, {}, 0, def);
  return `<path d="${pfad(def.wasserlinie.map(([u, v]) => { const w = ctx.W(u * 1.03, v * 1.03, 0); return P(K, w[0] + 5, w[1] + 7, 0); }))}" fill="#0d2233" opacity=".18"/>`;
}
/* Papiertheater-Schatten (A122): dieselbe Zeichnung einfarbig dunkel, etwas nach rechts oben versetzt, als läge die Pappe vor einer Platte */
function papierSchatten(svg, dx, dy, deck = .28) {
  const s = svg.replace(/<linearGradient[\s\S]*?<\/linearGradient>/g, '').replace(/(fill|stroke)="(?!none)[^"]*"/g, '$1="#1d140c"').replace(/opacity="[^"]*"/g, '').replace(/ class="[^"]*"/g, '').replace(/ style="[^"]*"/g, '');
  return `<g transform="translate(${r1(dx)} ${r1(dy)})" opacity="${deck}" fill="#1d140c">${s}</g>`;   /* Klassen weg: die Tiere aus figuren.js färben über CSS */
}

window.BOOTKERN = {P, blick, kamera, kontext, neuesBoot, neuesDing, zeichneBoot, schatten, papierSchatten, BOOTE, DINGE, TINTE, r1, pfad, norm, dot, mix};
})();
