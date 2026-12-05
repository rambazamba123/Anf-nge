/* ==========================================================================
   Skipper – Kajüte als Schnitt durchs Boot (v5.90; Aufträge A15, A24b, A53, A87; docs/spielkonzept.md §00.1–00.2)
   Nutzer 04.12.2026: „… man sieht im Schnitt den Boden von der Kajüte … wenn Hinnerk steht, ist nicht mehr viel Platz über ihm.
   Dann kommt das Deck … Beim Links- und Rechts-Scrollen sieht man quasi einen Schnitt durchs Boot, aber auch alles, was an Deck
   passiert, und etwas über der Kajüte.“
   Nutzer 05.12.2026 (A87): „Im Prinzip müssen wir den Hauptraum nicht viel verkleinern, aber die Seiten umstrukturieren und tiefer setzen.“
   Seit v5.92 ein Raum vom Bug bis zum Spiegel: Vorschiff (Spiele) · Hauptraum zum Lernen (volle Höhe unter dem Kajütdach) · Achterkajüte
   (Funk, Pyro, Motor), dazwischen Türen. Vorn und hinten ist es niedriger, darüber sieht man das Deck. Stil „Feder laviert“, ohne SVG-Filter.
   KAJSCHNITT.zeige(box, opt) zeichnet wischbar in box; opt.runde = {nr, titel, play}. KAJSCHNITT.svg(opt) liefert nur das Bild.
   Schalter in der App: S.cfg.kajSchnitt (neu, Standard an; false = Kajüte wie bisher; R7).
   ========================================================================== */
