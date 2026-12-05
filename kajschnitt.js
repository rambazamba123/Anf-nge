/* ==========================================================================
   Skipper – Kajüte als Schnitt durchs Boot (v5.90; Aufträge A15, A24b, A53, A87; docs/spielkonzept.md §00.1–00.2)
   Nutzer 04.12.2026: „… man sieht im Schnitt den Boden von der Kajüte … wenn Hinnerk steht, ist nicht mehr viel Platz über ihm.
   Dann kommt das Deck … Beim Links- und Rechts-Scrollen sieht man quasi einen Schnitt durchs Boot, aber auch alles, was an Deck
   passiert, und etwas über der Kajüte.“
   Nutzer 05.12.2026 (A87): „Im Prinzip müssen wir den Hauptraum nicht viel verkleinern, aber die Seiten umstrukturieren und tiefer setzen.“
   Von links (Bug) nach rechts (Heck): SKS-Ecke im Vorschiff · Spiele · Hauptraum zum Lernen (volle Höhe unter dem Kajütdach) ·
   Spiele · Funk und Pyro · Motor. Die Seiten liegen unter dem Vordeck bzw. unter dem Cockpit, sind also niedriger; darüber sieht
   man das Deck. Alles in einer Zeichnung im Stil „Feder laviert“, ohne SVG-Filter (Flackern, Tempo beim Wischen).
   KAJSCHNITT.zeige(box, opt) zeichnet wischbar in box; opt.runde = {nr, titel, play}. KAJSCHNITT.svg(opt) liefert nur das Bild.
   Schalter in der App: S.cfg.kajSchnitt (neu, Standard an; false = Kajüte wie bisher; R7).
   ========================================================================== */
