# Lernplan: Wie die Fragen in die Geschichte kommen (Vorschlag, 06.12.2026)

> Auftrag A147 (Nutzer, 06.12.2026): „Ich glaube, am besten wir finden einen Mittelweg, bei dem wir alle Blöcke einzeln evaluieren. Und am Ende eine Mischung aus den Blöcken und einer flüssigen Geschichte haben. Geh hier nochmal tief in die Lernforschung … mache einen Vorschlag, was wirklich für menschliches Lernen am besten geeignet ist. Dass man gleich am Anfang die Anmeldung macht, halte ich für sinnvoll.“
> **Freigegeben am 06.12.2026** (Nutzer: „Du baust das jetzt so ein.“, A158). Eingebaut in `data/lernplan.json`, erzeugt und geprüft mit `node tools/lernplan-bauen.js` (Vorab-Prüfung beim Commit): 60 Bausteine am Tag, 6 Abendwachen, 26 Hörtage, alle 285 Fragen genau einmal. Er ist die Grundlage für den neuen Reiseplan (G2) und ersetzt HR65 (große Blöcke) durch HR73.

## 1. Das Ergebnis in fünf Sätzen
1. **Kleine Bausteine statt großer Blöcke:** Ein Baustein hat 3 bis 6 Fragen, die zu einer Lage gehören (zum Beispiel „Lichter von Schleppern“), nie 60.
2. **Ein Baustein, eine Szene:** Jeder Baustein bekommt eine Szene, in der man die Fälle sieht und hört. Die Geschichte trägt die Reihenfolge.
3. **Je Hörtag (15–20 Minuten) zwei bis drei neue Bausteine,** dazwischen Geschichte zum Durchatmen, am Ende eine kurze Abfrage.
4. **Was ähnlich aussieht, kommt später gemischt wieder** (zum Beispiel Kardinaltonnen gegen Fahrwassertonnen, Schlepper- gegen Fischerlichter). So lernt man, sie auseinanderzuhalten.
5. **Wiederholt wird in wachsenden Abständen:** am nächsten Hörtag, nach etwa drei Hörtagen und nach etwa einer Woche, über Harms, die Lernkartei und kleine Szenen.

## 2. Was die Lernforschung sagt (und was es für uns heißt)

