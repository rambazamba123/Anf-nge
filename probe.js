/* ==========================================================================
   Skipper – Probe „Leinen los“ (v6.05, Nutzer 13.12.2026: „Mach eine kurze Probe, Folge (nur Beispielszenen) und alle Varianten der Figuren etc.
   nochmal in Action. Dann wähle ich aus.“ – „Alles mit der neuen Grafik etc.“)
   Werkstatt → „🎬 Probe: Leinen los“ oder index.html?probe. Zwei Reiter:
   1 Szenen: sechs kurze Beispielszenen aus Hörtag 1 und 2 auf der neuen Grafik (Kutter Frieda auf der Raum-Bühne, Kajüte im Schnitt),
     Sprecher im Medaillon mit Mund, Untertitel, Gratis-Stimme des Handys, eine Entweder-oder-Frage.
   2 Figuren in Action: jede Figur und jede Hinnerk-Variante läuft auf der Stelle; Antippen = sie spricht.
   Unten die Varianten (Hinnerk, Körperbau, Augen, Zeichenstil, Kleidung, Papier-Art, Tageszeit, Wetter, Seegang). Sie gelten sofort;
   „✓ Übernehmen“ speichert sie (S.cfg.look und S.cfg.raum…), sonst stellt „Zurück“ alles wie vorher. „📋 Auswahl kopieren“ für den Chat.
   ========================================================================== */
