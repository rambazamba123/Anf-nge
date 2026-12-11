/* ==========================================================================
   Skipper – Werft: dein Boot (v6.00, Auftrag A157)
   Nutzer 06.12.2026: „Das mit der Werft habe ich falsch ausgedrückt … Ich meine eher die, wo man sein Boot verschönert. Jetzt für den Anfang
   können wir hier auch noch einfügen, dass man das Boot da wechseln kann.“
   Baut auf dem Boots-Baukasten auf (docs/entwuerfe/boote/: kern.js, dinge.js, boot-*.js). Oben das Boot auf dem Papier-Wasser, unten die Wahl:
   🚤 Boot · ⚙️ Upgrades · 🧰 Dinge · 🎨 Farben. Gespeichert in S.boot = {typ, je: {typ: {upgrades, dinge, farben}}} (neues Feld, Standard frieda).
   Die alte Werft (werft.js: Figuren, Kleidung, Zeichenstil) liegt in der Werkstatt.
   WERFT2.oeffnen(zurueck) · WERFT2.BOOTE · WERFT2.laden(typ)
   v6.02 (A169, Nutzer 11.12.2026: „nur ein Hauptboot, das aber mit Extras versehen werden kann“): Das Hauptboot ist der Kutter, er heißt Frieda.
   Die Werft wechselt keine Boote mehr (Reiter „Boot“ ausgeblendet), alte Wahlen werden still auf den Kutter umgestellt (R7).
   Die übrigen Boote bleiben für die Geschichte und zum Testen (Werkstatt → Grafik-Tests → 🚤 Boote).
   ========================================================================== */
