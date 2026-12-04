#!/usr/bin/env node
/* Moin-Hörprobe erzeugen (Nutzer, 04.12.2026). Liest data/moin-hoerprobe.json und erzeugt fehlende Clips
   mit ElevenLabs nach audio/moin/<id>.mp3. Schreibt audio/moin/manifest.json (Text, Stimme, Modell, Zeichen).
   Aufruf:  node tools/moin-erzeugen.js            (nur zeigen, was fehlt und wie viele Zeichen)
            node tools/moin-erzeugen.js --los      (erzeugen; kostet Credits)
            node tools/moin-erzeugen.js --los h-lang   (nur diese Clips, auch wenn vorhanden: neue Fassung)
   Der Schlüssel steht nie im Repo (R9): In der Cloud setzt der Netz-Proxy ihn als Secret ein, darum schickt das
   Werkzeug nur einen Platzhalter. Lokal: ELEVENLABS_API_KEY in der Umgebung. */
const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process');
const W = path.join(__dirname, '..'), D = JSON.parse(fs.readFileSync(path.join(W, 'data/moin-hoerprobe.json'), 'utf8'));
const OUT = path.join(W, 'audio/moin'), MAN = path.join(OUT, 'manifest.json');
const args = process.argv.slice(2), los = args.includes('--los'), nur = args.filter(a => !a.startsWith('--'));
fs.mkdirSync(OUT, {recursive: true});
const man = fs.existsSync(MAN) ? JSON.parse(fs.readFileSync(MAN, 'utf8')) : {modell: D.modell, clips: {}};
const offen = Object.entries(D.clips).filter(([id, c]) => nur.length ? nur.includes(id) : !fs.existsSync(path.join(OUT, id + '.mp3')) || !man.clips[id] || man.clips[id].text !== c.text);
const zeichen = offen.reduce((s, [, c]) => s + c.text.length, 0);
console.log(`${offen.length} Clips offen, ${zeichen} Zeichen (etwa ${zeichen} Credits).`);
offen.forEach(([id, c]) => console.log(`  ${id.padEnd(12)} ${c.wer.padEnd(10)} ${c.text}`));
if (!los) { console.log('\nZum Erzeugen: node tools/moin-erzeugen.js --los'); process.exit(0); }
const key = process.env.ELEVENLABS_API_KEY || 'proxy-setzt-den-schluessel-ein';
let summe = 0;
for (const [id, c] of offen) {
  const voice = D.stimmen[c.wer], ziel = path.join(OUT, id + '.mp3'), tmp = ziel + '.tmp';
  const body = JSON.stringify({text: c.text, model_id: D.modell, language_code: 'de', voice_settings: {stability: 0.5, similarity_boost: 0.8}});
  try {
    const code = execFileSync('curl', ['-s', '-m', '90', '-o', tmp, '-w', '%{http_code}', '-X', 'POST',
      `https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`,
      '-H', 'xi-api-key: ' + key, '-H', 'Content-Type: application/json', '-H', 'Accept: audio/mpeg', '--data-binary', body], {encoding: 'utf8'}).trim();
    if (code !== '200') { console.log(`✗ ${id}: HTTP ${code} ${fs.existsSync(tmp) ? fs.readFileSync(tmp, 'utf8').slice(0, 300) : ''}`); try { fs.unlinkSync(tmp); } catch (e) {} continue; }
    fs.renameSync(tmp, ziel);
    man.clips[id] = {wer: c.wer, text: c.text, stimme: voice, modell: D.modell, zeichen: c.text.length, am: new Date().toISOString()};
    summe += c.text.length;
    console.log(`✓ ${id} (${fs.statSync(ziel).size} Bytes)`);
    fs.writeFileSync(MAN, JSON.stringify(man, null, 1) + '\n');
  } catch (e) { console.log(`✗ ${id}: ${e.message}`); }
}
man.zeichen_gesamt = Object.values(man.clips).reduce((s, c) => s + c.zeichen, 0);
fs.writeFileSync(MAN, JSON.stringify(man, null, 1) + '\n');
console.log(`Fertig. Diesmal ${summe} Zeichen, insgesamt ${man.zeichen_gesamt}.`);