(() => {
'use strict';
if (window.PROBE) return;
const r1 = n => Math.round(n * 10) / 10;
const cfg = () => { if (!S.cfg) S.cfg = {}; return S.cfg; };
const look = () => { const c = cfg(); if (!c.look) c.look = {}; return c.look; };
const laden = () => Promise.all(['figuren.js', 'boot.js', 'wasser.js', 'kulissen.js', 'kajschnitt.js'].map(nachladen))
  .then(() => nachladen('werft2.js').then(() => { WERFT2.stand(); return WERFT2.laden(WERFT2.HAUPT); }).catch(() => {}))
  .then(() => nachladen('raum.js'));
const HANDY = {hinnerk: 'hinnerk', smilla: 'smilla', klabauter: 'klabauter', harms: 'kroeger', hilke: 'hafenmeister'};
const NAME = {hinnerk: 'Hinnerk', smilla: 'Smilla', klabauter: 'Klabauter', harms: 'Harms', hilke: 'Hilke'};

let tab = 'szenen', szeneNr = 0, B = null, K = null, lauf = 0, stumm = false, alt = null, uebernommen = false, zurueck = null, animStop = null;

/* ---------- Die Szenen (Wortlaut aus podcast/folgen/leinen-los-*.md, gekürzt) ---------- */
const SZENEN = [
  {titel: 'Zu verkaufen', ort: 'Steg Kuttershaven, Vormittag', buehne: {art: 'raum', szene: 'ansicht', blick: 'seite', haeuser: true, zeit: 'tag', see: 1}, schritte: [
    {wer: 'hinnerk', t: 'Mooooooooin!'},
    {wer: 'smilla', t: 'Käpt\'n. Da steht wer vor deinem Schild.'},
    {wer: 'hinnerk', t: 'Endlich. Seit März hängt dat da.'},
    {wer: 'hinnerk', t: 'Dat is die Frieda. Zehneinhalb Meter. Mehr Herz als Lack.'},
    {wer: 'smilla', t: 'Und mehr Rost als Herz.'},
    {wer: 'klabauter', t: 'Patina! Patina!'},
    {wer: 'hinnerk', t: 'Einen Euro. Und ich fahr mit, bis du deinen Schein hast.'}]},
  {titel: 'Der Schlüssel', ort: 'Im Salon, am Steuerstand', buehne: {art: 'kajuete', heran: 'tel'}, schritte: [
    {wer: 'hinnerk', t: 'Hier. Dein Schlüssel. Korken dran, damit er schwimmt.'},
    {wer: 'smilla', t: 'Danke. Den nehm ich mal. Unten drin läuft ein Diesel mit dreißig PS.'},
    {frage: 'Ohne Schein darfst du nur ein Boot mit kleinem Motor fahren. Wo ist die Grenze beim Verbrenner?', wahl: ['bei fünfzehn PS', 'bei dreißig PS'], richtig: 0, wer: 'smilla'},
    {wer: 'smilla', t: 'Fünfzehn. Elf Komma null drei Kilowatt. Beim Elektromotor sieben Komma fünf.'},
    {wer: 'hinnerk', t: 'Früher hat dat keinen interessiert.'},
    {wer: 'smilla', t: 'Früher hast du auch beim Tanken geraucht.'}]},
  {titel: 'Wer das Sagen hat', ort: 'Unterwegs auf der Brede', buehne: {art: 'raum', szene: 'fahrt', zeit: 'tag', see: 1}, schritte: [
    {wer: 'hinnerk', t: 'Ich mach mal kurz die Augen zu.', tu: b => { b.kitGeh('hinnerk', 'achterdeck', 3.2); setTimeout(() => b.kitGeh('smilla', 'steuer', 3), 900); }},
    {wer: 'smilla', t: 'Er macht kein Nickerchen. Er überlegt mit geschlossenen Augen.'},
    {wer: 'smilla', t: 'Solange er überlegt, bin ich seine Stellvertreterin. Dann hab ich den Hut auf.'},
    {wer: 'klabauter', t: 'Oder! Oder!'},
    {wer: 'hinnerk', t: 'Einer hat den Hut auf. Zwei Hüte gibt nur Streit.'}]},
  {titel: 'Hilkes Ordner', ort: 'Hafenbüro Kuttershaven', buehne: {art: 'duett', links: 'hilke', rechts: 'hinnerk', szene: 'hafen'}, schritte: [
    {wer: 'hilke', t: 'Erst die Tür zu, dann reden. Moin.'},
    {wer: 'hinnerk', t: 'Moin, moin. Kiek mol. Neue Hecklaterne. Vom Flohmarkt. Drei Euro.'},
    {wer: 'hilke', t: 'Da steht Ce-E. Das reicht nicht.'},
    {wer: 'smilla', t: 'Laternen und Horn brauchen eine Zulassung vom BSH. Oder eine gleichwertige aus der EU.'},
    {wer: 'hinnerk', t: 'Die stell ich mir in die Kajüte. Als Leselampe.'}]},
  {titel: 'Das rote Telefon', ort: 'Im Salon', buehne: {art: 'kajuete', heran: 'tel'}, schritte: [
    {ton: 'telefon'},
    {wer: 'hinnerk', t: 'Frieda, Hinnerk.'},
    {wer: 'harms', t: 'Harms. Ich hab gehört, du hast die Frieda verkauft. Für einen Euro.'},
    {wer: 'harms', t: 'Ich bin dein Prüfer. Bis dahin rufe ich an. Wann es mir passt.'},
    {wer: 'smilla', t: 'Woher weiß der das?'},
    {wer: 'hinnerk', t: 'Hilke.'}]},
  {titel: 'Abends vor Anker', ort: 'Schilfwinkel, Abend', buehne: {art: 'raum', szene: 'ansicht', blick: 'seite', zeit: 'abend', see: 0}, schritte: [
    {wer: 'hinnerk', t: 'Siehste. Vor Dunkelwerden. Immer.', tu: b => b.zeit('abend')},
    {wer: 'smilla', t: 'Warum eigentlich immer?'},
    {wer: 'hinnerk', t: 'Frühstück.', tu: b => setTimeout(() => b.zeit('nacht'), 1200)},
    {wer: 'klabauter', t: 'Leinen los!'}]}
];

/* ---------- Varianten ---------- */
function gruppen() {
  const F = window.FIGUREN, V = F.VARIANTEN.hinnerk, L = look(), c = cfg();
  const kl = (id, teil) => Object.entries(F.FIG[id].kleid[teil] || {});
  return [
    {id: 'hin', name: 'Hinnerk', wahl: Object.entries(V).map(([k, v]) => [k, v.kurz + ' ' + v.name]), jetzt: () => (L.var || {}).hinnerk || 'walross', setz: v => { L.var = {...(L.var || {}), hinnerk: v}; }},
    {id: 'typ', name: 'Körperbau (alle)', wahl: [['', 'Je Figur'], ...Object.entries(F.TYPEN).map(([k, v]) => [k, v.name])], jetzt: () => L.typAlle || '', setz: v => { if (v) L.typAlle = v; else delete L.typAlle; }},
    {id: 'auge', name: 'Augen', wahl: [['', 'Punkt (Standard)'], ...Object.entries(F.AUGEN).filter(([k]) => k !== 'punkt')], jetzt: () => L.auge || '', setz: v => { if (v) L.auge = v; else delete L.auge; }},
    {id: 'stil', name: 'Zeichenstil', wahl: Object.entries(F.STILE).map(([k, v]) => [k, v.split(':')[0]]), jetzt: () => L.stil || 'laviert', setz: v => { L.stil = v; }},
    {id: 'hhut', name: 'Hinnerks Mütze', wahl: kl('hinnerk', 'hut'), jetzt: () => ((L.kleid || {}).hinnerk || {}).hut || 'elbsegler', setz: v => { L.kleid = L.kleid || {}; L.kleid.hinnerk = {...(L.kleid.hinnerk || {}), hut: v}; }},
    {id: 'hjacke', name: 'Hinnerks Jacke', wahl: kl('hinnerk', 'jacke'), jetzt: () => ((L.kleid || {}).hinnerk || {}).jacke || 'troyer', setz: v => { L.kleid = L.kleid || {}; L.kleid.hinnerk = {...(L.kleid.hinnerk || {}), jacke: v}; }},
    {id: 'shaar', name: 'Smillas Haar', wahl: kl('smilla', 'haar'), jetzt: () => ((L.kleid || {}).smilla || {}).haar || 'zopf', setz: v => { L.kleid = L.kleid || {}; L.kleid.smilla = {...(L.kleid.smilla || {}), haar: v}; }},
    {id: 'sjacke', name: 'Smillas Jacke', wahl: kl('smilla', 'jacke'), jetzt: () => ((L.kleid || {}).smilla || {}).jacke || 'regen', setz: v => { L.kleid = L.kleid || {}; L.kleid.smilla = {...(L.kleid.smilla || {}), jacke: v}; }},
    {id: 'wasser', name: 'Papier-Art (Wasser)', wahl: Object.entries(RAUM.WASSER), jetzt: () => c.raumWasser || 'papier', setz: v => { c.raumWasser = v; }},
    {id: 'zeit', name: 'Tageszeit', wahl: Object.entries(RAUM.ZEIT), jetzt: () => c.raumZeit || 'tag', setz: v => { c.raumZeit = v; }},
    {id: 'wetter', name: 'Wetter', wahl: Object.entries(RAUM.WETTER), jetzt: () => c.raumWetter || 'klar', setz: v => { c.raumWetter = v; }},
    {id: 'see', name: 'Seegang', wahl: RAUM.SEE.map((n, i) => [String(i), n]), jetzt: () => String(c.raumSee != null ? c.raumSee : 1), setz: v => { c.raumSee = +v; }}
  ];
}
const KOPIE = ['look', 'raumWasser', 'raumZeit', 'raumWetter', 'raumSee'];
function merken() { const c = cfg(); alt = {}; KOPIE.forEach(k => { alt[k] = c[k] === undefined ? undefined : JSON.parse(JSON.stringify(c[k])); }); }
function wiederherstellen() { if (!alt) return; const c = cfg(); KOPIE.forEach(k => { if (alt[k] === undefined) delete c[k]; else c[k] = alt[k]; }); if (typeof lookAnwenden === 'function') lookAnwenden(); }
function auswahlText() {
  const g = gruppen(); return 'Probe „Leinen los“ – meine Auswahl:\n' + g.map(x => { const w = x.jetzt(), e = x.wahl.find(([k]) => String(k) === String(w)); return `- ${x.name}: ${e ? e[1] : w}`; }).join('\n');
}

/* ---------- Seite ---------- */
function oeffnen(zu) {
  subScreen(); aufraeumen(); merken(); uebernommen = false; zurueck = zu || null;
  app.innerHTML = `<style>
    .pr{position:fixed;inset:0;display:flex;flex-direction:column;background:#efe5cf;color:#2b2620;padding-bottom:env(safe-area-inset-bottom)}
    .pr-kopf{display:flex;align-items:center;gap:8px;padding:10px 12px 4px}.pr-kopf h1{margin:0;font-size:1.2rem;flex:1}
    .pr-tabs{display:flex;gap:6px;padding:0 12px 6px}.pr-tabs button,.pr-chips button{border:1px solid #d8cdb5;background:#fbf7ee;color:#2b2620;border-radius:999px;padding:6px 11px;font:inherit;font-size:.85rem;white-space:nowrap}
    .pr-tabs button.an,.pr-chips button.an{background:#2f5f6e;color:#fff;border-color:#2f5f6e}
    .pr-buehne{position:relative;flex:1;min-height:250px;margin:0 8px;border-radius:14px;overflow:hidden;background:#3b7591}
    .pr-buehne.galerie{background:#f6efdf;overflow-y:auto}
    .pr-med{position:absolute;left:8px;bottom:8px;width:84px;height:84px;border-radius:50%;background:#fbf7ee;border:3px solid #c9a03c;box-shadow:0 2px 8px rgba(0,0,0,.35);overflow:hidden;z-index:5;transition:opacity .25s;opacity:0}
    .pr-med.da{opacity:1}.pr-med svg{width:100%;height:100%}
    .pr-ut{position:absolute;left:100px;right:8px;bottom:12px;z-index:5;background:rgba(24,34,40,.82);color:#fbf7ee;border-radius:12px;padding:8px 11px;font-size:.92rem;line-height:1.35;opacity:0;transition:opacity .2s}
    .pr-ut.da{opacity:1}.pr-ut b{color:#f2c55c;font-size:.78rem;display:block}
    .pr-st .ks-karte,.pr-st .ks-pf,.pr-st .ks-dreh{display:none!important}
    .pr-ort{position:absolute;top:8px;left:8px;z-index:5;background:rgba(251,247,238,.9);border-radius:999px;padding:4px 10px;font-size:.78rem;font-weight:700}
    .pr-frage{position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:18px;background:rgba(24,34,40,.72);color:#fbf7ee;text-align:center}
    .pr-frage p{margin:0;font-size:1.05rem;font-weight:700}.pr-frage button{font:inherit;border:0;border-radius:12px;padding:12px;background:#fbf7ee;color:#2b2620;font-weight:700}
    .pr-frage button.ok{background:#4d9a5a;color:#fff}.pr-frage button.falsch{background:#b5483a;color:#fff}.pr-frage .uhr{font-size:.8rem;opacity:.8}
    .pr-leiste{display:flex;gap:6px;align-items:center;padding:6px 10px 2px;overflow-x:auto;scrollbar-width:none}.pr-leiste::-webkit-scrollbar{display:none}
    .pr-leiste .btn{padding:6px 10px;flex:none}
    .pr-var{max-height:24vh;overflow-y:auto;padding:2px 10px 8px;border-top:1px solid #d8cdb5;margin-top:4px}
    .pr-var h4{margin:7px 0 4px;font-size:.78rem;text-transform:uppercase;letter-spacing:.04em;opacity:.7}
    .pr-chips{display:flex;gap:5px;overflow-x:auto;padding-bottom:3px;scrollbar-width:none}.pr-chips::-webkit-scrollbar{display:none}
    .pr-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;padding:8px}
    .pr-karte{background:#fbf7ee;border:1px solid #e0d5bd;border-radius:12px;padding:4px 4px 6px;text-align:center;font-size:.74rem;line-height:1.2;cursor:pointer}
    .pr-karte svg{width:100%;height:118px;display:block}.pr-karte.spricht{border-color:#c9a03c;box-shadow:0 0 0 2px #c9a03c}
    .pr-gal h3{grid-column:1/-1;margin:6px 2px 0;font-size:.9rem}
  </style><div class="pr"><div class="pr-kopf"><h1>🎬 Probe: Leinen los</h1><button class="btn small ghost" id="prback">Zurück</button></div>
    <div class="pr-tabs"><button data-tab="szenen">🎬 Szenen</button><button data-tab="figuren">🧑‍🤝‍🧑 Figuren in Action</button></div>
    <div class="pr-buehne" id="prb"></div>
    <div class="pr-leiste" id="prl"></div>
    <div class="pr-var" id="prv"></div>
    <div class="pr-leiste"><button class="btn" id="prok">✓ Übernehmen</button><button class="btn ghost" id="prcp">📋 Auswahl kopieren</button><button class="btn ghost" id="prreset">↩ Wie vorher</button></div></div>`;
  $('#prback').onclick = () => { aufraeumen(); if (!uebernommen) wiederherstellen(); (zurueck || renderSettings)(); };
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; zeigen(); });
  $('#prok').onclick = () => { uebernommen = true; save(); merken(); toast('Übernommen. So sieht es jetzt in der App aus.'); };
  $('#prcp').onclick = () => { const t = auswahlText(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Kopiert. Füg es im Chat ein.')).catch(() => sheet(`<h3>Deine Auswahl</h3><textarea style="width:100%;height:220px">${esc(t)}</textarea>`)); };
  $('#prreset').onclick = () => { wiederherstellen(); merken(); varianten(); zeigen(); };
  laden().then(() => { varianten(); zeigen(); }).catch(e => { console.error(e); $('#prb').innerHTML = '<p style="color:#fff;padding:20px">Die Grafik ließ sich nicht laden. Prüf dein Internet.</p>'; });
}
function varianten() {
  const box = $('#prv'); if (!box) return;
  const g = gruppen();
  box.innerHTML = g.map(x => `<h4>${x.name}</h4><div class="pr-chips">${x.wahl.map(([k, n]) => `<button data-g="${x.id}" data-w="${esc(String(k))}" class="${String(x.jetzt()) === String(k) ? 'an' : ''}">${esc(n)}</button>`).join('')}</div>`).join('');
  box.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
    const x = g.find(y => y.id === b.dataset.g); x.setz(b.dataset.w); if (typeof lookAnwenden === 'function') lookAnwenden();
    box.querySelectorAll(`[data-g="${x.id}"]`).forEach(y => y.classList.toggle('an', y === b));
    neuZeichnen(x.id);
  });
}
function neuZeichnen(was) {
  if (tab === 'figuren') return galerie();
  /* Wetter, Zeit, Seegang, Wasser gehen live; Figuren-Änderungen brauchen eine neue Bühne (die Figuren liegen im Vorrat der Bühne) */
  const c = cfg();
  if (B && was === 'zeit') return B.zeit(c.raumZeit); if (B && was === 'wetter') return B.wetter(c.raumWetter);
  if (B && was === 'see') return B.see(c.raumSee); if (B && was === 'wasser') return B.wasser(c.raumWasser);
  buehneBauen(SZENEN[szeneNr], false);
}
function zeigen() {
  app.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('an', b.dataset.tab === tab));
  aufraeumen(); const bu = $('#prb'); bu.classList.toggle('galerie', tab === 'figuren');
  if (tab === 'figuren') { $('#prl').innerHTML = '<span class="small muted" style="padding:0 4px">Antippen: die Figur spricht. Unten umschalten, alle ändern sich mit.</span>'; return galerie(); }
  $('#prl').innerHTML = `<button class="btn" id="prplay">▶ Abspielen</button><button class="btn ghost" id="prton">${stumm ? '🔇' : '🔊'}</button>` + SZENEN.map((s, i) => `<button class="btn ${i === szeneNr ? '' : 'ghost'}" data-sz="${i}">${i + 1} ${esc(s.titel)}</button>`).join('');
  $('#prplay').onclick = () => { AUD.unlock && AUD.unlock(); if (typeof VOX !== 'undefined' && VOX.phoneUnlock) VOX.phoneUnlock(); abspielen(szeneNr); };
  $('#prton').onclick = () => { stumm = !stumm; $('#prton').textContent = stumm ? '🔇' : '🔊'; };
  app.querySelectorAll('[data-sz]').forEach(b => b.onclick = () => { szeneNr = +b.dataset.sz; app.querySelectorAll('[data-sz]').forEach(x => x.classList.toggle('ghost', x !== b)); buehneBauen(SZENEN[szeneNr], true); });
  buehneBauen(SZENEN[szeneNr], true);
}
function aufraeumen() { lauf++; if (B) { B.stop(); B = null; } K = null; if (animStop) { animStop(); animStop = null; } try { speechSynthesis.cancel(); } catch (e) {} }

