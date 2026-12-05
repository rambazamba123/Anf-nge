/* ==========================================================================
   Skipper – Wasser auf der Grafikkarte (v5.93, Aufträge A106–A110)
   Nutzer 05.12.2026: „Gib dir nochmal mehr Mühe, den Glasplattenstil richtig herauszubekommen … Die Wellen müssen wir nochmal
   überarbeiten. Können wir machen, dass das Boot in den Wellen schaukelt … Das ist unsere Grundlage für die weiteren Animationen.“
   So funktioniert es (Methoden aus der Recherche, Quellen im Bericht v5.93):
   - Ein Bild-Shader (WebGL) malt Wasser und Himmel hinter die Raum-Bühne. Für jeden Bildpunkt wird der Sehstrahl der Kamera von
     raum.js mit der Wasserfläche geschnitten (dieselbe Kamera wie P() in raum.js, darum passt alles aufeinander).
   - Wellen: sechs Sinuswellen je Seegang, die längeren mit spitzeren Kämmen (Summe von Sinuswellen wie bei Gerstner-Wellen, nur ohne
     Querbewegung). Dieselbe Rechnung läuft in JavaScript (hoehe, lage): Das Boot hebt, nickt und rollt mit den langen Wellen.
   - Licht: Himmel spiegelt sich je nach Blickwinkel (Fresnel), Sonne oder Mond als Glanz, dazu ein Glitzerpfad aus vielen kleinen
     „Spiegelchen“ (jede Zelle hat eine eigene Neigung). Er liegt immer nur auf dem Wasser (A107) und zeigt zur Sonne bzw. zum Mond.
   - Stile: Glasplatten (weiche Stufen wie hintereinander stehende Glasscheiben, Dunst in Stufen, Lichtpunkte), Feder laviert
     (Lasur, nasse Ränder, Tuschestriche auf den Kämmen), Aquarell, Kinderbuch (flache Farben, Bogenreihen), Natürlich.
   - Tageszeit (Morgen, Tag, Abend, Nacht) und Wetter (Klar, Diesig, Nebel, Regen) sind frei kombinierbar.
   - Zahlen bleiben klein: Wellen-Phasen und Rauschen rechnet JavaScript relativ zur Kamera vor (sonst würde das Bild nach langer
     Fahrt grob). Ohne WebGL zeichnet raum.js das Wasser wie bisher als SVG.
   WASSERGL.neu(canvas) → {zeichne(K, o, t), ok(), weg()} oder null · WASSERGL.hoehe(see, x, y, t) · WASSERGL.lage(see, b, t)
   ========================================================================== */