window.KAJSCHNITT = (() => {
  const T = '#4a2f1c', W = 2420, H = 720, BODEN = 690, COCKPIT = 392, DACH = 100;
  const L = (w = 2) => `stroke="${T}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const R = n => Math.round(n * 10) / 10;
  /* Unterkante Vordeck: zum Bug hin steigt der Sprung */
  const VORDECK = x => 322 - 40 * Math.pow(Math.max(0, (760 - x) / 620), 1.6);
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

  /* ---------- v5.91 (A93, Nutzer 05.12.2026: „das Dreidimensionale bzw. die Tiefe fehlt mir und die Gemütlichkeit allein von den Farben“) ----------
     Jeder Raum ist ein Kasten hinter der Schnittkante: Boden, Decke und Seitenwände laufen auf einen Fluchtpunkt zu, die Rückwand
     liegt verkleinert (k) dahinter. Jeder Raum ist eine eigene Ebene: beim Wischen verschiebt sich das Innere gegen die Schnittkante,
     der Vordergrund (Stiefel, Tau, Laterne) gegenläufig, der Himmel draußen langsamer. So entsteht Tiefe, ohne dass neu gezeichnet wird
     (nur CSS-Verschiebungen, gut fürs Handy). Warmes Holz, Lampenlicht, Kissen, Gardinen und Wimpel machen es gemütlich. */
  const VB_Y = 30, VB_H = H - VB_Y, EXT = 1.3;
  const pfad = pts => 'M' + pts.map(p => R(p[0]) + ' ' + R(p[1])).join('L') + 'Z';
  const bez = t => [(1 - t) ** 2 * 150 + 2 * (1 - t) * t * 188 + t * t * 280, (1 - t) ** 2 * 282 + 2 * (1 - t) * t * 520 + t * t * 720];
  const vordeck = (a, b) => { const p = []; for (let x = a; x < b; x += 24) p.push([x, VORDECK(x)]); p.push([b, VORDECK(b)]); return p; };
  function polySks() {
    const kurve = []; for (let t = 0; t <= 1.0001; t += .05) { const p = bez(t); if (p[1] <= 700) kurve.push(p); }
    const x700 = bez(.94)[0] + (bez(1)[0] - bez(.94)[0]) * ((700 - bez(.94)[1]) / (bez(1)[1] - bez(.94)[1]));
    return [...vordeck(152, 448), [448, 700], [R(x700), 700], ...kurve.reverse()];
  }
  const RAEUME = () => [
    {id: 'sks', poly: polySks(), vx: 330, vy: 520, k: .8},
    {id: 'spiele', poly: [...vordeck(464, 740), [740, 700], [464, 700]], vx: 602, vy: 540, k: .8},
    {id: 'haupt', poly: [[756, VORDECK(756)], [812, 120], [1606, 120], [1606, 700], [756, 700]], vx: 1181, vy: 440, k: .8},
    {id: 'spiele2', poly: [[1622, 410], [1870, 410], [1870, 700], [1622, 700]], vx: 1746, vy: 560, k: .8},
    {id: 'funk', poly: [[1886, 410], [2090, 410], [2090, 700], [1886, 700]], vx: 1988, vy: 560, k: .8},
    {id: 'motor', poly: [[2106, 410], [2288, 410], [2273, 700], [2106, 700]], vx: 2195, vy: 560, k: .8}
  ];
  const HOLZ = {wandO: '#b47c45', wandU: '#8c5a30', fuge: '#6a4022', seite: '#74492a', decke: '#4b2e18', balken: '#6b4426', boden: '#a26a39', bodenF: '#74481f'};
  /* Raumkasten: Seitenflächen von der Schnittkante (über sie hinaus, EXT) bis zur Rückwand, dann die Rückwand mit Inhalt (in Wandkoordinaten, verkleinert) */
  function kasten(r, wand, f, grau) {
    const c = grau ? grauVon : (x => x), P = (p, k) => [r.vx + (p[0] - r.vx) * k, r.vy + (p[1] - r.vy) * k], n = r.poly.length;
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = r.poly[i], b = r.poly[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], waag = Math.abs(dx) > Math.abs(dy) * 1.2;
      const oben = waag && (a[1] + b[1]) / 2 < r.vy, unten = waag && !oben;
      s += `<path d="${pfad([P(a, EXT), P(b, EXT), P(b, r.k), P(a, r.k)])}" fill="${c(oben ? HOLZ.decke : unten ? HOLZ.boden : HOLZ.seite)}"/>`;
      /* Fugen, Planken, Balken: Linien Richtung Fluchtpunkt */
      const l = Math.hypot(dx, dy), schritt = oben ? 70 : unten ? 34 : 40;
      for (let d = schritt / 2; d < l; d += schritt) { const p = [a[0] + dx * d / l, a[1] + dy * d / l], q0 = P(p, EXT), q1 = P(p, r.k);
        s += `<path d="M${R(q0[0])} ${R(q0[1])}L${R(q1[0])} ${R(q1[1])}" stroke="${c(oben ? HOLZ.balken : unten ? HOLZ.bodenF : HOLZ.fuge)}" stroke-width="${oben ? 7 : 1.6}" opacity="${oben ? .9 : .55}"/>`; }
      if (unten) for (const t of [.35, .62, .85]) { const k = r.k + (1 - r.k) * t, q = [P(a, k), P(b, k)]; s += `<path d="M${R(q[0][0])} ${R(q[0][1])}L${R(q[1][0])} ${R(q[1][1])}" stroke="${c(HOLZ.bodenF)}" stroke-width="1" opacity=".35"/>`; }
    }
    /* Kanten zwischen den Flächen (Tusche) */
    for (const p of r.poly) { const q0 = P(p, EXT), q1 = P(p, r.k); s += `<path d="M${R(q0[0])} ${R(q0[1])}L${R(q1[0])} ${R(q1[1])}" stroke="${T}" stroke-width="1.4" opacity=".7"/>`; }
    const m = `matrix(${r.k} 0 0 ${r.k} ${R(r.vx * (1 - r.k))} ${R(r.vy * (1 - r.k))})`;
    s += `<g transform="${m}"><clipPath id="ks-c-${r.id}"><path d="${pfad(r.poly)}"/></clipPath><g clip-path="url(#ks-c-${r.id})">
      <rect x="${r.bx - 40}" y="${r.by - 40}" width="${r.bw + 80}" height="${r.bh + 80}" fill="url(#ks-wand-${grau ? 'g' : 'w'})"/>
      ${Array.from({length: Math.ceil(r.bw / 30) + 2}, (_, i) => `<path d="M${r.bx - 20 + i * 30} ${r.by - 40}V${r.by + r.bh + 40}" stroke="${c(HOLZ.fuge)}" stroke-width="1.6" opacity=".5"/>`).join('')}
      <rect x="${r.bx - 40}" y="${r.id === 'haupt' ? 470 : r.by + r.bh * .62}" width="${r.bw + 80}" height="400" fill="#3a1d08" opacity=".14"/>
      <path d="M${r.bx - 40} ${r.id === 'haupt' ? 470 : R(r.by + r.bh * .62)}H${r.bx + r.bw + 40}" stroke="${c('#5d3a1e')}" stroke-width="6"/>
      ${wand}</g><path d="${pfad(r.poly)}" fill="none" stroke="${T}" stroke-width="2"/></g>`;
    return s + (f || '');
  }
  /* Licht im Raum: warmer Schein der Lampe, dunklere Ecken */
  const schein = (x, y, r, st = .42) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#ks-schein)" pointer-events="none" opacity="${R(Math.min(1, st / .42) * 100) / 100}"/>`;
  const vignette = r => `<rect x="${r.bx - 60}" y="${r.by - 20}" width="${r.bw + 120}" height="${r.bh + 40}" fill="url(#ks-vign)" pointer-events="none"/>`;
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
    const g = sks ? (c => c) : grauVon, gf = grauVon;   /* g: SKS-Farben, gf: Funk und Pyro (immer grau, bis die Kataloge da sind) */
    const lampe = nacht ? .62 : abend ? .5 : .4;
    const defs = `<defs>
      <linearGradient id="ks-him" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${himmelO}"/><stop offset="1" stop-color="${himmelU}"/></linearGradient>
      <linearGradient id="ks-see" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${see}"/><stop offset="1" stop-color="${seeU}"/></linearGradient>
      <linearGradient id="ks-wand-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${HOLZ.wandO}"/><stop offset="1" stop-color="${HOLZ.wandU}"/></linearGradient>
      <linearGradient id="ks-wand-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${grauVon(HOLZ.wandO)}"/><stop offset="1" stop-color="${grauVon(HOLZ.wandU)}"/></linearGradient>
      <linearGradient id="ks-holz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c08a52"/><stop offset="1" stop-color="#8e5f34"/></linearGradient>
      <linearGradient id="ks-kissen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8473a"/><stop offset="1" stop-color="#8a2f25"/></linearGradient>
      <radialGradient id="ks-schein" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".42"/><stop offset=".55" stop-color="#ffb84d" stop-opacity=".16"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient>
      <radialGradient id="ks-vign" cx=".5" cy=".42" r=".62"><stop offset=".55" stop-color="#1c0d03" stop-opacity="0"/><stop offset="1" stop-color="#1c0d03" stop-opacity="${nacht ? .62 : .5}"/></radialGradient>
      <pattern id="ks-karo" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#f4ecdc"/><rect width="6" height="6" fill="#c0392b" opacity=".85"/><rect x="6" y="6" width="6" height="6" fill="#c0392b" opacity=".85"/></pattern>
      <pattern id="ks-planke" width="64" height="30" patternUnits="userSpaceOnUse"><rect width="64" height="30" fill="#8e5c31"/><path d="M0 29.5H64M22 0V30" stroke="#6a4022" stroke-width="1.4"/></pattern>
    </defs>`;
    const vb = (x, y, w, hh) => `viewBox="${R(x)} ${R(y)} ${R(w)} ${R(hh)}"`;

    /* ---------- Ebene 0: draußen (Himmel, Küste, See), wandert langsamer ---------- */
    let bg = `<rect x="-20" y="0" width="${W + 40}" height="${H}" fill="url(#ks-him)"/>`;
    bg += `<g class="ks-wolken" opacity="${nacht ? .25 : .9}">${[[260, 76, 1], [980, 54, .8], [1720, 70, 1.1], [2240, 48, .7]].map(([x, y, k]) => `<path d="M${x} ${y} q${18 * k} ${-22 * k} ${42 * k} ${-6 * k} q${20 * k} ${-24 * k} ${50 * k} ${-2 * k} q${26 * k} ${-8 * k} ${34 * k} ${12 * k} z" fill="#fbf7ee" opacity=".85"/>`).join('')}</g>`;
    if (nacht) bg += [[120, 50], [420, 90], [640, 44], [1500, 40], [1880, 70], [2100, 52], [2330, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fffbe6"/>`).join('') + `<circle cx="2050" cy="120" r="22" fill="#f6efd2" opacity=".9"/>`;
    bg += `<path d="M-20 252 Q160 214 360 236 T760 226 T1180 240 T1600 222 T2050 238 T2440 226 V262 H-20Z" fill="${nacht ? '#2c3d43' : '#a8bd8f'}" opacity=".75"/><path d="M1880 232 l10 -36 l10 36z M1886 214 h8" fill="${nacht ? '#3a4a4f' : '#f4efe6'}" ${L(1.2)} opacity=".8"/>`;
    bg += `<rect x="-20" y="258" width="${W + 40}" height="${H - 258}" fill="url(#ks-see)"/>`;
    bg += `<g class="ks-wellen" opacity=".55">${Array.from({length: 40}, (_, i) => { const x = (i * 137) % W, y = 278 + (i * 53) % 420; return `<path d="M${x} ${y} q8 -4 16 0 q8 4 16 0" fill="none" stroke="#eef6f7" stroke-width="1.6" stroke-linecap="round"/>`; }).join('')}</g>`;
    bg += `<path d="M-20 540 H${W + 20}" stroke="#eaf4f6" stroke-width="2.2" opacity=".6"/>`;

    /* ---------- Ebenen 1: die Räume (Rückwand, Boden, Decke, Seiten, Licht) und Vordergrund ---------- */
    const raeume = RAEUME().map(r => { const xs = r.poly.map(p => p[0]), ys = r.poly.map(p => p[1]); return {...r, bx: Math.min(...xs), by: Math.min(...ys), bw: Math.max(...xs) - Math.min(...xs), bh: Math.max(...ys) - Math.min(...ys)}; });
    const R_ = Object.fromEntries(raeume.map(r => [r.id, r]));
    const innen = {}, vorn = {};
    const buchF = ['#2f5f9a', '#c0392b', '#3f6b55', '#c9a24a', '#7a2b25', '#5f8a9e', '#8a5a9e'];

    /* Hauptraum: Rückwand mit drei runden Bullaugen (wie am Boot, A96), Bibliothek, Manöverbrett, Knotenbrett, Navigationsecke */
    let w = [1005, 1181, 1400].map(x => bullauge(x, 200, 32, blick) + gardine(x, 200, 32)).join('');
    let regal = `<rect x="786" y="262" width="160" height="${700 - 262}" fill="#6b4426" ${L(2)}/><rect x="794" y="270" width="144" height="${700 - 278}" fill="#4a2d17"/>`;
    for (let rr = 0; rr < 4; rr++) { const y0 = 280 + rr * 104; let x = 798;
      for (let i = 0; x < (rr === 3 ? 836 : 922); i++) { const bw = 13 + ((i * 7 + rr * 3) % 4) * 2, hh = 70 + ((i * 5 + rr) % 4) * 6, schief = (i + rr) % 9 === 4;
        regal += `<rect x="${x}" y="${y0 + 84 - hh}" width="${bw}" height="${hh}" rx="1.5" fill="${buchF[(i + rr * 2) % 7]}" ${L(1.1)}${schief ? ` transform="rotate(8 ${x} ${y0 + 84})"` : ''}/><path d="M${x + 2} ${y0 + 92 - hh} h${bw - 4}" stroke="#f3dc95" stroke-width="1.6" opacity=".7"/>`; x += bw + (schief ? 8 : 1.5); }
      regal += `<rect x="790" y="${y0 + 84}" width="152" height="10" fill="#8a6a45" ${L(1.2)}/>`; }
    regal += `<rect x="852" y="636" width="70" height="40" rx="4" fill="#efe3c2" ${L(1.4)}/><path d="M860 644 h54 M860 653 h54" stroke="#c0392b" stroke-width="2"/><text x="887" y="670" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="${T}">KARTEI</text>`;
    w += hot('frei', [786, 230, 160, 470], regal + schild(866, 226, '📚 Frei üben', 140), 'Bibliothek: Frei üben');
    w += hot('manoever', [962, 300, 108, 92], `<rect x="962" y="300" width="108" height="92" rx="6" fill="#f4efe6" ${L(2)}/><path d="M978 376 h28 M992 376 v-46" stroke="#8a6a45" stroke-width="5"/><path d="M1014 368 q16 -28 44 -20" fill="none" stroke="#2f5f9a" stroke-width="3" stroke-dasharray="6 5"/><path d="M1052 342 l12 -2 l-6 12z" fill="#c0392b"/><path d="M1022 320 l10 -6 l4 10z" fill="#3f6b55"/>`
      + schild(1016, 262, '⚓ Manöver', 118), 'Manöverbrett');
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
    w += `<rect x="1340" y="300" width="74" height="56" rx="3" fill="#3b2a12" ${L(1.4)}/><rect x="1346" y="306" width="62" height="44" fill="#9fc3d1"/><path d="M1350 340 q28 -8 54 0 v10 h-54z" fill="#5f93a6"/><path d="M1368 336 h22 l-4 6 h-14z M1378 336 v-18 l10 12z" fill="#fbf8f2" ${L(.8)}/>`;
    w += hot('baro', [1340, 390, 52, 52], `<circle cx="1366" cy="416" r="26" fill="#c9a24a" ${L(2)}/><circle cx="1366" cy="416" r="19" fill="#f4efe6" ${L(1)}/><path class="bnadel" d="M1366 416 l-10 -10" stroke="#c0392b" stroke-width="2.4" stroke-linecap="round" style="transform-origin:1366px 416px;transition:transform .6s"/>`, 'Barometer', true);
    w += `<circle cx="1440" cy="416" r="24" fill="#c9a24a" ${L(2)}/><circle cx="1440" cy="416" r="18" fill="#f4efe6" ${L(1)}/><path d="M1440 416 v-12 M1440 416 h9" stroke="${T}" stroke-width="2.2" stroke-linecap="round"/>`;
    w += hot('tel', [1502, 384, 54, 72], `<path d="M1529 456 q-6 20 -30 30" fill="none" stroke="#2a1608" stroke-width="2"/><rect x="1502" y="384" width="54" height="66" rx="9" fill="#c0392b" ${L(2)}/><path d="M1510 397 q19 -15 38 0" fill="none" stroke="#2a1608" stroke-width="8" stroke-linecap="round"/><circle cx="1529" cy="424" r="12" fill="#f4efe6" ${L(1.3)}/><circle cx="1529" cy="424" r="3" fill="${T}"/>`
      + schild(1529, 462, '☎️ Harms', 104), 'Telefon: Harms prüft');
    w += hot('navi', [1336, 530, 170, 80], `<path d="M1330 586 H1510 L1502 604 H1338Z" fill="#7a5530" ${L(2)}/><rect x="1412" y="604" width="14" height="${700 - 604}" fill="#5d3e22"/><path d="M1340 584 L1502 584 L1488 556 L1354 556Z" fill="#efe6cc" ${L(1.4)}/><path d="M1366 578 q36 -12 72 -4 M1382 564 l48 14" stroke="#2f5f9a" stroke-width="1.8" fill="none"/><path d="M1450 546 l10 26 l-20 2z" fill="#888" ${L(1)}/>`
      + schild(1420, 612, '🧭 Navigation', 140), 'Kartentisch: Navigation');
    w += hot('buch', [1348, 538, 42, 24], `<rect x="1350" y="546" width="38" height="16" rx="2" fill="#7a2b25" ${L(1.3)}/><text x="1369" y="558" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#f3dc95">LOG</text>`, 'Logbuch: Meine Prüfungen');
    innen.haupt = kasten(R_.haupt, w)
      + `<ellipse cx="1181" cy="684" rx="250" ry="14" fill="#7a2b25" opacity=".85"/><ellipse cx="1181" cy="684" rx="236" ry="10" fill="none" stroke="#e8c27a" stroke-width="2.4" stroke-dasharray="10 6"/>`
      + [1005, 1181, 1400].map(x => { const fx = 1181 + (x - 1181) * .8, fy = 440 + (200 - 440) * .8; return nacht ? '' : `<path d="M${R(fx - 22)} ${R(fy)} L${R(fx + 22)} ${R(fy)} L${R(fx + 80)} 690 L${R(fx + 10)} 690Z" fill="#fff6dc" opacity=".08" pointer-events="none"/>`; }).join('')
      + schein(1160, 250, 560, lampe) + vignette(R_.haupt);
    vorn.haupt = `<g transform="translate(866 720)"><path d="M-30 0 v-50 q0 -10 10 -10 h14 q10 0 10 10 v38 h22 q8 0 8 12z" fill="#e8b520" ${L(1.8)}/><path d="M6 0 v-46 q0 -10 10 -10 h14 q10 0 10 10 v34 h22 q8 0 8 12z" fill="#d9a512" ${L(1.8)}/><path d="M-30 -40 h24 M6 -36 h24" stroke="#a87a0a" stroke-width="3"/></g>`
      + `<g transform="translate(1462 714)"><ellipse rx="54" ry="14" fill="#c9a87a" ${L(1.6)}/><ellipse rx="40" ry="10" fill="none" stroke="#a8875a" stroke-width="3"/><ellipse rx="26" ry="6" fill="none" stroke="#a8875a" stroke-width="3"/><path d="M48 -4 q20 -6 26 -20" fill="none" stroke="#c9a87a" stroke-width="6" stroke-linecap="round"/></g>`
      + `<g transform="translate(1030 704)">${laterne(0, 0, 0)}</g>`;

    /* Links unter dem Vordeck: Spiele und Eggs */
    w = `<rect x="484" y="452" width="150" height="9" fill="#8a6a45" ${L(1.2)}/>`
      + hot('buddel', [490, 404, 120, 50], `<path d="M494 450 Q488 422 514 416 H574 Q594 422 590 450Z" fill="#d6ecf0" opacity=".85" ${L(1.3)}/><path d="M590 432 h14" ${L(3)}/><path d="M510 442 h62 l-7 8 h-48z" fill="#c0392b"/><path d="M540 442 v-20 l15 13z" fill="#fff" ${L(1)}/>`, 'Buddelschiff', true)
      + `<circle cx="680" cy="420" r="30" fill="#2a2d31" ${L(1.6)}/><circle cx="680" cy="420" r="22" fill="#c0392b"/><circle cx="680" cy="420" r="14" fill="#f4ecdc"/><circle cx="680" cy="420" r="6" fill="#c0392b"/><path d="M684 414 l18 -14" stroke="#e8a33d" stroke-width="3"/>`
      + `<path d="M500 372 v12" ${L(1.6)}/><path d="M486 384 q14 -6 28 0 l6 76 q-20 10 -40 0z" fill="#3f6b55" ${L(1.6)}/><path d="M490 404 h28" stroke="#2c4d3c" stroke-width="2"/>`
      + `<path d="M716 700 v-22 q8 -12 16 0 v22z" fill="#2a1608"/>` + hot('mausloch', [710, 668, 28, 32], '', 'Mauseloch', true);
    innen.spiele = kasten(R_.spiele, w) + schein(600, 380, 260, lampe * .8) + vignette(R_.spiele);
    vorn.spiele = `<g transform="translate(560 714)"><path d="M-26 0 q26 10 52 0 l-6 -10 h-40z" fill="#c0392b" ${L(1.4)}/><path d="M0 -10 v-22 l14 16z" fill="#fbf8f2" ${L(1)}/></g>`;

    /* SKS-Ecke im Vorschiff (grau, solange der SKS nicht gewählt ist) */
    w = `<rect x="214" y="420" width="214" height="9" fill="${g('#8a6a45')}" ${L(1.2)}/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${226 + i * 20}" y="${370 - (i % 2) * 5}" width="17" height="${50 + (i % 2) * 5}" rx="1.5" fill="${g(buchF[i])}" ${L(1.1)}/>`).join('')
      + `<path d="M380 418 l18 -40 l18 40 M386 404 h24" fill="none" stroke="${g('#c9a24a')}" stroke-width="4"/><path d="M398 378 v-10" stroke="${g('#c9a24a')}" stroke-width="3"/><rect x="300" y="470" width="110" height="18" rx="9" fill="${g('#efe6cc')}" ${L(1.3)}/>`;
    innen.sks = kasten(R_.sks, w, '', !sks) + (sks ? schein(330, 400, 220, lampe * .7) : '') + (nacht || !sks ? '' : `<path d="M300 ${R(VORDECK(300))} h60 l40 260 h-120z" fill="#fff6dc" opacity=".1" pointer-events="none"/>`) + vignette(R_.sks);

    /* Rechts unter dem Cockpit: Spiele (Glocke als Egg), Funk und Pyro (grau), Motor */
    innen.spiele2 = kasten(R_.spiele2, hot('glocke', [1790, 470, 44, 56], `<path d="M1812 462 v10" ${L(2)}/><path d="M1796 512 q0 -40 16 -40 q16 0 16 40z" fill="#c9a24a" ${L(1.8)}/><circle cx="1812" cy="516" r="4" fill="#8a6a45"/>`, 'Schiffsglocke', true)
      + `<rect x="1660" y="470" width="70" height="52" rx="3" fill="#3b2a12" ${L(1.4)}/><rect x="1666" y="476" width="58" height="40" fill="#e9dcc0"/><path d="M1672 506 q10 -14 20 -4 q10 -12 26 2" fill="none" stroke="#3f6b55" stroke-width="2"/>`)
      + schein(1746, 470, 220, lampe * .8) + vignette(R_.spiele2);
    innen.funk = kasten(R_.funk, hot('funk', [1900, 470, 130, 80], `<rect x="1900" y="540" width="180" height="9" fill="${gf('#8a6a45')}" ${L(1.2)}/><rect x="1906" y="482" width="90" height="56" rx="6" fill="${gf('#3b3f44')}" ${L(2)}/><rect x="1916" y="492" width="40" height="18" fill="${gf('#9fd29a')}"/><circle cx="1976" cy="508" r="8" fill="${gf('#888888')}"/><path d="M1920 482 v-34" stroke="${gf('#3b3f44')}" stroke-width="4"/><path d="M2004 498 q10 0 10 14 v14" fill="none" stroke="${gf('#3b3f44')}" stroke-width="3"/><rect x="2006" y="522" width="16" height="16" rx="4" fill="${gf('#3b3f44')}"/>`
      + schild(1950, 430, '🔒 Funk', 96, true), 'Funk (kommt später)'), '', true) + vignette(R_.funk);
    innen.motor = kasten(R_.motor, `<rect x="2130" y="500" width="120" height="9" fill="#8a6a45" ${L(1.2)}/><path d="M2150 498 l14 -30 l6 4 l-12 26z" fill="#8d969c" ${L(1)}/><path d="M2190 498 v-26 h8 v26" fill="#c0392b" ${L(1)}/><circle cx="2228" cy="488" r="10" fill="none" stroke="#8d969c" stroke-width="4"/>`)
      + schein(2195, 470, 200, lampe * .8) + vignette(R_.motor);

    /* ---------- Ebene 2: Schnittkante, Deck, Dinge mitten im Raum ---------- */
    let s = '';
    const bugO = VORDECK(140) - 16;
    /* Bodenplatte (Schnitt), Schotten, Vordeck, Kajütfront, Dach, Cockpitboden, Außenhaut */
    s += `<rect x="262" y="700" width="2030" height="${H - 700}" fill="url(#ks-planke)" ${L(1.6)}/>`;
    for (const [x, y0] of [[448, VORDECK(448)], [740, VORDECK(740)]]) s += `<rect x="${x}" y="${R(y0)}" width="16" height="${R(700 - y0)}" fill="#9b6c3c" ${L(1.6)}/>`;
    for (const x of [1870, 2090]) s += `<rect x="${x}" y="${COCKPIT + 18}" width="16" height="${700 - COCKPIT - 18}" fill="#9b6c3c" ${L(1.6)}/>`;
    s += `<rect x="1606" y="${COCKPIT + 18}" width="16" height="${700 - COCKPIT - 18}" fill="#9b6c3c" ${L(1.6)}/><rect x="1606" y="${DACH}" width="16" height="50" fill="#e9e1cf" ${L(1.6)}/>`;
    let vd = 'M128 ' + R(bugO); for (let x = 140; x <= 760; x += 20) vd += ` L${x} ${R(VORDECK(x) - 16)}`; vd += ` L760 ${R(VORDECK(760))}`; for (let x = 760; x >= 150; x -= 20) vd += ` L${x} ${R(VORDECK(x))}`; vd += 'Z';
    s += `<path d="${vd}" fill="#d9c49a" ${L(2)}/>`;
    s += `<path d="M738 ${R(VORDECK(738) - 16)} L800 ${DACH} L816 ${DACH + 20} L756 ${R(VORDECK(756))}Z" fill="#e9e1cf" ${L(2)}/>`;
    s += `<path d="M800 ${DACH} H1622 V${DACH + 20} H816 Z" fill="#e9e1cf" ${L(2)}/><rect x="796" y="${DACH - 8}" width="830" height="9" rx="4" fill="#cfd6db" ${L(1.6)}/>`;
    s += `<rect x="1606" y="${COCKPIT}" width="704" height="18" fill="#d9c49a" ${L(2)}/>`;
    s += `<path d="M128 ${R(bugO)} Q168 520 262 ${H}" fill="none" stroke="#5a3a1e" stroke-width="16" stroke-linecap="round"/><path d="M2312 316 L2288 ${H}" stroke="#5a3a1e" stroke-width="16" stroke-linecap="round"/>`;
    /* Deck vorn: Bugkorb, Ankerkasten, Anker, Luk, Möwe */
    s += `<path d="M150 ${R(VORDECK(150) - 16)} L146 ${R(VORDECK(150) - 58)} L330 ${R(VORDECK(330) - 56)} L334 ${R(VORDECK(334) - 16)} M240 ${R(VORDECK(240) - 16)} V${R(VORDECK(240) - 57)}" fill="none" stroke="#8d969c" stroke-width="4" stroke-linejoin="round"/>`;
    s += `<path d="M420 ${R(VORDECK(420) - 16)} V${R(VORDECK(420) - 48)} H740 V${R(VORDECK(740) - 16)}" fill="none" stroke="#8d969c" stroke-width="3.2"/>`;
    s += `<rect x="268" y="${R(VORDECK(280) - 34)}" width="34" height="18" rx="5" fill="#3b3f44" ${L(1.4)}/><path d="M246 ${R(VORDECK(250) - 18)} q-30 30 -52 60 m-6 -8 q6 14 18 12" fill="none" stroke="#6d757b" stroke-width="5" stroke-linecap="round"/>`;
    s += `<rect x="300" y="${R(VORDECK(300) - 24)}" width="60" height="8" rx="3" fill="#cfd6db" ${L(1.4)}/><rect x="600" y="${R(VORDECK(610) - 22)}" width="30" height="6" rx="3" fill="#4a4f55"/>`;
    s += `<g transform="translate(200 ${R(VORDECK(200) - 58)})"><path d="M-14 -2 q4 -14 16 -12 q12 2 12 12 q-12 4 -28 0z" fill="#fbf8f2" ${L(1.4)}/><path d="M-14 -6 l-9 3 l9 2z" fill="#e8a33d" ${L(1)}/><circle cx="-8" cy="-8" r="1.6" fill="${T}"/><path d="M2 -10 q10 -2 14 6" fill="#9aa4ab" ${L(1)}/><path d="M-2 0 v6 M4 0 v6" ${L(1.2)}/></g>`;
    /* Mast auf dem Dach */
    s += `<path d="M1000 ${DACH - 8} V44" stroke="#3b3f44" stroke-width="9" stroke-linecap="round"/><circle cx="1000" cy="42" r="9" fill="#fffbe6" ${L(1.4)}/><path d="M1000 70 l-22 12 l22 12 l22 -12z" fill="#cfd6db" ${L(1.2)}/><path d="M1004 52 l52 8 l-52 14z" fill="#c0392b" ${L(1.2)}/><path d="M1140 ${DACH - 8} V56" stroke="#3b3f44" stroke-width="3"/><circle cx="1140" cy="54" r="3" fill="#3b3f44"/>`;
    /* Cockpit: Süll, Reling, Steuer, Bank, Rettungsring, Flagge, Fender */
    s += `<path d="M1622 330 H2292 V${COCKPIT} H1622Z" fill="#e3d6b8" ${L(1.6)}/><path d="M1606 316 H2312" stroke="#5a3a1e" stroke-width="5"/><path d="M1640 316 V270 H2290 V316 M1780 316 V270 M1960 316 V270 M2140 316 V270" fill="none" stroke="#8d969c" stroke-width="3.4" stroke-linejoin="round"/>`;
    s += `<path d="M1680 ${COCKPIT} V330 h46 v${COCKPIT - 330}" fill="#e9e1cf" ${L(2)}/><circle cx="1716" cy="318" r="26" fill="none" stroke="#6b4b2e" stroke-width="5"/><path d="M1716 292 v52 M1690 318 h52" stroke="#6b4b2e" stroke-width="3"/><circle cx="1716" cy="318" r="5" fill="#c9a24a"/>`;
    s += `<rect x="1850" y="${COCKPIT - 40}" width="260" height="22" rx="6" fill="#b98551" ${L(1.6)}/><path d="M1860 ${COCKPIT - 18} V${COCKPIT} M2100 ${COCKPIT - 18} V${COCKPIT}" ${L(4)}/>`;
    s += `<circle cx="2220" cy="290" r="22" fill="none" stroke="#e8662c" stroke-width="9"/><circle cx="2220" cy="290" r="22" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="10 13"/>`;
    s += `<path d="M2300 316 V150" stroke="#8a6a45" stroke-width="5"/><path d="M2302 152 q30 -8 56 2 v13 q-26 -10 -56 -2z" fill="#1d1d1b"/><path d="M2302 165 q30 -8 56 2 v13 q-26 -10 -56 -2z" fill="#c0392b"/><path d="M2302 178 q30 -8 56 2 v13 q-26 -10 -56 -2z" fill="#e8b520"/>`;
    s += `<ellipse cx="1990" cy="340" rx="11" ry="22" fill="#2f6f8f" ${L(1.3)}/><path d="M1990 318 v-8" ${L(1.4)}/>`;
    /* Außenborder am Spiegel */
    s += `<path d="M2312 330 h20 v10 h-20z" fill="#3b3f44"/><path d="M2326 300 h64 q12 0 12 14 v52 q0 12 -12 12 h-64z" fill="#3b3f44" ${L(2)}/><path d="M2336 314 h50" stroke="#6d757b" stroke-width="4"/><path d="M2346 378 h30 v150 h-30z" fill="#3b3f44" ${L(2)}/><path d="M2340 528 h42 v14 h-42z" fill="#2a2d31" ${L(1.6)}/><ellipse cx="2376" cy="560" rx="8" ry="26" fill="#b98b3c" ${L(1.4)}/><path d="M2326 328 L2270 300" stroke="#6d757b" stroke-width="6" stroke-linecap="round"/>`;

    /* Hauptraum, Mitte: Wimpelkette, Lampe, Klabauters Stange, Sitzecke mit rundem Tisch, Crew, Hocker, Niedergang */
    let wim = `<path d="M818 136 Q1181 200 1596 136" fill="none" stroke="#6b4b2e" stroke-width="1.6"/>`;
    for (let i = 1; i < 18; i++) { const t = i / 18, x = (1 - t) ** 2 * 818 + 2 * (1 - t) * t * 1181 + t * t * 1596, y = (1 - t) ** 2 * 136 + 2 * (1 - t) * t * 200 + t * t * 136;
      wim += `<path d="M${R(x - 10)} ${R(y)} L${R(x + 10)} ${R(y)} L${R(x)} ${R(y + 22)}Z" fill="${['#c0392b', '#e8b520', '#2f5f9a', '#3f6b55', '#f4ecdc'][i % 5]}" ${L(1)}/>`; }
    s += wim;
    s += `<g class="ks-lampe"><path d="M1160 150 V176" stroke="#6b4b2e" stroke-width="2.4" stroke-dasharray="4 3"/><path d="M1146 176 h28 l6 12 h-40z" fill="#c9a24a" ${L(1.4)}/><path d="M1146 188 q-4 14 4 26 h20 q8 -12 4 -26z" fill="#fff6cf" opacity=".95" ${L(1.4)}/><path d="M1160 196 q4 6 0 12 q-4 -6 0 -12" fill="#e8a33d" class="ks-flamme"/><path d="M1148 214 h24 l-4 8 h-16z" fill="#c9a24a" ${L(1.2)}/></g>`;
    s += `<path d="M1340 150 V286 M1318 290 h44" stroke="#8a6a45" stroke-width="4" stroke-linecap="round"/><path d="M1354 290 v10 h14 v-10" fill="#e8d6b0" ${L(1.2)}/>`;
    if (klabDa()) s += figur('klabauter', 1334, 291, 1.55, {blick: 'seite', pose: 'sitzen'});
    s += `<rect x="986" y="452" width="348" height="86" rx="24" fill="url(#ks-kissen)" ${L(2)}/>${[1050, 1118, 1186, 1254].map(x => `<path d="M${x} 460 v70" stroke="#7a271e" stroke-width="2" opacity=".7"/><circle cx="${x}" cy="495" r="3" fill="#f4ecdc"/>`).join('')}<path d="M994 462 q166 -14 332 0" fill="none" stroke="#f4ecdc" stroke-width="2.4" stroke-dasharray="6 4" opacity=".8"/>`;
    s += `<rect x="972" y="596" width="376" height="72" rx="6" fill="#7a4b28" ${L(2)}/><rect x="972" y="574" width="376" height="28" rx="12" fill="url(#ks-kissen)" ${L(2)}/>`;
    s += `<clipPath id="ks-tclip"><rect x="900" y="0" width="520" height="552"/></clipPath><g clip-path="url(#ks-tclip)">${figur('hinnerk', 1066, 634, 2.65, {pose: 'tisch'}) + figur('smilla', 1262, 618, 2.45, {pose: 'tisch'})}</g>`;
    s += `<ellipse cx="1160" cy="560" rx="168" ry="30" fill="#7a4b28" ${L(2)}/><ellipse cx="1160" cy="550" rx="168" ry="30" fill="url(#ks-holz)" ${L(2)}/><path d="M1150 590 v100 M1170 590 v100" stroke="#5d3a1e" stroke-width="8"/><ellipse cx="1160" cy="694" rx="44" ry="8" fill="#5d3a1e"/>`;
    s += `<path d="M1090 552 l14 -14 h96 l-10 18z" fill="#efe6cc" ${L(1.2)}/><path d="M1110 548 q30 -8 70 -4 M1124 542 l40 8" stroke="#2f5f9a" stroke-width="1.6" fill="none"/>`;
    for (const [x, c] of [[1036, '#c0392b'], [1214, '#2f5f9a'], [1278, '#efe3c2']]) s += `<path d="M${x} 532 h18 v16 h-18z" fill="${c}" ${L(1.3)}/><path d="M${x + 18} 536 q8 4 0 9" fill="none" ${L(1.3)}/><path d="M${x + 5} 528 q2 -6 0 -10 M${x + 11} 528 q2 -6 0 -10" stroke="#fff" stroke-width="1.4" opacity=".6"/>`;
    const rn = opt.runde || {};
    s += hot('runde', [1104, 622, 112, 80], `<ellipse cx="1160" cy="640" rx="52" ry="12" fill="#a86f3f" ${L(2)}/><path d="M1116 644 l-10 ${704 - 644} M1204 644 l10 ${704 - 644} M1144 652 l-3 ${704 - 652} M1176 652 l3 ${704 - 652}" ${L(5)}/>`
      + schild(1160, 662, rn.nr ? `▶ Folge ${rn.nr}` : '▶ Hörreise', 128), rn.titel ? `In die Runde setzen: Folge ${rn.nr} „${rn.titel}“` : 'In die Runde setzen: Hörreise');
    let tr = `<path d="M1478 ${700} L1598 ${COCKPIT + 6}" stroke="#6b4426" stroke-width="10"/>`;
    for (let i = 1; i <= 5; i++) { const x = 1478 + i * 20, y = 700 - i * 50.6; tr += `<rect x="${R(x - 22)}" y="${R(y)}" width="42" height="9" rx="2" fill="#b98551" ${L(1.4)}/>`; }
    tr += `<path d="M1500 ${700 - 120} L1604 ${COCKPIT - 40}" stroke="#c9a24a" stroke-width="4" stroke-linecap="round"/>`;
    s += hot('deck', [1470, COCKPIT - 50, 136, 700 - COCKPIT + 50], tr + schild(1548, 300, '⬆️ An Deck', 112), 'Niedergang: an Deck');
    /* Laternen in den Seitenräumen */
    s += laterne(602, R(VORDECK(602) + 44), 40) + laterne(1746, 470, 52) + laterne(2195, 470, 52) + (sks ? laterne(330, R(VORDECK(330) + 50), 40) : '');
    /* Links: Spielekiste, Korb mit Backbord */
    s += hot('spiele', [512, 590, 150, 110], `<path d="M512 700 V620 Q587 584 662 620 V700Z" fill="#7a4b28" ${L(2.2)}/><path d="M512 642 H662" ${L(1.6)}/><rect x="575" y="628" width="24" height="20" rx="3" fill="#c9a24a" ${L(1.3)}/><path d="M512 620 v80 M662 620 v80" stroke="#c9a24a" stroke-width="6"/>`
      + schild(587, 544, '🎲 Spiele', 116), 'Spielekiste');
    s += `<path d="M672 700 q-4 -36 20 -40 h26 q16 4 14 40z" fill="#c99a63" ${L(1.6)}/><path d="M676 678 h52" stroke="#a87949" stroke-width="2"/>`;
    s += hot('katze', [668, 640, 70, 60], figur('backbord', 704, 682, 1.4, {blick: 'seite', pose: 'liegen'}), 'Backbord', true);
    /* SKS: Koje */
    s += hot('sks', [230, 340, 214, 360], `<path d="M286 592 Q330 584 444 586 V640 H300 Q290 620 286 592Z" fill="${g('#2f5f7a')}" ${L(2)}/><path d="M300 584 q24 -18 56 -4 q-20 14 -56 4z" fill="${g('#efe3c2')}" ${L(1.4)}/><path d="M360 590 q40 -6 84 -2 v26 q-40 -6 -84 0z" fill="${g('#c0392b')}" opacity=".85"/><rect x="300" y="640" width="144" height="60" fill="${g('#7a4b28')}" ${L(1.8)}/>`
      + schild(334, 300, sks ? '🧭 SKS' : '🔒 SKS', 96, !sks), sks ? 'SKS-Ecke' : 'SKS-Ecke (gesperrt)');
    /* Rechts: Spiele (Angel, Kescher, Würfel), Pyro, Motor */
    s += hot('spiele2', [1640, 450, 170, 250], `<path d="M1660 700 L1700 440" stroke="#6b4b2e" stroke-width="5" stroke-linecap="round"/><path d="M1700 440 q30 40 20 110" fill="none" stroke="${T}" stroke-width="1"/><circle cx="1668" cy="650" r="12" fill="#c9a24a" ${L(1.3)}/>
      <path d="M1730 700 L1770 470" stroke="#8a6a45" stroke-width="4"/><ellipse cx="1776" cy="460" rx="22" ry="14" fill="none" stroke="#6b4b2e" stroke-width="3"/><path d="M1758 460 q18 26 36 0" fill="none" stroke="#6b4b2e" stroke-width="1.2"/>
      <rect x="1770" y="640" width="64" height="60" fill="#a87949" ${L(1.6)}/><rect x="1780" y="616" width="22" height="22" rx="4" fill="#fbf8f2" ${L(1.3)}/><circle cx="1787" cy="623" r="2" fill="${T}"/><circle cx="1795" cy="631" r="2" fill="${T}"/><rect x="1806" y="622" width="18" height="18" rx="4" fill="#fbf8f2" ${L(1.3)} transform="rotate(14 1815 631)"/><circle cx="1815" cy="631" r="2" fill="${T}"/>`
      + schild(1734, 420, '🎣 Spiele', 116), 'Spiele');
    s += hot('pyro', [1904, 600, 170, 100], `<rect x="1910" y="620" width="96" height="76" rx="6" fill="${gf('#e8662c')}" ${L(2)}/><path d="M1924 640 h68 M1924 658 h68 M1924 676 h68" stroke="#fff" stroke-width="5"/><path d="M2024 700 v-64 l10 -10 l10 10 v64" fill="${gf('#c0392b')}" ${L(1.6)}/><path d="M2050 700 v-52 l8 -8 l8 8 v52" fill="${gf('#c0392b')}" ${L(1.6)}/>`
      + schild(1990, 584, '🔒 Pyro', 96, true), 'Pyrotechnik (kommt später)');
    s += hot('motor', [2116, 440, 290, 260], `<rect x="2120" y="610" width="78" height="90" rx="12" fill="#c0392b" ${L(2)}/><rect x="2132" y="594" width="26" height="18" rx="4" fill="#3b3f44" ${L(1.2)}/><path d="M2158 602 q20 -2 26 -30 q4 -26 60 -36" fill="none" stroke="#2a1608" stroke-width="3"/><rect x="2210" y="650" width="58" height="50" rx="4" fill="#2a2d31" ${L(1.6)}/><rect x="2218" y="642" width="10" height="8" fill="#c0392b"/><rect x="2250" y="642" width="10" height="8" fill="#3b3f44"/>`
      + schild(2200, 420, '⚙️ Motor', 112), 'Motor');

    return {defs, bg, s, raeume, innen, vorn, vb};
  }
  /* Nur das Bild (alle Ebenen übereinander, ohne Verschiebung), z. B. für Standbilder */
  function svg(opt = {}) {
    const b = bauen(opt);
    return `<svg class="ks-svg" viewBox="0 ${VB_Y} ${W} ${VB_H}" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Kajüte als Schnitt durchs Boot">${b.defs}${b.bg}${b.raeume.map(r => b.innen[r.id]).join('')}${b.s}${Object.values(b.vorn).join('')}</svg>`;
  }

  /* ---------- Was beim Antippen passiert ---------- */
  function quak() { try { const a = new Audio('audio/piep.mp3'); a.playbackRate = .55; a.preservesPitch = false; a.volume = .6; a.play().catch(() => {}); } catch (e) {} }
  const f = (name, ...a) => typeof window[name] === 'function' ? window[name](...a) : (typeof toast === 'function' && toast(name));
  let sksTipp = 0;
  function tun(was, el, opt) {
    const ruf = {
      frei: () => f('setTab', 'frei'), knoten: () => f('knotenBrett'), manoever: () => f('maneuverGame'), buch: () => f('meinePruefungen'), tel: () => f('harmsKommt'),
      navi: () => { try { AUD.sfx('bleistift', {vol: .5, dur: .9}); } catch (e) {} f('navSchool'); }, deck: () => f('setTab', 'deck'),
      runde: () => { const r = opt.runde || {}; if (r.play) r.play(); else f('hoerreiseWahl'); },
      spiele: () => f('gamesHub'), spiele2: () => f('gamesHub'),
      buddel: () => toast('Ein Buddelschiff. Wer hat das da reingekriegt?'), mausloch: () => toast('Pssst. Da wohnt jemand.'), katze: () => toast('Backbord schläft. Lass sie.'),
      glocke: () => { try { LOG.add('entdecken', 'Überraschung: glocke'); } catch (e) {} f('foundEgg', 'glocke'); },
      baro: () => toast('Das Barometer steht auf „Schön“. Noch.'),
      funk: () => { quak(); toast('Quak. Funk kommt, sobald die Kataloge da sind.'); }, pyro: () => { quak(); toast('Quak. Pyrotechnik kommt, sobald der Katalog da ist.'); },
      motor: () => toast('Hier entsteht die Motorkunde (Auftrag A24). Bis dahin: Folge „Der Motor, der kochte“.'),
      sks: () => {
        if (!sksDa()) { quak(); return toast('Quak. Die SKS-Ecke öffnet sich, wenn du den SKS als Schein wählst (⚙️ → Scheine und Termine).'); }
        const jetzt = Date.now(); if (jetzt - sksTipp > 3500) { sksTipp = jetzt; return toast(S.course === 'sks' ? 'Du lernst für den SKS. Noch mal tippen: zurück zum SBF See.' : 'SKS-Ecke. Noch mal tippen: zum SKS wechseln.'); }
        sksTipp = 0; f('switchCourse', S.course === 'sks' ? 'sbf' : 'sks'); toast(S.course === 'sks' ? 'Schein gewechselt: SKS.' : 'Schein gewechselt: SBF See.'); f('setTab', 'cabin'); }
    };
    (ruf[was] || (() => {}))(el);
  }

  const CSS = `.ks-wrap{position:absolute;inset:0;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none;background:#2c1c11}
    .ks-wrap::-webkit-scrollbar{display:none}.ks-inhalt{position:relative;height:100%}
    .ks-inhalt>svg{position:absolute;left:0;top:0;width:100%;height:100%;display:block}.ks-bg{will-change:transform}
    .ks-raum,.ks-vorn{position:absolute;overflow:hidden}.ks-raum>svg,.ks-vorn>svg{position:absolute;top:0;height:100%;display:block;will-change:transform}
    .ks-ebene,.ks-vorn{pointer-events:none}.ks-ebene .ks-hot,.ks-ebene .ks-fig{pointer-events:auto}
    .ks-hot{cursor:pointer;outline:none}.ks-ring{fill:none;stroke:#ffd27a;stroke-width:5;stroke-dasharray:14 10;opacity:0;transition:opacity .3s}
    .ks-zeig .ks-ring,.ks-hot:focus-visible .ks-ring{opacity:.95}.ks-hot:active .ks-schild{transform:translateY(2px)}
    .ks-lampe{transform-origin:1160px 150px;animation:ks-pendel 5.5s ease-in-out infinite}.ks-flamme{animation:ks-glut 1.6s ease-in-out infinite}.ks-fig{cursor:pointer}
    @keyframes ks-pendel{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}}@keyframes ks-glut{0%,100%{opacity:1}50%{opacity:.7}}
    @media (prefers-reduced-motion:reduce){.ks-lampe,.ks-flamme{animation:none}}
    .ks-knopf{position:absolute;z-index:5;border:0;border-radius:12px;padding:9px 12px;background:rgba(21,33,44,.8);color:#f1ead8;font:700 .82rem var(--body,inherit)}
    .ks-pf{position:absolute;top:46%;z-index:5;width:38px;height:54px;border:0;border-radius:12px;background:rgba(21,33,44,.55);color:#f1ead8;font-size:1.6rem;transition:opacity .4s}.ks-pf.l{left:6px}.ks-pf.r{right:6px}.ks-pf.weg{opacity:0;pointer-events:none}`;
  function stil() { if (document.getElementById('ks-css')) return; const s = document.createElement('style'); s.id = 'ks-css'; s.textContent = CSS; document.head.appendChild(s); }

  let merk = null;   /* Wischstellung bleibt, solange die App offen ist */
  function zeige(box, opt = {}) {
    stil();
    const b = bauen(opt), pc = (v, ges) => R(v / ges * 100000) / 1000 + '%', M = 60;
    const kiste = (r, unten) => { const hh = unten - r.by; return {st: `left:${pc(r.bx, W)};top:${pc(r.by - VB_Y, VB_H)};width:${pc(r.bw, W)};height:${pc(hh, VB_H)}`,
      cp: r.poly.map(p => `${pc(p[0] - r.bx, r.bw)} ${pc((p[1] >= 700 ? unten : p[1]) - r.by, hh)}`).join(','), vb: b.vb(r.bx - M, r.by, r.bw + 2 * M, hh), sv: `left:${pc(-M, r.bw)};width:${pc(r.bw + 2 * M, r.bw)}`}; };
    let html = `<div class="ks-wrap"><div class="ks-inhalt"><svg class="ks-ebene ks-bg" viewBox="0 ${VB_Y} ${W} ${VB_H}" preserveAspectRatio="none">${b.defs}${b.bg}</svg>`;
    for (const r of b.raeume) { const k = kiste(r, 700); html += `<div class="ks-raum" data-r="${r.id}" data-cx="${r.vx}" style="${k.st};clip-path:polygon(${k.cp})"><svg ${k.vb} preserveAspectRatio="none" style="${k.sv}">${b.innen[r.id]}</svg></div>`; }
    html += `<svg class="ks-ebene ks-svg" viewBox="0 ${VB_Y} ${W} ${VB_H}" preserveAspectRatio="none" role="img" aria-label="Kajüte als Schnitt durchs Boot">${b.s}</svg>`;
    for (const r of b.raeume) if (b.vorn[r.id]) { const k = kiste(r, H); html += `<div class="ks-vorn" data-r="${r.id}" style="${k.st};clip-path:polygon(${k.cp})"><svg ${k.vb} preserveAspectRatio="none" style="${k.sv}">${b.vorn[r.id]}</svg></div>`; }
    box.insertAdjacentHTML('beforeend', html + `</div></div><button class="ks-pf l" aria-label="nach links">‹</button><button class="ks-pf r" aria-label="nach rechts">›</button>
      <button class="ks-knopf ks-fern" style="right:62px;top:calc(10px + env(safe-area-inset-top,0px))" aria-label="Fernglas: zeigt, was man antippen kann">🔭</button>`);
    const wr = box.querySelector('.ks-wrap'), inh = wr.querySelector('.ks-inhalt'), bg = inh.querySelector('.ks-bg');
    const groesse = () => { inh.style.width = R(wr.clientHeight * W / VB_H) + 'px'; };
    groesse();
    /* Tiefe beim Wischen: Rauminneres zur Bildmitte hin, Vordergrund gegenläufig, Himmel halb so schnell (nur CSS-Verschiebungen) */
    const ebenen = b.raeume.map(r => ({cx: r.vx, innen: inh.querySelector(`.ks-raum[data-r="${r.id}"] > svg`), vorn: inh.querySelector(`.ks-vorn[data-r="${r.id}"] > svg`)}));
    let raf = 0;
    const tiefe = () => { raf = 0; const sc = inh.clientWidth / W, mitteX = wr.scrollLeft + wr.clientWidth / 2;
      bg.style.transform = `translate3d(${R(wr.scrollLeft * .5)}px,0,0)`;
      for (const e of ebenen) { const off = mitteX - e.cx * sc; if (Math.abs(off) > wr.clientWidth * 1.6) continue; const d = Math.max(-36, Math.min(36, off * .075));
        e.innen.style.transform = `translate3d(${R(d)}px,0,0)`; if (e.vorn) e.vorn.style.transform = `translate3d(${R(-d * 1.3)}px,0,0)`; } };
    const mitte = () => Math.max(0, 1160 * inh.clientWidth / W - wr.clientWidth / 2);
    requestAnimationFrame(() => { groesse(); wr.scrollLeft = merk != null ? merk : mitte(); tiefe(); });
    const neuGroesse = () => { if (!wr.isConnected) return removeEventListener('resize', neuGroesse); groesse(); tiefe(); }; addEventListener('resize', neuGroesse);
    let x0 = null, weg = merk != null; const pf = box.querySelectorAll('.ks-pf'); if (weg) pf.forEach(b2 => b2.classList.add('weg'));
    wr.addEventListener('scroll', () => { merk = wr.scrollLeft; if (!raf) raf = requestAnimationFrame(tiefe); if (x0 == null) x0 = wr.scrollLeft; if (!weg && Math.abs(wr.scrollLeft - x0) > 12) { weg = true; pf.forEach(b2 => b2.classList.add('weg')); } }, {passive: true});
    box.querySelector('.ks-pf.l').onclick = () => wr.scrollBy({left: -wr.clientWidth * .8, behavior: 'smooth'});
    box.querySelector('.ks-pf.r').onclick = () => wr.scrollBy({left: wr.clientWidth * .8, behavior: 'smooth'});
    box.querySelector('.ks-fern').onclick = e => { e.stopPropagation(); inh.classList.add('ks-zeig'); clearTimeout(zeige.t); zeige.t = setTimeout(() => inh.classList.remove('ks-zeig'), 2600); };
    /* Maus am Rechner: ziehen zum Wischen */
    let d = null; wr.onpointerdown = e => { if (e.pointerType !== 'mouse') return; d = {x: e.clientX, s: wr.scrollLeft, moved: false}; };
    wr.onpointermove = e => { if (!d) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 4) d.moved = true; wr.scrollLeft = d.s - dx; };
    wr.onpointerup = () => setTimeout(() => { d = null; }, 0);
    wr.addEventListener('click', e => {
      if (d && d.moved) { e.stopPropagation(); e.preventDefault(); return; }
      const fg = e.target.closest('.ks-fig'); if (fg && fg.dataset.fig !== 'backbord') { try { AUD.unlock(); } catch (x) {} if (typeof charMenu === 'function' && typeof CREW !== 'undefined' && CREW[fg.dataset.fig]) return charMenu(fg.dataset.fig); }
      const h = e.target.closest('.ks-hot'); if (!h) return;
      try { AUD.unlock(); AUD.click(); } catch (x) {}
      tun(h.dataset.was, h, opt);
    }, true);
    wr.addEventListener('keydown', e => { const h = e.target.closest && e.target.closest('.ks-hot'); if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tun(h.dataset.was, h, opt); } });
    return {wrap: wr, mitte: () => wr.scrollTo({left: mitte(), behavior: 'smooth'})};
  }
  return {zeige, svg, W};
})();