/* ---------- Bühne je Szene ---------- */
function buehneBauen(sz, neu) {
  if (neu) lauf++;
  if (B) { B.stop(); B = null; } K = null; if (animStop) { animStop(); animStop = null; }
  const bu = $('#prb'), c = cfg(), b = sz.buehne;
  bu.innerHTML = `<div class="pr-st" style="position:absolute;inset:0"></div><div class="pr-ort">${esc(sz.ort)}</div><div class="pr-med" id="prmed"></div><div class="pr-ut" id="prut"></div>`;
  const st = bu.querySelector('.pr-st');
  const raumO = {stil: c.raumStil === 'weich' ? 'weich' : 'laviert', wasser: c.raumWasser, kamm: c.raumKamm, dichte: c.raumDichte, see: c.raumSee != null ? c.raumSee : (b.see != null ? b.see : 1), wetter: c.raumWetter || 'klar', zeit: c.raumZeit || b.zeit || 'tag'};
  if (b.art === 'raum') {
    B = RAUM.buehne(st, {...raumO, szene: b.szene, blick: b.blick, schnitt: false, haeuser: b.haeuser, zoom: 2.3, mitte: .62, neigung: .6});
    if (b.szene === 'fahrt' && B.nah) B.nah(1);   /* näher ran, damit man die Crew laufen sieht */
    B.mit('klabauter', {});
  } else if (b.art === 'kajuete') {
    K = KAJSCHNITT.zeige(st, {});
    /* heranfahren wie in der App, aber ohne die Karte mit „Los“ (die Probe spielt nur); die Karte blendet das CSS unten aus */
    setTimeout(() => { if (K && K.wrap && K.wrap.isConnected && b.heran) K.heran(b.heran); }, 600);
  } else if (b.art === 'duett') {
    B = RAUM.buehne(st, {...raumO, szene: 'ansicht', blick: 'seite', schnitt: false, haeuser: true});   /* Blick aus dem Hafenbüro: die Frieda draußen am Steg, davor Hilkes Tresen */
    const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:space-around;padding:0 4% 0;pointer-events:none;z-index:2';
    d.innerHTML = [b.links, b.rechts].map((id, i) => `<svg viewBox="-34 -112 68 116" style="width:47%;max-width:210px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))"><g class="pr-duett" data-id="${id}"${i ? ' transform="scale(-1 1)"' : ''}>${FIGUREN.figur(id, {blick: 'vorn', pose: 'stehen', dreh: false})}</g></svg>`).join('');
    st.appendChild(d);
    const tr = document.createElement('div'); tr.style.cssText = 'position:absolute;left:0;right:0;bottom:0;height:30%;z-index:3;pointer-events:none;background:linear-gradient(#8a5a33,#6e4326 18%,#5d3820);border-top:6px solid #a8743f;box-shadow:0 -4px 12px rgba(0,0,0,.25)';
    tr.innerHTML = '<div style="position:absolute;left:8%;top:22%;width:26%;height:30%;background:#f4ead2;border-radius:3px;transform:rotate(-4deg);box-shadow:0 2px 3px rgba(0,0,0,.3)"></div><div style="position:absolute;right:12%;top:-18%;width:22px;height:30px;background:#c9a03c;border:2px solid #6e4326;border-radius:4px 4px 2px 2px"></div>';
    st.appendChild(tr);
  }
}

