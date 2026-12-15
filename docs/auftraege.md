# Auftragsliste: alle Anweisungen des Nutzers, bis sie erledigt sind

> **Warum es diese Liste gibt** (Nutzer, 04.12.2026): „Nichts darf verloren gehen. Speichere alle Anweisungen. Bis sie nicht bearbeitet sind, führe sie auf einer Liste.“
> **So funktioniert sie (Regel R18 in `CLAUDE.md`):**
> - Jede Anweisung des Nutzers bekommt eine feste Nummer **A1, A2 …** mit Datum und Quelle (Wortlaut in `docs/rueckmeldungen/`).
> - Claude liest die Liste am Anfang jedes Laufs und pflegt sie am Ende. Erledigtes bekommt ✓ mit Version und Datei und rutscht nach einem Lauf in „Erledigt“ unten. Nummern bleiben fest.
> - Zeichen: ☐ offen · ◐ angefangen · ⏸ bewusst später (so gewollt) · ❓ wartet auf den Nutzer · ✓ erledigt.
> - Diese Liste ist auch die „Irgendwann-mal-machen-Liste“ des Nutzers (Teil D).

## A. Dieser Lauf: Grundlagen umbauen (v5.87, 04.12.2026)
Quelle: `docs/rueckmeldungen/2026-12-04.md`. Entscheidung **E38** in `docs/entscheidungen.md`.
- ✓ **A1** Running Gags und Nebengeschichten stark begrenzen; prüfen, ob zu viele Nebengeschichten die Reise überladen. Höchstens drei Running Gags für die ganze Reise; gesetzt: Hinnerk sieht schlecht und gibt es nicht zu. Den Rest wählt der Nutzer (A49). → `podcast/figuren.md` §0, `docs/reise.md` HR66, `docs/geschichte-logbuch.md` §3
- ✓ **A2** Die Hörreise ist in erster Linie fürs Autofahren gemacht (Fitnessstudio passt mit). Nichts in der Grundfassung setzt Hinsehen oder Hände voraus. → `VISION.md`, `docs/reise.md` HR64
- ✓ **A3** Ton-Regel vereinfachen: eine einzige Regel statt der alten Nr. 27, 28 und der offenen Frage, ob die App nachzieht. „Ab 12“ bleibt als Leitlinie für den Inhalt. → `CLAUDE.md` §3, `PODCAST_BIBLE.md` (Kasten oben)
- ✓ **A4** Grundsatz „Der Code ist die Wahrheit“ so umformulieren, dass klar ist: Das Wort des Nutzers gilt immer; der Code zeigt nur, was die App heute tatsächlich tut. → `CLAUDE.md` Kopf
- ✓ **A5** Nr. 1–25 des Überblicks bewerten und Vorschläge machen (im Chat am 04.12.2026 gemacht; Folgen eingepflegt).
- ✓ **A6** Der Nutzer will auch Details entscheiden: Kleinigkeiten entscheidet Claude weiter, nennt sie aber im Bericht in einer eigenen Liste „Das habe ich entschieden“; Grafik und Geschichte kommen als Varianten zum Testen. → `CLAUDE.md` R3, R14
- ✓ **A10** Hinnerk ist zu kurz angebunden, man kommt bei der Geschichte nicht mit: entschärfen. → `podcast/figuren.md` (neue Hinnerk-Beschreibung), `docs/reise.md` HR67
- ✓ **A11** Doppeldeutiges braucht einen Gegenpart: Hinnerk macht die stumpfen, doppeldeutigen Bemerkungen, Smilla kontert. → `podcast/figuren.md`
- ✓ **A12** Rollentausch: Smilla ist die junge, aber erfahrene Skipperin; Hinnerk der legendäre alte Kapitän, dessen beste Jahre vorbei sind, der vor Erfahrung strotzt. Name Smilla bleibt. → `podcast/figuren.md`, `VISION.md`, `CLAUDE.md` §1, §3
- ✓ **A16** Erst alle Regeln festlegen, dann teuer vertonen. → `CLAUDE.md` §4 (Grundsatz), `docs/fahrplan.md`
- ✓ **A18** Punkt 39 (Qualität der Stimmen) besser formulieren. → `CLAUDE.md` §4
- ✓ **A19** Rahmen der Geschichte: Man gewinnt das Boot (statt „als ob Geld keine Rolle spielt“). → `VISION.md`, `docs/spielkonzept.md`
- ✓ **A20** Die Geschichte ist ein Törn mit der Crew von einem Ort zum nächsten; die Karte ist erfunden, mit guten Orten und Landschaften. Bekannte Orte (Kuttershaven, Brede, Schilfwinkel, Klüverhafen) bleiben als erster Teil der Strecke. → `VISION.md`, `docs/reise.md` HR68
- ✓ **A21** „Praxis mit den Händen“ gehört nicht in die Hörreise (Auto). Hände: Minispiele, Navigation, Zeichnen auf der Karte, Knoten. → `VISION.md` (Grundsatz Lernen), `docs/reise.md` HR64
- ✓ **A22** Neue Aufgaben der Crew: Smilla hat das Lehrbuchwissen und weiß immer, was zu tun ist; Hinnerk ergänzt mit weisen Sprüchen und Hinweisen aus der Praxis; Klabauter sagt nur Quatsch (und plappert Merksätze nach). → `podcast/figuren.md`, `VISION.md` §Crew
- ✓ **A23** Gesprächsmuster der Crew fürs Auto anpassen („Nimm mal den Zirkel“ nur in der Stufe mit Set). → `VISION.md`, `docs/reise.md` HR64
- ✓ **A24** Kajüte neu ordnen (Konzept): in der Mitte die Lernfunktionen, links und rechts Minispiele und Easter-Eggs, ganz links die SKS-Ecke, rechts Funk und Pyro (ausgegraut, antippen macht „Quak“), ganz rechts der Motor mit der Motorkunde. → `docs/spielkonzept.md`, `VISION.md`
- ✓ **A25** „Frei üben“ fliegt aus der Leiste unten und wandert in die Bibliothek der Kajüte; an Deck startet man die Folge über das Boot. → `VISION.md`, `docs/spielkonzept.md`
- ✓ **A28** Denkpausen waren zu lang. Hauptfall ist der Autofahrer, der nicht mitmacht; die Geschichte muss flüssig laufen. Drei Stufen: nur hören · mitreden per Freisprechen · mit Set (Karte, Knotenbrett). Gewählt wird beim Start der Geschichte. → `VISION.md`, `docs/reise.md` HR64, `docs/film-regeln.md` PL6
- ✓ **A30** Heimathafen und Richtung der Reise: wird mit dem neuen Reiseplan festgelegt; Kuttershaven bleibt Start (Widerspruch Flensburg aufgelöst). → `PODCAST_BIBLE.md`, `podcast/figuren.md`
- ✓ **A31** Alle Figuren brauchen mehr Tiefe (Vorgeschichte, Wunsch, Schwäche, wie sie reden). → `podcast/figuren.md` §0
- ✓ **A32** Die Hörreise heißt „Leinen los“ und wird zentral auf dem Startbildschirm über das Boot gestartet. → `VISION.md`, `docs/spielkonzept.md`
- ✓ **A34** Einschätzung, wie die Reise aufgebaut ist und wie lang die Tage sind. → `docs/reise.md` HR69, `docs/fahrplan.md`
- ✓ **A35** Wissen bündeln: Eine Lage (zum Beispiel Polizeikontrolle) löst einen Block aus, in dem die Crew alle Prüfungsfälle zum Thema zügig aufzählt. Spart viel Zeit; die Hörreise wird kürzer und dafür entzerrt. Am Anfang behutsam, dann zunehmend. → `docs/reise.md` HR65, `podcast/schreibkarte.md`
- ✓ **A36** Ausbau des Boots: die Kanone relativ am Ende, unterwegs zwei weitere Gegenstände. → `VISION.md`, `docs/baukasten.md`
- ✓ **A37** Folge 0 entfällt nicht (alte Entscheidung aufgehoben). Gedanken dazu festgehalten: Name eingeben, gemütliche Begrüßung, Box auspacken mit QR-Code, vielleicht in der Bahn. Folge 1 behandelt einen so, als kenne man die Crew schon ein bisschen. → `docs/spielkonzept.md` §Folge 0, `VISION.md`
- ✓ **A38** Die Geschichte beginnt chronologisch mit dem Anmelden des Boots, soweit der Katalog Fragen dazu hat; logische Abfolge über die ganze Reise. → `docs/reise.md` HR68 (Fragen im Katalog prüfen: A70)
- ✓ **A41** Harms erst ab Tag 2: Er stört am Anfang den Fluss, später gibt es mehr Stoff zum Abfragen. → `docs/reise.md` HR70, `docs/film-regeln.md` FK18
- ✓ **A42** Nichts zusätzlich in die Box (kein Kursdreieck, kein Zirkel, keine Kästchen zum Ausmalen); gezeichnet wird auf der Karte beim Navigieren. → `docs/spielkonzept.md`
- ✓ **A44** Aufgaben des Nutzers (Hörtest usw.) an den Umbau anpassen. → `docs/aufgaben-nutzer.md`, `CLAUDE.md` §8
- ✓ **A45** Die Skripte der Folgen gelten selbst als Liste der festen Sätze (nicht jede Zeile in `feste-saetze.md` übertragen). → `docs/feste-saetze.md`
- ✓ **A46** Ungelesenen Teil des Überblicks (Nr. 92–545) selbst durchgehen, ändern, was aus den Antworten folgt, höchstens 20 Punkte vorlegen. → `docs/ueberblick/regelwerk-ueberblick.pdf` Fassung 2 (43 Seiten, 158 Punkte markiert, Teil N mit 32 neuen Punkten Nr. 578–609, zwölf Fragen F1–F12, Liste „Das habe ich entschieden“); Fassung 1 bleibt als `regelwerk-ueberblick-fassung1.*`
- ✓ **A47** Große Rückmeldungen wörtlich speichern. → `docs/rueckmeldungen/`, `CLAUDE.md` R18
- ✓ **A50** Smilla kontert modern: kurze, stichhaltige Argumente und gute Sprüche. Das ist der zweite wichtige Baustein des Humors neben Hinnerks stumpfen Sprüchen. → `podcast/figuren.md`, `podcast/schreibkarte.md`
- ✓ **A52** Die drei Stufen stellt man ein, wenn man die Geschichte startet. → `docs/film-regeln.md` PL6
- ✓ **A54** „Ab 14“ war ein Fehler (es gibt keine Freigabestufe 14): „ab 12“ bleibt als Leitlinie für den Inhalt; ob die Box eine Prüfung braucht, steht in „am Ende klären“. → `CLAUDE.md` §1, `docs/am-ende-klaeren.md`
- ✓ **A56** Architektur jetzt einpflegen, damit danach nur noch abgearbeitet werden muss. → dieser Lauf
- ✓ **A58** Anfang der Geschichte (Entwurf, wird später geschrieben): Man gewinnt auf dem Rummel das Boot; vielleicht folgt ein Spiel um ein Upgrade (ein Feature fürs Boot); dann trifft man auf Harms, den Prüfer. → `docs/spielkonzept.md` §Folge 0
- ✓ **A59** Diese Auftragsliste führen. → `docs/auftraege.md`, `CLAUDE.md` R18
- ✓ **A17 / A55** Moin-Varianten mit echten Stimmen erzeugen und als Hörprobe am Stück testen können; kreativ, mehrere Varianten. → Werkstatt „🎙️ Moin-Hörprobe“ (`moin.js`, `data/moin-hoerprobe.json`, 25 Clips in `audio/moin/` mit Eleven v4, 608 Zeichen; Werkzeug `tools/moin-erzeugen.js`). Befund zu „fast immer das lange Moin“: In der neuen Kajüte (`bord.js` `STIMME.hinnerk.moin`) sind drei von fünf Clips gezogene Moins, und gezogene Clips werden zusätzlich auf 0,8 gedehnt. Wird nach deiner Wahl umgestellt (A67).

