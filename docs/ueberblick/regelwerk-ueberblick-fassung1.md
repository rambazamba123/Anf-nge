# Skipper · Regeln und Entscheidungen im Überblick

> Stand 04.12.2026 · App-Version 5.86. Nummern zum Kommentieren; dieselben Nummern stehen in der PDF `regelwerk-ueberblick.pdf`. Insgesamt 577 Punkte.

# Teil A · Arbeitsweise, Stimmen, Lizenzen
*Quelle: CLAUDE.md (Projekt-Brief, Version 6). So arbeitet Claude an Skipper.*

## A1 Worum es geht
1. Skipper ist eine Lern-App für Bootsführerscheine. Drin sind SBF See, SBF Binnen und SKS. Funk (SRC/UBI) und Pyrotechnik (FKN) kommen dazu, sobald du die amtlichen Fragenkataloge lieferst.
2. Man lernt an Bord des Motorboots „Frieda“ auf einer Ausbildungsfahrt mit der Crew: Käpt'n Hinnerk, Matrosin Smilla und Papagei Klabauter. Dazu kommt Bordkatze Backbord, die nicht spricht und überall Unsinn macht. Geprüft wird von Kapitän Harms.
3. Die App läuft als Web-App auf GitHub Pages. Hauptgerät ist ein Android-Handy mit Chrome im Hochformat.
4. Alles zum Lernen hängt in der Kajüte und lässt sich antippen: Seekarte an der Wand (Navigation), Manöverbrett (Manöver), Knotenbrett (Knoten), Bücher und Kartentisch (Meine Prüfungen), Telefon (Harms prüft). Den Fortschritt je Thema zeigt nur die Übersicht „Meine Prüfungen“, nicht die Kajüte.
5. Das Herz ist die Hörreise: ein Hörspiel mit Geschichte und Zwischenfragen zum Hören im Auto oder im Fitnessstudio, mit Bildern, Animationen und Aufgaben für später. Geschrieben wird im Chat mit größtem Aufwand, die App spricht die Texte nur.
6. Ziel ist eine Freigabe ab 12 Jahren. Die Veröffentlichung ist verschoben, ein neuer Termin ist offen. Bis dahin wird die App nach der Vision umgebaut.
7. Grundsatz: Der Programmcode ist die Wahrheit. Widersprechen sich Beschreibung und Code, gilt der Code, und Claude meldet den Widerspruch.

## A2 Regeln für die Arbeit
8. Antworten sind kurz, auf Deutsch und laienverständlich. Du bist GitHub-Anfänger.
9. Ehrlichkeit: Claude erfindet nichts, sagt Unsicherheit offen und spricht an, was übersehen wurde.
10. Neue Wünsche: Claude sagt erst seine eigene Meinung zu jedem Punkt, schärft die Idee und stellt Fragen. Nach deiner Antwort arbeitet Claude den Lauf am Stück ab. Kleine Unklarheiten entscheidet Claude selbst und nennt sie im Bericht. Angehalten wird nur bei Grundsatzfragen oder Fehlern, die sich nicht lösen lassen.
11. Jede Etappe: gezielt ändern (nie ganze Dateien neu schreiben), testen, die Versionsnummer an beiden Stellen hochzählen, speichern (Commit) und im Status abhaken.
12. Testen im Hochformat 400 × 860 Pixel. Die Konsole muss fehlerfrei sein, alte Spielstände müssen ohne Fehler laden, wenn möglich mit Bildschirmfotos. Vor jedem Speichern läuft automatisch ein Rauchtest; reine Text-Änderungen überspringen ihn.
13. Online stellen: Am Ende jedes Laufs wird alles auf den Arbeitszweig hochgeladen und per Pull Request in den Hauptzweig übernommen. Danach ist die neue Version online, ohne dass du etwas tun musst.
14. Spielstände nie brechen: Der Speicher-Schlüssel und die internen Namen bleiben gleich. Neue Felder bekommen immer einen Standardwert. Fallen Figuren weg, werden sie still auf die verbliebenen umgestellt.
15. Prüfungsinhalte kommen nur aus den amtlichen Katalogen und müssen fachlich stimmen. Die Originale liegen im Ordner „quellen“; der wird nie hochgeladen und fehlt deshalb in der Cloud. Was Claude ohne diese Originale prüfen musste, wird im Bericht markiert. Die BSH-Übungskarte 49 wird nie abgezeichnet.
16. Schlüssel (Anthropic, ElevenLabs) kommen nie ins Repo und werden nie angezeigt. In der Cloud liegen sie nur als Secret der Umgebung.
17. Alles, was die Crew wiederholt sagt, ist ein fester Satz ohne Namen und kommt ins Stimmenpaket. Neue feste Sätze werden in einer eigenen Liste gesammelt.
18. Große neue Bereiche kommen in eigene, nachgeladene Dateien, Texte und Listen in Daten-Dateien. Kleine Änderungen in der Hauptdatei sind in Ordnung.
19. Lizenzen: Claude meldet jede Datei, deren Herkunft oder Lizenz fraglich ist. Du tauschst sie dann aus.
20. Das Fernglas (Hilfe-Hinweis) markiert nur Dinge mit Funktion: Niedergang, Steuerrad, Kartentisch, Spielekiste, Hocker, Telefon, Seekarte, Manöverbrett, Knotenbrett. Easter-Eggs zeigt es nie.
21. Der Bericht hat immer vier Teile: 1. Fertig und online, 2. Bitte am Handy testen (konkrete Handgriffe), 3. Deine Entscheidung nötig (zu jeder Nummer steht kurz, was gemeint ist), 4. Hinweise.
22. Vor jeder Arbeit an den Folgen liest Claude die Podcast-Bibel, die Regeln der Hörreise und die Dialog-Regeln. Dort festgehaltene Entscheidungen ändert Claude nie still: erst vorschlagen, dann deine Bestätigung, dann eintragen. Offene Fragen zu den Folgen entscheidet Claude nicht selbst.
23. Vor jeder größeren Arbeit liest Claude die Vision und das Spielkonzept und baut nach ihrem Plan. Die Vision ändert Claude nie still.
24. Fehler nicht zweimal: Vor jedem Bericht geht Claude den Fehler-Katalog durch und lässt die Prüfwerkzeuge laufen. Neue oder geänderte Folgen und Animationen gehen vorher an ein unabhängiges Lektorat (ein zweiter Durchgang, der die Folge nicht geschrieben hat). Jeder neue Fehler, den du findest, kommt mit Ursache und Prüfung in den Katalog; was sich prüfen lässt, wird ein Werkzeug.
25. Wird gefragt, was du nicht entschieden hast, gilt: Kleine Dinge entscheidet Claude, Grundsätzliches fragt Claude.

## A3 Stil und Ton
26. Grafik: warm, flach, gezeichnet, im Stil von Pettersson und Findus oder Janosch (nur der Stil, keine fremden Figuren). Szenen hängen von Tageszeit und Wetter ab.
27. Ton: jugendfrei ab 12, aber derb und hart, plattdeutsch angehaucht. Keine sexuellen Anspielungen, kein Alkohol als Witz über Kinder, keine Beleidigungen von Gruppen.
28. Ausnahme Hörreise: Dort sind doppeldeutige Anspielungen nach der Podcast-Bibel erlaubt. Für die Folgen hast du außerdem gestrichen: „keine Beleidigungen von Gruppen“, „keine Witze über Bayern“ und „kein Alkohol als Witz über Kinder“. Anspielungen auf Kinder bleiben verboten. Ob die übrige App beim Ton nachzieht, ist noch offen.
29. Alle werden aufgezogen, egal welcher Schein. SBF-Lernende sind „Badewannen-Kapitäne“; SKS-Lernende bekommen genauso Sprüche, aber auf Augenhöhe.
30. Hinnerk ist trocken und kurz angebunden und grüßt mit „Moin“. Smilla ist frech und schnell. Klabauter wiederholt Wörter. Backbord spricht nicht und macht Unsinn. Harms ist streng und knurrig.

## A4 Stimmen und Kosten
31. Grundsatz: Jeder feste Satz wird genau einmal bei ElevenLabs erzeugt und liegt danach als Tondatei in der App. Alle Nutzer hören diese Dateien; bei 50 oder 5000 Nutzern kostet das nichts zusätzlich.
32. So sucht die App eine Stimme: zuerst im Stimmenpaket der App, dann im Speicher des Geräts (was dort schon einmal erzeugt wurde), dann bei ElevenLabs, aber nur mit eigenem Schlüssel des Nutzers. Sonst spricht die Handystimme, die nichts kostet.
33. Folge daraus: Wer keinen Schlüssel hat, hört echte Stimmen nur aus dem Stimmenpaket. Das Paket muss deshalb vollständig sein.
34. Paket Teil 1 sind die festen Sätze (Begrüßungen, Moin-Bausteine, Einführungen, Kajüte, Easter-Eggs, Törn, Lektionen, Harms), heute rund 315 Sätze mit etwa 21.000 Zeichen. Sie werden erst erzeugt, wenn der Ton auf „ab 12“ umgestellt ist, sonst müsste man doppelt bezahlen.
35. Paket Teil 2 ist die Hörreise: Folgen, Fragen und Vertiefungen nach falschen Antworten. Alles wird einmal erzeugt und liegt in der App. Zuerst kommt eine Probe. Für die Hörreise hast du eine Obergrenze von 25.000 Credits festgelegt, bis zum Hörtest wird nur eine Probe vertont.
36. Neue feste Sätze werden später gezielt nachgeliefert: Nur fehlende Sätze werden erzeugt, die Liste wird zusammengeführt.
37. Moin-Kette: Jede Figur hat fünf bis sechs feste Moin-Varianten („Moin!“, „Moin, moin!“, „Mooooin!“ …). Bei der Begrüßung spricht der Käpt'n fast immer, Smilla und Klabauter kommen je in etwa einem Fünftel der Fälle dazu. Die Kette besteht nur aus gespeicherten Clips und kostet nichts extra. Beim langen „Mooooin“ soll der Mund offen bleiben.
38. Zwei Wege zum Erzeugen: (a) Claude erzeugt in der Cloud; dafür liegt der ElevenLabs-Schlüssel als Secret der Umgebung bereit. (b) Du erzeugst am Handy in der App, exportierst eine ZIP-Datei, und Claude baut sie ein.
39. Qualität: Für die Hörreise hast du nach einem Hörtest entschieden: „V4 ist viel besser als v3. Wir machen alles mit V4.“ Nach der Freigabe des Kurses werden auch alle App-Stimmen mit Eleven v4 neu gesprochen, Klabauter mit einer neuen Stimme (etwa 25.000 Zeichen).
40. Live-KI (freies Gespräch, Erklärungen auf Nachfrage) lässt sich nicht vorab erzeugen. Sie bleibt hinter grauen Kostenknöpfen und nur mit eigenem Schlüssel. Ein Tageslimit kommt später.

## A5 Lizenzen (Prüfliste vor der Veröffentlichung)
41. Musik und Geräusche (etwa 40 Dateien, 30 MB) stammen laut dir von einer lizenzfreien Seite; die Dateinamen sprechen für Pixabay. Die Pixabay-Lizenz erlaubt kommerzielle Nutzung ohne Namensnennung. Die Künstler werden freiwillig unter „Über die App“ genannt.
42. Bilder und Texte der amtlichen Fragenkataloge sind vermutlich als amtliche Werke frei nutzbar, sicher ist das nicht. Vor der Veröffentlichung prüfst du die Nutzungsbedingungen bei ELWIS/WSV, und die App bekommt eine Quellenangabe.
43. Die Schriften Baloo 2 und Nunito sind frei (SIL Open Font License); die Lizenzdatei wird mitgeliefert.
44. ElevenLabs-Stimmen: Du hast ein bezahltes Abo, damit ist kommerzielle Nutzung erlaubt. Stimmen aus der „Voice Library“ können eigene Bedingungen haben; welche genutzt werden, steht in der Stimmenliste.
45. Das App-Icon hat Claude erstellt, das ist in Ordnung. JSZip (MIT-Lizenz) ist in Ordnung, mit Hinweis unter „Über die App“.
46. Alle Zeichnungen sind selbst gezeichnet im Code, die Karte ist erfunden. Beides ist in Ordnung.
47. Haftung: Der Haftungsausschluss steht in „Über die App“ und im Impressum; beide werden immer zusammen geändert. Der Text ist keine Rechtsberatung.

# Teil B · Vision und Spielkonzept
*Quellen: VISION.md (Anker seit 28.10.2026) und docs/spielkonzept.md. Wo spätere Entscheidungen etwas ersetzt haben, steht es dabei.*

## B1 Die Vision
48. Deine Worte: Man startet die App, und es fühlt sich nicht wie eine Lern-App an, sondern als steige man in ein Boot, das man erleben und im Detail erkunden kann. Freundlich, warm, übersichtlich, aber „süß“.
49. Man lernt seine Mitfahrer kennen und mit ihnen das Boot und das Bootfahren, so effizient wie möglich und auf die gewünschte Prüfung abgestimmt. Es soll sich wie ein Gespräch mit der Crew anfühlen.
50. Bild dahinter: Als ob Geld keine Rolle spielt und jemand eine Crew der besten Seeleute zusammenstellt. Nach ein paar Tagen auf See ist man bereit für die Prüfung, danach paukt man nur noch etwas, hat aber alles schon gehört.
51. Die Hörreise ersetzt den Kurs. Deshalb muss alles erklärt werden, auch grundsätzliches Seemannswissen.
52. Die Crew ist bei allem dabei und hilft mit, aber nichts wird live erzeugt: feste Sätze, Multiple Choice, vorgefertigte Töne. Die Crew empfiehlt, du hast Mitbestimmung.
53. Die App ist gratis. Verkauft wird ein Starter-Set: eine kleine Schachtel im Buchhandel, mit der man App und Set bekommt.
54. Navigation und Knoten werden früh und verteilt über die Lernzeit gelernt, nach wissenschaftlichen Erkenntnissen.
55. „Frei üben“ geht immer: Wer keine Geschichte will, übt mit Karteikarten und echten Prüfungsaufgaben.
56. Versprechen (deine Worte): „In 30 Stunden zum Bootsveteran.“ Man hat danach wirklich eine kleine Ausbildung hinter sich.

## B2 Sieben Grundsätze
57. Die Reise ist der rote Faden, aber kein Zwang. „Frei üben“ ist immer einen Tipp entfernt.
58. Die Crew ist bei allem dabei: begrüßt, bespricht, erklärt, macht vor, fragt ab, neckt und treibt an. Alles ist fest geschrieben; bis zur Vertonung spricht eine Gratis-Stimme.
59. Die Crew empfiehlt, du entscheidest: jeden Tag eine klare Empfehlung mit Grund und ein bis zwei Alternativen.
60. Lernen, das nachweislich wirkt: abfragen statt nur hören, verteilen statt ballen, mischen, wo man unterscheiden muss, kleine Happen, Praxis mit den Händen.
61. Ein Boot zum Liebhaben: warm, flach, gezeichnet, süß und übersichtlich. Das Bühnenbild hört nicht bei den Menüs auf.
62. Prüfungstreu und ehrlich: nur amtliche Inhalte, Bilder wie in der Prüfung, jedes Zeichen mit dem Hinweis, ob es prüfungsrelevant ist. Die App ersetzt den Kurs, aber nicht die Stunden auf dem Wasser, und die Crew sagt das auch so.
63. Günstig im Betrieb: offline nutzbar, Credits nur einmal und erst am Ende. Die alte Version bleibt als „Rettungsboot“ unter /alt/ spielbar.

## B3 Wie das Lernen verteilt wird (Lernforschung)
64. Befund im alten Kursplan: Knoten, Manöver und Navigation kamen geballt ganz am Ende. Die Forschung sagt: Verteiltes Üben schlägt geballtes deutlich, bei Handgriffen noch stärker.
65. Navigation: ab dem ersten Tag in jeder Etappe ein kleines Stück (Zielhafen finden, Breite und Länge ablesen, Distanz mit dem Zirkel, Kurs mit dem Dreieck, Fahrzeit, später Missweisung, Ablenkung, Peilung, Strom). Gelerntes kommt später wieder. Ganze Prüfungsaufgaben mit Zeitlimit kommen im letzten Drittel, mit Set auf der echten Karte 49.
66. Knoten: neun Prüfungsknoten, etwa alle vier bis sechs Etappen ein neuer, jeder kommt in wachsenden Abständen wieder. Vor dem Praxistermin alle gemischt mit Stoppuhr. Echtes Tau aus dem Set.
67. Manöver: jeweils nach der passenden Theorie, kurze Wiederholungen danach, alle sechs vor dem Praxistermin. Ehrlicher Hinweis: Gedankliches Üben hilft nur wenig, echte Fahrstunden sind nötig.
68. Theorie-Fragen: aufbauende Reihenfolge, Abfrage direkt danach, Wiederholung nach Fälligkeit, Abstände nach dem Prüfungstermin.
69. Ähnliches unterscheiden (Lichter, Tonnen, Tafeln, Signale) wird gemischt geübt.
70. Beim Hören soll es regelmäßig eine aktive Stelle geben, damit man nicht abschweift.
71. Keine Anpassung an „Lerntypen“ (visuell, auditiv); angepasst wird an Ziel, Zeit, Vorwissen und Lernort.

## B4 Die Crew und wer was führt
72. Hinnerk führt die Praxis (Knoten, Manöver, Seemannschaft), begrüßt und schreibt das Logbuch. Typisch: „Moin“, macht vor, „Wahrschau!“, stopft seine Pfeife.
73. Smilla führt Theorie und Navigation, die Tagesbesprechung und die Abfrage. Sie erklärt das Warum und treibt an, statt zu loben.
74. Klabauter liefert Merksätze und Kernsätze und Quatsch zwischendurch.
75. Harms prüft am Telefon, macht den Fallen-Check und die Generalprobe, knapp („Geht.“).
76. Quirin führt den Binnen-Teil (Schleusen, Strom, Berufsschifffahrt).
77. Backbord, die Katze, führt nichts, und das mit Hingabe: läuft herum, schläft auf der Karte, klaut Zwieback.
78. Die Crew spricht mit dir und mit dem, was auf dem Bildschirm zu sehen ist: Sie zeigt auf Teile der Zeichnung, kommentiert Animationen und sagt dir, was du mit deinem echten Übungsset nachmachen sollst. Jede Animation ist deshalb auch ohne Bild verständlich.
79. Gesprächsmuster der Crew: Empfehlung mit Wahl; Szene mit Aktion („Nimm mal den Zirkel“, sie wartet, bis du fertig bist); kurze feste Rückmeldungen; Zwischenrufe (Merksatz, Garn-Schnipsel); Begrüßung und Abschied.

## B5 Orte, Bühnenbild und Gestaltung
80. Steg (Startbild, Abschied), Deck (jeden Tag der Start, mit Tageszeit und Wetter), Kajüte (der Lernraum), Kartentisch (Sicht kippt von oben auf den Tisch), Fahrt-Szenen (wie ein kleiner Film).
81. Boot im Detail: Nahansicht zum Erkunden und ein gezeichneter Schnitt unter Deck mit Kajüte, Vorschiff, Maschinenraum, Funk- und Navi-Ecke. Neue Räume sind nur Zeichnung ohne Funktion.
82. Gestaltungsregeln: Menüs werden zu Dingen an Bord (Logbuch als Buch, Prüfungen als Mappe, Zeichen als Buch im Regal), wenige Zahlen, Schalter für große Schrift, Tippflächen ab etwa 10 mm, Untermenüs höchstens eine Ebene tief.
83. Leiste unten: „Deck · Kajüte · Frei üben“. In den Menüs ist sie immer da; in den Fokus-Bereichen (Knoten üben, Navigation lernen, Hörreise, Manöver, Fragen) darf sie fehlen, dort ist Platz wertvoll.

