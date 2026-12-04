/* Moin-Hörprobe (Nutzer, 04.12.2026: „Es ist fast immer das lange Moin. Hier will ich mehrere Varianten testen
   können. Oder einfach durchlaufend als eine Hörprobe. Mehrere Varianten. Sei kreativ.“)
   Werkstatt → „Moin-Hörprobe“. Daten: data/moin-hoerprobe.json, Clips: audio/moin/ (Eleven v4, tools/moin-erzeugen.js).
   Die Kette „Heute in der App“ spielt die alten Clips aus dem Stimmenpaket (audio/stimmen/). Gewählte Ketten liegen in
   S.moinProbe.behalten (neues Feld, Standard leer, R7) und lassen sich als Text kopieren. */
window.MOINPROBE = (() => {
  let D = null, laeuft = null, stopp = false;
  const ZWISCHEN = 0.35, NACH_KETTE = 1.6;
  const wahl = () => { if (!S.moinProbe || typeof S.moinProbe !== 'object') S.moinProbe = {behalten: []}; if (!Array.isArray(S.moinProbe.behalten)) S.moinProbe.behalten = []; return S.moinProbe.behalten; };
  const warte = s => new Promise(r => setTimeout(r, s * 1000));
  function spiele(src, dehnen) {
    return new Promise(res => {
      if (stopp) return res();
      const a = new Audio(src); laeuft = a;
      a.volume = Math.min(1, (S.cfg && S.cfg.voice) || 1);
      if (dehnen) { a.preservesPitch = true; a.playbackRate = .8; }
      const fertig = () => { clearTimeout(t); res(); };
      const t = setTimeout(fertig, 12000);
      a.onended = fertig; a.onerror = fertig;
      a.play().catch(fertig);
    });
  }
  async function kette(k) {
    for (const s of k.schritte) {
      if (stopp) return;
      if (typeof s === 'string') await spiele('audio/moin/' + s + '.mp3?v=' + window.__ver);
      else if (s.pause) await warte(s.pause);
      else if (s.ton) await spiele(s.ton);
      else if (s.alt) await spiele('audio/stimmen/' + s.alt + '.mp3', s.dehnen);
      await warte(ZWISCHEN);
    }
  }
  function aus() { stopp = true; if (laeuft) { try { laeuft.pause(); } catch (e) {} laeuft = null; } markiere(null); }
  function markiere(id) { document.querySelectorAll('.moinkarte').forEach(el => el.classList.toggle('an', el.dataset.k === id)); }
  async function starte(liste) {
    aus(); await warte(.05); stopp = false;
    for (const k of liste) { if (stopp) break; markiere(k.id); const el = document.querySelector(`.moinkarte[data-k="${k.id}"]`); if (el && liste.length > 1) el.scrollIntoView({block: 'center', behavior: 'smooth'}); await kette(k); if (liste.length > 1) await warte(NACH_KETTE); }
    if (!stopp) markiere(null); stopp = false;
  }
  function text() {
    const b = wahl(), name = id => (D.ketten.find(k => k.id === id) || {}).name || id;
    return 'Moin-Hörprobe (Skipper v' + window.__ver + '): ' + (b.length ? 'behalten: ' + b.map(name).join(', ') : 'noch nichts gewählt') + '.';
  }
  function zeichne() {
    const b = wahl();
    app.innerHTML = `<div class="qhead" style="margin-top:18px"><h1 style="margin:0">Moin-Hörprobe</h1><button class="btn small ghost" id="mback">Zurück</button></div>
    <style>.moinkarte{transition:box-shadow .2s,transform .2s}.moinkarte.an{box-shadow:0 0 0 3px #e8a33d;transform:scale(1.01)}.moinkarte .row{gap:8px;margin-top:8px}.moinkarte .herz.an{background:#e8a33d;color:#1d2a3a}</style>
    <div class="card"><p class="small" style="margin:0">Zehn Begrüßungen zum Vergleichen, neu gesprochen mit Eleven v4 (Klabauter mit seiner neuen Stimme). Die letzte ist die heutige Begrüßung zum Vergleich. Tipp ♥ bei allen, die bleiben sollen, und schick mir die Auswahl.</p>
      <div class="row" style="margin-top:10px;gap:8px"><button class="btn" id="malle">▶ Alle am Stück</button><button class="btn ghost" id="mstop">■ Stopp</button><button class="btn ghost" id="mcopy">📋 Auswahl kopieren</button></div></div>
    ${D.ketten.map(k => `<div class="card moinkarte" data-k="${k.id}"><b>${esc(k.name)}</b><p class="small muted" style="margin:4px 0 0">${esc(k.was)}</p>
      <div class="row"><button class="btn small" data-spiel="${k.id}">▶ Anhören</button><button class="btn small ghost herz${b.includes(k.id) ? ' an' : ''}" data-herz="${k.id}" aria-pressed="${b.includes(k.id)}">♥ ${b.includes(k.id) ? 'bleibt' : 'behalten'}</button></div></div>`).join('')}`;
    $('#mback').onclick = () => { aus(); renderSettings(); };
    $('#malle').onclick = () => starte(D.ketten);
    $('#mstop').onclick = aus;
    $('#mcopy').onclick = async () => { try { await navigator.clipboard.writeText(text()); toast('Auswahl kopiert. Füge sie im Chat mit Claude ein.'); } catch (e) { toast(text()); } };
    app.querySelectorAll('[data-spiel]').forEach(el => el.onclick = () => starte([D.ketten.find(k => k.id === el.dataset.spiel)]));
    app.querySelectorAll('[data-herz]').forEach(el => el.onclick = () => { const w = wahl(), id = el.dataset.herz, i = w.indexOf(id); if (i < 0) w.push(id); else w.splice(i, 1); save(); const an = w.includes(id); el.classList.toggle('an', an); el.setAttribute('aria-pressed', an); el.textContent = '♥ ' + (an ? 'bleibt' : 'behalten'); });
  }
  function seite() {
    subScreen(); stopp = false;
    app.innerHTML = '<div class="qhead" style="margin-top:18px"><h1 style="margin:0">Moin-Hörprobe</h1></div><div class="card"><p class="muted">Lade …</p></div>';
    return fetch('data/moin-hoerprobe.json?v=' + window.__ver).then(r => r.json()).then(d => { D = d; zeichne(); })
      .catch(() => { app.innerHTML = '<div class="card"><p class="muted">Die Hörprobe ließ sich nicht laden. Prüf dein Internet.</p><button class="btn ghost" id="mback">Zurück</button></div>'; $('#mback').onclick = renderSettings; });
  }
  return {seite, aus, text};
})();