| Befund | Was es heißt | Für Skipper |
|---|---|---|
| **Arbeitsgedächtnis:** Man kann nur etwa vier neue Dinge gleichzeitig halten (Cowan 2001; aus dem Gedächtnis zitiert, Original nicht geprüft). | Viele neue Begriffe auf einmal überfordern, besonders beim reinen Hören im Auto. | Höchstens etwa vier neue Begriffe je Szene. Ein Baustein mit 10 Fragen wird geteilt. |
| **Häppchen statt Strom** (Segmenting, Mayer): Wer in Abschnitten lernt, lernt deutlich besser als bei einem durchgehenden Vortrag, vor allem bei schwerem Stoff und für Anfänger (in Mayers Übersicht ein großer Effekt). | Pausen und Haltepunkte sind kein Luxus, sondern Teil des Lernens. | Jede Szene endet an einem Haltepunkt. Folgen von 15–20 Minuten mit 2–3 Szenen (HR71). |
| **Vorwissen zuerst** (Pre-training, Mayer): Wer die Namen der Teile schon kennt, versteht Erklärungen besser. | Erst die Wörter, dann die Regeln. | Am Anfang Grundbegriffe beim Rundgang übers Boot (Backbord, Luv, Fahrt durchs Wasser), bevor Ausweichregeln kommen. |
| **Abfragen schlägt Wiederlesen** (Testing-Effekt; Meta-Analyse Adesope u. a. 2017, mittlerer bis großer Effekt). | Sich erinnern müssen ist das eigentliche Lernen. | Nach jeder Szene eine Frage („Mitreden“), in der App die Lernkartei, ab Tag 2 Harms. |
| **Verteilt lernen** (Spacing; Cepeda u. a. 2008, über 1.350 Personen): Wiederholung mit Abstand hält viel länger. Der beste Abstand wächst mit der Zeit bis zur Prüfung, etwa 10 bis 20 Prozent davon. | Einmal hören reicht nicht; dreimal mit wachsendem Abstand schon fast. | Wiederholung nach 1, nach etwa 3 und nach etwa 7 Hörtagen; vor der Prüfung die Generalprobe. |
| **Mischen bei Ähnlichem** (Interleaving; Meta-Analyse Brunmair und Richter 2019): Mischen hilft vor allem, wenn sich Dinge ähnlich sehen und man sie unterscheiden muss. Bei Wörtern und Texten hilft es nicht oder schadet sogar. | Mischen ist kein Allheilmittel. Neue Begriffe erst sauber einzeln lernen, dann ähnliche gemischt üben. | Erst ein Baustein „Fahrwassertonnen“, später einer „Kardinaltonnen“, danach eine Mischszene „Welche Tonne ist das?“. Bei Recht und Begriffen nicht mischen. |
| **Geschichten merkt man sich besser** (Meta-Analyse Mar u. a. 2021, über 33.000 Teilnehmende). Aber nicht alles in eine Geschichte zwängen, und die Geschichte muss zum Stoff passen (Tobler u. a. 2024). | Die Geschichte hilft, wenn das Wissen *Teil der Handlung* ist, nicht wenn es nur hineingeklebt ist. | „Stoff vor Garn“ (HR62): Die Szene entsteht aus dem Stoff. Wo kein guter Anlass da ist (zum Beispiel Gezeiten-Rechnung), bleibt es eine kurze Erklärung am Kartentisch. |

## 3. Regeln daraus (Vorschlag LP1–LP8)
- **LP1 Baustein:** 3 bis 6 Fragen derselben Lage, höchstens etwa vier neue Begriffe. Größere Kompetenzen werden geteilt.
- **LP2 Erst Wörter, dann Regeln:** Grundbegriffe und Fahrzeugarten vor den Regeln, die sie brauchen.
- **LP3 Szene, dann Frage:** Jeder Baustein endet mit einer Frage, die man im Auto beantworten kann (Entweder-oder oder ein Wort).
- **LP4 Hörtag:** 15–20 Minuten, 2 bis 3 neue Bausteine, dazu 1 Wiederholungs-Szene (ab Tag 2 Harms). Zwischen den Bausteinen Geschichte ohne neuen Stoff.
- **LP5 Abstand:** Jeder Baustein kommt in kleiner Form wieder: am nächsten Hörtag, nach etwa 3 Hörtagen, nach etwa 7 Hörtagen.
- **LP6 Mischen nur bei Verwechslungsgefahr:** Nach den Einzelbausteinen eine Mischszene für Tonnen, Lichter, Schallsignale, Ausweichfälle. Recht, Umwelt, Begriffe werden nicht gemischt.
- **LP7 Reihenfolge nach Reise und Abhängigkeit:** Zuerst kommt, was die Reise gerade braucht (Anmeldung, Ablegen, Fahrwasser), und nichts, was etwas Unbekanntes voraussetzt.
- **LP8 Die erste Folge:** etwa 5 Minuten, gemütlich, höchstens eine leichte Frage (HR72).

## 4. Jeder Block einzeln bewertet
Grundlage sind die 40 Kompetenzen des Ausbildungsheftes (`data/kompetenzen.json`, jede amtliche Frage genau einmal), SBF See. Spalte „Teilung“ nach LP1, „Mischen“ nach LP6.