## B6 Module und Menüs (Anforderungen)
84. Erster Start (etwa 15 Minuten, jederzeit unterbrechbar): am Steg „An Bord gehen“, Kennenlernen als Gespräch mit Knöpfen (welche Scheine, Termine für Theorie und Praxis oder „weiß ich noch nicht“, Minuten pro Tag, Lernort unterwegs oder am Tisch, Starter-Set ja oder nein), kurze Einstufung, Plan der Crew mit Empfehlung, Rundgang „Willkommen an Bord“. Nach KI-Schlüsseln wird beim Kennenlernen nie gefragt; die gehören in die Werkstatt.
85. Deck: Boot, Begrüßung, zwei Wege („Mit der Crew weiter“, „Frei üben“), ein einziges Fortschrittsbild statt vieler Zahlen, Katze, Easter-Eggs, Fernglas. Der Knopf „App aufs Handy“ erscheint nur, wenn das geht.
86. Rundgang 1 „Willkommen an Bord“ zeigt die Funktionen (etwa drei Minuten, überspringbar, jederzeit wieder abrufbar). Rundgang 2 „Das Boot“ zeigt alle Bootsteile zum Antippen, mit Bauteile-Spiel am Ende, damit man die Begriffe kennt, bevor die Regeln kommen.
87. Kajüte: Seekarte, Manöverbrett, Knotenbrett, Bücher, Telefon, Logbuch, keine Fortschrittsringe. Die Katze läuft herum, Hinnerk zündet ab und zu seine Pfeife an, Smilla stichelt.
88. Hörreise-Player: Denkpausen sechs Sekunden, Antworten mitten in der Folge zählen in der Statistik, nach einer falschen Antwort kommt eine Vertiefung, Bilder etwa zwei Sekunden vor dem Satz, keine KI-Knöpfe. Alle Folgen gibt es auch einzeln unter „Frei üben“.
89. Fahrt-Szenen: von hinten auf das eigene Boot, ganz einfach animiert (Wellen, raue See, Gischt, Wolken, Landschaft). Landschaften je Revier. Jede Szene hat mindestens eine Aufgabe; Kulisse allein lenkt ab. Der alte „Törn“ mit Bordkasse, Proviant, Laden, Ausrüstung und Sternen fällt weg.
90. Navigation mit Smilla: alle Grundlagen für Anfänger, realistisch und mit Spaß, alles auf einem Bildschirm mit Rechenblatt, leicht bedienbarer Zirkel mit Zurück-Taste, Hilfe in drei Stufen. Smilla begleitet in kurzen Sätzen, auch im freien Üben. Der Prüfungsmodus mit den 15 amtlichen Aufgaben bleibt.
91. Knotenkurs mit Hinnerk: neun Prüfungsknoten als echte Tau-Animation; Hinnerk macht vor, du bindest mit echtem Tau, die Crew stoppt die Zeit.
92. Manöverschule: sechs Manöver nach der Prüfungsrichtlinie mit Vorführung, Kommandos zur Auswahl, Ein-Finger-Steuerung. Die Einweisung kommt als Szene, Harms nennt seine Prüfpunkte.
93. Fragen und Karteikarten: Jede Frage wird vorgelesen. Antworten gehen auch per Zuruf („Alfa“ bis „Delta“, danach auch „A“ bis „D“), ein- und ausschaltbar. Easy/Tricky bleibt, wie es ist. Zu jeder Frage gibt es einen Merksatz.
94. Meine Prüfungen: aufgebaut wie die Prüfung, jeder Schein lernbar, „bestanden“ selbst eintragen, Kuchen je Thema, Prüfungsreife; nur an einer Stelle, Aussehen wie eine Prüfungsmappe.
95. Zeichen und Begriffe: Seezeichen-Kurs, Lexikon und Zeichen-Atlas werden eins; jedes Zeichen im Original, mit „prüfungsrelevant ja/nein“ und Schein; Suche.
96. Harms und Probeprüfung: Prüfung am Telefon wie in echt, beim SKS mit selbst bewerteten Freitext-Antworten; Generalprobe am Ende der Reise.
97. Spielekiste: nur Spaß, Rekorde nur dort. Easter-Eggs: viele, auch knifflige; die Katze ist stumm und süß.
98. Crew antippen: ein kurzer fester Satz und höchstens zwei passende Aktionen je Figur.
99. Einstellungen oben für alle (Scheine, Termine und Lernzeit, Ton und Lautstärke, große Schrift, Seite „Geräusche“ zum Anhören jedes Geräuschs, Rundgänge, Sicherung, Über die App, Haftung, Datenschutz, Impressum, App installieren); unten eingeklappt die „Werkstatt“ für KI, Stimmenpaket und Erzeugen.
100. Live-KI gibt es nur in der Werkstatt mit eigenem Schlüssel, nie in der Reise.

## B7 Das Starter-Set
101. Idee: eine kleine Schachtel im Buchhandel; die App ist gratis, die Schachtel bringt das Werkzeug für die Hände.
102. Annahme für die Geschichte: Du hast zwei kleine Seile (Dyneema 1,8 mm und ein etwas dickeres), ein kleines 3D-gedrucktes Boot auf einer Plattform oder einem Karton, eine kleine Klampe und einen Ring. Die Crew sagt, was du am Modell nachstellst. Wer nichts davon hat, schaut nur zu. Das Boot auf dem Bildschirm sieht aus wie das Modell.
103. Weitere Vorschläge für den Inhalt: Kursdreieck, Zirkel, weicher Bleistift, Merkkarten für Lichter, Tonnen und Signale, QR-Codes zu den Übungen, die BSH-Übungskarte 49, falls rechtlich möglich.
104. Karte 49: Die App zeigt die Karte selbst nie, nur Namen und Positionen. Die Rechte klärst du mit dem BSH; lizenzierte Nachdrucke scheint es im Handel zu geben.
105. Einstieg mit wenig Risiko: erst eine Seite „Was du zum Üben brauchst“ (gibt es), dann ein Set über einen Partner, später ein eigenes.

## B8 Die Reise im Ganzen (wie die Vision sie plante)
106. Das Boot wächst mit: Der SBF See ist ein reiner Motorbootschein. Zuerst fährt die Frieda unter Motor ohne gestellten Mast. „Mast stellen“ wird später ein sichtbarer Meilenstein, ab dem gesegelt wird (SKS, Binnen unter Segel).
107. Die Prüfungsmanöver übt man auf einem kleinen Schulboot mit Außenborder, passend zur echten Prüfung.
108. Später kommen SKS, Funk und Pyrotechnik als weitere Reiseabschnitte dazu: Funkgespräche in den Fahrt-Szenen, Pyrotechnik in einer Seenot-Etappe.
109. Überholt: Die ursprüngliche Planung mit vielen Etappen auf der Seekarte 7 und einem Etappen-Ablauf (Besprechung, Törnplanung, Folge, Fahrt-Szene, Praxis, Abendrunde, Logbuch) wurde am 04.11. und 07.11.2026 ersetzt durch eine durchgehende Geschichte in sieben Tagen als Hörreise. Grundsätze, Lernforschung und Starter-Set gelten weiter.
110. Überholt: Die 3D-Welt (dritte Person, Boot austauschbar, Wetter und Wellen kombinierbar) gibt es als Prototyp; später wurde entschieden: zuerst 2D-Film, in 3D nur Fahrten und Manöver, Gespräche in 2D.
111. Kosten: Der Umbau kostet keine Credits, nur die Vertonung.

## B9 Spielkonzept: Box, Reisekarte, Kajüte und Deck (Entwurf vom 10.11.2026)
112. Das Spiel in einem Satz: Du kaufst eine kleine Box; die Verpackung ist ein Stück Pier mit Klampe, Poller und Ring, darin liegen ein 3D-gedrucktes Modell der Frieda, Leinen und eine kleine Seekarte. Die App ist die Crew dazu.
113. Entschieden: Die Box-Verpackung ist wie ein Pier bedruckt. Klampe, Poller und Ring werden durch Löcher in der Box befestigt; mit Steinen beschwert ist die Box ein fester Pier. Mit dem Modell löst man Anlegeaufgaben und übt Knoten.
114. Entschieden: Klampe, Poller und Ring haben feste, gedruckte Plätze auf dem Pier, und derselbe Pier ist in der App gezeichnet. Die Leinenpunkte am Modell passen genau dazu, damit die Crew sagen kann: „Vorleine zum Poller vorn, Achterleine zur Klampe.“ Offen ist ein drehbarer Pfeil für Wind und Strom.
115. Entschieden: Die Sachen liegen in nummerierten Papiertütchen, die man aufmacht, wenn die Crew es sagt.
116. Entschieden: Eine kleine Seekarte (etwa DIN A4) liegt bei. Auf ihr navigiert man und sieht, wie weit man auf der Reise ist. QR-Codes führen zu den Knoten-Animationen.
117. Entschieden: Ein Code in der Box schaltet später alle Funktionen frei; ohne Box ist die App nutzbar, aber nicht vollständig. Das kommt ganz zum Schluss, bis dahin ist alles frei.
118. Offen: Kursdreieck und Zirkel mit in die Box? Modell, Klampe und Pier im selben Maßstab, damit Leinen und Knoten passen; das Boot in der App ist dasselbe wie das Modell.
119. Entschieden: Die Karte in der Box ist dieselbe wie in der App. Sie ist Fortschrittsanzeige und Navigationsschule. Man sieht ihr nicht an, wohin der Weg führt; man navigiert von Ort zu Ort.
120. Entschieden: In den ersten Tagen navigiert die Crew und bringt es dir bei, langsam übernimmst du, etwa ab Tag 4 navigierst du allein. Leiter: Tag 1 schaust du zu und findest den Heimathafen; Tag 2 findest du eine Tonne und liest ihre Position; Tag 3 misst du Kurs und Distanz mit Smilla; Tag 4 planst du die Etappe allein (Kurs, Distanz, Fahrzeit, Tide); Tag 5 kommen Kompass, Peilung und Missweisung dazu (Nachtfahrt); Tag 6 Strom und Koppelort (Sturm); Tag 7 alles gemischt mit Kreuzpeilung und eine Aufgabe im Format der amtlichen Navigationsaufgabe.
121. Entschieden: Du zeichnest den Kurs selbst mit Bleistift auf deine Papierkarte; in der App erscheint dieselbe Linie. Am Ende ist die ganze Route von dir gezeichnet. Offen: kleine Kästchen neben jedem Ort zum Ausmalen.
122. Entschieden (10.11. abends): Die Seekarte 7 (ähnlich der Übungskarte 49) bleibt eine Übungskarte für die Navigationsschule und die Prüfungsaufgaben. Für die Reise zeichnest du eine neue, kleine Karte im Stil einer Piratenkarte, etwa ein Fünftel so groß wie die Karte 49; ab und zu baut die Geschichte einen Umweg ein, damit man genug herumkommt.
123. Kartenauftrag für deine Piratenkarte: DIN A4 quer, etwa 20 × 14 Seemeilen; Breitengrad-Skala links und rechts (daran misst der Zirkel), Längengrad-Skala oben und unten; Kompassrose mit Missweisung; normgerechte Seezeichen (rote und grüne Tonnen, Mitte-Fahrwasser, vier Kardinaltonnen um ein Wrack, Einzelgefahr, gelbe Sonderzeichen, Leuchtturm mit Kennung, Richtfeuer); Tiefenzahlen und Tiefenlinien, Watt mit Priel und Pricken; Strom-Raute und Gezeitenangaben; Peilobjekte an Land; Sperrgebiet, Naturschutzgebiet, kleines Verkehrstrennungsgebiet, Ankerplatz; alle Orte der Reise; kein Weg eingezeichnet. Inzwischen gibt es die Reisekarte „Brede-Bucht“ als Platzhalter; du überarbeitest sie noch.
124. Die Hörreise hat zwei Modi: „Vor Anker“ (du sitzt still, tippst und machst Aufgaben gleich mit) und „In Fahrt“ (du bist unterwegs, hörst zu und antwortest laut; Aufgaben landen für später in der Reisekarte). Man kann in der Folge umschalten. Die Namen sind noch zu bestätigen. Mitreden braucht einen eingeschalteten Bildschirm.
125. Entschieden: Die wichtigsten Funktionen sind Hörreise, Lernkartei (Prüfungsfragen), Knotenkunde und Navigationsschule. Sie funktionieren unabhängig voneinander, und immer leitet die Crew Schritt für Schritt an. Die App wird insgesamt schlichter.
126. Entschieden: Die Hörreise findet in der Kajüte statt. Dort gibt es auch einen Knopf für die Praxis-Übung im 3D-Fenster. Minispiele verschwinden aus der Kajüte.
127. Vorschlag (offen): Jede Funktion ist ein Gegenstand in der Kajüte: Hocker für die Hörreise, Kartentisch für Reisekarte und Navigation, Bücherregal für Lernkartei, Zeichen und Meine Prüfungen, Knotenbrett, Manöverbrett für die Praxis, Telefon für Harms. Alle teilen sich einen Lernstand.
128. Entschieden: Deck ist die Spaßabteilung. Man tippt aufs Ruder und steuert die Frieda frei in 3D, sie startet dort, wo man sie zuletzt gelassen hat. Man erkundet Häfen, findet Minispiele, baut das Boot aus.
129. Vorschläge (offen): Häfen an Deck erst frei, wenn die Hörreise sie erreicht hat; Ausbau als Belohnung fürs Lernen (Steuerrad nach Tag 3, Laternen nach Tag 5, Skipperwimpel nach Tag 7, Farbe und Name jederzeit); Minispiele als Fundstücke (Flaschenpost im Hafenbecken öffnet ein Spiel).
130. Entschieden: Der alte Törn und der alte Probetag fallen weg, ihre Spielstände bleiben lesbar. Die Spielekiste geht an Deck, alte Folgen und Tests gehen in die Werkstatt.
131. Offen: der Name der Hörreise. Vorschläge: „Frieda funkt“ (Claudes Wahl), „Sieben Tage Frieda“, „Leinen los“, „Kurs Harmsoog“, „Logbuch der Frieda“, „Kajütenfunk“. Vor der Veröffentlichung Markenrecherche.
132. Vorschlag Einstellungen aufräumen: für alle sichtbar nur Schein und Termine, Name und Anrede, Ton, große Schrift, Gratis-Stimme je Figur, Vorlesen und Mitreden, Rundgang, Sicherung, Über die App; alles für Entwickler in die Werkstatt.

# Teil C · Deine Entscheidungen (in zeitlicher Reihenfolge)
*Quelle: docs/entscheidungen.md. Jede Entscheidung steht ausgeschrieben da. „Überholt“ heißt: Eine spätere Entscheidung hat sie ersetzt; das steht dann dabei.*

## C1 Grundsätze der App (Oktober 2026)
133. Altersfreigabe ab 12 Jahren (09.10.2026).
134. KI-Funktionen gibt es bei der Veröffentlichung nur, wenn der Nutzer einen eigenen Schlüssel einträgt, sonst sind sie aus. Die Stimmen kommen aus dem Stimmenpaket. Wunsch: auch Schlüssel anderer Anbieter (zum Beispiel Gemini) zulassen (09.10.2026).
135. Veröffentlichung als etwas zum Verschicken mit eigenem Icon auf dem Handy: ein Installieren-Knopf in der Web-App und zusätzlich eine Android-Datei (APK), falls das mit vertretbarem Aufwand geht (09.10.2026).
136. Für die Live-KI gibt es vorerst kein Tageslimit; ein Limit kommt später.
137. Stimmenpaket: Claude erzeugt es in der Cloud mit dem ElevenLabs-Schlüssel als Secret; für die Hörreise erst, wenn die Folgen ausgereift sind, und zuerst nur ein Teil einer Folge als Test (20.10.2026).
138. Stimmenqualität hoch: vor der Erzeugung das beste Modell prüfen und Probesätze anhören. Für die Hörreise gilt der Hörtest: Eleven v4 hat gewonnen.
139. Die „Weiter“-Knöpfe bleiben gelb-orange (09.10.2026).
140. Ein eigener Server (Cloudflare-Worker) ist gestrichen; Konten über Supabase sind erlaubt, kommen aber erst nach der Veröffentlichung.
141. Farben für den Lernstand (22.10.2026): Eine Frage wird rot ab drei Fehlern. Dunkelgrün wird sie erst bei vier richtigen Antworten in Folge an mindestens zwei Tagen, und seit dem 04.11. nur, wenn diese Serie mindestens eine Woche umspannt. Die eigene Einschätzung „Easy/Tricky“ wiegt schwerer als der Klick.
142. Überholt: Am 22.10.2026 war der Kajütenfunk als Coaching ohne durchgehende Geschichte geplant (12 bis 15 Minuten je Folge). Ersetzt am 04.11. und 07.11. durch die Hörreise als Geschichte.
143. Überholt: Die alten Folgen sollte zunächst der Nutzer selbst überarbeiten. Ersetzt am 20.10.2026: Alle Folgen werden völlig neu geschrieben.
144. Haftungsausschluss (23.10.2026): steht in „Über die App“ und im Impressum. Inhalt: Man lernt hier nicht sicher alles richtig, soll in den amtlichen Veröffentlichungen nachlesen, und die Haftung ist ausgeschlossen, soweit das Gesetz es erlaubt. Ganz ausschließen lässt sie sich nicht (Vorsatz, grobe Fahrlässigkeit, Leben und Gesundheit, Produkthaftung). Vor der Veröffentlichung anwaltlich prüfen lassen.
145. Startschuss für die Hörfolgen am 24.10.2026: Das damalige Konzept und die dritte Fassung der Podcast-Bibel gelten; die Probefolge wird in der App erzeugt.

