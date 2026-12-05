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
  /* Antippbares Ding: unsichtbare große Fläche zum Treffen, Ring fürs Fernglas */
  function hot(was, box, inner, name) {
    const [x, y, w, h] = box;
    return `<g class="ks-hot" data-was="${was}" role="button" tabindex="0" aria-label="${name}">${inner}<rect class="ks-ring" x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 16}" rx="18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/></g>`;
  }
  function figur(id, x, y, sc, o = {}) {
    if (!window.FIGUREN) return '';
    try { return `<g class="ks-fig" data-fig="${id}" transform="translate(${x} ${y}) scale(${o.spiegel ? -sc : sc} ${sc})">${FIGUREN.figur(id, {blick: 'vorn', pose: 'stehen', dreh: false, ...o})}</g>`; } catch (e) { return ''; }
  }

  function svg(opt = {}) {
    const h = stunde(), nacht = h < 6 || h >= 21.5, abend = !nacht && h >= 18.5, sks = sksDa();
    const himmelO = nacht ? '#1b2a44' : abend ? '#e7b48a' : '#a9cfdc', himmelU = nacht ? '#33476a' : abend ? '#f6dcb5' : '#eef2e6';
    const fensterF = nacht ? '#22385a' : abend ? '#f2c99a' : '#cfe6ee', see = nacht ? '#203a52' : '#5f93a6', seeU = nacht ? '#152a3c' : '#3f7186';
    const g = sks ? (c => c) : grauVon, gf = grauVon;   /* g: SKS-Farben, gf: Funk und Pyro (immer grau, bis die Kataloge da sind) */
    let s = `<defs>
      <linearGradient id="ks-him" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${himmelO}"/><stop offset="1" stop-color="${himmelU}"/></linearGradient>
      <linearGradient id="ks-see" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${see}"/><stop offset="1" stop-color="${seeU}"/></linearGradient>
      <linearGradient id="ks-wand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d5ad"/><stop offset="1" stop-color="#d4b688"/></linearGradient>
      <linearGradient id="ks-wand2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9bf93"/><stop offset="1" stop-color="#bf9d6c"/></linearGradient>
      <linearGradient id="ks-holz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98551"/><stop offset="1" stop-color="#93653a"/></linearGradient>
      <radialGradient id="ks-licht" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff1b8" stop-opacity="${nacht ? .75 : .45}"/><stop offset="1" stop-color="#fff1b8" stop-opacity="0"/></radialGradient>
      <pattern id="ks-planke" width="64" height="30" patternUnits="userSpaceOnUse"><rect width="64" height="30" fill="#b07e4b"/><path d="M0 29.5H64M22 0V30" stroke="#8a5d33" stroke-width="1.4"/><path d="M4 12h12M36 20h16" stroke="#c89663" stroke-width="1.2" opacity=".7"/></pattern>
      <pattern id="ks-paneel" width="44" height="400" patternUnits="userSpaceOnUse"><path d="M0 0V400" stroke="#b9956a" stroke-width="2" opacity=".55"/><path d="M22 0V400" stroke="#f3e4c4" stroke-width="1" opacity=".35"/></pattern>
    </defs>`;

    /* ---------- Draußen: Himmel, Küste, Wolken, See ---------- */
    s += `<rect width="${W}" height="${H}" fill="url(#ks-him)"/>`;
    s += `<g class="ks-wolken" opacity="${nacht ? .25 : .9}">${[[260, 70, 1], [980, 40, .8], [1720, 64, 1.1], [2240, 30, .7]].map(([x, y, k]) => `<path d="M${x} ${y} q${18 * k} ${-22 * k} ${42 * k} ${-6 * k} q${20 * k} ${-24 * k} ${50 * k} ${-2 * k} q${26 * k} ${-8 * k} ${34 * k} ${12 * k} z" fill="#fbf7ee" opacity=".85"/>`).join('')}</g>`;
    if (nacht) s += [[120, 40], [420, 90], [640, 30], [1500, 26], [1880, 70], [2100, 48], [2330, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fffbe6"/>`).join('') + `<circle cx="2050" cy="120" r="22" fill="#f6efd2" opacity=".9"/>`;
    s += `<path d="M0 252 Q160 214 360 236 T760 226 T1180 240 T1600 222 T2050 238 T2420 226 V262 H0Z" fill="${nacht ? '#2c3d43' : '#a8bd8f'}" opacity=".75"/><path d="M1880 232 l10 -36 l10 36z M1886 214 h8" fill="${nacht ? '#3a4a4f' : '#f4efe6'}" ${L(1.2)} opacity=".8"/>`;
    s += `<rect y="258" width="${W}" height="${H - 258}" fill="url(#ks-see)"/>`;
    s += `<g class="ks-wellen" opacity=".55">${Array.from({length: 40}, (_, i) => { const x = (i * 137) % W, y = 278 + (i * 53) % 420; return `<path d="M${x} ${y} q8 -4 16 0 q8 4 16 0" fill="none" stroke="#eef6f7" stroke-width="1.6" stroke-linecap="round"/>`; }).join('')}</g>`;
    /* Wasserlinie außen am Rumpf (Bug und Heck) */
    s += `<path d="M0 540 H${W}" stroke="#eaf4f6" stroke-width="2.2" opacity=".6"/>`;

    /* ---------- Rumpf im Schnitt ---------- */
    const bugO = VORDECK(140) - 16;
    const aussen = `M128 ${R(bugO)} Q168 520 262 ${H} L2288 ${H} L2312 316 L1606 316 L1606 ${DACH} L800 ${DACH} L738 ${R(VORDECK(738) - 16)} Z`;
    s += `<path d="${aussen}" fill="#5a3a1e"/>`;
    /* Innenwand Vorschiff und Seiten: Paneele */
    const innen = `M150 ${R(bugO + 16)} Q188 520 280 ${H} L2272 ${H} L2292 330 L1620 330 L1620 ${COCKPIT} L1606 ${COCKPIT} L1606 ${DACH + 20} L812 ${DACH + 20} L756 ${R(VORDECK(756))} L150 ${R(bugO + 16)} Z`;
    s += `<path d="${innen}" fill="url(#ks-wand2)"/><path d="${innen}" fill="url(#ks-paneel)"/>`;
    /* Hauptraum heller (Licht der Lampe und der Fenster) */
    s += `<path d="M812 ${DACH + 20} H1606 V${BODEN} H756 L756 ${R(VORDECK(756))} Z" fill="url(#ks-wand)"/><path d="M812 ${DACH + 20} H1606 V${BODEN} H756 L756 ${R(VORDECK(756))} Z" fill="url(#ks-paneel)" opacity=".7"/>`;
    /* Spanten in den niedrigen Seiten */
    for (let x = 230; x < 740; x += 74) s += `<path d="M${x} ${R(VORDECK(x) + 6)} V${BODEN}" stroke="#8d6136" stroke-width="7" opacity=".28"/>`;
    for (let x = 1660; x < 2280; x += 74) s += `<path d="M${x} ${COCKPIT + 22} V${BODEN}" stroke="#8d6136" stroke-width="7" opacity=".28"/>`;

    /* ---------- Vordeck (Schnittkante) mit Bugkorb, Anker, Winde, Luk ---------- */
    let vd = 'M128 ' + R(bugO); for (let x = 140; x <= 760; x += 20) vd += ` L${x} ${R(VORDECK(x) - 16)}`; vd += ` L760 ${R(VORDECK(760))}`; for (let x = 760; x >= 150; x -= 20) vd += ` L${x} ${R(VORDECK(x))}`; vd += 'Z';
    s += `<path d="${vd}" fill="#d9c49a" ${L(2)}/>`;
    s += `<path d="M150 ${R(VORDECK(150) - 16)} L146 ${R(VORDECK(150) - 58)} L330 ${R(VORDECK(330) - 56)} L334 ${R(VORDECK(334) - 16)} M240 ${R(VORDECK(240) - 16)} V${R(VORDECK(240) - 57)}" fill="none" stroke="#8d969c" stroke-width="4" stroke-linejoin="round"/>`;
    s += `<path d="M420 ${R(VORDECK(420) - 16)} V${R(VORDECK(420) - 48)} H740 V${R(VORDECK(740) - 16)}" fill="none" stroke="#8d969c" stroke-width="3.2"/>`;
    s += `<rect x="268" y="${R(VORDECK(280) - 34)}" width="34" height="18" rx="5" fill="#3b3f44" ${L(1.4)}/><path d="M246 ${R(VORDECK(250) - 18)} q-30 30 -52 60 m-6 -8 q6 14 18 12" fill="none" stroke="#6d757b" stroke-width="5" stroke-linecap="round"/>`;
    s += `<rect x="470" y="${R(VORDECK(480) - 26)}" width="80" height="10" rx="3" fill="#cfd6db" ${L(1.4)}/><rect x="600" y="${R(VORDECK(610) - 22)}" width="30" height="6" rx="3" fill="#4a4f55"/>`;
    /* Möwe auf dem Bugkorb */
    s += `<g transform="translate(200 ${R(VORDECK(200) - 58)})"><path d="M-14 -2 q4 -14 16 -12 q12 2 12 12 q-12 4 -28 0z" fill="#fbf8f2" ${L(1.4)}/><path d="M-14 -6 l-9 3 l9 2z" fill="#e8a33d" ${L(1)}/><circle cx="-8" cy="-8" r="1.6" fill="${T}"/><path d="M2 -10 q10 -2 14 6" fill="#9aa4ab" ${L(1)}/><path d="M-2 0 v6 M4 0 v6" ${L(1.2)}/></g>`;

    /* ---------- Kajütaufbau: Dach, Fenster, Mast ---------- */
    s += `<path d="M800 ${DACH} H1606 V${DACH + 20} H812 Z" fill="#e9e1cf" ${L(2)}/><rect x="796" y="${DACH - 8}" width="814" height="9" rx="4" fill="#cfd6db" ${L(1.6)}/>`;
    for (let x = 860; x < 1600; x += 78) s += `<rect x="${x}" y="${DACH + 20}" width="20" height="13" fill="#9b6c3c" opacity=".8"/>`;
    s += `<path d="M1000 ${DACH - 8} V8" stroke="#3b3f44" stroke-width="9" stroke-linecap="round"/><circle cx="1000" cy="8" r="9" fill="#fffbe6" ${L(1.4)}/><path d="M1000 46 l-22 12 l22 12 l22 -12z" fill="#cfd6db" ${L(1.2)}/><path d="M1004 26 l52 8 l-52 14z" fill="#c0392b" ${L(1.2)}/>`;
    s += `<path d="M1140 ${DACH - 8} V40" stroke="#3b3f44" stroke-width="3"/><circle cx="1140" cy="38" r="3" fill="#3b3f44"/>`;
    /* Fenster im Aufbau (gegenüberliegende Seite, man sieht hinaus) */
    for (const [x, w] of [[880, 130], [1290, 150]]) s += `<rect x="${x}" y="150" width="${w}" height="70" rx="22" fill="${fensterF}" ${L(2.4)}/><path d="M${x + 16} 206 l34 -40 M${x + 40} 210 l20 -24" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/><path d="M${x + 6} 200 Q${x + w / 2} 188 ${x + w - 6} 198" fill="none" stroke="${nacht ? '#2c3d43' : '#a8bd8f'}" stroke-width="5" opacity=".7"/>`;
    /* Bullaugen in der Bordwand */
    for (const x of [1040, 1290]) s += `<circle cx="${x}" cy="372" r="27" fill="${see}"/><path d="M${x - 27} 368 a27 27 0 0 1 54 0z" fill="${fensterF}"/><circle cx="${x}" cy="372" r="27" fill="none" stroke="#c9a24a" stroke-width="8"/><circle cx="${x}" cy="372" r="31" fill="none" ${L(1.4)}/>`;
    /* Schnittkante Kajütboden */
    s += `<rect x="150" y="${BODEN}" width="2140" height="${H - BODEN}" fill="url(#ks-planke)" ${L(1.6)}/>`;
    /* Licht der Lampe im Hauptraum */
    s += `<g class="ks-glut"><ellipse cx="1160" cy="300" rx="420" ry="250" fill="url(#ks-licht)"/></g>`;

    /* ---------- Hauptraum (Mitte): Lernen ---------- */
    /* Bibliothek = Frei üben (Bücherregal, Lernkartei) */
    const buchF = ['#2f5f9a', '#c0392b', '#3f6b55', '#c9a24a', '#7a2b25', '#5f8a9e', '#8a5a9e'];
    let regal = `<rect x="792" y="240" width="150" height="${BODEN - 240}" fill="#7a5530" ${L(2)}/><rect x="800" y="248" width="134" height="${BODEN - 256}" fill="#5d3e22"/>`;
    for (let r = 0; r < 4; r++) { const y0 = 258 + r * 104; let x = 804;
      for (let i = 0; x < 920; i++) { const w = 13 + ((i * 7 + r * 3) % 4) * 2, hh = 70 + ((i * 5 + r) % 4) * 6, schief = (i + r) % 9 === 4;
        regal += `<rect x="${x}" y="${y0 + 84 - hh}" width="${w}" height="${hh}" rx="1.5" fill="${buchF[(i + r * 2) % 7]}" ${L(1.1)}${schief ? ` transform="rotate(8 ${x} ${y0 + 84})"` : ''}/><path d="M${x + 2} ${y0 + 92 - hh} h${w - 4}" stroke="#f3dc95" stroke-width="1.6" opacity=".7"/>`; x += w + (schief ? 8 : 1.5); }
      regal += `<rect x="796" y="${y0 + 84}" width="142" height="10" fill="#8a6a45" ${L(1.2)}/>`; }
    regal += `<rect x="820" y="${BODEN - 72}" width="70" height="48" rx="4" fill="#efe3c2" ${L(1.4)}/><path d="M828 ${BODEN - 64} h54 M828 ${BODEN - 54} h54" stroke="#c0392b" stroke-width="2"/><text x="855" y="${BODEN - 32}" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="${T}">KARTEI</text>`;
    s += hot('frei', [792, 240, 150, 450], regal + schild(867, 200, '📚 Frei üben', 150), 'Bibliothek: Frei üben');
    /* Manöverbrett */
    s += hot('manoever', [960, 250, 110, 92], `<rect x="960" y="250" width="110" height="92" rx="6" fill="#f4efe6" ${L(2)}/><path d="M976 326 h28 M990 326 v-46" stroke="#8a6a45" stroke-width="5"/><path d="M1012 318 q16 -28 44 -20" fill="none" stroke="#2f5f9a" stroke-width="3" stroke-dasharray="6 5"/><path d="M1050 292 l12 -2 l-6 12z" fill="#c0392b"/><path d="M1020 270 l10 -6 l4 10z" fill="#3f6b55"/>`
      + schild(1015, 214, '⚓ Manöver', 118), 'Manöverbrett');
    /* Knotenbrett hochkant zwischen den Bullaugen */
    const knotenStand = (opt.stand && opt.stand.knoten) || {}, KJ = window.KNOTEN;
    const KNAME = [['acht', 'Achtknoten'], ['kreuz', 'Kreuzknoten'], ['palstek', 'Palstek'], ['schot', 'Schotstek'], ['stopper', 'Stopperstek'], ['webelein', 'Webeleinstek'], ['webeleinslip', 'auf Slip'], ['rundtoern', 'Rundtörn'], ['klampe', 'Klampe']];
    let kn = `<rect x="1080" y="236" width="160" height="222" rx="8" fill="#6e4a2a" ${L(2.2)}/><rect x="1089" y="245" width="142" height="204" rx="4" fill="#5d7a8e"/>`;
    KNAME.forEach(([id, name], i) => { const c = i % 3, r = Math.floor(i / 3), x = 1092 + c * 46.5, y = 250 + r * 66;
      let bild = '';
      try { if (KJ && KJ.endbild && KJ.ANIM && KJ.ANIM[id]) bild = `<image href="${KJ.endbild(id, {stil: KJ.LAVIERT.stil, wash: KJ.LAVIERT.wash, skala: 1.5})}" x="${x + 1}" y="${y}" width="42" height="46" preserveAspectRatio="xMidYMid meet"/>`; } catch (e) {}
      if (!bild) bild = `<path d="M${x + 22} ${y + 4} V${y + 18} q-9 3 -7 13 q4 8 9 0 q3 -10 -4 -11 M${x + 24} ${y + 30} V${y + 44}" stroke="#efe3c2" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      kn += bild + `<rect x="${x + 2}" y="${y + 48}" width="40" height="11" rx="2" fill="#c9a24a"/><text x="${x + 22}" y="${y + 56.4}" text-anchor="middle" font-family="Georgia,serif" font-size="${name.length > 10 ? 6.2 : 7.2}" font-weight="700" fill="#3a2508">${name}</text>`
        + (knotenStand[id] ? `<circle cx="${x + 40}" cy="${y + 4}" r="4" fill="#e8a33d" ${L(.8)}/>` : ''); });
    s += hot('knoten', [1080, 204, 160, 254], kn + schild(1160, 200, '🪢 Knoten', 118), 'Knotenbrett');
    /* Lampe über dem Tisch (pendelt leicht) */
    s += `<g class="ks-lampe"><path d="M1160 ${DACH + 20} V146" stroke="#6b4b2e" stroke-width="2.4" stroke-dasharray="4 3"/><path d="M1146 146 h28 l6 12 h-40z" fill="#c9a24a" ${L(1.4)}/><path d="M1144 158 q16 30 32 0z" fill="#fff6cf" opacity=".95" ${L(1.4)}/><path d="M1151 180 h18 l-4 7 h-10z" fill="#c9a24a" ${L(1.2)}/></g>`;
    /* Klabauters Stange (mit Klabauter, sobald er an Bord ist) */
    s += `<path d="M1262 ${DACH + 20} V246 M1240 250 h44" stroke="#8a6a45" stroke-width="4" stroke-linecap="round"/><path d="M1276 250 v10 h14 v-10" fill="#e8d6b0" ${L(1.2)}/>`;
    if (klabDa()) s += figur('klabauter', 1256, 251, 1.55, {blick: 'seite', pose: 'sitzen'});
    /* Sitzbank an der Bordwand, Crew am Tisch, Tisch davor */
    s += `<path d="M960 470 H1370 V560 H960Z" fill="#2f5f7a" ${L(2)}/><path d="M960 470 q205 -14 410 0" fill="none" stroke="#4d7d98" stroke-width="5" opacity=".8"/><rect x="950" y="560" width="430" height="${BODEN - 560}" fill="#8a5a33" ${L(2)}/><path d="M960 600 H1370" stroke="#6b4426" stroke-width="2"/>`;
    /* Tisch mit Schrankfront davor; die Crew sitzt dahinter, die Hände liegen auf der Platte (Figuren oberhalb der Tischkante abgeschnitten) */
    s += `<rect x="1004" y="528" width="322" height="104" fill="#9b6c3c" ${L(2)}/><path d="M1012 544 H1318" stroke="#7a5530" stroke-width="2"/><rect x="1060" y="556" width="90" height="56" rx="4" fill="none" stroke="#7a5530" stroke-width="2"/><rect x="1180" y="556" width="90" height="56" rx="4" fill="none" stroke="#7a5530" stroke-width="2"/><circle cx="1105" cy="584" r="3.5" fill="#c9a24a"/><circle cx="1225" cy="584" r="3.5" fill="#c9a24a"/><path d="M1004 632 v${BODEN - 632} M1326 632 v${BODEN - 632}" stroke="#7a5530" stroke-width="7"/>`;
    s += `<rect x="990" y="514" width="350" height="16" rx="4" fill="url(#ks-holz)" ${L(2)}/>`;
    s += `<clipPath id="ks-tclip"><rect x="900" y="0" width="520" height="523"/></clipPath><g clip-path="url(#ks-tclip)">${figur('hinnerk', 1066, 600, 2.65, {pose: 'tisch'}) + figur('smilla', 1262, 584, 2.45, {pose: 'tisch'})}</g>`;
    for (const [x, c] of [[1040, '#c0392b'], [1184, '#2f5f9a'], [1300, '#efe3c2']]) s += `<path d="M${x} 498 h18 v16 h-18z" fill="${c}" ${L(1.3)}/><path d="M${x + 18} 502 q8 4 0 9" fill="none" ${L(1.3)}/><path d="M${x + 5} 494 q2 -6 0 -10 M${x + 11} 494 q2 -6 0 -10" stroke="#fff" stroke-width="1.4" opacity=".6"/>`;
    /* Hocker vorn: in die Runde setzen, startet die Hörreise */
    const rn = opt.runde || {};
    s += hot('runde', [1100, 590, 120, 100], `<ellipse cx="1160" cy="612" rx="58" ry="14" fill="#a86f3f" ${L(2)}/><path d="M1112 616 l-12 ${BODEN - 616} M1208 616 l12 ${BODEN - 616} M1140 626 l-4 ${BODEN - 626} M1180 626 l4 ${BODEN - 626}" ${L(5)}/><path d="M1106 660 h108" ${L(3)}/>`
      + schild(1160, 640, rn.nr ? `▶ Folge ${rn.nr}` : '▶ Hörreise', 128), rn.titel ? `In die Runde setzen: Folge ${rn.nr} „${rn.titel}“` : 'In die Runde setzen: Hörreise');
    /* Navigationsecke: Kartentisch mit Seekarte, Logbuch, Telefon, Barometer */
    s += hot('navi', [1390, 520, 130, 70], `<path d="M1384 570 H1530 L1524 586 H1390Z" fill="#8a6a45" ${L(2)}/><rect x="1450" y="586" width="12" height="${BODEN - 586}" fill="#6b4b2e"/><path d="M1392 568 L1520 568 L1508 548 L1404 548Z" fill="#efe6cc" ${L(1.4)}/><path d="M1414 562 q30 -10 60 -4 M1430 552 l40 12" stroke="#2f5f9a" stroke-width="1.8" fill="none"/><path d="M1480 540 l10 22 l-18 2z" fill="#888" ${L(1)}/>`
      + schild(1452, 600, '🧭 Navigation', 140), 'Kartentisch: Navigation');
    s += hot('buch', [1400, 520, 40, 26], `<rect x="1402" y="530" width="36" height="16" rx="2" fill="#7a2b25" ${L(1.3)}/><text x="1420" y="542" text-anchor="middle" font-family="Georgia,serif" font-size="9" fill="#f3dc95">LOG</text>`, 'Logbuch: Meine Prüfungen');
    s += hot('tel', [1462, 400, 52, 70], `<path d="M1488 470 q-6 20 -30 26" fill="none" stroke="#2a1608" stroke-width="2"/><rect x="1462" y="400" width="52" height="64" rx="9" fill="#c0392b" ${L(2)}/><path d="M1470 413 q18 -15 36 0" fill="none" stroke="#2a1608" stroke-width="8" stroke-linecap="round"/><circle cx="1488" cy="440" r="12" fill="#f4efe6" ${L(1.3)}/><circle cx="1488" cy="440" r="3" fill="${T}"/>`
      + schild(1488, 474, '☎️ Harms', 104), 'Telefon: Harms prüft');
    s += hot('baro', [1392, 396, 52, 52], `<circle cx="1418" cy="422" r="26" fill="#c9a24a" ${L(2)}/><circle cx="1418" cy="422" r="19" fill="#f4efe6" ${L(1)}/><path class="bnadel" d="M1418 422 l-10 -10" stroke="#c0392b" stroke-width="2.4" stroke-linecap="round" style="transform-origin:1418px 422px;transition:transform .6s"/>`, 'Barometer');
    /* Niedergang nach oben ins Cockpit */
    let tr = `<path d="M1500 ${BODEN} L1598 ${COCKPIT + 6}" stroke="#6b4426" stroke-width="10"/>`;
    for (let i = 1; i <= 5; i++) { const x = 1500 + i * 16.4, y = BODEN - i * 49.6; tr += `<rect x="${R(x - 22)}" y="${R(y)}" width="40" height="9" rx="2" fill="#b98551" ${L(1.4)}/>`; }
    tr += `<path d="M1520 ${BODEN - 120} L1600 ${COCKPIT - 40}" stroke="#c9a24a" stroke-width="4" stroke-linecap="round"/>`;
    s += hot('deck', [1490, COCKPIT - 50, 116, BODEN - COCKPIT + 50], tr + schild(1548, 316, '⬆️ An Deck', 112), 'Niedergang: an Deck');

    /* ---------- Links: Spiele und Eggs unter dem Vordeck ---------- */
    s += `<path d="M740 ${R(VORDECK(740))} V${BODEN} M756 ${R(VORDECK(756))} V${BODEN}" stroke="#7a5530" stroke-width="2"/><rect x="740" y="${R(VORDECK(748))}" width="16" height="${R(BODEN - VORDECK(748))}" fill="#9b6c3c" ${L(1.6)}/><path d="M742 ${BODEN} v-20 q6 -10 12 0 v20z" fill="#2a1608"/>`;
    s += hot('mausloch', [736, 660, 24, 30], '', 'Mauseloch');
    s += `<path d="M456 ${R(VORDECK(456))} V${BODEN}" stroke="#7a5530" stroke-width="12" opacity=".9"/>`;
    s += hot('spiele', [512, 580, 156, 110], `<path d="M512 ${BODEN} V610 Q590 572 668 610 V${BODEN}Z" fill="#8a5a33" ${L(2.2)}/><path d="M512 632 H668" ${L(1.6)}/><rect x="578" y="618" width="24" height="20" rx="3" fill="#c9a24a" ${L(1.3)}/><path d="M512 610 v80 M668 610 v80" stroke="#c9a24a" stroke-width="6"/>`
      + schild(590, 532, '🎲 Spiele', 116), 'Spielekiste');
    s += hot('buddel', [486, 404, 120, 52], `<rect x="482" y="448" width="128" height="9" fill="#8a6a45" ${L(1.2)}/><path d="M492 446 Q486 418 512 412 H572 Q592 418 588 446Z" fill="#d6ecf0" opacity=".85" ${L(1.3)}/><path d="M588 428 h14" ${L(3)}/><path d="M508 438 h62 l-7 8 h-48z" fill="#c0392b"/><path d="M538 438 v-20 l15 13z" fill="#fff" ${L(1)}/>`, 'Buddelschiff');
    s += `<path d="M700 ${BODEN} q-14 -40 4 -46 h40" fill="none"/><path d="M676 ${BODEN} q-4 -36 20 -40 h30 q18 4 14 40z" fill="#c99a63" ${L(1.6)}/><path d="M680 ${BODEN - 22} h56" stroke="#a87949" stroke-width="2"/>`;
    s += hot('katze', [670, 630, 80, 60], figur('backbord', 708, BODEN - 18, 1.4, {blick: 'seite', pose: 'liegen'}), 'Backbord');
    s += `<path d="M480 360 v12" ${L(1.6)}/><path d="M466 372 q14 -6 28 0 l6 76 q-20 10 -40 0z" fill="#3f6b55" ${L(1.6)}/><path d="M470 392 h28" stroke="#2c4d3c" stroke-width="2"/>`;
    /* SKS-Ecke im Vorschiff */
    let sk = `<path d="M232 560 Q280 548 440 552 V600 H244 Q236 584 232 560Z" fill="${g('#7f9bb0')}" ${L(2)}/><path d="M252 548 q24 -18 56 -4 q-20 14 -56 4z" fill="${g('#efe3c2')}" ${L(1.4)}/><rect x="244" y="600" width="196" height="${BODEN - 600}" fill="${g('#8a5a33')}" ${L(1.8)}/>`;
    sk += `<rect x="214" y="420" width="214" height="9" fill="${g('#8a6a45')}" ${L(1.2)}/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${226 + i * 20}" y="${370 - (i % 2) * 5}" width="17" height="${50 + (i % 2) * 5}" rx="1.5" fill="${g(buchF[i])}" ${L(1.1)}/>`).join('');
    sk += `<path d="M380 418 l18 -40 l18 40 M386 404 h24" fill="none" stroke="${g('#c9a24a')}" stroke-width="4"/><path d="M398 378 v-10" stroke="${g('#c9a24a')}" stroke-width="3"/><rect x="300" y="470" width="110" height="18" rx="9" fill="${g('#efe6cc')}" ${L(1.3)}/>`;
    s += hot('sks', [210, 340, 232, 350], sk + schild(330, 300, sks ? '🧭 SKS' : '🔒 SKS', 96, !sks), sks ? 'SKS-Ecke' : 'SKS-Ecke (gesperrt)');

    /* ---------- Rechts: Cockpit oben, darunter Spiele, Funk und Pyro, Motor ---------- */
    s += `<rect x="1606" y="${COCKPIT}" width="704" height="18" fill="#d9c49a" ${L(2)}/><path d="M1620 ${COCKPIT} V330" stroke="#5a3a1e" stroke-width="4"/>`;
    s += `<path d="M1606 316 H2312" stroke="#5a3a1e" stroke-width="5"/><path d="M1640 316 V270 H2290 V316 M1780 316 V270 M1960 316 V270 M2140 316 V270" fill="none" stroke="#8d969c" stroke-width="3.4" stroke-linejoin="round"/>`;
    s += `<path d="M1680 ${COCKPIT} V330 h46 v${COCKPIT - 330}" fill="#e9e1cf" ${L(2)}/><circle cx="1716" cy="318" r="26" fill="none" stroke="#6b4b2e" stroke-width="5"/><path d="M1716 292 v52 M1690 318 h52" stroke="#6b4b2e" stroke-width="3"/><circle cx="1716" cy="318" r="5" fill="#c9a24a"/>`;
    s += `<rect x="1850" y="${COCKPIT - 40}" width="260" height="22" rx="6" fill="#b98551" ${L(1.6)}/><path d="M1860 ${COCKPIT - 18} V${COCKPIT} M2100 ${COCKPIT - 18} V${COCKPIT}" ${L(4)}/>`;
    s += `<circle cx="2220" cy="290" r="22" fill="none" stroke="#e8662c" stroke-width="9"/><circle cx="2220" cy="290" r="22" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="10 13"/>`;
    s += `<path d="M2300 316 V150" stroke="#8a6a45" stroke-width="5"/><path class="ks-flagge" d="M2302 152 q30 -8 56 2 v38 q-26 -10 -56 -2z" fill="#1d1d1b"/><path d="M2302 165 q30 -8 56 2 v13 q-26 -10 -56 -2z" fill="#c0392b"/><path d="M2302 178 q30 -8 56 2 v13 q-26 -10 -56 -2z" fill="#e8b520"/>`;
    s += `<ellipse cx="1990" cy="340" rx="11" ry="22" fill="#2f6f8f" ${L(1.3)}/><path d="M1990 318 v-8" ${L(1.4)}/>`;
    /* Schotten unter dem Cockpit */
    for (const x of [1870, 2090]) s += `<rect x="${x}" y="${COCKPIT + 18}" width="14" height="${BODEN - COCKPIT - 18}" fill="#9b6c3c" ${L(1.4)}/>`;
    /* Spiele rechts: Angel, Kescher, Würfel, Schiffsglocke (Egg) */
    s += hot('spiele2', [1640, 450, 210, 240], `<path d="M1660 ${BODEN} L1700 440" stroke="#6b4b2e" stroke-width="5" stroke-linecap="round"/><path d="M1700 440 q30 40 20 110" fill="none" stroke="${T}" stroke-width="1"/><circle cx="1668" cy="640" r="12" fill="#c9a24a" ${L(1.3)}/>
      <path d="M1730 ${BODEN} L1770 470" stroke="#8a6a45" stroke-width="4"/><ellipse cx="1776" cy="460" rx="22" ry="14" fill="none" stroke="#6b4b2e" stroke-width="3"/><path d="M1758 460 q18 26 36 0" fill="none" stroke="#6b4b2e" stroke-width="1.2"/>
      <rect x="1780" y="630" width="64" height="60" fill="#a87949" ${L(1.6)}/><rect x="1790" y="606" width="22" height="22" rx="4" fill="#fbf8f2" ${L(1.3)}/><circle cx="1797" cy="613" r="2" fill="${T}"/><circle cx="1805" cy="621" r="2" fill="${T}"/><rect x="1816" y="612" width="18" height="18" rx="4" fill="#fbf8f2" ${L(1.3)} transform="rotate(14 1825 621)"/><circle cx="1825" cy="621" r="2" fill="${T}"/>`
      + schild(1744, 420, '🎣 Spiele', 116), 'Spiele');
    s += hot('glocke', [1810, 470, 44, 56], `<path d="M1832 462 v10" ${L(2)}/><path d="M1816 512 q0 -40 16 -40 q16 0 16 40z" fill="#c9a24a" ${L(1.8)}/><circle cx="1832" cy="516" r="4" fill="#8a6a45"/>`, 'Schiffsglocke');
    /* Funk und Pyro: grau, „Quak“, bis die Kataloge da sind */
    s += hot('funk', [1900, 470, 90, 90], `<rect x="1900" y="540" width="180" height="9" fill="${gf('#8a6a45')}" ${L(1.2)}/><rect x="1906" y="482" width="90" height="56" rx="6" fill="${gf('#3b3f44')}" ${L(2)}/><rect x="1916" y="492" width="40" height="18" fill="${gf('#9fd29a')}"/><circle cx="1976" cy="508" r="8" fill="${gf('#888888')}"/><path d="M1920 482 v-34" stroke="${gf('#3b3f44')}" stroke-width="4"/><path d="M2004 498 q10 0 10 14 v14" fill="none" stroke="${gf('#3b3f44')}" stroke-width="3"/><rect x="2006" y="522" width="16" height="16" rx="4" fill="${gf('#3b3f44')}"/>`
      + schild(1950, 430, '🔒 Funk', 96, true), 'Funk (kommt später)');
    s += hot('pyro', [1904, 590, 170, 100], `<rect x="1910" y="610" width="96" height="76" rx="6" fill="${gf('#e8662c')}" ${L(2)}/><path d="M1924 630 h68 M1924 648 h68 M1924 666 h68" stroke="#fff" stroke-width="5"/><path d="M2024 ${BODEN} v-64 l10 -10 l10 10 v64" fill="${gf('#c0392b')}" ${L(1.6)}/><path d="M2050 ${BODEN} v-52 l8 -8 l8 8 v52" fill="${gf('#c0392b')}" ${L(1.6)}/>`
      + schild(1990, 576, '🔒 Pyro', 96, true), 'Pyrotechnik (kommt später)');
    /* Motor: Tank, Batterie, Werkzeug, Außenborder am Spiegel */
    let mo = `<rect x="2120" y="600" width="78" height="90" rx="12" fill="#c0392b" ${L(2)}/><rect x="2132" y="584" width="26" height="18" rx="4" fill="#3b3f44" ${L(1.2)}/><path d="M2158 592 q20 -2 26 -30 q4 -26 60 -26" fill="none" stroke="#2a1608" stroke-width="3"/>`;
    mo += `<rect x="2210" y="640" width="58" height="50" rx="4" fill="#2a2d31" ${L(1.6)}/><rect x="2218" y="632" width="10" height="8" fill="#c0392b"/><rect x="2250" y="632" width="10" height="8" fill="#3b3f44"/>`;
    mo += `<rect x="2130" y="500" width="120" height="9" fill="#8a6a45" ${L(1.2)}/><path d="M2150 498 l14 -30 l6 4 l-12 26z" fill="#8d969c" ${L(1)}/><path d="M2190 498 v-26 h8 v26" fill="#c0392b" ${L(1)}/><circle cx="2228" cy="488" r="10" fill="none" stroke="#8d969c" stroke-width="4"/>`;
    mo += `<path d="M2312 330 h20 v10 h-20z" fill="#3b3f44"/><path d="M2326 300 h64 q12 0 12 14 v52 q0 12 -12 12 h-64z" fill="#3b3f44" ${L(2)}/><path d="M2336 314 h50" stroke="#6d757b" stroke-width="4"/><path d="M2346 378 h30 v150 h-30z" fill="#3b3f44" ${L(2)}/><path d="M2340 528 h42 v14 h-42z" fill="#2a2d31" ${L(1.6)}/><ellipse cx="2376" cy="560" rx="8" ry="26" fill="#b98b3c" ${L(1.4)}/><path d="M2326 328 L2270 300" stroke="#6d757b" stroke-width="6" stroke-linecap="round"/>`;
    s += hot('motor', [2116, 440, 290, 250], mo + schild(2200, 420, '⚙️ Motor', 112), 'Motor');

    /* Rumpf-Schnittkante obenauf (Außenhaut dick) */
    s += `<path d="M128 ${R(bugO)} Q168 520 262 ${H}" fill="none" stroke="#5a3a1e" stroke-width="14" stroke-linecap="round"/><path d="M2312 316 L2288 ${H}" stroke="#5a3a1e" stroke-width="14" stroke-linecap="round"/>`;
    return `<svg class="ks-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Kajüte als Schnitt durchs Boot">${s}</svg>`;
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
    .ks-wrap::-webkit-scrollbar{display:none}.ks-svg{display:block;height:100%;width:auto}
    .ks-hot{cursor:pointer;outline:none}.ks-ring{fill:none;stroke:#ffd27a;stroke-width:5;stroke-dasharray:14 10;opacity:0;transition:opacity .3s}
    .ks-zeig .ks-ring,.ks-hot:focus-visible .ks-ring{opacity:.95}.ks-hot:active .ks-schild{transform:translateY(2px)}
    .ks-lampe{transform-origin:1160px 120px;animation:ks-pendel 5.5s ease-in-out infinite}.ks-glut{animation:ks-glut 3.2s ease-in-out infinite}
    .ks-wellen{animation:ks-zieh 9s linear infinite}.ks-wolken{animation:ks-wolke 60s linear infinite alternate}.ks-fig{cursor:pointer}
    @keyframes ks-pendel{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}}@keyframes ks-glut{0%,100%{opacity:1}50%{opacity:.86}}
    @keyframes ks-zieh{from{transform:translateX(0)}to{transform:translateX(-32px)}}@keyframes ks-wolke{from{transform:translateX(0)}to{transform:translateX(60px)}}
    @media (prefers-reduced-motion:reduce){.ks-lampe,.ks-glut,.ks-wellen,.ks-wolken{animation:none}}
    .ks-knopf{position:absolute;z-index:5;border:0;border-radius:12px;padding:9px 12px;background:rgba(21,33,44,.8);color:#f1ead8;font:700 .82rem var(--body,inherit)}
    .ks-pf{position:absolute;top:46%;z-index:5;width:38px;height:54px;border:0;border-radius:12px;background:rgba(21,33,44,.55);color:#f1ead8;font-size:1.6rem;transition:opacity .4s}.ks-pf.l{left:6px}.ks-pf.r{right:6px}.ks-pf.weg{opacity:0;pointer-events:none}`;
  function stil() { if (document.getElementById('ks-css')) return; const s = document.createElement('style'); s.id = 'ks-css'; s.textContent = CSS; document.head.appendChild(s); }

  let merk = null;   /* Wischstellung bleibt, solange die App offen ist */
  function zeige(box, opt = {}) {
    stil();
    box.insertAdjacentHTML('beforeend', `<div class="ks-wrap">${svg(opt)}</div><button class="ks-pf l" aria-label="nach links">‹</button><button class="ks-pf r" aria-label="nach rechts">›</button>
      <button class="ks-knopf ks-fern" style="right:62px;top:calc(10px + env(safe-area-inset-top,0px))" aria-label="Fernglas: zeigt, was man antippen kann">🔭</button>`);
    const wr = box.querySelector('.ks-wrap'), sv = wr.querySelector('svg');
    const mitte = () => { const k = sv.getBoundingClientRect().width / W; return Math.max(0, 1160 * k - wr.clientWidth / 2); };
    requestAnimationFrame(() => { wr.scrollLeft = merk != null ? merk : mitte(); });
    let x0 = null, weg = merk != null; const pf = box.querySelectorAll('.ks-pf'); if (weg) pf.forEach(b => b.classList.add('weg'));
    wr.addEventListener('scroll', () => { merk = wr.scrollLeft; if (x0 == null) x0 = wr.scrollLeft; if (!weg && Math.abs(wr.scrollLeft - x0) > 12) { weg = true; pf.forEach(b => b.classList.add('weg')); } }, {passive: true});
    box.querySelector('.ks-pf.l').onclick = () => wr.scrollBy({left: -wr.clientWidth * .8, behavior: 'smooth'});
    box.querySelector('.ks-pf.r').onclick = () => wr.scrollBy({left: wr.clientWidth * .8, behavior: 'smooth'});
    box.querySelector('.ks-fern').onclick = e => { e.stopPropagation(); sv.classList.add('ks-zeig'); clearTimeout(zeige.t); zeige.t = setTimeout(() => sv.classList.remove('ks-zeig'), 2600); };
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
