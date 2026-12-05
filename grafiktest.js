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

/* ---------- Kajüte als Schnitt: liegt seit v5.90 in kajschnitt.js (dieselbe Zeichnung wie in der App) ---------- */

/* ---------- Seite ---------- */
const TABS = [['raum', 'Räumlich'], ['start', 'Startbild'], ['crew', 'Crew läuft'], ['kaj', 'Kajüte']];
const INFO = {
  raum: 'Neu (v5.92): 🌊 schaltet vier Wasser-Stile im früheren Stil durch (Feder laviert, Glasplatten, Kinderbuch, Aquarell), 🌦 das Wetter (Morgendunst, Nebel, Abendgold, Nacht, Regen); die Wahl gilt auch fürs Startbild. Die Welt schräg von oben. Boote, Steg und Häuser sind Körper mit Seitenwänden, Licht und Schatten; die Figuren aus dem Baukasten stehen darauf. „Ablegen“ lässt die Frieda eine Runde fahren.',
  start: 'Neu: Das Startbild. Die Frieda fährt, die Wellen ziehen vorbei, leiser Motor. Tipp auf das Boot: „Leinen los“ mit der Wahl, wie du heute hörst.',
  crew: 'Neu: Die Crew läuft über das Boot, auch über Bord. „Ansicht“ wechselt: schräg von oben, Seite und Heck aufs Wasser geschaut (wie früher) und Seite und Heck im Schnitt mit Unterwasserschiff (für Erklärungen wie den Radeffekt). 🔍 zieht in zwei Stufen näher ans Boot. 🎨 und 🧰 zeigen, dass das Boot anpassbar ist (Farben und Extras; fest einstellen in der Werft ⚓).',
  kaj: 'Neu (v5.90): Die Kajüte als Schnitt durchs Boot, jetzt auch in der App. Der Hauptraum bleibt groß, die Seiten liegen tiefer unter Vordeck und Cockpit, darüber das Deck. Wisch nach links (Spiele, SKS) und rechts (Spiele, Funk, Pyro, Motor). Die Dinge führen zu den echten Funktionen.'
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
/* v5.92 (A103): Wasser und Wetter zum Vergleichen; die Wahl gilt auch fürs Startbild und die Filmprobe (S.cfg.raumWasser, S.cfg.raumWetter, neu, Standard „jetzt“ und „klar“) */
const look = () => ({wasser: cfg().raumWasser || 'jetzt', wetter: cfg().raumWetter || 'klar'});
const reihum = (liste, jetzt) => { const k = Object.keys(liste); return k[(k.indexOf(jetzt) + 1) % k.length]; };
const wasserKnopf = () => ['wasser', '🌊 Wasser: ' + (window.RAUM ? RAUM.WASSER[look().wasser] : ''), true, b => { cfg().raumWasser = reihum(RAUM.WASSER, look().wasser); save(); if (B && B.wasser) B.wasser(cfg().raumWasser); b.textContent = '🌊 Wasser: ' + RAUM.WASSER[cfg().raumWasser]; }];
const wetterKnopf = () => ['wetter', '🌦 Wetter: ' + (window.RAUM ? RAUM.WETTER[look().wetter] : ''), true, b => { cfg().raumWetter = reihum(RAUM.WETTER, look().wetter); save(); if (B && B.wetter) B.wetter(cfg().raumWetter); b.textContent = '🌦 Wetter: ' + RAUM.WETTER[cfg().raumWetter]; }];
const stilKnopf = () => ['stil', stil() === 'laviert' ? '🖋️ Feder laviert' : '💧 Weich', true, b => { cfg().raumStil = stil() === 'laviert' ? 'weich' : 'laviert'; save(); if (B) B.stil(stil()); b.textContent = stil() === 'laviert' ? '🖋️ Feder laviert' : '💧 Weich'; }];
function zeigen() {
  aufraeumen();
  const el = $('#gtb'); el.className = 'gt-buehne'; el.innerHTML = ''; $('#gtinfo').textContent = vorher ? 'Vorher: so sieht es heute aus. Mit „Nachher“ zurück zum neuen Bild.' : INFO[tab];
  const box = document.createElement('div'); box.style.cssText = 'position:absolute;inset:0'; el.appendChild(box);
  el.insertAdjacentHTML('beforeend', vnKnopf());
  el.querySelectorAll('[data-vn]').forEach(b => b.onclick = () => { vorher = b.dataset.vn === '1'; zeigen(); });
  if (tab === 'raum') {
    if (vorher) { nachladen('film.js').then(() => { FILMB.mount(box, {voll: true}); FILMB.ort('liegeplatz'); }).catch(() => toast('Die Filmbühne ließ sich nicht laden.')); knoepfe([]); return; }
    B = RAUM.buehne(box, {szene: 'hafen', stil: stil(), ...look(), zoom: 1.7});
    let fahrt = false, nah = true;
    knoepfe([['ablegen', '⛵ Ablegen', false, b => { fahrt = !fahrt; B.fahrt(fahrt); b.textContent = fahrt ? '⚓ Anhalten' : '⛵ Ablegen'; }],
      ['zoom', '🔭 Totale', true, b => { nah = !nah; B.kamera({s: nah ? 1.7 : 1.05}); b.textContent = nah ? '🔭 Totale' : '🔍 Näher'; }], stilKnopf(), wasserKnopf(), wetterKnopf()]);
  } else if (tab === 'start') {
    if (vorher) { el.insertAdjacentHTML('beforeend', '<p style="position:absolute;top:60px;left:16px;right:16px;color:#fff">Vorher ist das bisherige Deck. Es bleibt, solange der Schalter „Als Startbild der App“ aus ist.</p>'); knoepfe([['deck', '⚓ Bisheriges Deck öffnen', false, () => { aufraeumen(); setTab('deck'); }]]); return; }
    B = RAUM.buehne(box, {szene: 'fahrt', stil: stil(), ...look(), zoom: 2.3, mitte: .66, neigung: .6, tippBoot: () => { AUD.click(); leinenLos(); }});
    el.insertAdjacentHTML('beforeend', `<div class="gt-titel">Leinen los</div><div class="gt-tipp">Tipp auf die Frieda</div>`);
    knoepfe([['ton', '🔊 Motor an', true, b => { if (ton) { ton.pause(); ton = null; b.textContent = '🔊 Motor an'; return; } ton = new Audio('audio/motor-lauf.mp3'); ton.loop = true; ton.volume = .12; ton.play().catch(() => {}); b.textContent = '🔈 Motor aus'; }],
      ['app', cfg().startNeu !== false ? '✅ Startbild der App: an' : '◻️ Startbild der App: aus', true, b => { cfg().startNeu = cfg().startNeu === false; save(); const an = cfg().startNeu !== false; b.textContent = an ? '✅ Startbild der App: an' : '◻️ Startbild der App: aus'; toast(an ? 'Beim Öffnen kommt das neue Startbild. „Deck wie bisher“ führt zurück.' : 'Das Deck ist wieder wie vorher.'); }], stilKnopf(), wasserKnopf(), wetterKnopf()]);
  } else if (tab === 'crew') {
    if (vorher) { nachladen('film.js').then(() => { FILMB.mount(box, {voll: true}); FILMB.ort('liegeplatz'); }).catch(() => {}); knoepfe([]); $('#gtinfo').textContent = 'Vorher: In den Filmfolgen stehen die Figuren fest an ihrem Platz; Wechsel gibt es nur als Überblendung an der Pinne.'; return; }
    /* v5.89: Seite und achtern kommen aus demselben 3D-Boot (raum.js, Szene „ansicht“, mit Unterwasserschiff); die alte Seitenbühne bleibt als „Seite alt“ */
    /* v5.90 (A89, A90): Seite und Heck je „aufs Wasser“ (wie früher) und „als Schnitt“ (Unterwasserschiff), dazu Total/Halbnah/Nah */
    const ANS = ['schraeg', 'seite', 'seite-schnitt', 'heck', 'heck-schnitt', 'alt'], ANS_N = {schraeg: '↗️ Schräg', seite: '↔️ Seite', 'seite-schnitt': '↔️ Seite im Schnitt', heck: '⬆️ Heck', 'heck-schnitt': '⬆️ Heck im Schnitt', alt: '🗂️ Seite alt'};
    let ansicht = 'schraeg', nahStufe = 0;
    /* v5.91 (A94): Boot anpassen zum Ausprobieren: Farben der Werft (nur Vorschau, auf dieser Bühne) und Sätze von Extras (sonst gilt die Wahl in der Werft) */
    const FB = Object.entries((window.BOOT && BOOT.FARBEN) || {}), EXS = [null, ['anker', 'kajak', 'antenne', 'bimini', 'steuerrad', 'flagge', 'badeleiter', 'rettungsring', 'laternen'],
      ['glocke', 'solar', 'wimpel', 'angel', 'fenderset', 'laternen'], ['bordkanone', 'radar', 'grill', 'laternen']];
    const anpassen = () => { FB.forEach(([, f]) => Object.keys(f).forEach(k => box.style.removeProperty('--frieda-' + k)));
      if (farbI >= 0 && FB[farbI]) Object.entries(FB[farbI][1]).forEach(([k, v]) => { if (k !== 'name') box.style.setProperty('--frieda-' + k, v); });
      if (B && B.extras) B.extras(EXS[exI] || null); };
    const neu = () => { aufraeumen(); box.innerHTML = ''; box._sb = null;
      if (ansicht === 'alt') { const sb = seitenBuehne(box); sideStop = () => sb.stop(); B = null; box._sb = sb; }
      else if (ansicht === 'schraeg') { B = RAUM.buehne(box, {szene: 'hafen', stil: stil(), ...look(), zoom: 3, mitte: .52}); B.nah(nahStufe); }
      else B = RAUM.buehne(box, {szene: 'ansicht', blick: ansicht.startsWith('heck') ? 'heck' : 'seite', schnitt: ansicht.endsWith('schnitt'), nah: nahStufe, stil: stil(), ...look()});
      anpassen(); };
    let farbI = -1, exI = 0;
    neu();
    const tu = (schraeg, seite2) => () => { if (box._sb) seite2(box._sb); else if (B) schraeg(B); };
    knoepfe([
      ['steuer', '🧭 Smilla ans Steuer', false, tu(b => { b.geh('hinnerk', 'cockpit'); setTimeout(() => b.geh('smilla', 'steuer'), 700); }, s => { s.geh('hinnerk', 'cockpit'); setTimeout(() => s.geh('smilla', 'steuer'), 900); })],
      ['vorn', '👣 Hinnerk nach vorn', false, tu(b => b.geh('hinnerk', 'vorschiff'), s => s.geh('hinnerk', 'vorschiff'))],
      ['kaj', '🚪 Hinnerk in die Kajüte', true, tu(b => { const m = b.crew('hinnerk'); if (m) m.runter = true; b.geh('hinnerk', 'niedergang'); }, s => s.geh('hinnerk', 'niedergang'))],
      ['mob', '🛟 Mann über Bord', true, tu(b => { b.geh('smilla', 'wasser', () => setTimeout(() => b.ding('ring'), 500)); }, s => { s.geh('smilla', 'wasser'); setTimeout(() => s.ring(true), 2200); })],
      ['fender', '🎈 Fender rein/raus', true, tu(b => b.ding('fender'), () => toast('In der Seitenansicht hängen die Fender fest am Boot.'))],
      ['neu', '↺ Von vorn', true, () => neu()],
      ['ansicht', 'Ansicht: ↗️ Schräg', true, b => { ansicht = ANS[(ANS.indexOf(ansicht) + 1) % ANS.length]; b.textContent = 'Ansicht: ' + ANS_N[ansicht]; neu(); }],
      ['nah', '🔍 Total', true, b => { nahStufe = (nahStufe + 1) % 3; b.textContent = ['🔍 Total', '🔍 Halbnah', '🔍 Nah'][nahStufe]; if (B && B.nah) B.nah(nahStufe); }],
      ['farbe', '🎨 Farbe: wie Werft', true, b => { farbI = farbI + 1 >= FB.length ? -1 : farbI + 1; b.textContent = '🎨 Farbe: ' + (farbI < 0 ? 'wie Werft' : FB[farbI][1].name); anpassen(); }],
      ['extras', '🧰 Extras: wie Werft', true, b => { exI = (exI + 1) % EXS.length; b.textContent = '🧰 Extras: ' + (exI ? 'Satz ' + exI : 'wie Werft'); anpassen(); }], stilKnopf(), wasserKnopf(), wetterKnopf()]);
  } else if (tab === 'kaj') {
    if (vorher) { el.insertAdjacentHTML('beforeend', '<p style="position:absolute;top:60px;left:16px;right:16px;color:#fff">Vorher ist die bisherige Kajüte zum Wischen.</p>'); knoepfe([['kaj', '🛋️ Bisherige Kajüte öffnen', false, () => { aufraeumen(); setTab('cabin'); }]]); return; }
    el.style.background = '#2c1c11';
    nachladen('kajschnitt.js').then(() => (typeof loadKnoten === 'function' ? loadKnoten().catch(() => {}) : 0)).then(() => { if (!box.isConnected) return;
      const k = KAJSCHNITT.zeige(box, {}), sc = k.wrap;
      knoepfe([['links', '⬅️ Bug', true, () => sc.scrollTo({left: 0, behavior: 'smooth'})], ['mitte', '⏺ Mitte', true, k.mitte], ['rechts', 'Heck ➡️', true, () => sc.scrollTo({left: sc.scrollWidth, behavior: 'smooth'})],
        ['app', '🛋️ So in der App', false, () => { aufraeumen(); cfg().kajSchnitt = true; save(); setTab('cabin'); }]]); })
      .catch(() => { box.innerHTML = '<p style="color:#fff;padding:20px">Die Kajüte ließ sich nicht laden. Prüf dein Internet.</p>'; });
  }
}
/* Startbild vor dem Deck (nur wenn S.cfg.startNeu an ist) */
function startbild(weiter) {
  return laden().then(() => {
    subScreen(); aufraeumen();
    app.innerHTML = `<div style="position:fixed;inset:0;background:#3b7591"><div id="gtstart" style="position:absolute;inset:0"></div>
      <div class="gt-titel" style="position:absolute;top:12%;left:0;right:0;text-align:center;font-family:'Baloo 2',sans-serif;font-size:2.4rem;color:#fbf7ee;text-shadow:0 2px 8px rgba(0,0,0,.35);pointer-events:none">Leinen los</div>
      <div style="position:absolute;left:0;right:0;bottom:22px;display:flex;justify-content:center;gap:10px"><button class="btn" id="gtlos">⚓ Leinen los</button><button class="btn ghost" id="gtdeck" style="background:rgba(251,247,238,.9)">Deck wie bisher</button></div></div>`;
    B = RAUM.buehne($('#gtstart'), {szene: 'fahrt', stil: stil(), ...look(), zoom: 2.3, mitte: .62, neigung: .6, tippBoot: () => { AUD.unlock && AUD.unlock(); leinenLos(); }});
    $('#gtlos').onclick = () => { AUD.unlock && AUD.unlock(); leinenLos(); };
    $('#gtdeck').onclick = () => { aufraeumen(); weiter(); };
  });
}
window.GRAFIKTEST = {seite, startbild, aufraeumen, leinenLos};
})();