## B. Nächster Lauf: Grafik-Tests in der App (Reihenfolge)
- ✓ **A79** (Nutzer, 04.12.2026 abends: „Die Dinge, die ich testen soll, bevorzugt machen. Besonders bei der Grafik Mühe geben. Aber auch die Möglichkeit zurückzugehen.“) Grafik-Tests zuerst, mit besonderer Sorgfalt; jede neue Grafik hat einen Schalter zurück zum bisherigen Bild. → v5.88: Testseite „🧪 Grafik-Tests“ (Werkstatt und 🧪 an Deck), jeder Reiter mit „Vorher/Nachher“, neues Startbild nur per Schalter (aus = alles wie vorher).
- ◐ **A57** (Test gebaut v5.88, wartet auf dein Urteil: Reiter „Räumlich“) Methode finden, mit der die 2D-Welt dreidimensional wirkt: Vogelperspektive, ein bisschen schräg. Als Erstes testen, weil alles andere davon abhängt (Plan in `docs/film-regeln.md` FK22).
- ◐ **A7** (Test v5.88: Knopf „🖋️ Feder laviert / 💧 Weich“ in den Reitern Räumlich, Startbild, Crew läuft) Stil weiterdenken: Die Figuren sind gut; Boot, Wellen usw. im Stil der Figuren zeichnen (könnte die Grafik auch einfacher machen). Zum Vergleich neben dem heutigen Bild.
- ◐ **A33** (Test v5.88: Reiter „Startbild“, Schalter „Als Startbild der App“, „Deck wie bisher“ führt zurück) Startbild: Das Boot fährt, die Wellen ziehen schnell vorbei, ganz leises Motorgeräusch; Antippen des Boots startet „Leinen los“.
- ◐ **A13** (Test v5.88: Knopf „Smilla ans Steuer“; v5.91 im Film-Player als Bühnenprobe mit `[[GEH: smilla > steuer]]`; in die Folgen kommt es mit dem neuen Tag 1) In der ersten Szene geht Smilla ans Steuer und löst Hinnerk ab (schon beim letzten Mal gesagt!).
- ◐ **A14** (Test v5.88: Reiter „Crew läuft“; v5.91 Marke `[[GEH: wer > platz]]` im Film-Player, geprüft im Bühnentest) Figuren laufen frei übers Boot: feste Punkte an Bord (Niedergang, Vorschiff, Mitte, Steuer, Heck), im Skript eine Marke wie „Smilla geht ans Steuer“; auch „über Bord gehen“; Gegenstände lassen sich leicht animieren; die Leute bewegen sich, während der Film läuft (flexibel gebaut statt fester Animationen). Plan: `docs/film-regeln.md` FK23.
- ◐ **A15** (v5.90: als Kajüte der App eingebaut, Standard an, Knopf „↩ Kajüte wie bisher“; wartet auf dein Urteil) Kajüte als Schnitt durchs Boot: unten der Kajütboden, etwa auf Kniehöhe abgeschnitten; steht Hinnerk, ist über ihm nicht mehr viel Platz, darüber das Deck mit allem, was dort passiert. Beim Wischen nach links und rechts sieht man den Schnitt durchs ganze Boot. Die Kajüte wird dadurch kleiner, weniger Einzelheiten.
- ◐ **A53** (v5.90: Schnitt-Kajüte im Stil Feder laviert, neu gezeichnet, Knotenbrett mit den echten Knotenbildern; wartet auf dein Urteil) Die Kajüte im neuen Stil.
- ◐ **A24b** (v5.90 in der App: SKS · Spiele · Lern-Mitte · Spiele · Funk/Pyro · Motor; Funk, Pyro und gesperrter SKS machen „Quak“; die Motorkunde selbst fehlt noch) Neue Ordnung der Kajüte einbauen (Konzept aus A24), Funk/Pyro ausgegraut mit „Quak“.
- ✓ **A25b** Leiste unten ohne „Frei üben“ einbauen; Deck startet die Folge. → v5.90: Leiste „Deck · Kajüte“; Frei üben über die Bibliothek der Kajüte (in der bisherigen Kajüte über die Seekiste); auf der Seite „Frei üben“ leuchtet „Kajüte“.
- ✗ **A43** (gestrichen 06.12.2026, A132) Eine kurze Szene von etwa 3 Minuten aus einer bestehenden Folge vertonen, um Credits pro Minute und den Klang zu messen; der Nutzer prüft den Verbrauch. Die echte Vertonung erst nach dem Umbau (A16).