| Block (Fragen) | Teilung | Szene, in der man es erlebt | Mischen |
|---|---|---|---|
| Recht und Verantwortung (13) | 3 Bausteine: Anmelden und Papiere · Schiffsführer und Verantwortung · Alkohol, Bußgeld | Gleich am Anfang: Boot anmelden beim Amt, Papiere an Bord | nein |
| Grundbegriffe (9) | 2 Bausteine | Rundgang übers Boot am ersten Morgen | nein |
| Gasanlage (5) | 1 | Erster Kaffee, Gashahn | nein |
| Westen, Feuerlöscher, Rettungsmittel (3) | 1 | Sicherheitseinweisung vor dem Ablegen | nein |
| Außenborder starten, Motor, Tanken, Pannen (10) | 2: Starten und Überwachen · Tanken und Pannen | Beiboot mit Außenborder (A149), Tanken am Steg, später der Motor, der kocht | nein |
| Propeller und Radeffekt (7) | 2 | Ablegen aus der Box, Heck zieht weg | später mit Anlegen |
| Anlegen, Ankern, Mensch über Bord (6) | 2 | Hafenmanöver; Ankerbucht; „Hut über Bord“ | nein |
| Sog, Schwell, enges Fahrwasser (4) | 1 | Die Fähre kommt | nein |
| Begriffe der Verkehrsregeln (7) | 2 | Erste Fahrt im Fahrwasser, Smilla erklärt „in Fahrt“, „manövrierunfähig“ | nein |
| Ausweichen Maschinenfahrzeuge (4) | 1 | Begegnung auf dem Fluss | ja, Mischszene „Wer weicht?“ |
| Ausweichen Segler, Überholen, Kurshalter (12) | 3 | Regatta kreuzt, Überholen auf dem Fluss | ja |
| Verkehrstrennungsgebiete (8) | 2 | Offene See, große Pötte | nein |
| Fahrwasserregeln (8), Wassersport und Sperrgebiete (7) | 3 | Fahrwasser rechts halten; Sperrgebiet, Wasserskistrecke | nein |
| Tafelzeichen (14) | 3 | Kanal und Brücken, Schilder am Ufer | ja, mit Sichtzeichen |
| Laterale Zeichen (9) | 2 | Ausfahrt aus dem Hafen, grüne und rote Tonnen | ja |
| Kardinal-, Gefahren-, Sonderzeichen (5) | 1 | Wrack und Untiefe | ja, Mischszene „Welche Tonne?“ |
| Feuer und Kennungen (17) | 4 | Nachtfahrt: Leuchttürme blinken | ja |
| Besondere Fahrzeuge, Sichtzeichen (10) | 2 | Tagsüber: Bälle und Kegel an Fischern, Ankerliegern | ja, mit Lichtern |
| Lichter: Grundregeln (4) | 1 | Erster Abend, Positionslaternen der Frieda | – |
| Lichter: Maschinen-, Segel-, Ruderfahrzeuge, Ankerlieger (7) | 2 | Abend vor Anker, Boote fahren vorbei | ja |
| Lichter: Schlepper, Fischer (9) | 2 | Zweite Nacht: Schlepper mit Anhang, Fischer | ja |
| Lichter: manövrierunfähig, -behindert, tiefgangbehindert, Lotse (10) | 3 | Nacht auf der offenen See | ja, große Mischszene „Was ist das für ein Licht?“ |
| Schallsignale und Warnsignale (10) | 2 | Hafen, Manöversignale der Fähre | ja |
| Schallsignale bei verminderter Sicht (12) | 3 | Nebelfahrt | ja |
| Zusammenstoß und Notsignale (9) | 2 | Ernstfall ab Tag 3 oder später (HR28) | nein |
| Schleppen und schwere See (8) | 2 | Ein Boot liegt fest, Wind frischt auf | nein |
| Wetter (12) | 3 | Wetterbericht morgens, Barometer, Gewitter | nein |
| Schleuse und Nord-Ostsee-Kanal (4) | 1 | Schleuse (Binnenteil, mit Quirin) | nein |
| Umwelt, Naturschutz, Nationalpark (15) | 3 | Ankerbucht mit Schilf, Wattenmeer | nein |
| Seekarte, Veröffentlichungen, Gezeiten, AIS (27) | 6 | Abendwache am Kartentisch (Navi-Folgen) | nein |