## C2 Neue Richtung: die Reise (27. Oktober bis 4. November 2026)
146. Skipper wird eine Reise mit der Crew: Kern behalten, aufräumen, die App ist gratis, verkauft wird ein Starter-Set. Der Törn als eigener Bereich entfällt und wird Teil der Reise. Navigation und Knoten kommen früh und verteilt (27./28.10.2026).
147. Reihenfolge der Inhalte: erst die Grundlagen, dann See, dann Binnen. Der SKS kommt später als eigener Kurs. Ziel sind etwa 30 Stunden bis zur Prüfungsreife für SBF See und Binnen (29.10.2026).
148. Mehr selbst steuern und entscheiden, zum Beispiel an welcher Seite man an einer Tonne vorbeifährt. Wo sich etwas zeichnen lässt, kommt Grafik dazu, aber gesprochen so, dass man es auch ohne Bild versteht. Fragen dürfen mehrfach vorkommen. Mehrere Orte, auch Ankern in der Natur und eine Nachtfahrt. Humor und Seemannssprache im Alltag kommen in den Wortschatz (29.10.2026).
149. Figuren (29.10.2026): Hinnerk geht nach Gefühl und irrt dabei, Smilla kennt die Regeln. Hinnerk darf aber nicht „dumm“ wirken. Kaum Ernst, nur bei wichtigen Themen.
150. Übungsset als Annahme (01.11.2026): zwei kleine Seile, ein kleines 3D-gedrucktes Boot auf Plattform oder Karton, kleine Klampe und Ring. Die Crew redet mit dir und mit dem Bildschirm. Fehlende Animationen werden systematisch gebaut, das Boot darin sieht aus wie „unser“ Schiff.
151. 3D-Welt (01.11.2026): Animationen und Fahrt-Szenen künftig in 3D aus der dritten Person, Boot leicht austauschbar, moderner süßer Stil, später eine Wimmelwelt mit kleinen Wesen. Die alten Animationen bleiben. Zweite Runde: weicher, gemütlich, warm, detailreich; Steuerung mit einem Finger; Wetter und Wellen kombinierbar; Zusammenstöße; Hafen. Inzwischen gilt: zuerst der 2D-Film, 3D später.
152. Steuerung in 3D: zuerst nur die Pinne wie am Außenborder (Pinne nach rechts, Bug nach links); das Steuerrad kommt später als Belohnung. Außerdem: Antworten immer 2 × 2 angeordnet; bei einer Frage alles andere ausblenden und anhalten; allgemein aufgeräumter (01.11.2026).
153. Gesamtplan (03.11.2026): Die mitwachsenden Anreden sind angenommen. Ein Irrtum muss nicht mehr innerhalb von 20 Sekunden berichtigt werden; er bleibt nie offen, wird aber flexibel aufgelöst. Eine geplante Figur namens Frieda ist gestrichen. Hinnerk sieht nachts schlecht. Jasper ist eine eigene Figur an der Boje, seine Stimme suchst du aus. Vorgehen: erst Folge 1 beschreiben und kritisieren lassen, dann die Regeln verfeinern.
154. Gespräche und Wahlen (03.11.2026): Smilla hört eine Woche vor dem Prüfungstermin auf; wer schneller ist, ist früher fertig und paukt danach trocken. Gespräche haben Antwortknöpfe, jede Antwort bekommt eine eigene Reaktion (alle vertont, nur die gewählte wird gespielt). Scheinwahlen sind oft erlaubt: Der Weg ist vorgegeben, bei der „falschen“ Wahl findet die Crew einen Vorwand. Das Boot heißt „Frieda“.
155. Kein Zeitdruck: Keine Uhr entscheidet für dich, außer in der Probeprüfung. Die Einstufung ist keine Pflicht; optional gibt es einen Kenner-Test zum Überspringen.
156. Mehr 3D (03.11.2026): Fahrten und Manöver in 3D, Gespräche in 2D in der Kajüte. Das Boot ist die Grundlage aller Aufgaben und Animationen und bleibt in allen Ansichten dasselbe. Die Reise wird ein richtiger Törn von Hafen zu Hafen und von Tonne zu Tonne; neue Orte werden mit den Folgen gebaut, die sie brauchen.
157. Grundsatzentscheidungen (04.11.2026): Das Ausbildungsheft mit Kompetenzen ist das Rückgrat der App. „Sicher“ heißt: drei Dimensionen (wissen, anwenden, echt mit den Händen) mit Nachweis an verschiedenen Tagen. Die Lernkartei wird repariert, ein besserer Wiederholungs-Algorithmus kommt später. 3D wird das einzige Übungsgerät für die Manöver; das 2D-Manöverspiel bleibt, bis 3D alle sechs Prüfungsmanöver kann.
158. Lineare Reise (04.11.2026): Die Ausbildung wird eine durchgehende Geschichte. Ziel ist, Smilla zu ihrem neuen Schiff zu bringen, einem Segelschiff, auf dem Harms Segelkurse gibt und auch dich prüft. Beim Anheuern erfährst du: Ohne bestandene Prüfung muss Hinnerk allein heimfahren. Sieben Reisetage („In sieben Tagen zum SBF See“, jeder Tag unterbrechbar); Anheuern und Rückweg sind Bonus. Ton gemütlich-komisch mit echter Spannung (Sturm, Seenot). Am Anfang hörst du fast nur zu, dann machst du mehr selbst. Knoten und Navigation früh, bis etwa zwei Drittel der Reise beherrscht. Das Miniaturboot auf dem Tisch heißt auch „Frieda“; die Kiste hat Fächer, die man erst öffnet, wenn man sie braucht. Orte werden passend erfunden. Folgen abwechslungsreich, auch ruhige Kajüten- und Garn-Folgen. Hinnerk zündet sich ab und zu die Pfeife an (nicht verherrlichen).

## C3 Die Hörreise (7. November 2026)
159. Die Reise wird vor allem eine Hörreise zum Hören im Auto oder im Fitnessstudio: ein Hörspiel mit Zwischenfragen. Bilder und Animationen laufen mit, gesprochen so, dass man sie nicht braucht. 3D-Aufgaben, Knoten und Karte gibt es weiter, sofort oder später.
160. Aufgaben werden im Hörspiel aufgeschoben und landen in der Etappe. Auf der Etappen-Karte rückt die Frieda vor; Farben grau, gelb (gehört), hellgrün, dunkelgrün, dazu ein Zeichen für „wieder fällig“.
161. Fragen: eine Glocke als Signal; den Prüfungswortlaut liest Harms. Zwischenfragen in passenden Formen, nie alle vier Antworten. Am Ende jeder Folge gab es eine Fragerunde mit den amtlichen Fragen; das ist seit dem 16.11. ersetzt durch „Harms fragt zurück“ (Fragen früherer Folgen).
162. Fragen kommen nach Themenblöcken. Gefragt wird, was zur Szene gehört. Erklärungen folgen keiner Schablone. Hinnerk irrt nicht immer.
163. Die Crew wächst: Klabauter ist beim Aufbruch verschwunden und landet in Folge 1-8 (damals 1-6) wieder an Bord. Quirin steigt an Tag 2 in Klüverhafen zu; er kennt Boote, Motoren, Knoten und Schleusen, aber nicht die Regeln auf See, und lernt mit. Harms' Segelschiff heißt „Albertine“.
164. Jede Frage darf mehrmals vorkommen, aber erst nach ihrer Heimat-Folge. Überblicke höchstens einer je Folge und drei je Tag.
165. Themen werden öfter wiederholt: erst Überblick, dann Folge, dann überraschend als Handlung mit eigener Entscheidung (Dreiklang). Nicht alle Fragen, aber manche.
166. Ernstfall erst später: Eine Gefahrenlage passiert nie in der Folge, die sie erklärt, sondern überraschend mindestens zwei Folgen später. Alle dürfen irren, auch Hinnerk bei Sicherheit (er will beim Tanken die Pfeife anzünden).
167. Denkpausen sind immer sechs Sekunden. Harms hat kein Geheimnis, nur eine Vorgeschichte mit Hinnerk. Ähnliche Antworten liest Harms zusammengelegt, die Crew erklärt die Unterschiede.
168. Anrede nach Wahl: Frau, Mann oder neutral. Klabauter schreit eher und kommt höchstens dreimal je Folge. Quirin oder Jasper, nie beide zugleich. Harms prüft ernst, ohne Musik, schnell.
169. Folge 0 „Anheuern“ war der erste App-Start mit Kennenlernen. Überholt: Folge 0 ist am 16.11. entfallen. Ab der ersten Folge stellt sich niemand vor, den man schon kennt; Neue bekommen einen eigenen Auftritt.
170. Folgen dauern 7 bis 15 Minuten (damals); seit dem 16.11. gilt die Lernlast statt fester Längen.

## C4 Hörspiel neu denken (16. November 2026)
171. Leitbild in deinen Worten: „Stell dir vor, wir würden ein Hörspiel machen!“ Natürliche Gespräche und mehr Ruhe, aber kein strenges Regelwerk.
172. Keine starren Zahlen je Folge. Manche Fragen gehören zusammen und gehen als Bündel, manche brauchen eine eigene Szene.
173. Mehr Folgen, mehr Tage, andere Aufteilung sind in Ordnung. Je Hörsitzung („Hörtag“) etwa 20 bis 40 Minuten, zwei bis drei kurze Folgen. Grundstruktur und Mechaniken bleiben. Erst testen, dann anpassen.
174. Harms fragt nicht direkt nach der Folge deren Inhalt ab, sondern Fragen früherer Folgen, mit Abstand, damit nicht nur das Kurzzeitgedächtnis geprüft wird.
175. Natürliche Entweder-oder-Fragen ohne Funkwörter (zum Beispiel „Backbord oder Steuerbord?“) werden getestet.
176. Keine Quote für Redeanteile: Smilla, Hinnerk und die Gäste tragen die Folgen, Klabauter ist Nebenfigur, Backbord miaut manchmal.
177. Es gibt eine Karte: die Brede-Bucht; du überarbeitest sie noch.
178. Folge 0 entfällt. Damit sind die alte Folgenlänge, die Fragerunde direkt nach der Folge und die Zahl „sieben Tage“ im Test bzw. offen.

## C5 Film, Baukasten und Stil (20. bis 23. November 2026)
179. Film und Ebenen (20.11.2026): Die Bilder der Hörreise sind ein Film aus der Grund-Szene: unser Schiff in seinen Szenen, Blickwinkel Seite, Heck, oben und nah, Übergänge wie ein Schwenk. Zuerst in 2D; 3D erst, wenn der 2D-Film gefällt.
180. Die Grundfassung ist ein Hörspiel fürs Auto ohne Tippen. Denkfragen der Crew bleiben, mit sechs Sekunden Stille und Auflösung.
181. Ebenen zum Zuschalten in drei Stufen: nur hören, mitsprechen, mit Händen (Karte und Zirkel, Knotenbrett, Kiste). Dazu ein Schalter Harms an oder aus.
182. Harms erzählt am Anfang jedes Hörtags kurz „Was bisher geschah“ (knurrig, mit Seitenhieben auf Hinnerk) und hält den Film für Prüfungsfragen an.
183. Die Kiste spielt nur am Rand: Wahl am Anfang, Abendwache, Zwischenaufgaben. Die Geschichte braucht sie nicht.
184. Filmprobe (20.11.2026): Von drei Proben trägt Fassung A „Hafenkomödie“ am besten. Die Gespräche passt du selbst an; dafür schreibst du Notizen im Player.
185. Bühne: Glasebenen, weich. Figuren und Boot sind austauschbar: Farbe, Ausbau und Aussehen gelten überall, wo sie vorkommen. Figuren detailreicher im Stil von Pettersson und Janosch. Backbord ist rot getigert, „keine Grenzen“ für ihren Unsinn. Du bekommst Auswahl in der „Werft“.
186. Standardschiff (21.11.2026): ohne „Schnickschnack“. Extras (Kanone, Anker, Antenne …) kommen mit der Zeit dazu, freigeschaltet über die Tage der Hörreise. Bis du die Tage festlegst, ist ein Testmodus an, in dem alles frei ist.
187. Figuren-Varianten (21.11.2026): viele Varianten bei Körperbau, Augen und Stil, „süßer“, mit und ohne Strich; Menüs und Kajüte im Glasplatten-Stil zur Auswahl.
188. Stile erkunden (22.11.2026): Das Werft-Rad zeigt zuerst nur Figuren und Glasplatten-Stile, der Rest liegt hinter „Mehr“. Es bleibt bei Glasplatten; verschiedene Stilrichtungen nach Künstlern wurden als Grundkonzepte erkundet.
189. Verworfen (22.11.2026, deine Worte: „Die neuen Stile sucks“): die neuen Stilrichtungen und Macharten. Figuren bleiben im Feder- und Aquarell-Stil und werden weiterentwickelt, auch aus allen Winkeln. Hauptstil bleibt die weiche Glasplatten-Bühne.
190. Figuren-Standard (22.11.2026): Stil „Feder laviert“ für alle. Körperbau: Hinnerk, Smilla, Hilke und Klabauter kräftig, Harms schlaksig, Backbord klassisch, neue Figuren kräftig. Alle übrigen Figuren im selben Stil. Smilla etwas attraktiver, aber jugendfrei. Alle Heck-Ansichten zeigen dieselbe Frieda.
191. Gangarten und Figuren (23.11.2026): Gangarten wie voreingestellt; eine Polizistin mit Kollegen; Kleidung in unterscheidbaren Farben (Hafenmeister mit Warnweste); eine Mäusefamilie und eigene Fantasietiere. Menüs mehr wie das alte mit den alten Symbolen; Deck und Kajüte wie heute; Heranfahren bleibt beim Ding und zeigt Einzelheiten, statt umzuschalten.
192. Glas und Kajüte (23.11.2026): Das Standard-Glas bleibt. Die Kajüte füllt den Bildschirm. Beim Heranfahren kippt die Seekarte langsam in die Draufsicht; das Knotenbrett kommt so nah, dass es fast den Bildschirm füllt. Knotenbilder sind die Endbilder der Knoten-Animationen. Deck: Smillas Zettel und „Weiter“ nebeneinander, damit alles auf einen Bildschirm passt. Die mit einem schwächeren Modell gebauten Menü-Animationen gelten nicht. Fabelwesen in kleinen Gruppen, witziger und süßer, im Aquarell ohne Umriss: Alles mit Umriss spielt in der Geschichte mit, der Rest sind Extras (auch die Mäuse).
193. Kajüte und Sprechen (23.11.2026): Personen sitzen nah am Tisch. Beim Heranfahren noch näher heran; Schrift passt auf die Schilder. Knotenwürmer haben einen echten Achtknoten als Körper. Wer an Deck spricht, dreht den Kopf her, und der Mund bewegt sich. Weniger Tiefe, Personen scharf. Die Kajüte wieder zum Hin- und Herwischen in der alten Aufteilung.
194. Deck und Kajüte in der App (23.11.2026): Deck im Vollbild, Schiffsrennen im neuen Stil. Kajüte mit mehr Tiefe beim Wischen, Gegenstände vorn (Stiefel usw.) verschieben sich gegen die hinteren; alle antippbaren Dinge eingebaut; Hocker antippen heißt: sich in die Runde setzen. Gemütlicheres Licht; Becher für Hinnerk, Smilla und dich; Smilla etwas kleiner. Hinnerk-Varianten zur Auswahl. Mäuse mit Mauselöchern, die angetippt fliehen; Fabelwesen vereinzelt; Klabauter und Backbord unterwegs, Backbord jagt Mäuse, nicht zu viel Gewusel; Möwen im neuen Stil. Danach die ersten Folgen neu mit der Kajüte als Szenenbild. Von Claude dazu entschieden und noch zu bestätigen: Tiefe physikalisch richtig (nah wandert schneller), Deck am Liegeplatz statt an der Tankstelle, die Seekiste führt zu „Frei üben“, Crew antippen führt über die Sprechblase ins Crew-Menü.

## C6 Lauf 8 und danach (22. November bis 4. Dezember 2026)
195. Klabauter fehlt in Deck und Kajüte, bis Folge 1-8 gehört ist (im Testmodus ist er da). Das Charterboot im Hafenkino manövriert sichtbar.
196. Hinnerk mit Walross-Schnauzer ist Standard. Alle Menschen bekommen Punktaugen, Tiere behalten ihre Augen. Die Figuren müssen qualitativ besser werden. Grafisch muss alles zusammenpassen; wenn der Stil feststeht, wird alles nachgezogen.
197. Harms tritt in Tag 1 erst ab Folge 3 auf. Er fragt nicht mitten in einer Szene ab, sondern am Anfang, am Ende oder an geeigneten Pausen (Anruf, Warten).
198. Fortschritt: Das Rennen sieht man beim Öffnen und weiß grob, wo man steht. Die genaue Übersicht gibt es nur an einer Stelle, eventuell umschaltbar zwischen Kuchen und Liste. Der Zettel an Deck entfällt, Smillas Aufgaben genügen.
199. Navigation in der Kajüte: runder Tisch um die Karte, die Hände kommen aus der Richtung der jeweiligen Person. In den Folgen und in der Navigationsschule dieselbe Karte und dieselbe Ansicht. Anfangs navigiert die Crew, du schaust mit.
200. Kajüte: Smilla kann aufstehen. Gäste holen sich einen Stuhl, oder es steht standardmäßig ein freier am Tisch.
201. Player (25.11.2026, deine Worte): „Der Film läuft durch, die Animationen kommen im Film vor, ohne Umschalten. Bei Fragen sieht man NUR die Frage, dann können wir den ganzen Platz für die Frage nutzen. Nur wenn eine Darstellung (Schild o. ä.) da ist, sieht man sie.“
202. Vollbild (04.12.2026): Der Film läuft im echten Vollbild mit einer Mini-Leiste unten, die verschwindet, wenn man nichts tippt. Bestätigt: „Das mit dem Vollbild funktioniert jetzt. Die Leiste etc. so beibehalten.“
203. Länge (04.12.2026): „Die Länge etc. passt so. Lieber weniger Garn und mehr Infos.“
204. Stoff vor Garn (04.12.2026): Prüfungsstoff hat Vorrang. Wird eine Folge zu voll, fliegt zuerst Garn raus, nie eine Frage aus dem Reiseplan. Hinnerks Geschichten von früher sind kurze Kommentare, keine Rückblende im Bild.
205. Grafik zuerst (04.12.2026, deine Worte): „Das ist schon lang ganz wichtig auf der Prioritätenliste, dass die Grafik zuerst passt und wir die Szenen überall wiederverwenden können.“ Heck, Plätze und Haltungen werden jetzt fertig gemacht, danach die Serie.
206. Vertonung (04.12.2026): Du wolltest die ersten sieben Tage vertonen. Offen, weil bisher nur Tag 1 geschrieben ist (etwa 35.000 Zeichen) und die Credit-Obergrenze bei 25.000 liegt.
207. Aufräumen: Der Hocker zeigt nur noch die aktuellen Folgen, der Rest kommt ins Archiv; alte Entwurfsseiten kommen ins Archiv. Das Lektorat soll schneller und besser werden.

# Teil D · Die Geschichte der Reise
*Quelle: docs/reise.md Abschnitte 1 bis 6 (Fundament seit 04.11.2026, Hörreise seit 07.11.2026).*

