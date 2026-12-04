# Fehlerkatalog: was schon einmal schiefging

> Nutzer 09.11.2026: „Merke dir das so vor, dass du die gleichen Fehler nächstes Mal selbst findest.“
> Claude geht diesen Katalog **vor jedem Bericht** durch (R17 in `CLAUDE.md`): Teil A, bevor eine Folge abgegeben wird, Teil B bis E, wenn Player, Animationen oder Code geändert wurden.
> Jeder neue Fehler, den der Nutzer findet, kommt hier hinein: was passiert ist, woran man es erkennt, wie man es prüft. Was sich automatisch prüfen lässt, kommt in ein Werkzeug (⚙), sonst ist es ein Handgriff (✋).

## Werkzeuge
- ⚙ `node tools/podcast-pruefen.js <folge>`: Skripte (HR38 Funkwörter, HR44 Nachdenkfragen, HR46 Dichte, Logbuch, Länge). Läuft im pre-commit.
- ⚙ `node tools/logik-pruefen.js`: Figur nicht an Bord, „Morgen wieder“, fast doppelte Sätze, Spruch ohne Anlass. Läuft im pre-commit.
- ⚙ `node tools/karte-pruefen.js` (`--tabelle` für Strecken und Fahrzeiten): Orte, Routen und Meilen der Folgen gegen die Reisekarte (HR51). Läuft im pre-commit.
- ⚙ `node tools/lektorat.js <folge> [--bilder]` (v5.70, HR61): Paket für den unabhängigen Lektor (Unteragent mit `podcast/lektorat-auftrag.md`); `--anim <id>` für eine Animation, `--mechanik` im pre-commit. **Vor jedem Bericht über neue oder geänderte Folgen und Animationen.** Befunde in `docs/lektorat/<folge>.md`.
- ⚙ `node tools/dichte-messer.js [datei]` (v5.66): Sprechzeit, neue Fragen mit Lernlast, Redeanteile, Vortrags-Ketten, Aufzählungen, lange Zeilen. Gibt nur Hinweise (HR56); vor jedem Abgeben einer Folge ansehen und Abweichungen im Folgenblatt begründen.
- ⚙ `node tools/film-bilder.js <folgen-id> […]` (v5.84, Server wie unten): Standbilder einer Filmfolge vor jeder Sprechzeile mit Bildwechsel, als Bogen mit dem Text dazu. Für Bild gegen Text und fürs Lektorat.
- ⚙ `node tests/buehne-pruefen.js` (vorher `python3 -m http.server 8765`): Bühne der Hörreise am Handy-Maß. **Nach jeder Änderung an `kurs.js`, am Player-CSS oder an Folgen von Hand laufen lassen** (dauert etwa zwei Minuten, darum nicht im pre-commit).
- ⚙ `BREITE=320 ZEIT=4000 node tools/anim-bilder.js bild.png 0 9 =<id>`: alle Phasen einer Animation als Kontaktabzug. Nach jeder Änderung an einer Animation ansehen.
- ⚙ `node tools/bild-pruefen.js` (v5.86, FK19–FK21): Platzwechsel im Text ohne TU im Bild (läuft im pre-commit); mit `--buehne` (Server wie unten) zeigt jede Bühne jede Figur höchstens einmal.
- ⚙ `node --check <datei>.js` nach jeder Bearbeitung mit Python oder sed (v5.55, v5.56: kaputte Zeile nach mehrzeiligem Ersetzen).

