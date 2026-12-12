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
  const T = '#4a2f1c';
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
    return `<g class="ks-hot" data-was="${was}" role="button" tabindex="0" aria-label="${name}">${inner}${ei ? '' : `<rect class="ks-ring" fill="none" x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 16}" rx="18"/>`}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/></g>`;
  }
  function figur(id, x, y, sc, o = {}) {
    if (!window.FIGUREN) return '';
    try { return `<g class="ks-fig" data-fig="${id}" transform="translate(${x} ${y}) scale(${o.spiegel ? -sc : sc} ${sc})">${FIGUREN.figur(id, {blick: 'vorn', pose: 'stehen', dreh: false, ...o})}</g>`; } catch (e) { return ''; }
  }

  /* ---------- v6.03 (A176, A172, A173, A175; Nutzer 11.12.2026): Kajüte nach dem Plan (docs/entwuerfe/kajuete-plan.html) ----------
     „Ich würde den Niedergang in das Steuerhaus setzen und das mit dem erhöhten Bereich verbunden. Dort ist auch eine Küche, auf der 2. Seite …
     Am Durchgang zu den Schlafzimmern vorne ist Dusch-WC. Es soll 4 Schlafplätze haben …“ und: „Das Umdrehen ist gut, irgendwo unten, wo man mit dem
     Daumen gut hinkommt.“ Räume: Master vorn, Durchgang mit Dusch-WC, erhöhter Salon im Steuerhaus (Steuerstand, Runde, Küche), darunter der Gang mit
     Stockbett zum Motor. Zwei Wände: Hauptwand (Backbord, Bug links) und nach „↻ Umdrehen“ die andere Wand (Steuerbord, Bug rechts).
     Maße in Metern (MX, MY), 150 px je Meter. Jeder Raum ist ein Kasten mit Decke, Boden und Seiten zum Fluchtpunkt, der beim Wischen mitwandert. */
  const X0 = 150, X1 = 1860, WV = X1 - X0, VB_Y = 0, VB_H = 780, H = 780, K = .8, VY = 430, EXT = 1.04, PXM = 150;
  const MX = m => 200 + m * PXM, MY = m => 520 - m * PXM;
  const pfad = pts => 'M' + pts.map(p => R(p[0]) + ' ' + R(p[1])).join('L') + 'Z';
  const RAEUME = [
    {id: 'master', x0: .55, x1: 2.3, b: -.25, d: 1.45}, {id: 'durch', x0: 2.3, x1: 3.3, b: -.6, d: 1.3},
    {id: 'salon', x0: 3.3, x1: 7.5, b: .9, d: 2.85}, {id: 'gang', x0: 4.3, x1: 6.7, b: -1.0, d: .75}, {id: 'motor', x0: 6.7, x1: 8.4, b: -1.1, d: .75}];
  /* Durchbrüche: Treppe vorn (Salon → Durchgang), Treppe achtern (Salon → Gang), Tür aufs Achterdeck */
  const OFFEN = [{x0: 3.3, x1: 3.85, b: -.6, d: 1.3}, {x0: 6.0, x1: 6.66, b: .7, d: .95}, {x0: 7.45, x1: 7.7, b: .9, d: 2.55}];
  const RUMPF = [[0, 2.0], [.3, .7], [.8, -.75], [1.8, -1.35], [9.3, -1.6], [10.0, -.6], [10.4, .3], [10.4, 1.35], [9, 1.1], [7.5, 1.05], [5, 1.05], [3, 1.3], [1.2, 1.75]];
  const HAUS = [[3.1, 1.25], [3.5, 3.0], [7.7, 3.0], [7.7, 1.05]];
  let SP = false;   /* true = andere Wand: alles gespiegelt, Bug rechts (Schrift und Figuren bleiben richtig herum) */
  const gx = x => SP ? X0 + X1 - x : x;
  const PM = (x, y) => [gx(MX(x)), MY(y)];
  const pm = pts => pfad(pts.map(([x, y]) => PM(x, y)));
  /* Kasten in Metern → [x, y, w, h] in Pixeln (gespiegelt, wenn nötig) */
  const kasten = (x0, x1, y0, y1) => { const a = gx(MX(x0)), b = gx(MX(x1)); return [Math.min(a, b), MY(y1), Math.abs(b - a), MY(y0) - MY(y1)]; };
  const lok = (bx, inner) => `<g transform="translate(${R(bx[0])} ${R(bx[1])})">${inner}</g>`;
  const mitteX = bx => bx[0] + bx[2] / 2;
  const HOLZ = {wandO: '#b47c45', wandU: '#8c5a30', fuge: '#6a4022', seite: '#74492a', decke: '#4b2e18', balken: '#6b4426', boden: '#a26a39', bodenF: '#74481f', tuer: '#8e5a2f'};
  const P = (p, k, xc) => [k * p[0] + (1 - k) * xc, VY + (p[1] - VY) * k];
  /* Decke, Boden und Seiten jedes Raums für die Bildmitte xc (je Bild neu) */
  function flaechen(xc, halb) {
    let decke = '', boden = '', seite = '';
    for (const r of [...RAEUME, ...OFFEN]) {   /* auch die Durchbrüche, sonst schimmert dort der Himmel durch */
      const [x, y, w, h] = kasten(r.x0, r.x1, r.b, r.d); if (x > xc + halb || x + w < xc - halb) continue;
      const e = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
      for (let i = 0; i < 4; i++) {
        const a = e[i], b = e[(i + 1) % 4], art = i === 0 ? 'decke' : i === 2 ? 'boden' : 'seite';
        let s = `<path d="${pfad([P(a, EXT, xc), P(b, EXT, xc), P(b, K, xc), P(a, K, xc)])}" fill="${HOLZ[art]}"/>`;
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]), st = art === 'decke' ? 60 : art === 'boden' ? 34 : 40;
        for (let d = st / 2; d < l; d += st) { const pp = [a[0] + (b[0] - a[0]) * d / l, a[1] + (b[1] - a[1]) * d / l], q0 = P(pp, EXT, xc), q1 = P(pp, K, xc);
          s += `<path d="M${R(q0[0])} ${R(q0[1])}L${R(q1[0])} ${R(q1[1])}" stroke="${art === 'decke' ? HOLZ.balken : art === 'boden' ? HOLZ.bodenF : HOLZ.fuge}" stroke-width="${art === 'decke' ? 6 : 1.5}" opacity="${art === 'decke' ? .85 : .5}"/>`; }
        if (art === 'decke') decke += s; else if (art === 'boden') boden += s; else seite += s;
      }
    }
    return decke + boden + seite;
  }
  /* Licht im Raum: warmer Schein der Lampen */
  const schein = (x, y, r, st = .42) => `<circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="url(#ks-schein)" pointer-events="none" opacity="${R(Math.min(1, st / .42) * 100) / 100}"/>`;
  function bullauge(x, y, rr, blick) {
    const bolzen = Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return `<circle cx="${R(x + Math.cos(a) * (rr + 5))}" cy="${R(y + Math.sin(a) * (rr + 5))}" r="1.8" fill="#8a6a2a"/>`; }).join('');
    return `<circle cx="${R(x)}" cy="${R(y)}" r="${rr + 10}" fill="#c9a24a" ${L(1.6)}/><circle cx="${R(x)}" cy="${R(y)}" r="${rr}" fill="${blick.see}" ${L(1.4)}/><path d="M${R(x - rr)} ${R(y + 2)} a${rr} ${rr} 0 0 1 ${2 * rr} 0z" fill="${blick.himmel}"/>
      <path d="M${R(x - rr * .55)} ${R(y + rr * .4)} l${R(rr * .9)} ${R(-rr * .9)}" stroke="#fff" stroke-width="4" opacity=".35" stroke-linecap="round"/>${bolzen}`;
  }
  /* Rechteckiges Fenster im Steuerhaus (Blick nach draußen, Gardinen an der Seite) */
  const fenster = (w, h, blick) => `<rect x="-6" y="-6" width="${w + 12}" height="${h + 12}" rx="10" fill="#c99a63" ${L(1.6)}/><rect width="${w}" height="${h}" rx="6" fill="${blick.himmel}" ${L(1.3)}/>
    <path d="M0 ${R(h * .62)} Q${R(w * .3)} ${R(h * .5)} ${R(w * .55)} ${R(h * .58)} T${w} ${R(h * .55)} V${h} H0Z" fill="${blick.kueste}" opacity=".8"/><rect y="${R(h * .7)}" width="${w}" height="${R(h * .3)}" rx="4" fill="${blick.see}"/>
    <path d="M${R(w * .1)} ${R(h * .9)} l${R(w * .22)} ${R(-h * .8)}" stroke="#fff" stroke-width="5" opacity=".25" stroke-linecap="round"/>${w > 120 ? `<path d="M${R(w / 2)} 0 V${h}" stroke="#c99a63" stroke-width="6"/>` : ''}
    <path d="M-14 -10 H${w + 14}" stroke="#8a6a45" stroke-width="4" stroke-linecap="round"/><path d="M-10 -10 q14 ${R(h * .5)} 6 ${h + 12} h-14 q-6 ${R(-h * .6)} 0 ${-h - 12}z" fill="url(#ks-karo)" ${L(1.2)}/>
    <path d="M${w + 10} -10 q-14 ${R(h * .5)} -6 ${h + 12} h14 q6 ${R(-h * .6)} 0 ${-h - 12}z" fill="url(#ks-karo)" ${L(1.2)}/>`;
  function laterne(x, y, lang = 40) {
    return `${lang ? `<path d="M${R(x)} ${R(y - lang)} V${R(y - 14)}" stroke="#4a3424" stroke-width="2"/>` : ''}<path d="M${R(x - 9)} ${R(y - 14)} h18 l-3 -5 h-12z" fill="#3b3f44"/><rect x="${R(x - 8)}" y="${R(y - 14)}" width="16" height="22" rx="3" fill="#fff0b8" ${L(1.3)}/><path d="M${R(x)} ${R(y - 6)} q3 4 0 8 q-3 -4 0 -8" fill="#e8a33d" class="ks-flamme"/><path d="M${R(x - 10)} ${R(y + 8)} h20 l-2 5 h-16z" fill="#3b3f44"/>`;
  }
  const BUCHF = ['#2f5f9a', '#c0392b', '#3f6b55', '#c9a24a', '#7a2b25', '#5f8a9e', '#8a5a9e'];
  function buecherbord(w, h) {
    let s = `<rect width="${w}" height="${h}" rx="4" fill="#6b4426" ${L(2)}/><rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="#4a2d17"/>`;
    const n = 4, fh = (h - 12) / n;
    for (let rr = 0; rr < n; rr++) { const y0 = 6 + rr * fh; let x = 9;
      for (let i = 0; x < w - 14; i++) { const bw = 9 + ((i * 7 + rr * 3) % 4) * 2, hh = fh * (.62 + ((i * 5 + rr) % 4) * .07);
        if (x + bw > w - 9) break; s += `<rect x="${R(x)}" y="${R(y0 + fh - 6 - hh)}" width="${bw}" height="${R(hh)}" rx="1.5" fill="${BUCHF[(i + rr * 2) % 7]}" ${L(1)}/>`; x += bw + 1.5; }
      s += `<rect x="3" y="${R(y0 + fh - 6)}" width="${w - 6}" height="8" fill="#8a6a45" ${L(1.1)}/>`; }
    return s;
  }
  function knotenbrett(w, h, opt) {
    const knotenStand = (opt.stand && opt.stand.knoten) || {}, KJ = window.KNOTEN;
    const KNAME = [['acht', 'Achtknoten'], ['kreuz', 'Kreuzknoten'], ['palstek', 'Palstek'], ['schot', 'Schotstek'], ['stopper', 'Stopperstek'], ['webelein', 'Webeleinstek'], ['webeleinslip', 'auf Slip'], ['rundtoern', 'Rundtörn'], ['klampe', 'Klampe']];
    let s = `<rect width="${w}" height="${h}" rx="8" fill="#5a3a1e" ${L(2.2)}/><rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="4" fill="#5d7a8e"/>`;
    const cw = (w - 16) / 3, ch = (h - 16) / 3;
    KNAME.forEach(([id, name], i) => { const x = 8 + (i % 3) * cw, y = 8 + Math.floor(i / 3) * ch;
      let bild = ''; try { if (KJ && KJ.endbild && KJ.ANIM && KJ.ANIM[id]) bild = `<image href="${KJ.endbild(id, {stil: KJ.LAVIERT.stil, wash: KJ.LAVIERT.wash, skala: 1.5})}" x="${R(x + 2)}" y="${R(y + 1)}" width="${R(cw - 4)}" height="${R(ch - 14)}" preserveAspectRatio="xMidYMid meet"/>`; } catch (e) {}
      if (!bild) bild = `<path d="M${R(x + cw / 2)} ${R(y + 4)} V${R(y + ch * .35)} q-8 3 -6 11 q4 7 8 0 q3 -9 -4 -10 M${R(x + cw / 2 + 2)} ${R(y + ch * .55)} V${R(y + ch - 16)}" stroke="#efe3c2" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      s += bild + `<rect x="${R(x + 2)}" y="${R(y + ch - 13)}" width="${R(cw - 4)}" height="11" rx="2" fill="#c9a24a"/><text x="${R(x + cw / 2)}" y="${R(y + ch - 4.6)}" text-anchor="middle" font-family="Georgia,serif" font-size="${name.length > 10 ? 6 : 7}" font-weight="700" fill="#3a2508">${name}</text>`
        + (knotenStand[id] ? `<circle cx="${R(x + cw - 4)}" cy="${R(y + 5)}" r="4" fill="#e8a33d" ${L(.8)}/>` : ''); });
    return s;
  }

  function bauen(opt = {}) {
    SP = opt.seite === 'r';
    const h = stunde(), nacht = h < 6 || h >= 21.5, abend = !nacht && h >= 18.5, sks = sksDa();
    const himmelO = nacht ? '#1b2a44' : abend ? '#e7b48a' : '#a9cfdc', himmelU = nacht ? '#33476a' : abend ? '#f6dcb5' : '#eef2e6';
    const see = nacht ? '#203a52' : '#5f93a6', seeU = nacht ? '#152a3c' : '#3f7186';
    const blick = {himmel: nacht ? '#22385a' : abend ? '#f2c99a' : '#cfe6ee', see: nacht ? '#183048' : '#5f93a6', kueste: nacht ? '#2c3d43' : '#a8bd8f'};
    const gf = grauVon, lampe = nacht ? .62 : abend ? .5 : .4, grau = x => sks ? x : gf(x);
    const loecher = [...RAEUME, ...OFFEN].map(r => kasten(r.x0, r.x1, r.b, r.d));
    const defs = `<defs>
      <linearGradient id="ks-him" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${himmelO}"/><stop offset="1" stop-color="${himmelU}"/></linearGradient>
      <linearGradient id="ks-see" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${see}"/><stop offset="1" stop-color="${seeU}"/></linearGradient>
      <linearGradient id="ks-wand-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${HOLZ.wandO}"/><stop offset="1" stop-color="${HOLZ.wandU}"/></linearGradient>
      <linearGradient id="ks-holz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c08a52"/><stop offset="1" stop-color="#8e5f34"/></linearGradient>
      <linearGradient id="ks-kissen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8473a"/><stop offset="1" stop-color="#8a2f25"/></linearGradient>
      <radialGradient id="ks-schein" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".42"/><stop offset=".55" stop-color="#ffb84d" stop-opacity=".16"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient>
      <pattern id="ks-karo" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#f4ecdc"/><rect width="6" height="6" fill="#c0392b" opacity=".85"/><rect x="6" y="6" width="6" height="6" fill="#c0392b" opacity=".85"/></pattern>
      <pattern id="ks-schnitt" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#7a4b28"/><path d="M0 0V10" stroke="#5d3a1e" stroke-width="3"/></pattern>
      <clipPath id="ks-innen">${loecher.map(([x, y, w, hh]) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(hh)}"/>`).join('')}</clipPath>
      <mask id="ks-loch"><rect x="${X0 - 60}" y="-40" width="${WV + 120}" height="${H + 80}" fill="#fff"/>${loecher.map(([x, y, w, hh]) => `<rect x="${R(x)}" y="${R(y)}" width="${R(w)}" height="${R(hh)}" fill="#000"/>`).join('')}</mask>
    </defs>`;

    /* ---------- Ebene 0: draußen (Himmel, Küste, See) ---------- */
    let bg = `<rect x="${X0 - 40}" y="-40" width="${WV + 80}" height="${H + 80}" fill="url(#ks-him)"/>`;
    bg += `<g opacity="${nacht ? .25 : .9}">${[[300, 70, 1], [900, 40, .8], [1500, 64, 1.1], [1800, 36, .7]].map(([x, y, k]) => `<path d="M${x} ${y} q${18 * k} ${-22 * k} ${42 * k} ${-6 * k} q${20 * k} ${-24 * k} ${50 * k} ${-2 * k} q${26 * k} ${-8 * k} ${34 * k} ${12 * k} z" fill="#fbf7ee" opacity=".85"/>`).join('')}</g>`;
    if (nacht) bg += [[260, 40], [520, 90], [700, 34], [1400, 30], [1700, 70], [1820, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fffbe6"/>`).join('') + `<circle cx="${gx(1650)}" cy="110" r="22" fill="#f6efd2" opacity=".9"/>`;
    bg += `<path d="M${X0 - 40} ${MY(.35)} Q500 ${MY(.6)} 700 ${MY(.45)} T1100 ${MY(.5)} T1500 ${MY(.4)} T${X1 + 40} ${MY(.45)} V${MY(0) + 4} H${X0 - 40}Z" fill="${nacht ? '#2c3d43' : '#a8bd8f'}" opacity=".75"/>`;
    bg += `<rect x="${X0 - 40}" y="${MY(0)}" width="${WV + 80}" height="${H - MY(0) + 40}" fill="url(#ks-see)"/>`;
    bg += `<g opacity=".5">${Array.from({length: 26}, (_, i) => { const x = X0 + (i * 137) % WV, y = MY(0) + 14 + (i * 53) % 240; return `<path d="M${x} ${y} q8 -4 16 0 q8 4 16 0" fill="none" stroke="#eef6f7" stroke-width="1.6" stroke-linecap="round"/>`; }).join('')}</g>`;

    /* ---------- Ebene 1: Rückwand (Wandkoordinaten, wird verkleinert und verschoben) ---------- */
    let w = `<rect x="${X0}" y="0" width="${WV}" height="${H}" fill="url(#ks-wand-w)"/>${Array.from({length: Math.ceil(WV / 30)}, (_, i) => `<path d="M${X0 + 15 + i * 30} 0V${H}" stroke="${HOLZ.fuge}" stroke-width="1.6" opacity=".5"/>`).join('')}`;
    /* Brüstung im Salon (Holz unten, Paneel), Schwellen */
    { const [x, , ww] = kasten(3.3, 7.5, .9, 2.85); w += `<rect x="${R(x)}" y="${MY(1.55)}" width="${R(ww)}" height="${R(MY(.9) - MY(1.55))}" fill="#3a1d08" opacity=".14"/><path d="M${R(x)} ${MY(1.55)}H${R(x + ww)}" stroke="#5d3a1e" stroke-width="5"/>`; }
    /* Bullaugen unten im Rumpf (Master, Durchgang, Gang) */
    w += [[1.45, .85], [2.8, .85], [5.1, .45]].map(([x, y]) => bullauge(gx(MX(x)), MY(y), 24, blick)).join('');
    let s = '';
    const fig = [];   /* Figuren kommen zuletzt (vor allem anderen) */
    if (!SP) {
      /* ===== Hauptwand (Backbord): Steuerstand mit Karte und Telefon, Runde mit Brettern, Bücherbord; unten Körbchen, Spielekiste, Ölzeug ===== */
      { const bx = kasten(3.42, 5.75, 2.0, 2.6); w += lok(bx, fenster(bx[2], bx[3], blick)); }
      { const bx = kasten(5.82, 6.36, 1.95, 2.6); w += hot('manoever', bx, lok(bx, `<rect width="${R(bx[2])}" height="${R(bx[3])}" rx="6" fill="#f4efe6" ${L(2)}/><path d="M14 ${R(bx[3] - 14)} h24 M26 ${R(bx[3] - 14)} v-40" stroke="#8a6a45" stroke-width="5"/><path d="M44 ${R(bx[3] - 22)} q14 -26 38 -18" fill="none" stroke="#2f5f9a" stroke-width="3" stroke-dasharray="6 5"/><path d="M78 ${R(bx[3] - 44)} l11 -2 l-5 11z" fill="#c0392b"/>`)
        + schild(mitteX(bx), bx[1] - 34, '⚓ Manöver', 100), 'Manöverbrett'); }
      { const bx = kasten(6.48, 7.0, 1.7, 2.6); w += hot('knoten', bx, lok(bx, knotenbrett(bx[2], bx[3], opt)) + schild(mitteX(bx), bx[1] - 34, '🪢 Knoten', 96), 'Knotenbrett'); }
      { const bx = kasten(7.04, 7.38, 1.0, 2.3); w += hot('frei', bx, lok(bx, buecherbord(bx[2], bx[3])) + schild(mitteX(bx), bx[1] - 34, sks ? '📚 Bücher · SKS' : '📚 Bücher', sks ? 150 : 100), 'Bücherbord: Frei üben'); }
      { const bx = kasten(4.08, 4.36, 1.58, 2.0); w += hot('tel', bx, lok(bx, `<path d="M${R(bx[2] / 2)} ${R(bx[3])} q-6 18 -26 26" fill="none" stroke="#2a1608" stroke-width="2"/><rect width="${R(bx[2])}" height="${R(bx[3] - 4)}" rx="8" fill="#c0392b" ${L(2)}/><path d="M6 12 q${R(bx[2] / 2 - 6)} -14 ${R(bx[2] - 12)} 0" fill="none" stroke="#2a1608" stroke-width="7" stroke-linecap="round"/><circle cx="${R(bx[2] / 2)}" cy="${R(bx[3] * .55)}" r="10" fill="#f4efe6" ${L(1.2)}/><circle cx="${R(bx[2] / 2)}" cy="${R(bx[3] * .55)}" r="2.6" fill="${T}"/>`)
        + schild(mitteX(bx), bx[1] - 34, '☎️ Harms', 100), 'Telefon: Harms prüft'); }
      { const x = gx(MX(5.95)), y = MY(1.6); w += hot('baro', [x - 20, y - 20, 40, 40], `<circle cx="${R(x)}" cy="${R(y)}" r="19" fill="#c9a24a" ${L(2)}/><circle cx="${R(x)}" cy="${R(y)}" r="13" fill="#f4efe6" ${L(1)}/><path d="M${R(x)} ${R(y)} l-7 -7" stroke="#c0392b" stroke-width="2.2" stroke-linecap="round"/>`, 'Barometer', true); }
      { const bx = kasten(5.4, 5.95, -1.0, .6); w += `${lok(bx, `<rect width="${R(bx[2])}" height="${R(bx[3])}" rx="4" fill="#7a4b28" ${L(2)}/><path d="M${R(bx[2] / 2)} 8 V${R(bx[3] - 8)}" ${L(1.6)}/><circle cx="${R(bx[2] / 2 - 8)}" cy="${R(bx[3] / 2)}" r="3" fill="#c9a24a"/><circle cx="${R(bx[2] / 2 + 8)}" cy="${R(bx[3] / 2)}" r="3" fill="#c9a24a"/><path d="M${R(bx[2] * .2)} 16 q12 -8 24 0 l4 ${R(bx[3] * .5)} h-32z" fill="#e8b520" ${L(1.3)}/>`)}`; }
      /* Steuerstand vorn im Salon: Konsole mit Kartentisch, Rad, Logbuch */
      { const bx = kasten(3.42, 4.3, .9, 1.52); s += hot('navi', bx, lok(bx, `<rect y="14" width="${R(bx[2])}" height="${R(bx[3] - 14)}" rx="4" fill="#7a5530" ${L(2)}/><path d="M-6 14 H${R(bx[2] + 6)} L${R(bx[2])} 0 H0Z" fill="#efe6cc" ${L(1.4)}/><path d="M18 9 q30 -8 60 -3 M30 3 l40 8" stroke="#2f5f9a" stroke-width="1.8" fill="none"/><path d="M${R(bx[2] - 34)} 12 l9 -16 l8 16" fill="none" stroke="#888" stroke-width="2"/>`)
        + schild(mitteX(bx), bx[1] + bx[3] - 36, '🧭 Navigation', 140), 'Steuerstand und Kartentisch: Navigation'); }
      { const bx = kasten(3.55, 3.82, 1.52, 1.64); s += hot('buch', bx, lok(bx, `<rect width="${R(bx[2])}" height="${R(bx[3])}" rx="2" fill="#7a2b25" ${L(1.2)}/><text x="${R(bx[2] / 2)}" y="${R(bx[3] - 4)}" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#f3dc95">LOG</text>`), 'Logbuch: Meine Prüfungen'); }
      { const x = gx(MX(3.95)), y = MY(1.95), r = 34; s += `<path d="M${R(x)} ${R(y)} L${R(gx(MX(3.95)))} ${MY(1.52)}" stroke="#5d3e22" stroke-width="8"/><circle cx="${R(x)}" cy="${R(y)}" r="${r}" fill="none" stroke="#8a5a2f" stroke-width="7" ${''}/>`
        + Array.from({length: 8}, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${R(x)} ${R(y)} L${R(x + Math.cos(a) * (r + 10))} ${R(y + Math.sin(a) * (r + 10))}" stroke="#8a5a2f" stroke-width="4" stroke-linecap="round"/>`; }).join('') + `<circle cx="${R(x)}" cy="${R(y)}" r="7" fill="#c9a24a" ${L(1.2)}/>`; }
      /* Runde: Bank mit Kissen, Tisch, Hocker (Hörreise) */
      { const [x, , ww] = kasten(4.45, 5.78, .9, 1.4); s += `<rect x="${R(x)}" y="${MY(1.42)}" width="${R(ww)}" height="${R(MY(1.15) - MY(1.42))}" rx="18" fill="url(#ks-kissen)" ${L(2)}/>`;
        fig.push(['hinnerk', gx(MX(4.88)), MY(1.08), 2.0, {pose: 'tisch'}], ['smilla', gx(MX(5.52)), MY(1.11), 1.85, {pose: 'tisch'}]);
        fig.push(['__bank', `<rect x="${R(x - 6)}" y="${MY(1.15)}" width="${R(ww + 12)}" height="${R(MY(.9) - MY(1.15))}" rx="5" fill="#7a4b28" ${L(2)}/><rect x="${R(x - 6)}" y="${MY(1.2)}" width="${R(ww + 12)}" height="18" rx="9" fill="url(#ks-kissen)" ${L(1.8)}/>`]); }
      { const tx = gx(MX(5.2)); fig.push(['__tisch', `<ellipse cx="${R(tx)}" cy="${MY(1.47)}" rx="104" ry="18" fill="#7a4b28" ${L(2)}/><ellipse cx="${R(tx)}" cy="${MY(1.5)}" rx="104" ry="18" fill="url(#ks-holz)" ${L(2)}/><path d="M${R(tx - 8)} ${MY(1.4)} V${MY(.92)} M${R(tx + 8)} ${MY(1.4)} V${MY(.92)}" stroke="#5d3a1e" stroke-width="7"/>`
        + [[-70, '#c0392b'], [30, '#2f5f9a'], [70, '#efe3c2']].map(([dx, c]) => `<path d="M${R(tx + dx)} ${MY(1.62)} h16 v14 h-16z" fill="${c}" ${L(1.2)}/><path d="M${R(tx + dx + 16)} ${MY(1.62) + 3} q7 4 0 8" fill="none" ${L(1.2)}/>`).join('')]); }
      { const bx = kasten(4.97, 5.27, .9, 1.18), rn = opt.runde || {}; fig.push(['__hocker', hot('runde', bx, lok(bx, `<ellipse cx="${R(bx[2] / 2)}" cy="8" rx="${R(bx[2] / 2)}" ry="9" fill="#a86f3f" ${L(2)}/><path d="M6 10 l-6 ${R(bx[3] - 8)} M${R(bx[2] - 6)} 10 l6 ${R(bx[3] - 8)}" ${L(5)}/>`)
        + schild(mitteX(bx), MY(.9) - 26, rn.nr ? `▶ Folge ${rn.nr}` : '▶ Hörreise', 128), rn.titel ? `In die Runde setzen: Folge ${rn.nr} „${rn.titel}“` : 'In die Runde setzen: Hörreise')]); }
      /* Klabauter auf seiner Stange neben dem Steuerstand (E39: von Anfang an an Bord) */
      { const x = gx(MX(4.42)); s += `<path d="M${R(x)} ${MY(2.85)} V${MY(2.45)} M${R(x - 22)} ${MY(2.45) + 4} h44" stroke="#8a6a45" stroke-width="4" stroke-linecap="round"/>`; fig.push(['klabauter', x - 4, MY(2.45) + 5, 1.5, {blick: 'seite', pose: 'sitzen'}]); }
      /* Durchgang: Backbords Körbchen; Master: Koje; Gang: Spielekiste */
      { const bx = kasten(2.42, 3.0, -.6, -.32); s += `${lok(bx, `<ellipse cx="${R(bx[2] / 2)}" cy="${R(bx[3] - 6)}" rx="${R(bx[2] / 2)}" ry="16" fill="#a8875a" ${L(1.8)}/><ellipse cx="${R(bx[2] / 2)}" cy="${R(bx[3] - 10)}" rx="${R(bx[2] / 2 - 8)}" ry="10" fill="#c0392b"/>`)}`;
        fig.push(['__katze', hot('katze', [bx[0], bx[1] - 30, bx[2], bx[3] + 30], figur('backbord', mitteX(bx), bx[1] + bx[3] - 12, 1.35, {blick: 'seite', pose: 'liegen'}), 'Backbord', true)]); }
      { const bx = kasten(4.45, 5.3, -1.0, -.52); s += hot('spiele', bx, lok(bx, `<path d="M0 ${R(bx[3])} V${R(bx[3] * .3)} Q${R(bx[2] / 2)} -6 ${R(bx[2])} ${R(bx[3] * .3)} V${R(bx[3])}Z" fill="#7a4b28" ${L(2.2)}/><path d="M0 ${R(bx[3] * .5)} H${R(bx[2])}" ${L(1.6)}/><rect x="${R(bx[2] / 2 - 10)}" y="${R(bx[3] * .36)}" width="20" height="16" rx="3" fill="#c9a24a" ${L(1.2)}/>`)
        + schild(mitteX(bx), bx[1] - 36, '🎲 Spiele', 112), 'Spielekiste'); }
    } else {
      /* ===== Andere Wand (Steuerbord): SKS-Ecke mit Funk, Küche, Pyro-Schrank; unten Dusch-WC und Stockbett ===== */
      { const bx = kasten(4.5, 5.8, 2.0, 2.6); w += lok(bx, fenster(bx[2], bx[3], blick)); }
      { const bx = kasten(3.45, 3.95, 1.62, 2.55); w += lok(bx, `<rect width="${R(bx[2])}" height="${R(bx[3])}" rx="4" fill="${grau('#efe6cc')}" ${L(1.6)}/><path d="M10 ${R(bx[3] * .3)} q40 -18 80 0 M20 ${R(bx[3] * .7)} l60 -30" stroke="${grau('#2f5f9a')}" stroke-width="2" fill="none"/><circle cx="${R(bx[2] * .7)}" cy="${R(bx[3] * .45)}" r="18" fill="none" stroke="${grau('#c0392b')}" stroke-width="2"/>`); }
      { const bx = kasten(3.98, 4.34, 1.62, 2.1); w += hot('funk', bx, lok(bx, `<rect width="${R(bx[2])}" height="${R(bx[3] * .6)}" rx="6" fill="${gf('#3b3f44')}" ${L(2)}/><rect x="8" y="8" width="${R(bx[2] * .5)}" height="14" fill="${gf('#9fd29a')}"/><circle cx="${R(bx[2] * .78)}" cy="20" r="7" fill="${gf('#888888')}"/><path d="M10 0 v-26" stroke="${gf('#3b3f44')}" stroke-width="4"/>`)
        + schild(mitteX(bx), bx[1] - 66, '🔒 Funk', 96, true), 'Funk (kommt später)'); }
      { const bx = kasten(6.92, 7.36, .92, 1.9); w += hot('pyro', bx, lok(bx, `<rect width="${R(bx[2])}" height="${R(bx[3])}" rx="6" fill="${gf('#e8662c')}" ${L(2)}/>${[.3, .5, .7].map(k => `<path d="M8 ${R(bx[3] * k)} h${R(bx[2] - 16)}" stroke="#fff" stroke-width="5"/>`).join('')}`)
        + schild(mitteX(bx), bx[1] - 34, '🔒 Pyro', 96, true), 'Pyrotechnik (kommt später)'); }
      { const bx = kasten(2.36, 3.0, -.6, 1.2); w += hot('wc', bx, lok(bx, `<rect width="${R(bx[2])}" height="${R(bx[3])}" rx="4" fill="${HOLZ.tuer}" ${L(2)}/><rect x="10" y="12" width="${R(bx[2] - 20)}" height="${R(bx[3] * .35)}" rx="3" fill="none" stroke="#5d3a1e" stroke-width="2"/><circle cx="${R(bx[2] - 12)}" cy="${R(bx[3] * .55)}" r="4" fill="#c9a24a"/><rect x="${R(bx[2] / 2 - 26)}" y="${R(bx[3] * .2)}" width="52" height="22" rx="4" fill="#f4efe6" ${L(1.2)}/><text x="${R(bx[2] / 2)}" y="${R(bx[3] * .2 + 16)}" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="${T}">🚿 WC</text>`), 'Dusch-WC', true); }
      /* SKS-Ecke: Tisch mit Karte (grau, bis SKS gewählt ist) */
      { const bx = kasten(3.42, 4.15, .9, 1.52); s += hot('sks', bx, lok(bx, `<rect y="14" width="${R(bx[2])}" height="${R(bx[3] - 14)}" rx="4" fill="${grau('#7a5530')}" ${L(2)}/><path d="M-6 14 H${R(bx[2] + 6)} L${R(bx[2])} 0 H0Z" fill="${grau('#efe6cc')}" ${L(1.4)}/><path d="M${R(bx[2] * .55)} 12 l12 -26 l12 26 M${R(bx[2] * .55) + 4} 4 h16" fill="none" stroke="${grau('#c9a24a')}" stroke-width="3"/>`)
        + schild(mitteX(bx), bx[1] + bx[3] - 36, sks ? '🧭 SKS' : '🔒 SKS', 100, !sks), sks ? 'SKS-Ecke: Navigation' : 'SKS-Ecke (kommt, wenn du den SKS wählst)'); }
      /* Küche: Arbeitsplatte, Herd mit Gashahn, Spüle, Kanne */
      { const bx = kasten(4.45, 5.87, .9, 1.78); s += hot('kueche', bx, lok(bx, `<rect y="${R(bx[3] * .3)}" width="${R(bx[2])}" height="${R(bx[3] * .7)}" rx="4" fill="#7a4b28" ${L(2)}/><rect x="-4" y="${R(bx[3] * .3) - 10}" width="${R(bx[2] + 8)}" height="12" rx="3" fill="#d9c49a" ${L(1.6)}/>
          <rect x="16" y="${R(bx[3] * .3) - 18}" width="70" height="10" rx="2" fill="#3b3f44"/><circle cx="34" cy="${R(bx[3] * .3) - 13}" r="9" fill="none" stroke="#8d969c" stroke-width="3"/><circle cx="68" cy="${R(bx[3] * .3) - 13}" r="9" fill="none" stroke="#8d969c" stroke-width="3"/>
          <path d="M60 ${R(bx[3] * .3) - 24} q8 -30 24 -26 q12 2 10 26z" fill="#c0392b" ${L(1.4)}/><path d="M92 ${R(bx[3] * .3) - 38} q10 -2 12 8" fill="none" ${L(1.4)}/><rect x="${R(bx[2] - 80)}" y="${R(bx[3] * .3) - 8}" width="56" height="8" rx="3" fill="#8d969c"/><path d="M${R(bx[2] - 52)} ${R(bx[3] * .3) - 8} v-30 q0 -8 10 -8" fill="none" stroke="#8d969c" stroke-width="4"/>
          <circle cx="40" cy="${R(bx[3] * .62)}" r="7" fill="#c0392b" ${L(1.2)}/><path d="M36 ${R(bx[3] * .62)} h8" stroke="#fff" stroke-width="2"/><path d="M${R(bx[2] / 2)} ${R(bx[3] * .4)} v${R(bx[3] * .55)}" ${L(1.4)}/>`)
        + schild(mitteX(bx), bx[1] - 40, '☕ Küche', 104), 'Küche', true); }
      fig.push(['smilla', gx(MX(4.72)), MY(.9), 2.1, {blick: 'ruecken', pose: 'stehen'}]);
      /* Gang: eingebautes Stockbett */
      { const bx = kasten(4.4, 5.95, -1.0, .62); s += hot('koje', bx, lok(bx, `<rect width="${R(bx[2])}" height="${R(bx[3])}" rx="6" fill="none" stroke="#6b4426" stroke-width="8"/>${[[.12, .42], [.66, .96]].map(([a, b]) => `<rect x="6" y="${R(bx[3] * a)}" width="${R(bx[2] - 12)}" height="${R(bx[3] * (b - a))}" rx="6" fill="#2f5f7a" ${L(1.8)}/><path d="M14 ${R(bx[3] * a + 8)} q24 -12 50 -2 q-20 10 -50 2z" fill="#efe3c2" ${L(1.2)}/><path d="M6 ${R(bx[3] * b)} H${R(bx[2] - 6)}" stroke="#7a4b28" stroke-width="7"/>`).join('')}<path d="M${R(bx[2] - 14)} 0 V${R(bx[3])} M${R(bx[2] - 30)} 0 V${R(bx[3])}" stroke="#8a6a45" stroke-width="3"/>${[.2, .4, .6, .8].map(k => `<path d="M${R(bx[2] - 30)} ${R(bx[3] * k)} h16" stroke="#8a6a45" stroke-width="3"/>`).join('')}`), 'Stockbett', true); }
    }
    /* Beide Wände: Master-Koje, Motor, Treppen, Tür aufs Achterdeck, Lampe */
    { const bx = kasten(.72, 2.2, -.25, .32); s += hot('koje', bx, lok(bx, `<path d="M${SP ? R(bx[2]) : 0} 0 L${SP ? R(bx[2] * .3) : R(bx[2] * .7)} 0 L${SP ? 0 : R(bx[2])} ${R(bx[3] * .6)} V${R(bx[3])} H${SP ? R(bx[2]) : 0}Z" fill="#7a4b28" ${L(2)}/><path d="M${SP ? R(bx[2] - 8) : 8} 6 H${SP ? R(bx[2] * .35) : R(bx[2] * .65)} L${SP ? 10 : R(bx[2] - 10)} ${R(bx[3] * .5)} H${SP ? R(bx[2] - 8) : 8}Z" fill="#2f5f7a" ${L(1.6)}/><ellipse cx="${SP ? R(bx[2] - 40) : 40}" cy="10" rx="28" ry="9" fill="#efe3c2" ${L(1.2)}/>`), 'Master-Koje', true); }
    { const bx = kasten(6.9, 8.1, -1.1, .18); s += hot('motor', bx, lok(bx, `<rect y="${R(bx[3] * .25)}" width="${R(bx[2] * .7)}" height="${R(bx[3] * .75)}" rx="12" fill="#c0392b" ${L(2)}/><rect x="14" y="${R(bx[3] * .1)}" width="40" height="${R(bx[3] * .2)}" rx="4" fill="#3b3f44" ${L(1.2)}/><path d="M${R(bx[2] * .35)} ${R(bx[3] * .4)} h40 M${R(bx[2] * .35)} ${R(bx[3] * .55)} h40" stroke="#8a2a1e" stroke-width="4"/><rect x="${R(bx[2] * .74)}" y="${R(bx[3] * .55)}" width="${R(bx[2] * .24)}" height="${R(bx[3] * .45)}" rx="4" fill="#2a2d31" ${L(1.6)}/>`)
      + schild(mitteX(bx), bx[1] - 36, '⚙️ Motor', 112), 'Motor'); }
    { const a = PM(8.1, -.5), b = PM(9.42, -1.05); s += `<path d="M${R(a[0])} ${R(a[1])} L${R(b[0])} ${R(b[1])}" stroke="#4a4f54" stroke-width="6"/><ellipse cx="${R(b[0])}" cy="${R(b[1])}" rx="6" ry="22" fill="#b98b3c" ${L(1.4)}/>`; const ru = PM(9.75, -.4), ru2 = PM(9.75, -1.25); s += `<path d="M${R(ru[0])} ${R(ru[1])} L${R(ru2[0])} ${R(ru2[1])}" stroke="#5a3a1e" stroke-width="14" stroke-linecap="round"/>`; }
    const treppe = (xa, ya, xb, yb, n) => { const A = PM(xa, ya), B = PM(xb, yb); let t = `<path d="M${R(A[0])} ${R(A[1])} L${R(B[0])} ${R(B[1])}" stroke="#6b4426" stroke-width="9"/>`;
      for (let i = 1; i < n; i++) { const k = i / n, x = A[0] + (B[0] - A[0]) * k, y = A[1] + (B[1] - A[1]) * k; t += `<rect x="${R(x - 20)}" y="${R(y - 4)}" width="40" height="8" rx="2" fill="#b98551" ${L(1.3)}/>`; } return t; };
    s += treppe(3.8, .9, 3.0, -.6, 6) + treppe(6.64, .9, 6.06, -1.0, 7);
    { const bx = kasten(7.42, 7.72, .9, 2.55); s += hot('deck', bx, lok(bx, `<rect width="${R(bx[2])}" height="${R(bx[3])}" fill="none" stroke="#c99a63" stroke-width="7"/><path d="M${SP ? R(bx[2]) : 0} 4 L${SP ? R(bx[2] + 30) : -30} 16 V${R(bx[3] - 6)} L${SP ? R(bx[2]) : 0} ${R(bx[3])}Z" fill="${HOLZ.tuer}" ${L(1.6)}/>`)
      + schild(mitteX(bx), MY(2.85) + 16, '⬆️ An Deck', 112), 'Tür: an Deck'); }
    { const x = gx(MX(5.12)); s += `<g class="ks-lampe" style="transform-origin:${R(x)}px ${MY(2.85)}px"><path d="M${R(x)} ${MY(2.85)} V${MY(2.62)}" stroke="#6b4b2e" stroke-width="2.4" stroke-dasharray="4 3"/><path d="M${R(x - 14)} ${MY(2.62)} h28 l6 12 h-40z" fill="#c9a24a" ${L(1.4)}/><path d="M${R(x - 14)} ${MY(2.62) + 12} q-4 14 4 26 h20 q8 -12 4 -26z" fill="#fff6cf" opacity=".95" ${L(1.4)}/><path d="M${R(x)} ${MY(2.62) + 20} q4 6 0 12 q-4 -6 0 -12" fill="#e8a33d" class="ks-flamme"/></g>`; }
    s += laterne(gx(MX(1.5)), MY(1.2), 18) + laterne(gx(MX(5.1)), MY(.6), 0);

    /* ---------- Schnitt: Rumpf und Aufbau (mit Löchern für die Räume), Deck, Mast, Beiboot ---------- */
    let schnitt = `<g mask="url(#ks-loch)"><path d="${pm(RUMPF)}" fill="url(#ks-schnitt)"/><path d="${pm(HAUS)}" fill="url(#ks-schnitt)"/></g>`;
    schnitt += `<path d="${pm(RUMPF.slice(0, 8))}" fill="none" stroke="#24453c" stroke-width="16" stroke-linejoin="round"/>`.replace('Z"', '"');
    schnitt += `<path d="M${PM(0, 2.0).map(R).join(' ')} ${RUMPF.slice(8).reverse().map(p => 'L' + PM(...p).map(R).join(' ')).join(' ')} L${PM(10.4, 1.35).map(R).join(' ')}" fill="none" stroke="#efe6cf" stroke-width="12" stroke-linejoin="round"/>`;
    schnitt += `<path d="M${PM(3.1, 1.25).map(R).join(' ')} L${PM(3.5, 3.0).map(R).join(' ')} L${PM(7.7, 3.0).map(R).join(' ')} L${PM(7.7, 2.6).map(R).join(' ')}" fill="none" stroke="#a8693c" stroke-width="12" stroke-linejoin="round"/>`;
    for (const r of RAEUME) { const [x, y, ww, hh] = kasten(r.x0, r.x1, r.b, r.d); schnitt += `<rect x="${R(x)}" y="${R(y)}" width="${R(ww)}" height="${R(hh)}" fill="none" stroke="${T}" stroke-width="2" opacity=".55"/>`; }
    { const a = PM(2.0, 1.62), b = PM(2.0, 4.9); schnitt += `<path d="M${R(a[0])} ${R(a[1])} L${R(b[0])} ${R(b[1])}" stroke="#c9975a" stroke-width="10" stroke-linecap="round"/><circle cx="${R(b[0])}" cy="${R(b[1] + 34)}" r="8" fill="#fffbe6" ${L(1.4)}/>`; }
    { const [x, y, ww] = kasten(4.0, 6.6, 3.02, 3.38); schnitt += `<path d="M${R(x)} ${R(y)} H${R(x + ww)} Q${R(x + ww + 10)} ${R(y + 40)} ${R(x + ww - 20)} ${R(y + 54)} H${R(x + 20)} Q${R(x - 10)} ${R(y + 40)} ${R(x)} ${R(y)}Z" fill="#3f8f7a" ${L(2)}/>`; }
    { const a = PM(8.6, 1.1), b = PM(10.3, 1.36); schnitt += `<path d="M${R(a[0])} ${R(a[1] - 70)} H${R(b[0])} M${R(a[0])} ${R(a[1] - 4)} V${R(a[1] - 70)} M${R((a[0] + b[0]) / 2)} ${R(a[1] - 4)} V${R(a[1] - 70)} M${R(b[0])} ${R(b[1] - 4)} V${R(a[1] - 70)}" fill="none" stroke="#8d969c" stroke-width="4"/>`;
      const rr = PM(9.2, 1.55); schnitt += `<circle cx="${R(rr[0])}" cy="${R(rr[1])}" r="22" fill="none" stroke="#e8662c" stroke-width="9"/><circle cx="${R(rr[0])}" cy="${R(rr[1])}" r="22" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="10 13"/>`; }
    { const a = PM(.5, 1.95); schnitt += `<path d="M${R(a[0])} ${R(a[1])} v-46 M${R(a[0])} ${R(a[1] - 46)} L${R(PM(2.9, 1.4)[0])} ${R(PM(2.9, 1.4)[1] - 40)} V${R(PM(2.9, 1.4)[1])}" fill="none" stroke="#8d969c" stroke-width="4"/>`; }
    s = schnitt + s;
    const figSvg = fig.map(f => f[0].startsWith('__') ? f[1] : figur(f[0], f[1], f[2], f[3], f[4])).join('');
    s += figSvg;

    const wand = `<g transform="matrix(${K} 0 0 ${K} 0 ${R(VY * (1 - K))})"><g clip-path="url(#ks-innen)">${w}</g></g>`;
    const licht = `<g clip-path="url(#ks-innen)">${schein(gx(MX(5.12)), MY(2.3), 420, lampe)}${schein(gx(MX(1.5)), MY(.9), 200, lampe * .8)}${schein(gx(MX(5.1)), MY(.1), 220, lampe * .8)}</g>`;
    /* Vordergrund (wandert gegenläufig): Seestiefel, Tau */
    const vx1 = gx(MX(4.2)), vx2 = gx(MX(6.9));
    const vorn = [{x: vx1, s: `<g transform="translate(${R(vx1)} ${H})"><path d="M-30 0 v-50 q0 -10 10 -10 h14 q10 0 10 10 v38 h22 q8 0 8 12z" fill="#e8b520" ${L(1.8)}/><path d="M6 0 v-46 q0 -10 10 -10 h14 q10 0 10 10 v34 h22 q8 0 8 12z" fill="#d9a512" ${L(1.8)}/></g>`},
      {x: vx2, s: `<g transform="translate(${R(vx2)} ${H - 8})"><ellipse rx="54" ry="14" fill="#c9a87a" ${L(1.6)}/><ellipse rx="40" ry="10" fill="none" stroke="#a8875a" stroke-width="3"/><ellipse rx="26" ry="6" fill="none" stroke="#a8875a" stroke-width="3"/></g>`}];
    return {defs, bg, wand, licht, s, vorn};
  }
  const RUNDE_X = () => gx(MX(5.12));
  /* Nur das Bild (alle Ebenen, Fluchtpunkt an der Runde), z. B. für Standbilder */
  function svg(opt = {}) {
    const b = bauen(opt), xc = RUNDE_X();
    return `<svg class="ks-svg" viewBox="${X0} ${VB_Y} ${WV} ${VB_H}" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Kajüte als Schnitt durchs Boot">${b.defs}${b.bg}<g transform="translate(${R((1 - K) * xc)} 0)">${b.wand}</g><g clip-path="url(#ks-innen)">${flaechen(xc, 2000)}</g>${b.licht}${b.s}${b.vorn.map(v => v.s).join('')}</svg>`;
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
      sks: () => { if (sksDa()) f('navSchool'); else { quak(); toast('Quak. Die SKS-Ecke geht auf, sobald du den SKS wählst.'); } },
      kueche: () => toast('Kaffee ist alle. Hinnerk war schneller.'), wc: () => toast('Besetzt.'), koje: () => toast('Noch nicht schlafen. Erst lernen.'),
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
    .ks-dreh{position:absolute;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:5;border:0;border-radius:16px;padding:13px 18px;background:#2d5f6a;color:#fff;font:800 1rem var(--body,inherit);box-shadow:0 3px 12px rgba(0,0,0,.35)}
    .ks-zoomt~.ks-dreh,.zoom~.ks-dreh{display:none}.ks-inhalt.ks-weg{transform:scaleX(.02);transition:transform .22s ease-in}
    .ks-karte.an{transform:none}.ks-karte b{font:800 1.05rem var(--hfont,inherit);display:block}.ks-karte p{margin:4px 0 10px;font-size:.9rem}.ks-karte .row{display:flex;gap:8px}`;
  function stil() { if (document.getElementById('ks-css')) return; const s = document.createElement('style'); s.id = 'ks-css'; s.textContent = CSS; document.head.appendChild(s); }
  /* Heranfahren (A102): was beim Antippen gezeigt wird; ohne Eintrag (Eggs, gesperrte Dinge) passiert es sofort */
  const ZOOM = {frei: ['📚 Bibliothek', 'Frei üben: Lernkartei, Zeichen und Begriffe, alle Fragen.', 'Frei üben'], knoten: ['🪢 Knotenbrett', 'Knoten mit echtem Tau, Schritt für Schritt.', 'Zum Knotenbrett'],
    manoever: ['⚓ Manöverbrett', 'Ablegen, Anlegen, Mensch über Bord und mehr.', 'Manöver üben'], navi: ['🧭 Kartentisch', 'Navigation auf der Seekarte.', 'Zur Navigation'],
    buch: ['📒 Logbuch', 'Meine Prüfungen: wie weit du bei jedem Thema bist.', 'Öffnen'], tel: ['☎️ Telefon', 'Kapitän Harms fragt dich ab.', 'Harms anrufen'],
    runde: ['🪑 In die Runde setzen', '', 'Weiterhören'], sks: ['🧭 SKS-Ecke', 'Navigation für den SKS.', 'Zur SKS-Ecke'], spiele: ['🎲 Spiele', 'Minispiele für zwischendurch.', 'Zur Spielekiste'], motor: ['⚙️ Motor', 'Hier entsteht die Motorkunde. Bis dahin: Folge „Der Motor, der kochte“.', 'Verstanden']};

  let merkS = {h: null, r: null}, seiteMerk = 'h';   /* Wischstellung je Wand und die Wand bleiben, solange die App offen ist */
  function zeige(box, opt = {}) {
    stil();
    if (!opt.seite) opt = {...opt, seite: seiteMerk};
    const seite = opt.seite === 'r' ? 'r' : 'h', merk = merkS[seite];
    const b = bauen(opt), pc = (v, ges) => R(v / ges * 100000) / 1000 + '%', vb = `viewBox="${X0} ${VB_Y} ${WV} ${VB_H}" preserveAspectRatio="none"`;
    let html = `<div class="ks-wrap"><div class="ks-inhalt"><svg class="ks-bg ks-ebene" ${vb}>${b.defs}${b.bg}</svg>
      <svg class="ks-wand ks-ebene" viewBox="${X0 - 400} ${VB_Y} ${WV + 400} ${VB_H}" preserveAspectRatio="none" style="left:${pc(-400, WV)};width:${pc(WV + 400, WV)}">${b.wand}</svg>
      <svg class="ks-flaechen" ${vb}><g clip-path="url(#ks-innen)"></g></svg><svg class="ks-licht" ${vb}>${b.licht}</svg>
      <svg class="ks-ebene ks-svg" ${vb} role="img" aria-label="Kajüte als Schnitt durchs Boot">${b.s}</svg>`;
    for (const v of b.vorn) html += `<svg class="ks-vorn" data-x="${v.x}" viewBox="${v.x - 90} ${VB_Y} 180 ${VB_H}" preserveAspectRatio="none" style="left:${pc(v.x - 90 - X0, WV)};width:${pc(180, WV)}">${v.s}</svg>`;
    box.insertAdjacentHTML('beforeend', html + `</div></div><button class="ks-pf l" aria-label="nach links">‹</button><button class="ks-pf r" aria-label="nach rechts">›</button>
      <button class="ks-knopf ks-fern" style="right:62px;top:calc(10px + env(safe-area-inset-top,0px))" aria-label="Fernglas: zeigt, was man antippen kann">🔭</button>
      <button class="ks-dreh" aria-label="Umdrehen: die andere Wand ansehen">↻ Umdrehen</button>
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
    const mitte = () => Math.max(0, (RUNDE_X() - X0) * inh.clientWidth / WV - wr.clientWidth / 2);
    requestAnimationFrame(() => { groesse(); wr.scrollLeft = merk != null ? merk : mitte(); tiefe(); });
    const neuGroesse = () => { if (!wr.isConnected) return removeEventListener('resize', neuGroesse); groesse(); xcAlt = null; tiefe(); }; addEventListener('resize', neuGroesse);
    let x0 = null, weg = merk != null; const pf = box.querySelectorAll('.ks-pf'); if (weg) pf.forEach(b2 => b2.classList.add('weg'));
    wr.addEventListener('scroll', () => { merkS[seite] = wr.scrollLeft; if (!raf) raf = requestAnimationFrame(tiefe); if (x0 == null) x0 = wr.scrollLeft; if (!weg && Math.abs(wr.scrollLeft - x0) > 12) { weg = true; pf.forEach(b2 => b2.classList.add('weg')); } }, {passive: true});
    /* v6.03 (A172, A175): Umdrehen, Knopf unten rechts (Daumen). Die Stelle im Boot bleibt: Was rechts war, liegt danach links. */
    box.querySelector('.ks-dreh').onclick = e => { e.stopPropagation(); try { AUD.click(); } catch (x) {} if (zoomt) return;
      const neu = seite === 'h' ? 'r' : 'h', max = Math.max(0, inh.clientWidth - wr.clientWidth); merkS[neu] = Math.max(0, max - wr.scrollLeft); seiteMerk = neu;
      inh.classList.add('ks-weg'); setTimeout(() => { if (!box.isConnected) return; [...box.children].forEach(c => c.remove()); const k2 = zeige(box, {...opt, seite: neu}); if (box.__ks) box.__ks(k2); }, 220); };
    box.querySelector('.ks-pf.l').onclick = () => wr.scrollBy({left: -wr.clientWidth * .8, behavior: 'smooth'});
    box.querySelector('.ks-pf.r').onclick = () => wr.scrollBy({left: wr.clientWidth * .8, behavior: 'smooth'});
    box.querySelector('.ks-fern').onclick = e => { e.stopPropagation(); inh.classList.add('ks-zeig'); clearTimeout(zeige.t); zeige.t = setTimeout(() => inh.classList.remove('ks-zeig'), 2600); };
    /* Heranfahren: Kamera fährt auf das Ding, unten eine Karte mit „Los“ und „Zurück“ */
    const zurueck = () => { karte.classList.remove('an'); inh.style.transform = ''; setTimeout(() => { zoomt = false; wr.classList.remove('zoom'); inh.classList.remove('ks-zoomt'); }, 700); };
    function heran(h) {
      const z = ZOOM[h.dataset.was]; if (!z || (h.dataset.was === 'sks' && !sksDa())) return false;   /* gesperrte SKS-Ecke: gleich „Quak“ */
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
    return {wrap: wr, seite, mitte: () => wr.scrollTo({left: mitte(), behavior: 'smooth'}), heran: was => { const h = inh.querySelector(`.ks-hot[data-was="${was}"]`); return h ? heran(h) : false; }, zurueck};
  }
  return {zeige, svg, W: WV};
})();