## D1 Die Geschichte in Kürze
208. Ziel der Reise: Die Crew bringt Smilla zu ihrem neuen Schiff, der „Albertine“, einem Segelschiff auf der Insel Harmsoog. Dort gibt Kapitän Harms Segelkurse, nimmt dir die Prüfung ab und gibt dir den Schein.
209. Warum du gebraucht wirst: Du musst die Prüfung bestehen, sonst muss Hinnerk allein heimfahren. Das sagt Harms in seiner Sprachnachricht in Folge 1-1.
210. Später kommt dazu: Hinnerk sieht nachts schlecht. Er weiß es und gibt es nicht zu, darum ankert er „vor Dunkelwerden, immer“. Eigentlich dürfte er nachts nicht mehr fahren. An Tag 5 kommt es heraus, und ab da gehst du die Nachtwachen.
211. Sieben Reisetage. Jeder Tag hat mehrere Folgen und lässt sich jederzeit unterbrechen. Wer frei hat, kann die Reise in sieben echten Tagen durchspielen; es darf aber auch Wochen dauern. Vorläufig: Mit Hörtagen von 20 bis 40 Minuten wird die Reise länger und wird neu verteilt.
212. Bonus: Der Rückweg nach dem Ziel ist Bonus. Folge 0 „Anheuern“ ist entfallen; offen ist, wo Kennenlernen, Anrede und die Kiste stattdessen erklärt werden.
213. Die Crew wächst: Tag 1 morgens sind Hinnerk, Smilla und du an Bord. Klabauter ist abgehauen; alle vermissen ihn, Hinnerk tut gleichgültig und legt trotzdem jeden Abend Zwieback raus. Tag 1 abends sitzt Klabauter im Schilfwinkel wieder auf dem Kajütdach.
214. Tag 2 abends sitzt in Klüverhafen Quirin mit Seesack auf dem Steg: Binnenschiffer aus Bayern, kennt Boote, Motoren, Knoten und Schleusen besser als alle, aber die Regeln auf See nicht. Er will auf einen Job auf hoher See umsatteln und hofft, dass sich die Seekrankheit gibt.
215. Tag 3 ist Quirin an der Schleuse der Experte, auf See Anfänger wie du. Tag 4 geht er beim Trockenfallen zu Fuß nach Lüttoog zu einem Probetag. Im Inselhafen liegt Jasper, der Segler, der alles besser weiß, bis zu seiner Seenot an Tag 6. Tag 7 kommt Quirin mit der Fähre zurück, Harms prüft euch beide.
216. Quirin oder Jasper, nie beide zugleich. So hat jeder Abschnitt seinen Gast, und höchstens vier sind im Gespräch.
217. Die alte Geschichte: Hinnerk und Harms hatten 1991 im Nebel auf der Elv einen Zusammenstoß, Hinnerk mit seiner Fähre, Harms als Lotse auf einem Frachter. Im Nebel darf keiner Kurs halten; beide hätten ausweichen müssen. Jeder gibt dem anderen die Schuld. Andeutung an Tag 1, Nebel-Folge an Tag 5, Aussprache an Tag 7.
218. Das Motorboot heißt „Frieda“, die Miniatur auf deinem Tisch auch.
219. Ton: gemütlich-komisch, ab 12 Jahren, dazwischen echte Spannung (Wasserschutzpolizei, Nacht, Nebel, Sturm, Seenot). Jede Folge endet mit einem Haken auf morgen: ein Anruf, ein Wetterbericht, ein halber Satz.
220. Spannungsbogen: Tag 1 Aufbruch (Klabauter ist zurück); Tag 2 erste Erfolge (fremder Hafen, Quirin am Steg); Tag 3 Gewusel mit Quirin (Schleuse); Tag 4 Abenteuer (Wasserschutzpolizei, Watt, Jasper, erzwungene Nachtfahrt); Tag 5 Ernst (Hinnerks Geheimnis, deine erste Wache); Tag 6 Höhepunkt (Sturm, Mensch über Bord, Mayday bei Jasper); Tag 7 Ankunft (du führst, Prüfung, Hinnerk und Harms reden über die Elv, Abschied).

## D2 Figuren und ihr Bogen
221. Hinnerk: Kapitän, Hände und Gefühl. Fährt schnell und „irgendwie“, hat Bauchregeln, raucht ab und zu Pfeife. Bogen vom „Finger weg“ bis zum ersten „Skipper“ am Ende von Tag 6.
222. Smilla: Matrosin, Kopf und Regeln, fährt vorsichtig, geht am Ziel auf Harms' Segelschiff. Bogen von der Ungeduldigen zu der, die dir die Wache übergibt.
223. Klabauter: Papagei der Frieda. Krächzt und schreit statt zu reden, wenig, aber im richtigen Moment: warnt, petzt, wiederholt das Merkwort („Dreihundert! Dreihundert!“). Höchstens drei Einwürfe je Folge. Bleibt, wie er ist.
224. Backbord: Bordkatze, stumm, macht Unsinn.
225. Harms: Prüfer, wartet am Ziel, ruft unterwegs an, Rivale von Hinnerk seit der Elv. Prüft ernst, ohne Musik, zügig. Sagt am Ende einmal „Gut.“
226. Quirin: Binnenschiffer aus Kelheim, dein Mitlernender. Fragt, was du fragen würdest, verwechselt Binnen und See, hilft dir bei Handgriffen, ist auf offener See seekrank. Später im Binnen-Teil der Experte.
227. Jasper: Segler an seiner Boje vor Lüttoog, hat für alles eine einfache, falsche Regel („Ich sag immer Nord“). Bogen vom Besserwisser zu „Ich weiß es nicht“ nach seiner Rettung.
228. Gäste an einzelnen Orten: Hafenmeisterin Hilke, Wasserschutzpolizei, Schleusenwärter, Seenotretter.
229. Anreden wachsen mit, höchstens drei je Folge, ohne Namen. Du wählst „als Frau“, „als Mann“ oder „neutral“. Tag 1–2 neutral „Landratte, Frischfisch, Bordküken, Seegurke“, als Frau „min Deern, Leichtmatrosin“, als Mann „min Jung, Leichtmatrose“; Tag 3–4 „Frischling, Wattwurm, Ausguck“ bzw. „Matrosin/Matrose“; Tag 5–6 „Wasserratte, Nachteule, Sturmvogel“ bzw. „Seebärin, Steuerfrau/Seebär, Steuermann“; nach dem Sturm Hinnerks leiser Satz „Käpt'n“ bzw. „Skipperin/Skipper“; Tag 7 genauso.
230. Hinnerks Wörter für deinen Lernstand: neu „Finger weg.“ / „Guck erst mal zu.“; gehört „Hast's gehört. Nu sitzt's noch nich.“; geübt „Wird langsam.“ / „Nochmal. Einmal is Glück.“; freigegeben „Dat gehört jetzt dir.“ oder er zündet sich wortlos die Pfeife an; sicher „Sitzt wie 'n Webeleinstek.“; eingerostet „Da is Rost dran. Zeig nochmal.“
231. Pfeife: Beim Tanken will Hinnerk sie aus Gewohnheit anzünden, Smilla nimmt ihm das Streichholz weg. Sonst zündet er sie in ruhigen Momenten und als stilles Lob an. Nie verherrlicht.

## D3 So wird auf der Reise gelernt
232. Vom Passagier zum Skipper: Tag 1 nur zuhören, Ausguck, kleine Handgriffe; Tag 2 erste Minuten an der Pinne; Tag 3 selbst steuern im Kanal; Tag 4 selbst ankern; Tag 5 allein Wache; Tag 6 Kurs planen und im Sturm anpacken; Tag 7 führst du. Anfangs macht die Crew alles, auch das Anfunken der Häfen.
233. Knoten: Darüber geredet wird ab Tag 1 (wann man welchen braucht), gebunden ab Tag 2, erst die leichten, dann die schweren: Tag 2 Achtknoten und Klampe, Tag 3 Rundtörn und Webeleinstek, Tag 4 Palstek und Kreuzknoten, Tag 5 Stopperstek und Schotstek. Ab Tag 5 kann man alle Knoten.
234. Navigation: in der Abendwache ab Tag 1 (siehe Regeln). Bei zwei Dritteln der Reise sitzt das Wichtigste.
235. Abwechslung: Fahrtage, Hafen, Ankern, Schleuse, Nacht, Nebel, Sturm, auch ruhige Kajüten-Folgen (Pauken mit der Crew).
236. Was zählt: Ohne Antwort zählt eine Frage als „gehört“. Eine richtige Antwort zählt fürs Wiederholen. Dunkelgrün wird eine Frage erst, wenn sie auch einmal in Prüfungsform (vier Antworten) sitzt.
237. Übersicht der Reise: eine schlichte Karte der Reisetage, die Frieda rückt vor, jede Folge ist eine Station. Farben: grau nicht gehört, gelb gehört, hellgrün das meiste gelöst, dunkelgrün alles gelöst; eine kleine Zahl zeigt, wenn Fragen wieder fällig werden. Station antippen zeigt Kacheln (Folge nochmal, Fragen, Bilder, Animationen, 3D, Knoten, Karte).
238. Das Ausbildungsheft misst, was du weißt, verstehst und kannst. Die Geschichte richtet sich danach: Was freigegeben ist, darfst du; sonst macht es die Crew.
239. Die Kiste: Auf dem Tisch steht von Anfang an die Miniatur-Frieda. Die Sachen liegen in Tütchen, die man öffnet, wenn die Geschichte es sagt (Vorschlag: Tag 2 Tau und Mini-Klampe; Tag 3 Ring, Kursdreieck, Zirkel, Karte; Tag 4 dickes Tau und Mini-Anker; Tag 5 Mini-Laternen und Mini-Rettungsring; Tag 7 Skipperwimpel). Jede Übung hat zwei Wege, virtuell und echt („Hält er? Ehrlich.“), beide zählen getrennt.

## D4 Orte und Route (Reisekarte „Brede-Bucht“, Platzhalter bis zu deiner Karte)
240. Es gibt keine freie Welt, sondern kleine Szenen mit eigenem Look; gebaut wird nur, was die Folgen brauchen. Zwischen den Szenen fährt die Frieda im Zeitraffer auf der Karte, oder es gibt einen Schnitt in die Kajüte.
241. Tag 1: Kuttershaven (Heimathafen mit Steg, Tankstelle, Hafenbecken, Ausfahrt mit Fähre) → Fluss Brede → Ankerbucht Schilfwinkel; etwa 7 Seemeilen; grün, Schilf, Abendlicht.
242. Tag 2: Schilfwinkel → Strom Elvmünde (breites Fahrwasser mit Frachter und Bagger, Tonnen E1 bis E6) → Klüverhafen; etwa 20 Seemeilen; weit, grau-blau, Industrieufer.
243. Tag 3: Klüverhafen → Schleuse Klappdörp → Moorkanal mit Tafelzeichen → Moorende; etwa 9,5 Seemeilen; Beton, Mauern, Moor.
244. Tag 4: Moorende → Priel im Groter Sand mit Pricken → Seehundsand → Wrack mit Kardinaltonnen → Insel Lüttoog (Umweg außen herum); etwa 12,5 Seemeilen; Watt, Sand, weiter Himmel.
245. Tag 5: Lüttoog → Hörn-Tonne → Reede Elv bei Nacht mit Leuchtturm Elvhörn, Fischer, Frachter im Nebel; etwa 11 Seemeilen.
246. Tag 6: Reede Elv → Verkehrstrennungsgebiet (rechtwinklig queren) im Sturm → Reede Harmsoog; etwa 13 Seemeilen.
247. Tag 7: Reede Harmsoog → Hafen Harmsoog mit Harms' Segelschiff; etwa 2 Seemeilen; festlich, Wimpel.
248. Die Kajüte bleibt 2D. Die alte Seekarte 7 bleibt für „Frei üben“.
249. 3D-Aufgaben (falls genutzt): beginnen sofort in der Szene. Tippst du auf Hinnerk, übernimmt er (schnell und „irgendwie“, nie gefährlich, Smilla meckert); tippst du auf Smilla, fährt sie vorsichtig nach Regeln; Klabauter darf nicht fahren. Wer die Arbeit abgibt, verliert den Nachweis im Heft.

# Teil E · Regeln für die Folgen der Hörreise
*Quellen: docs/reise.md Abschnitt 7 (Regeln HR1 bis HR63, jede aus einer Rückmeldung von dir) und podcast/schreibkarte.md. Seit dem 16.11.2026 gilt: „Wir machen ein Hörspiel.“ Die Schreibkarte liegt beim Schreiben offen; die übrigen Regeln sind Nachschlagewerk und Prüfliste.*

## E1 Die Schreibkarte (eine Seite beim Schreiben)
250. Leitbild: Wir machen ein Hörspiel an Bord der Frieda. Wer zuhört, lernt dabei für den Bootsführerschein, nicht umgekehrt. Fachlich falsch geht nie; unter allem, was richtig ist, entscheidet das Ohr.
251. Szene vor Stoff: Erst die Szene (wo sind wir, wer will was, was geht schief, worüber lachen wir), danach: welche zwei, drei Dinge aus dem Katalog passieren hier von selbst?
252. Zeigen, dann benennen: Erst passiert es (das Heck zieht weg), dann wundert sich jemand, dann ein Satz Erklärung. Das Fachwort kommt zuletzt und einmal.
253. Gewicht statt Stoppuhr: Eine wichtige Frage bekommt ihre eigene Szene, ein Bündel sein Prinzip gründlich und den Rest kurz, Nachschlagewissen einen Satz. Probe: Kann jemand im Auto nach der Szene in einem Satz sagen, was neu war?
254. Stoff vor Garn: Wird eine Folge zu voll, fliegt zuerst Garn und Geplänkel raus, nie eine Frage aus dem Reiseplan. Hinnerks Geschichten von früher sind kurze Kommentare (zwei, drei Sätze), keine eigene Szene und keine Rückblende im Bild.
255. Luft: Nach jeder Auflösung passiert etwas ohne neuen Stoff (ein Handgriff, ein Geräusch, eine Frotzelei, ein Blick aufs Wasser). Stille ist erlaubt.
256. Niemand hält Vorträge: keine Aufzählungen („erstens, zweitens“), keine Erklär-Ketten einer Figur. Wissen kommt, weil etwas passiert, jemand fragt, sich irrt oder zwei sich streiten.
257. Figuren wollen etwas: Hinnerk seine Ruhe und seinen Kaffee, Smilla will los, Hilke ihr Geld. Aus kleinen Wünschen entsteht das Gespräch.
258. Du bist dabei: Die Crew spricht dich an, gibt dir eine Rolle (Ausguck, Lappen halten) und traut dir etwas zu. Eine Frage mit Glocke nur, wo das Nachdenken lohnt.
259. Fragen klingen wie Fragen: „Backbord oder Steuerbord?“ statt Formular. Amtsdeutsch spricht nur Harms.
260. Sprechbar: kurze Sätze, Umgangssprache, halbe Sätze, Unterbrechungen. Jede Szene einmal laut lesen.
261. Anfang hakt ein, Ende lässt offen. Kein „Heute lernen wir“. Die Orientierung steht auf dem Bildschirm: eine Karte „Heute an Bord“ am Anfang und „Das nimmst du mit“ am Ende.
262. Vor dem Abgeben: Namen abdecken (erkennt man am Satz, wer spricht?), „Was war neu?“ je Szene in einem Satz, Dichte-Messer ansehen, Fehler-Katalog und Prüfwerkzeuge, Story-Logbuch vorher lesen und nachher fortschreiben.
263. Szenen bleiben ohne Bild verständlich (im Auto): Nichts im Dialog hängt nur am Bild.

## E2 Aufbau und Stoff
264. Gelernt wird in Themenblöcken. Jede Frage hat eine Heimat-Folge; in späteren Folgen darf sie wiederkommen, wenn es die Geschichte verbessert.
265. System-Blöcke (ein Prinzip trägt viele Fragen: Lichter, Tonnen, Tafeln, Motor) werden zusammen erklärt und nie auf mehrere Folgen geteilt. Regel-Blöcke (Ausweichen, Verantwortung, Not) dürfen Regel für Regel in die Lagen wandern, in denen sie passieren.
266. Verwechselbares kommt nebeneinander, sobald beide Seiten bekannt sind (Binnen gegen See mit Quirin, alle Lichter am Ende von Tag 5).
267. Überblicke früh: Grundsatzerklärungen zu einem Thema („Es gibt vier Familien von Seezeichen …“) stehen meist in den ersten drei Tagen, 1 bis 2 Minuten, aus einer Lage heraus, mit einem Satz zum Behalten. Höchstens einer je Folge und drei je Tag; kein Block vor seinem Überblick.
268. Für jede Folge wird ein passendes Ablaufmuster gewählt, zwei Folgen hintereinander nie gleich: Lage zuerst, System zuerst, erst raten, Garn, Streitgespräch, Quiz, Mitmachen, Vergleich.
269. Gefragt wird, was zur Szene gehört. Wiederholungen anderer Themen kommen nicht mitten in eine fremde Szene.
270. Erklären mit Werkzeugen statt Schablone: Kern, Warum, Bild im Kopf, Falle und Merksatz sind Werkzeuge; je Frage nur, was sie braucht. Jede Erklärung schafft Verständnis durch Zusammenhang und wiederholt nie nur die Antwort.
271. Schwerpunktfragen werden ausführlich erklärt, die anderen kurz, oft nur als Unterschied zur Nachbarfrage.
272. Die Form wechselt (Warum-Erklärung, Kopfkino, Vergleich, kleiner Versuch wie Tide mit dem Teebecher, Garn, Streit, Falle, Ton-Labor, Merkwort, Zahlenspiel), und es erklärt nicht immer Smilla.
273. Dieselben Erklärungen gibt es in „Frei üben“; bei System-Blöcken zusätzlich „Das ganze System“ zum Aufklappen.
274. Ein Fakt pro Szene: Anlass (ohne die Antwort zu sagen) → Frage → kurze Auflösung (eine Figur, ein bis zwei Sätze) → höchstens ein Merksatz. Kein zweites „Genau, …“, kein zweiter Merksatz, nie die Antwort in den Sätzen direkt vor der Frage. Statt weiterer Wiederholung ein „Echo“ ein bis drei Folgen später: ein Satz am selben Anker, ohne neue Erklärung.
275. Lernlast statt Stoppuhr: keine feste Zahl von Fragen und keine feste Länge. Bündel in einer Szene, eine Szene für sich, oder nebenbei. Das Folgenblatt nennt je Kapitel in einem Satz, was neu war; braucht es mehr als einen Satz, ist das Kapitel zu voll. Der Dichte-Messer gibt nur Hinweise.
276. Hörtag statt Reisetag (Entwurf): Eine Hörsitzung dauert 20 bis 40 Minuten mit zwei bis drei kurzen Folgen; ein Reisetag darf mehrere Hörtage haben. Der Reiseplan wird nach dem Hörtest neu verteilt.

## E3 Fragen im Hörspiel
277. Signal: Die Schiffsglocke läutet genau einmal, wenn eine Frage kommt. Dann die Frage, deine Antwort, ein Ton für richtig oder falsch, dann sagt der, der gefragt hat, kurz, ob es stimmt. Bei falsch kommt eine genauere Erklärung (Vertiefung).
278. Zwischenfragen nie mit allen vier Katalogantworten; je Frage die sinnvollste Form: offen, entweder-oder (richtig gegen die gefährlichste Falle), „Nenn drei …“, Lücke, „Hat er recht?“.
279. Denkpause immer sechs Sekunden, auch bei Entweder-oder.
280. Fragen klingen wie Fragen: Wo es passt, fragt die Crew natürlich („Backbord oder Steuerbord?“) mit zwei Antworten, die beide im Fragesatz stehen, ohne Funkwörter. Fragen mit vier Antworten und alle Fragen von Harms bleiben bei Alfa bis Delta.
281. Nachdenkfragen ohne Antwortknöpfe liest die Stimme natürlich vor („Lüften und abwarten? Oder mit einem Lappen aufnehmen?“), ohne Alfa und Bravo.
282. Antworten mit vier Möglichkeiten werden vorgelesen mit Funkwort („Alfa: ab null Komma fünf …“), auf dem Bildschirm stehen A bis D, ausgelöst wird nur, wenn du A, B, C oder D sagst (auch „A easy“). So kann die Stimme aus dem Lautsprecher nie selbst antworten.
283. Ähnliche Antworten liest Harms zusammengelegt: den gemeinsamen Teil einmal, dann nur die Unterschiede. Die Crew erklärt vorher genau diese Unterschiede, vor allem die Falle.
284. Die Antworten stehen auf dem Bildschirm, sobald die Frage beginnt. Wer es weiß, tippt sofort; die Stimme hört dann auf.
285. Die Frage steht immer da, damit man sie lesen kann, wenn man beim Zuhören nicht mitgekommen ist.
286. Keine Frage hält die Folge an: Kommt acht Sekunden nach dem Ende der Frage keine Antwort, tickt die Uhr; nach weiteren vier Sekunden geht es ohne Antwort weiter, mit der Vertiefung.
287. Wer irrt, wechselt: Alle irren mal (Hinnerk mit Bauchregeln, auch bei Sicherheit; Quirin mit Binnen-Gewohnheiten; Smilla zu streng oder hektisch; Jasper und Gäste). Nur Klabauters Merkwort ist immer richtig. Höchstens ein „Hat er recht?“ je Folge, etwa jedes dritte Mal hat er recht; man darf nie einfach das Gegenteil von Hinnerk wählen können. Jeder Irrtum wird in derselben Szene aufgelöst.
288. Quirin ist Mitlernender: Er fragt, was du fragen würdest, und tappt in typische Fallen, aber erst nachdem du selbst geantwortet hast. Wo eine Binnenregel von der Seeregel abweicht, macht Quirin genau diesen Fehler, überzeugt („Is bei uns auf der Donau aa so“); die Crew stellt es richtig und sagt dazu, dass er auf dem Fluss recht hätte.

