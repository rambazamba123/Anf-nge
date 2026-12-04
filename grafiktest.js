/* ==========================================================================
   Skipper – Grafik-Tests (v5.88, Auftrag A79: „Die Dinge, die ich testen soll, bevorzugt machen. Besonders bei der
   Grafik Mühe geben. Aber auch die Möglichkeit zurückzugehen.“)
   Werkstatt → „🧪 Grafik-Tests“ und Deck → 🧪. Vier Reiter, jeder mit „Vorher“ (das bisherige Bild) und „Nachher“:
   1 Räumlich (FK22, raum.js)  2 Startbild „Leinen los“ (A33)  3 Crew läuft (FK23, schräg und von der Seite)  4 Kajüte als Schnitt (FK25)
   Der Schalter „Als Startbild der App“ (S.cfg.startNeu, Standard aus, R7) zeigt das neue Startbild beim Öffnen des Decks;
   „⚓ Deck wie bisher“ führt jederzeit zurück, der Schalter aus stellt alles wie vorher.
   Wahl der Zeichenweise: S.cfg.raumStil ('laviert' Standard | 'weich').
   ========================================================================== */
(() => {
'use strict';
if (window.GRAFIKTEST) return;
const r1 = n => Math.round(n * 10) / 10;
let B = null, tab = 'raum', vorher = false, sideStop = null, ton = null;
const cfg = () => { if (!S.cfg) S.cfg = {}; return S.cfg; };
const stil = () => cfg().raumStil === 'weich' ? 'weich' : 'laviert';
const laden = () => Promise.all(['figuren.js', 'boot.js'].map(nachladen)).then(() => nachladen('raum.js'));
function aufraeumen() { if (B) { B.stop(); B = null; } if (sideStop) { sideStop(); sideStop = null; } if (ton) { try { ton.pause(); } catch (e) {} ton = null; } }

/* ---------- Leinen los: Stufe wählen, dann die nächste Folge ---------- */
function leinenLos() {
  const k = (S.cfg && S.cfg.kurs) || {}, jetzt = k.stufe || 'hoeren';
  const w = sheet(`<h3 style="margin-top:0">⚓ Leinen los!</h3><p class="small muted" style="margin:0 0 10px">Wie hörst du heute? Du kannst unterwegs jederzeit umschalten.</p>
    ${[['hoeren', '🚗 Nur hören', 'Fürs Auto: läuft durch, kurze Denkpausen, keine Antwort nötig.'], ['mitreden', '🎙️ Mitreden', 'Du antwortest laut, die Folge wartet auf dich.'], ['set', '🧰 Mit Set', 'Karte, Knotenbrett und Box liegen bereit, du machst mit den Händen mit.']]
      .map(([id, t, d]) => `<button class="btn ${id === jetzt ? '' : 'ghost'} wide" data-stufe="${id}" style="text-align:left;margin-bottom:8px"><b>${t}</b><br><span class="small">${d}</span></button>`).join('')}`);
  w.querySelectorAll('[data-stufe]').forEach(b => b.onclick = () => {
    S.cfg.kurs = {...(S.cfg.kurs || {}), stufe: b.dataset.stufe}; save(); closeSheet(); aufraeumen();
    if (typeof HOERREISE !== 'undefined' && HOERREISE.length && typeof hoerreiseNaechste === 'function') hoerreiseOeffnen(HOERREISE[hoerreiseNaechste()][0]);
    else toast('Die Hörreise ließ sich nicht starten.');
  });
}

/* ---------- Seitenansicht: Crew läuft über die Frieda von der Seite (FK23 in der Ansicht der Filmfolgen) ---------- */
const SEITE_PL = {steuer: [-66, -21, 'pinne', 'hinter'], cockpit: [-52, -22, 'stehen', 'hinter'], niedergang: [-41, -22, 'stehen', 'hinter'], gang: [6, -27, 'stehen', 'vor'], vorschiff: [52, -26, 'stehen', 'vor'], bord: [-74, -27, 'stehen', 'vor'], wasser: [-94, 27, 'stehen', 'wasser']};
const SEITE_WEG = {steuer: ['cockpit'], cockpit: ['steuer', 'niedergang', 'gang', 'bord'], niedergang: ['cockpit'], gang: ['cockpit', 'vorschiff'], vorschiff: ['gang'], bord: ['cockpit', 'wasser'], wasser: []};
function seitenBuehne(el) {
  const crew = [{id: 'smilla', ort: 'cockpit', x: -52, y: -22, pose: 'stehen', lage: 'hinter', links: false}, {id: 'hinnerk', ort: 'steuer', x: -66, y: -21, pose: 'pinne', lage: 'hinter', links: false}];
  let ring = null, lauf = true, t0 = performance.now(), letzt = 0, platsch = null;
  el.innerHTML = `<svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block"><defs><linearGradient id="gt-him" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe2e6"/><stop offset="1" stop-color="#f3ead6"/></linearGradient><linearGradient id="gt-see" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b9fae"/><stop offset="1" stop-color="#3f7690"/></linearGradient></defs>
    <rect width="400" height="520" fill="url(#gt-him)"/><path d="M0 300 Q60 286 120 294 T260 290 T400 296 V330 H0Z" fill="#9fb38a" opacity=".55"/><g class="gt-welt"></g></svg>`;
  const welt = el.querySelector('.gt-welt');
  const fig = m => { const o = {blick: m.blick || 'seite', pose: m.pose, dreh: false}; if (m.gang) o.gang = m.gang; const s = FIGUREN.figur(m.id, o); return `<g transform="translate(${r1(m.x)} ${r1(m.y)}) scale(${m.links ? -.38 : .38} .38)">${s}</g>`; };
  function bild(t) {
    const bob = Math.sin(t * 1.4) * 1.2, nick = Math.sin(t * 1.1) * 1.2;
    const hinter = crew.filter(m => m.lage === 'hinter').map(fig).join(''), vor = crew.filter(m => m.lage === 'vor').map(fig).join('');
    const nass = crew.filter(m => m.lage === 'wasser').map(m => `<clipPath id="gtw-${m.id}"><rect x="${m.x - 30}" y="-80" width="60" height="${80 + 2}"/></clipPath><g clip-path="url(#gtw-${m.id})">${fig({...m, y: m.y + Math.sin(t * 2.2) * 1.2})}</g>`).join('');
    let wasser = ''; for (let i = 0; i < 9; i++) { const x = ((i * 53 - t * 14) % 480 + 480) % 480 - 40; wasser += `<path d="M${r1(x)} ${330 + (i % 3) * 22}q8 -3 16 0" fill="none" stroke="#e9f4f7" stroke-width="1.2" opacity=".5"/>`; }
    const pl = platsch != null && t - platsch < 1.4 ? (() => { const k = (t - platsch) / 1.4; return `<ellipse cx="${200 + (-94) * 1.9}" cy="${330}" rx="${8 + k * 40}" ry="${3 + k * 8}" fill="none" stroke="#fff" stroke-width="${2.4 * (1 - k)}" opacity="${1 - k}"/>`; })() : '';
    const rg = ring ? `<g transform="translate(${200 + ring.x * 1.9} ${330 + Math.sin(t * 2) * 1.5})"><ellipse rx="13" ry="4.5" fill="none" stroke="#e8662c" stroke-width="5"/><ellipse rx="13" ry="4.5" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="6 9"/></g>` : '';
    welt.innerHTML = `<rect y="330" width="400" height="190" fill="url(#gt-see)"/>${wasser}
      <g transform="translate(200 ${330 + bob}) rotate(${r1(nick * .5)}) scale(1.9)">${BOOT.seite({hinter})}${vor}</g>
      <g transform="translate(200 330) scale(1.9)">${nass}</g>${pl}${rg}
      <rect y="${334 + bob * .3}" width="400" height="6" fill="#3f7690" opacity=".35"/>`;
  }
  function weg(von, nach) { const vor = {[von]: null}, q = [von]; while (q.length) { const k = q.shift(); if (k === nach) break; (SEITE_WEG[k] || []).forEach(n => { if (!(n in vor)) { vor[n] = k; q.push(n); } }); } const w = []; for (let k = (nach in vor) ? nach : von; k; k = vor[k]) w.unshift(k); return w; }
  function geh(id, ziel) { const m = crew.find(x => x.id === id); if (!m) return; m.pfad = weg(m.ort, ziel).slice(1); m.ort = ziel; m.weg = false; }
  function tick(now) {
    if (!lauf) return; const t = (now - t0) / 1000, dt = Math.min(.1, t - letzt); letzt = t;
    for (const m of crew) {
      if (!m.pfad || !m.pfad.length) continue;
      const z = SEITE_PL[m.pfad[0]];
      if (z[3] === 'wasser') { m.sp = (m.sp || 0) + dt; const k = Math.min(1, m.sp / .8); m.x += (z[0] - m.x) * Math.min(1, dt * 4); m.y = -27 + (z[1] + 27) * k - Math.sin(k * Math.PI) * 18; m.gang = null; m.pose = 'stehen'; m.lage = 'vor';
        if (k >= 1) { m.pfad.shift(); m.sp = 0; m.lage = 'wasser'; m.blick = 'vorn'; m.y = z[1]; platsch = t; } continue; }
      const dx = z[0] - m.x, dy = z[1] - m.y, l = Math.hypot(dx, dy), v = 16 * dt;
      m.links = dx < 0; m.blick = null; m.pose = 'stehen';
      m.lage = m.x < -40 && m.x > -80 && (z[3] === 'hinter' || m.y > -24.5) ? 'hinter' : 'vor';
      const art = (FIGUREN.FIG[m.id] && FIGUREN.FIG[m.id].gang) || (m.id === 'hinnerk' ? 'seemann' : 'flott');
      if (l <= v) { m.x = z[0]; m.y = z[1]; m.pfad.shift(); if (!m.pfad.length) { m.gang = null; m.pose = z[2]; m.lage = z[3]; m.links = false; } continue; }
      m.x += dx / l * v; m.y += dy / l * v; m.gang = {art, t: ((m.gang && m.gang.t) || 0) + v / 20};
    }
    bild(t); requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  return {
    stop() { lauf = false; },
    geh, ring(an) { ring = an ? {x: -84} : null; },
    reset() { crew[0] = {id: 'smilla', ort: 'cockpit', x: -52, y: -22, pose: 'stehen', lage: 'hinter'}; crew[1] = {id: 'hinnerk', ort: 'steuer', x: -66, y: -21, pose: 'pinne', lage: 'hinter'}; ring = null; },
    crew
  };
}

/* ---------- Kajüte als Schnitt durchs Boot (FK25): von links (Bug) nach rechts (Heck) ---------- */
function schnittSvg() {
  const T = '#4a2f1c', L = `stroke="${T}" stroke-width="2" stroke-linejoin="round"`, l1 = `stroke="${T}" stroke-width="1.3"`;
  const W = 1560, BODEN = 905, DECK = 548, DACH = 392;
  const fig = (id, x, y, sc, o = {}) => `<g transform="translate(${x} ${y}) scale(${sc})">${FIGUREN.figur(id, {blick: 'vorn', pose: 'stehen', dreh: false, ...o})}</g>`;
  const schild = (x, y, text, w = 150) => `<g><rect x="${x - w / 2}" y="${y}" width="${w}" height="26" rx="5" fill="#c9a24a" ${l1}/><rect x="${x - w / 2 + 3}" y="${y + 3}" width="${w - 6}" height="20" rx="3" fill="none" stroke="#f3dc95" stroke-width="1" opacity=".7"/><text x="${x}" y="${y + 18}" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#3b2a12">${text}</text></g>`;
  const grau = inner => `<g class="gt-grau" style="filter:grayscale(1);opacity:.55">${inner}</g>`;
  let s = `<defs><linearGradient id="ks-him" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd8e0"/><stop offset="1" stop-color="#f1e6cf"/></linearGradient>
    <linearGradient id="ks-holz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99a63"/><stop offset="1" stop-color="#a87949"/></linearGradient>
    <pattern id="ks-planke" width="60" height="22" patternUnits="userSpaceOnUse"><rect width="60" height="22" fill="#c08e57"/><path d="M0 21.5H60M30 0V22" stroke="#9b6c3c" stroke-width="1.2"/></pattern>
    <filter id="ks-lav"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="9" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="2"/></filter></defs>`;
  /* Himmel, Wasser draußen, Ufer */
  s += `<rect width="${W}" height="${BODEN}" fill="url(#ks-him)"/><path d="M0 330 Q200 300 400 320 T800 310 T1200 318 T1560 306 V420 H0Z" fill="#a8bd8f" opacity=".5"/><rect y="560" width="${W}" height="${BODEN - 560}" fill="#5f93a6"/>`;
  /* Rumpf als Schnitt: Außenhaut-Linie, Innenwand dahinter */
  const rumpf = `M60 ${DECK} Q30 650 140 860 L1480 860 L1500 ${DECK} Z`;
  s += `<path d="${rumpf}" fill="url(#ks-holz)" ${L}/><path d="M60 ${DECK} Q30 650 140 860 M1480 860 L1500 ${DECK}" fill="none" stroke="#5a3a1e" stroke-width="12" stroke-linecap="round"/>`;
  /* Innenwände mit Spanten */
  for (let x = 160; x < 1480; x += 70) s += `<path d="M${x} ${DECK + 12} V860" stroke="#8d6136" stroke-width="5" opacity=".35"/>`;
  /* Kajütdach in der Mitte (mehr Stehhöhe), Fenster */
  s += `<path d="M430 ${DECK} L455 ${DACH} H1040 L1060 ${DECK}Z" fill="#efe7d6" ${L}/><path d="M470 ${DACH + 22} H1025 V${DACH + 30} H470Z" fill="#c9a24a" opacity=".6"/>`;
  for (const x of [520, 700, 880]) s += `<rect x="${x}" y="${DACH + 50}" width="110" height="52" rx="16" fill="#cfe5ec" ${L}/><path d="M${x + 12} ${DACH + 92} l30 -30" stroke="#fff" stroke-width="5" opacity=".5"/>`;
  /* Deck mit Planken (Decksunterseite = Decke), Reling, Mast */
  s += `<rect x="60" y="${DECK - 14}" width="1440" height="16" fill="#d9c49a" ${L}/><path d="M60 ${DECK - 14} Q30 ${DECK - 40} 20 ${DECK - 60}" fill="none" ${L}/>`;
  s += `<path d="M90 ${DECK - 14} V${DECK - 60} H420 M1070 ${DECK - 60} H1490 V${DECK - 14}" fill="none" stroke="#8d969c" stroke-width="4"/>`;
  s += `<path d="M760 ${DACH} V120" stroke="#3b3f44" stroke-width="9"/><circle cx="760" cy="116" r="9" fill="#fffbe6" ${l1}/><path d="M764 140 l60 10 l-60 16z" fill="#c0392b"/>`;
  /* Bullaugen in der Bordwand unten */
  for (const x of [230, 330, 1130, 1260]) s += `<circle cx="${x}" cy="${DECK + 70}" r="26" fill="#9ccbd8" stroke="#c9a24a" stroke-width="7"/><circle cx="${x}" cy="${DECK + 70}" r="26" fill="none" ${l1}/>`;
  /* Boden: Bodenbretter, unten auf Kniehöhe angeschnitten */
  s += `<rect x="120" y="${BODEN - 18}" width="1360" height="30" fill="url(#ks-planke)" ${l1}/>`;
  /* --- Abschnitte --- */
  /* 1 SKS-Ecke im Vorschiff (ausgegraut) */
  s += `<g data-was="sks" style="cursor:pointer">${grau(`<path d="M120 ${BODEN - 60} Q110 760 160 700 H380 V${BODEN - 60}Z" fill="#7f9bb0" ${L}/><rect x="170" y="640" width="190" height="16" fill="#8a6a45" ${l1}/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${178 + i * 28}" y="${590 - (i % 2) * 6}" width="22" height="${50 + (i % 2) * 6}" fill="${['#2f5f9a', '#7a2b25', '#3f6b55', '#c9a24a', '#5d4a3a', '#2f5f9a'][i]}" ${l1}/>`).join('')}<circle cx="300" cy="760" r="30" fill="none" stroke="#c9a24a" stroke-width="6"/><path d="M300 730 V700" stroke="#c9a24a" stroke-width="4"/>`)}${schild(260, 800, '🔒 SKS', 120)}</g>`;
  /* 2 Spiele links: Spielekiste, Buddelschiff, Backbord im Korb */
  s += `<g data-was="spiele" style="cursor:pointer"><rect x="400" y="${BODEN - 100}" width="0" height="0"/><path d="M395 ${BODEN - 18} V${BODEN - 105} Q450 ${BODEN - 135} 505 ${BODEN - 105} V${BODEN - 18}Z" fill="#8a5a33" ${L}/><path d="M395 ${BODEN - 80} H505" ${l1}/><rect x="440" y="${BODEN - 90}" width="20" height="16" rx="3" fill="#c9a24a" ${l1}/>${schild(450, BODEN - 160, '🎲 Spiele', 120)}</g>`;
  s += `<g data-was="buddel" style="cursor:pointer"><rect x="395" y="610" width="110" height="10" fill="#8a6a45" ${l1}/><path d="M405 600 Q400 575 425 570 H480 Q500 575 497 600Z" fill="#d6ecf0" opacity=".85" ${l1}/><path d="M420 592 h60 l-6 8 h-48z" fill="#c0392b"/><path d="M450 592 v-18 l14 12z" fill="#fff" ${l1}/></g>`;
  /* 3 Mitte zum Lernen */
  s += `<g data-was="buch" style="cursor:pointer"><rect x="530" y="590" width="120" height="${BODEN - 610}" fill="#7a5530" ${L}/>${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(i => `<rect x="${538 + i * 18}" y="${612 + r * 90}" width="15" height="${62 - (i % 3) * 5}" fill="${['#2f5f9a', '#c0392b', '#3f6b55', '#c9a24a', '#7a2b25', '#5f8a9e'][(i + r) % 6]}" ${l1}/>`).join('') + `<rect x="534" y="${676 + r * 90}" width="112" height="8" fill="#5d3e22"/>`).join('')}${schild(590, 545 + 2, '📚 Frei üben', 140)}</g>`;
  s += `<g data-was="knoten" style="cursor:pointer"><rect x="675" y="470" width="150" height="190" rx="8" fill="#6e8f5c" ${L}/><rect x="685" y="480" width="130" height="170" rx="4" fill="#7fa06a"/>${[0, 1, 2].map(r => [0, 1].map(c => `<path d="M${710 + c * 60} ${505 + r * 52} q-12 10 0 20 q12 10 0 20 M${698 + c * 60} ${515 + r * 52} h24" fill="none" stroke="#efe3c2" stroke-width="4" stroke-linecap="round"/>`).join('')).join('')}${schild(750, 668, '🪢 Knoten', 130)}</g>`;
  s += `<g data-was="navi" style="cursor:pointer"><path d="M845 760 H1015 L1005 778 H855Z" fill="#8a6a45" ${L}/><rect x="905" y="778" width="12" height="${BODEN - 796}" fill="#6b4b2e"/><path d="M852 752 L1008 752 L1000 760 L860 760Z" fill="#efe6cc" ${l1}/><path d="M880 756 L960 754" stroke="#2f5f9a" stroke-width="2"/><path d="M930 742 l14 14 l-26 2z" fill="#888"/>${schild(912, 706, '🧭 Navigation', 140)}</g>`;
  s += `<g data-was="buch2" style="cursor:pointer"><rect x="975" y="738" width="34" height="14" rx="2" fill="#7a2b25" ${l1}/><text x="992" y="749" text-anchor="middle" font-size="8" fill="#f3dc95">LOG</text></g>`;
  s += `<g data-was="tel" style="cursor:pointer"><rect x="1082" y="600" width="46" height="62" rx="8" fill="#c0392b" ${L}/><path d="M1089 612 q16 -14 32 0" fill="none" stroke="#2a1608" stroke-width="7" stroke-linecap="round"/><circle cx="1105" cy="638" r="11" fill="#f4efe6" ${l1}/>${schild(1105, 670, '☎️ Harms', 110)}</g>`;
  s += `<g data-was="manoever" style="cursor:pointer"><rect x="860" y="470" width="150" height="110" rx="6" fill="#f4efe6" ${L}/><path d="M880 560 h40 M900 560 v-60" stroke="#8a6a45" stroke-width="5"/><path d="M940 545 q20 -30 50 -20" fill="none" stroke="#2f5f9a" stroke-width="3" stroke-dasharray="6 5"/><path d="M955 540 l18 -6 l-4 16z" fill="#c0392b"/>${schild(935, 588, '⚓ Manöver', 130)}</g>`;
  /* Lampe */
  s += `<path d="M760 ${DACH} V${DACH + 26}" ${l1}/><path d="M745 ${DACH + 26} h30 l-6 26 h-18z" fill="#c9a24a" ${l1}/><ellipse cx="760" cy="${DACH + 60}" rx="60" ry="26" fill="#fff3c4" opacity=".35"/>`;
  /* Crew in der Kajüte: stehen am Kartentisch, auf Kniehöhe angeschnitten; über dem Kopf wenig Platz */
  s += fig('smilla', 790, BODEN + 30, 3.1, {pose: 'zeigen'}) + fig('hinnerk', 1010, BODEN + 30, 3.2) + `<g transform="translate(935 752) scale(1.5)">${FIGUREN.figur('backbord', {pose: 'liegen', blick: 'seite', dreh: false})}</g>`;
  /* 4 Spiele rechts: Angel, Mäuseloch */
  s += `<g data-was="mausloch" style="cursor:pointer"><path d="M1150 ${BODEN - 18} v-26 q14 -16 28 0 v26z" fill="#2a1608"/></g>`;
  s += `<g data-was="spiele" style="cursor:pointer"><path d="M1170 600 L1250 830" stroke="#6b4b2e" stroke-width="5"/><path d="M1250 830 q10 10 2 22" fill="none" ${l1}/><circle cx="1180" cy="760" r="18" fill="#efe3c2" ${l1}/>${schild(1215, 860 - 40, '🎣 Spiele', 120)}</g>`;
  /* 5 Funk und Pyro (ausgegraut, Quak) */
  s += `<g data-was="funk" style="cursor:pointer">${grau(`<rect x="1285" y="610" width="90" height="56" rx="6" fill="#3b3f44" ${L}/><rect x="1295" y="620" width="40" height="20" fill="#9fd29a"/><circle cx="1355" cy="638" r="8" fill="#888"/><path d="M1300 610 v-40" stroke="#3b3f44" stroke-width="4"/>`)}${schild(1330, 676, '🔒 Funk', 110)}</g>`;
  s += `<g data-was="pyro" style="cursor:pointer">${grau(`<rect x="1285" y="740" width="90" height="70" rx="6" fill="#e8662c" ${L}/><path d="M1300 760 h60 M1300 776 h60 M1300 792 h60" stroke="#fff" stroke-width="5"/>`)}${schild(1330, 816, '🔒 Pyro', 110)}</g>`;
  /* 6 Motor im Heck: Tank, Werkzeug, Außenborder am Spiegel */
  s += `<g data-was="motor" style="cursor:pointer"><rect x="1395" y="${BODEN - 120}" width="70" height="100" rx="12" fill="#c0392b" ${L}/><rect x="1405" y="${BODEN - 140}" width="26" height="22" rx="4" fill="#3b3f44"/><path d="M1500 ${DECK - 10} h50 v90 h-14 v120 h-22 v-120 h-14z" fill="#3b3f44" ${L}/><path d="M1515 ${DECK + 30} h-30" stroke="#3b3f44" stroke-width="6"/>${schild(1440, 600, '⚙️ Motor', 120)}</g>`;
  /* Oben an Deck: Klabauter auf der Reling, Fender */
  s += `<g transform="translate(330 ${DECK - 60}) scale(2.2)">${FIGUREN.figur('klabauter', {pose: 'sitzen', blick: 'seite', dreh: false})}</g>`;
  s += `<ellipse cx="1180" cy="${DECK + 20}" rx="12" ry="24" fill="#2f6f8f" ${l1}/><path d="M1180 ${DECK - 4} v-14" ${l1}/>`;
  return {svg: `<svg class="ksvg" viewBox="0 290 ${W} 570" height="100%" style="display:block;height:100%;width:auto" preserveAspectRatio="xMinYMid meet"><g filter="url(#ks-lav)">${s}</g></svg>`, W};
}
function quak() { try { const a = new Audio('audio/piep.mp3'); a.playbackRate = .55; a.preservesPitch = false; a.volume = .6; a.play().catch(() => {}); } catch (e) {} }
const TUN_SCHNITT = {
  sks: () => { quak(); toast('Der SKS kommt später. Bis dahin bleibt die Ecke grau.'); },
  funk: () => { quak(); toast('Funk kommt, sobald die Kataloge da sind.'); }, pyro: () => { quak(); toast('Pyrotechnik kommt, sobald der Katalog da ist.'); },
  spiele: () => typeof gamesHub === 'function' ? gamesHub() : toast('Spielekiste'), buch: () => typeof setTab === 'function' ? setTab('frei') : toast('Frei üben'),
  knoten: () => typeof knotenBrett === 'function' ? knotenBrett() : toast('Knotenbrett'), navi: () => typeof navSchool === 'function' ? navSchool() : toast('Navigation'),
  buch2: () => typeof meinePruefungen === 'function' ? meinePruefungen() : toast('Meine Prüfungen'), tel: () => typeof harmsKommt === 'function' ? harmsKommt() : toast('Harms'),
  manoever: () => typeof maneuverGame === 'function' ? maneuverGame() : toast('Manöver'), motor: () => toast('Motorkunde kommt als eigener Bereich (Auftrag A24).'),
  buddel: () => toast('Ein Buddelschiff. Wer hat das da reingekriegt?'), mausloch: () => toast('Pssst. Da wohnt jemand.')
};

/* ---------- Seite ---------- */
const TABS = [['raum', 'Räumlich'], ['start', 'Startbild'], ['crew', 'Crew läuft'], ['kaj', 'Kajüte']];
const INFO = {
  raum: 'Neu: Die Welt schräg von oben. Boote, Steg und Häuser sind Körper mit Seitenwänden, Licht und Schatten; die Figuren aus dem Baukasten stehen darauf. „Ablegen“ lässt die Frieda eine Runde fahren.',
  start: 'Neu: Das Startbild. Die Frieda fährt, die Wellen ziehen vorbei, leiser Motor. Tipp auf das Boot: „Leinen los“ mit der Wahl, wie du heute hörst.',
  crew: 'Neu: Die Crew läuft über das Boot, auch über Bord. „Ansicht“ wechselt zwischen schräg von oben, von der Seite und von achtern; Seite und Heck zeigen auch das Unterwasserschiff (für Erklärungen).',
  kaj: 'Neu: Die Kajüte als Schnitt durchs Boot. Wisch nach links (Bug, SKS) und rechts (Funk, Pyro, Motor). In der Mitte alles zum Lernen; die Dinge führen zu den echten Funktionen.'
};
let zurueck = null;
function seite(start, zu) {
  subScreen(); aufraeumen(); if (start) tab = start; vorher = false; zurueck = zu || null;
  app.innerHTML = `<style>
    .gt{display:flex;flex-direction:column;height:calc(100vh - 8px)}.gt-kopf{display:flex;align-items:center;gap:8px;padding:10px 12px 6px}.gt-kopf h1{margin:0;font-size:1.25rem;flex:1}
    .gt-tabs{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 6px}.gt-tabs button{flex:0 0 auto;border:1px solid #d8cdb5;background:#fbf7ee;border-radius:999px;padding:6px 12px;font:inherit;font-size:.9rem}.gt-tabs button.an{background:#2f5f6e;color:#fff;border-color:#2f5f6e}
    .gt-buehne{position:relative;flex:1;min-height:300px;margin:0 8px;border-radius:14px;overflow:hidden;background:#3b7591}.gt-buehne.scroll{overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;background:#f1e6cf}
    .gt-vn{position:absolute;top:8px;left:8px;display:flex;background:rgba(251,247,238,.92);border-radius:999px;padding:3px;z-index:3;box-shadow:0 1px 4px rgba(0,0,0,.2)}.gt-vn button{border:0;background:none;border-radius:999px;padding:5px 12px;font:inherit;font-size:.85rem}.gt-vn button.an{background:#e8a33c;color:#1d1a14;font-weight:700}
    .gt-info{font-size:.82rem;color:#5b5346;padding:6px 14px 0;margin:0}.gt-knoepfe{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px 12px}.gt-knoepfe .btn{padding:8px 12px;font-size:.88rem}
    .gt-tipp{position:absolute;left:50%;top:22%;white-space:nowrap;transform:translateX(-50%);background:rgba(251,247,238,.9);border-radius:999px;padding:8px 16px;font-weight:700;pointer-events:none;animation:gtp 2.4s ease-in-out infinite;z-index:2}@keyframes gtp{50%{opacity:.55}}
    .gt-titel{position:absolute;top:12%;left:0;right:0;text-align:center;font-family:'Baloo 2',sans-serif;font-size:2.3rem;color:#fbf7ee;text-shadow:0 2px 8px rgba(0,0,0,.35);pointer-events:none;z-index:2}
  </style><div class="gt"><div class="gt-kopf"><h1>🧪 Grafik-Tests</h1><button class="btn small ghost" id="gtback">Zurück</button></div>
    <div class="gt-tabs">${TABS.map(([id, n]) => `<button data-tab="${id}" class="${id === tab ? 'an' : ''}">${n}</button>`).join('')}</div>
    <div class="gt-buehne" id="gtb"></div><p class="gt-info" id="gtinfo"></p><div class="gt-knoepfe" id="gtk"></div></div>`;
  $('#gtback').onclick = () => { aufraeumen(); (zurueck || renderSettings)(); };
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; vorher = false; app.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('an', x === b)); zeigen(); });
  laden().then(zeigen).catch(e => { console.error(e); $('#gtb').innerHTML = '<p style="color:#fff;padding:20px">Die Grafik ließ sich nicht laden. Prüf dein Internet.</p>'; });
}
function vnKnopf() { return `<div class="gt-vn"><button data-vn="0" class="${vorher ? '' : 'an'}">Nachher</button><button data-vn="1" class="${vorher ? 'an' : ''}">Vorher</button></div>`; }
function knoepfe(liste) {
  const k = $('#gtk'); k.innerHTML = liste.map(([id, t, ghost]) => `<button class="btn ${ghost ? 'ghost' : ''}" data-k="${id}">${t}</button>`).join('');
  liste.forEach(([id, , , fn]) => { const b = k.querySelector(`[data-k="${id}"]`); if (b) b.onclick = () => { AUD.click(); fn(b); }; });
}
const stilKnopf = () => ['stil', stil() === 'laviert' ? '🖋️ Feder laviert' : '💧 Weich', true, b => { cfg().raumStil = stil() === 'laviert' ? 'weich' : 'laviert'; save(); if (B) B.stil(stil()); b.textContent = stil() === 'laviert' ? '🖋️ Feder laviert' : '💧 Weich'; }];
function zeigen() {
  aufraeumen();
  const el = $('#gtb'); el.className = 'gt-buehne'; el.innerHTML = ''; $('#gtinfo').textContent = vorher ? 'Vorher: so sieht es heute aus. Mit „Nachher“ zurück zum neuen Bild.' : INFO[tab];
  const box = document.createElement('div'); box.style.cssText = 'position:absolute;inset:0'; el.appendChild(box);
  el.insertAdjacentHTML('beforeend', vnKnopf());
  el.querySelectorAll('[data-vn]').forEach(b => b.onclick = () => { vorher = b.dataset.vn === '1'; zeigen(); });
  if (tab === 'raum') {
    if (vorher) { nachladen('film.js').then(() => { FILMB.mount(box, {voll: true}); FILMB.ort('liegeplatz'); }).catch(() => toast('Die Filmbühne ließ sich nicht laden.')); knoepfe([]); return; }
    B = RAUM.buehne(box, {szene: 'hafen', stil: stil(), zoom: 1.7});
    let fahrt = false, nah = true;
    knoepfe([['ablegen', '⛵ Ablegen', false, b => { fahrt = !fahrt; B.fahrt(fahrt); b.textContent = fahrt ? '⚓ Anhalten' : '⛵ Ablegen'; }],
      ['zoom', '🔭 Totale', true, b => { nah = !nah; B.kamera({s: nah ? 1.7 : 1.05}); b.textContent = nah ? '🔭 Totale' : '🔍 Näher'; }], stilKnopf()]);
  } else if (tab === 'start') {
    if (vorher) { el.insertAdjacentHTML('beforeend', '<p style="position:absolute;top:60px;left:16px;right:16px;color:#fff">Vorher ist das bisherige Deck. Es bleibt, solange der Schalter „Als Startbild der App“ aus ist.</p>'); knoepfe([['deck', '⚓ Bisheriges Deck öffnen', false, () => { aufraeumen(); setTab('deck'); }]]); return; }
    B = RAUM.buehne(box, {szene: 'fahrt', stil: stil(), zoom: 2.3, mitte: .66, neigung: .6, tippBoot: () => { AUD.click(); leinenLos(); }});
    el.insertAdjacentHTML('beforeend', `<div class="gt-titel">Leinen los</div><div class="gt-tipp">Tipp auf die Frieda</div>`);
    knoepfe([['ton', '🔊 Motor an', true, b => { if (ton) { ton.pause(); ton = null; b.textContent = '🔊 Motor an'; return; } ton = new Audio('audio/motor-lauf.mp3'); ton.loop = true; ton.volume = .12; ton.play().catch(() => {}); b.textContent = '🔈 Motor aus'; }],
      ['app', cfg().startNeu !== false ? '✅ Startbild der App: an' : '◻️ Startbild der App: aus', true, b => { cfg().startNeu = cfg().startNeu === false; save(); const an = cfg().startNeu !== false; b.textContent = an ? '✅ Startbild der App: an' : '◻️ Startbild der App: aus'; toast(an ? 'Beim Öffnen kommt das neue Startbild. „Deck wie bisher“ führt zurück.' : 'Das Deck ist wieder wie vorher.'); }], stilKnopf()]);
  } else if (tab === 'crew') {
    if (vorher) { nachladen('film.js').then(() => { FILMB.mount(box, {voll: true}); FILMB.ort('liegeplatz'); }).catch(() => {}); knoepfe([]); $('#gtinfo').textContent = 'Vorher: In den Filmfolgen stehen die Figuren fest an ihrem Platz; Wechsel gibt es nur als Überblendung an der Pinne.'; return; }
    /* v5.89: Seite und achtern kommen aus demselben 3D-Boot (raum.js, Szene „ansicht“, mit Unterwasserschiff); die alte Seitenbühne bleibt als „Seite alt“ */
    const ANS = ['schraeg', 'seite', 'heck', 'alt'], ANS_N = {schraeg: '↗️ Schräg', seite: '↔️ Seite', heck: '⬆️ Heck', alt: '🗂️ Seite alt'};
    let ansicht = 'schraeg';
    const neu = () => { aufraeumen(); box.innerHTML = ''; box._sb = null; if (ansicht === 'alt') { const sb = seitenBuehne(box); sideStop = () => sb.stop(); B = null; box._sb = sb; } else if (ansicht === 'schraeg') B = RAUM.buehne(box, {szene: 'hafen', stil: stil(), zoom: 3, mitte: .52}); else B = RAUM.buehne(box, {szene: 'ansicht', blick: ansicht, stil: stil()}); };
    neu();
    const tu = (schraeg, seite2) => () => { if (box._sb) seite2(box._sb); else if (B) schraeg(B); };
    knoepfe([
      ['steuer', '🧭 Smilla ans Steuer', false, tu(b => { b.geh('hinnerk', 'cockpit'); setTimeout(() => b.geh('smilla', 'steuer'), 700); }, s => { s.geh('hinnerk', 'cockpit'); setTimeout(() => s.geh('smilla', 'steuer'), 900); })],
      ['vorn', '👣 Hinnerk nach vorn', false, tu(b => b.geh('hinnerk', 'vorschiff'), s => s.geh('hinnerk', 'vorschiff'))],
      ['kaj', '🚪 Hinnerk in die Kajüte', true, tu(b => { const m = b.crew('hinnerk'); if (m) m.runter = true; b.geh('hinnerk', 'niedergang'); }, s => s.geh('hinnerk', 'niedergang'))],
      ['mob', '🛟 Mann über Bord', true, tu(b => { b.geh('smilla', 'wasser', () => setTimeout(() => b.ding('ring'), 500)); }, s => { s.geh('smilla', 'wasser'); setTimeout(() => s.ring(true), 2200); })],
      ['fender', '🎈 Fender rein/raus', true, tu(b => b.ding('fender'), () => toast('In der Seitenansicht hängen die Fender fest am Boot.'))],
      ['neu', '↺ Von vorn', true, () => neu()],
      ['ansicht', 'Ansicht: ↗️ Schräg', true, b => { ansicht = ANS[(ANS.indexOf(ansicht) + 1) % ANS.length]; b.textContent = 'Ansicht: ' + ANS_N[ansicht]; neu(); }], stilKnopf()]);
  } else if (tab === 'kaj') {
    if (vorher) { el.insertAdjacentHTML('beforeend', '<p style="position:absolute;top:60px;left:16px;right:16px;color:#fff">Vorher ist die bisherige Kajüte zum Wischen.</p>'); knoepfe([['kaj', '🛋️ Bisherige Kajüte öffnen', false, () => { aufraeumen(); setTab('cabin'); }]]); return; }
    el.style.background = '#f1e6cf'; const k = schnittSvg(); box.style.cssText = 'position:absolute;inset:0;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch'; box.innerHTML = k.svg; const sc = box;
    requestAnimationFrame(() => { sc.scrollLeft = (sc.scrollWidth - sc.clientWidth) * .5; });
    box.querySelectorAll('[data-was]').forEach(g => g.addEventListener('click', () => { AUD.click(); (TUN_SCHNITT[g.dataset.was] || (() => {}))(); }));
    knoepfe([['links', '⬅️ Bug', true, () => sc.scrollTo({left: 0, behavior: 'smooth'})], ['mitte', '⏺ Mitte', true, () => sc.scrollTo({left: (sc.scrollWidth - sc.clientWidth) * .5, behavior: 'smooth'})], ['rechts', 'Heck ➡️', true, () => sc.scrollTo({left: sc.scrollWidth, behavior: 'smooth'})]]);
  }
}
/* Startbild vor dem Deck (nur wenn S.cfg.startNeu an ist) */
function startbild(weiter) {
  return laden().then(() => {
    subScreen(); aufraeumen();
    app.innerHTML = `<div style="position:fixed;inset:0;background:#3b7591"><div id="gtstart" style="position:absolute;inset:0"></div>
      <div class="gt-titel" style="position:absolute;top:12%;left:0;right:0;text-align:center;font-family:'Baloo 2',sans-serif;font-size:2.4rem;color:#fbf7ee;text-shadow:0 2px 8px rgba(0,0,0,.35);pointer-events:none">Leinen los</div>
      <div style="position:absolute;left:0;right:0;bottom:22px;display:flex;justify-content:center;gap:10px"><button class="btn" id="gtlos">⚓ Leinen los</button><button class="btn ghost" id="gtdeck" style="background:rgba(251,247,238,.9)">Deck wie bisher</button></div></div>`;
    B = RAUM.buehne($('#gtstart'), {szene: 'fahrt', stil: stil(), zoom: 2.3, mitte: .62, neigung: .6, tippBoot: () => { AUD.unlock && AUD.unlock(); leinenLos(); }});
    $('#gtlos').onclick = () => { AUD.unlock && AUD.unlock(); leinenLos(); };
    $('#gtdeck').onclick = () => { aufraeumen(); weiter(); };
  });
}
window.GRAFIKTEST = {seite, startbild, aufraeumen, leinenLos};
})();
