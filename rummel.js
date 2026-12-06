/* ==========================================================================
   Skipper – Rummel (Folge 0, einfache Probe; Aufträge A140, A153, Story docs/folge-0.md)
   Nutzer 06.12.2026: „Beim Dosenwerfen kann man Punkte sammeln. Man hat 5 Versuche … Boote kosten 3, von den übrigen 2 kann man sich noch eine
   Verschönerung aussuchen. Wenn man nur 3 trifft, kann man sich eben das Boot aussuchen. Und keine Extras.“ – „Nein, dann muss man wiederholen.
   Es soll auch nicht zu schwierig sein … ein paar Spiele zur Auswahl, praktisch Buden … Es geht hauptsächlich um die Story.“
   Ablauf: Smilla erklärt → Bude wählen → 5 Würfe (Zeiger, im grünen Feld tippen) → unter 3 Treffern nochmal → Preisbude: Boot (3 Punkte),
   bei 5 Treffern eine Verschönerung (2 Punkte) → Harms → Hinnerk tauft das Boot „Frieda“. Ergebnis: S.boot = {typ, deko, gewonnen} (neues Feld).
   RUMMEL.start(fertig)
   ========================================================================== */
(() => {
'use strict';
if (window.RUMMEL) return;
const W = 400, H = 860, OBEN = 130;   /* Hochformat wie das Handy; die Szene sitzt unten, darüber Himmel */
const BUDEN = {
  dosen: {name: 'Dosenwerfen', farbe: '#c0392b', satz: 'Fischdosen auf dem Fass. Wer trifft, räumt ab.'},
  ringe: {name: 'Ringe auf den Poller', farbe: '#2f6f8f', satz: 'Tauring werfen. Landet er auf dem Poller, zählt es.'},
  enten: {name: 'Entenangeln', farbe: '#e2a13b', satz: 'Enten mit Seemannsmütze. Haken rein, Ente raus.'}
};
const BOOTE = [['frieda', 'Die alte Frieda', 'Kajütboot mit Pinne und Außenborder, 8 m'], ['friedaA', 'Der Stahlkreuzer', 'Holländischer Motorkreuzer mit Steuerhaus, 9 m'], ['friedaB', 'Das Kajütboot', 'Kajütboot mit Steuerrad und Heckbank, 7,6 m']];
const DEKO = [['farbe', '🎨 Neue Farbe am Rumpf'], ['flaggen', '🚩 Flagge und Wimpel'], ['blumen', '🌸 Blumenkasten'], ['koerbchen', '🧺 Körbchen für Backbord']];
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const fig = (id, x, y, s = 1, o = {}) => window.FIGUREN ? `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">${FIGUREN.figur(id, {blick: 'seite', pose: o.pose || 'stehen', dreh: false})}</g>` : '';

let app, fertig, wahlBude, treffer = 0, wurf = 0, laeuft = null;
/* Kulisse: Abendhimmel, Lichterkette, Buden, Steg mit Booten (gezeichnet, flach, Papier-Stil) */
function kulisse(inhalt = '') {
  const lichter = Array.from({length: 18}, (_, i) => { const x = 10 + i * 22, y = 70 + Math.sin(i / 17 * Math.PI) * 26; return `<circle cx="${x}" cy="${y}" r="4" fill="${['#ffd76a', '#ff8a65', '#9be7ff'][i % 3]}" class="rm-licht" style="animation-delay:${(i % 5) * .3}s"/>`; }).join('');
  const bude = (x, b) => `<g transform="translate(${x} 250)"><rect x="-52" y="0" width="104" height="110" fill="#f4e6c8" stroke="#4a2f1c" stroke-width="2"/><path d="M-60 0 L-52 -34 H52 L60 0 Z" fill="${b.farbe}" stroke="#4a2f1c" stroke-width="2"/>${[-40, -16, 8, 32].map(sx => `<path d="M${sx} -34 L${sx + 12} -34 L${sx + 16} 0 L${sx - 4} 0Z" fill="#fff" opacity=".85"/>`).join('')}<text x="0" y="24" text-anchor="middle" font-family="Baloo 2,Georgia,serif" font-weight="700" font-size="12" fill="#4a2f1c">${esc(b.name)}</text></g>`;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="rm-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2547"/><stop offset=".5" stop-color="#c46a4a"/><stop offset="1" stop-color="#f2b46d"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#rm-h)"/><g transform="translate(0 ${OBEN})">
    <path d="M0 210 L40 170 L70 190 L110 150 L150 185 L190 160 L240 192 L290 158 L340 186 L400 165 V230 H0Z" fill="#3c3552" opacity=".55"/>
    <path d="M0 70 Q200 120 400 70" fill="none" stroke="#2a2233" stroke-width="1.5"/>${lichter}
    <rect y="360" width="${W}" height="${H}" fill="#7a5a3a"/><path d="M0 360 H${W}" stroke="#4a2f1c" stroke-width="3"/>
    ${Array.from({length: 10}, (_, i) => `<path d="M${i * 44} 360 V${H}" stroke="#5f442b" stroke-width="2"/>`).join('')}
    ${bude(70, BUDEN.dosen)}${bude(200, BUDEN.ringe)}${bude(330, BUDEN.enten)}
    ${inhalt}</g></svg><style>.rm-licht{animation:rmglimm 1.6s ease-in-out infinite alternate}@keyframes rmglimm{from{opacity:.55}to{opacity:1}}</style>`;
}
function seite(svgInhalt, karte) {
  app.innerHTML = `<div style="position:fixed;inset:0;background:#2b3a67;overflow:hidden">${kulisse(svgInhalt)}
    <div style="position:absolute;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom));background:rgba(251,247,238,.96);border-radius:16px;padding:12px 14px;box-shadow:0 4px 18px rgba(0,0,0,.3);color:#2b2620">${karte}</div>
    <button id="rmzu" style="position:absolute;top:12px;right:12px;border:0;border-radius:12px;padding:8px 12px;background:rgba(21,33,44,.75);color:#f1ead8;font-weight:700">Später</button></div>`;
  app.querySelector('#rmzu').onclick = () => ende(false);
}
const sprecher = (wer, text) => `<p style="margin:0 0 10px"><b>${esc(wer)}:</b> ${esc(text)}</p>`;
const knopf = (id, text, klasse = 'btn') => `<button class="${klasse}" id="${id}" style="margin:4px 6px 0 0">${text}</button>`;

/* 1 Smilla erklärt */
function start(fertigFn) {
  app = document.getElementById('app'); fertig = fertigFn || (() => {});
  if (typeof subScreen === 'function') subScreen();
  seite(fig('hinnerk', 52, 352, .85) + fig('smilla', 330, 352, .85, {flip: true}),
    sprecher('Hinnerk', 'Weißt du, warum Fische nicht Fahrrad fahren? … Na, weil se keine Beine ham. Hö hö.') + sprecher('Smilla', 'Der war schon 1987 nicht gut. Also: Der Hafenverein verlost seine alten Ausbildungsboote. An den Buden gibt\'s Punkte, du hast fünf Würfe. Ein Boot kostet drei.')
    + knopf('rmlos', 'Zu den Buden'));
  app.querySelector('#rmlos').onclick = budenWahl;
}
/* 2 Bude wählen */
function budenWahl() {
  seite('', `<p style="margin:0 0 8px"><b>Welche Bude?</b> Überall fünf Würfe, jeder Treffer ein Punkt.</p>${Object.entries(BUDEN).map(([id, b]) => `<button class="btn ghost wide" data-bude="${id}" style="margin:4px 0;text-align:left"><b>${esc(b.name)}</b><br><small>${esc(b.satz)}</small></button>`).join('')}`);
  app.querySelectorAll('[data-bude]').forEach(b => b.onclick = () => { wahlBude = b.dataset.bude; treffer = 0; wurf = 0; spiel(); });
}
/* 3 Spiel: Zeiger pendelt, im grünen Feld tippen (breit, also leicht) */
function spiel(nachricht = '') {
  const b = BUDEN[wahlBude], ziel = wahlBude === 'dosen' ? `<g transform="translate(200 300)">${[[-24, 0], [0, 0], [24, 0], [-12, -22], [12, -22], [0, -44]].map(([x, y], i) => `<rect class="rm-dose" data-i="${i}" x="${x - 10}" y="${y - 20}" width="20" height="22" rx="3" fill="#d9d4ca" stroke="#4a2f1c" stroke-width="1.5"/><rect x="${x - 10}" y="${y - 14}" width="20" height="8" fill="${b.farbe}"/>`).join('')}<rect x="-40" y="2" width="80" height="26" fill="#8a5a2e" stroke="#4a2f1c" stroke-width="2"/></g>`
    : wahlBude === 'ringe' ? `<g transform="translate(200 320)"><rect x="-9" y="-40" width="18" height="40" rx="4" fill="#3b3f44" stroke="#2a2d31" stroke-width="2"/><ellipse cx="0" cy="-40" rx="12" ry="5" fill="#555"/><ellipse class="rm-ring" cx="0" cy="-120" rx="18" ry="7" fill="none" stroke="#d9c48f" stroke-width="6" opacity="0"/></g>`
      : `<g transform="translate(200 320)"><rect x="-90" y="-10" width="180" height="30" rx="8" fill="#2f6f8f" stroke="#4a2f1c" stroke-width="2"/>${[-60, -20, 20, 60].map((x, i) => `<g class="rm-ente" style="animation-delay:${i * .4}s"><ellipse cx="${x}" cy="-14" rx="13" ry="9" fill="#ffd34d" stroke="#4a2f1c" stroke-width="1.5"/><circle cx="${x + 9}" cy="-24" r="6" fill="#ffd34d" stroke="#4a2f1c" stroke-width="1.5"/><path d="M${x + 4} -29 h10 v-3 h-10z" fill="#1f3b63"/></g>`).join('')}</g><style>.rm-ente{animation:rmente 1.4s ease-in-out infinite alternate}@keyframes rmente{from{transform:translateX(-6px)}to{transform:translateX(6px)}}</style>`;
  const punkte = Array.from({length: 5}, (_, i) => `<span style="display:inline-block;width:16px;height:16px;border-radius:50%;margin-right:4px;border:2px solid #4a2f1c;background:${i < wurf ? ((spiel.log || [])[i] ? '#2f9e55' : '#c9c1b2') : 'transparent'}"></span>`).join('');
  seite(ziel + fig('backbord', 360, 360, .9, {pose: 'sitzen', flip: true}),
    `<p style="margin:0 0 6px"><b>${esc(b.name)}</b> · Wurf ${Math.min(5, wurf + 1)} von 5 · Treffer: <b>${treffer}</b></p><div style="margin-bottom:8px">${punkte}</div>
     ${nachricht ? `<p style="margin:0 0 8px">${nachricht}</p>` : ''}
     <div style="position:relative;height:26px;border-radius:13px;background:#e9dcc4;border:2px solid #4a2f1c;overflow:hidden;margin-bottom:8px"><div style="position:absolute;left:30%;width:40%;top:0;bottom:0;background:#9fd3a4"></div><div id="rmzeiger" style="position:absolute;top:-2px;bottom:-2px;width:6px;background:#c0392b;left:0"></div></div>
     ${knopf('rmwurf', wahlBude === 'enten' ? '🎣 Angeln' : '🎯 Werfen')}`);
  const z = app.querySelector('#rmzeiger'); let t0 = performance.now(), pos = 0;
  const lauf = now => { if (!z.isConnected) return; pos = .5 + .5 * Math.sin((now - t0) / 520); z.style.left = `calc(${(pos * 100).toFixed(1)}% - 3px)`; laeuft = requestAnimationFrame(lauf); };
  laeuft = requestAnimationFrame(lauf);
  app.querySelector('#rmwurf').onclick = () => {
    cancelAnimationFrame(laeuft);
    let getroffen = pos > .3 && pos < .7, katze = false;
    /* Backbords Unfug (A150): Beim zweiten oder dritten Wurf springt sie über die Bude und wirft etwas um, das zählt */
    if (!getroffen && (wurf === 1 || wurf === 2) && !spiel.katze) { getroffen = true; katze = true; spiel.katze = true; }
    (spiel.log = spiel.log || [])[wurf] = getroffen; wurf++; if (getroffen) treffer++;
    const satz = katze ? '🐈 Backbord springt über die Bude und räumt ab. Zählt!' : getroffen ? 'Treffer!' : 'Daneben.';
    if (wurf < 5) return spiel(satz);
    auswertung(satz);
  };
}
function auswertung(letzter) {
  spiel.log = []; spiel.katze = false;
  if (treffer < 3) {
    seite(fig('hinnerk', 60, 352, .85), sprecher('Budenbesitzer', `${letzter} ${treffer} von 5. Nochmal, geht aufs Haus.`) + knopf('rmneu', 'Nochmal werfen'));
    app.querySelector('#rmneu').onclick = () => { treffer = 0; wurf = 0; spiel(); }; return;
  }
  preisbude(letzter);
}
/* 4 Preisbude: drei Boote aus dem Boots-Baukasten */
function preisbude(letzter) {
  /* v6.00 (A160, Nutzer: „ein kleines Symbol sehen, wenn man sich den Preis auswählt. Weniger Text, mehr intuitiv“): große Bilder, kurze Namen, Punkte als Münzen */
  const rest = treffer - 3, muenzen = n => '🪙'.repeat(Math.max(0, n));
  seite(fig('smilla', 340, 352, .85, {flip: true}), `<p style="margin:0 0 8px;font-size:1.05rem"><b>Wähl dein Boot</b> <span style="float:right">${muenzen(treffer)}</span></p>
    <div id="rmboote" style="display:flex;gap:6px">${BOOTE.map(([id, n]) => `<button class="btn ghost" data-boot="${id}" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px;text-align:center;border-radius:14px;min-width:0"><div class="rmbild" data-typ="${id}" style="height:112px;width:100%"></div><b style="font-size:.85rem">${esc(n.replace(/^Die |^Das |^Der /, ''))}</b><br><span style="font-size:.8rem">🪙🪙🪙</span></button>`).join('')}</div>`);
  zeichneBoote();
  app.querySelectorAll('[data-boot]').forEach(b => b.onclick = () => { const typ = b.dataset.boot; if (rest >= 2) return deko(typ); taufe(typ, null); });
}
function zeichneBoote() {
  const basis = 'docs/entwuerfe/boote/';
  const laden = typeof nachladen === 'function' ? f => nachladen(basis + f) : () => Promise.reject();
  laden('kern.js').then(() => Promise.all(['boot-frieda.js', 'boot-frieda-a.js', 'boot-frieda-b.js'].map(f => laden(f).catch(() => {})))).then(() => {
    app.querySelectorAll('.rmbild').forEach(el => { const def = BOOTKERN.BOOTE[el.dataset.typ]; if (!def) return;
      const {K, kurs} = BOOTKERN.kamera(200, 140, 'seite', 0, def.laenge); K.cy = 96; K.s *= 1.25; K.e = .16;   /* von der Seite: so erkennt man das Boot am besten */
      el.innerHTML = `<svg viewBox="0 0 200 140" style="width:100%;height:100%"><rect width="200" height="140" rx="10" fill="#6f9fb0"/>${BOOTKERN.zeichneBoot(K, {typ: el.dataset.typ, x: 0, y: 0, kurs, dinge: {}}, {tinte: true, w: .6, uid: 'rm' + el.dataset.typ}, 0)}</svg>`; });
  }).catch(() => {});
}
function deko(typ) {
  seite('', `<p style="margin:0 0 8px;font-size:1.05rem"><b>Noch was Schönes?</b> <span style="float:right">🪙🪙</span></p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${DEKO.map(([id, n]) => { const [ico, ...wort] = n.split(' '); return `<button class="btn ghost" data-deko="${id}" style="display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px;border-radius:14px"><div style="font-size:2.2rem;line-height:1">${ico}</div><small>${esc(wort.join(' '))}</small></button>`; }).join('')}</div>`);
  app.querySelectorAll('[data-deko]').forEach(b => b.onclick = () => taufe(typ, b.dataset.deko));
}
/* 5 Harms und die Taufe */
function taufe(typ, dekoId) {
  try { S.boot = {typ, deko: dekoId || null, gewonnen: new Date().toISOString().slice(0, 10)}; if (typeof save === 'function') save(); } catch (e) {}
  seite(fig('hinnerk', 60, 352, .85) + fig('harms', 200, 352, .85) + fig('smilla', 340, 352, .85, {flip: true}),
    sprecher('Hinnerk', 'Die heißt Frieda.') + sprecher('Smilla', 'Die heißt Möwe 3.') + sprecher('Hinnerk', 'Jetzt nich mehr.')
    + sprecher('Harms', 'Glückwunsch. Ohne Bootsführerschein fahren Sie das Ding nicht mal aus dem Hafen. Ich prüfe in Harmsoog.')
    + sprecher('Smilla', 'Dann fahren wir eben nach Harmsoog. Ich bring dir unterwegs alles bei.') + knopf('rmende', 'Weiter'));
  app.querySelector('#rmende').onclick = () => ende(true);
}
function ende(gewonnen) { cancelAnimationFrame(laeuft); fertig(gewonnen); }
window.RUMMEL = {start, BOOTE, DEKO, probePreis: (n = 5) => { treffer = n; preisbude('Treffer!'); }};   /* probePreis nur für Tests und Bilder */
})();