## E4 Harms
289. Harms ruft selbst an; niemand kündigt ihn an. Das Telefon klingelt, die Crew verabschiedet sich mit eigenen Sprüchen („Da halten wir uns raus“) und geht aus dem Bild, dann ist Harms allein. Beim ersten Anruf stellt er sich vor, später reicht „Harms.“
290. Wenn Harms prüft, ist es ernst: Musik und Geräusche aus, nur die Glocke, trocken und zügig, keine Witze, kein Plaudern.
291. Harms' Fragen sind immer echte Fragen mit Antwortknöpfen und Zuruf, auch im Auto, mit „Easy“ und „Tricky“ wie im Quiz.
292. Harms fragt zurück: nicht die Fragen der gerade gehörten Folge, sondern Fragen früherer Folgen und fällige ältere, null bis etwa fünf, je nach Lernstand. Manchmal ruft er gar nicht an. Die Skripte haben keinen eigenen Harms-Teil mehr; der Player stellt die Runde zusammen. Im Test ist, ob eine Folge Abstand reicht oder ob es der nächste Hörtag sein soll.
293. Harms tritt in Tag 1 erst ab Folge 3 auf. Er fragt am Anfang, am Ende oder an einer Stelle, an der die Geschichte ohnehin Pause macht (Anruf, Warten), nie mitten in einer Szene; höchstens ein Harms-Teil vorn und einer hinten.
294. Nichts nur im Anruf: Harms lässt sich abschalten. Was die Geschichte braucht (Frist, Ziel, Wendung), passiert in der Geschichte, nie nur in seinem Anruf. Beispiel: Die sieben Tage kommen in 1-1 als Sprachnachricht auf Hinnerks altem Handy.
295. Früher galt eine Fragerunde direkt nach jeder Folge mit drei Rahmen (Harms ruft an, Logbuch, Klabauter-Quiz). Für die neuen Folgen ist das ersetzt durch „Harms fragt zurück“.

## E5 Wiederholen, Ernstfälle, rote Fäden
296. Ernstfall erst später: Gefahrenlagen (Gasgeruch, Feuer, Wassereinbruch, Mensch über Bord, Motorausfall, Nebel, Seenot) passieren nie in der Folge, in der das Thema erklärt wird, sondern überraschend frühestens zwei Folgen später. Dann musst du reagieren; das ist zugleich die Wiederholung. Beispiel: Gas wird in 1-2 erklärt, der Gasgeruch kommt in 1-9.
297. Wichtiges kommt dreimal, jedes Mal anders (Dreiklang): 1. Überblick früh, 2. Heimat-Folge mit Erklärung und Frage, 3. Wiedersehen mindestens zwei Folgen später als kurze Handlung, in der du entscheidest. Nicht zu sparsam, aber nicht alle Fragen; reines Nachschlagewissen kommt nur über die Lernkartei wieder.
298. Formen fürs Wiedersehen (alle neun erlaubt, abwechselnd): du entscheidest, die Crew fragt dich, du korrigierst jemanden, du erklärst einem Neuen, ein Gast fragt, du meldest als Ausguck, Wette in der Crew, Hinnerk macht etwas falsch, Klabauter fängt das Merkwort an. Wählst du beim Erklären falsch, geht etwas schief, und die Crew erklärt es richtig.
299. Ein Wiedersehen dauert selten länger als eine Minute und wird nicht neu erklärt. Höchstens zwei Wiedersehen oder Ernstfälle und etwa acht wiederholte Fragen je Folge.
300. Vor dem Schreiben liest Claude das Story-Logbuch (geplante Echos, offene Fäden, Running Gags), nach dem Schreiben trägt Claude die Folge dort ein.
301. Hinnerks Geheimnis: Er sieht nachts schlecht und versteckt in der Ölzeugtasche ein Handy mit Kartenplotter. Er schaut nur morgens kurz auf die Karte und kommt immer an; die Crew staunt. Darum entgleist die Geschichte nie, wenn deine Planung danebenliegt. Spuren sparsam, höchstens eine je Tag (ein Piepen, „Batterie“, er weiß die Entfernung auf die Zehntelmeile). Auflösung: Tag 5 nachts liest er eine Kennung falsch und gibt zu, dass er schlecht sieht; Tag 6 im Sturm wird das Handy nass, und du navigierst nach deiner Planung. Lehre, einmal und ohne Zeigefinger: „Das Ding kann ausfallen. Darum lernst du's auf Papier.“ Hinnerk bleibt dabei kein Betrüger und kein Trottel.
302. Schaden nur am Kartentisch: In der Hörreise geht durch deine Entscheidungen nie etwas kaputt. Schaden gibt es nur in der Navi-Folge: Ein falscher Kurs lässt die Frieda-Figur auflaufen, ein Teil kommt ins Mängelbuch, repariert ist es, sobald du die Aufgabe richtig löst.

## E6 Crew und Gespräch
303. Wer noch nicht an Bord ist, spricht nicht. Die Gäste von außen (Hafenmeisterin, Schleusenwärter, Polizei, Seenotretter, Harms am Telefon) reden aktiv mit und tragen ganze Szenen.
304. Höchstens drei Stimmen je Szene.
305. Klabauter schreit eher: krächzt und kreischt, kurz und laut, nie in ganzen Sätzen, höchstens drei Einwürfe je Folge, meist das Merkwort. Er ist das Salz, nicht die Suppe.
306. Natürliche Gespräche mit Reinreden und Überlappen nach den Dialog-Regeln.
307. Anrede nach Wahl (Frau, Mann, neutral), im Skript mit drei Varianten; die Anrede steht in einem kurzen eigenen Satz oder am Satzanfang, damit nur dieser Teil dreimal vertont werden muss. Höchstens zwei Anreden je Szene.
308. Sprüchekiste statt Wiederholung: Erkennungssätze und Klassiker stehen in einer Liste mit vielen Varianten und einem Budget, wie oft sie auf der ganzen Reise vorkommen dürfen; nie zweimal in einer Folge, dazwischen mindestens zwei Folgen.
309. Wer man schon kennt, stellt sich nicht vor. Neue Figuren bekommen einen eigenen Auftritt: erst zeigen sie, wie sie sind, den Namen erfährt man nebenbei (Harms am Telefon, Quirin fängt ungefragt deine Leine, Jasper ruft von seiner Boje falsche Ratschläge, Gäste kommen mit ihrem Anliegen).
310. Keine Quote für Redeanteile: Smilla und Hinnerk tragen die Folgen, dazu die Gäste; Klabauter ist Nebenfigur, Backbord miaut manchmal. Smillas Bogen (erklärt am Anfang zu viel auf einmal) wird gespielt, indem Hinnerk sie unterbricht, nicht indem sie lange redet.
311. Kleinigkeiten mit Wirkung: Die erste Zeile jedes Reisetags ist ein Moin aus der Kiste; der lange gehört Hinnerk am ersten Morgen. Die Dinge der Kajüte dürfen mitspielen (Barometer, Schiffsglocke, Rettungsring, Knotenbrett). Eigene Antworten der Crew bei Nachdenkfragen haben höchstens fünf Wörter. Gäste sitzen in der App-Kajüte nur, wenn die nächste Folge einen hat.
312. Logik-Probe vor jeder Vertonung: Jede Folge wird Zeile für Zeile auf Logik gelesen (passt die Antwort zur Frage, stimmt der Satz mit der Szene, hat ein Spruch seinen Anlass, passen Schlusssätze zum Tag). Was eine Maschine finden kann, prüft ein Werkzeug vor jedem Speichern.
313. Lektorat: Jede fertige Folge und jede neue Animation geht vor dem Bericht an einen unabhängigen Lektor, der sie nicht geschrieben hat und keinen Code liest. Er prüft Sinn Satz für Satz, wer spricht, Anschluss, Seemannschaft, Fachliches, Fragen, „nur mit den Ohren“ und Bild gegen Text, ohne Stilwünsche. Befunde und Entscheidungen werden festgehalten.

## E7 Bilder, Aufgaben, Karte
314. Bilder und Animationen laufen mit, gesprochen wird so, dass man sie nicht braucht. Eine Animation kommt nur ins Skript, wenn sie genau das zeigt, worüber gerade geredet wird.
315. Aufgaben mit Händen oder Augen (Karte, Knoten, 3D, Bildfragen) laufen nicht in der Folge. Die Crew macht sie und sagt dabei, was sie tut; du übst sie in der Abendwache desselben Tages. Keine Stelle einer Folge wartet auf Tippen, Messen oder Zeichnen.
316. Navigieren unterwegs: In der Folge navigiert die Crew laut denkend (Smilla legt an und sagt, was sie tut, Hinnerk schätzt dagegen); die Zahlen stimmen mit der Reisekarte. Was du selbst misst, planst du am Abend vorher in der Navi-Folge; am Morgen fährt die Crew genau deine Etappe und erwähnt das. Ab Tag 4 sagt die Crew unterwegs: „Am Steuer misst keiner. Heute Abend rechnest du nach.“
317. Kleine Karte, Umwege: Weil die Karte klein ist, braucht die Geschichte ab und zu einen Umweg (etwas vergessen, Ersatzteil holen, Hochwasser abwarten, Sperrung, Wetter), höchstens einer je Tag, immer mit Grund, nie als Füllstoff.
318. Karte gleich Welt: Jeder Ort einer Folge steht auf der Reisekarte, mit demselben Namen; ein neuer Ort kommt zuerst auf die Karte. Richtungen und Seiten stimmen (aus Kuttershaven nach Nordosten zur Tonne KH, dann nach Westen in die Brede, die grüne Tonne beim Auslaufen links). Die Frieda läuft etwa 5 Knoten (höchstens 7); „vor Dunkelwerden“ und jede Uhrzeit müssen damit aufgehen. Die Gezeiten sind fest (Hochwasser Kuttershaven an Tag 1 um 11:00, jeden Tag gut 50 Minuten später). Seezeichen heißen wie auf der Karte („Ka eins“, „E vier“, „die Hörn-Tonne“). Ortsnamen werden fest, sobald eine Folge vertont ist. Auf der Karte in der App sieht man nur, was die Reise schon erreicht hat.
319. Abendwache: Am Ende jedes Reisetags kommt die Abendwache mit der Navi-Folge am Kartentisch (dazu Knoten oder Handgriffe des Tages). Du planst die Etappe von morgen. Kartentisch von oben, die Hände der Crew führen Dreieck und Zirkel; abends Rotlicht. Am Anfang wählst du „In der App“ oder „Am Tisch mit Papierkarte“. Am Anfang bündelt eine Navi-Folge mehrere Lektionen. Am Ende ein Test mit drei Aufgaben ohne Hilfe; nicht bestanden heißt Übungsrunde mit Hilfe und noch ein Versuch. Erst zeigt die Crew, dann machst du selbst, dann allein; die App passt die Hilfe an dein Können an. Smilla leitet, Hinnerk ist selten dabei.
320. Das Wetter gehört der Geschichte: Jede Folge hat ein Wetter, das Bullauge zeigt es. Das Wetter an Bord der App richtet sich nach der nächsten Folge. Die Szenenbeschreibung nennt Ort, Tageszeit und Wetter so, dass die Stimmung daraus folgt; das Wetter eines Tages hat einen kleinen Bogen.
321. Die Figuren spielen mit: Gesichter zeigen Gefühle (froh, lacht, genervt, skeptisch, nachdenklich, staunt, besorgt, grinst …); „erschrocken“ nur, wenn das Skript es ausdrücklich setzt. Die anderen reagieren mit.
322. Überholt durch den Film: die alte „Nachtbühne“ mit runden Gesichtern im Kreis, die feste quadratische Bühne und die Anzeige mit Sprechblasen. Für die Filmfolgen gelten die Film-Regeln in Teil F.

# Teil F · Podcast-Bibel: Ton, Fakten, Verbote, Vertonung
*Quelle: PODCAST_BIBLE.md (dritte Fassung vom 24.10.2026). Seit dem 07.11.2026 regelt die Bibel nur noch Ton, Fakten, Verbote, Aussprache und Ton-Produktion; Aufbau und Ablauf der Folgen regeln die Hörreise-Regeln (Teil E). Am Ende dieses Teils steht, was in der Bibel noch drinsteht, aber wohl veraltet ist.*

## F1 Umgang mit der Bibel
323. Vor jeder Arbeit an den Folgen liest Claude die Bibel. Ihre Entscheidungen ändert Claude nie still: vorschlagen, deine Bestätigung abwarten, dann eintragen. Offene Fragen entscheidet Claude nicht selbst.
324. Eine spätere, ausdrücklich beschlossene Änderung ersetzt eine ältere Regel.
325. Verworfene Vorschläge werden nie wieder aufgegriffen, außer du fragst ausdrücklich danach: das große Staffel-Rätsel „Lütt Deern“, der Staffelplan mit 23 Folgen, die Verdächtigen, die Gastnamen und die Galionsfigur vom 20.10.2026, die alte Themenreihe.

## F2 Ziel und Wirkung
326. Die Hörreise soll einen echten Kurs ersetzen (deine Worte: „Ein echter SBF-Kurs dauert ja auch lange. Der Podcast soll einen solchen Kurs ersetzen.“).
327. Nicht trocken, sondern „wie wenn es drei Seeleute miteinander besprechen, unabhängig der Prüfung“, mit Geschichten und Geplauder. Spannend „fast wie eine ???-Folge, mit wirklich was zum Mitdenken“. Man lernt nebenbei Praxis, weil die Geschichten im Bootsumfeld spielen.
328. Die alten 25 Folgen und 20 Kurzgeschichten werden nicht überarbeitet, sondern völlig neu geschrieben.
329. Qualität vor Tempo: Die Produktion darf Zeit brauchen.
330. Über alle Folgen hinweg wird jede Prüfungsfrage des Scheins und die Praxis mindestens einmal behandelt. „Behandelt“ heißt: Der Inhalt der richtigen amtlichen Antwort wird ausgesprochen und ist als richtig erkennbar.
331. Zuerst SBF See, danach Binnen als eigener Teil. Zu jeder Folge ist festgehalten, welche Katalogfragen sie behandelt.

## F3 Fakten
332. Prüfungsinhalte nur aus den amtlichen Katalogen, fachlich korrekt. Was ohne die Originale geprüft wurde, wird markiert.
333. Keine fachlich falsche, prüfungsrelevante Aussage bleibt am Ende einer Szene unberichtigt stehen.
334. Sachangaben über Orte, Regeln, Technik und Seemannschaft müssen stimmen. Erfundenes ist nur als Handlung oder erkennbares Seemannsgarn erlaubt.
335. Unsicherheit wird offen gesagt und im Skript nicht als sicher ausgegeben.
336. Die Figuren begründen Stoff nie mit der Prüfung („das kommt in der Prüfung dran“). Ausnahme: Harms darf erklären, wie er prüft.

## F4 Figuren laut Bibel
337. Hinnerk erzählt gern Kauderwelsch, das Smilla berichtigt, irrt aber nicht immer und nie in jeder Aussage. Er darf auch falsche Katalogantworten aussprechen; Smilla berichtigt in derselben Szene. Er darf auch bei Sicherheit danebenliegen; der Fehler wird sofort aufgelöst und nie als nachahmenswert gezeigt. Er erzählt auch von Meerjungfrauen im doppeldeutigen Ton.
338. Smilla weiß die Fakten, „man merkt, dass sie es drauf hat“. Sie hat SBF See und SBF Binnen schon und darf das Boot deshalb als Schiffsführerin fahren. Sie kommt von einem großen Fluss und hat sich alles selbst angeeignet; Dialekt schwächer als Hinnerks.
339. Klabauter hat eine witzige Rolle und wiederholt Wichtiges. Jede Äußerung ist eindeutig Witz oder Wichtiges; im „Wichtigen“ sagt er nie etwas Falsches.
340. Backbord spricht nicht; Miauen und Herumspringen sind erlaubt.
341. Harms ist streng und knurrig. Das Ende der Reise ist nicht deine echte Prüfung; die echte Probeprüfung rufst du in der App, wenn du bereit bist.
342. Quirin: ein witziger Bayer, der sich über sich selbst lustig macht. Aus Kelheim, wo Donau und Main-Donau-Kanal zusammentreffen, Sohn eines Binnenschiffers, auf dem Schiff seines Vaters aufgewachsen, mit sechzehn Ausbildung zum Binnenschiffer, danach Schiffsführer auf Donau, Main und Kanal. Sehr bayerischer Dialekt. Klischees (Lederhose, Weißwurst, Bier) sind erlaubt; er trinkt nur Bier von kleinen, erfundenen Brauereien. Er nennt Hinnerk „Hinni“, was Hinnerk gar nicht mag („Grummel trifft Sonnenschein“). Auf Binnengewässern ist er Profi. Seine Stimme: „Alexander – Sharp and Informal“ aus der ElevenLabs-Bibliothek.
343. Gastrollen mit eigenen Stimmen sind ausdrücklich gewünscht (Hafenmeister, Funkstimme, Fischer).
344. Den Hörer spricht die Crew neckend an. Frühere Liste neutraler Anreden: „hey du“; Hinnerk „Landratte, Schietbüdel, Dösbaddel, Kielschwein“; Smilla „Frischling, Landei, Seegurke, Bordküken“; Klabauter „Grünschnabel! Grünschnabel!“, „Nesthocker! Nesthocker!“, „Federlos! Federlos!“. „Matrose“ ist nicht neutral genug, „Moses“ entfällt. Höchstens drei Anreden je Folge. Der Name des Nutzers kommt nie vor.
345. Jede Figur behält in allen Folgen dieselbe Stimme.

## F5 Ton und Sprache
346. „So derb wie geht“, plattdeutsch angehaucht; Seemannsflüche auf Plattdeutsch, Frotzeleien unter der Crew, Garn aus der Hafenkneipe, Wörter wie „Klookschieter“ sind erlaubt.
347. Doppeldeutige Witze, die Erwachsene verstehen und ein Zwölfjähriger harmlos versteht. Prüfregel: „Harmlos vorgelesen, doppeldeutig gehört.“ Jede Anspielung hat eine vollständig harmlose wörtliche Lesart. Muster: „Was für ein Heck.“ – „Wir reden über ein Schiff.“ – „Ich auch.“ Von dir gelobt: „Jetzt hat der Dicke vorn die Leine in der Hand und weiß nicht, wo er sie reinstecken soll.“ – „Dat Problem kenn ich.“ – „Käpt'n!“ – „Vom Festmachen. Wat denkst du denn.“
348. Seemannssprache wird zusätzlich auf Doppeldeutigkeit geprüft und den Figuren zugewiesen (Wortschatz-Liste).
349. Gestrichen hast du die Verbote „keine Beleidigungen von Gruppen“, „keine Witze über Bayern“ und „kein Alkohol als Witz über Kinder“. Necken und Frotzeln über Gruppen ist in den Folgen erlaubt.