## B2. Rückmeldung zu den Grafik-Tests (04.12.2026, nach v5.88; Wortlaut Nachricht 5)
- ✓ **A80** „Der Bildschirm flackert.“ → v5.89: Ursache gefunden und behoben (beim Gehen wurde der ganze Figuren-Vorrat bei jedem neuen Schritt neu geschrieben, dann blitzten alle Figuren kurz weg; jetzt werden neue Figuren nur angehängt). ❓ Bitte am Handy prüfen, ob es weg ist; sonst Stil „💧 Weich“ testen (ohne Tusche-Filter).
- ✓ **A81** Die Seitenansicht grafisch anpassen. → v5.89: Seite kommt jetzt aus demselben 3D-Boot (Ansicht „↔️ Seite“), Licht von vorn.
- ✓ **A82** Daraus auch die Heckansicht und die Unterwasseransicht des Boots; beide braucht man für Erklärungen. → v5.89: „⬆️ Heck“ und „↔️ Seite“ zeigen das Unterwasserschiff mit Kiel, Skeg, Motorschaft und Schraube durchs Wasser.
- ✓ **A83** Hinnerk verschwindet vorn unterm Deck; prüfen, ob so ein Fehler öfter auftritt. → v5.89: Ursache war die Reihenfolge beim Zeichnen (Figur weiter weg als die Bootsmitte wurde vor dem Deck gezeichnet). Jetzt wird jedes Boot als Ganzes sortiert: Rumpf und Deck immer zuerst, alles an Bord danach. Geprüft an Vorschiff, Bug, Gangbord, Cockpit, Steuer, Wasser (schräg, Seite, Heck).
- ◐ **A84** (v5.91: Orte `raum-see`, `raum-hafen`, `raum-seite`, `raum-heck`, `…-schnitt` im Film-Player; Tag 1 nutzt sie mit dem Neuschreiben, G3) Mit diesen Ansichten (schräg, Seite, Heck) und dem 3D bauen wir die Geschichte. → nächster Lauf: Filmbühne auf die Raum-Bühne umstellen (Orte und Ansichten als Bühnenbilder, Marke `[[GEH]]`).
- ✓ **A85** Das neue Bild kommt auf den Startbildschirm. → v5.89: Startbild „Leinen los“ ist Standard; aus in den Grafik-Tests (Reiter Startbild) oder mit „Deck wie bisher“.
- ✓ **A86** Die Kajüten-Tests nicht gefunden. → v5.89: Die Reiter brechen jetzt um, „Kajüte“ ist auf jedem Handy sichtbar (vorher rutschte der Reiter auf schmalen Bildschirmen aus dem Bild).
- ◐ **A87** (v5.90: `kajschnitt.js`, Hauptraum füllt am Handy den Bildschirm, Vorschiff und Räume unter dem Cockpit niedriger, darüber Vordeck und Cockpit mit Reling, Steuer, Rettungsring, Flagge; wartet auf dein Urteil) Kajüte: den Hauptraum kaum verkleinern, aber die Seiten umstrukturieren und tiefer setzen, wie anfangs beschrieben (Schnitt durchs Boot: in der Mitte die Kajüte in voller Höhe, vorn und hinten tiefer unter Deck, darüber das Deck). → nächster Lauf, in der echten Kajüte der App.
- ☐ **A88** Den Rest so wie vorgeschlagen; den nächsten Lauf so planen, dass vom ganzen Input am meisten ankommt. → Plan in `CLAUDE.md` §8 „Jetzt dran“ und `docs/fahrplan.md`.

## B3. Rückmeldung 05.12.2026 (nach v5.89; Wortlaut Nachricht 6)
- ✓ **A89** (v5.90: Grafik-Tests → Crew läuft → „Ansicht“: Seite und Heck aufs Wasser, Seite und Heck im Schnitt) Seite und Heck als Schnitt sind gut für Erklärungen (Radeffekt usw.). Zusätzlich dieselben Ansichten „aufs Wasser“ wie früher: Das Unterwasserschiff sieht man nicht oder kaum.
- ✓ **A90** (v5.90: Knopf 🔍 Total · Halbnah · Nah in allen Ansichten; dazu Name und Heimathafen am Spiegel, Heckkorb, Klampen, Rumpf ohne Nähte, schlankerer Mast) Näher ans Boot herangezogene Einstellungen als Test, damit man sieht, welche Details am Boot noch fehlen.
- ◐ **A91** (v5.90: alle SVG-Filter aus dem bewegten Bild genommen; bitte am Handy prüfen, ob es noch flackert) Das Flackern ist noch leicht.
- ◐ **A92** (v5.90: Kajüte als Schnitt und Leiste erledigt; offen: Filmbühne auf die Raum-Bühne, Messung der Vertonung) „Mach jetzt weiter“ mit dem Plan (Kajüte als Schnitt, Leiste ohne „Frei üben“, Filmbühne auf die Raum-Bühne, Messung der Vertonung).

## B4. Rückmeldung 05.12.2026 (nach v5.90; Wortlaut Nachricht 7)
- ◐ **A93** (v5.91: jeder Raum als Kasten mit Boden, Decke und Seitenwänden zum Fluchtpunkt; Ebenen verschieben sich beim Wischen; warmes Holz, Lampenlicht, rote Sitzecke mit rundem Tisch, karierte Gardinen, Wimpel, Teppich, Laternen; bitte am Handy urteilen) Schnitt-Kajüte: Tiefe und das Dreidimensionale fehlen; die Gemütlichkeit (cozy) der bisherigen Kajüte soll wieder da sein, schon allein von den Farben.
- ◐ **A94** (v5.91: Antwort ja: Farben und Name kamen schon aus der Werft, jetzt auch alle 17 Extras und die Laternen; Grafik-Tests „🎨 Farbe“ und „🧰 Extras“ zum Ausprobieren; ein anderer Bootstyp (Upgrade) ist vorbereitet, aber noch nicht gebaut) Boot draußen: Ist es jetzt ersetzbar? Wenn ja, anpassbar machen (customizable).
- ◐ **A95** (v5.91: runde Bullaugen, Frontscheibe mit Wischer, Niedergangstür, Scheuerleiste, Wasserpass, Fußleiste, Seereling mit Stützen, Vorluk, Cockpitplanken, Pinne am Außenborder, Motor mit Zierband und Platte) Mehr Mühe beim Boot, vor allem nah herangezoomt fehlen noch viele Einzelheiten.
- ✓ **A96** In der Kajüte runde Bullaugen, passend zum Boot. → v5.91: drei runde Bullaugen mit Messingring in Kajüte und am 3D-Boot (wie in boot.js).
- ◐ **A97** (v5.91: Filmbühne kann die Raum-Bühne zeigen, Marke `[[GEH]]`, Bühnenprobe „Smilla übernimmt das Steuer“; offen: Messung der Vertonung A43, dann Reiseplan neu) „Setz das um und fahr mit dem Rest fort“ (Plan: Filmbühne auf die Raum-Bühne mit `[[GEH]]`, Messung der Vertonung A43, dann Reiseplan neu).