## Teil A: Folgen schreiben
| Fehler (Version) | Woran erkennen | Prüfen |
|---|---|---|
| **Garn verdrängt Stoff** (v5.85, Nutzer 04.12.2026: „Lieber weniger Garn und mehr Infos“; „Lichter und Kegel hätte man schon unterbekommen“) | Eine Folge hat ein Garn-Kapitel oder eine Rückblende, aber Fragen aus dem Reiseplan wurden „wegen Dichte“ gestrichen | HR62/HR63: erst Garn kürzen, dann Stoff; Rückblende nie als eigenes Bild |
| **Figur zu knapp, Folge zu schnell** (v5.86, Nutzer 04.12.2026: Hinnerk „ist oft so kurz angebunden, dass man durch die Geschwindigkeit der Geschichte nicht richtig mitkommt … viel zu wenig Tiefe im Charakter“) | Ursache: Regel „im Alltag höchstens acht Wörter“ und kein Gegenpol im Tempo. Lange Ketten kurzer Wechsel ohne Luft; Hinnerk sagt nur Einwortsätze | HR67, `podcast/figuren.md` §0a.4; ✋ jede Szene laut lesen: Kommt man im Auto mit? Nach jedem Block Hinnerks ruhiger Satz |
| **Zu viele Nebengeschichten** (v5.86, Nutzer 04.12.2026: „zu viele solcher Side-Stories …, die das Ganze überladen und es erzwungen gefühlt macht“) | Mehr als drei Running Gags auf der Reise, Fäden, die nicht am selben Tag aufgehen | HR66; ✋ Logbuch §3 vor jeder Folge zählen (Werkzeug folgt, A63) |
| **Platzwechsel nur im Text** (v5.85, Nutzer 04.12.2026: „Smilla nimmt die Pinne, Hinnerk ist in der Grafik immer noch am Steuer“) | Jemand übernimmt die Pinne, steht auf oder geht, das Bild bleibt gleich | FK19, ⚙ `node tools/bild-pruefen.js` (pre-commit) und Standbilder |
| Bild zeigt den falschen Antrieb (v5.85, Lektorat: die „Möwe“ mit Einbaumotor hatte im Bild einen Außenborder) | Rückblende nahm das vorhandene Motorboot aus dem Baukasten | ✋ Standbild der Rückblende ansehen; Baukasten `antrieb: 'einbau'` |
| Richtige Antwort immer an erster Stelle (v5.85, Lektorat 1-6 bis 1-9) | Entweder-oder-Fragen geschrieben, wie man denkt: Richtiges zuerst | ✋ in jeder Folge mindestens eine Frage mit der richtigen Antwort hinten |
| Fakt fünf- bis siebenmal in wenigen Minuten (v5.56) | zweites „Genau, …“, zwei Merksätze in einer Szene, Auflösung und Merksatz fast gleich | ⚙ HR46; ✋ je Fakt zählen und im Logbuch eintragen |
| Antwort steht direkt vor der Frage (1-2 Gashahn, 1-3 Backbord) | Figur erklärt, dann „Frage an dich“ zum selben | ⚙ HR46 „Frage verraten“ (nur bei Antwortknöpfen); ✋ bei Nachdenkfragen selbst lesen |
| Funkwörter bei Fragen ohne Antwortknöpfe (v5.56) | „Alfa:“ vor einer Denkpause ohne Wahl | ⚙ HR44 |
| Antworten nicht vorgelesen (v5.53) | Wahl ohne „Alfa: … Bravo: …“ im Satz davor | ⚙ HR38 |
| Satz ergibt keinen Sinn, Figur nicht an Bord, „Morgen wieder“ vor dem nächsten Anruf (v5.48) | Logik-Probe | ⚙ logik-pruefen; ✋ jede Folge einmal laut lesen |
| Jemand kündigt Harms an, statt dass er selbst anruft (v5.55); Smilla nennt seinen Namen vor seiner Vorstellung (v5.56) | Name „Harms“ vor seiner ersten Zeile | ✋ |
| Animation passt nicht genau zum Gesagten (v5.55, zwei in 1-1) | Bild zeigt etwas anderes als der Satz daneben | ✋ HR41 |
| Überblick-Animationen ohne Bezug am Anfang (v5.56, 1-3) | Animation zu „Erstens, Zweitens“ | ✋ erst zeigen, wenn es konkret wird |
| Animation nur mit `[[ANIM: id]]` aufgerufen, blieb im ersten Bild (v5.56) | keine Phasen im Skript | ⚙ Player läuft jetzt selbst durch; ✋ besser Phasen an die passenden Sätze setzen |
| Ernstfall in derselben Folge, die ihn erklärt (v5.27) | Gefahr passiert direkt nach der Erklärung | ⚙ reiseplan (`ernstfall`, HR28) |
| Gast stellt sich nicht vor, Bekannte stellen sich neu vor (v5.25) | Vorstellungssätze | ✋ HR26 |
| Wetter aus der App statt aus der Geschichte (v5.54) | Szene ohne Wetterwort | ✋ Wetter in `HOERREISE` und im Szenentext |
| Story-Logbuch nicht fortgeschrieben | Folge fehlt dort | ⚙ podcast-pruefen bricht ab |
| Strecke passt nicht zur Karte (v5.65: „zwölf Meilen“ bis Schilfwinkel, auf der Karte sieben) | Meilen, Fahrzeit, Richtung in der Folge | ⚙ karte-pruefen; ✋ Kurs und Seite der Tonne auf der Karte nachmessen (HR51) |
| Geschichte hängt am abschaltbaren Anruf (v5.65: Frist nur bei Harms, „Leinen los“ nach der Fragerunde) | wichtiger Satz im Abschnitt mit „Harms“ im Titel | ✋ HR50 |
| Sätze, die im Zusammenhang keinen Sinn ergeben (Nutzer 17.11.2026: „mehrere Stellen unlogisch, unsinnig oder nicht passend“) | Antwort ohne Frage, Reaktion auf etwas, das niemand gesagt hat, Bezug auf Unbekanntes | ⚙ Lektorat mit unabhängigem Lauf (HR61); ✋ Paket lesen wie ein Zuhörer |
| Zu dicht, zu schnell (Tester 16.11.2026: 1-3 mit zwölf Fragen in sieben Minuten, danach zwölf Harms-Fragen; Tag 1 mit 55 neuen Fragen) | „Was war neu?“ lässt sich je Kapitel nicht in einem Satz sagen; keine Zeile ohne Stoff nach einer Auflösung | ⚙ dichte-messer; ✋ Schreibkarte Punkt 3 und 4, Folgenblatt „Lernlast“ (HR56) |
| Vortrag statt Gespräch (v5.65: Smilla rund 70 % der Wörter, „Vier Sachen. Erstens …“) | eine Figur redet mehrere Zeilen am Stück, die andere liefert Stichworte; Aufzählung im Dialog | ⚙ dichte-messer (Kette, Aufzählung, Redeanteil als Hinweis); ✋ Namen abdecken, laut lesen (Schreibkarte 5, 6, 9) |
| Abfrage direkt nach der Folge prüft nur das Kurzzeitgedächtnis (bis v5.66) | Harms-Abschnitt am Ende eines neuen Skripts | ✋ neue Skripte ohne Harms-Abschnitt, Fragen als `[[WAHL]]` oder `[[STOFF]]` (HR57) |
| Folgen schließen nicht aneinander (v5.65: 1-2 endet an der Tankstelle, 1-3 beginnt in der Box) | erste Szene der Folge gegen die letzte der vorigen | ✋ Ort und Lage der Frieda am Übergang lesen |