## F6 Verboten
350. Trockenes Dozieren (Gegenbeispiel: die alten Folgen, in denen Hinnerk etwa 70 Prozent des Textes als Vortrag hielt).
351. Ausdrückliche sexuelle Inhalte und jede Anspielung ohne harmlose Lesart.
352. Anspielungen auf Körper von Kindern und Drastisches. Eine Anspielung meint nie den Hörer selbst, denn er kann zwölf sein.
353. Unberichtigte fachliche Fehler und erfundene Sachangaben als Tatsache.
354. Hinnerk irrt immer; Klabauter ist mehrdeutig oder sagt im „Wichtigen“ etwas Falsches.
355. Der Name des Nutzers in Texten; Schlüssel ins Repo; Folgen pro Gerät oder bei jedem Abspielen neu erzeugen (deine Worte: „Kajütenfunk immer neu generieren wäre Wahnsinn“, „wir MÜSSEN es in die App legen“).

## F7 Schreiben fürs Ohr und Vertonung
356. Rangfolge bei Konflikten: 1. fachliche Richtigkeit, 2. richtige Aussprache von Fachbegriffen, Abkürzungen, Zahlen und Namen, 3. natürliches Deutsch, 4. klar unterscheidbare Figuren, 5. glaubwürdige Gefühle und Spannung, 6. Einheitlichkeit über alle Folgen, 7. effiziente Produktion. Kein Effekt darf eine fachliche Aussage verfälschen.
357. Fürs Hören schreiben: natürliche Satzmelodie, keine Schachtelsätze, Schwieriges auf mehrere Beiträge verteilen, kein Theater, keine künstliche Begeisterung. Jeder Beitrag hat eine Aufgabe (Frage, Lage, Wissen, Berichtigung, Erkenntnis, praktische Folge, Handlung oder Figur, Humor und Stimmung).
358. Keine unnötig wiederholte Erklärung, keine künstlichen Zustimmungsschleifen, keine übertriebenen Reaktionen auf gewöhnliches Wissen, keine Füllpausen. Gewollt ist aber „Luft“ nach einer Auflösung, in der sich das Gehörte setzt.
359. Drei Ebenen: Das Autorenskript mit Regie-Marken ist die Grundlage; ein Werkzeug macht daraus die Fassung für ElevenLabs; interne Marken dürfen nie hörbar werden. Keine erfundenen ElevenLabs-Funktionen.
360. Modell: Nach deinem Hörtest Eleven v4 für alle Folgen („V4 ist viel besser als v3. Wir machen alles mit V4.“). Höchstens etwa 2.000 Zeichen je Anfrage, nie mitten im Satz trennen. Nach Korrekturen werden nur geänderte Abschnitte neu erzeugt, das spart Credits.
361. Audio-Tags (Flüstern, Lachen, Seufzen …) nur dort, wo sie hörbar etwas bringen; nie Flüstern bei prüfungswichtiger Information, nie Lachen nach fast jeder Pointe. Pausen entstehen durch Satzbau, nicht durch Technik-Befehle.
362. Aussprache: ein zentrales Ausspracheverzeichnis (Fachbegriffe, Abkürzungen, Orte, Figurennamen, Platt und Bairisch). Unklare Aussprache wird nie geraten. Schwierige Aussprache prüfst du. Zahlen und Abkürzungen werden vorher getestet („22,5 Grad“, „0,5 Promille“). Betonung entsteht durch Satzbau; Großschreibung einzelner Wörter höchstens dreimal je Skript, zum Test.
363. Jede Figur hat eine feste Stimme und eine eigene Sprechweise; kein Stimmenwechsel ohne deine Entscheidung.
364. Geräusche nur mit erzählerischem Zweck, keine Dauerkulisse. Am Anfang einer Folge kein Erkennungston; bei richtiger Antwort ein kurzer Ton. Geräusche einer Folge werden mit ElevenLabs Sound Effects erzeugt, erst die Geräusche, dann die Sprache.
365. Claude kann Audio nicht hören. Claude prüft Vollständigkeit, Länge, Zuordnung der Stimmen und dass keine Marken hörbar sind; Hören und Bewerten übernimmst du. Eine Folge ist erst freigegeben, wenn Fachliches, Aussprache, Stimmen, Übergänge und Länge geprüft sind; ein erfolgreicher Aufruf ist keine Freigabe.
366. Erst reifen die Texte, dann kommt ElevenLabs. Der erste Test ist nur ein Teil einer Folge. Jede Folge wird genau einmal erzeugt und liegt danach in der App für alle, offline nutzbar.
367. Merkhilfen: zu jeder Frage ein sehr gut passender Merksatz, recherchiert in Literatur und Internet (für SBF See vorhanden, ohne Originale geprüft).
368. Nach der Freigabe des Kurses werden alle festen App-Sätze mit Eleven v4 neu gesprochen, „da die v4 der Stimmen viel besser ist mit den Emotionen, Flüstern etc.“; Klabauter bekommt seine neue Stimme auch in der App.

## F8 Steht noch in der Bibel, ist aber wohl veraltet (bitte prüfen)
369. Länge: Die Bibel nennt 25 Minuten je Folge, später 12 bis 15 Minuten im Hörkurs. Heute gilt die Lernlast ohne feste Länge, Hörtage von 20 bis 40 Minuten.
370. Großes Rätsel „Die Wette“: Harms wettet mit Hinnerk, dass er keine Saison ohne Regelverstoß schafft; Smillas Logbuch als Schiedsrichter. Heute ist die Geschichte die Reise nach Harmsoog mit der Elv-Vorgeschichte; „Die Wette“ kommt nicht mehr vor.
371. Klabauters Nebengeschichten „die Petze“ (er verrät Harms alles) und „die Möwe“ (er verliebt sich in eine Möwe): in der heutigen Geschichte nicht geplant.
372. Der Name des Boots: Die Bibel sagt, die Frieda sei nach Hinnerks Frau oder Freundin benannt, die in Flensburg eine Kneipe betreibt. Später wurde eine Figur Frieda gestrichen; heute heißt nur das Boot so.
373. Heimathafen Flensburg und „echte Orte“: Heute spielt alles an erfundenen Orten auf der Reisekarte (Kuttershaven, Brede, Klüverhafen, Harmsoog).
374. Kein Erzähler, Orientierung über Smillas Logbuch mit Rückblick am Anfang und drei Merksätzen am Ende: heute ersetzt durch die Karten „Heute an Bord“ und „Das nimmst du mit“ und Harms' „Was bisher geschah“.
375. Fragen erst nach der Folge, keine Fragen mitten in der Folge: heute gibt es Fragen mitten in der Geschichte (Glocke, Entweder-oder) und „Harms fragt zurück“.
376. Quirins Einladung an den Chiemsee bzw. nach Bayern am Ende der See-Staffel: offen, wohin genau.
377. Hinnerk „erzählt viel“ gegenüber „kurz angebunden“: dieser Widerspruch ist offen.
378. Die Prüfliste der Bibel (Geschichte, Rätsel, Cliffhanger, 25 Minuten) gilt nur noch teilweise.

# Teil G · Die Figuren im Einzelnen
*Quellen: podcast/figuren.md (Fassung 2.1 vom 07.11.2026) und docs/dialog-regeln.md. Teile davon sind Claudes Vorschläge zum Bewerten; was du entschieden hast, steht als „entschieden“ da.*

## G1 Das Ensemble
379. Grundidee: Jede Figur steht für eine Art, mit dem Wasser umzugehen. Aus den Unterschieden entsteht Streit, aus dem Streit entsteht Lernen. Hinnerk steht für Erfahrung und Gefühl („Die See verzeiht nix. Aber Angst brauchst du nich.“), Smilla für Regel und Warum („Merk dir das Warum, dann brauchst du keine Eselsbrücke.“), Quirin für Können ohne Seewissen („Des kenn i … ah, na, des kenn i ned.“), Klabauter für Gedächtnis und Warnung („Merken! Merken!“), Harms für Prüfung und Maßstab („Ich frag nicht, was du meinst. Ich frag, was gilt.“).
380. Spannungen über die ganze Reise: Hinnerk und Smilla (Gefühl gegen Regel; er sagt nie, dass er stolz ist, zeigt es an Tag 7); Hinnerk und Harms (Zusammenstoß 1991; am Ende geben beide zu, dass beide hätten handeln müssen); Hinnerk und Quirin (Quirin ist der junge Hinnerk vom Fluss); Smilla und Quirin (Wettstreit, wer mehr weiß); Smilla und Jasper (nach der Rettung hört er ihr zum ersten Mal zu); Smilla und Harms (er ließ sie damals durchfallen und stellt sie jetzt ein); Klabauter und Backbord (Krieg um den Zwieback, nie gelöst).
381. Wer erklärt was: Hinnerk Praxis, Seemannschaft, Wetter, Motor (mit Garn und Vormachen); Smilla Regeln, Systeme, Prüfungsfallen (mit Bild im Kopf und Warum); Quirin Handgriffe und Schleuse; Klabauter das Merkwort; Harms den Prüfungswortlaut; Gäste ihr Berufswissen.
382. Wer irrt wie: Hinnerk bei gefühlten Regeln, Papierkram, Gewohnheiten, auch mal bei Sicherheit; Quirin bei Binnen-Gewohnheiten auf See; Smilla zu streng, falsches Revier, Hektik im Ernstfall; Jasper bei allem, mit voller Überzeugung.
383. Dialekt nie im Regelsatz: Regel, amtlicher Antwortsatz und Denkfrage sind immer klares Hochdeutsch.
384. Widerspruch, bitte entscheiden: In der Figuren-Datei stehen noch feste Redeanteile (Smilla 35 %, Hinnerk 30 %, Gast 15 %, Gäste und Harms 15 %, Klabauter höchstens 5 %). Seit dem 16.11.2026 hast du entschieden: keine Quote.

## G2 Du
385. Du heuerst an, um den SBF See zu machen; ohne deinen Schein muss Hinnerk allein heimfahren. Später braucht die Frieda nachts einen zweiten Bootsführer.
386. Erst bist du Passagier („Finger weg“), dann Ausguck, dann Rudergänger, am Ende Skipper.
387. Du bekommst nie einen Namen im Hörspiel und nie eine Meinung in den Mund gelegt. Quirin lernt mit, aber du antwortest zuerst.

## G3 Käpt'n Hinnerk
388. Steckbrief: 63 Jahre, war 38 Jahre Kapitän der Helgoland-Fähre und hat nie eine Fahrt verpasst. Sohn eines Krabbenfischers aus Cuxhaven, Platt ist seine Muttersprache. Heimathafen der Frieda ist Kuttershaven. Raucht ab und zu Pfeife (nie verherrlicht). Stimme: „Bill“. Walross-Schnauzer ist Standard.
389. Was er will: Smilla sicher zur Albertine bringen und so tun, als wäre ihm das egal; nicht allein heimfahren. Was er verbirgt: Er sieht nachts schlecht, weiß es längst und gibt es nicht zu; in Folge 1-1 wird er bei der Frage nach körperlichen Mängeln still.
390. Sein Widerspruch: Er predigt „Die See verzeiht nix“ und fährt selbst nach Gefühl. Papierkram übergeht er; bei Sicherheit ist er sonst der Strengste.
391. Bogen (Vorschlag): Tag 1 „Finger weg“ und „vor Dunkelheit ankern, immer“; Tag 2 gibt er Smilla in der Dämmerung das Steuer, mit einer Ausrede; Tag 3 ist er in der Schleuse der Lernende; Tag 4 lässt er dich zum ersten Mal ankern; Tag 5 liest er ein Feuer falsch und gibt seine Augen zu; Tag 6 wird sein Plotter-Handy nass, im Sturm ist er ruhig, danach leise „Skipper“; Tag 7 geht Smilla, er zündet die Pfeife an und sagt nichts, und er redet mit Harms über die Elv.
392. Wie er spricht: Hochdeutsch mit plattdeutschem Unterbau („nich“, „dat“, „wat“, „is“, „büschen“, „lütt“, „kiek mol“). Im Alltag höchstens acht Wörter am Stück, beim Garn lange Sätze mit Übertreibung. Unter Stress wird er leise und spricht klares Hochdeutsch: das Alarmzeichen für alle. Gerührt brummt er und fummelt an der Pfeife; ertappt schiebt er es aufs Material und bietet Kaffee an.
393. Nie sagt er: „freigegeben“, ein direktes Lob, „Entschuldigung“ (er sagt „Na ja.“). Fachwörter erklärt Smilla.
394. Running Gags: Untertreibung (Sturm ist „büschen Wind“, höchstes Lob „Dor kannst nich meckern“); der Sturm von 87 wird mit jedem Erzählen höher; Hafenkino-Reporter, der fremde Anlegemanöver kommentiert und dann selbst ein bisschen patzt; erfundene Seemannsflüche („Pütz und Persenning!“, „Rasmus soll di holen!“); „Sag ich doch.“ nach jeder Berichtigung; „Hinnerk. Mit zwei n und ohne i.“, wenn Quirin „Hinni“ sagt; Aberglaube (pfeift nie an Bord, keine Bananen, freitags läuft er „nich gern“ aus).
395. Warum heißt das Boot Frieda? Running Gag: Hinnerk antwortet jedes Mal anders, die Wahrheit kommt nie, höchstens sieben Mal auf der Reise (erste Liebe, eine Kuh auf Pellworm, eine Abkürzung, bei der ein Buchstabe fehlt, eine Frau, die ihm 1987 den Rettungsring zuwarf, „sie hieß schon so, umtaufen bringt Unglück“, die Möwe, die ihm das Brötchen klaut, „weil Frieden an Bord herrschen soll; hat nich geklappt“).
396. Beziehungen: Smilla ist für ihn wie eine Tochter (er nennt sie „Klookschieter“; wird sie zu frech: „Tonne zehn.“). Klabauter hat er vor vierzig Jahren aus einer Bananenkiste im Hamburger Hafen geholt; einen Bananen-Gag macht daraus niemand. Quirin nennt er „Süßwassermatrose“ und mag ihn insgeheim. Backbord darf auf die Karte, sonst niemand.

## G4 Smilla
397. Steckbrief: 24 Jahre, aus Köln am Rhein, keine Seefahrerfamilie; hat als Kind am Ufer Schiffe gezählt und sich alles selbst beigebracht (Bücher, Jollen auf dem Baggersee, mitfahren). Hat SBF See und SBF Binnen; ist beim ersten Mal in der Navigation durchgefallen (die falsche Tonne 10), ihr Prüfer war Harms. Malt Krickelmännchen ins Logbuch, träumt von Skagen. Stimme: „Lily“. Etwas attraktiver gezeichnet, aber jugendfrei.
398. Was sie will: endlich auf ein großes Schiff; auf der Albertine wird sie Ausbilderin. Was sie verbirgt: Angst, an der Küste immer „die vom Fluss“ zu bleiben, und ein Heft voller Eselsbrücken, obwohl sie predigt „Merk dir das Warum“.
399. Bogen (Vorschlag): Tag 1–2 erklärt sie zu viel auf einmal, Hinnerk bremst („Nu man sinnig.“); Tag 3 Wettstreit mit Quirin; Tag 4 liegt sie einmal falsch und gibt es zu; Tag 5 übernimmt sie nachts, ohne Hinnerk bloßzustellen; Tag 6 geht sie im Sturm beinahe über Bord; Tag 7 übergibt sie dir die Wache.
400. Sprechweise: schnell, fragt zurück, frotzelt, erklärt gern und wird dabei unterbrochen; selten eine kölsche Färbung („Jeck“), schwächerer Dialekt als Hinnerk.

## G5 Klabauter
401. Alter Graupapagei der Frieda, kam vor vierzig Jahren in einer Bananenkiste nach Hamburg. Liebt Zwieback, macht Schiffshorn und Seewetterbericht nach. Benannt nach dem Klabautermann, dem guten Schiffsgeist, der vor Unheil warnt. Stimme: „Wally“ (eine neue Stimme ist geplant).
402. Beim Aufbruch ist er einfach abgehauen, wie er es ab und zu tut; am ersten Abend sitzt er plötzlich auf dem Kajütdach und verrät nie, wo er war.
403. Er zeigt nur ein Gefühl: Eifersucht auf Backbord. Er ist da, wenn es gefährlich wird, und warnt zuerst („Wahrschau! Wahrschau!“).
404. Er schreit eher: kurz, laut, schrill, abgehackt, nie in ganzen Sätzen, höchstens drei Einwürfe je Folge, meist das Merkwort. „Lieber eine Folge ganz ohne ihn als eine mit zu viel.“
405. Zwei Modi: Jede Äußerung ist eindeutig Witz oder Wichtiges; das Wichtige stimmt immer.

## G6 Quirin
406. 34 Jahre, aus Kelheim (Altmühl, Main-Donau-Kanal und Donau). Sohn eines Binnenschiffers, auf dem Schiff groß geworden, mit sechzehn Ausbildung, danach Schiffsführer auf Donau, Main und Kanal, heute auf einem Ausflugsschiff. Klettert in den Bergen, trinkt nur Bier kleiner, erfundener Brauereien („Treidlerbräu“). Stimme: „Alexander“.
407. Was er will: umsatteln auf einen Job auf hoher See; der SBF See ist der erste Schritt, und er hofft, die Seekrankheit zu überwinden. Was er braucht: begreifen, dass „kennen“ nicht „wissen“ ist. Was er verbirgt: Das Meer macht ihm Angst, nicht nur übel.
408. Er steigt am Abend von Tag 2 in Klüverhafen zu, geht an Tag 4 übers Watt zu einem Probetag und kommt an Tag 7 zur Prüfung zurück.
409. Sprechweise: sehr bairisch, fragt nach, vergleicht mit dem Fluss („Bei uns aufm Main …“), versteht Hinnerks Platt nicht immer.

## G7 Kapitän Harms
410. Ehemaliger Elblotse, Prüfer seit 25 Jahren, führt die Albertine, ein Segelschulschiff auf Harmsoog. Streng, sachlich, kurze Sätze, heimlich nett, duzt dich.
411. Was er will: nur Leute aufs Wasser lassen, die es wirklich können. Was er braucht: mit Hinnerk Frieden schließen. Er hat kein Geheimnis, nur die Vorgeschichte mit Hinnerk; er ist streng, weil er weiß, was im Nebel passieren kann.
412. Sprechweise: knappes, hanseatisches Hochdeutsch, fast ohne Dialekt; zu Beginn eines Anrufs hört man kurz Wind und die Glocke der Albertine.
413. Mit Hinnerk redet er bis Tag 7 nie direkt, sondern nur übereinander.

