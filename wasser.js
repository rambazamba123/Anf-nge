/* ==========================================================================
   Skipper – Wellen (v5.93, seit v5.96 nur noch die Rechnung; Aufträge A109, A121, A122)
   Sechs Sinuswellen je Seegang (Spiegelglatt, Leicht, Mittel, Rau), die längeren mit spitzeren Kämmen. Dieselbe Rechnung hebt, nickt und
   rollt das Boot (lage) und gibt den Wellenreihen in kulissen.js ihre Dünung (hoehe). Das Wasser auf der Grafikkarte (v5.93–v5.95)
   ist entfernt: Der Nutzer hat sich für den Papier-Stil entschieden (Nachricht 12, 05.12.2026: „lösch die anderen Stile“).
   WASSERGL.hoehe(see, x, y, t, minL) · WASSERGL.lage(see, b, t)
   ========================================================================== */
(() => {
'use strict';
if (window.WASSERGL) return;

/* ---------- Wellen (gemeinsam für Shader und Schaukeln) ---------- */
/* Je Welle: Richtung x, y (Laufrichtung), Länge L (Welt-Einheiten; das Boot ist 100 lang, also 1 Einheit ≈ 8 cm), Höhe A, Form (2 = spitzer Kamm) */
const G = 122.6, TEMPO = .55, PHASE = [0, 1.7, 4.1, 2.6, 5.3, .9];
const SEEGANG = [
  [[.28, 1, 260, .28, 2], [-.55, 1, 110, .12, 1], [.9, .45, 46, .05, 1], [-.2, 1, 23, .025, 1], [.7, -.7, 13, .012, 1], [-.85, .5, 9, .008, 1]],
  [[.28, 1, 300, 1.5, 2], [-.45, 1, 150, .7, 2], [.85, .6, 72, .3, 1], [-.15, 1, 36, .14, 1], [.7, -.4, 19, .07, 1], [-.9, .35, 11, .035, 1]],
  [[.25, 1, 340, 4.6, 2], [-.4, 1, 170, 2.3, 2], [.8, .6, 82, 1, 2], [-.2, 1, 40, .45, 1], [.65, -.45, 21, .2, 1], [-.9, .4, 12, .09, 1]],   /* v5.95 (A121): mittel und rau deutlich höher */
  [[.22, 1, 420, 11, 2], [-.35, 1, 200, 5.8, 2], [.75, .65, 96, 2.6, 2], [-.15, 1, 46, 1.1, 2], [.6, -.5, 24, .45, 1], [-.9, .4, 13, .2, 1]]
].map(liste => liste.map(([dx, dy, L, A, q], i) => { const l = Math.hypot(dx, dy), k = 2 * Math.PI / L; return {dx: dx / l, dy: dy / l, L, k, A, q, w: Math.sqrt(G * k) * TEMPO, ph: PHASE[i]}; }));
const SEE = ['Spiegelglatt', 'Leicht', 'Mittel', 'Rau'];
const seeNr = v => Math.max(0, Math.min(3, v | 0));
function hoehe(see, x, y, t, minL = 0) {
  let h = 0;
  for (const w of SEEGANG[seeNr(see)]) { if (w.L < minL) continue; const th = w.k * (w.dx * x + w.dy * y) - w.w * t + w.ph, sn = Math.sin(th), s01 = .5 + .5 * sn; h += w.A * (w.q === 2 ? 2 * s01 * s01 - .75 : sn); }
  return h;
}
/* Lage des Boots in den Wellen: Heben (hub), Nicken (nick = Höhe am Bug) und Rollen (roll = Höhe an Steuerbord), nur die langen Wellen */
function lage(see, b, t) {
  const c = Math.cos(b.kurs), s = Math.sin(b.kurs), at = (u, v) => hoehe(see, b.x + u * c - v * s, b.y + u * s + v * c, t, 55);
  const bug = at(0, -45), heck = at(0, 45), sb = at(17, 0), bb = at(-17, 0), mi = at(0, 0);
  return {hub: (bug + heck + sb + bb + mi) / 5, nick: (bug - heck) / 2 * 50 / 45 * 1.2, roll: (sb - bb) / 2 * 19 / 17 * 1.3};
}

/* ---------- Tageszeit und Wetter ---------- */
const ZEIT = {morgen: 'Morgen', tag: 'Tag', abend: 'Abend', nacht: 'Nacht'};
const WETTER = {klar: 'Klar', dunst: 'Diesig', nebel: 'Nebel', regen: 'Regen'};
window.WASSERGL = {hoehe, lage, SEE, ZEIT, WETTER};
})();