## Teil B: Player und Bühne (`kurs.js`, CSS)
| Fehler (Version) | Ursache | Prüfen |
|---|---|---|
| Bühne rutscht beim Sprechen (v5.54) | Mitlesetext schob das Layout | ⚙ buehne-pruefen (Sprung) |
| Gesicht wippt beim Sprechen (v5.55) | Animation `talkbob` aus index.html wirkte auch im Player | ⚙ buehne-pruefen; ✋ bei neuen CSS-Regeln für `.talking` nach Bewegung suchen |
| Gesichter stehen still, das Boot schaukelt darunter, wirkt wie Springen (v5.56) | nur der Hintergrund schaukelte | ✋ alles, was zum Boot gehört, schaukelt mit (`.kbord`) |
| Sprecher springt nach oben, aber erst, nachdem in der Folge eine Animation lief (v5.58, Pixel) | `anim.js` setzt global `.an{height:100%}`, der Sprecher hieß auch `.an` | ⚙ buehne-pruefen lädt vorher eine Animation; ✋ keine kurzen, allgemeinen Klassennamen (`an`, `ok`, `t`), Regeln aus nachgeladenen Dateien immer auf ihr eigenes Element beschränken (`svg.an`) |
| Test grün, Handy zeigt den Fehler (v5.56 → v5.58) | Test stieg mitten in der Folge ein, ohne den Zustand davor (geladene Animation) | ✋ Tests so starten, wie der Nutzer hört: Abschnitte davor oder ihre Nebenwirkungen mitnehmen |
| Lange Frage oben abgeschnitten (v5.56) | `justify-content: center` in einem Flex-Kasten, der überläuft | ⚙ buehne-pruefen; ✋ immer `safe center` |
| `position: fixed` landet falsch (v5.56) | ein Vorfahr hat `transform` | ✋ bei fixed-Elementen alle Vorfahren ohne transform halten (mitbild: `.kbord` ohne Animation) |
| Alter Gast blieb nach Ortswechsel stehen (v5.55) | `dataset.gast` nicht zurückgesetzt | ✋ beim Szenenwechsel alle Zustände der Bühne zurücksetzen |
| Hinnerk qualmte ständig (v5.53) | Keyframes setzen `opacity` wieder hoch | ✋ „aus“ mit `animation: none` erzwingen |
| Telefon stumm mit Gratis-Stimme (v5.55) | Geräusch nicht erzeugt | ✋ jedes erzeugte Geräusch braucht einen Ersatz ohne Credits |
| Antworten erst nach dem Vorlesen bedienbar (v5.48, v5.53, v5.56) | Zuruf und Knöpfe an das Ende der Stimme gebunden | ⚙ buehne-pruefen prüft die Harms-Frage; ✋ Zuruf ab sichtbarer Frage |
| Mikrofon während der Stimme verschlechtert den Ton (v5.55) | Android schaltet beim offenen Mikrofon auf Sprechqualität | ✋ Schalter `zurufFrueh` lassen, Hinweis bleibt |
| Lautsprecher-„Alfa“ zählte als Antwort (v5.54) | Erkennung hört die eigene Stimme | ✋ während die Stimme läuft, nur kurze fertige Zurufe (szene.js) |
| Harms-Fragen im Auto-Modus nur Denkpause (v5.56) | `interaktiv` steuerte alle Wahlen | ⚙ buehne-pruefen (Harms-Frage) |
| Smoke-Test suchte entfernten Knopf (v5.55) | ID umbenannt | ✋ bei entfernten IDs `tests/smoke/rauchtest.js` durchsuchen |
| Reinreden ging nicht, sobald die Frage dastand (v5.56–v5.58) | Das Mikrofon hört die Stimme mit; der Filter ließ während des Vorlesens nur ganz kurze, fertige Zurufe durch, im Gemisch aus Lautsprecher und eigener Stimme kam das fast nie vor | ⚙ `node tests/zuruf-pruefen.js` (im pre-commit bei `szene.js`); seit v5.61 endgültig gelöst: ausgelöst nur mit A–D, die Stimme liest mit Funkwörtern (HR49); ✋ am Handy prüfen, was „🎙️ gehört: …“ anzeigt |
| Sprecher während einer Animation unsichtbar (v5.58 → v5.59) | Klasse `an` in `ksp` umbenannt, die Regel `.kpl:not(.an)` übersehen | ⚙ buehne-pruefen prüft das Gesicht in der Animation; ✋ bei jeder Umbenennung alle Dateien durchsuchen, auch CSS in Zeichenketten |
| Figuren im SVG um eine halbe Bühne verschoben (v5.59 beim Bau) | CSS für die HTML-Gesichter (`.kpl{transform:translate(-50%,-50%)}`) traf auch das SVG-Element gleicher Klasse | ✋ SVG-Teile nie mit einer Klasse versehen, die für HTML gestylt ist, ohne `g.kpl{transform:none}` |
| `charSVG` fing mit `class="ch "` an (Leerzeichen), Ersetzen griff nicht (v5.59 beim Bau) | Text-Ersetzen auf festen Wortlaut | ✋ Markup mit regulären Ausdrücken anpassen, Ergebnis im Bild prüfen |
| Tisch, Bullaugen und Knotenbrett der neuen Kajüte unsichtbar (v5.62 beim Bau) | Die Klasse `.hs` gab es in index.html schon (Hinweis-Schild, `position:absolute`, `transform`); sie traf die SVG-Gruppen | ⚙ Rauchtest prüft `[data-spot]` in der Kajüte; ✋ neue Klassen vorher mit `grep` in index.html suchen (jetzt `.szh`) |
| Wasser hinter dem Boot fast unsichtbar, Wellen „blass“ (Leitfaden Fassung 4.1) | Die vorderste Welle war bis zum unteren Rand gefüllt und deckte alle Reihen dahinter ab | ✋ vordere Wellen nur als schmaler Streifen oder nach unten auslaufend (`auslauf` in `szenerie.js`), im Bild prüfen |
| Wellen ruckelten, Regen fiel nicht (Leitfaden) | Muster wanderte nicht genau um seine eigene Länge; Regen sprang nur hin und her | ✋ Wiederholung genau P und Weg genau P; Regen als doppeltes Muster, das genau eine Bildhöhe rutscht |
| Telefon in der neuen Kajüte „ging nicht“ (v5.62) | Harms kommt erst nach etwa sechs Sekunden Tuten; die Wackel-Anzeige suchte das alte Telefon `.scene.cabin .phone` | ✋ jede Aktion braucht sofort eine sichtbare Rückmeldung; Selektoren beim Umbau mit umstellen |
| Wellen im Bullauge der Kajüte standen still (v5.63) | Die Bewegungsregel `.wl` galt nur für `.szenerie` (Deck), nicht für die Kajüte `.panosvg` | ✋ neue SVG-Bereiche: prüfen, ob die CSS-Regeln ihre Klasse mit abdecken (jetzt `.szenerie .wl,.panosvg .wl`) |
| „Windig“ zeigte schon Sturm, Regen am Tag zeigte Nacht (bis v5.63) | Zuordnung Wetter → Stimmung hatte nur Sturm- und Nachtbilder | ✋ jede Kombination aus Wetter und Tageszeit einmal ansehen (Tabelle im Grafik-Update) |
| Blase beim Minimieren ohne Aussehen (v5.64 beim Bau) | Das `<style>` des Players stand neben ihm in `#app` und verschwand beim Seitenwechsel | ✋ beim Umhängen eines Bereichs sein `<style>` mitnehmen |
| Neue Version kam am Handy nicht an | `__ver`/`VERSION` nicht erhöht | ✋ R4, beide gleich |