(() => {
'use strict';
if (window.WASSERGL) return;

/* ---------- Wellen (gemeinsam für Shader und Schaukeln) ---------- */
/* Je Welle: Richtung x, y (Laufrichtung), Länge L (Welt-Einheiten; das Boot ist 100 lang, also 1 Einheit ≈ 8 cm), Höhe A, Form (2 = spitzer Kamm) */
const G = 122.6, TEMPO = .55, PHASE = [0, 1.7, 4.1, 2.6, 5.3, .9];
const SEEGANG = [
  [[.28, 1, 260, .28, 2], [-.55, 1, 110, .12, 1], [.9, .45, 46, .05, 1], [-.2, 1, 23, .025, 1], [.7, -.7, 13, .012, 1], [-.85, .5, 9, .008, 1]],
  [[.28, 1, 300, 1.5, 2], [-.45, 1, 150, .7, 2], [.85, .6, 72, .3, 1], [-.15, 1, 36, .14, 1], [.7, -.4, 19, .07, 1], [-.9, .35, 11, .035, 1]],
  [[.25, 1, 340, 4.6, 2], [-.4, 1, 170, 2.3, 2], [.8, .6, 82, 1, 2], [-.2, 1, 40, .45, 1], [.65, -.45, 21, .2, 1], [-.9, .4, 12, .09, 1]],   /* v5.95 (A121): mittel und rau deutlich höher */
  [[.22, 1, 420, 11, 2], [-.35, 1, 200, 5.8, 2], [.75, .65, 96, 2.6, 2], [-.15, 1, 46, 1.1, 2], [.6, -.5, 24, .45, 1], [-.9, .4, 13, .2, 1]]
].map(liste => liste.map(([dx, dy, L, A, q], i) => { const l = Math.hypot(dx, dy), k = 2 * Math.PI / L; return {dx: dx / l, dy: dy / l, L, k, A, q, w: Math.sqrt(G * k) * TEMPO, ph: PHASE[i]}; }));
const SEE = ['Spiegelglatt', 'Leicht', 'Mittel', 'Rau'];
const seeNr = v => Math.max(0, Math.min(3, v | 0));
function hoehe(see, x, y, t, minL = 0) {
  let h = 0;
  for (const w of SEEGANG[seeNr(see)]) { if (w.L < minL) continue; const th = w.k * (w.dx * x + w.dy * y) - w.w * t + w.ph, sn = Math.sin(th), s01 = .5 + .5 * sn; h += w.A * (w.q === 2 ? 2 * s01 * s01 - .75 : sn); }
  return h;
}
/* Lage des Boots in den Wellen: Heben (hub), Nicken (nick = Höhe am Bug) und Rollen (roll = Höhe an Steuerbord), nur die langen Wellen */
function lage(see, b, t) {
  const c = Math.cos(b.kurs), s = Math.sin(b.kurs), at = (u, v) => hoehe(see, b.x + u * c - v * s, b.y + u * s + v * c, t, 55);
  const bug = at(0, -45), heck = at(0, 45), sb = at(17, 0), bb = at(-17, 0), mi = at(0, 0);
  return {hub: (bug + heck + sb + bb + mi) / 5, nick: (bug - heck) / 2 * 50 / 45 * 1.2, roll: (sb - bb) / 2 * 19 / 17 * 1.3};
}

/* ---------- Tageszeit und Wetter ---------- */
const ZEIT = {morgen: 'Morgen', tag: 'Tag', abend: 'Abend', nacht: 'Nacht'};
const WETTER = {klar: 'Klar', dunst: 'Diesig', nebel: 'Nebel', regen: 'Regen'};
const STIL = {scheiben: 'Glasscheiben', comic: 'Glas-Comic', baender: 'Glasbänder', natur: 'Realistisch'};
/* Farben je Tageszeit; sonne: x = Lage auf dem Bildschirm (Anteil der Breite), hoch = Pixel über dem Horizont, i = Stärke */
const PAL = {
  tag: {deep: '#1d5873', mid: '#3f8aa3', light: '#a3d2d3', skyT: '#7fb3d3', skyH: '#eae4d0', sun: '#fff4d6', fog: '#e3ece6', coast: '#8fa978', foam: '#f7f8f2', ink: '#1f4256', sonne: {x: -.05, hoch: 520, i: .6}},
  morgen: {deep: '#2b506b', mid: '#6f8fa3', light: '#dcc6bd', skyT: '#9fb2d2', skyH: '#f7d6bb', sun: '#ffcf9a', fog: '#f2dfd2', coast: '#9a978c', foam: '#fbf1e6', ink: '#2c3e52', sonne: {x: .24, hoch: 95, i: 1.1}},
  abend: {deep: '#24365a', mid: '#6a5d7c', light: '#eaa877', skyT: '#46578f', skyH: '#f6ae70', sun: '#ffb35e', fog: '#eab08a', coast: '#6f6478', foam: '#fde6cf', ink: '#2a2440', sonne: {x: -.2, hoch: 62, i: 1.3}},
  nacht: {deep: '#071328', mid: '#10264a', light: '#2e4f78', skyT: '#040a1a', skyH: '#1b2c4f', sun: '#e6eefc', fog: '#1a2a4a', coast: '#121a2e', foam: '#9fb2cf', ink: '#050c1a', sonne: {x: .16, hoch: 170, i: 1}}
};
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const mixA = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
/* Stil-Werte: Glitzer (Kegel, Zellgröße in Bildpunkten, Radius, Stärke), Glanzschärfe, Wellen-Relief, Auflösung */
const STILW = {
  natur: {nr: 0, gl: [.9993, 3.2, .32, 1.5], pw: 160, ns: 2.4, q: .62, korn: .04, minL: 0, spm: .55, boegen: 0},
  scheiben: {nr: 1, gl: [.9975, 9, .46, 1], pw: 50, ns: 2.6, q: .55, korn: .09, minL: 60, spm: 0, boegen: .4},
  comic: {nr: 2, gl: [.998, 7, .32, 1.2], pw: 80, ns: 2.2, q: .6, korn: .06, minL: 80, spm: 0, boegen: .5},
  baender: {nr: 3, gl: [.998, 6, .34, 1.1], pw: 60, ns: 2.4, q: .55, korn: .08, minL: 60, spm: 0, boegen: .3}
};

/* ---------- Shader ---------- */
const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes; uniform vec4 uMap; uniform vec4 uCam; uniform vec3 uFwd; uniform vec3 uRight; uniform vec3 uDown; uniform vec3 uEye;
uniform vec4 uW[6]; uniform vec4 uP[6]; uniform float uT; uniform vec3 uSun; uniform vec3 uSunC; uniform vec4 uLi; uniform vec4 uGl;
uniform vec3 uDeep; uniform vec3 uMid; uniform vec3 uLight; uniform vec3 uFoam; uniform vec3 uSkyT; uniform vec3 uSkyH; uniform vec3 uFogC; uniform vec3 uCoast; uniform vec3 uInk;
uniform vec4 uFog; uniform vec4 uMisc; uniform vec4 uMisc2; uniform vec2 uOff;
uniform vec4 uL[4]; uniform vec3 uLC[4]; uniform vec4 uK2; uniform vec4 uK3;
float ss(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }
float h21(vec2 c){ c = mod(c, 4096.); return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 x, float per){ vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  float a = h21(mod(i, per)), b = h21(mod(i + vec2(1., 0.), per)), c = h21(mod(i + vec2(0., 1.), per)), d = h21(mod(i + vec2(1., 1.), per));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
/* fbm mit Grundfrequenz 1/256 Welt-Einheiten, wiederholt sich alle 4096 Einheiten (passt zu uOff) */
float fbm(vec2 q){ float s = 0., a = .5, per = 16.; for (int i = 0; i < 4; i++){ s += a * noise(q, per); q = q * 2. + vec2(3.1, 1.7); per *= 2.; a *= .5; } return s / .9375; }
/* fbm mit frei wählbarer Periode (in Zellen der ersten Stufe), drei Stufen */
float fbmP(vec2 q, float per){ float s = 0., a = .5; for (int i = 0; i < 3; i++){ s += a * noise(q, per); q = q * 2. + vec2(3.1, 1.7); per *= 2.; a *= .5; } return s / .875; }
/* Weiße Wellenbögen wie im alten 2D: kurze Bögen auf einem Raster von 64 Einheiten, blinken langsam auf und ab */
float boegen(vec2 qw, float fp){
  vec2 q = (qw + vec2(0., -uT * 4.)) / 64., c = floor(q), f = fract(q), cc = mod(c, 64.);
  float r = h21(cc), an = step(r, uK3.w);
  vec2 o = vec2(h21(cc + 3.), h21(cc + 7.)) * .5 + .25, d = (f - o) * 64.;
  float R = 5. + r * 8., dd = abs(length(d + vec2(0., R * .6)) - R), lw = fp * 1.1 + .55;
  float tw = .5 + .5 * sin(uT * 1.3 + r * 20.);
  return an * ss(lw, lw * .3, dd) * step(d.y + R * .6, -R * .45) * tw;
}
float noiseS(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(h21(vec2(i, 7.)), h21(vec2(i + 1., 7.)), f); }
vec3 himmelFarbe(vec3 d){
  float el = max(d.z, 0.);
  vec3 c = mix(uSkyH, uSkyT, ss(0., .45, el));
  float s = max(dot(d, uSun), 0.);
  float k2 = uK2.x * uK2.x;
  c += uSunC * (exp(-(1. - s) / (k2 * .012)) * .2 + exp(-(1. - s) / (k2 * .0016)) * .4) * uLi.x;
  return c;
}
vec3 himmel(vec3 d, vec2 vb){
  vec3 c = himmelFarbe(d);
  if (uMisc.x > .5) { float t = clamp((uFog.z - vb.y) / max(uFog.z, 1.), 0., 1.); c = mix(uSkyH, uSkyT, floor(t * 4. + .3) / 4.);   /* Comic: Himmel in Stufen, Sonne mit flachem Hof */
    float s0 = dot(d, uSun); c = mix(c, mix(c, uSunC, .35), step(cos(uK2.w * 2.6), s0) * uLi.x); }
  float s = dot(d, uSun);
  float r = uK2.w;
  c = mix(c, uSunC * 1.08, ss(cos(r * 1.15), cos(r * .85), s) * min(1., uLi.x * 1.2));
  /* Sterne (nur nachts) */
  if (uMisc2.y > .5) { vec2 cc = floor(vb / 2.6); float h = h21(cc + 13.); float tw = .6 + .4 * sin(uT * (1. + h * 3.) + h * 40.);
    c += vec3(.85, .9, 1.) * step(.9935, h) * tw * ss(uFog.z - 8., uFog.z - 70., vb.y); }
  /* Wolkenstreifen */
  float n = fbm(vec2(vb.x * .02 + uT * .06, vb.y * .09));
  float wo = (uMisc.x > .5 ? ss(.6, .615, n) : ss(.58, .85, n)) * ss(uFog.z, uFog.z - 60., vb.y) * ss(uFog.z - 420., uFog.z - 150., vb.y);
  c = mix(c, mix(uSkyH, uSunC, .35) * 1.04, wo * .45 * (1. - uMisc2.w * .6));
  /* Küste am Horizont */
  if (uFog.w > 0.) { float x = vb.x / uMisc2.z;
    float kh = (7. + 15. * noiseS(x * .013 + 3.) + 6. * noiseS(x * .06 + 9.) + 2.5 * noiseS(x * .3)) * uMisc2.z;
    float k = ss(uFog.z - kh - 1.2, uFog.z - kh + .6, vb.y) * step(vb.y, uFog.z + 2.);
    vec3 kc = mix(uCoast, uFogC, min(1., .38 + .3 * uFog.x * 1500.));
    c = mix(c, kc, k * uFog.w); }
  return mix(c, uFogC, ss(uFog.z - 90., uFog.z, vb.y) * .35);
}
float glitzer(vec2 p, vec3 rd, vec3 N, float fp, vec3 L, float kegel, out vec3 Nf){
  float g = exp2(clamp(ceil(log2(fp * uGl.y)), -3., 7.));
  vec2 q = (p + uOff) / g, c = floor(q), f = fract(q) - .5, cc = mod(c, 4096. / g);
  float r1 = h21(cc), r2 = h21(cc + 37.), r3 = h21(cc + 71.);
  Nf = normalize(N + vec3((vec2(r1, r2) - .5) * 2. * uLi.z, 0.));
  float on = ss(kegel, 1., dot(reflect(rd, Nf), L));
  float tw = .5 + .5 * sin(uT * (2.5 + r3 * 5.) + r1 * 6.283);
  float d = length(f - (vec2(r3, r1) - .5) * .35);
  return on * tw * tw * ss(uGl.z, uGl.z * .15, d);
}
vec3 wasser(vec2 p, vec3 rd, float dist, vec2 vb){
  float h = 0., hL = 0.; vec2 g = vec2(0.), gL = vec2(0.);
  for (int i = 0; i < 6; i++){ vec4 w = uW[i], q = uP[i];
    float th = w.z * dot(w.xy, p) + q.x, sn = sin(th), cs = cos(th), s01 = .5 + .5 * sn, an = step(w.z, uK3.x), hw = w.w * mix(sn, 2. * s01 * s01 - .75, q.y);
    vec2 gw = w.w * mix(cs, 2. * s01 * cs, q.y) * w.z * w.xy;
    h += hw; hL += an * hw; g += an * gw; gL += an * gw; }
  float A = max(uMisc2.x, .001), hn = h / A, fp = dist / uCam.z;
  vec3 N = normalize(vec3(-g * uMisc.z, 1.)), V = -rd;
  float ndv = max(dot(N, V), 0.), F = .02 + .98 * pow(1. - ndv, 5.);
  vec3 R = reflect(rd, N); R.z = abs(R.z);
  vec3 refl = himmelFarbe(R);
  float tief = clamp(.5 + .45 * hn, 0., 1.);
  vec3 body = mix(uDeep, uMid, tief * .8 + .2 * (1. - ndv));
  body = mix(body, uLight, ss(.62, 1., tief) * .3);
  vec3 col = mix(body, refl, clamp(F * 1.25, 0., .85));
  float sp = pow(max(dot(R, uSun), 0.), uLi.w) * uLi.x * uK3.y;
  vec3 Nf; float gl = glitzer(p, rd, N, fp, uSun, uGl.x, Nf) * uGl.w * uLi.x;
  /* Glitzerpfad: nur in einer Bahn unter Sonne bzw. Mond (Abweichung im Seitenwinkel klein), mittags breit */
  vec2 rh = normalize(R.xy + vec2(1e-5)), lh = normalize(uSun.xy + vec2(1e-5)); float daz = atan(rh.x * lh.y - rh.y * lh.x, dot(rh, lh)), env = exp(-daz * daz / (uK3.z * uK3.z));
  gl *= env; sp *= mix(1., env, .7);
  /* Lichter an Bord und an der Mole spiegeln sich (nachts) */
  vec3 lich = vec3(0.); vec3 Rf = reflect(rd, Nf);
  for (int i = 0; i < 4; i++){ if (uL[i].w > 0.) { vec3 Ld = normalize(uL[i].xyz - vec3(p, 0.));
      lich += uLC[i] * uL[i].w * (pow(max(dot(R, Ld), 0.), uK2.y) * .5 + ss(uK2.z, 1., dot(Rf, Ld)) * 1.4); } }
  /* Schaumkronen */
  vec2 qn = (p + uOff) / 8.;
  float fm = ss(uMisc.y, uMisc.y + .2, hn + (noise(qn, 512.) - .5) * .4) * ss(.42, .62, noise(qn * 2. + 9., 1024.)) * ss(.3, .55, noise(qn * .5 + 3., 256.));
  /* Regenringe */
  float rg = 0.;
  if (uMisc.w > 0.) { vec2 q = (p + uOff) / 8., c = floor(q), f = fract(q) - .5, cc = mod(c, 512.); float r = h21(cc), ph = fract(uT * .9 + r);
    float d = length(f - (vec2(h21(cc + 5.), h21(cc + 9.)) - .5) * .5); rg = ss(.06, 0., abs(d - ph * .45)) * (1. - ph) * uMisc.w; }
  float st = uMisc.x; vec2 qw = p + uOff, qs = qw;
  float hnL = hL / A, gh = length(g) / A * fp + .0008;
  if (st < .5) {                      /* Realistisch (zum Vergleich) */
    col += uSunC * (sp * .7 + gl);
  } else {
    /* v5.94 (A112, A113, Nutzer 05.12.2026: „zu realistisch … ruhig comichafter oder unnatürlicher … wie das alte 2D“):
       Comic-Wasser ohne Spiegelung und Glanz: flache Farben, weiche oder klare Kanten, weiße Wellenbögen, Lichtpunkte nur in der Bahn unter Sonne oder Mond */
    vec3 grund = mix(uDeep, uMid, .55);
    if (st < 1.5) {                   /* Glasscheiben: drei Scheiben ziehen verschieden schnell, jede mit hellem Rand und Schatten darunter */
      col = grund;
      for (int i = 0; i < 3; i++) { float fi = float(i), sc = 512. / exp2(fi), per = 4096. / sc;
        vec2 q = (qs + vec2(fi * 37., -uT * (5. + fi * 4.))) / sc;
        float n = fbmP(q, per), th = .53 - fi * .025 + hnL * .07, e = fp / sc * 1.6 + .005;
        float m = ss(th - e, th + e, n), schatten = ss(th - e * 3., th + e * 3., fbmP(q - vec2(0., 7. / sc), per)) * (1. - m);
        col = mix(col, col * .8, schatten * .55);
        col = mix(col, mix(uMid, uLight, .3 + fi * .28), m * (.55 + fi * .12));
        col += uLight * (1. - ss(0., e * 2.5 + .01, abs(n - th))) * m * .14; }
    } else if (st < 2.5) {            /* Comic: drei flache Töne aus den langen Wellen, Tuschelinie an der Kante, weiße Kämme */
      float ew = length(gL) / A * fp * 1.3 + .004;
      vec3 base = mix(uDeep, uMid, ss(-.1 - ew, -.1 + ew, hnL));
      base = mix(base, mix(uMid, uLight, .55), ss(.38 - ew, .38 + ew, hnL));
      base = mix(base, uInk, (1. - ss(0., ew * 1.2, abs(hnL - .38))) * .5);
      col = mix(base, vec3(1.), ss(.66 - ew, .66 + ew, hnL) * (1. - ss(.76 - ew, .76 + ew, hnL)) * .75);
    } else {                          /* Glasbänder: quer liegende Bänder in drei Tönen, langsam ziehend, mit hellem Rand */
      float y = qs.y - uT * 7. + sin(qs.x / 64. + uT * .3) * 6. + hL * 2.5, bi = floor(y / 64.), bf = fract(y / 64.), ew = fp / 64. * 1.5 + .02;
      float ton = h21(vec2(mod(bi, 64.), 3.));
      vec3 bc = ton < .33 ? mix(uMid, uLight, .22) : ton < .66 ? mix(uMid, uLight, .52) : mix(uDeep, uMid, .7);
      col = mix(grund, bc, .8 * ss(0., ew, bf) * ss(0., ew, 1. - bf));
      col += uLight * (1. - ss(0., ew * 2., bf)) * .16;
    }
    col = mix(col, vec3(1.), boegen(qs, fp) * .8);
    col += uSunC * gl * 1.05;
  }
  col = mix(col, uFoam, fm * .9);
  col = mix(col, uLight * 1.1, rg * .35);
  col += lich;
  /* Dunst nach Entfernung; im Comic in Stufen wie hintereinander stehende Scheiben */
  float fogF = 1. - exp(-max(dist - uFog.y, 0.) * uFog.x);
  if (st > .5) fogF = (floor(fogF * 5.) + ss(.7, 1., fract(fogF * 5.))) / 5.;
  return mix(col, uFogC, fogF);
}
void main(){
  vec2 css = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uMap.w;
  vec2 vb = (css - uMap.yz) / uMap.x;
  vec2 o = vec2(vb.x - uCam.x * .5, vb.y - uCam.y);
  vec3 rd = normalize(uFwd + uRight * (o.x / uCam.z) + uDown * (o.y / uCam.z));
  vec3 col;
  if (rd.z > -.00012) col = himmel(rd, vb);
  else {
    float tt = -uEye.z / rd.z;
    col = wasser(uEye.xy + rd.xy * tt, rd, tt, vb);
    if (uFog.w > 0.) col = mix(col, himmel(rd, vb), ss(uFog.z + 2.5, uFog.z, vb.y) * .7);
  }
  /* Glasplatten: leichter Glanz auf der vordersten Scheibe */
  if (uMisc.x > .5) col += vec3(1., .98, .9) * .03 * ss(.35, 0., abs((vb.x * .7 + vb.y * .3) / uCam.x - .55));
  gl_FragColor = vec4(clamp(col, 0., 1.), 1.);
}`;

function neu(canvas) {
  let gl = null;
  try { gl = canvas.getContext('webgl', {antialias: false, alpha: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'low-power'}) || canvas.getContext('experimental-webgl'); } catch (e) { gl = null; }
  if (!gl) return null;
  const sh = (typ, src) => { const s = gl.createShader(typ); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn('Wasser-Shader:', gl.getShaderInfoLog(s)); return null; } return s; };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS); if (!vs || !fs) return null;
  const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('Wasser-Programm:', gl.getProgramInfoLog(pr)); return null; }
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aLoc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['uRes', 'uMap', 'uCam', 'uFwd', 'uRight', 'uDown', 'uEye', 'uW', 'uP', 'uT', 'uSun', 'uSunC', 'uLi', 'uGl', 'uDeep', 'uMid', 'uLight', 'uFoam', 'uSkyT', 'uSkyH', 'uFogC', 'uCoast', 'uInk', 'uFog', 'uMisc', 'uMisc2', 'uOff', 'uL', 'uLC', 'uK2', 'uK3']
    .forEach(n => { U[n] = gl.getUniformLocation(pr, n) || gl.getUniformLocation(pr, n + '[0]'); });
  let kaputt = false, pw = 0, ph = 0;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); kaputt = true; });
  const v3 = (n, a) => gl.uniform3f(U[n], a[0], a[1], a[2]);
  function zeichne(K, o, t) {
    if (kaputt) return false;
    const cw = canvas.clientWidth || K.W, ch = canvas.clientHeight || K.H, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const SW = STILW[o.stil] || STILW.scheiben, q = (o.leicht ? .62 : 1) * SW.q * dpr, w = Math.max(32, Math.round(cw * q)), h = Math.max(32, Math.round(ch * q));
    if (w !== pw || h !== ph) { canvas.width = pw = w; canvas.height = ph = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(U.uRes, w, h);
    const sc = Math.max(cw / K.W, ch / K.H); gl.uniform4f(U.uMap, sc, (cw - K.W * sc) / 2, (ch - K.H * sc) / 2, w / cw);
    /* Kamera: dieselbe wie P() in raum.js; o.e ersetzt die Neigung (Seitenansicht mit Horizont) */
    const e = o.e != null ? o.e : K.e, c = Math.cos(K.yaw), s = Math.sin(K.yaw), se = Math.sin(e), ce = Math.cos(e), f = K.s * K.D;
    gl.uniform4f(U.uCam, K.W, K.cy, f, 0);
    v3('uFwd', [-ce * s, -ce * c, -se]); v3('uRight', [c, -s, 0]); v3('uDown', [s * se, c * se, -ce]); v3('uEye', [K.D * ce * s, K.D * ce * c, K.D * se]);
    const horY = K.cy - f * Math.tan(e), horizont = horY > -20 && e < 1.2;
    /* Wellen: Phasen relativ zur Kamera vorrechnen */
    const see = seeNr(o.see != null ? o.see : 1), WL = SEEGANG[see], Wv = [], Pv = []; let Asum = 0;
    for (const wv of WL) { const ph2 = (wv.k * (wv.dx * K.x + wv.dy * K.y) - wv.w * t + wv.ph) % (2 * Math.PI); Wv.push(wv.dx, wv.dy, wv.k, wv.A); Pv.push(ph2, wv.q === 2 ? 1 : 0, 0, 0); Asum += wv.A; }
    gl.uniform4fv(U.uW, Wv); gl.uniform4fv(U.uP, Pv);
    gl.uniform1f(U.uT, t % 3600);
    gl.uniform2f(U.uOff, ((K.x % 4096) + 4096) % 4096, ((K.y % 4096) + 4096) % 4096);
    /* Farben aus Tageszeit und Wetter */
    const zeit = PAL[o.zeit] ? o.zeit : 'tag', wet = WETTER[o.wetter] ? o.wetter : 'klar', Pz = PAL[zeit], nacht = zeit === 'nacht';
    let P = {}; for (const k of ['deep', 'mid', 'light', 'skyT', 'skyH', 'sun', 'fog', 'coast', 'foam', 'ink']) P[k] = hex(Pz[k]);
    let sunI = Pz.sonne.i, dens = .00022, glw = 1;
    if (wet === 'dunst') { const d = hex(nacht ? '#2a3858' : '#f1ece0'); P.fog = mixA(P.fog, d, .4); P.skyH = mixA(P.skyH, P.fog, .5); P.skyT = mixA(P.skyT, P.fog, .3); sunI *= .6; dens *= 4; glw = .6; }
    if (wet === 'nebel') { const d = hex(nacht ? '#2b3651' : '#dfe3df'); P.fog = d; for (const k of ['deep', 'mid', 'light', 'skyT', 'skyH', 'coast']) P[k] = mixA(P[k], d, .45); sunI *= .15; dens *= 16; glw = .2; }
    if (wet === 'regen') { const d = hex(nacht ? '#1d2636' : '#6f7d84'); for (const k of ['deep', 'mid', 'light', 'skyT', 'skyH', 'coast']) P[k] = mixA(P[k], d, .38); P.fog = mixA(P.fog, d, .5); sunI *= .1; dens *= 3; glw = .15; }
    v3('uDeep', P.deep); v3('uMid', P.mid); v3('uLight', P.light); v3('uFoam', P.foam); v3('uSkyT', P.skyT); v3('uSkyH', P.skyH); v3('uFogC', P.fog); v3('uCoast', P.coast); v3('uInk', P.ink); v3('uSunC', P.sun);
    /* Sonne/Mond: mit Horizont am Himmel über dem Wasser, sonst so gestellt, dass der Glitzerpfad im Bild liegt */
    let el, az;
    if (horizont) { el = Math.atan(Pz.sonne.hoch / f); az = Math.atan(Pz.sonne.x * K.W / f); }
    else { el = Math.max(.05, e - .03 - (zeit === 'tag' ? -.06 : 0)); az = Pz.sonne.x * K.W * .6 / (Math.max(.2, ce) * f); }
    const fx = -s, fy = -c, rx = c, ry = -s, hx = fx * Math.cos(az) + rx * Math.sin(az), hy = fy * Math.cos(az) + ry * Math.sin(az);
    v3('uSun', [hx * Math.cos(el), hy * Math.cos(el), Math.sin(el)]);
    /* Bildwinkel: In den Seitenansichten ist das Bild ein Tele (schmaler Winkel). Damit Glanz und Glitzerpfad gleich breit aussehen,
       werden Neigungen und Glanzschärfe auf den Bildwinkel umgerechnet (kb = 1 in der Ansicht von oben). */
    const kb = Math.max(.06, Math.min(1, (K.H / 2) / f / .23)), slope = (.045 + see * .028) * kb;
    gl.uniform4f(U.uLi, sunI, kb, slope * (nacht ? .8 : 1), SW.pw / (kb * kb));
    gl.uniform4f(U.uGl, 1 - (1 - SW.gl[0]) * kb * kb, SW.gl[1] * (nacht ? .8 : 1), SW.gl[2], SW.gl[3] * glw);
    gl.uniform4f(U.uK2, kb, 90 / (kb * kb), 1 - .015 * kb * kb, (nacht ? 15 : 19) / f);
    /* Breite der Glitzerbahn als Anteil der halben Bildbreite (Seitenwinkel), damit sie in jeder Ansicht gleich breit wirkt */
    const halbAz = (K.W / 2) / (f * Math.max(ce, .2));
    gl.uniform4f(U.uK3, SW.minL ? 2 * Math.PI / SW.minL : 99, SW.spm, (zeit === 'tag' ? 6 : nacht ? .32 : .42) * halbAz * (1 + see * .25), SW.boegen * [.35, 1, 1.3, 1.6][see]);
    gl.uniform4f(U.uFog, dens, K.D * (horizont ? .95 : .9), horY, horizont && o.kueste !== false ? 1 : 0);
    gl.uniform4f(U.uMisc, SW.nr, [9, 9, .85, .6][see], SW.ns * kb, wet === 'regen' ? 1 : 0);
    gl.uniform4f(U.uMisc2, Asum, nacht && wet === 'klar' ? 1 : 0, Math.max(.6, Math.min(2.5, K.s / 2.7)), nacht ? 1 : 0);
    /* Lichter (nur nachts): Welt → relativ zur Kamera */
    const Lv = new Float32Array(16), Lc = new Float32Array(12);
    (nacht ? (o.lichter || []) : []).slice(0, 4).forEach((l, i) => { Lv.set([l.x - K.x, l.y - K.y, l.z, l.i || 1], i * 4); Lc.set(hex(l.farbe || '#fff3c4'), i * 3); });
    gl.uniform4fv(U.uL, Lv); gl.uniform3fv(U.uLC, Lc);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  }
  return {
    zeichne, ok: () => !kaputt,
    weg() { kaputt = true; try { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) {} }
  };
}

/* Papierkorn einmal erzeugen (statisch, kostet nichts beim Abspielen) */
let kornUrl = null;
function korn() {
  if (kornUrl) return kornUrl;
  try { const c = document.createElement('canvas'); c.width = c.height = 160; const x = c.getContext('2d'), d = x.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) { const v = 200 + Math.random() * 55; d.data[i] = v; d.data[i + 1] = v * .96; d.data[i + 2] = v * .88; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); kornUrl = c.toDataURL(); } catch (e) { kornUrl = ''; }
  return kornUrl;
}

window.WASSERGL = {neu, hoehe, lage, korn, SEE, ZEIT, WETTER, STIL, STILW, PAL};
})();