## B5. Rückmeldung 05.12.2026 (nach v5.91; Wortlaut Nachricht 8)
- ✓ **A98** (v5.92: SKS-Abteil entfernt; ist der SKS gewählt, steht „Frei üben · SKS“ an der Bibliothek und ein Sextant auf dem Kartentisch) Kein eigenes SKS-Abteil: Wer den SKS lernt, findet die SKS-Dinge in der Mitte (Lernfunktionen gelten für den gewählten Schein).
- ✓ **A99** Weniger Aufteilung, das Boot insgesamt etwas kleiner. → v5.92: drei Bereiche statt sechs (Vorschiff, Hauptraum, Achterkajüte), Boot rund ein Viertel kürzer.
- ◐ **A100** (v5.92: ein durchgehender Raum mit zwei Türen; im Schnitt der Sturz von der Decke herunter, dahinter der Türrahmen mit aufgeklappter Tür und Bullauge; Perspektive wandert beim Wischen mit; bitte urteilen) Zwischenwände als Schnitt durch eine Tür: oben der Sturz von der Decke herunter, dazu der Türrahmen, auch nach hinten; das Ganze eher wie ein Raum, vielleicht eine Tür, durch die man geht.
- ◐ **A101** (v5.92: weniger Dinge: ohne Dartscheibe, Bild, Uhr, zweite Spielecke; Schilder nur an Funktionen) Insgesamt aufgeräumter (die wichtigen Funktionen sind gut).
- ✓ **A102** (v5.92: Antippen fährt heran, unten eine Karte mit „Los“ und „Zurück“; Eggs und Gesperrtes wirken sofort) Beim Antippen einer Funktion fährt die Kamera heran wie in der bisherigen Kajüte.
- ◐ **A103** (v5.92: vier Wasser-Stile Feder laviert, Glasplatten, Kinderbuch, Aquarell neben „Jetzt“; Wetter Morgendunst, Nebel, Abendgold, Nacht mit Lichtern, Regen; in den Grafik-Tests 🌊 und 🌦, gilt auch fürs Startbild und die Filmprobe; wartet auf deine Wahl) Boot draußen mit mehr Liebe, besonders Wellen, Nebel usw.: herumexperimentieren, mehrere Vorschläge, am bisher gewünschten Stil orientiert (wieder etwas zurück zum Stil), alles zum Testen umschaltbar.
- ✓ **A104** (im Bericht v5.92 beantwortet) Frage: Was sind danach die nächsten Schritte? (im Bericht beantworten)

## B6. Rückmeldung 05.12.2026 (nach v5.92; Wortlaut Nachricht 9) – Grafik hat höchste Priorität
- ◐ **A105** Umschalter praktischer: ohne Scrollen, als Kombination umschaltbar: Perspektiven, Wetterlagen, Wellenlagen, Tageszeiten. → v5.93: Leiste oben auf der Bühne (📷 Blick, 🔍 Nähe, 🌊 Wellen, ☁️ Wetter, 🕒 Tageszeit, 🎨 Stil, 🖋️ Zeichnung, 🚤 Boot), Seite scrollt nicht mehr; wartet auf den Handy-Test.
- ◐ **A106** Glasplatten-Stil richtig herausarbeiten (mehr Mühe). → v5.93: Wasser auf der Grafikkarte, Licht in weichen Stufen mit Scheibenkanten, Dunst in Stufen, Lichtpunkte, Glanz auf der vordersten Scheibe; Urteil des Nutzers offen.
- ◐ **A107** Fehler: Die Lichtbahn (vom Mond bzw. der Sonne) geht bis in den Himmel hinauf. → v5.93: Glitzerpfad wird je Bildpunkt auf dem Wasser berechnet (nie im Himmel), ohne WebGL nur unterhalb des Horizonts; Handy-Test offen.
- ◐ **A108** Nachts spiegelt sich das Boot leicht im Wasser. → v5.93: Spiegelbild der Frieda (umgedrehte Höhe, in Streifen gebrochen; nachts und bei ruhigem Wasser deutlicher), Lichter spiegeln sich als Bahn; Handy-Test offen.
- ◐ **A109** Wellen überarbeiten; das Boot schaukelt in den Wellen. → v5.93: sechs Wellen je Seegang (Spiegelglatt, Leicht, Mittel, Rau), Boot hebt, nickt und rollt auf denselben Wellen, Tonnen tanzen, in der Seitenansicht schneidet die Wasserlinie den Rumpf; Handy-Test offen.
- ◐ **A110** Richtig viel Mühe, Grundlage für alle weiteren Animationen; im Internet nach geeigneten Methoden recherchieren und sie sich aneignen. → v5.93: Recherche (Toon-Wasser, Sonnenglitzer, Mehrebenen-Kamera) umgesetzt in `wasser.js`; Quellen im Bericht und in `docs/code-karte.md`.
- ◐ **A111** Kajüte: Aufteilung nach Schnitten echter Boote dieser Größe (Pantry, Funkstand bzw. Navigation, Salon …) wahrheitsgetreuer; einfache Skizzen mit Aufteilungen zum Entscheiden. → v5.93: Skizzen A–D in `docs/entwuerfe/kajuete-aufteilung.html`, Fragen K1–K4; Entscheidung des Nutzers offen, dann Umbau von `kajschnitt.js`.

## B7. Rückmeldung 05.12.2026 (nach v5.93; Wortlaut Nachricht 10)
- ◐ **A112** Das neue Wasser ist zu realistisch: den alten Grafikstil beibehalten, ruhig comichafter und unnatürlicher, wie das alte 2D am Startbildschirm; die Wellen zur Auswahl dort (v5.92) waren alle besser. → v5.94: die gezeichneten Wellen von v5.92 wieder wählbar (Glasplatten, Feder, Kinderbuch, Aquarell, Bisher); Shader ohne Spiegelung und Glanz, Himmel in Stufen; Urteil offen.
- ◐ **A113** Glasplatten gefallen am besten, aber da ist noch viel Arbeit. → v5.94: drei Glas-Varianten im Comic-Stil zum Vergleichen (Glasscheiben = Standard, Glas-Comic, Glasbänder); Wahl des Nutzers offen.
- ◐ **A114** Die weiße Strichlinie um das Boot weg (macht keinen guten Eindruck). → v5.94: gestrichelte Schaumlinie und weiße Lichtkante entfernt; Handy-Test offen.
- ◐ **A115** Der Rumpf zeigt die einzelnen Stückelungen in der Rundung: als ein Teil zeichnen. → v5.94: `rumpfGlatt()` zeichnet die Rumpfwand als eine Fläche mit weichem Lichtverlauf, Streifen als ein Band; Handy-Test offen.
- ◐ **A116** Die Leute gehen manchmal und gleiten manchmal über das Boot: immer mit Gehbewegung; mehr Auswahl an Bewegungen. → v5.94: Ursache: von vorn und von hinten gab es keine Beinbewegung; jetzt in allen Richtungen; Gangart wählbar (🚶), Winken, in die Kajüte und wieder heraus.
- ◐ **A117** Am Ruder haben sie den Ruderhebel (die Pinne) wirklich in der Hand. → v5.94: die Pinne endet in der Hand (`FIGUREN.handPinne`), von oben, von der Seite und von achtern; Handy-Test offen.
- ◐ **A118** Beim Hineingehen in die Kajüte bücken sie sich. → v5.94: Pose „buecken“ in allen Ansichten; am Niedergang erst bücken, dann hinab und ausblenden; Herauskommen gebückt, dann aufrichten.