/* ---------- Abspielen ---------- */
const warte = ms => new Promise(r => setTimeout(r, ms));
function medaillon(wer) {
  const m = $('#prmed'); if (!m) return null;
  if (!wer) { m.classList.remove('da'); return null; }
  const f = FIGUREN.FIG[wer], tier = f && f.tier, h = tier ? 30 : (f ? f.h : 100);
  const vb = tier ? (wer === 'klabauter' ? '-18 -38 36 36' : '-14 -30 28 28') : `-20 ${r1(-h * 1.08)} 40 40`;
  m.innerHTML = `<svg viewBox="${vb}"><g class="pr-mg">${FIGUREN.figur(wer, {blick: 'vorn', pose: tier ? 'sitzen' : 'stehen', dreh: false})}</g></svg>`;
  m.classList.add('da'); return m.querySelector('.pr-mg');
}
async function sprich(wer, text, nr) {
  const ut = $('#prut'); if (ut) { ut.innerHTML = `<b>${NAME[wer] || wer}</b>${esc(text)}`; ut.classList.add('da'); }
  const g = medaillon(wer), duett = [...document.querySelectorAll(`.pr-duett[data-id="${wer}"]`)];
  let auf = true; const t0 = performance.now();
  const mund = () => { if (!auf || nr !== lauf) return; const k = Math.abs(Math.sin((performance.now() - t0) / 1000 * 10.5)) * (.55 + .45 * Math.abs(Math.sin((performance.now() - t0) / 1000 * 2.3)));
    if (g) FIGUREN.mund(g, k); duett.forEach(d => FIGUREN.mund(d, k)); requestAnimationFrame(mund); };
  requestAnimationFrame(mund);
  const min = 900 + text.length * 55;
  const rede = !stumm && typeof VOX !== 'undefined' && VOX.phoneTest ? Promise.race([VOX.phoneTest(HANDY[wer] || wer, text).catch(() => {}), warte(min + 6000)]) : warte(min);
  await Promise.all([rede, warte(stumm ? min : Math.min(min, 1200))]);
  auf = false; if (g) FIGUREN.mund(g, 0); duett.forEach(d => FIGUREN.mund(d, 0));
  await warte(350);
}
async function frage(s, nr) {
  const bu = $('#prb'); if (!bu) return;
  const d = document.createElement('div'); d.className = 'pr-frage';
  d.innerHTML = `<p>🔔 ${esc(s.t || s.frage)}</p>${s.wahl.map((w, i) => `<button data-i="${i}">${esc(w)}</button>`).join('')}<span class="uhr">Denkpause … (im Auto reicht es, im Kopf zu antworten)</span>`;
  bu.appendChild(d);
  try { AUD.sfx && AUD.sfx('glocke'); } catch (e) {}
  const gewaehlt = new Promise(r => d.querySelectorAll('[data-i]').forEach(b => b.onclick = () => r(+b.dataset.i)));
  sprich(s.wer, s.frage, nr);
  const i = await Promise.race([gewaehlt, warte(9000).then(() => -1)]);
  if (nr !== lauf) return d.remove();
  d.querySelectorAll('[data-i]').forEach((b, k) => b.classList.add(k === s.richtig ? 'ok' : k === i ? 'falsch' : ''));
  d.querySelector('.uhr').textContent = i < 0 ? 'Auflösung:' : i === s.richtig ? 'Richtig!' : 'Knapp daneben.';
  await warte(1800); d.remove();
}
async function abspielen(i) {
  const sz = SZENEN[i]; szeneNr = i; buehneBauen(sz, true); const nr = lauf;
  await warte(sz.buehne.art === 'kajuete' ? 1400 : 700);
  for (const s of sz.schritte) {
    if (nr !== lauf) return;
    if (s.tu && B) { try { s.tu(B); } catch (e) { console.error(e); } }
    if (s.ton) { for (let k = 0; k < 3; k++) { try { AUD.sfx && AUD.sfx('glocke', {rate: 2.4, vol: .5}); } catch (e) {} await warte(420); } await warte(500); continue; }   /* Telefon: kein eigenes Geräusch, drei helle Glockentöne */
    if (s.frage) { await frage(s, nr); continue; }
    if (s.t) await sprich(s.wer, s.t, nr);
  }
  if (nr !== lauf) return;
  medaillon(null); const ut = $('#prut'); if (ut) ut.classList.remove('da');
  if (i + 1 < SZENEN.length) { await warte(900); if (nr === lauf) { const b = app.querySelector(`[data-sz="${i + 1}"]`); if (b) app.querySelectorAll('[data-sz]').forEach(x => x.classList.toggle('ghost', x !== b)); abspielen(i + 1); } }
}

