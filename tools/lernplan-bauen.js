#!/usr/bin/env node
/* Lernplan bauen (v6.00, Auftrag A158, Regeln LP1–LP8 in docs/lernplan.md, HR71–HR73)
   Nutzer 06.12.2026 zum Lernplan: „Du baust das jetzt so ein.“
   Liest die 40 Kompetenzen (data/kompetenzen.json, jede SBF-See-Frage genau einmal), teilt sie in Bausteine von höchstens 6 Fragen (LP1),
   ordnet sie nach Reise und Abhängigkeit (LP2, LP7), verteilt 2 bis 3 neue Bausteine auf jeden Hörtag (LP4), plant Wiederholungen nach 1, 3 und 7
   Hörtagen (LP5) und Mischszenen bei Verwechslungsgefahr (LP6). Navigation läuft getrennt als Abendwache.
   Aufruf: node tools/lernplan-bauen.js        → schreibt data/lernplan.json
           node tools/lernplan-bauen.js --check → prüft nur (jede Frage genau einmal, Größen, Reihenfolge) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const K = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/kompetenzen.json'), 'utf8'));
const KAT = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/sbf.json'), 'utf8'));

/* Reihenfolge der Kompetenzen nach der Reise (docs/lernplan.md §5); Anfang des Namens genügt */
const REIHE = [
  ['Recht und Verantwortung', 'Hafenbüro: das Boot wird umgeschrieben'],
  ['Schiffsführer, Verantwortung', 'Rundgang am ersten Morgen'], ['Luv und Lee', 'Rundgang am ersten Morgen'], ['Töne, Segler als Maschinenfahrzeug', 'Rundgang am ersten Morgen'],
  ['Gasanlage', 'Erster Kaffee, Gashahn'], ['Westen, Feuerlöscher', 'Sicherheitseinweisung vor dem Ablegen'],
  ['Außenborder starten', 'Beiboot mit Außenborder'], ['Propeller und Radeffekt', 'Ablegen aus der Box'], ['Anlegen', 'Hafenmanöver'],
  ['Begriffe der Verkehrsregeln', 'Erste Fahrt im Fahrwasser'], ['Fahrwasserregeln', 'Rechts halten im Fahrwasser'], ['Laterale Zeichen', 'Ausfahrt mit roten und grünen Tonnen'],
  ['Ausweichen: Begegnen und Kreuzen', 'Begegnung auf dem Fluss'], ['Sog, Schwell', 'Die Fähre kommt'], ['Motor überwachen', 'Tanken am Steg, der Motor kocht'],
  ['Lichterführung: Grundregeln', 'Erster Abend, Positionslaternen'],
  ['Tafelzeichen', 'Kanal und Brücken'], ['Ausweichen: Segler, Überholen', 'Regatta und Überholen auf dem Fluss'], ['Schallsignale und Warnsignale', 'Die Fähre gibt Signale'],
  ['Ankern', 'Ankerbucht'], ['Umwelt, Schilf', 'Ankerbucht mit Schilf'], ['Wetter', 'Wetterbericht und Barometer'],
  ['Lichter: Maschinen-', 'Abend vor Anker, Boote fahren vorbei'], ['Wassersport und Sperrgebiete', 'Sperrgebiet und Wasserskistrecke'], ['Besondere Fahrzeuge, Sichtzeichen', 'Bälle und Kegel am Tag'],
  ['Lichter: Schlepper und Fischer', 'Zweite Nacht: Schlepper und Fischer'], ['Feuer und Kennungen', 'Nachtfahrt mit Leuchttürmen'], ['Schallsignale bei verminderter Sicht', 'Nebelfahrt'],
  ['Kardinal-', 'Wrack und Untiefe'], ['Verkehrstrennungsgebiete', 'Offene See, große Pötte'], ['Lichter: manövrierunfähig', 'Nacht auf der offenen See'],
  ['Mensch über Bord', 'Hut über Bord, später ernst'], ['Zusammenstoß und Notsignale', 'Ernstfall'], ['Schleppen und schwere See', 'Wind frischt auf, ein Boot liegt fest'],
  ['Schleuse und Nord-Ostsee-Kanal', 'Schleuse im Binnenteil (Quirin)'], ['Naturschutz und Nationalpark', 'Wattenmeer und Nationalpark']
];
const ABEND = ['Nautische Veröffentlichungen', 'Seekarte: Position', 'Gezeiten', 'AIS'];
/* Mischszenen nach den Einzelbausteinen (LP6): wenn alle genannten Kompetenzen eingeführt sind */
const MISCH = [
  {titel: 'Welche Tonne ist das?', aus: ['Laterale Zeichen', 'Kardinal-']},
  {titel: 'Wer weicht aus?', aus: ['Ausweichen: Begegnen und Kreuzen', 'Ausweichen: Segler, Überholen']},
  {titel: 'Was ist das für ein Licht?', aus: ['Lichter: Maschinen-', 'Lichter: Schlepper und Fischer', 'Lichter: manövrierunfähig']},
  {titel: 'Was bedeutet dieses Signal?', aus: ['Schallsignale und Warnsignale', 'Schallsignale bei verminderter Sicht']},
  {titel: 'Schild, Ball oder Kegel?', aus: ['Tafelzeichen', 'Besondere Fahrzeuge, Sichtzeichen']}
];
const kompVon = anfang => K.kompetenzen.find(k => k.name.startsWith(anfang));
const nr = id => +String(id).replace(/\D/g, '');

/* LP1: in Bausteine von höchstens 6 Fragen teilen, möglichst gleich groß */
function teilen(fragen) { const n = Math.ceil(fragen.length / 6) || 1, gr = Math.ceil(fragen.length / n), out = []; for (let i = 0; i < fragen.length; i += gr) out.push(fragen.slice(i, i + gr)); return out; }