## B8. Rückmeldung 05.12.2026 (nach v5.94; Wortlaut Nachricht 11)
- ◐ **A119** Das Umschalten der Perspektiven (Seitenansicht usw.) ist nicht mehr zu finden: sichtbar machen. → v5.95: feste Blick-Leiste unten auf der Bühne (Hafen, Weit, See, Seite, Heck, Schnitt Seite, Schnitt Heck, Alt); Vorher/Nachher oben im Kopf; Handy-Test offen.
- ◐ **A120** Die Wellen gefallen nicht: mehrere Schichten hintereinander wie im alten Glasscheibenstil; gern auch eine andere Möglichkeit zum Vergleich. → v5.95: `kulissen.js`, Wellenreihen hintereinander mit Glanzstrichen wie `film.js` (Standard „Glas-Reihen“), dazu „Papiertheater“ (klare Kanten, Schatten); von der Seite stehen vordere Reihen vor dem Boot; Urteil offen.
- ◐ **A121** Bei rauer See müssen die Wellen wirklich deutlich sichtbar sein. → v5.95: mittlere und raue Wellen höher (auch fürs Schaukeln), große Kämme, Schaumkronen und Gischt; Handy-Test offen.

## B9. Rückmeldung 05.12.2026 (nach v5.95; Wortlaut Nachricht 12)
- ◐ **A122** Papiertheater ist der Weg: weiter daran arbeiten (früher gab es schon bessere Ergebnisse, Glasbühne „Papiertheater“), die anderen Wasser-Stile löschen, innerhalb des Papier-Stils Verbesserungen und Auswahl anbieten. → v5.96: alle anderen Wasser-Stile und das Grafikkarten-Wasser gelöscht; vier Papier-Arten (Papiertheater, Scherenschnitt, Bemalter Karton, Kinderbuch-Papier), Kämme rund/spitz/mit Locke, Reihen wenige/mittel/viele; Schatten zwischen den Reihen, Papierstruktur, Rahmenschatten, unregelmäßige Kämme; Urteil offen.
- ◐ **A123** Schnitte: statt eigener Welle davor dieselben Wellen wie sonst, im Schnitt durchsichtig, damit man das Unterwasserschiff sieht. → v5.96: die eigene Glaswelle ist weg; im Schnitt stehen dieselben Wellenreihen vor dem Boot, die erste als durchsichtiger Wasserkörper, die übrigen nur als Kämme; Handy-Test offen.
- ✓ **A124** Frage beantworten: Wie aufwendig ist es, die Animationen jetzt zu bauen und später zu ändern, wenn schon Folgen da sind? → im Bericht v5.96 beantwortet: Folgen sagen nur, was passiert (Ort, Blick, wer geht wohin, Wetter); wie es aussieht, zeichnet die Bühne. Stil ändern später = einmal, gilt für alle Folgen; teuer werden nur neue Handlungen und Orte und eigens gezeichnete Einzel-Animationen.

## B10. Rückmeldung 05.12.2026 (nach v5.96; Wortlaut Nachricht 13)
- ◐ **A125** Die Schiffsschraube sitzt in der Seitenansicht auf der falschen Seite und ist von achtern eine Scheibe: eine echte Schraube zeichnen. → v5.97: in der App (Schnitte) Schaft, Getriebe, Antiventilationsplatte, Schraube mit drei Blättern hinter dem Getriebe (`raum.js` `antrieb`); im Baukasten `schraube()` für alle Boote. Handy-Test offen.
- ⏸ **A126** Kajüte größer und kantiger, die Proportionen in die Kajüte übernehmen. In diesem Lauf ausdrücklich weggelassen („Lass das mit der Kajüte in diesem Lauf weg“).
- ◐ **A127** Das Schiff in 3D mit wechselbaren Gegenständen versehen: gut platzierte Dinge auf dem Rumpf, Leinen usw., im gewünschten (Papier-)Stil, auch die Tiere. → v5.97: Entwurf `docs/entwuerfe/boote.html` mit Gegenstands-Bibliothek (`boote/dinge.js`) auf festen Plätzen jedes Bootes.
- ◐ **A128** Wenn es weniger Leistung braucht: das Grafik-Beispiel als Datei im Browser. → v5.97: eigene Seite `docs/entwuerfe/boote.html`, nicht in der App.
- ◐ **A129** Am Schiff arbeiten, mehrere Vorschläge, das ganze Schiff neu denken: mit schnellen Unteragenten drei ganz unterschiedliche Boote. → v5.97: Kutter „Hertha“, Flitzer (Konsolenboot), Segler, dazu die Frieda von heute zum Vergleich. Urteil des Nutzers offen.
- ◐ **A130** Die Boote müssen modular austauschbar sein, mit den Upgrades, die es wirklich gibt, und Gegenständen. → v5.97: gemeinsamer Kern `boote/kern.js` (Kamera, Rumpf, Plätze), jedes Boot ein eigenes Modul mit Upgrades und Plätzen; Gegenstände passen auf jedes Boot.
- ✓ **A132** Messung der Vertonung (A43) aus dem Plan streichen (Nutzer 06.12.2026: „4. Messung rausstreichen“). → v5.97: aus dem Plan in CLAUDE.md genommen.
- ☐ **A131** (Kern dafür vorbereiten: Dinge von der Bordwand verdecken lassen, Plätze je Ausbau, Clip-Hilfe; Hinweise der Unteragenten) Im nächsten Schritt einbauen, dass das Boot im Spiel gewählt werden kann (hängt mit A40/A51 zusammen: Rummel, Bootstypen als Preis).

## B11. Antworten 06.12.2026 (nach v5.97)
- ✓ **A133** Die jetzigen Boote reichen. Solange alles tauschbar bleibt, kümmern wir uns später um die Boote. Standard bleibt erstmal die Frieda.
- ☐ **A134** Am Anfang kann man sich seine Frieda aussuchen (Bootstyp wählen, sie heißt Frieda). Gehört zum Einbau A131.
- ◐ **A135** Wasser: Papier; bei ruhiger und meist bei mittlerer See runde Kämme, bei rauer See und bei Bedarf spitz. → v5.98: Kammform „Nach Seegang“ als Standard (raum.js `kammFuer`), von Hand umschaltbar.
- ✓ **A136** Der Segler kommt erst mit dem SKS; zum Testen bleibt er dabei.
- ◐ **A137** Noch ein Boot bauen: die alte Frieda behalten und eine neue Frieda bauen, Platz für 4 Personen an Bord, zwei Top-Vorschläge. → v5.98: „Neue Frieda A“ (Stahl-Motorkreuzer) und „Neue Frieda B“ (Kajütboot) im Boots-Entwurf. Wahl des Nutzers offen.

## B12. Rückmeldung 06.12.2026 (nach v5.98; Wortlaut Nachricht 15)
- ◐ **A138** Frage zu G2: Macht der Reiseplan mit Wissens-Blöcken Sinn? Fragethemen suchen, Beispiele nennen. → im Chat beantwortet (Beispiele aus `data/sbf.json`).
- ◐ **A139** (HR72 eingetragen; gilt ab G3) Neue Regel: Die erste Folge ist nur 5 Minuten lang und kein Intro mehr, sondern geht richtig los; weniger Fragen, gemütlich in die Folge starten.
- ✗ **A140** (gestrichen 11.12.2026, A174: „Scheiß auf den Rummel“; ergänzt in A153; v5.99: Story-Entwurf docs/folge-0.md, Rummel-Probe rummel.js) G5 zuerst: Dosenwerfen auf dem Rummel mit 5 Versuchen, jeder Treffer ein Punkt; ein Boot kostet 3 Punkte, für die übrigen 2 gibt es eine Verschönerung; wer nur 3 trifft, bekommt das Boot ohne Extras.
- ✓ **A141** (v5.99: Tests und alte Folgen nur noch in der Werkstatt) App aufräumen: veraltete Tests in die Werkstatt.
- ✓ **A142** Fragen beantworten: Wo ist die Moin-Hörprobe (A67)? Was ist K1–K4? Welche Running Gags stehen zur Auswahl? → im Chat beantwortet.
- ✓ **A143** Die Fragen F1–F12 im Chat zum Beantworten aufschreiben. → im Chat.
- ✓ **A144** Neue Frieda: A und B beide zur Auswahl.
- ✓ **A145** (v5.99) Boots-Seite: Gegenstände lassen sich schwer testen, die Auswahl verdeckt den Bildschirm und man kann immer nur eins auswählen.
- ✓ **A146** (geklärt in A154–A156, v5.99) Den Stil in die App einbauen; die untere Leiste immer beibehalten; am Startbild das „Rennen“, wenn man die Folge abspielt (genauer klären); Einstellungen hinter einem Einstellungssymbol, dort grafisch logisch aufgebaut und kommentiert.