## G8 Backbord, Jasper, Gäste
414. Backbord: spricht nicht, nur Miauen, Schnurren, Fauchen, Poltern. Rot getigert. Ihr Halsband hat zwei Lämpchen, links rot, rechts grün, wie die Seitenlichter („Backbord“ heißt links): eine fertige Merkhilfe. Schläft auf der Seekarte, sitzt auf dem warmen Motor, klaut Zwieback, sitzt beim Hafenkino in der ersten Reihe. Verkriecht sie sich ins Vorschiff, kommt schlechtes Wetter (Hinnerks Aberglaube; an Tag 6 stimmt es).
415. Jasper: Segler an seiner Boje vor Lüttoog, nur solange Quirin nicht an Bord ist. Kern: „Ich sag immer Nord.“ Für alles eine einfache, falsche Regel; das abschreckende Beispiel mit Charme. Er nennt die Frieda „Stinker“, Hinnerk ihn „Kaffeefahrer“; daraus entsteht Lernstoff, wann das Motorboot dem Segler ausweichen muss. Tag 4 weiß er alles, Tag 5 verwechselt er alle Lichter, Tag 6 wird er gerettet und sagt zum ersten Mal: „Ich weiß es nicht.“ Seine Stimme suchst du aus.
416. Hafenmeisterin Hilke in Kuttershaven: die zentrale Anlaufstelle, repariert alles, sagt nie „bitte“ („Erst melden, dann festmachen.“).
417. Weitere Gäste: Hafenmeister Klüverhafen über Funk (müde, trocken), Wasserschutzpolizistin (freundlich, bestimmt, „Das seh ich jeden Sommer.“), Schleusenwärter Klappdörp über Funk (kennt Quirins Vater, Vorschlag), Rangerin im Watt (begeistert, „Abstand halten. Die gucken nur so lieb.“), Verkehrszentrale (ruhige, formale Funksprache), Seenotretter („Bleibt bei dem Boot. Wir kommen.“). Für einige Gäste fehlen noch Stimmen; die Stimm-IDs schickst du.

## G9 Dialog-Regeln (so redet die Crew wie echte Menschen)
418. Ein Satz, eine Absicht: Jeder Satz tut etwas (fragen, necken, ablehnen, warnen, angeben); kein Satz ist nur zum Informieren da.
419. Wissen kommt als Antwort: erklärt wird, weil jemand fragt, etwas falsch macht oder streitet.
420. Aber Aufgaben werden klar erklärt: Bevor du etwas tun musst, sagt die Crew ausdrücklich, was das ist, warum, und was du jetzt tust. Danach, was passiert ist und warum.
421. Unterbrechen ist erlaubt, höchstens etwa jeder vierte Satz („Ich wollt grad-“ – „Weiß ich.“). Kurze Einwürfe („Hm.“, „Jaja.“), Selbstkorrektur („Links, äh, Backbord.“), aneinander vorbei reden, halbe Aufmerksamkeit beim Arbeiten, zwei Fäden gleichzeitig.
422. Kein Echo der Frage: Auf „Wann ist man in Fahrt?“ antwortet niemand „Man ist in Fahrt, wenn …“; erst eine Reaktion, dann die Sache.
423. Necken in beide Richtungen, etwa jeder fünfte Satz ein kleiner Seitenhieb.
424. Gemeinsames Wissen bleibt unausgesprochen; erklärt wird für dich oder die Neuen.
425. Kein runder Schluss: Endet eine Figur mit einem klugen Satz, kommt sofort Gegenrede, Augenrollen oder ein Themawechsel. Gefühle werden selten ausgesprochen.
426. Antwortknöpfe (wo es sie gibt): zwei bis drei in deinen Worten, unterscheidbar in der Haltung (frech, ehrlich, unsicher); jede Reaktion passt genau zum Knopf. Scheinwahlen etwa zwei je Folge, die „falsche“ Wahl bekommt eine glaubwürdige Ausrede, die selbst etwas lehrt.
427. Gäste sind Personen: Wer spricht, ist sichtbar da.
428. So entstehen gute Dialoge: erst der Ablauf in Stichpunkten, dann der Rohtext; dann um 30 Prozent kürzen und mehr Unausgesprochenes; dann je Figur ein Durchgang für ihre Sprechweise; zuletzt die Fakten. Echtes Material von dir (Erlebtes, Sprüche, Sprachnotizen) wird eingebaut. Namen-abdecken-Test und Probe-Hören mit der Gratis-Stimme vor der echten Vertonung. Eine Beispiel-Bibliothek mit guten Szenen liegt beim Schreiben dabei.
429. Vertonung von Dialogen: eine Szene am Stück erzeugen, nicht Satz für Satz; Dialekt steht im Text, wie er klingen soll; wichtige Szenen in zwei bis drei Fassungen erzeugen und die beste nehmen; Tags sparsam, höchstens einer je Satz; vor jeder Produktion alle Stimmen mit derselben Testszene anhören (auch als Prüfung nach Updates bei ElevenLabs).

# Teil H · Film, Player und Grafik
*Quellen: docs/film-regeln.md (Regeln für die Bilder der Hörreise) und docs/baukasten.md (Boot und Figuren an einer Stelle).*

## H1 Grundsatz des Films
430. Die Bilder der Hörreise sind ein Film auf einer „Glasbühne“: hintereinander gestaffelte Glasplatten mit weicher Tiefenschärfe. Du wolltest „immer noch ein ruhiges Bühnenbild, meist von der Seite“ und nicht zu viel Wechsel.
431. Die Seite ist die Heimat: Totale oder Halbnah von der Seite, etwa drei Viertel der Zeit. Die Kamera atmet nur leicht.
432. Jeder Wechsel hat einen Grund in der Geschichte: höchstens ein Blickwechsel je Kapitel (etwa ein bis zwei Minuten), danach zurück zur Seite. Zufahrten und Schärfe im selben Blick dürfen öfter kommen.
433. Keine Wechsel nur, damit sich etwas bewegt. Passiert nichts, bleibt das Bild stehen, und die Welt lebt (Wellen, Möwen, Nebel). Kein Vordergrund-Wischer, kein harter Schnitt außer zum Vergleich.

## H2 Welcher Übergang wann
434. Eine Figur sagt etwas Wichtiges oder zeigt ein Gefühl: Kamerafahrt im selben Blick auf Halbnah oder Nah, danach zurück zur Totale.
435. Die Crew zeigt auf etwas (Tonne, Fender, Zapfsäule): Die Schärfe wandert dorthin, ohne Schnitt.
436. Lehrbild (Radeffekt, Ausweichen, Kurs, Abstand): aus dem Blick, in dem die Sache Sinn ergibt (deine Worte: „die Perspektive, aus der auch die Animation Sinn machen würde“). Radeffekt von achtern und unter die Wasserlinie getaucht; Anlegeseite, Ausweichen, Kurs und Abstand von oben (mit Tiefe); Seitenlichter, Schallsignal und Tiefgang von der Seite. Nie ein Blick, aus dem man das Gezeigte nicht sieht.
437. Manöver oder Begegnung: Kamera fährt im Bogen zum Heck oder zum Bug und zurück zur Seite.
438. Du tust etwas (steuern, Ausguck): Blick über die Schulter.
439. Hinnerk erzählt von früher: keine Rückblende als eigenes Bild (seit 04.12.2026). Das Bild bleibt in der Gegenwart, Erinnerungen kommen als Kommentar; höchstens eine Zufahrt. Eine „Vorstellung“ (zum Beispiel Klüverhafen vom Manöverbrett aus) nur, wenn man das Gezeigte sonst nicht sehen kann.
440. Schreckmoment: Hitchcock-Zoom, höchstens einmal je Folge.
441. Ortswechsel oder Zeitsprung: Nebelblende. Anfang einer Folge: Glasplatten schieben sich ins Bild. Licht wechselt (Sonne geht unter): Lichtblende.

## H3 Kajüte als Szenenbild
442. In den Folgen ist es dieselbe Kajüte wie in der App: Tisch mit Hinnerk und Smilla, dein Hocker mit deinem Becher, Knotenbrett, Manöverbrett, Seekarte, Telefon, Kombüse, Niedergang. Gespräche am Tisch, Erklärungen an den Brettern und Anrufe von Harms spielen dort, nicht an einem erfundenen Ort.
443. Wann: Ruhe vor oder nach einer Fahrt (Kaffee, Abend, Regen), Erklärungen an einem Brett, Kombüse (Gas, Kochen), Telefon. Unterwegs nur kurz und mit Grund.
444. Wer da ist: Klabauter ist bis zu seiner Rückkehr ausgeblendet. Steht Hinnerk in der Geschichte oben am Ruder, ist er unten ausgeblendet; sein Becher bleibt stehen und dampft nicht mehr. Gäste sitzen noch nicht am Tisch.
445. Das rote Telefon ist Harms' Leitung, wie in der App. Geht keiner ran, spricht er auf den Anrufbeantworter.
446. Vom Manöverbrett oder der Seekarte geht es mit einer Nebelblende in die Draufsicht.
447. Licht wie draußen, die Lampe brennt immer. Was auf der Seekarte am Tisch liegt, ist die Reisekarte.

## H4 Bild gleich Geschichte (seit 04.12.2026)
448. Wer im Text den Platz wechselt, wechselt ihn im Bild (deine Worte: „Wenn sie wechseln, müssen sie auch optisch wechseln“). Nimmt Smilla die Pinne, sitzt sie im Bild an der Pinne, und Hinnerk steht daneben, in allen Ansichten. Steht jemand auf, geht weg oder kommt dazu, braucht es eine Bewegung im Bild. Fehlt die Haltung im Baukasten, wird sie gebaut, bevor die Folge geschrieben wird.
449. Jede Figur ist nur einmal im Bild.
450. Von achtern sieht man die Crew: Der Steuermann sitzt an Backbord an der Pinne, Rücken zu uns, und dreht beim Sprechen den Kopf her; der andere steht an Steuerbord im Cockpit.
451. Ein Prüfwerkzeug meldet vor jedem Speichern, wenn ein Pinnenwechsel nur im Text passiert, und auf Wunsch, wenn eine Figur doppelt im Bild ist.

## H5 Licht und Glas
452. Das Licht folgt der Geschichte: Tageszeit und Wetter aus der Szenenbeschreibung (Morgen, Mittag, Abend, Nebel, Nacht). Seit 04.12.2026 darf es innerhalb einer Folge weiterwandern, aber nur vorwärts (Abend, dann Nacht).
453. Nachts stimmen die Lichter je Blick: von der Seite rotes oder grünes Seitenlicht und Topplicht, von achtern nur das Hecklicht, von vorn Rot rechts, Grün links und Topplicht oben.
454. Eine Glasart für alle Folgen: „weich“. Zur Auswahl gibt es in der Werft auch Klar, Aquarell, Feder, Buntstift und Papiertheater; der Standard bleibt Weich, bis du anders entscheidest.

## H6 Der Player (deine Regeln)
455. Der Film läuft ohne Umschalten durch. Kein Fenster neben oder unter der Szene.
456. Lehrbilder und Animationen sind Teil des Films: im selben Rahmen, gleich groß, danach geht der Film dort weiter.
457. Bei einer Frage zeigt der Bildschirm nur die Frage, auf dem ganzen Platz. Ein Bild gibt es nur, wenn die Frage eines braucht (Schild, Licht, Zeichen aus dem Katalog).
458. Kein Text im Bild (außer in der Stufe „Mitlesen“). Ausnahme: Beschriftungen in Lehrbildern, aber nie vor der Frage, deren Antwort sie verraten.
459. Vollbild: Der Film füllt den ganzen Bildschirm ohne Rahmen. Kopfzeile und Mini-Leiste liegen darüber und verschwinden nach 3,5 Sekunden ohne Tippen; jedes Antippen holt sie zurück. Bestätigt am 04.12.2026: so beibehalten.
460. Stufen zum Zuschalten: nur hören, mitsprechen, mit Händen; dazu ein Schalter Harms an oder aus. Atempausen in drei Stufen. Am Ende jeder Folge „Wie war das Tempo?“ und ein Notiz-Knopf für deine Rückmeldungen.

## H7 Baukasten: Boot und Figuren an einer Stelle
461. Deine Vorgabe: Figuren und Boot sind austauschbar. Bekommt das Boot eine andere Farbe oder ein Ausbauteil, gilt das überall: im Film, an Deck, in der Werft und in allen Animationen, die das Boot aus dem Baukasten holen.
462. Folge daraus: Änderungen am Aussehen (Gesichter, Farben, Kleidung, Details am Boot) wirken später überall von selbst, ohne die Folgen anzufassen. Teurer sind Größen, Proportionen, Plätze und neue Haltungen; darum werden sie zuerst festgelegt (Grafik-Tor).
463. Regel für neue Zeichnungen: Wer die Frieda oder eine Figur zeigt, holt sie aus dem Baukasten und zeichnet sie nie selbst. Farben nie fest in die Zeichnung schreiben.
464. Die Frieda gibt es in vier Ansichten: von der Seite, von achtern, von oben (mit Höhenschichten für Tiefe) und schräg von achtern. Alle Heck-Ansichten zeigen dieselbe Frieda. Seit 04.12.2026 ist das Heck neu gezeichnet: runder Spiegel, Holzleiste, Reling, schlanker Außenborder, links „FRIEDA“, rechts „KUTTERS-HAVEN“, Crew im Cockpit. Der kleine Mast steht auf dem Kajütdach.
465. Acht feste Plätze am Boot, unsichtbar eingebaut, je höchstens ein Teil: Vorschiff (Anker, Bordkanone, Glocke), Kajütdach (Radar, Suchscheinwerfer, Kajak, Solarpaneel), Mast (Skipperwimpel, Funkantenne), über dem Cockpit (Sonnendach), Steuerstand (Steuerrad statt Pinne), Heckkorb (Flagge, Angel, Grill), Spiegel (Badeleiter), Bordwand (Rettungsring, bunte Fender). So stehen sich Animationen und Zusätze nicht im Weg. Laternen sitzen an den gesetzlichen Stellen.
466. Standardschiff ohne Extras; die Extras kommen mit den Tagen der Hörreise. Bis du festlegst, welches Teil nach welchem Tag kommt, ist ein Testmodus an, in dem alles frei ist.
467. Farben nur aus einer festen Palette, die zum Stil passt (offen: zurück zur freien Wahl?).
468. Werft: Einstellungen und Anker-Knopf an Deck. Vollbild mit der Bühne oben und einem Steuerrad unten; außen das Thema, innen die Wahl; alles wirkt sofort als Vorschau; „Übernehmen“ speichert, „Verwerfen“ stellt zurück. Ein Kopier-Knopf legt alle Einstellungen als Text ab, den du in den Chat einfügst.
469. Figuren: Stil „Feder laviert“ für alle; Körperbau je Figur; Punktaugen für alle Menschen, Tiere behalten ihre Augen. Blickrichtungen Seite, vorn, Rücken, oben. Posen stehen, zeigen, winken, an der Pinne, steuern, sitzen, am Tisch. Gangarten je Figur (Hinnerk Seemannsgang, Smilla flott, Harms Marsch). Wer spricht, dreht den Kopf her, und der Mund bewegt sich, bei echten Stimmen nach der Lautstärke.
470. Weitere Figuren im selben Stil: Quirin, Jasper, Hafenmeister Klüverhafen, Wasserschutzpolizistin und Kollege, Schleusenwärter, Rangerin, Seenotretter, Mats von der Verkehrszentrale.
471. Extras ohne Umriss im Aquarell: Mäusefamilie (Vater, Mutter, Kind, Baby mit Mütze, Kopftuch, Schal, Schleife), Möwen und Fabelwesen nach Sagen der Nordsee (Muschelwicht, Nebelpuschel, Tangschrat, Leuchtfloh, Knotenwurm mit echtem Achtknoten als Körper, Sandkrümel, Quallchen). Alles mit Umriss spielt in der Geschichte mit, der Rest sind Extras.
472. Deck und Kajüte in der App laufen auf der Glasbühne: Deck am Liegeplatz; Kajüte zum Wischen in der alten Aufteilung (links Kombüse, Koje und Bücher, Mitte Tischrunde unter Knotenbrett und Lampe, rechts Navigationsecke und Niedergang) mit leichter Tiefe; Personen scharf; alle Dinge antippbar und mit den echten Funktionen verbunden; Hocker antippen heißt sich in die Runde setzen. Leben an Bord: Mäuse mit Mauselöchern, Backbord jagt sie, Klabauter fliegt, Möwen, vereinzelt Fabelwesen, nicht zu viel Gewusel. Ruckelt das Wischen, schaltet die Bühne selbst in eine leichte Stufe.
473. Noch nicht umgezogen (ehrlich): Gesichter in Menüs, Karten und der alten Kajüte sowie ältere Animationen zeichnen eigene Boote und Figuren; sie ziehen um, wenn sie ohnehin überarbeitet werden. Im 3D-Modus braucht jedes Ausbauteil ein eigenes Modell.
474. Offen: Welches Teil nach welchem Tag frei wird; Standard-Zeichenstil und Standard-Glas bestätigen; freie Farbwahl zurück?
475. Verworfen (22.11.2026): neun Stilrichtungen (Öl, Nebel, Schattentheater, Laterna magica, Bleiglas, Cyanotypie, Delfter Kacheln, Riso, Seemannsgravur) und Macharten (Papier am Stab, Knete, Filz, Strick, Schattenfigur).

# Teil I · Navigation
*Quellen: docs/navi-schreibregeln.md (Stand 17.11.2026, Entwurf zum Testen), docs/reise.md, docs/spielkonzept.md.*

## I1 Leitbild und Aufbau
476. Leitbild: Smilla sitzt abends mit dir am Kartentisch und plant die Etappe von morgen. Sie zeigt es einmal, dann machst du. Ein Gespräch am Tisch, kein Lehrbuch.
477. Jede Navi-Folge besteht aus zwei bis vier „Wachen“, jede Wache aus wenigen Schritten. Oben steht immer „Wache 2 von 3 · Schritt 2 von 4“. Eine Wache hat ein Ziel in einem Satz, den man hinterher selbst sagen kann („Ich kann den Kurs von Tonne zu Tonne ablesen.“). Am Ende jeder Wache: weiter oder für heute Schluss, die Stelle wird gemerkt.
478. Erst tun, dann der Begriff: Smilla macht es vor, du machst dasselbe mit anderer Strecke, erst dann fällt das Fachwort, einmal, mit Bild. Ein neuer Begriff je Schritt; „rechtweisender Kurs“ und „Missweisung“ nie im selben Schritt. Abkürzungen erst, wenn das Wort zweimal gefallen ist.
479. Kurze Sätze: höchstens etwa fünfzehn Wörter, eine Handlung je Satz. Zahlen kommen immer von der Karte und werden mit Einheit gesprochen („zwei-vier-null Grad“, „sieben Komma zwei Meilen“). Anweisungen sagen, wo die Hand hin soll („Mitte des Dreiecks auf Kuttershaven. Kante an den Strich nach Norden.“). Nach jeder Aufgabe ein Satz ohne Stoff („Passt. Hinnerk hätte geschätzt.“).
480. Hilfe passt sich an, ohne zu bestrafen: Wer einen Handgriff zweimal ohne Hilfe schafft, sieht das Vormachen nicht mehr; wer hängt, bekommt den nächsten Tipp, nie eine Uhr. Ein Fehler wird erst gedeutet, dann darf man noch einmal. Die Fehlerfahrt (die Frieda fährt den falschen Kurs ab) ist ein Spaß, kein Urteil.
481. Einstufung: „Ich kann das schon“ auf dem Startbild; drei Aufgaben ohne Hilfe, wer zwei schafft, hat die Folge erledigt.
482. Schritt-Zettel: Zu jeder mehrschrittigen Aufgabe gibt es einen Zettel mit den Schritten („1 Linie ziehen · 2 Dreieck anlegen · 3 Kurs ablesen · 4 Distanz abgreifen“), mit denselben Wörtern in Navi-Folge, Navigationsschule und später als Karte in der Box.
483. Test mit Abstand: Der Test einer Navi-Folge kommt erst am nächsten Abend (drei Aufgaben ohne Hilfe, bestanden ab zwei). Wer nicht besteht, bekommt eine Übungsrunde mit Vormachen, keinen Tadel.
484. Verbindung zur Geschichte: Was du abends planst, fährt die Crew am Morgen; die Zahlen tauchen in der Hörfolge wörtlich wieder auf. Die Navi-Folge erzählt die Geschichte nicht weiter (ein, zwei Sätze Rahmen, dann Karte).
485. Navigationsschule: dieselbe Karte, Stufen von „Karte lesen“ über Position, Kurs und Distanz, Fahrzeit und Tide, Kompass, Peilung und Missweisung, Strom und Koppelort bis zur Kreuzpeilung; am Ende eine Aufgabe im Format der amtlichen Navigationsaufgabe. Mit der Karte 49 später die echten 15 Aufgaben. Die Seekarte 7 bleibt als Übungskarte.
486. Offen: Das Navigationswerkzeug wartet noch auf deinen Input. Weitere Navi-Folgen entstehen mit dem neuen Reiseplan.