| Navi-Folge: Zahlentasten bleiben nach einer Aufgabe stehen, man tippt in eine erledigte Aufgabe (v5.65) | Tasten sichtbar während Smilla spricht | ⚙ `aufgabe` räumt die Leiste ab; ✋ Lauf mit Playwright |
| Navi-Folge: Werkzeug doppelt angetippt, Animation läuft zweimal (v5.65) | Zirkel springt | ⚙ Sperre `Z.werkzeugLaeuft` |

| Ende der Folge in der Nachtbühne unsichtbar (bis v5.66: Text, Fragerunde-Knopf und „Gleich geht's weiter“ standen in `#kspr`, das dort ausgeblendet ist) | nach der letzten Zeile passiert scheinbar nichts, dann startet plötzlich die nächste Folge | ✋ Ende jeder Folge am Handy-Maß ansehen: Blatt `#kblatt` mit Karte und Knöpfen (v5.67) |
| Handystimme liest „Anführungszeichen“ und „Punkt“ vor (Nutzer 17.11.2026, „Dicke Pötte“: Zitat „Ich gleite doch …“) | Ursache: `chunks()` in index.html trennte am Satzende und klebte den Rest „““ mit Leerzeichen an, Android las das Zeichen als Wort | ⚙ seit v5.70 entfernt `sprechbar()` Anführungszeichen vor dem Vorlesen; `tests/buehne-pruefen.js` prüft alle Folgen über `VOX._chunks`; `tools/lektorat.js --mechanik` meldet offene Anführungszeichen |
| Kein Halt im Player (Tester 16.11.2026: „unübersichtlich“, „zu schnell“) | 0,2 s zwischen Sprechern, kein Kapitel sichtbar | ✋ Tempo-Stufe „Normal“ durchhören; Kapitelpunkte und Titel erscheinen (v5.67) |
| Filmbühne bleibt beim ersten Kamerawechsel stehen, Folge hängt (v5.71, vor dem Hochladen gefunden) | `oeffnen` leerte `#kges` nach dem Aufbau; die Zeichenschleife in `film.js` hält an, wenn die Bühne nicht mehr im Dokument ist, Tweens kamen nie an | ⚙ buehne-pruefen (Filmbühne steht und läuft); ✋ wer `#kges` leert, baut die Filmbühne neu (`FILMB.mount`) |
| Gezoomte Bildebenen unscharf (v5.71) | `will-change: transform` lässt Chrome die Ebene einmal klein rastern und dann vergrößern | ✋ in `film.js` kein `will-change` auf `.fb-cam`; Schärfe beim Zoom auf Fender und Lehrbild ansehen |
| Bild verrät die Antwort (v5.71, Lektorat Filmprobe: Draufsicht zeigte bei der Frage nach der Anlegeseite schon die Pier an Backbord) | Bild-Marken liefen vor der Frage weiter | ✋ während einer Frage nichts zeigen, was die Antwort ist (`pier=.5` zeigt beide Seiten); Lektorat prüft Bild gegen Frage |
| `window.CREW` nicht erreichbar (v5.72, vor dem Hochladen gefunden) | `const CREW` in index.html ist eine globale Konstante; der Name `CREW` zeigt in jedem Skript auf sie, nicht auf `window.CREW` | ✋ neue globale Namen vorher mit `grep -n "const NAME\|let NAME" index.html` prüfen; Baukasten heißt `FIGUREN` |
| Rückwärts-Bogen im Testbild fehlte (v5.72, nur Test) | mehrere Filmbühnen auf einer Testseite teilen sich die Kennungen (`$id`) | ✋ in Tests immer nur eine Filmbühne gleichzeitig |
| Werft: Bühne leer, Crew-Bild blieb stehen (v5.73, vor dem Hochladen) | `display:flex` im CSS war stärker als das Attribut `hidden` | ⚙ buehne-pruefen (Werft: Filmbühne sichtbar); ✋ bei eigenen `display`-Regeln immer `[hidden]{display:none!important}` mitgeben |
| Werft: „Übernehmen“ nicht antippbar (v5.73, vor dem Hochladen) | das Rad-SVG mit `overflow:visible` ragte über die Knöpfe | ⚙ buehne-pruefen klickt „Übernehmen“; ✋ große SVGs mit `overflow:hidden` |
| Werft: Fehler nach dem Schließen (v5.73, vor dem Hochladen) | die Drehbewegung des Rads lief nach dem Schließen weiter | ⚙ buehne-pruefen (Konsole Werft); ✋ Animationen prüfen, ob ihr Element noch da ist |
| Kamera fährt im Hochformat am Ziel vorbei, Kajüte „zu klein“ und Dinge am Rand abgeschnitten (v5.80) | `film.js` rechnete Pixel je Einheit nur aus der Breite (`K = Breite/400`); bei hohen Bühnen zählt die Höhe. Außerdem zeigt die Bühne wegen des Kamera-Rands (10 %) auf dem Handy nur x 85–315, y 5–495 | ⚙ buehne-pruefen (Kajüte: alle Dinge im Bild, Knotenbrett-Zoom deckt das Brett); ✋ neue Bühnenbilder im Hochformat im Band x 85–315 anlegen |
| Wischen ruckelt in der Kajüte (v5.81, vor dem Hochladen gemessen) | Extras (Aquarell-Filter) wurden in großen, unscharf gerechneten Ebenen alle 80 ms neu gezeichnet; jedes Mal musste die ganze Ebene neu gerechnet werden | ✋ was sich laufend ändert, auf eine eigene kleine Ebene legen, nur zeichnen, wenn es zu sehen ist, und beim Wischen ruhen lassen |
| Nahansicht doppelt und verschoben (v5.81, vor dem Hochladen) | `getBBox()` einer Gruppe enthält ihre eigene Verschiebung (`transform`) nicht; die scharfe Kopie lag daneben | ⚙ buehne-pruefen (Überblendung deckt das Brett); ✋ Rahmen am Inhalt messen (Hülle um die Gruppe) |
| Sekundenzeiger und Barometernadel drehten sich um die falsche Stelle (v5.81, vor dem Hochladen) | `transform-box: view-box` rechnet den Drehpunkt im Bildkoordinatensystem; die Uhr war in eine verschobene Gruppe gewandert | ✋ für Drehpunkte in Gruppen `transform-box: fill-box` mit Prozentwerten nehmen |
| Gardine hing vor dem Telefon, Schrift lag über den Knoten (v5.80, Nutzer) | Dinge überlappten nur in der Nahansicht sichtbar; Namen saßen ohne eigenen Platz unten im Bild | ⚙ buehne-pruefen (Schrift passt aufs Schild); ✋ jede Nahansicht einmal ansehen, Namen immer auf eigene Schilder |
| Bild widerspricht dem Gesagten (v5.83, Lektorat: Hafenkino ohne Charterboot, die Kamera zeigte bei „der mit der Mütze“ Hinnerk mit Mütze; Hilke hielt den Block, den sie gerade holen wollte; Manöverbrett „Anlegen“ zeigte die falsche Seite) | Bühnenbilder zeigen Dauerzustände (Hilke immer mit Block), Kamera ohne Blick auf das, wovon gesprochen wird | ✋ Standbilder jedes Kapitels ans Lektorat (HR61); wer im Dialog vorkommt und nicht im Bild ist, braucht ein Bühnenbild oder einen Satz, warum man ihn nicht sieht |
| Filmfolge spielt „Morgen, Sonne“ bei Nacht (v5.82, in v5.83 vor dem Hochladen gefunden) | `film.js` ist für App und Player dieselbe Bühne; seit v5.82 setzt `bord.js` für Deck und Kajüte die echte Tageszeit, und der Player setzte nie ein eigenes Licht | ✋ Standbild jeder Filmfolge abends ansehen; seit v5.83 setzt `filmLicht()` in `kurs.js` das Licht aus der ersten `[[SZENE]]`. Allgemein: Wer die gemeinsame Bühne benutzt, setzt Licht und Zustand (`FILMB.reset`) selbst |
| Player fiel zurück: Fragen mit kleiner Szene oben, Animationen unter der Szene statt im Vollbild (v5.71–v5.83, Nutzer 22.11.2026: „Wieso ist es überhaupt weg?“) | Die Regeln „Vollbild, kein Text, Frage geordnet“ gab es nur für die Nachtbühne (`d-b`); das Filmaussehen (`d-f`) kam später und bekam sie nie | ⚙ buehne-pruefen prüft im Film: Animation im Filmrahmen, Szene bei der Frage ausgeblendet; ✋ Player-Regeln PL1–PL4 (`docs/film-regeln.md`) gelten für jedes Aussehen, bei einem neuen Aussehen alle durchgehen |
| Film wieder nicht im Vollbild (Nutzer 04.12.2026, nach v5.84: „Das Video ist immer noch nicht Vollbild“) | v5.84 hatte die Animation in den Filmrahmen gelegt, der Rahmen selbst blieb aber ein Kasten (4:5) mit Kopfzeile darüber und Leiste darunter; die Abmachung „Vollbild, Mini-Leiste verschwindet“ (Nachtbühne, v5.55–v5.61) war für den Film nie umgesetzt | ⚙ buehne-pruefen: Bühne so groß wie der Bildschirm, Leiste und Kopf verschwinden nach 3,5 s, Antippen holt sie zurück; ✋ PL5 in `docs/film-regeln.md` |
| Bild verrät die Antwort (v5.84 vor dem Hochladen: „von achtern gesehen“ stand schon über dem Motor, während Smilla „von vorne“ sagt und gleich danach gefragt wird) | feste Beschriftung im Bühnenbild | ⚙ `node tools/film-bilder.js <folge>`: Standbild vor jeder Frage ansehen; ✋ Beschriftungen erst mit dem Pfeil/nach der Frage |
| Boote in verschiedenen Tiefen „berühren“ sich nie (v5.83, Nutzer: „Das Boot sieht aus, als ob es vor dem anderen fährt“) | Pauls Boot lag in der vordersten Glasebene, die Frieda weiter hinten; Ebenen verschieben sich verschieden | ✋ Was sich berühren soll, liegt in derselben Ebene (FK); Standbild prüfen |
| Gegenstände rutschen beim Heranfahren übereinander (v5.83: Ölzeug hing über Manöverbrett und Seekarte) | `ausrichten` verschiebt jedes Ding nach seiner Lage; Dinge weiter außen wandern weiter, bis sie Nachbarn überdecken | ✋ jede Nahansicht der Kajüte in der App und im Film ansehen (Standbilder wie in `podcast/lektorat/pakete/bild-film-*.png`) |
| Backbord flackert beim Springen (v5.79, v5.80) | die Testseite wechselte mitten im Sprung die Pose (`laufen` → `springen`) | ⚙ buehne-pruefen (Sprung als Gangart); ✋ Bewegungen als eine durchgehende Rechnung über die Phase, nie Posen tauschen |

## Teil C: Animationen
| Fehler (Version) | Ursache | Prüfen |
|---|---|---|
| Boot blinkt halb durchsichtig in jeder Animation (seit dem Baukasten v5.72, Lektorat 22.11.2026 bei „tanken“) | Namenskonflikt: `boot.js` nennt die Umrisslinien `.bl`, `anim2.js` lässt alles mit `.an .bl` blinken | ✋ Filmstreifen ansehen (`node tools/lektorat.js <folge> --bilder`); seit v5.83 `.an .fr .bl{animation:none}`. Neue Klassen in `boot.js`/`figuren.js` vorher mit `grep -n "\.name\b" anim*.js` gegen die Animations-CSS prüfen |
| Lehrbild am falschen Zustand (v5.83, Lektorat: „gas“ Phase 2 zeigte das explodierte Boot ohne Luke, Leitung aus dem leeren Schapp) | Phase 1 setzt Teile (Luke weg), die späteren Phasen setzten sie nicht zurück | ✋ jede Phase einzeln ansehen; in `enter()` alles zurücksetzen, was eine frühere Phase verändert |
| Lappen schaukelte nicht mit dem Boot (v5.56) | Teile absolut gezeichnet, das Boot bewegt | ✋ alles, was am Boot hängt, aus der Bootslage berechnen; Kontaktabzug |
| Propeller drehte nicht um die eigene Achse (v5.08) | `transform-box` falsch | ✋ Drehpunkte in SVG mit `view-box` und Koordinaten setzen |
| Anzeige-Text zu breit nach Vergrößerung (v5.56 Zapfsäule) | `schriftGross` vergrößert Texte | ✋ Kontaktabzug bei 320 px Breite |
| Horn und Vorlesen stumm (v5.12, v5.33) | `window.VOX` leer (const), Ton vor der ersten Berührung gesperrt | ✋ Ton erst nach Tippen freigeben, Objekte nicht über `window.` suchen |
| Nicht in jeder Grafik dasselbe Boot (Nutzer 10.11.2026) | `boot.js` hat nur „von oben“ und „von der Seite“; Ansichten von hinten, im Schnitt und nah habe ich je Animation selbst gezeichnet; ältere Seitenansichten benutzen noch den allgemeinen Rumpf `B.seite` aus `anim2.js`; kein Werkzeug prüft es | ✋ jede neue Animation nimmt das Boot aus `boot.js`; fehlt eine Ansicht, kommt sie dort dazu, nicht in die Animation (Vorschlag: Werkzeug, das eigene Boote meldet) |
| Windpfeile verkehrt (v5.43), Verkehrstrennungsgebiet wie Linksverkehr (v5.45), Achterspring und Vorspring falsch (v5.38, v5.46), Gegenpeilung statt Peilung (v5.42) | Richtung nicht gegen die Regel geprüft | ✋ jede Richtung, Seite und Leine im Kontaktabzug gegen die amtliche Antwort prüfen |

| Zwei Bild-Zeilen direkt hintereinander, die erste ist nie zu sehen (Lektorat 19.11.2026, 1-3 „Backbord an der Pier“) | `[[ANIM: id, 2]]` und `[[ANIM: id, 4]]` ohne Satz dazwischen | ⚙ `tools/lektorat.js --mechanik` (pre-commit) |
| Umbau-Reste: Ort, Requisiten, Geräusche, Bezüge passen nach einem Umbau nicht mehr (Lektorat 19.11.2026: „Jeden Morgen“ an der Tankstelle, Motorgeräusch beim Tanken, „Tonne zehn“) | Lektor-Befunde „Anschluss“ und „Sinn“ | ⚙ nach jedem Umbau das Lektorat erneut laufen lassen (HR61) |
| Lieger sehen aus, als lägen sie an Land (Nutzer 17.11.2026, Animation „sog“) | Boote mitten auf dem Steg gezeichnet (Steg x 340–400, Boote bei x 366) | ✋ Filmstreifen ansehen (`node tools/lektorat.js --anim <id>`); Boote immer im Wasser, mit Leinen und Fendern am Steg |
| Sog und Wellen als getrennte Bilder statt einer Vorbeifahrt (Nutzer 17.11.2026) | Phasen zeigen Begriffe nacheinander, nicht den Ablauf, den man erlebt | ✋ Vorgänge als ein Durchlauf bauen, die Phasen nur als Takt; Phasen im Skript an die passenden Sätze binden (`[[ANIM: id, n]]`) |

## Teil D: 3D-Welt
| Fehler (Version) | Ursache | Prüfen |
|---|---|---|
| Wasser im Boot (v5.15, v5.16) | Deck von oben unsichtbar (Rückseite), Wellen ohne Verdrängung | ✋ Boot von oben und im Sturm ansehen |
| Autopilot an den Steinen und quer über Tonnenlinien (v5.14, v5.17) | Wegplaner ohne Hindernisse und Tore | ⚙ `tests/welt-folgen.js` |
| Beendete Folge lief weiter (v5.14) | alter Lauf nicht gestoppt | ✋ Laufnummer prüfen |

- **Komma im Selektor (v5.75):** Eine CSS-Regel für mehrere Teile (`circle, ellipse`) darf nie als ein Selektor-Präfix gebaut werden; sonst hängt nur das erste Teil an `.cr` und der Rest gilt global (alle Kreise dunkel, Papageienkopf schwarz). Prüfung: Stil-CSS aus `stilCss()` ansehen, ein Bild je Stil rendern.
- **Filter in linearem RGB (v5.75):** SVG-Filter rechnen standardmäßig in linearem RGB; Kontrast darin macht Bilder fast schwarz (Linolschnitt). `color-interpolation-filters="sRGB"` setzen. Prüfung: Kontaktbogen aller Stile.
- **Globaler Name `CREW` (v5.72):** `index.html` hat schon `const CREW`; neue Skripte heißen `FIGUREN`. Prüfung: `node --check` und Konsole beim Laden.
- **Sperre und Verwerfen (v5.75):** Ist nichts geändert, schließt „Verwerfen“ die Werft. Tests, die danach weiterklicken, brauchen vorher eine Änderung.
- **Platten in Entwurfsseiten (v5.75):** Die viewBox der Platte muss zum Seitenverhältnis des Plattenkastens passen (Rahmen 400×600 und Platte 116 % hoch ⇒ viewBox 400×600), sonst zoomt `slice` und die Knöpfe sitzen daneben.

- **Kantenfilter mit feConvolveMatrix (v5.76):** Mit `preserveAlpha="false"` wird auch der Alphakanal gefaltet; im Innern einer Fläche ergibt das 0 und alle Linien verschwinden (Gravur fast leer). Immer `preserveAlpha="true"` und danach mit einem Schwellwert (`feColorMatrix … 0 -0.35`) schwache Kanten wegschneiden, sonst werden kleine Figuren schwarz. Prüfung: Kontaktbogen der Stile.
- **Bühnenfilter und Einfrieren (v5.76):** `.fb.kalt .fb-innen` friert per CSS-Filter ein; ein Inline-Filter auf `.fb-innen` würde das überschreiben. Darum sitzt der Glas-Filter `welt` auf `.fb-welt`.

- **Licht und Werft (v5.77):** `FILMB.licht` ändert die Farben global (`P`). Wer es für eine Vorschau setzt, muss es danach zurückstellen (Werft: beim Schließen auf Vormittag), sonst erbt der Player das Licht.

- **Liste der Stile in index.html (v5.78):** `LOOK_STIL` kannte nur drei Stile; alle anderen fielen in der App still auf Feder zurück, obwohl die Werft sie anbot. Neue Stile immer dort mit eintragen. Prüfung: Werft-Stil wählen, `document.documentElement.dataset.stil` ansehen.
- **Dasselbe Ding, verschiedene Zeichnungen (v5.78):** Für „Motor von achtern“ und „Schnitt“ waren Unterwasserrumpf und Schaft eigens gezeichnet und passten nicht zur Frieda aus `boot.js`. Dinge, die in mehreren Ansichten vorkommen, nur einmal zeichnen (Baukasten) und Teile per Option zuschalten.

- **Flackern durch Posenwechsel (v5.79):** Eine Animation, die nur zwischen Posen hin- und herschaltet (Katze „laufen“/„stehen“), flackert, wenn eine Pose fehlt oder anders aufgebaut ist. Bewegung über einen Phasenwert in derselben Pose rechnen (`o.gang.t`).
- **Überzug auf der Filmbühne (v5.79):** `FILMB.mount(el)` ersetzt den Inhalt von `el`. Knöpfe und Hinweise gehören in eine Schwester-Ebene darüber, nie in den Bühnen-Kasten.

## Teil E: Arbeitsweise
- **Grafik-Tor: erst die Grafik, dann die Serie (v5.86, Nutzer 04.12.2026: „Das ist schon lang ganz wichtig auf der Prioritätenliste, dass die Grafik zuerst passt und wir die Szenen überall wiederverwenden können. Dass das noch nicht passiert ist, kreide ich dir an.“).**
  - *Was schiefging:* Die Regel stand schon da: `docs/fahrplan.md` F1 „Stil-Freeze“ vor F3 „Serie“ („der wichtigste Schritt überhaupt“), `docs/plan-lauf8.md` §1 „Grafisch muss alles zusammenpassen“, E28 Baukasten, Teil B „Dasselbe Ding nur einmal zeichnen“. Trotzdem hat Claude in v5.84/v5.85 auf „lege die neuen Folgen an“ hin vier Folgen geschrieben, ohne zu sagen, dass F1 noch offen war. Folgen: Pinnenwechsel nur im Text, Smilla doppelt, schwebende Antenne, Heck unfertig. Ursache: Der Fahrplan wurde beim Start des Laufs nicht gelesen, und der Auftrag des Nutzers wurde wörtlich genommen statt gegen den Plan gehalten (R3 verlangt erst die eigene Meinung).
  - *Regel:* Vor jeder neuen Folge prüft Claude das **Grafik-Tor**: Gibt es im Baukasten jede Haltung, jeden Platz und jede Ansicht, die die Folge braucht (Pinne wechseln, aufstehen, von achtern mit Crew, Bühnenbild des Reviers)? Fehlt etwas, wird es zuerst gebaut und im Standbild angesehen (`node tools/film-bilder.js`), dann wird geschrieben. Bittet der Nutzer um Folgen, während das Tor offen ist, sagt Claude das in einem Satz und schlägt die Reihenfolge vor (R3), statt still loszuschreiben.
  - *Prüfen:* `node tools/bild-pruefen.js` im pre-commit (Platzwechsel), `--buehne` und `node tools/film-bilder.js <id>` vor dem Bericht; beim Start jedes Laufs `docs/fahrplan.md` und `docs/plan-lauf8.md` §0 lesen.
- **Anweisungen gingen verloren (Nutzer 04.12.2026: „ich habe beim letzten Mal schon gesagt, Smilla muss ans Steuer gehen und Hinnerk ablösen“; „Nichts darf verloren gehen“).**
  - *Was schiefging:* Wünsche standen verstreut in Plänen, Status und Chat; was nicht in einer Datei landete oder dort nicht wieder gelesen wurde, ging unter. Zwischen zwei Unterhaltungen weiß Claude nur, was in Dateien steht.
  - *Regel (R18):* Jede Anweisung kommt mit Nummer in `docs/auftraege.md` und bleibt dort, bis sie erledigt ist; große Rückmeldungen wörtlich nach `docs/rueckmeldungen/`. Am Anfang jedes Laufs die Liste lesen, am Ende pflegen.
  - *Prüfen:* Vor dem Bericht jede Anweisung der neuen Rückmeldung in der Liste suchen (✋).
- Vor dem Commit `node --check` auf jede geänderte JS-Datei; nach mehrzeiligem Ersetzen die Stelle ansehen.
- Shell-Befehle mit Platzhaltern wie `h*.png` werden manchmal geblockt: Dateien lieber mit dem Werkzeug schreiben. Ebenso Heredocs mit `$$` oder `&` im Text (v5.65): dann das Edit-Werkzeug nehmen.
- Was der Nutzer meldet und ich nicht nachstellen kann: messen (Position, Zeit), mehrere Ursachen ausschließen, dann die wahrscheinlichste beheben und offen sagen, dass es eine Vermutung ist (v5.56 „Springen“).
- Screenshots aus Skripten im Notizordner mit absolutem Pfad speichern: ein relativer Pfad landet im Repo (v5.80, beinahe mit hochgeladen).
- Unsichtbare Gruppen (Deckkraft 0, z. B. Blasen und Gischt am Boot) zählen bei `getBBox`/`getBoundingClientRect` mit: Antippflächen nur aus den sichtbaren Teilen rechnen und im Bild halten (v5.82, Motor-Fläche lag halb außerhalb; Bühnentest prüft, dass beide Flächen oben liegen).
- Darsteller nur dort auftreten lassen, wo man hinschaut: Mäuse liefen zwischen Löchern außerhalb des Bildes, Backbord rannte hinterher aus dem Bild (v5.82). Sichtbarkeit beim jetzigen Wischweg prüfen (`sichtbar`).
- Starke Tiefe beim Wischen verschiebt Ebenen gegeneinander: Was sich berührt (Luke und Treppe), gehört in eine Ebene; Bodenfugen verraten die Ebene; die vorderste Ebene beim Heranfahren ausblenden, sonst steht ein Pfosten mitten im Bild (v5.82).
- Änderungen an Sätzen machen vertonte Abschnitte ungültig: Kürzungen sammeln und zusammen mit anderen Änderungen machen, dem Nutzer sagen, welche Abschnitte neu fällig sind.