## B13. Entscheidungen 06.12.2026 (Wortlaut Nachricht 16)
- ✓ **A147** (v5.99 Vorschlag, v6.00 freigegeben und eingebaut) G2 Mittelweg: nicht 60 Fragen in einem Block. Jeden Block einzeln bewerten, am Ende eine Mischung aus Blöcken und flüssiger Geschichte. Gründlich in die Lernforschung gehen und vorschlagen, was für menschliches Lernen am besten ist. Die Anmeldung gleich am Anfang ist sinnvoll.
- ✓ **A148** (ab v5.99 im Bericht) Links zu Entwurfsseiten wieder direkt im Chat zum Anklicken (wie früher).
- ☐ **A149** Kajüte: eine Aufteilung für alle Boote (nicht je Boot eine eigene). Gesteuert wird je nach Boot (Rad oder Pinne). Dazu ein kleines Beiboot mit Außenborder zum Üben (geprüft wird meist mit Außenborder); es ist nicht von Anfang an dabei, mit ihm fährt man z. B. den Hafen an. K4 (WC) entfällt.
- ✓ **A150** Running Gags: Hinnerks unmoderne Witze, Smillas Konter, Backbords Unfug; dazu die Sprüche, mit denen die Crew dich blöd anredet. Der Rest kommt mit Besuch und Geschichte; sonst sinnvolle Geschichten mit Erfahrung.
- ✓ **A151** F3 entfällt (Smillas Wechsel aufs Segelschiff). F4 bleibt (Harmsoog als Ziel). F5 entfällt (keine Frist), die Story und ihre Aufteilung werden neu überlegt. F6 erledigt; auch die alte Frieda ist wählbar (drei zur Wahl). F7, F8, F11 wie vorgeschlagen. F9: Quirin als längerer Gast im Binnenteil, Jasper vermutlich nicht nötig. F12 entfällt.
- ✓ **A152** (HR71) Folgen eher 15 bis 20 Minuten lang (viel Info).
- ✗ **A153** (gestrichen 11.12.2026, A174; v5.99: rummel.js) Rummel: Wer weniger als 3 trifft, versucht es nochmal; nicht zu schwer. Vielleicht ein besseres Spiel als Dosenwerfen, oder mehrere Buden zur Auswahl; das Boot gibt es nur an einer Bude. Rummel, Werft usw. müssen noch nicht perfekt sein: einfache Animationen, es geht um die Story und wie man in der Geschichte landet.
- ✓ **A154** (v5.99) Den Stil in die App einbauen: Raum-Bühne mit Papier-Wasser und gewähltem Boot als Startbild an Deck.
- ✓ **A155** (v5.99) Das Rennen mit dem Prüfungsboot (Animation mit Harms) bleibt am Startbild.
- ✓ **A156** (v5.99) Leiste unten bleibt (in der Folge weg) für Kajüte und Deck wie bisher, aber in Dritteln: ein neues, kleineres Drittel für die Werft (Boot bearbeiten mit den Dingen, die man hat, upgraden).

