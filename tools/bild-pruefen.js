#!/usr/bin/env node
/* Bild gleich Geschichte (v5.86, docs/film-regeln.md FK19–FK21, Grafik-Tor in docs/fehler-katalog.md Teil E).
   Nutzer 04.12.2026: „Wenn Smilla die Pinne nimmt, ist Hinnerk in der Grafik immer noch am Steuer“, „Smilla ist hier zweimal zu sehen“.
   1. Ohne Browser (läuft im pre-commit): In jeder Filmfolge muss ein Platzwechsel, den man hört, auch im Bild passieren.
      Regeln stehen unten in WECHSEL: Muster in einer Sprechzeile → welcher TU-Wert danach gelten muss (spätestens nach FRIST Zeilen).
   2. Mit --buehne (braucht python3 -m http.server 8765 im Projektordner): Jede Bühne zeigt jede Figur höchstens einmal (FK20),
      bei pinne = 0 und pinne = 1.
   Aufruf: node tools/bild-pruefen.js [--buehne] */
const fs = require('fs'), path = require('path');
const R = p => path.join(__dirname, '..', p);
const FRIST = 3;
/* wer: Sprecher; muster: was gesagt wird; tu/wert: was danach im Bild gelten muss */
const WECHSEL = [
  {wer: 'SMILLA', muster: /\bich (hab sie|steuer|übernehm)|ich hab die pinne|gib (mir )?die pinne/i, tu: 'pinne', wert: 1, was: 'Smilla übernimmt die Pinne'},
  {wer: 'HINNERK', muster: /pinne her|ich (übernehm|steuer) wieder|gib (mir )?die pinne/i, tu: 'pinne', wert: 0, was: 'Hinnerk übernimmt die Pinne'}
];
let fehler = 0;
const dateien = fs.readdirSync(R('podcast/folgen')).filter(f => /^film-.*\.md$/.test(f));
for (const f of dateien) {
  const zeilen = fs.readFileSync(R('podcast/folgen/' + f), 'utf8').split('\n');
  const st = {pinne: 0}, offen = [];
  zeilen.forEach((z, i) => {
    const tu = z.match(/^\[\[TU:(.*)\]\]/);
    if (tu) tu[1].split(',').forEach(x => { const m = x.trim().match(/^(\w+)=(-?[\d.]+)/); if (m && m[1] in st) st[m[1]] = +m[2]; });
    if (/^\[\[ORT:/.test(z)) st.pinne = st.pinne;   /* ein neuer Ort behält die Besetzung */
    if (/^\[\[GEH:.*>\s*steuer/.test(z)) st.pinne = 1;   /* v5.91: [[GEH: smilla > steuer]] auf der Raum-Bühne zeigt den Wechsel an der Pinne wie TU pinne */
    const sp = z.match(/^([A-ZÄÖÜ]+):\s*(.*)$/);
    for (let k = offen.length - 1; k >= 0; k--) { const o = offen[k];
      if (st[o.tu] === o.wert) { offen.splice(k, 1); continue; }
      if (sp) { o.rest--; if (o.rest < 0) { console.log(`✖ ${f}:${o.zeile}: ${o.was}, aber im Bild fehlt [[TU: ${o.tu}=${o.wert}/…]] (FK19)`); fehler++; offen.splice(k, 1); } } }
    if (sp) for (const w of WECHSEL) if (sp[1] === w.wer && w.muster.test(sp[2]) && st[w.tu] !== w.wert) offen.push({...w, zeile: i + 1, rest: FRIST});
  });
  for (const o of offen) { console.log(`✖ ${f}:${o.zeile}: ${o.was}, aber im Bild fehlt [[TU: ${o.tu}=${o.wert}/…]] (FK19)`); fehler++; }
}
if (!process.argv.includes('--buehne')) { console.log(fehler ? `${fehler} Fehler (Bild gleich Geschichte).` : `Bild gleich Geschichte: ${dateien.length} Filmfolgen in Ordnung.`); process.exit(fehler ? 1 : 0); }

(async () => {
  const {chromium} = require('playwright');
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 400, height: 860}});
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://127.0.0.1:8765/index.html'); await p.waitForTimeout(1500);
  await p.evaluate(async () => { for (const f of ['boot.js', 'figuren.js', 'film.js']) await nachladen(f); });
  const erg = await p.evaluate(async () => {
    document.body.innerHTML = '<div id="g" style="width:400px;height:860px;position:relative;overflow:hidden"></div>';
    const g = document.getElementById('g'); FILMB.mount(g, {voll: true});
    const sichtbar = el => { for (let e = el; e && e !== g; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .05 || e.getAttribute('opacity') === '0') return false; } return true; };
    const out = [];
    for (const ort of FILMB.ORTE) for (const blick of ['seite', 'heck', 'oben', 'innen', 'schnitt']) {
      let ok = true; try { FILMB._ebenen(ort, blick); } catch (e) { ok = false; } if (!ok) continue;
      for (const pinne of [0, 1]) {
        FILMB.reset(); FILMB.ort(ort, 'sofort', blick); FILMB.sofort({pinne: [pinne]}); await new Promise(r => setTimeout(r, 120));
        const set = [...g.querySelectorAll('.fb-set.an, .fb-set')].find(s => s.classList.contains('an')) || g;
        const n = {}; set.querySelectorAll('.cr').forEach(c => { const id = [...c.classList].find(k => k.startsWith('cr-')); if (id && !c.closest('[id$="-arme"]') && sichtbar(c)) n[id] = (n[id] || 0) + 1; });
        for (const [id, k] of Object.entries(n)) if (k > 1 && ['cr-smilla', 'cr-hinnerk', 'cr-klabauter', 'cr-backbord', 'cr-hilke', 'cr-harms'].includes(id)) out.push(`${ort}/${blick} (pinne ${pinne}): ${id.slice(3)} ${k}-mal sichtbar`);
      }
    }
    return out;
  });
  erg.forEach(x => { console.log('✖ ' + x + ' (FK20)'); fehler++; });
  if (errs.length) { console.log('✖ Konsole: ' + errs.slice(0, 3).join(' | ')); fehler++; }
  console.log(fehler ? `${fehler} Fehler (Bild gleich Geschichte).` : 'Bild gleich Geschichte: Folgen und Bühnen in Ordnung.');
  await b.close(); process.exit(fehler ? 1 : 0);
})();