Zusammen sind das etwa **70 Bausteine** mit je 3–6 Fragen. Bei 2 bis 3 neuen Bausteinen je Hörtag sind das **etwa 25 bis 30 Hörtage zu je 15–20 Minuten**, verteilt auf die sieben Reisetage (etwa vier Hörtage je Reisetag), dazu die Navi-Folgen am Abend.

## 5. Grober Verlauf (Vorschlag)
- **Folge 0:** Rummel, Boot gewinnen, Harms kennenlernen (ohne Prüfungsstoff).
- **Reisetag 1, Hörtag 1 (5 Minuten):** Ankommen an Bord, gemütlich, eine leichte Frage.
- **Reisetag 1, weiter:** Anmelden und Papiere · Rundgang (Grundbegriffe) · Gas und Sicherheit · Ablegen (Radeffekt) · Fahrwasser und laterale Tonnen · erster Abend (Lichter: Grundregeln).
- **Reisetag 2:** Ausweichen auf dem Fluss · Sog und Schwell (Fähre) · Tafelzeichen · Motor überwachen · Beiboot mit Außenborder · Abend: Lichter Maschinen- und Segelfahrzeuge. Ab hier fragt Harms zurück.
- **Reisetag 3:** Schallsignale · Ankerbucht und Umwelt · Wetter · erste Mischszene „Welche Tonne?“
- **Reisetag 4 bis 7:** Nacht und Feuer, Schlepper und Fischer, Nebel, Verkehrstrennung, Kardinalzeichen, Notfall, schwere See, Binnenteil mit Schleuse (Quirin), große Mischszenen; am Ende Harmsoog und die Generalprobe.
- **Jeden Abend:** Navi-Folge am Kartentisch (Seekarte, Gezeiten), freiwillig.

## 6. Was ich noch nicht weiß (offen)
- Die genaue Verteilung rechnet `tools/reiseplan.js` nach, sobald der Nutzer den Vorschlag bestätigt.
- Die Zahlen aus der Forschung gelten für Lernen allgemein. Für reines Hören im Auto gibt es wenig direkte Studien; deshalb planen wir eher vorsichtig (kleinere Bausteine, mehr Wiederholung).
- Cowans Zahl „etwa vier“ ist aus dem Gedächtnis zitiert und nicht am Original geprüft.

## Quellen
- Cepeda, Vul, Rohrer, Wixted, Pashler (2008): Spacing effects in learning: A temporal ridgeline of optimal retention. Psychological Science 19(11). https://pubmed.ncbi.nlm.nih.gov/19076480/
- Brunmair, Richter (2019): Similarity matters: A meta-analysis of interleaved learning and its moderators. Psychological Bulletin. https://pubmed.ncbi.nlm.nih.gov/31556629/
- Adesope, Trevisan, Sundararajan (2017): Rethinking the Use of Tests: A Meta-Analysis of Practice Testing. Review of Educational Research 87(3). https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/
- Mayer: Segmenting und Pre-training Principle (Cambridge Handbook of Multimedia Learning; Multimedia Learning). https://www.cambridge.org/core/books/multimedia-learning/segmenting-principle/37240877DDA0362355ADB39936027982
- Mar, Li, Nguyen, Ta (2021): Memory and comprehension of narrative versus expository texts: A meta-analysis. https://pubmed.ncbi.nlm.nih.gov/33410100/
- Studie zu Erzählungen im naturwissenschaftlichen Unterricht mit Verweis auf Tobler u. a. (2024): https://link.springer.com/article/10.1007/s11251-025-09723-w
- Cowan (2001): The magical number 4 in short-term memory. Behavioral and Brain Sciences (nicht am Original geprüft).