## B14. Rückmeldung 06.12.2026 (nach v5.99; Wortlaut Nachricht 17)
- ✓ **A157** (v6.00: werft2.js) Werft in der Leiste: nicht die alte Werft, sondern die, in der man sein Boot verschönert (Boots-Baukasten mit Upgrades und Dingen). Für den Anfang kann man dort auch das Boot wechseln.
- ✓ **A158** (v6.00: data/lernplan.json, tools/lernplan-bauen.js) Lernplan freigegeben: „Du baust das jetzt so ein.“
- ✓ **A159** Folge 0 freigegeben („wird schon so passen“); die Spiele passen.
- ✓ **A160** (v6.00) Preisbude: kleines Bild beim Auswählen des Preises, weniger Text, mehr intuitiv (sonst wählt man das Boot blind).
- ✓ **A161** (v6.00) Startseite: das Boot wieder in der Seitenansicht wie früher, mit dem netten Hintergrund mit den Häusern.
- ◐ **A162** (v6.01 Entwurf) Kajütenskizzen sind gut; anpassen, weil man im Schnitt immer nur eine Seite sieht (etwas gekünstelt). Fünf neue Aufteilungen A–E in `docs/entwuerfe/kajuete-schnitt.html` (A164), Wahl des Nutzers offen.
- ✓ **A163** „Starte jetzt richtig los.“
- ✓ **A164** (v6.01, Frage, Nachricht 18) Sind die Boote in den Folgen austauschbar, oder brauchen Folgen mit anderen Booten wieder Rechenleistung? Antwort im Bericht v6.01: Die Folgen sind kein Video, das Handy zeichnet sie beim Abspielen; ein anderes Boot kostet keine Rechenleistung und keine Credits. Heute zeichnet die Filmbühne aber noch die alte Frieda (`boot.js`), das Werft-Boot fährt nur an Deck. Kosten entstehen nur, wenn der gesprochene Text vom Boot abhängt (Pinne oder Rad): dann neutral schreiben oder wenige Sätze doppelt vertonen. Umbau als **A167**.
- ◐ **A165** (v6.01; durch A172 überholt) Kajüte: Vorschläge überarbeiten, Mischung aus Realismus und alles unterbringen, wieder Varianten, ganz wenig Aufwand in die Ausgestaltung, erst Proportionen und Aufteilung, im Browser zeigen. Entwurf `docs/entwuerfe/kajuete-schnitt.html` (A–E, Schnitt und Grundriss, Kunstgriffe gezählt); wartet auf die Wahl.
- ✓ **A166** (v6.01) Ganze Crew immer sichtbar an Deck („2. Ja“): Hinnerk steuert, Smilla auf einem eigenen Platz, Backbord vorn (`raum.js` `kitPlaetze`, alte Frieda mit Backbord auf dem Vorschiff).
- ◐ **A168** (v6.01 Entwurf) Crew besser ausarbeiten, im Browser: Aussehen unter Deck, an Deck, bei verschiedenen Wetterlagen, Bilder genügen. Entwurf `docs/entwuerfe/crew-bilder.html` (fünf Lagen mit Hinnerk, Smilla, Backbord, Klabauter); Rückmeldung offen, danach in `figuren.js` übernehmen (A73).
- ☐ **A167** (aus A164) Filmbühne zeichnet das Werft-Boot (`S.boot`) statt der festen Frieda; Szenen nennen Plätze (Steuer, Cockpit, Vorschiff) statt Koordinaten; Lehr-Animationen bleiben beim neutralen Boot; Sprechtexte boots-neutral oder kurze Varianten (Pinne/Rad).
- ✓ **A169** (v6.02) (Nachricht 19, 11.12.2026) **Nur ein Hauptboot**, das mit Extras versehen werden kann („dann passt alles zusammen, wir können die Animationen super machen“). Ersetzt die Bootswahl aus A133, A157 (Werft: Boot wechseln) und die Preiswahl im Rummel (A153, A160). Offene Fragen im Bericht v6.01 (Nachtrag).
- ✓ **A170** (v6.02) Die erstellten Boote (Frieda heute, Frieda A und B, Flitzer, Segler) bleiben und kommen bei Bedarf in die Geschichte (Nachbarn, Gäste, Charterboot).
- ✓ **A171** (v6.02) Favorit ist der **Kutter**; etwas größere Kabine machen.
- ✓ **A172** (v6.02 Entwurf `docs/entwuerfe/kajuete-kutter.html`, K1–K3; Nutzer wählt „eher Variante 1“, weiter in A176) Danach die **Kajüte** bauen (ersetzt die Wahl aus A165): ggf. zwei Seiten, man kann sich „umdrehen“ und die Innenansicht der anderen Seite ansehen; dort z. B. SKS oder andere Dinge, so muss nicht alles an eine Seite. Das Wichtigste bleibt an der Hauptwand.
- ◐ **A173** (Nachricht 20) Bücher auf die Hauptseite (dort lernt man selbst, gut erreichbar), aber kein so großes Bücherregal wie früher. In allen Entwürfen K1–K3 umgesetzt.
- ✓ **A174** (v6.02, Nachricht 20) „Das fällt jetzt weg. Scheiß auf den Rummel.“ Rummel gestrichen (Werkstatt-Knopf entfernt, `rummel.js` bleibt im Repo); A140, A153 gestrichen. Der Kutter heißt Frieda (Frage 1: ja), Rad im Steuerhaus und Pinne im Beiboot (Frage 2: ja, die Geschichte wird ohnehin neu gebaut, nach den Lernblöcken), andere Boote nur in der Werkstatt (Frage 5: ja).
- ✓ **A175** (v6.02, Nachricht 20) Umdrehen in der Kajüte per Knopf unten, wo der Daumen gut hinkommt (kein Wischen).
- ✓ **A176** (Nachricht 21; v6.03 in der App gebaut: `kajschnitt.js`, zwei Wände, ↻ Umdrehen) Kajüte nach Variante 1, aber neu aufgeteilt: Niedergang ins Steuerhaus, das Steuerhaus mit dem erhöhten Bereich verbunden (ein erhöhter Salon); dort auch eine Küche, auf der 2. Seite. Motor sitzt etwas unten (gut). Am Durchgang zu den Schlafräumen vorn ein Dusch-WC. Vier Schlafplätze: eine Master-Koje vorn, am Gang hinten zum Motor auf einer Seite ein eingebautes Stockbett. „Bau nochmal den Plan. Wir können das Boot später an die Kajüte anpassen.“ Entwurf `docs/entwuerfe/kajuete-plan.html`.
- ✓ **A177** (v6.03: Salon im Steuerhaus als ein Aufbau, Mast vorn, Außenfahrstand achtern, Maßstab 10,5 m) (aus A176) Das Boot später an die Kajüte anpassen (Kutter länger und höher, erhöhter Salon statt Kajütaufbau und Steuerhaus getrennt), wenn der Plan steht.
- ☐ **A178** (Nachricht 22, 12.12.2026) „Wir legen das mit dem Boot ab und konzentrieren uns im nächsten Lauf auf den Bau der neuen Story.“ Boot und Kajüte (A167, A176, A177) ruhen bis danach. Fragen zur Story im Chat gestellt (S1–S8).
- ◐ **A180** (Nachricht 24, 12.12.2026) „Jetzt die grafischen Änderungen an Kajüte etc. Arbeite alles ab, alles, wo noch Fragen offen sind, hinten anstellen und fragen. Nichts bearbeiten, wo noch was offen ist und meine Entscheidung ohnehin das Neugestalten fordert.“ → v6.03: Kajüte nach dem Plan (A176), Boot angepasst (A177), Mund (A76). Zurückgestellt, weil die neue Story sie ohnehin neu verlangt: Filmbühne mit dem neuen Boot (A167), Lektorats-Reste der alten Folgen (A71), Crew läuft auf dem neuen Boot (A13, A14). Offen mit Frage: Crew-Bilder (A168), Story-Bogen (A179).
- ◐ **A179** (Nachricht 23, 12.12.2026: „Passt“) S1–S8 wie vorgeschlagen (E39): Hinnerk verkauft dir die Frieda für einen Euro und fährt mit, bis du den Schein hast; Sommer-Törn über 26 Hörtage statt „sieben Tage“; Brede-Bucht bleibt, Route von Hafen zu Hafen nach dem Lernstoff; Ende mit der Prüfung bei Harms im Heimathafen, danach übergibt Hinnerk das Steuer; Harms als strenger Prüfer über Telefon, Funk und am Steg; Klabauter von Anfang an; alte Folgen neu schreiben, gute Szenen dürfen wiederkommen; erst Story-Bogen, dann Hörtag 1 und 2 mit Lektorat. → Story-Bogen `docs/story-bogen.md` (Entwurf, wartet auf Freigabe).
- ◐ **A181** (Nachricht 25, 12.12.2026) „Arbeite an allem weiter. Story, Grafik, Funktionen. Mach selbst eine Prioritätenliste und go.“ → v6.04: Hörtag 1 „Ein Euro“ und Hörtag 2 („Hilkes Ordner“, „Eine Hand fürs Boot“) geschrieben, Lektorat, in der App als neue Hörreise (alter Film-Tag 1 unter „Alte Folgen und Tests“); Beiboot mit Außenborder (A149, in der Werft wählbar). Offen: Freigabe des Story-Bogens, Hörtest, Hörtag 3 ff.
- ✓ **A182** (Nachricht 26, 12.12.2026) „Entscheidungen kurz erklären, nicht nur die Nummer hinschreiben. Spannungsbogen hier erklären.“ → im Chat beantwortet; Vorschlag dazu: in der Mitte der Reise (Tag 9–16) zwei Spuren von Hinnerks Augen und eine Drohung von Harms (wartet auf Antwort).
- ◐ **A183** (Nachrichten 27 und 28, 13.12.2026) „Mach eine kurze Probe, Folge (nur Beispielszenen) und alle Varianten der Figuren etc. nochmal in Action. Dann wähle ich aus.“ – „Alles mit der neuen Grafik etc.“ → v6.05: Werkstatt → „🎬 Probe: Leinen los“ (`probe.js`, auch `index.html?probe`): sechs Szenen aus Hörtag 1 und 2 auf Kutter und Kajüte, Crew läuft auf dem Kutter, Figuren-Galerie in Bewegung, alle Varianten zum Umschalten, „Auswahl kopieren“. Offen: Auswahl des Nutzers.
- ✓ **A184** (Nachricht 29, 14.12.2026) „Ich will nochmal verschiedene Varianten der Crew, nicht Kleidung, sondern die Charaktere an sich. Smilla etwas älter und die Brüste/Figur etwas betonter. Hinnerk nicht ganz so dick. Gib mir je Charakter 3 Varianten oder sogar mehr. Versuche dann noch andere Techniken, sie zu erzeugen. Es soll gezeichnet aussehen, süß, schlicht.“ → Entwurf `docs/entwuerfe/crew-varianten.html`: Hinnerk 4, Smilla 4 (Ende 20 bis Anfang 30, Taille und Hüfte betont, Brust angedeutet, jugendfrei), Harms 3, Klabauter 4, Backbord 4; sechs Techniken (Feder laviert, Flach und rund, Bleistift, Papierschnitt, Kreide, Zweifarbdruck) plus „Heute in der App“; Crew zusammen auf einer Planke, ♥ und Auswahl kopieren. Offen: Auswahl des Nutzers, danach in `figuren.js` übernehmen.
- ✓ **A185** (Nachricht 30, 15.12.2026) „Am besten sind schon die ‚heute in der App‘. Diese weiter bearbeiten. Schau sie dir aus künstlerischer Sicht an. Wie würde sie Janosch zeichnen? Gib mir davon nochmal Varianten. Zeichenstil passt so. Es geht um: Charakterbildung, sexy Smilla, mit wenigen Mitteln, ggf. 2 Linien für die Brüste o. ä. Gib mir jeweils auch eine Nahansicht, da man sie im Sitzen auch von sehr nah sieht.“ → v6.06: Entwurf `docs/entwuerfe/janosch-crew.html` (vorn, im Gehen, ganz nah am Tisch); `figuren.js` kann Birnennase, Taille, Hüfte, Brust (zwei Bögen, im Profil einer), Mütze aus, Kleidung je Variante; Varianten Hinnerk J1–J4, Smilla S1–S4, Harms P1–P3, Hilke L1, Klabauter K1–K2, Backbord B1–B2. A184 damit überholt. Auswahl in Nachricht 31 (A186), umgesetzt in v6.07.