# Teil J · Gelernt aus Fehlern (Fehler-Katalog in Klartext)
*Quelle: docs/fehler-katalog.md. Vor jedem Bericht geht Claude diesen Katalog durch. Hier die Lehren, ohne Technik.*

## J1 Beim Schreiben der Folgen
487. Garn darf nie Prüfungsstoff verdrängen; erst Garn kürzen, dann Stoff.
488. Wer im Text den Platz wechselt, wechselt ihn im Bild.
489. Das Bild darf nicht den falschen Antrieb zeigen (Außenborder gegen Einbaumotor).
490. Die richtige Antwort steht nicht immer an erster Stelle; in jeder Folge mindestens eine Frage mit der richtigen Antwort hinten.
491. Ein Fakt nicht fünf- bis siebenmal in wenigen Minuten: kein zweites „Genau“, kein zweiter Merksatz in einer Szene.
492. Die Antwort steht nie direkt vor der Frage. Auch ein Signal, das die Antwort bedeutet (zum Beispiel der Kegel), wird erst gezeigt und in der Auflösung erklärt.
493. Funkwörter (Alfa, Bravo) nur bei echten Antwortknöpfen; die Antworten werden vorgelesen.
494. Jeder Satz muss im Zusammenhang Sinn ergeben (keine Antwort ohne Frage, keine Reaktion auf etwas, das niemand gesagt hat); dafür gibt es die Logik-Probe und das unabhängige Lektorat.
495. Niemand kündigt Harms an; er stellt sich selbst vor.
496. Eine Animation passt genau zum Gesagten, sonst fliegt sie raus.
497. Ein Ernstfall passiert nie in der Folge, die ihn erklärt.
498. Das Wetter kommt aus der Geschichte, nicht aus der App.
499. Strecken, Zeiten und Richtungen passen zur Reisekarte.
500. Nichts Wichtiges hängt am abschaltbaren Anruf von Harms.
501. Zu dicht und zu schnell: Lässt sich „Was war neu?“ je Kapitel nicht in einem Satz sagen, ist es zu voll. Nach jeder Auflösung kommt eine Zeile ohne Stoff.
502. Vortrag statt Gespräch vermeiden: keine Aufzählungen, keine Monologe; Namen abdecken und laut lesen.
503. Folgen schließen aneinander an (Ort und Lage der Frieda am Übergang).

## J2 Beim Player und Bühnenbild
504. Regeln für den Player gelten für jedes Aussehen, nicht nur für eines. Der Rückschritt in v5.71 bis v5.83 kam, weil das Filmaussehen die Vollbild-Regeln der älteren Nachtbühne nie bekommen hatte; im Dezember wiederholte sich das beim Vollbild.
505. Ein Test muss so starten, wie du hörst (mit allem, was vorher passiert ist), sonst ist er grün und dein Handy zeigt den Fehler trotzdem.
506. Jede Aktion braucht sofort eine sichtbare Rückmeldung.
507. Das Bild darf die Antwort nicht verraten (Beschriftungen erst nach der Frage).
508. Was sich berühren soll (Fender und Boot), liegt in derselben Bildebene.
509. Jede Nahansicht und jede Kombination aus Wetter und Tageszeit wird einmal angesehen; Standbilder jeder Filmfolge werden vor dem Bericht geprüft.
510. Bewegungen sind eine durchgehende Rechnung, nie ein Wechsel zwischen Posen (sonst flackert es).
511. Die neue Version kommt nur an, wenn die Versionsnummer an beiden Stellen hochgezählt ist.

## J3 Bei Animationen
512. Jede Phase einzeln ansehen und alles zurücksetzen, was eine frühere Phase verändert hat.
513. Alles, was am Boot hängt, schaukelt mit dem Boot.
514. Jede Richtung, Seite und Leine wird gegen die amtliche Antwort geprüft (Windpfeile, Verkehrstrennungsgebiet, Springs, Peilung waren schon einmal verkehrt).
515. Boote liegen immer im Wasser, mit Leinen und Fendern am Steg, nie auf dem Steg.
516. Vorgänge werden als ein Durchlauf gebaut (zum Beispiel die Vorbeifahrt der Fähre mit Bugwelle, Sog, Heckwelle), die Phasen sind nur der Takt.
517. Nach jedem Umbau läuft das Lektorat erneut.

## J4 Arbeitsweise (Claude)
518. Grafik-Tor: erst die Grafik, dann die Serie. Die Regel stand schon im Fahrplan (Stil festlegen vor den Folgen in Serie, „der wichtigste Schritt überhaupt“), wurde in v5.84 und v5.85 aber nicht befolgt, als du um neue Folgen gebeten hast. Seitdem prüft Claude vor jeder neuen Folge, ob es jede nötige Haltung, jeden Platz und jede Ansicht im Baukasten gibt, und sagt dir, wenn das Tor offen ist, statt still loszuschreiben. Beim Start jedes Laufs liest Claude den Fahrplan und die offenen Rückmeldungen.
519. Was du meldest und Claude nicht nachstellen kann: messen, Ursachen ausschließen, die wahrscheinlichste beheben und offen sagen, dass es eine Vermutung ist.
520. Änderungen an Sätzen machen vertonte Abschnitte ungültig: Kürzungen sammeln, zusammen umsetzen und sagen, welche Abschnitte neu vertont werden müssen.
521. Bildschirmfotos für Claude landen nie im Repo.

# Teil K · Sprache, Wortschatz, feste Sätze
*Quellen: podcast/wortschatz.md, docs/feste-saetze.md, podcast/sprueche.json.*
522. Der Wortschatz an Bord ist eine Sammlung zum Schöpfen: Grüße und Abschiede, Kommandos und Rufe, Wörter für die Stimmung, Redewendungen aus der Seefahrt im Alltag, Plattdeutsch für Hinnerk, Bairisch für Quirin, Klabauters Papageiensprache, Anreden und Necknamen, Aberglaube und Garn, Wetterregeln von der Küste, Doppeldeutiges aus der Seemannssprache und einen Erzählfundus. Seemannswitze und Seemannssprache im Alltag hast du am 29.10.2026 ausdrücklich gewünscht.
523. Die Sprüchekiste enthält rund 550 Klassiker der Figuren je Lage (grüßen, loben, warnen, fluchen …) mit Budgets für die ganze Reise; ein Werkzeug zählt sie in allen Folgen.
524. Feste Sätze der App (nicht der Folgen) stehen in einer eigenen Liste: Einführungen beim ersten Öffnen, Moin-Bausteine, Schein-Einführung, Bordkatze, Knoten, Manöver-Einweisung, Seezeichen-Kurs, Navigationsschule, Lob und Tagespensum, Smilla treibt an, Scheine-Termine-Lernzeit, Anreden, Deck und Happen, „Harms fragt zurück“. Sie werden einmal vertont und liegen in der App.
525. Offen: Dass die Skripte der Folgen selbst als Liste der festen Sätze gelten (statt jede Zeile in die Liste zu übertragen), ist naheliegend, aber nicht beschlossen.

# Teil L · Stand, Fahrplan und was als Nächstes kommt
*Quellen: CLAUDE.md Abschnitt 8, docs/fahrplan.md (Vorschlag vom 25.11.2026), docs/plan-lauf8.md.*

## L1 Wo wir stehen (Version 5.86, 04.12.2026)
526. Fertig: Fragen, Lernkartei und Probeprüfung für SBF See, SBF Binnen und SKS; Knoten, Manöver, Navigationsschule; Player mit Film im Vollbild; Hörreise Tag 1 mit neun Filmfolgen (etwa 65 Minuten) und Navi-Folge 1; Deck und Kajüte als Glasbühne; Werft; Baukasten für Figuren und Boot; Prüfwerkzeuge und Lektorat.
527. Reiseplan: sieben Tage mit 46 geplanten Folgen; geschrieben ist Tag 1. Die Aufteilung in Hörtage kommt nach deinem Hörtest.
528. Vertont ist noch nichts von den Filmfolgen. Der ElevenLabs-Schlüssel liegt als Secret bereit; dem Schlüssel fehlt das Recht, den Credit-Stand abzufragen.
529. Nicht fest: der Stil der Oberfläche, die Reisekarte (deine Piratenkarte), die Länge der Hörtage, die Stimmen der Gäste.

## L2 Fahrplan (Phasen, grobe Schätzung)
530. F0 Reparieren und Aufräumen (Lauf 8): Player-Regeln, Hocker und Entwurfsseiten aufräumen, Tag 1 nachschärfen, Klabauter erst ab seiner Rückkehr, Walross-Schnauzer, Punktaugen. Größtenteils erledigt.
531. F1 Stil festlegen („Stil-Freeze“): ein Stilbuch mit Figuren in guter Qualität, Kajüte, Deck, Menü, Fragekarte, Leiste und Kopf; du entscheidest einmal, danach steht der Stil fest. Laut Fahrplan „der wichtigste Schritt überhaupt“. Seit dem 04.12.2026 als Grafik-Tor vor jeder neuen Folge.
532. F2 Fundament für die Serie: Reiseplan nach Lernlast und Hörtagen neu verteilen; Reisekarte; Navi-Runde am runden Tisch; Bühnenbilder je Revier einmal bauen und immer wieder nutzen (Fahrwasser, Fluss mit Schleuse, Watt, Ankerbucht, Brücke, offene See, Nacht und Nebel über das Licht); Smilla steht auf, Platz für Gäste.
533. F3 Serie: Folgen Tag 2 bis 7, je Hörtag ein Block mit Schreiben, Prüfwerkzeugen, Lektorat und einem Abnahmepaket für dich. Empfehlung: einen ganzen Tag am Stück hören.
534. F4 Lernen ohne Geschichte in einen Stil bringen: Frei üben, Meine Prüfungen, Knotenkunde, Manöver, Navigationsschule, Einstellungen; Generalprobe bei Harms.
535. F5 Vertonung: zuerst eine Szene zur Probe, dann je Hörtag; App-Stimmen neu mit Eleven v4. Grobe Rechnung: sieben Minuten Folge kosten etwa 6.300 Credits; 46 Folgen wären etwa 300.000 Credits. Vorher klären, welches Abo das deckt.
536. F6 Starter-Set und Box: Anlegeaufgaben mit dem Modell, Knoten am Pier, QR-Codes, Freischaltcode.
537. F7 Testgruppe und Veröffentlichung: Sobald Tag 1 bis 3 stehen, testen drei bis fünf echte Lernende; Rechtliches und Lizenzen; fachliche Endprüfung mit den Originalkatalogen auf deinem Rechner.
538. F8 Später: SBF Binnen und SKS als weitere Reiseabschnitte (Mast stellen als Meilenstein), Funk und Pyrotechnik.
539. Zusammen etwa 25 bis 35 Läufe bis SBF See fertig und veröffentlicht. Die größten Unsicherheiten: Stil-Entscheidung, deine Zeit zum Hören, Credits.

## L3 Offene Arbeitspakete aus Lauf 8
540. Aufräumen: Der Hocker zeigt nur aktuelle Folgen, alte Folgen und Entwurfsseiten ins Archiv.
541. Figuren: Qualität deutlich anheben, zuerst als Probe mit Hinnerk und Smilla.
542. Gesamtkonzept Oberfläche: Klickseite mit Varianten (Rahmen, Leiste unten, Fokus-Bereiche ohne Leiste, Kopf, Karten im Glasstil, Fortschritt mit Rennen und einer genauen Übersicht, Reisekarte mit Stecknadeln in den Farben des Lernstands). Erst Abstimmung, dann Einbau.
543. Kajüte erweitern: Smilla steht auf und zeigt, freier Stuhl für Gäste, runder Navi-Tisch mit Händen aus der richtigen Richtung.
544. Stimmen vormerken: Beim langen „Mooooin“ bleibt der Mund offen.
545. Noch offen aus dem Lektorat: Licht der Bullaugen bei Nacht, Ankerlicht in der Bucht, Geräusch „Motor stottert“, Fluss mit Kurve und Seitenarm von oben, Feuerlöscher und Westen im Bild.

# Teil M · Offene Fragen, Widersprüche und deine Aufgaben
*Quellen: PODCAST_STATUS.md, docs/am-ende-klaeren.md, docs/aufgaben-nutzer.md und die Abschnitte oben. Hier steht gesammelt, worüber du entscheiden oder was du prüfen könntest.*

## M1 Widersprüche in den Unterlagen (bitte entscheiden)
546. Warum heißt das Boot Frieda? Drei Fassungen: nach Hinnerks Mutter (Statusliste vom Oktober), nach Hinnerks Frau oder Freundin mit Kneipe in Flensburg (Podcast-Bibel), und als Running Gag, bei dem die Wahrheit nie herauskommt (Figuren-Datei, 07.11.2026). Vorschlag: Running Gag gilt, die beiden anderen streichen.
547. Heimathafen: Flensburg (Bibel und Statusliste) gegen Kuttershaven (Geschichte seit 04.11.2026). Vorschlag: Kuttershaven gilt.
548. Hinnerk „trocken, kurz angebunden“ gegen „erzählt viel Kauderwelsch“: aufgelöst als „im Alltag höchstens acht Wörter, beim Garn redselig“; seit „Stoff vor Garn“ ist Garn ohnehin kurz.
549. Redeanteile: Die Figuren-Datei nennt feste Prozente, du hast am 16.11.2026 „keine Quote“ entschieden.
550. Fragerunde am Ende jeder Folge (ältere Regeln) gegen „Harms fragt zurück“ mit Fragen früherer Folgen (seit 16.11.2026, im Test).
551. Klabauter kehrt laut älteren Unterlagen „in Folge 1-6“ zurück; gemeint ist die Nummer im Reiseplan. In der App heißt dieselbe Folge 1-8 „Schilfwinkel“, weil Tag 1 dort neun Folgen hat. Die Nummern in Reiseplan und App sind seit dem Umbau verschieden.
552. „Sieben Tage“ (Titel, Frist in Folge 1-1) gegen Hörtage von 20 bis 40 Minuten: Mit dem neuen Reiseplan wird die Reise eher „sieben Reisetage“ mit mehr Hörtagen. Wie die Frist genannt wird, entscheidest du.
553. Ton der übrigen App: Die Hörreise darf derber und doppeldeutig sein; ob die Live-KI und die festen Sätze der App nachziehen, ist vertagt.
554. Altersangabe in einem alten Architektur-Konzept „ab 14“ gegen die gültige Entscheidung „ab 12“.

## M2 Offene Fragen an dich (Auswahl)
555. Name der Hörreise („Frieda funkt“, „Sieben Tage Frieda“, „Leinen los“, „Kurs Harmsoog“, „Logbuch der Frieda“, „Kajütenfunk“).
556. Namen der Modi „Vor Anker“ und „In Fahrt“ bestätigen.
557. Welches Ausbauteil des Boots kommt nach welchem Tag? Standard-Zeichenstil und Standard-Glas bestätigen; freie Farbwahl zurück?
558. Wo werden Kennenlernen, Anrede und die Kiste erklärt, seit Folge 0 entfällt?
559. Reicht der Abstand von einer Folge für „Harms fragt zurück“, oder soll es der nächste Hörtag sein?
560. Kursdreieck und Zirkel in die Box? Kästchen zum Ausmalen auf der Karte? Drehbarer Wind- und Strompfeil am Pier?
561. Fünf Gegenstände in der Kajüte als Türen zu den Funktionen? Häfen an Deck erst frei, wenn die Reise sie erreicht hat? Ausbau als Belohnung fürs Lernen? Minispiele als Fundstücke?
562. Welche Klabauter-Nebengeschichte (die alten Vorschläge „Petze“ und „Möwe“ stammen aus der verworfenen Wette)?
563. Gibt es später auch Folgen für den SKS? Wie entsteht beim SKS Multiple Choice aus den offenen Fragen?
564. Was meintest du am 20.10.2026 mit „ich will auch.“ nach den Meerjungfrauen-Geschichten?
565. Stimmen für Jasper, Hafenmeister Klüverhafen, Schleusenwärter und Seenotretter.
566. Vertonung: Credit-Obergrenze für Tag 1 anheben (etwa 35.000 bis 40.000 statt 25.000)? Und erst nach deinem Hörtest mit der Gratis-Stimme?

## M3 Deine Aufgaben
567. Hörtest Tag 1: Folgen 1-1 bis 1-9 mit der Gratis-Stimme hören und sehen, danach die Abendwache und am nächsten Tag deren Test; am Ende jeder Folge „Wie war das Tempo?“ antippen.
568. Echtes Material sammeln: Erlebtes vom Wasser, Sprüche echter Skipper, wie Leute im Hafen reden, gern als Sprachnotiz.
569. Die neue kleine Reisekarte im Piratenstil zeichnen (Kartenauftrag in Teil B).
570. Stimmen für die fehlenden Gäste auf ElevenLabs suchen und die Stimm-ID schicken.
571. Dateien liefern: fehlende Geräusche (etwa 17), Funk-Kataloge SRC und UBI, ein Dokument mit allen Zeichen, die Fragenkatalog-PDFs für farbige Bilder, die Prüfungsrichtlinie.
572. Vor der Veröffentlichung: Name, Anschrift und E-Mail ins Impressum und in den Datenschutz; Nutzungsbedingungen der amtlichen Bilder und Fragen bei ELWIS prüfen; Haftungstext anwaltlich prüfen lassen; SBF-Frage 279 (die vierte Antwort fehlt) und SKS „recht-23“ am Original prüfen; Rechte an der Karte 49 beim BSH klären.

## M4 Ganz am Ende klären (vor der Veröffentlichung)
573. Karte 49: Erlaubnis zum Beilegen und Zeigen; vorher am Original prüfen, ob alle Elemente der Reise darauf vorkommen.
574. Lizenzen: amtliche Bilder und Texte, Musik und Geräusche (Pixabay), Stimmen (Voice Library), Schriften.
575. Recht: Impressum und Datenschutz (anpassen, sobald es Konten oder Freischaltcodes gibt), Haftungsausschluss, Jugendschutz und Ton (Hörreise gegen die Freigabe ab 12 prüfen), Namen und Marken (Skipper, Name der Hörreise, Name der Box).
576. Box als Produkt: Kleinteile und Schnüre (Altersangabe, Warnhinweise, Spielzeug oder Lernmaterial), Verpackungsgesetz, 3D-Druck in Menge und Kosten, Vertrieb (Buchhandel, Partner, eigener Shop, Gewerbe, Preis, Steuer).
577. App: Freischaltcode (was ohne Box frei bleibt, mit oder ohne Server, was beim neuen Handy passiert), Veröffentlichung als Web-App und APK, später Stores; wo die Tondateien liegen, wenn sie zu groß werden; Konten erst nach der Veröffentlichung; Barrierefreiheit (große Schrift, Kontraste, Bedienung ohne Hinsehen); QR-Codes mit festen Adressen.