/* ---------- Figuren in Action ---------- */
function galerie() {
  if (animStop) { animStop(); animStop = null; }
  const F = window.FIGUREN, bu = $('#prb'); if (!bu || !F) return;
  const karten = [];
  const kopf = t => karten.push({kopf: t});
  kopf('Hinnerk: alle Varianten');
  Object.entries(F.VARIANTEN.hinnerk).forEach(([k, v]) => karten.push({id: 'hinnerk', name: v.kurz + ' ' + v.name, o: {var: k}, gang: F.FIG.hinnerk.gangStd, satz: 'Moin! Dat is die Frieda.'}));
  kopf('Die Crew');
  [['smilla', 'Und mehr Rost als Herz.'], ['harms', 'Ich bin dein Prüfer.'], ['hilke', 'Erst melden, dann festmachen.']].forEach(([id, satz]) => karten.push({id, name: F.FIG[id].name, o: {}, gang: F.FIG[id].gangStd, satz}));
  karten.push({id: 'klabauter', name: 'Klabauter fliegt', o: {pose: 'fliegen'}, flug: true, satz: 'Patina! Patina!'});
  karten.push({id: 'klabauter', name: 'Klabauter sitzt', o: {pose: 'sitzen'}, satz: 'Oder! Oder!'});
  kopf('Smilla in allen Körperbauten');
  Object.entries(F.TYPEN).forEach(([k, v]) => karten.push({id: 'smilla', name: v.name, o: {typ: k}, gang: F.FIG.smilla.gangStd, satz: 'Den nehm ich mal.'}));
  kopf('Bordkatze Backbord: Gangarten');
  Object.entries(F.KATZE_GANG).forEach(([k, v]) => karten.push({id: 'backbord', name: v.name, o: {pose: 'laufen'}, gang: k, katze: true}));
  kopf('Gäste der Reise');
  ['polizistin', 'schleuse', 'rangerin', 'seenotretter', 'lotse', 'jasper'].forEach(id => F.FIG[id] && karten.push({id, name: F.FIG[id].name, o: {}, gang: F.FIG[id].gangStd, satz: 'Moin.'}));
  bu.innerHTML = `<div class="pr-gal">${karten.map((k, i) => k.kopf ? `<h3>${esc(k.kopf)}</h3>` : `<div class="pr-karte" data-k="${i}"><svg viewBox="${k.katze ? '-34 -40 68 46' : k.id === 'klabauter' ? '-30 -60 60 66' : '-36 -112 72 118'}"><g class="pr-fg"></g></svg>${esc(k.name)}</div>`).join('')}</div>`;
  const cache = new Map(); let spricht = null, an = true, t0 = performance.now(), letzt = -1;
  const bild = (k, ph, vorn) => { const key = karten.indexOf(k) + ':' + ph + ':' + (vorn ? 1 : 0); if (!cache.has(key)) {
    const o = {...k.o, dreh: false}; if (vorn) { o.blick = 'vorn'; o.pose = k.flug ? 'fliegen' : (k.o.pose === 'laufen' ? 'sitzen' : 'stehen'); if (k.flug) o.schlag = ph / 12; }
    else if (k.flug) o.schlag = ph / 12; else if (k.gang) o.gang = {art: k.gang, t: ph / 12};
    cache.set(key, F.figur(k.id, o)); } return cache.get(key); };
  bu.querySelectorAll('.pr-karte').forEach(el => el.onclick = () => { const k = karten[+el.dataset.k]; if (!k.satz) return;
    spricht = {k, el, t0: performance.now()}; bu.querySelectorAll('.pr-karte').forEach(x => x.classList.toggle('spricht', x === el));
    if (typeof VOX !== 'undefined' && VOX.phoneTest && !stumm) VOX.phoneTest(HANDY[k.id] || k.id, k.satz).catch(() => {}).finally(() => { if (spricht && spricht.el === el) { spricht = null; el.classList.remove('spricht'); } });
    else setTimeout(() => { if (spricht && spricht.el === el) { spricht = null; el.classList.remove('spricht'); } }, 1800); });
  const tick = () => {
    if (!an || !bu.isConnected) return;
    const t = (performance.now() - t0) / 1000, ph = Math.floor(t * 12) % 12;
    if (ph !== letzt) { letzt = ph;
      bu.querySelectorAll('.pr-karte').forEach(el => { const k = karten[+el.dataset.k], vorn = spricht && spricht.el === el, g = el.querySelector('.pr-fg');
        g.innerHTML = bild(k, ph, vorn); if (vorn) F.mund(g, Math.abs(Math.sin(t * 10.5))); }); }
    else if (spricht) { const g = spricht.el.querySelector('.pr-fg'); F.mund(g, Math.abs(Math.sin(t * 10.5))); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  animStop = () => { an = false; };
}

window.PROBE = {oeffnen, SZENEN, _abspielen: abspielen, _B: () => B};
})();
