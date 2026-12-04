# Schreibkarte der Hörreise

> Eine Seite, die beim Schreiben jeder Folge offen liegt (Nutzer, 16.11.2026: „Stell dir vor, wir würden ein Hörspiel machen!“). Die HR-Regeln in `docs/reise.md` §7 sind das Nachschlagewerk und die Prüfliste danach. **Fachlich falsch geht nie. Unter allem, was richtig ist, entscheidet das Ohr.** Widerspricht eine Regel dem Ohr, gilt das Ohr, und der Widerspruch kommt in den Bericht.

**Leitbild:** Wir machen ein Hörspiel an Bord der Frieda. Wer zuhört, lernt dabei für den Bootsführerschein. Nicht umgekehrt.

**Seit 04.12.2026 (E38):** Die Hörreise heißt „Leinen los“ und ist **fürs Auto** gemacht. Skipperin Smilla hat das Lehrbuchwissen, die alte Legende Hinnerk ergänzt aus der Praxis und macht die stumpfen Sprüche, Klabauter sagt nur Quatsch (`podcast/figuren.md` §0a). Punkte 11 bis 15 sind neu und gehen vor.

## So entsteht eine Folge
1. **Szene vor Stoff.** Erst die Szene: Wo sind wir, wer will gerade was, was geht schief, worüber lachen wir? Erst danach: Welche zwei, drei Dinge aus dem Katalog passieren hier von selbst?
2. **Zeigen, dann benennen.** Erst passiert es (das Heck zieht weg), dann wundert sich jemand, dann ein Satz Erklärung. Das Fachwort kommt zuletzt und einmal.
3. **Gewicht statt Stoppuhr.** Eine wichtige Frage bekommt ihre eigene Szene. Ein Bündel bekommt sein Prinzip gründlich und den Rest als kurze Anwendungsfälle. Nachschlagewissen bekommt einen Satz. Probe: Könnte jemand im Auto nach der Szene in einem Satz sagen, was neu war?
3a. **Stoff vor Garn** (HR62, Nutzer 04.12.2026: „Lieber weniger Garn und mehr Infos“). Wird eine Folge zu voll, fliegt zuerst Garn und Geplänkel raus, nie eine Frage aus dem Reiseplan. Hinnerks Geschichten von früher sind kurze Kommentare (zwei, drei Sätze), keine eigene Szene und keine Rückblende im Bild (HR63).
4. **Luft.** Nach jeder Auflösung passiert etwas ohne neuen Stoff: ein Handgriff, ein Geräusch, eine Frotzelei, ein Blick aufs Wasser. Stille ist erlaubt (`[[AUDIO: …]]`, `[[PAUSE: …]]`).
5. **Niemand hält Vorträge.** Keine Aufzählungen („Erstens, zweitens“), keine Erklär-Ketten einer Figur. Wissen kommt, weil etwas passiert, jemand fragt, jemand sich irrt oder zwei sich streiten. **Ausnahme: der Wissens-Block (Punkt 12).**
6. **Figuren wollen etwas.** Hinnerk will noch einmal gebraucht werden (und seinen Kaffee), Smilla will, dass du sicher fährst, Hilke will ihr Geld. Aus kleinen Wünschen entsteht das Gespräch. Wer wie viel redet, entscheidet die Szene, keine Quote.
7. **Du bist dabei.** Die Crew spricht dich an, gibt dir eine Rolle (Ausguck, Lappen halten) und traut dir etwas zu. Eine Frage mit Glocke nur dort, wo das Nachdenken lohnt.
8. **Fragen klingen wie Fragen.** „Backbord oder Steuerbord?“ statt Formular. Amtsdeutsch spricht nur Harms; die Crew sagt es in eigenen Worten, aber richtig.
9. **Sprechbar.** Kurze Sätze, Umgangssprache, halbe Sätze, Unterbrechungen. Hinnerk ruhig, platt und mit Zeit (nicht mehr knapp), Smilla klar, modern und auf den Punkt, jeder Gast mit einer Eigenheit. Jede Szene einmal laut lesen.
10. **Anfang hakt ein, Ende lässt offen.** Kein „Heute lernen wir“. Die Orientierung steht auf dem Bildschirm (`[[HEUTE: … | … | …]]` am Anfang, `[[MITNEHMEN: … | … | …]]` am Ende), nicht im Dialog.
11. **Auto zuerst** (HR64). Jede Folge funktioniert in der Stufe „Nur hören“: nichts hängt am Bild, nichts an den Händen, Fragen gehen im Kopf, kurze Denkpausen. Handgriffe macht die Crew und sagt, was sie tut; „Nimm mal …“ nur in Zeilen für die Stufe „Mit Set“.
12. **Bündeln: eine Lage, alle Fälle** (HR65). Eine Lage (Polizei kommt längsseits, Nebel zieht auf, Tankstelle) löst einen Wissens-Block aus: Smilla zählt zügig alle Prüfungsfälle zum Thema auf, ein Fall je Satz; dann Hinnerks Satz aus der Praxis, dann der Merksatz mit Klabauters Echo; die Fragen stehen als `[[STOFF]]`. Tag 1 klein (zwei, drei Fälle), danach mehr (bis etwa zehn, höchstens etwa zwei Minuten). Das Wissen ist ein Baustein je Thema, die Geschichte liefert nur den Anlass.
13. **Stumpf und Konter** (`docs/dialog-regeln.md` §2c). Hinnerk macht die stumpfen und doppeldeutigen Bemerkungen (immer mit harmloser Lesart), Smilla kontert in einem Satz: kurz, stichhaltig, modern. Zusammen höchstens zwei Zeilen, nie zwischen Frage und Auflösung.
14. **Wenig Nebenher** (HR66). Höchstens drei Running Gags für die ganze Reise (gesetzt: Hinnerk sieht schlecht), höchstens eine kleine Nebengeschichte je Reisetag, die am selben Tag aufgeht.
15. **Tempo zum Mitkommen** (HR67). Nach jedem Block und jeder schnellen Szene Luft mit Hinnerks ruhigem Satz. Am ersten Reisetag kein Harms (HR70).