(() => {
'use strict';
if (window.WERFT2) return;
const PFAD = 'docs/entwuerfe/boote/';
/* Die drei Friedas zur Wahl (A144, A151); weitere Boote zum Ausprobieren, kommen später im Spiel (Segler erst mit dem SKS, A136) */
const BOOTE = [['frieda', 'Die alte Frieda', 'boot-frieda.js'], ['friedaA', 'Stahlkreuzer', 'boot-frieda-a.js'], ['friedaB', 'Kajütboot', 'boot-frieda-b.js']];
const MEHR = [['kutter', 'Kutter', 'boot-kutter.js'], ['gleiter', 'Flitzer', 'boot-gleiter.js'], ['segler', 'Segler (SKS)', 'boot-segler.js']];
const DATEI = Object.fromEntries([...BOOTE, ...MEHR].map(([id, , f]) => [id, f]));
const PALETTE = ['#fbf8f2', '#f3e3c3', '#c0392b', '#e8642c', '#e2b23c', '#2f6f8f', '#1f3b63', '#2f7a4f', '#7a4d2a', '#a9754b', '#3b3f44', '#cfd6db'];
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);

const HAUPT = 'kutter';
function stand() { try { if (!S.boot || typeof S.boot !== 'object') S.boot = {}; S.boot.typ = HAUPT; S.boot.je = S.boot.je || {}; return S.boot; } catch (e) { return {typ: HAUPT, je: {}}; } }
function je(typ) { const b = stand(); b.je[typ] = b.je[typ] || {upgrades: {}, dinge: {}, farben: {}}; const j = b.je[typ]; j.upgrades = j.upgrades || {}; j.dinge = j.dinge || {}; j.farben = j.farben || {}; return j; }
function laden(typ) {
  const n = f => nachladen(PFAD + f);
  return Promise.all([nachladen('wasser.js'), nachladen('kulissen.js'), n('kern.js')]).then(() => n('dinge.js')).then(() => n(DATEI[typ] || 'boot-frieda.js'));
}

let app, zurueck, offen = 'upgrades', platzW = null, blick = 'schraeg', lauf = false, t0 = 0;
function oeffnen(zur) {
  zurueck = zur || (() => setTab('deck')); app = document.getElementById('app');
  if (typeof subScreen === 'function') subScreen();
  app.innerHTML = '<div style="padding:40px;text-align:center;color:#555">Die Werft öffnet …</div>';
  const b = stand();
  laden(b.typ).then(() => { aufbauen(); }).catch(e => { console.error(e); app.innerHTML = '<div class="card"><p>Die Werft ließ sich nicht laden. Bitte mit Internet erneut versuchen.</p><button class="btn" id="w2z">Zurück</button></div>'; app.querySelector('#w2z').onclick = () => zurueck(); });
}
function aufbauen() {
  app.innerHTML = `<style>
    .w2{position:fixed;inset:0;background:#3b7591;overflow:hidden}.w2>svg{position:absolute;inset:0;width:100%;height:100%}
    .w2kopf{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:8px;padding:10px 12px;background:linear-gradient(rgba(21,33,44,.75),transparent);color:#f6efe0}
    .w2kopf h1{margin:0;font:700 1.25rem 'Baloo 2',sans-serif;flex:1}.w2kopf button{border:0;border-radius:12px;padding:7px 12px;background:rgba(251,247,238,.92);color:#2b2620;font-weight:700}
    .w2blick{position:absolute;right:10px;top:54px;display:flex;flex-direction:column;gap:6px}.w2blick button{border:0;border-radius:10px;padding:6px 9px;background:rgba(21,33,44,.7);color:#f1ead8;font-weight:700;font-size:.8rem}.w2blick button.an{background:#e9a23b;color:#2b2620}
    .w2unten{position:absolute;left:0;right:0;bottom:0;background:rgba(251,247,238,.97);border-radius:18px 18px 0 0;padding:8px 10px calc(10px + env(safe-area-inset-bottom));box-shadow:0 -4px 16px rgba(0,0,0,.25);color:#2b2620}
    .w2tabs{display:flex;gap:4px;margin-bottom:8px}.w2tabs button{flex:1;border:0;border-radius:10px;padding:8px 2px;background:#efe4cc;font-weight:700;font-size:.85rem;color:#4a2f1c}.w2tabs button.an{background:#e9a23b}
    .w2roll{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px}.w2roll button{flex:0 0 auto;border:1.5px solid #6b4426;border-radius:12px;padding:6px 10px;background:#fffaf0;font-size:.85rem;color:#2b2620}.w2roll button.an{background:#e9a23b;font-weight:700}
    .w2karte{flex:0 0 31% !important;text-align:center;padding:4px !important}.w2karte .w2bild{height:70px}.w2klein{font-size:.75rem;color:#6b5a48;margin:2px 0 6px}
    .w2farbe{width:30px;height:30px;border-radius:50%;border:2px solid #6b4426;padding:0}.w2farbe.an{outline:3px solid #e9a23b}
  </style><div class="w2"><svg id="w2hinten" viewBox="0 0 400 860" preserveAspectRatio="xMidYMid slice"></svg><svg id="w2welt" viewBox="0 0 400 860" preserveAspectRatio="xMidYMid slice"></svg>
    <div class="w2kopf"><h1>⚓ Werft</h1><button id="w2zu">Fertig</button></div>
    <div class="w2blick">${[['schraeg', '↗️'], ['seite', '↔️'], ['heck', '⬆️']].map(([k, n]) => `<button data-bl="${k}" class="${k === blick ? 'an' : ''}">${n}</button>`).join('')}</div>
    <div class="w2unten"><div class="w2tabs">${[['upgrades', '⚙️ Ausbau'], ['dinge', '🧰 Dinge'], ['farben', '🎨 Farbe']].map(([k, n]) => `<button data-tab="${k}" class="${k === offen ? 'an' : ''}">${n}</button>`).join('')}</div><div id="w2inhalt"></div></div></div>`;
  app.querySelector('#w2zu').onclick = () => { lauf = false; if (typeof save === 'function') save(); zurueck(); };
  app.querySelectorAll('[data-bl]').forEach(b => b.onclick = () => { blick = b.dataset.bl; app.querySelectorAll('[data-bl]').forEach(x => x.classList.toggle('an', x === b)); });
  app.querySelectorAll('.w2tabs [data-tab]').forEach(b => b.onclick = () => { offen = b.dataset.tab; app.querySelectorAll('.w2tabs [data-tab]').forEach(x => x.classList.toggle('an', x === b)); inhalt(); });
  app.querySelector('#w2welt').addEventListener('pointerdown', e => { const c = e.target.closest('[data-pw]'); if (c && offen === 'dinge') { platzW = c.dataset.pw; inhalt(); } });
  inhalt(); lauf = true; t0 = performance.now(); requestAnimationFrame(bild);
}
const knopf = (attr, an, text) => `<button ${attr} class="${an ? 'an' : ''}">${text}</button>`;
function inhalt() {
  const el = app.querySelector('#w2inhalt'); if (!el) return;
  const b = stand(), def = BOOTKERN.BOOTE[b.typ], j = je(b.typ); let h = '';
  if (offen === 'boot') {
    h = `<p class="w2klein">Für den Anfang kannst du hier dein Boot wechseln. Es heißt immer Frieda.</p><div class="w2roll">${BOOTE.map(([id, n]) => `<button class="w2karte${id === b.typ ? ' an' : ''}" data-typ="${id}"><div class="w2bild" data-bild="${id}"></div>${esc(n)}</button>`).join('')}</div>
      <p class="w2klein" style="margin-top:6px">Zum Ausprobieren:</p><div class="w2roll">${MEHR.map(([id, n]) => knopf(`data-typ="${id}"`, id === b.typ, esc(n))).join('')}</div>`;
  } else if (!def) h = '<p>Boot lädt …</p>';
  else if (offen === 'upgrades') h = Object.entries(def.upgrades || {}).map(([g, u]) => `<p class="w2klein">${esc(u.name)}</p><div class="w2roll">${Object.entries(u.wahl).map(([k, n]) => knopf(`data-up="${g}" data-w="${k}"`, (j.upgrades[g] || u.std) === k, esc(n))).join('')}</div>`).join('') || '<p>Keine Ausbauten.</p>';
  else if (offen === 'dinge') {
    const pl = Object.entries(def.plaetze || {}); if (!def.plaetze[platzW]) platzW = pl.length ? pl[0][0] : null; const auf = pid => [].concat(j.dinge[pid] || []);
    h = `<p class="w2klein">Platz wählen (oder am Boot antippen), dann Dinge an- und abwählen.</p><div class="w2roll">${pl.map(([pid, p]) => knopf(`data-pw="${pid}"`, pid === platzW, esc(p.name || pid) + (auf(pid).length ? ' · ' + auf(pid).length : ''))).join('')}</div>`;
    if (platzW) { const p = def.plaetze[platzW]; h += `<div class="w2roll" style="margin-top:6px">${Object.values(BOOTKERN.DINGE).filter(x => x.arten.includes(p.art)).map(x => knopf(`data-dg="${x.id}"`, auf(platzW).includes(x.id), esc(x.name))).join('')}</div>`; }
  } else if (offen === 'farben') h = Object.entries(def.farbNamen || {}).map(([k, n]) => `<p class="w2klein">${esc(n)}</p><div class="w2roll">${PALETTE.map(f => `<button class="w2farbe${(j.farben[k] || def.farben[k]) === f ? ' an' : ''}" style="background:${f}" data-fa="${k}" data-w="${f}"></button>`).join('')}${knopf(`data-fa="${k}" data-w=""`, false, 'Standard')}</div>`).join('');
  el.innerHTML = h;
  el.onclick = e => { const k = e.target.closest('button'); if (!k) return; const w = k.dataset.w;
    if (k.dataset.typ) { b.typ = k.dataset.typ; platzW = null; el.innerHTML = '<p>Boot lädt …</p>'; laden(b.typ).then(inhalt); if (typeof save === 'function') save(); return; }
    if (k.dataset.up) j.upgrades[k.dataset.up] = w;
    else if (k.dataset.pw) platzW = k.dataset.pw;
    else if (k.dataset.dg) { const l = [].concat(j.dinge[platzW] || []), i = l.indexOf(k.dataset.dg); if (i >= 0) l.splice(i, 1); else l.push(k.dataset.dg); if (l.length) j.dinge[platzW] = l; else delete j.dinge[platzW]; }
    else if (k.dataset.fa) { if (w) j.farben[k.dataset.fa] = w; else delete j.farben[k.dataset.fa]; }
    if (typeof save === 'function') save(); inhalt(); };
  if (offen === 'boot') Promise.all(BOOTE.map(([id]) => laden(id).catch(() => {}))).then(() => el.querySelectorAll('[data-bild]').forEach(x => { const d = BOOTKERN.BOOTE[x.dataset.bild]; if (!d) return;
    const {K, kurs} = BOOTKERN.kamera(200, 120, 'schraeg', 0, d.laenge); K.cy = 66; K.s *= .85;
    x.innerHTML = `<svg viewBox="0 0 200 120" style="width:100%;height:100%"><rect width="200" height="120" rx="10" fill="#7fa9b8"/>${BOOTKERN.zeichneBoot(K, {typ: x.dataset.bild, x: 0, y: 0, kurs, dinge: {}, upgrades: je(x.dataset.bild).upgrades, farben: je(x.dataset.bild).farben}, {tinte: true, w: .6, uid: 'w2k' + x.dataset.bild}, 0)}</svg>`; }));
}
function bild(now) {
  if (!lauf) return; const welt = app.querySelector('#w2welt'), hinten = app.querySelector('#w2hinten'); if (!welt || !welt.isConnected) { lauf = false; return; }
  const t = (now - t0) / 1000, b = stand(), def = BOOTKERN.BOOTE[b.typ]; if (!def) { requestAnimationFrame(bild); return; }
  const j = je(b.typ), seitlich = blick !== 'schraeg', W = 400, H = 860, c = (window.S && S.cfg) || {};
  const {K, kurs} = BOOTKERN.kamera(W, H, blick, 1, def.laenge); K.cy -= H * .14;
  const see = c.raumSee != null ? c.raumSee : 1, bb = {typ: b.typ, x: 0, y: 0, kurs, upgrades: j.upgrades, dinge: j.dinge, farben: j.farben};
  bb.lage = WASSERGL.lage(see, bb, t);
  const hY = seitlich ? H * .22 : null, eW = seitlich ? Math.atan(Math.max(20, K.cy - hY) / (K.s * K.D)) : null;
  const ctx0 = BOOTKERN.kontext(K, bb, {}, t, def), wl = def.wasserlinie || [[0, -50], [18, 0], [0, 50], [-18, 0]];
  const r = KULISSEN.zeichne(K, {P: BOOTKERN.P, hoehe: WASSERGL.hoehe, t, uid: 'w2', see, zeit: c.raumZeit || 'tag', wetter: c.raumWetter || 'klar', art: c.raumWasser || 'papier', kamm: see >= 3 ? 'spitz' : 'rund', dichte: c.raumDichte != null ? c.raumDichte : 1, seite: seitlich, hY, eW, frontY: seitlich ? Math.max(...wl.map(([u, v]) => ctx0.W(u, v, 0)[1])) - 3 : 1e9, schnitt: false, lichter: [], haeuser: seitlich});
  hinten.innerHTML = r.hinten;
  let boot = ''; try { boot = BOOTKERN.zeichneBoot(K, bb, {tinte: true, w: .75, uid: 'w2b'}, t); } catch (e) { console.error(e); }
  const f0 = BOOTKERN.P(K, 0, 0, 0)[3];
  let s = (seitlich ? '' : BOOTKERN.schatten(K, bb)) + BOOTKERN.papierSchatten(boot, 2.2 * f0, -1.4 * f0, .26) + boot + r.vorn;
  if (offen === 'dinge') s += Object.entries(def.plaetze || {}).map(([pid, pl]) => { const p = ctx0.Pw(pl.u, pl.v, pl.z), an = pid === platzW; return `<circle data-pw="${pid}" cx="${BOOTKERN.r1(p[0])}" cy="${BOOTKERN.r1(p[1])}" r="${an ? 8 : 6}" fill="${an ? '#e9a23b' : 'rgba(255,255,255,.6)'}" stroke="#2d1d10" stroke-width="1.4"/>`; }).join('');
  welt.innerHTML = s;
  requestAnimationFrame(bild);
}
window.WERFT2 = {oeffnen, laden, BOOTE, MEHR, DATEI, stand, je, HAUPT};
})();