window.KAJSCHNITT = (() => {
  const T = '#4a2f1c', H = 720, COCKPIT = 392, DACH = 100;
  const L = (w = 2) => `stroke="${T}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const R = n => Math.round(n * 10) / 10;
  /* Farbe ausgrauen (SKS, Funk, Pyro, solange gesperrt) */
  const grauVon = hex => { const n = parseInt(hex.slice(1), 16), l = .3 * (n >> 16) + .59 * ((n >> 8) & 255) + .11 * (n & 255), g = Math.round(150 + l * .35); return `rgb(${g},${g},${g - 4})`; };
  const sksDa = () => { try { return S.course === 'sks' || !!(S.ziele && S.ziele.scheine && S.ziele.scheine.sks); } catch (e) { return false; } };
  const klabDa = () => { try { return !!((S.hoerreise && S.hoerreise.gehoert) || {})['reise-1-6'] || (S.cfg && S.cfg.look && S.cfg.look.test === true); } catch (e) { return true; } };
  const stunde = () => { try { return typeof shipHour === 'function' ? shipHour() : 12; } catch (e) { return 12; } };

  /* Messingschild mit Namen (wie in der Kajüte bisher) */
  function schild(x, y, text, w, aus) {
    const f = aus ? '#b9b6ae' : '#c9a24a', r = aus ? '#e2e0da' : '#f3dc95', t = aus ? '#57544e' : '#3b2a12';
    return `<g class="ks-schild"><rect x="${x - w / 2}" y="${y}" width="${w}" height="30" rx="6" fill="${f}" ${L(1.4)}/><rect x="${x - w / 2 + 3.5}" y="${y + 3.5}" width="${w - 7}" height="23" rx="4" fill="none" stroke="${r}" stroke-width="1.2" opacity=".75"/>
      <circle cx="${x - w / 2 + 8}" cy="${y + 15}" r="1.8" fill="${t}" opacity=".5"/><circle cx="${x + w / 2 - 8}" cy="${y + 15}" r="1.8" fill="${t}" opacity=".5"/>
      <text x="${x}" y="${y + 20.5}" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="15.5" font-weight="700" fill="${t}">${text}</text></g>`;
  }
  /* Antippbares Ding: unsichtbare große Fläche zum Treffen, Ring fürs Fernglas (R13: nur Dinge mit Funktion, Eggs nie: ei = true) */
  function hot(was, box, inner, name, ei) {
    const [x, y, w, h] = box;
    return `<g class="ks-hot" data-was="${was}" role="button" tabindex="0" aria-label="${name}">${inner}${ei ? '' : `<rect class="ks-ring" x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 16}" rx="18"/>`}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/></g>`;
  }
  function figur(id, x, y, sc, o = {}) {
    if (!window.FIGUREN) return '';
    try { return `<g class="ks-fig" data-fig="${id}" transform="translate(${x} ${y}) scale(${o.spiegel ? -sc : sc} ${sc})">${FIGUREN.figur(id, {blick: 'vorn', pose: 'stehen', dreh: false, ...o})}</g>`; } catch (e) { return ''; }
  }

  /* ---------- v5.92 (A98–A102, Nutzer 05.12.2026: „Lass das Ganze eher wie ein Raum sein … durch den Schnitt einer Tür … den Sturz oben von der Decke runter … den Türrahmen“) ----------
     Ein durchgehender Innenraum vom Bug bis zum Spiegel: vorn das Vorschiff (Spiele), in der Mitte der Hauptraum (Lernen), hinten die Achterkajüte
     (Funk, Pyro, Motor). Kein eigenes SKS-Abteil mehr (A98): wer den SKS lernt, nutzt dieselben Dinge in der Mitte. Das Boot ist kürzer (A99).
     Perspektive mit EINEM Fluchtpunkt, der beim Wischen mit der Bildmitte wandert: Die Rückwand ist eine eigene Ebene (nur verschoben, gut fürs Handy),
     Decke, Boden, Sturz und Türrahmen werden je Bild neu berechnet (wenige Flächen). Zwischen den Bereichen geht man durch Türen: oben der Sturz von der
     Decke herunter, hinten der Türrahmen mit der aufgeklappten Tür (A100). */
  const X0 = 250, X1 = 2110, WV = X1 - X0, VB_Y = 30, VB_H = H - VB_Y, K = .8, VY = 470, EXT = 1.04;
  const VD = x => 322 - 40 * Math.pow(Math.max(0, (740 - x) / 410), 1.6);   /* Unterkante Vordeck, zum Bug hin steigt der Sprung */
  const pfad = pts => 'M' + pts.map(p => R(p[0]) + ' ' + R(p[1])).join('L') + 'Z';
  const bez = (t, a, c, b) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
  const BUG_I = [[330, 282], [352, 520], [440, 720]], BUG_A = [[316, 268], [338, 520], [428, 720]];
  /* Umriss des Innenraums im Schnitt (vorn): Bug, Boden, Spiegel, Decke achtern (Cockpitboden), Kajüt-Rückwand, Kajütdach, Kajütfront, Vordeck */
  function umriss() {
    const p = []; for (let t = 0; t <= 1.0001; t += .05) { const q = bez(t, ...BUG_I); if (q[1] <= 700) p.push(q); }
    const a = bez(.95, ...BUG_I), b = bez(1, ...BUG_I); p.push([a[0] + (b[0] - a[0]) * ((700 - a[1]) / (b[1] - a[1])), 700]);
    p.push([1975, 700], [1991, 410], [1622, 410], [1606, 410], [1606, 120], [812, 120], [756, VD(756)]);
    for (let x = 732; x > 330; x -= 24) p.push([x, VD(x)]);
    return p;
  }
  const TUEREN = [{x: 748, oben: 334, decke: VD(748), n: 'vorn'}, {x: 1614, oben: 426, decke: 410, n: 'achtern'}];
  const HOLZ = {wandO: '#b47c45', wandU: '#8c5a30', fuge: '#6a4022', seite: '#74492a', decke: '#4b2e18', balken: '#6b4426', boden: '#a26a39', bodenF: '#74481f', tuer: '#8e5a2f'};
  const P = (p, k, xc) => [k * p[0] + (1 - k) * xc, VY + (p[1] - VY) * k];
  /* Decke, Boden, Seiten, Sturz und Türrahmen für die Bildmitte xc (je Bild neu) */
  function flaechen(xc, halb) {
    const u = umriss(), n = u.length; let decke = '', boden = '', seite = '';
    for (let i = 0; i < n; i++) {
      const a = u[i], b = u[(i + 1) % n]; if (Math.max(a[0], b[0]) < xc - halb || Math.min(a[0], b[0]) > xc + halb) continue;
      const dx = b[0] - a[0], dy = b[1] - a[1], waag = Math.abs(dx) > Math.abs(dy) * 1.2, oben = waag && (a[1] + b[1]) / 2 < VY, unten = waag && !oben;
      const q = `<path d="${pfad([P(a, EXT, xc), P(b, EXT, xc), P(b, K, xc), P(a, K, xc)])}" fill="${oben ? HOLZ.decke : unten ? HOLZ.boden : HOLZ.seite}"/>`;
      const l = Math.hypot(dx, dy), st = oben ? 70 : unten ? 36 : 44; let li = '';
      for (let d = st / 2; d < l; d += st) { const pp = [a[0] + dx * d / l, a[1] + dy * d / l]; if (Math.abs(pp[0] - xc) > halb) continue; const q0 = P(pp, EXT, xc), q1 = P(pp, K, xc);
        li += `<path d="M${R(q0[0])} ${R(q0[1])}L${R(q1[0])} ${R(q1[1])}" stroke="${oben ? HOLZ.balken : unten ? HOLZ.bodenF : HOLZ.fuge}" stroke-width="${oben ? 7 : 1.6}" opacity="${oben ? .9 : .5}"/>`; }
      if (oben) decke += q + li; else if (unten) boden += q + li; else seite += q + li + `<path d="M${R(P(a, EXT, xc)[0])} ${R(P(a, EXT, xc)[1])}L${R(P(a, K, xc)[0])} ${R(P(a, K, xc)[1])}" stroke="${T}" stroke-width="1.3" opacity=".6"/>`;
    }
    if (boden) for (const t of [.3, .6, .85]) { const k = K + (1 - K) * t, q0 = P([430, 700], k, xc), q1 = P([1975, 700], k, xc); boden += `<path d="M${R(q0[0])} ${R(q0[1])}L${R(q1[0])} ${R(q1[1])}" stroke="${HOLZ.bodenF}" stroke-width="1" opacity=".3"/>`; }
    /* Türen: das Schott hinter dem Schnitt (vom Türrahmen bis zur Rückwand) mit Rahmen und aufgeklappter Tür; davor ist der Durchgang offen */
    let tueren = '';
    for (const t of TUEREN) { if (Math.abs(t.x - xc) > halb + 80) continue;
      const links = xc < t.x, xs = t.x + (links ? -8 : 8), kj = .92, y0 = t.oben, y1 = 700;
      const stub = [P([xs, y0], kj, xc), P([xs, y1], kj, xc), P([xs, y1], K, xc), P([xs, y0], K, xc)];
      const ueber = [P([xs, t.decke], EXT, xc), P([xs, y0], EXT, xc), P([xs, y0], K, xc), P([xs, t.decke], K, xc)];
      const laibung = [P([t.x - 8, y0], EXT, xc), P([t.x + 8, y0], EXT, xc), P([t.x + 8, y0], kj, xc), P([t.x - 8, y0], kj, xc)];
      const blatt = [P([xs, y0 + 8], kj - .005, xc), P([xs, y1 - 4], kj - .005, xc), P([xs, y1 - 4], kj - .085, xc), P([xs, y0 + 8], kj - .085, xc)];
      const fen = P([xs, y0 + 70], kj - .045, xc), knauf = P([xs, (y0 + y1) / 2 + 20], kj - .075, xc), rahmen = [P([xs, y1], kj, xc), P([xs, y0], kj, xc)];
      tueren += `<path d="${pfad(ueber)}" fill="${HOLZ.seite}"/><path d="${pfad(stub)}" fill="${HOLZ.seite}"/><path d="${pfad(laibung)}" fill="#5d3a1e"/>
        <path d="${pfad(blatt)}" fill="${HOLZ.tuer}" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="${R(fen[0])}" cy="${R(fen[1])}" rx="${R(9 * Math.abs(blatt[2][0] - blatt[1][0]) / 40 + 3)}" ry="13" fill="#cfe6ee" stroke="#c9a24a" stroke-width="3"/>
        <circle cx="${R(knauf[0])}" cy="${R(knauf[1])}" r="3.5" fill="#c9a24a"/>
        <path d="M${R(rahmen[0][0])} ${R(rahmen[0][1])}L${R(rahmen[1][0])} ${R(rahmen[1][1])}L${R(P([xs, y0], EXT, xc)[0])} ${R(P([xs, y0], EXT, xc)[1])}" fill="none" stroke="#c99a63" stroke-width="7" stroke-linejoin="round"/>
        <path d="M${R(rahmen[0][0])} ${R(rahmen[0][1])}L${R(rahmen[1][0])} ${R(rahmen[1][1])}L${R(P([xs, y0], EXT, xc)[0])} ${R(P([xs, y0], EXT, xc)[1])}" fill="none" stroke="${T}" stroke-width="1.4" stroke-linejoin="round"/>`; }
    return decke + boden + seite + tueren;
  }
  /* Licht im Raum: warmer Schein der Lampen, dunklere Ecken (fest) */
  const schein = (x, y, r, st = .42) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#ks-schein)" pointer-events="none" opacity="${R(Math.min(1, st / .42) * 100) / 100}"/>`;
  function bullauge(x, y, rr, blick) {
    const bolzen = Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return `<circle cx="${R(x + Math.cos(a) * (rr + 5))}" cy="${R(y + Math.sin(a) * (rr + 5))}" r="1.8" fill="#8a6a2a"/>`; }).join('');
    return `<circle cx="${x}" cy="${y}" r="${rr + 10}" fill="#c9a24a" ${L(1.6)}/><circle cx="${x}" cy="${y}" r="${rr}" fill="${blick.see}" ${L(1.4)}/><path d="M${x - rr} ${y + 2} a${rr} ${rr} 0 0 1 ${2 * rr} 0z" fill="${blick.himmel}"/>
      <path d="M${x - rr + 4} ${y + 2} Q${x} ${y - 6} ${x + rr - 4} ${y + 2}" fill="none" stroke="${blick.kueste}" stroke-width="4" opacity=".8"/><path d="M${x - rr * .55} ${y + rr * .4} l${rr * .9} ${-rr * .9}" stroke="#fff" stroke-width="4" opacity=".35" stroke-linecap="round"/>${bolzen}`;
  }
  function gardine(x, y, rr) {
    const st = y - rr - 22;
    return `<path d="M${x - rr - 40} ${st} H${x + rr + 40}" stroke="#8a6a45" stroke-width="4" stroke-linecap="round"/>
      <path d="M${x - rr - 36} ${st} Q${x - rr - 6} ${y - 4} ${x - rr - 14} ${y + rr + 16} L${x - rr - 40} ${y + rr + 16} Q${x - rr - 50} ${y} ${x - rr - 44} ${st}Z" fill="url(#ks-karo)" ${L(1.3)}/>
      <path d="M${x + rr + 36} ${st} Q${x + rr + 6} ${y - 4} ${x + rr + 14} ${y + rr + 16} L${x + rr + 40} ${y + rr + 16} Q${x + rr + 50} ${y} ${x + rr + 44} ${st}Z" fill="url(#ks-karo)" ${L(1.3)}/>`;
  }
  function laterne(x, y, lang = 40) {
    return `${lang ? `<path d="M${x} ${y - lang} V${y - 14}" stroke="#4a3424" stroke-width="2"/>` : ''}<path d="M${x - 9} ${y - 14} h18 l-3 -5 h-12z" fill="#3b3f44"/><rect x="${x - 8}" y="${y - 14}" width="16" height="22" rx="3" fill="#fff0b8" ${L(1.3)}/><path d="M${x} ${y - 6} q3 4 0 8 q-3 -4 0 -8" fill="#e8a33d" class="ks-flamme"/><path d="M${x - 10} ${y + 8} h20 l-2 5 h-16z" fill="#3b3f44"/>`;
  }

  function bauen(opt = {}) {
    const h = stunde(), nacht = h < 6 || h >= 21.5, abend = !nacht && h >= 18.5, sks = sksDa();
    const himmelO = nacht ? '#1b2a44' : abend ? '#e7b48a' : '#a9cfdc', himmelU = nacht ? '#33476a' : abend ? '#f6dcb5' : '#eef2e6';
    const see = nacht ? '#203a52' : '#5f93a6', seeU = nacht ? '#152a3c' : '#3f7186';
    const blick = {himmel: nacht ? '#22385a' : abend ? '#f2c99a' : '#cfe6ee', see: nacht ? '#183048' : '#5f93a6', kueste: nacht ? '#2c3d43' : '#a8bd8f'};
    const gf = grauVon, lampe = nacht ? .62 : abend ? .5 : .4;
    const defs = `<defs>
      <linearGradient id="ks-him" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${himmelO}"/><stop offset="1" stop-color="${himmelU}"/></linearGradient>
      <linearGradient id="ks-see" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${see}"/><stop offset="1" stop-color="${seeU}"/></linearGradient>
      <linearGradient id="ks-wand-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${HOLZ.wandO}"/><stop offset="1" stop-color="${HOLZ.wandU}"/></linearGradient>
      <linearGradient id="ks-holz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c08a52"/><stop offset="1" stop-color="#8e5f34"/></linearGradient>
      <linearGradient id="ks-kissen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8473a"/><stop offset="1" stop-color="#8a2f25"/></linearGradient>
      <radialGradient id="ks-schein" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".42"/><stop offset=".55" stop-color="#ffb84d" stop-opacity=".16"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient>
      <linearGradient id="ks-dunkelO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c0d03" stop-opacity="${nacht ? .5 : .38}"/><stop offset="1" stop-color="#1c0d03" stop-opacity="0"/></linearGradient>
      <pattern id="ks-karo" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#f4ecdc"/><rect width="6" height="6" fill="#c0392b" opacity=".85"/><rect x="6" y="6" width="6" height="6" fill="#c0392b" opacity=".85"/></pattern>
      <pattern id="ks-planke" width="64" height="30" patternUnits="userSpaceOnUse"><rect width="64" height="30" fill="#8e5c31"/><path d="M0 29.5H64M22 0V30" stroke="#6a4022" stroke-width="1.4"/></pattern>
      <pattern id="ks-schnitt" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#7a4b28"/><path d="M0 0V10" stroke="#5d3a1e" stroke-width="3"/></pattern>
      <clipPath id="ks-innen"><path d="${pfad(umriss())}"/></clipPath>
    </defs>`;

    /* ---------- Ebene 0: draußen (Himmel, Küste, See), wandert langsamer ---------- */
    let bg = `<rect x="${X0 - 40}" y="0" width="${WV + 80}" height="${H}" fill="url(#ks-him)"/>`;
    bg += `<g opacity="${nacht ? .25 : .9}">${[[420, 76, 1], [1020, 54, .8], [1640, 70, 1.1], [2000, 48, .7]].map(([x, y, k]) => `<path d="M${x} ${y} q${18 * k} ${-22 * k} ${42 * k} ${-6 * k} q${20 * k} ${-24 * k} ${50 * k} ${-2 * k} q${26 * k} ${-8 * k} ${34 * k} ${12 * k} z" fill="#fbf7ee" opacity=".85"/>`).join('')}</g>`;
    if (nacht) bg += [[320, 50], [520, 90], [700, 44], [1500, 40], [1840, 70], [2060, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fffbe6"/>`).join('') + `<circle cx="1900" cy="120" r="22" fill="#f6efd2" opacity=".9"/>`;
    bg += `<path d="M${X0 - 40} 252 Q500 214 700 236 T1100 226 T1500 240 T1800 222 T${X1 + 40} 230 V262 H${X0 - 40}Z" fill="${nacht ? '#2c3d43' : '#a8bd8f'}" opacity=".75"/>`;
    bg += `<rect x="${X0 - 40}" y="258" width="${WV + 80}" height="${H - 258}" fill="url(#ks-see)"/>`;
    bg += `<g opacity=".5">${Array.from({length: 30}, (_, i) => { const x = X0 + (i * 137) % WV, y = 278 + (i * 53) % 420; return `<path d="M${x} ${y} q8 -4 16 0 q8 4 16 0" fill="none" stroke="#eef6f7" stroke-width="1.6" stroke-linecap="round"/>`; }).join('')}</g>`;
    bg += `<path d="M${X0 - 40} 540 H${X1 + 40}" stroke="#eaf4f6" stroke-width="2.2" opacity=".6"/>`;

    /* ---------- Ebene 1: Rückwand (Wandkoordinaten = vorn, wird verkleinert und verschoben) ---------- */
    const buchF = ['#2f5f9a', '#c0392b', '#3f6b55', '#c9a24a', '#7a2b25', '#5f8a9e', '#8a5a9e'];
    let w = `<rect x="${X0}" y="80" width="${WV}" height="660" fill="url(#ks-wand-w)"/>${Array.from({length: Math.ceil(WV / 30)}, (_, i) => `<path d="M${X0 + 15 + i * 30} 80V740" stroke="${HOLZ.fuge}" stroke-width="1.6" opacity=".5"/>`).join('')}
      <rect x="${X0}" y="500" width="${WV}" height="240" fill="#3a1d08" opacity=".14"/><path d="M${X0} 500H${X1}" stroke="#5d3a1e" stroke-width="6"/>`;
    /* Hauptraum: drei runde Bullaugen mit Gardinen, Bibliothek, Manöverbrett, Knotenbrett, Navigationsecke mit Telefon */
    w += [1000, 1181, 1380].map(x => bullauge(x, 205, 32, blick) + gardine(x, 205, 32)).join('');
    let regal = `<rect x="810" y="262" width="160" height="${700 - 262}" fill="#6b4426" ${L(2)}/><rect x="818" y="270" width="144" height="${700 - 278}" fill="#4a2d17"/>`;
    for (let rr = 0; rr < 4; rr++) { const y0 = 280 + rr * 104; let x = 822;
      for (let i = 0; x < (rr === 3 ? 860 : 946); i++) { const bw = 13 + ((i * 7 + rr * 3) % 4) * 2, hh = 70 + ((i * 5 + rr) % 4) * 6;
        regal += `<rect x="${x}" y="${y0 + 84 - hh}" width="${bw}" height="${hh}" rx="1.5" fill="${buchF[(i + rr * 2) % 7]}" ${L(1.1)}/><path d="M${x + 2} ${y0 + 92 - hh} h${bw - 4}" stroke="#f3dc95" stroke-width="1.6" opacity=".7"/>`; x += bw + 1.5; }
      regal += `<rect x="814" y="${y0 + 84}" width="152" height="10" fill="#8a6a45" ${L(1.2)}/>`; }
    regal += `<rect x="876" y="636" width="70" height="40" rx="4" fill="#efe3c2" ${L(1.4)}/><path d="M884 644 h54 M884 653 h54" stroke="#c0392b" stroke-width="2"/><text x="911" y="670" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="${T}">KARTEI</text>`;
    w += hot('frei', [810, 226, 160, 474], regal + schild(890, 226, sks ? '📚 Frei üben · SKS' : '📚 Frei üben', sks ? 176 : 140), 'Bibliothek: Frei üben');
    w += hot('manoever', [986, 300, 104, 92], `<rect x="986" y="300" width="104" height="92" rx="6" fill="#f4efe6" ${L(2)}/><path d="M1002 376 h28 M1016 376 v-46" stroke="#8a6a45" stroke-width="5"/><path d="M1036 368 q16 -28 44 -20" fill="none" stroke="#2f5f9a" stroke-width="3" stroke-dasharray="6 5"/><path d="M1074 342 l12 -2 l-6 12z" fill="#c0392b"/>`
      + schild(1038, 262, '⚓ Manöver', 118), 'Manöverbrett');
    const knotenStand = (opt.stand && opt.stand.knoten) || {}, KJ = window.KNOTEN;
    const KNAME = [['acht', 'Achtknoten'], ['kreuz', 'Kreuzknoten'], ['palstek', 'Palstek'], ['schot', 'Schotstek'], ['stopper', 'Stopperstek'], ['webelein', 'Webeleinstek'], ['webeleinslip', 'auf Slip'], ['rundtoern', 'Rundtörn'], ['klampe', 'Klampe']];
    let kn = `<rect x="1100" y="276" width="162" height="226" rx="8" fill="#5a3a1e" ${L(2.2)}/><rect x="1109" y="285" width="144" height="208" rx="4" fill="#5d7a8e"/>`;
    KNAME.forEach(([id, name], i) => { const cc = i % 3, rr = Math.floor(i / 3), x = 1112 + cc * 47, y = 290 + rr * 67;
      let bild = '';
      try { if (KJ && KJ.endbild && KJ.ANIM && KJ.ANIM[id]) bild = `<image href="${KJ.endbild(id, {stil: KJ.LAVIERT.stil, wash: KJ.LAVIERT.wash, skala: 1.5})}" x="${x + 1}" y="${y}" width="42" height="46" preserveAspectRatio="xMidYMid meet"/>`; } catch (e) {}
      if (!bild) bild = `<path d="M${x + 22} ${y + 4} V${y + 18} q-9 3 -7 13 q4 8 9 0 q3 -10 -4 -11 M${x + 24} ${y + 30} V${y + 44}" stroke="#efe3c2" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      kn += bild + `<rect x="${x + 2}" y="${y + 48}" width="40" height="11" rx="2" fill="#c9a24a"/><text x="${x + 22}" y="${y + 56.4}" text-anchor="middle" font-family="Georgia,serif" font-size="${name.length > 10 ? 6.2 : 7.2}" font-weight="700" fill="#3a2508">${name}</text>`
        + (knotenStand[id] ? `<circle cx="${x + 40}" cy="${y + 4}" r="4" fill="#e8a33d" ${L(.8)}/>` : ''); });
    w += hot('knoten', [1100, 244, 162, 258], kn + schild(1181, 244, '🪢 Knoten', 118), 'Knotenbrett');
    w += hot('baro', [1300, 300, 52, 52], `<circle cx="1326" cy="326" r="26" fill="#c9a24a" ${L(2)}/><circle cx="1326" cy="326" r="19" fill="#f4efe6" ${L(1)}/><path class="bnadel" d="M1326 326 l-10 -10" stroke="#c0392b" stroke-width="2.4" stroke-linecap="round" style="transform-origin:1326px 326px;transition:transform .6s"/>`, 'Barometer', true);
    w += hot('tel', [1430, 384, 54, 72], `<path d="M1457 456 q-6 20 -30 30" fill="none" stroke="#2a1608" stroke-width="2"/><rect x="1430" y="384" width="54" height="66" rx="9" fill="#c0392b" ${L(2)}/><path d="M1438 397 q19 -15 38 0" fill="none" stroke="#2a1608" stroke-width="8" stroke-linecap="round"/><circle cx="1457" cy="424" r="12" fill="#f4efe6" ${L(1.3)}/><circle cx="1457" cy="424" r="3" fill="${T}"/>`
      + schild(1457, 462, '☎️ Harms', 104), 'Telefon: Harms prüft');
    w += hot('navi', [1290, 530, 170, 80], `<path d="M1284 586 H1464 L1456 604 H1292Z" fill="#7a5530" ${L(2)}/><rect x="1366" y="604" width="14" height="${700 - 604}" fill="#5d3e22"/><path d="M1294 584 L1456 584 L1442 556 L1308 556Z" fill="#efe6cc" ${L(1.4)}/><path d="M1320 578 q36 -12 72 -4 M1336 564 l48 14" stroke="#2f5f9a" stroke-width="1.8" fill="none"/><path d="M1404 546 l10 26 l-20 2z" fill="#888" ${L(1)}/>`
      + (sks ? `<path d="M1416 556 l12 -26 l12 26 M1420 548 h16" fill="none" stroke="#c9a24a" stroke-width="3"/>` : '') + schild(1374, 612, '🧭 Navigation', 140), 'Kartentisch: Navigation');
    w += hot('buch', [1302, 538, 42, 24], `<rect x="1304" y="546" width="38" height="16" rx="2" fill="#7a2b25" ${L(1.3)}/><text x="1323" y="558" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#f3dc95">LOG</text>`, 'Logbuch: Meine Prüfungen');
    /* Vorschiff: Buddelschiff auf dem Bord, Seesack; Achterkajüte: Funkgerät (grau), Werkzeug, Schiffsglocke */
    w += `<rect x="540" y="430" width="150" height="9" fill="#8a6a45" ${L(1.2)}/>` + hot('buddel', [546, 382, 120, 50], `<path d="M550 428 Q544 400 570 394 H630 Q650 400 646 428Z" fill="#d6ecf0" opacity=".85" ${L(1.3)}/><path d="M646 410 h14" ${L(3)}/><path d="M566 420 h62 l-7 8 h-48z" fill="#c0392b"/><path d="M596 420 v-20 l15 13z" fill="#fff" ${L(1)}/>`, 'Buddelschiff', true)
      + `<path d="M480 372 v12" ${L(1.6)}/><path d="M466 384 q14 -6 28 0 l6 76 q-20 10 -40 0z" fill="#3f6b55" ${L(1.6)}/><path d="M470 404 h28" stroke="#2c4d3c" stroke-width="2"/>`
      + `<path d="M700 700 v-22 q8 -12 16 0 v22z" fill="#2a1608"/>` + hot('mausloch', [694, 668, 28, 32], '', 'Mauseloch', true);
    w += hot('funk', [1660, 470, 130, 80], `<rect x="1656" y="540" width="180" height="9" fill="${gf('#8a6a45')}" ${L(1.2)}/><rect x="1662" y="482" width="90" height="56" rx="6" fill="${gf('#3b3f44')}" ${L(2)}/><rect x="1672" y="492" width="40" height="18" fill="${gf('#9fd29a')}"/><circle cx="1732" cy="508" r="8" fill="${gf('#888888')}"/><path d="M1676 482 v-34" stroke="${gf('#3b3f44')}" stroke-width="4"/><path d="M1760 498 q10 0 10 14 v14" fill="none" stroke="${gf('#3b3f44')}" stroke-width="3"/><rect x="1762" y="522" width="16" height="16" rx="4" fill="${gf('#3b3f44')}"/>`
      + schild(1712, 444, '🔒 Funk', 96, true), 'Funk (kommt später)');
    w += `<rect x="1860" y="500" width="110" height="9" fill="#8a6a45" ${L(1.2)}/><path d="M1876 498 l14 -30 l6 4 l-12 26z" fill="#8d969c" ${L(1)}/><path d="M1912 498 v-26 h8 v26" fill="#c0392b" ${L(1)}/><circle cx="1946" cy="488" r="10" fill="none" stroke="#8d969c" stroke-width="4"/>`
      + hot('glocke', [1810, 450, 40, 56], `<path d="M1830 442 v10" ${L(2)}/><path d="M1814 492 q0 -40 16 -40 q16 0 16 40z" fill="#c9a24a" ${L(1.8)}/><circle cx="1830" cy="496" r="4" fill="#8a6a45"/>`, 'Schiffsglocke', true);
    const wand = `<g transform="matrix(${K} 0 0 ${K} 0 ${R(VY * (1 - K))})"><g clip-path="url(#ks-innen)">${w}</g><path d="${pfad(umriss())}" fill="none" stroke="${T}" stroke-width="2.2"/></g>`;

    /* ---------- Licht (fest): Lampenschein in den drei Bereichen, Dunkel unter der Decke ---------- */
    const licht = `<g clip-path="url(#ks-innen)">${schein(1170, 250, 560, lampe)}${schein(570, 380, 260, lampe * .8)}${schein(1800, 470, 240, lampe * .8)}
      <rect x="${X0}" y="100" width="${WV}" height="90" fill="url(#ks-dunkelO)" pointer-events="none"/>
      ${nacht ? '' : [1000, 1181, 1380].map(x => { const f = P([x, 205], K, x); return `<path d="M${R(f[0] - 22)} ${R(f[1])} L${R(f[0] + 22)} ${R(f[1])} L${R(f[0] + 80)} 690 L${R(f[0] + 10)} 690Z" fill="#fff6dc" opacity=".07" pointer-events="none"/>`; }).join('')}
      <ellipse cx="1181" cy="684" rx="250" ry="14" fill="#7a2b25" opacity=".85" pointer-events="none"/><ellipse cx="1181" cy="684" rx="236" ry="10" fill="none" stroke="#e8c27a" stroke-width="2.4" stroke-dasharray="10 6" pointer-events="none"/></g>`;

    /* ---------- Ebene 2: Schnittkante, Deck, Dinge mitten im Raum ---------- */
    let s = '';
    s += `<rect x="430" y="700" width="1560" height="${H - 700}" fill="url(#ks-planke)" ${L(1.6)}/>`;
    let vd = `M${BUG_A[0][0]} ${R(VD(330) - 16)}`; for (let x = 330; x <= 760; x += 20) vd += ` L${x} ${R(VD(x) - 16)}`; vd += ` L760 ${R(VD(760))}`; for (let x = 760; x >= 330; x -= 20) vd += ` L${x} ${R(VD(x))}`; vd += 'Z';
    s += `<path d="${vd}" fill="#d9c49a" ${L(2)}/>`;
    s += `<path d="M738 ${R(VD(738) - 16)} L800 ${DACH} L816 ${DACH + 20} L756 ${R(VD(756))}Z" fill="url(#ks-schnitt)" ${L(2)}/>`;
    s += `<path d="M800 ${DACH} H1622 V${DACH + 20} H816 Z" fill="url(#ks-schnitt)" ${L(2)}/><rect x="796" y="${DACH - 8}" width="830" height="9" rx="4" fill="#e9e1cf" ${L(1.6)}/>`;
    s += `<rect x="1606" y="${DACH}" width="16" height="50" fill="url(#ks-schnitt)" ${L(1.6)}/><rect x="1606" y="${COCKPIT}" width="406" height="18" fill="url(#ks-schnitt)" ${L(2)}/>`;
    /* Türstürze im Schnitt (A100): oben vom Deck bzw. Cockpitboden herunter, unten die Schwelle */
    for (const t of TUEREN) s += `<rect x="${t.x - 8}" y="${R(t.decke)}" width="16" height="${R(t.oben - t.decke)}" fill="url(#ks-schnitt)" ${L(1.6)}/><path d="M${t.x - 14} ${t.oben} h28" stroke="#c99a63" stroke-width="5" stroke-linecap="round"/><rect x="${t.x - 12}" y="694" width="24" height="6" rx="2" fill="#c99a63" ${L(1)}/>`;
    s += `<path d="M${BUG_A[0][0]} ${BUG_A[0][1]} Q${BUG_A[1][0]} ${BUG_A[1][1]} ${BUG_A[2][0]} ${H}" fill="none" stroke="#5a3a1e" stroke-width="18" stroke-linecap="round"/><path d="M2004 323 L1982 ${H}" stroke="#5a3a1e" stroke-width="18" stroke-linecap="round"/>`;
    /* Deck vorn: Bugkorb, Anker, Luk; Mast; Cockpit mit Süll, Reling, Rettungsring; Außenborder mit Pinne */
    s += `<path d="M334 ${R(VD(334) - 16)} L330 ${R(VD(334) - 58)} L520 ${R(VD(520) - 56)} L524 ${R(VD(524) - 16)} M430 ${R(VD(430) - 16)} V${R(VD(430) - 57)}" fill="none" stroke="#8d969c" stroke-width="4" stroke-linejoin="round"/>`;
    s += `<path d="M560 ${R(VD(560) - 16)} V${R(VD(560) - 48)} H740 V${R(VD(740) - 16)}" fill="none" stroke="#8d969c" stroke-width="3.2"/>`;
    s += `<rect x="440" y="${R(VD(450) - 34)}" width="34" height="18" rx="5" fill="#3b3f44" ${L(1.4)}/><rect x="580" y="${R(VD(590) - 24)}" width="60" height="8" rx="3" fill="#cfd6db" ${L(1.4)}/>`;
    s += `<g transform="translate(372 ${R(VD(372) - 58)})"><path d="M-14 -2 q4 -14 16 -12 q12 2 12 12 q-12 4 -28 0z" fill="#fbf8f2" ${L(1.4)}/><path d="M-14 -6 l-9 3 l9 2z" fill="#e8a33d" ${L(1)}/><circle cx="-8" cy="-8" r="1.6" fill="${T}"/><path d="M2 -10 q10 -2 14 6" fill="#9aa4ab" ${L(1)}/><path d="M-2 0 v6 M4 0 v6" ${L(1.2)}/></g>`;
    s += `<path d="M1000 ${DACH - 8} V44" stroke="#3b3f44" stroke-width="9" stroke-linecap="round"/><circle cx="1000" cy="42" r="9" fill="#fffbe6" ${L(1.4)}/><path d="M1000 70 l-22 12 l22 12 l22 -12z" fill="#cfd6db" ${L(1.2)}/>`;
    s += `<path d="M1622 330 H1993 V${COCKPIT} H1622Z" fill="#e3d6b8" ${L(1.6)}/><path d="M1606 316 H2012" stroke="#5a3a1e" stroke-width="5"/><path d="M1640 316 V270 H1990 V316 M1760 316 V270 M1880 316 V270" fill="none" stroke="#8d969c" stroke-width="3.4" stroke-linejoin="round"/>`;
    s += `<circle cx="1930" cy="290" r="22" fill="none" stroke="#e8662c" stroke-width="9"/><circle cx="1930" cy="290" r="22" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="10 13"/>`;
    s += `<path d="M2012 330 h20 v10 h-20z" fill="#3b3f44"/><path d="M2026 300 h64 q12 0 12 14 v52 q0 12 -12 12 h-64z" fill="#3b3f44" ${L(2)}/><path d="M2036 314 h50" stroke="#6d757b" stroke-width="4"/><path d="M2036 336 h50" stroke="#c0392b" stroke-width="4"/><path d="M2046 378 h30 v150 h-30z" fill="#3b3f44" ${L(2)}/><path d="M2040 528 h42 v14 h-42z" fill="#2a2d31" ${L(1.6)}/><ellipse cx="2076" cy="560" rx="8" ry="26" fill="#b98b3c" ${L(1.4)}/><path d="M2030 322 L1930 300" stroke="#a87949" stroke-width="7" stroke-linecap="round"/>`;

    /* Hauptraum, Mitte: Wimpel, Lampe, Klabauters Stange, Sitzecke mit rundem Tisch, Crew, Hocker, Niedergang */
    let wim = `<path d="M830 138 Q1181 196 1590 138" fill="none" stroke="#6b4b2e" stroke-width="1.6"/>`;
    for (let i = 1; i < 16; i++) { const t = i / 16, x = (1 - t) ** 2 * 830 + 2 * (1 - t) * t * 1181 + t * t * 1590, y = (1 - t) ** 2 * 138 + 2 * (1 - t) * t * 196 + t * t * 138;
      wim += `<path d="M${R(x - 10)} ${R(y)} L${R(x + 10)} ${R(y)} L${R(x)} ${R(y + 22)}Z" fill="${['#c0392b', '#e8b520', '#2f5f9a', '#3f6b55', '#f4ecdc'][i % 5]}" ${L(1)}/>`; }
    s += wim;
    s += `<g class="ks-lampe"><path d="M1160 150 V176" stroke="#6b4b2e" stroke-width="2.4" stroke-dasharray="4 3"/><path d="M1146 176 h28 l6 12 h-40z" fill="#c9a24a" ${L(1.4)}/><path d="M1146 188 q-4 14 4 26 h20 q8 -12 4 -26z" fill="#fff6cf" opacity=".95" ${L(1.4)}/><path d="M1160 196 q4 6 0 12 q-4 -6 0 -12" fill="#e8a33d" class="ks-flamme"/><path d="M1148 214 h24 l-4 8 h-16z" fill="#c9a24a" ${L(1.2)}/></g>`;
    s += `<path d="M1300 150 V286 M1278 290 h44" stroke="#8a6a45" stroke-width="4" stroke-linecap="round"/>`;
    if (klabDa()) s += figur('klabauter', 1294, 291, 1.55, {blick: 'seite', pose: 'sitzen'});
    s += `<rect x="986" y="452" width="348" height="86" rx="24" fill="url(#ks-kissen)" ${L(2)}/>${[1050, 1118, 1186, 1254].map(x => `<path d="M${x} 460 v70" stroke="#7a271e" stroke-width="2" opacity=".7"/><circle cx="${x}" cy="495" r="3" fill="#f4ecdc"/>`).join('')}<path d="M994 462 q166 -14 332 0" fill="none" stroke="#f4ecdc" stroke-width="2.4" stroke-dasharray="6 4" opacity=".8"/>`;
    s += `<rect x="972" y="596" width="376" height="72" rx="6" fill="#7a4b28" ${L(2)}/><rect x="972" y="574" width="376" height="28" rx="12" fill="url(#ks-kissen)" ${L(2)}/>`;
    s += `<clipPath id="ks-tclip"><rect x="900" y="0" width="520" height="552"/></clipPath><g clip-path="url(#ks-tclip)">${figur('hinnerk', 1066, 634, 2.65, {pose: 'tisch'}) + figur('smilla', 1262, 618, 2.45, {pose: 'tisch'})}</g>`;
    s += `<ellipse cx="1160" cy="560" rx="168" ry="30" fill="#7a4b28" ${L(2)}/><ellipse cx="1160" cy="550" rx="168" ry="30" fill="url(#ks-holz)" ${L(2)}/><path d="M1150 590 v100 M1170 590 v100" stroke="#5d3a1e" stroke-width="8"/><ellipse cx="1160" cy="694" rx="44" ry="8" fill="#5d3a1e"/>`;
    s += `<path d="M1090 552 l14 -14 h96 l-10 18z" fill="#efe6cc" ${L(1.2)}/><path d="M1110 548 q30 -8 70 -4 M1124 542 l40 8" stroke="#2f5f9a" stroke-width="1.6" fill="none"/>`;
    for (const [x, c] of [[1036, '#c0392b'], [1214, '#2f5f9a'], [1278, '#efe3c2']]) s += `<path d="M${x} 532 h18 v16 h-18z" fill="${c}" ${L(1.3)}/><path d="M${x + 18} 536 q8 4 0 9" fill="none" ${L(1.3)}/>`;
    const rn = opt.runde || {};
    s += hot('runde', [1104, 622, 112, 80], `<ellipse cx="1160" cy="640" rx="52" ry="12" fill="#a86f3f" ${L(2)}/><path d="M1116 644 l-10 ${704 - 644} M1204 644 l10 ${704 - 644} M1144 652 l-3 ${704 - 652} M1176 652 l3 ${704 - 652}" ${L(5)}/>`
      + schild(1160, 662, rn.nr ? `▶ Folge ${rn.nr}` : '▶ Hörreise', 128), rn.titel ? `In die Runde setzen: Folge ${rn.nr} „${rn.titel}“` : 'In die Runde setzen: Hörreise');
    let tr = `<path d="M1478 700 L1598 ${COCKPIT + 6}" stroke="#6b4426" stroke-width="10"/>`;
    for (let i = 1; i <= 5; i++) { const x = 1478 + i * 20, y = 700 - i * 50.6; tr += `<rect x="${R(x - 22)}" y="${R(y)}" width="42" height="9" rx="2" fill="#b98551" ${L(1.4)}/>`; }
    tr += `<path d="M1500 580 L1604 ${COCKPIT - 40}" stroke="#c9a24a" stroke-width="4" stroke-linecap="round"/>`;
    s += hot('deck', [1470, COCKPIT - 50, 136, 700 - COCKPIT + 50], tr + schild(1548, 300, '⬆️ An Deck', 112), 'Niedergang: an Deck');
    /* Laternen vorn und achtern */
    s += laterne(570, R(VD(570) + 44), 40) + laterne(1800, 470, 52);
    /* Vorschiff: Koje mit Backbord, Spielekiste */
    s += `<path d="M${R(bez(.62, ...BUG_I)[0])} 588 Q470 580 600 584 V640 H${R(bez(.72, ...BUG_I)[0])} Z" fill="#2f5f7a" ${L(2)}/><path d="M470 580 q24 -16 56 -4 q-20 12 -56 4z" fill="#efe3c2" ${L(1.4)}/><rect x="${R(bez(.72, ...BUG_I)[0])}" y="640" width="${R(600 - bez(.72, ...BUG_I)[0])}" height="60" fill="#7a4b28" ${L(1.8)}/>`;
    s += hot('katze', [500, 540, 80, 50], figur('backbord', 540, 584, 1.4, {blick: 'seite', pose: 'liegen'}), 'Backbord', true);
    s += hot('spiele', [612, 600, 116, 100], `<path d="M612 700 V628 Q670 600 728 628 V700Z" fill="#7a4b28" ${L(2.2)}/><path d="M612 648 H728" ${L(1.6)}/><rect x="660" y="634" width="20" height="18" rx="3" fill="#c9a24a" ${L(1.3)}/><path d="M612 628 v72 M728 628 v72" stroke="#c9a24a" stroke-width="5"/>`
      + schild(670, 562, '🎲 Spiele', 116), 'Spielekiste');
    /* Achterkajüte: Pyro (grau), Angel (Spiele), Motor (Tank, Batterie) */
    s += hot('pyro', [1652, 600, 120, 100], `<rect x="1656" y="620" width="96" height="76" rx="6" fill="${gf('#e8662c')}" ${L(2)}/><path d="M1670 640 h68 M1670 658 h68 M1670 676 h68" stroke="#fff" stroke-width="5"/>`
      + schild(1704, 584, '🔒 Pyro', 96, true), 'Pyrotechnik (kommt später)');
    s += hot('spiele', [1776, 440, 60, 260], `<path d="M1790 700 L1820 450" stroke="#6b4b2e" stroke-width="5" stroke-linecap="round"/><path d="M1820 450 q24 40 16 110" fill="none" stroke="${T}" stroke-width="1"/><circle cx="1797" cy="650" r="11" fill="#c9a24a" ${L(1.3)}/>`, 'Angel: Spiele');
    s += hot('motor', [1850, 440, 130, 260], `<rect x="1856" y="610" width="70" height="90" rx="12" fill="#c0392b" ${L(2)}/><rect x="1866" y="594" width="24" height="18" rx="4" fill="#3b3f44" ${L(1.2)}/><path d="M1890 602 q20 -2 30 -26 q8 -22 60 -40" fill="none" stroke="#2a1608" stroke-width="3"/><rect x="1932" y="650" width="44" height="50" rx="4" fill="#2a2d31" ${L(1.6)}/><rect x="1938" y="642" width="9" height="8" fill="#c0392b"/><rect x="1962" y="642" width="9" height="8" fill="#3b3f44"/>`
      + schild(1912, 560, '⚙️ Motor', 112), 'Motor');

    /* Vordergrund (wandert gegenläufig): Seestiefel, Tau */
    const vorn = [{x: 880, s: `<g transform="translate(880 720)"><path d="M-30 0 v-50 q0 -10 10 -10 h14 q10 0 10 10 v38 h22 q8 0 8 12z" fill="#e8b520" ${L(1.8)}/><path d="M6 0 v-46 q0 -10 10 -10 h14 q10 0 10 10 v34 h22 q8 0 8 12z" fill="#d9a512" ${L(1.8)}/><path d="M-30 -40 h24 M6 -36 h24" stroke="#a87a0a" stroke-width="3"/></g>`},
      {x: 1440, s: `<g transform="translate(1440 714)"><ellipse rx="54" ry="14" fill="#c9a87a" ${L(1.6)}/><ellipse rx="40" ry="10" fill="none" stroke="#a8875a" stroke-width="3"/><ellipse rx="26" ry="6" fill="none" stroke="#a8875a" stroke-width="3"/></g>`}];
    return {defs, bg, wand, licht, s, vorn};
  }
  /* Nur das Bild (alle Ebenen, Fluchtpunkt in der Mitte des Hauptraums), z. B. für Standbilder */
  function svg(opt = {}) {
    const b = bauen(opt);
    return `<svg class="ks-svg" viewBox="${X0} ${VB_Y} ${WV} ${VB_H}" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Kajüte als Schnitt durchs Boot">${b.defs}${b.bg}<g transform="translate(${R((1 - K) * 1160)} 0)">${b.wand}</g><g clip-path="url(#ks-innen)">${flaechen(1160, 2000)}</g>${b.licht}${b.s}${b.vorn.map(v => v.s).join('')}</svg>`;
  }

  /* ---------- Was beim Antippen passiert ---------- */
  function quak() { try { const a = new Audio('audio/piep.mp3'); a.playbackRate = .55; a.preservesPitch = false; a.volume = .6; a.play().catch(() => {}); } catch (e) {} }
  const f = (name, ...a) => typeof window[name] === 'function' ? window[name](...a) : (typeof toast === 'function' && toast(name));
  function tun(was, el, opt) {
    const ruf = {
      frei: () => f('setTab', 'frei'), knoten: () => f('knotenBrett'), manoever: () => f('maneuverGame'), buch: () => f('meinePruefungen'), tel: () => f('harmsKommt'),
      navi: () => { try { AUD.sfx('bleistift', {vol: .5, dur: .9}); } catch (e) {} f('navSchool'); }, deck: () => f('setTab', 'deck'),
      runde: () => { const r = opt.runde || {}; if (r.play) r.play(); else f('hoerreiseWahl'); },
      spiele: () => f('gamesHub'),
      buddel: () => toast('Ein Buddelschiff. Wer hat das da reingekriegt?'), mausloch: () => toast('Pssst. Da wohnt jemand.'), katze: () => toast('Backbord schläft. Lass sie.'),
      glocke: () => { try { LOG.add('entdecken', 'Überraschung: glocke'); } catch (e) {} f('foundEgg', 'glocke'); },
      baro: () => toast('Das Barometer steht auf „Schön“. Noch.'),
      funk: () => { quak(); toast('Quak. Funk kommt, sobald die Kataloge da sind.'); }, pyro: () => { quak(); toast('Quak. Pyrotechnik kommt, sobald der Katalog da ist.'); },
      motor: () => toast('Hier entsteht die Motorkunde (Auftrag A24). Bis dahin: Folge „Der Motor, der kochte“.'),
    };
    (ruf[was] || (() => {}))(el);
  }

  const CSS = `.ks-wrap{position:absolute;inset:0;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none;background:#2c1c11}
    .ks-wrap::-webkit-scrollbar{display:none}.ks-wrap.zoom{overflow:hidden}.ks-inhalt{position:relative;height:100%;overflow:hidden;transition:transform .7s cubic-bezier(.4,.1,.2,1)}
    .ks-inhalt>svg,.ks-vorn{position:absolute;top:0;height:100%;display:block}.ks-inhalt>svg{left:0;width:100%}.ks-bg,.ks-wand,.ks-vorn{will-change:transform}.ks-zoomt .ks-bg,.ks-zoomt .ks-wand,.ks-zoomt .ks-vorn{will-change:auto}
    .ks-ebene,.ks-vorn,.ks-flaechen,.ks-licht{pointer-events:none}.ks-ebene .ks-hot,.ks-ebene .ks-fig{pointer-events:auto}
    .ks-hot{cursor:pointer;outline:none}.ks-ring{fill:none;stroke:#ffd27a;stroke-width:5;stroke-dasharray:14 10;opacity:0;transition:opacity .3s}
    .ks-zeig .ks-ring,.ks-hot:focus-visible .ks-ring{opacity:.95}.ks-hot:active .ks-schild{transform:translateY(2px)}
    .ks-lampe{transform-origin:1160px 150px;animation:ks-pendel 5.5s ease-in-out infinite}.ks-flamme{animation:ks-glut 1.6s ease-in-out infinite}.ks-fig{cursor:pointer}
    @keyframes ks-pendel{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}}@keyframes ks-glut{0%,100%{opacity:1}50%{opacity:.7}}
    @media (prefers-reduced-motion:reduce){.ks-lampe,.ks-flamme{animation:none}.ks-inhalt{transition:none}}
    .ks-knopf{position:absolute;z-index:5;border:0;border-radius:12px;padding:9px 12px;background:rgba(21,33,44,.8);color:#f1ead8;font:700 .82rem var(--body,inherit)}
    .ks-pf{position:absolute;top:46%;z-index:5;width:38px;height:54px;border:0;border-radius:12px;background:rgba(21,33,44,.55);color:#f1ead8;font-size:1.6rem;transition:opacity .4s}.ks-pf.l{left:6px}.ks-pf.r{right:6px}.ks-pf.weg{opacity:0;pointer-events:none}
    .ks-karte{position:absolute;left:12px;right:12px;bottom:14px;z-index:6;background:rgba(251,247,238,.97);color:#2a1a0c;border-radius:16px;padding:12px 14px;box-shadow:0 6px 24px rgba(0,0,0,.35);transform:translateY(130%);transition:transform .45s cubic-bezier(.3,.1,.2,1)}
    .ks-karte.an{transform:none}.ks-karte b{font:800 1.05rem var(--hfont,inherit);display:block}.ks-karte p{margin:4px 0 10px;font-size:.9rem}.ks-karte .row{display:flex;gap:8px}`;
  function stil() { if (document.getElementById('ks-css')) return; const s = document.createElement('style'); s.id = 'ks-css'; s.textContent = CSS; document.head.appendChild(s); }
  /* Heranfahren (A102): was beim Antippen gezeigt wird; ohne Eintrag (Eggs, gesperrte Dinge) passiert es sofort */
  const ZOOM = {frei: ['📚 Bibliothek', 'Frei üben: Lernkartei, Zeichen und Begriffe, alle Fragen.', 'Frei üben'], knoten: ['🪢 Knotenbrett', 'Knoten mit echtem Tau, Schritt für Schritt.', 'Zum Knotenbrett'],
    manoever: ['⚓ Manöverbrett', 'Ablegen, Anlegen, Mensch über Bord und mehr.', 'Manöver üben'], navi: ['🧭 Kartentisch', 'Navigation auf der Seekarte.', 'Zur Navigation'],
    buch: ['📒 Logbuch', 'Meine Prüfungen: wie weit du bei jedem Thema bist.', 'Öffnen'], tel: ['☎️ Telefon', 'Kapitän Harms fragt dich ab.', 'Harms anrufen'],
    runde: ['🪑 In die Runde setzen', '', 'Weiterhören'], spiele: ['🎲 Spiele', 'Minispiele für zwischendurch.', 'Zur Spielekiste'], motor: ['⚙️ Motor', 'Hier entsteht die Motorkunde. Bis dahin: Folge „Der Motor, der kochte“.', 'Verstanden']};

  let merk = null;   /* Wischstellung bleibt, solange die App offen ist */
  function zeige(box, opt = {}) {
    stil();
    const b = bauen(opt), pc = (v, ges) => R(v / ges * 100000) / 1000 + '%', vb = `viewBox="${X0} ${VB_Y} ${WV} ${VB_H}" preserveAspectRatio="none"`;
    let html = `<div class="ks-wrap"><div class="ks-inhalt"><svg class="ks-bg ks-ebene" ${vb}>${b.defs}${b.bg}</svg>
      <svg class="ks-wand ks-ebene" viewBox="${X0 - 400} ${VB_Y} ${WV + 400} ${VB_H}" preserveAspectRatio="none" style="left:${pc(-400, WV)};width:${pc(WV + 400, WV)}">${b.wand}</svg>
      <svg class="ks-flaechen" ${vb}><g clip-path="url(#ks-innen)"></g></svg><svg class="ks-licht" ${vb}>${b.licht}</svg>
      <svg class="ks-ebene ks-svg" ${vb} role="img" aria-label="Kajüte als Schnitt durchs Boot">${b.s}</svg>`;
    for (const v of b.vorn) html += `<svg class="ks-vorn" data-x="${v.x}" viewBox="${v.x - 90} ${VB_Y} 180 ${VB_H}" preserveAspectRatio="none" style="left:${pc(v.x - 90 - X0, WV)};width:${pc(180, WV)}">${v.s}</svg>`;
    box.insertAdjacentHTML('beforeend', html + `</div></div><button class="ks-pf l" aria-label="nach links">‹</button><button class="ks-pf r" aria-label="nach rechts">›</button>
      <button class="ks-knopf ks-fern" style="right:62px;top:calc(10px + env(safe-area-inset-top,0px))" aria-label="Fernglas: zeigt, was man antippen kann">🔭</button>
      <div class="ks-karte" role="dialog" aria-live="polite"><b></b><p></p><div class="row"><button class="btn ks-los"></button><button class="btn ghost ks-zu">Zurück</button></div></div>`);
    const wr = box.querySelector('.ks-wrap'), inh = wr.querySelector('.ks-inhalt'), bg = inh.querySelector('.ks-bg'), wandEl = inh.querySelector('.ks-wand'), fl = inh.querySelector('.ks-flaechen > g'), vornEl = [...inh.querySelectorAll('.ks-vorn')];
    const karte = box.querySelector('.ks-karte');
    const groesse = () => { inh.style.width = R(wr.clientHeight * WV / VB_H) + 'px'; };
    groesse();
    /* Perspektive für die Bildmitte: Rückwand verschoben, Flächen neu, Himmel halb so schnell, Vordergrund gegenläufig */
    let raf = 0, xcAlt = null, zoomt = false;
    const tiefe = () => { raf = 0; if (zoomt) return; const sc = inh.clientWidth / WV, xc = X0 + (wr.scrollLeft + wr.clientWidth / 2) / sc;
      bg.style.transform = `translate3d(${R(wr.scrollLeft * .5)}px,0,0)`;
      wandEl.style.transform = `translate3d(${R((1 - K) * xc * sc)}px,0,0)`;
      for (const v of vornEl) v.style.transform = `translate3d(${R(-(xc - +v.dataset.x) * .1 * sc)}px,0,0)`;
      if (xcAlt === null || Math.abs(xc - xcAlt) > .6) { xcAlt = xc; fl.innerHTML = flaechen(xc, wr.clientWidth / sc * .8 + 120); } };
    const mitte = () => Math.max(0, (1160 - X0) * inh.clientWidth / WV - wr.clientWidth / 2);
    requestAnimationFrame(() => { groesse(); wr.scrollLeft = merk != null ? merk : mitte(); tiefe(); });
    const neuGroesse = () => { if (!wr.isConnected) return removeEventListener('resize', neuGroesse); groesse(); xcAlt = null; tiefe(); }; addEventListener('resize', neuGroesse);
    let x0 = null, weg = merk != null; const pf = box.querySelectorAll('.ks-pf'); if (weg) pf.forEach(b2 => b2.classList.add('weg'));
    wr.addEventListener('scroll', () => { merk = wr.scrollLeft; if (!raf) raf = requestAnimationFrame(tiefe); if (x0 == null) x0 = wr.scrollLeft; if (!weg && Math.abs(wr.scrollLeft - x0) > 12) { weg = true; pf.forEach(b2 => b2.classList.add('weg')); } }, {passive: true});
    box.querySelector('.ks-pf.l').onclick = () => wr.scrollBy({left: -wr.clientWidth * .8, behavior: 'smooth'});
    box.querySelector('.ks-pf.r').onclick = () => wr.scrollBy({left: wr.clientWidth * .8, behavior: 'smooth'});
    box.querySelector('.ks-fern').onclick = e => { e.stopPropagation(); inh.classList.add('ks-zeig'); clearTimeout(zeige.t); zeige.t = setTimeout(() => inh.classList.remove('ks-zeig'), 2600); };
    /* Heranfahren: Kamera fährt auf das Ding, unten eine Karte mit „Los“ und „Zurück“ */
    const zurueck = () => { karte.classList.remove('an'); inh.style.transform = ''; setTimeout(() => { zoomt = false; wr.classList.remove('zoom'); inh.classList.remove('ks-zoomt'); }, 700); };
    function heran(h) {
      const z = ZOOM[h.dataset.was]; if (!z) return false;
      const r = h.getBoundingClientRect(), ri = inh.getBoundingClientRect(), rw = wr.getBoundingClientRect(), f = Math.max(1.5, Math.min(2.6, wr.clientWidth * .62 / r.width, wr.clientHeight * .5 / r.height));
      const ox = r.left + r.width / 2 - ri.left, oy = r.top + r.height / 2 - ri.top, iw = inh.clientWidth, ih = inh.clientHeight;
      /* Ziel in die Bildmitte, aber nie über den Rand der Zeichnung hinaus (sonst sieht man unten oder seitlich ins Leere) */
      let dx = rw.left + rw.width / 2 - (r.left + r.width / 2), dy = rw.top + rw.height * .38 - (r.top + r.height / 2);
      dx = Math.min(rw.left - ri.left - ox + ox * f, Math.max(rw.right - ri.left - ox - (iw - ox) * f, dx));
      dy = Math.min(rw.top - ri.top - oy + oy * f, Math.max(rw.bottom - ri.top - oy - (ih - oy) * f, dy));
      zoomt = true; wr.classList.add('zoom'); inh.classList.add('ks-zoomt'); inh.style.transformOrigin = `${R(ox)}px ${R(oy)}px`; inh.style.transform = `translate(${R(dx)}px,${R(dy)}px) scale(${R(f * 100) / 100})`;
      const rn = opt.runde || {};
      karte.querySelector('b').textContent = z[0]; karte.querySelector('p').textContent = h.dataset.was === 'runde' ? (rn.titel ? `Weiter mit Folge ${rn.nr} „${rn.titel}“.` : 'Weiter mit der Hörreise.') : z[1];
      const los = karte.querySelector('.ks-los'); los.textContent = z[2]; los.onclick = () => { try { AUD.click(); } catch (x) {} zurueck(); setTimeout(() => tun(h.dataset.was, h, opt), 250); };
      karte.querySelector('.ks-zu').onclick = () => { try { AUD.click(); } catch (x) {} zurueck(); };
      setTimeout(() => karte.classList.add('an'), 380); return true;
    }
    /* Maus am Rechner: ziehen zum Wischen */
    let d = null; wr.onpointerdown = e => { if (e.pointerType !== 'mouse') return; d = {x: e.clientX, s: wr.scrollLeft, moved: false}; };
    wr.onpointermove = e => { if (!d) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 4) d.moved = true; wr.scrollLeft = d.s - dx; };
    wr.onpointerup = () => setTimeout(() => { d = null; }, 0);
    wr.addEventListener('click', e => {
      if (d && d.moved) { e.stopPropagation(); e.preventDefault(); return; }
      const fg = e.target.closest('.ks-fig'); if (fg && fg.dataset.fig !== 'backbord') { try { AUD.unlock(); } catch (x) {} if (typeof charMenu === 'function' && typeof CREW !== 'undefined' && CREW[fg.dataset.fig]) return charMenu(fg.dataset.fig); }
      if (zoomt) return;
      const h = e.target.closest('.ks-hot'); if (!h) return;
      try { AUD.unlock(); AUD.click(); } catch (x) {}
      if (!heran(h)) tun(h.dataset.was, h, opt);
    }, true);
    wr.addEventListener('keydown', e => { const h = e.target.closest && e.target.closest('.ks-hot'); if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tun(h.dataset.was, h, opt); } });
    return {wrap: wr, mitte: () => wr.scrollTo({left: mitte(), behavior: 'smooth'}), heran: was => { const h = inh.querySelector(`.ks-hot[data-was="${was}"]`); return h ? heran(h) : false; }, zurueck};
  }
  return {zeige, svg, W: WV};
})();