function bauen() {
  const bausteine = [], fehler = [];
  for (const [anfang, szene] of REIHE) { const k = kompVon(anfang); if (!k) { fehler.push('Kompetenz fehlt: ' + anfang); continue; }
    /* HR72: Die erste Folge ist kurz (5 Minuten, höchstens zwei leichte Fragen): Anmelden (Fahrerlaubnis bis 15 PS, Frage 75) und Verantwortung (76) kommen als eigener kleiner Baustein zuerst */
    let teile = teilen(k.fragen || []);
    if (anfang.startsWith('Recht')) { const erst = (k.fragen || []).filter(f => [75, 76].includes(nr(f))); teile = [erst, ...teilen((k.fragen || []).filter(f => !erst.includes(f)))]; } teile.forEach((f, i) => { if (!f.length) return; bausteine.push({id: `${k.id}-${i + 1}`, kompetenz: k.id, gruppe: k.gruppe, titel: k.name + (teile.length > 1 ? ` (${i + 1}/${teile.length})` : ''), szene, fragen: f.map(nr)}); }); }
  const abend = [];
  for (const anfang of ABEND) { const k = kompVon(anfang); if (!k) { fehler.push('Kompetenz fehlt: ' + anfang); continue; } teilen(k.fragen || []).forEach((f, i) => abend.push({id: `${k.id}-${i + 1}`, kompetenz: k.id, titel: k.name, fragen: f.map(nr)})); }
  /* Hörtage: Hörtag 1 ist die kurze erste Folge (HR72) mit höchstens einem kleinen Baustein; danach je 2 bis 3 neue Bausteine, zusammen höchstens 12 Fragen (LP4) */
  const tage = []; let i = 0;
  tage.push({nr: 1, minuten: 5, neu: [bausteine[i++].id], wiederholen: [], misch: []});
  while (i < bausteine.length) { const neu = []; let fr = 0;
    while (i < bausteine.length && neu.length < 3 && (neu.length < 2 || fr + bausteine[i].fragen.length <= 12)) { fr += bausteine[i].fragen.length; neu.push(bausteine[i++].id); }
    tage.push({nr: tage.length + 1, minuten: '15-20', neu, wiederholen: [], misch: []}); }
  /* LP5: Wiederholung nach 1, 3 und 7 Hörtagen */
  const einf = {}; tage.forEach(t => t.neu.forEach(id => { einf[id] = t.nr; }));
  for (const [id, n] of Object.entries(einf)) for (const d of [1, 3, 7]) { const t = tage[n - 1 + d]; if (t) t.wiederholen.push(id); }
  /* LP6: Mischszene am Hörtag nach der letzten beteiligten Einführung */
  for (const m of MISCH) { const ids = bausteine.filter(b => m.aus.some(a => b.titel.startsWith(a))).map(b => b.id); const letzt = Math.max(...ids.map(id => einf[id] || 0)); const t = tage[letzt]; if (t) t.misch.push({titel: m.titel, bausteine: ids}); else if (tage[letzt - 1]) tage[letzt - 1].misch.push({titel: m.titel, bausteine: ids}); }
  /* Abendwache: eine Navi-Runde etwa jeden dritten Hörtag */
  abend.forEach((a, k) => { const t = tage[Math.min(tage.length - 1, 2 + k * 3)]; (t.abend = t.abend || []).push(a.id); });
  return {plan: {hinweis: 'Erzeugt mit node tools/lernplan-bauen.js aus data/kompetenzen.json nach docs/lernplan.md (LP1–LP8). Nicht von Hand ändern. Grundlage für den neuen Reiseplan (G2).', erzeugt: new Date().toISOString().slice(0, 10), bausteine, abend, hoertage: tage}, fehler};
}
function pruefen(plan) {
  const fehler = [], gesehen = {};
  for (const b of [...plan.bausteine, ...plan.abend]) { if (b.fragen.length > 6) fehler.push(`${b.id}: ${b.fragen.length} Fragen (höchstens 6, LP1)`); for (const f of b.fragen) gesehen[f] = (gesehen[f] || 0) + 1; }
  for (const q of KAT) { const c = gesehen[q.n] || 0; if (c !== 1) fehler.push(`Frage ${q.n}: ${c}× im Plan (muss genau einmal sein)`); }
  if (plan.hoertage[0].minuten !== 5) fehler.push('Hörtag 1 muss die kurze erste Folge sein (HR72)');
  if (!plan.bausteine[0].kompetenz.match(/recht/i) && !plan.bausteine[0].titel.startsWith('Recht')) fehler.push('Der Plan beginnt nicht mit der Anmeldung (Recht und Verantwortung)');
  return fehler;
}
const {plan, fehler} = bauen();
const alle = [...fehler, ...pruefen(plan)];
if (process.argv.includes('--check')) {
  const datei = path.join(ROOT, 'data/lernplan.json'); const alt = fs.existsSync(datei) ? JSON.parse(fs.readFileSync(datei, 'utf8')) : null;
  if (!alt) alle.push('data/lernplan.json fehlt (node tools/lernplan-bauen.js)'); else alle.push(...pruefen(alt));
} else fs.writeFileSync(path.join(ROOT, 'data/lernplan.json'), JSON.stringify(plan, null, 1) + '\n');
const fragen = plan.bausteine.reduce((a, b) => a + b.fragen.length, 0) + plan.abend.reduce((a, b) => a + b.fragen.length, 0);
console.log(`Lernplan: ${plan.bausteine.length} Bausteine am Tag, ${plan.abend.length} Abendwachen, ${plan.hoertage.length} Hörtage, ${fragen} Fragen.`);
if (alle.length) { console.log(alle.join('\n')); process.exit(1); }
console.log('In Ordnung.');