## Vor dem Abgeben
- **Namen abdecken:** Erkennt man am Satz, wer spricht?
- **„Was war neu?“** je Szene in einem Satz beantworten. Geht es nicht, ist sie zu voll.
- `node tools/dichte-messer.js <datei>` ansehen (Hinweise, keine Verbote) und Abweichungen im Folgenblatt begründen.
- `docs/fehler-katalog.md` Teil A, `node tools/podcast-pruefen.js --entwurf`, `node tools/karte-pruefen.js`.
- Story-Logbuch `docs/geschichte-logbuch.md` vorher lesen, nachher fortschreiben.

## Regie-Marken der neuen Machart
`[[ABSCHNITT: Titel]]` = Kapitel · `[[SZENE: Ort, Tageszeit, Wetter, wer wo ist]]` · `[[REVIER: …]]` · `[[AUDIO: …]]` · `[[HEUTE: a | b | c]]` und `[[MITNEHMEN: a | b | c]]` (nur Bildschirm) · `[[STOFF: sbf:41, sbf:46]]` (diese Szene behandelt diese Fragen; kein Wortlaut nötig) · `[[WAHL: sbf:n | Antwort | *richtige Antwort]]` mit `[[DENKPAUSE: 6]]` und `[[VERTIEFUNG: sbf:n]] … [[VERTIEFUNG: ende]]` · `[[ANIM: id, phase]]` (höchstens eine je Fakt) · `[[SPRUCH: id]]` · `[[GESICHT: laune]]` · `{{anrede:w=…|m=…|n=…}}`.
Kein Harms-Abschnitt im Skript: Harms fragt mit Abstand zurück, der Player setzt seine Runde zusammen (HR57).
**Film (seit v5.83 für Tag 1, E27, E36):** Folgen laufen als Film auf der Glasbühne, Marken nach `docs/film-regeln.md` (`[[ORT]]`, `[[KAMERA]]`, `[[TU]]`, `[[KISTE]]`; Harms von außen mit `[[HARMS: anfang]]` und `[[HARMS: frage]]`). **Die Kajüte ist Szenenbild (FK17):** dieselbe Kajüte wie in der App; Gespräche am Tisch, Erklärungen an den Brettern, Harms am roten Telefon. Szenen bleiben auch ohne Bild verständlich (nur hören, im Auto): Nichts im Dialog hängt nur am Bild („das Bild oben rechts“). **Bild gleich Geschichte (FK19–FK21, FK23):** Wer im Text den Platz wechselt, wechselt ihn im Bild (heute `[[TU: pinne=1]]`, künftig `[[GEH: smilla > steuer]]`); jede Figur nur einmal im Bild. **Grafik-Tor:** Braucht die Folge eine Haltung, einen Platz oder eine Ansicht, die der Baukasten noch nicht hat, wird sie zuerst gebaut, dann geschrieben (`docs/fehler-katalog.md` Teil E). Prüfen: `node tools/bild-pruefen.js` (mit Server `--buehne`).

Vorbilder: `podcast/dialog-beispiele.md`. Vorlage: `podcast/folgen/VORLAGE.md`.