## C. Danach: Reiseplan und Geschichte neu
- ☐ **A60** Reiseplan neu (`data/reiseplan.json`): Wissens-Bausteine je Thema (A35), Hörtage, chronologisch ab der Anmeldung des Boots (A38), Harms ab Tag 2 (A41), Strecke von Ort zu Ort (A20).
- ☐ **A61** Mechanismus fürs Wiederholen über die ganze Reise: genug Neues je Tag, Älteres gezielt dazumischen, so effizient wie möglich. Grundlage: Lernkartei mit Fälligkeit und `harmsRunde` in `kurs.js` (A41).
- ☐ **A62** Tag 1 mit der neuen Crew und den neuen Regeln neu schreiben (Hinnerk mit Tiefe, Smilla als Skipperin, gebündelt, kürzer, Smilla übernimmt das Steuer).
- ☐ **A63** Schlanke Schreibkarte im Alltag erproben; Prüfwerkzeuge für die neuen Regeln HR64–HR70 (Auto-Tauglichkeit, Running Gags zählen, Bündel-Blöcke, Harms ab Tag 2).
- ☐ **A64** Grafik-Tor vor jeder neuen Folge (`docs/fehler-katalog.md` Teil E).

## D. Später (Irgendwann-mal-machen-Liste)
- ⏸ **A9** SKS: Wer den SKS macht, wird noch mehr gepiesackt, und zwar richtig witzig (Ideen sammeln, wenn die SKS-Folgen kommen).
- ⏸ **A26** Erster Start und Folge 0 schreiben: Einblende, Szene in der Kneipe oder Ähnliches, wo man die Leute kennenlernt (Gedanken in `docs/spielkonzept.md` §Folge 0).
- ⏸ **A27** Rundgang viel kürzer (etwa 30 Sekunden statt 3 Minuten): schneller Überblick über die Hauptfunktionen, am Ende wählt man, was einzeln erklärt werden soll.
- ⏸ **A29** Knoten-Quiz mit Stoppuhr; dann zu jedem Knoten eine eigene Erklärung.
- ⏸ **A39** Sobald die Navigation in der Geschichte losgeht: Animation mit der Hand der Crew, die navigiert und die neue Strecke findet (wie in der Navigationsschule).
- ⏸ **A40 / A51** Rummel beim ersten Start: Minispiel Dosenwerfen, Punkte, als Preise drei oder vier Bootstypen (Rumpf), austauschbar animiert; das Boot ist austauschbar.
- ⏸ **A58b** Danach vielleicht ein zweites Spiel um ein Upgrade fürs Boot; dann trifft man auf Harms.

## E. Wartet auf den Nutzer
- ❓ **A49** Welche Running Gags (höchstens drei)? Gesetzt: Hinnerk sieht schlecht. Vorschläge in `podcast/figuren.md` §0.4.
- ❓ **A65** Zwölf Fragen F1–F12 vorn im Überblick Fassung 2 (`docs/ueberblick/regelwerk-ueberblick.pdf`, rote Box „Für dich“); was unbeantwortet bleibt, gilt wie vorgeschlagen. F1 = A49, F2 = A66.
- ❓ **A66** Wie passt „Die Frieda war früher Hinnerks Boot“ zu „Du gewinnst das Boot“? Vorschlag in `docs/spielkonzept.md` §Folge 0, entschieden wird mit Folge 0.
- ❓ **A67** Moin-Hörprobe anhören (Einstellungen → Werkstatt → „🎙️ Moin-Hörprobe“), mit ♥ wählen und „Auswahl kopieren“ schicken. Danach baut Claude die gewählten Ketten in die Begrüßung ein (index.html `moinKette`, `bord.js` `STIMME`) und nimmt die Dehnung zurück, wo sie stört.

## F. Ältere offene Aufträge (vor dem 04.12.2026, weiter gültig)
- ☐ **A70** Am Katalog prüfen, welche Fragen zum Anmelden, Kennzeichnen und zu Papieren des Boots es gibt (für A38).
- ☐ **A71** Aus dem Lektorat offen: Licht der Bullaugen bei Nacht, Ankerlicht in der Bucht, Geräusch „Motor stottert“, Fluss mit Kurve und Seitenarm von oben, Feuerlöscher und Westen im Bild.
- ☐ **A72** Aufräumen (plan-lauf8 P2): Hocker zeigt nur aktuelle Folgen, alte Folgen und Entwurfsseiten ins Archiv.
- ☐ **A73** Figuren-Qualität deutlich anheben (plan-lauf8 P6), zuerst als Probe mit Hinnerk und Smilla.
- ☐ **A74** Gesamtkonzept Oberfläche (plan-lauf8 P7) mit Varianten; jetzt mit Leiste ohne „Frei üben“ (A25).
- ☐ **A75** Kajüte erweitern (plan-lauf8 P8): Smilla steht auf, freier Stuhl für Gäste, runder Navi-Tisch mit Händen aus der richtigen Richtung. Geht im Schnitt-Umbau (A15) auf.
- ◐ **A76** (v6.03 behoben nach Vermutung, bitte am Handy prüfen: Mund zittert bei langen Vokalen, Ende einer App-Stimme schließt den Mund wieder) Beim langen „Mooooin“ bleibt der Mund offen (plan-lauf8 P9).
- ✓ **A186** (Nachricht 31, 15.12.2026) Auswahl aus `janosch-crew.html`: Hilke L0, Klabauter K0, Harms P0, Backbord B0 (alle wie bisher), Smilla S4 (Janosch-Smilla), Hinnerk H3 (Walross-Schnauzer). „Wir haben den Charakteren verschiedene Gehstile zugewiesen. Gibt es die noch?“ Smilla: Mütze der Standardvariante weiterverwenden. Harms: Bart weglassen. Katze: Gang und Pfoten besser. Mund beim Reden nicht so weit öffnen. → v6.07: `VAR_STD` mit Smilla `jjanosch` (mit Mütze), Hinnerk bleibt Walross; Harms ohne Bart; Mund höchstens gut halb so weit auf (`MUND_MAX` in `figuren.js`, gleich in `film.js`), Schnabel weniger; Katze mit längeren Beinen, Hinterbein in Z-Form, Pfoten mit Zehen und Ballen, Stand- und Schwungphase. Gehstile gibt es noch (Antwort im Bericht).
- ☐ **A77** Rechtliches (V18), Handy-Checkliste (V20), Quellen (V29), Katalogbilder in Farbe (V32), Funk-Kataloge, zwölf Sätze fürs Stimmenpaket, SBF 279 und SKS recht-23 am Original prüfen.
- ⏸ **A78** Nach dem Freigeben der Hörreise alle App-Stimmen mit Eleven v4 neu sprechen, Klabauter mit neuer Stimme.

## Erledigt
(Einträge rutschen nach dem Lauf, in dem sie erledigt wurden, hierher.)
