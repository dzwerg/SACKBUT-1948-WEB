# SACKBUT 1948 WEB · Entwurf und Quellenkritik

1. WP1 · Den [Ingenium-Entwurf](https://ingenium.ca/publications/wp-content/uploads/sites/5/2025/07/Electronic-Sackbut-Schematic-may-23rd-2025.pdf) funktional lesen. John Leimseider verfolgte 2015 die Verdrahtung, Ezra J. Teboul zeichnete sie 2025 neu. Stand 23. Mai, ein Blatt. Keine Bauanleitung.
2. WP2 · Eine Stimme im AudioWorklet. Relative Spektralgewichte und Zeitkonstanten durch Spieltests abstimmen.
3. WP3 · Jede Eingabe erhält eine eigene Identität. Die zuletzt gedrückte Note führt.
4. WP4 · Bedienfeld und Klaviatur gemeinsam auf breiten und schmalen Bildschirmen prüfen.
5. WP5 · Klänge und WAV bleiben lokal. Lehransicht als spielbare Übung.
6. WP6 · Testprotokoll, MIT, statisches Paket und Pages. Freigabestand siehe HANDOFF.md.

## Lesart des gesamten Blatts

- Rechts unten legt die Tastatur über eine Kette abgeglichener Widerstände diskrete Arbeitspunkte fest. Oktavtrimmer, Anschlüsse A/B, vordere und hintere Schiene, Schwelle und Beschleunigungskontakt deuten auf getrennte Stimmung und Ansprache hin. Drei weitere Abgleiche fehlen laut Zeichnung. Schienenfunktion und Verbindung zur Hochspannung sind fraglich.
- Rechts oben enthält die Tastatursteuerung V11, Spulen, 1N34-Dioden und Empfindlichkeitsabgleich. Plausibel ist eine Umsetzung der Bewegung in eine gleichgerichtete Steuerspannung. Gebertyp, Kennlinie, Polarität und Zuordnung der Kraftachsen bleiben ungesichert. Der Plan nennt eine Oszillatortriode als Stromquelle für den Abgleich.
- V4 (12AX7) und V5 (5814A/12AU7) stehen im Oszillatorbereich mit Spulen, kleinen Kapazitäten und hochohmigem Pedalabgriff (1 MΩ). Rückkopplung und Spannungseinfluss sind plausibel. Offene Anschlüsse verhindern eine sichere Bestimmung der Frequenzkennlinie, Pedalwirkung und Ausgangswelle.
- V1–V3 sind gekoppelte 12AU7-Doppeltrioden mit RC-Rückkopplung. Der dreifache Oktavschalter greift unterschiedliche Stufen ab. Sukzessive Halbierung erklärt die Register mechanistisch, Teilverhältnisse und Tastgrade sind hier nicht gemessen. Glide schaltet Kapazitäten zum Glätten der Tonhöhenänderung. Bei den größten Werten sind Leitungen abgerissen, ein loser Kondensator belegt keine Schaltposition.
- V6–V9 (6AS6) teilen sich Steuerleitungen. Unterschiedliche Einspeisungen und vier Übertrager führen zum Joystick. Variable Verstärkung der Komponenten erklärt sowohl Mischklang als auch Pegelsteuerung. Die Zuordnung zu den Quadranten ist ausdrücklich zu prüfen, Wicklungswiderstände ergeben keine Übersetzungsverhältnisse. Attack wählt Ladekapazitäten für den Pegelanstieg. Exakte Zeiten und Loslassverhalten bleiben offen.
- Links bilden umschaltbare RC-Glieder mit 3,3 MΩ und die Doppeltriode im Timbre-Teil eine frequenzabhängige Klangregelung. Anzahl der ursprünglichen Stufen, belastete Grenzfrequenzen und genaue Ausgangsabnahme sind unklar. Ein eigener durchstimmbarer Vokalfilter oder dedizierter Rauschgenerator ist hier nicht sicher identifizierbar.
- T1, Gleichrichter V12–V14, Siebdrosseln und Kondensatoren versorgen PS1/PS2. Heizleitungen fehlen zur Übersicht. Die Zuordnung der B+ Anschlüsse zu PS2 ist bereits in der Quelle eine Annahme. Netzteilbrumm und Versorgungseinbrüche sind nicht modelliert.

## Spielpraxis

[Gayle Young, HughLeCaine.com](https://www.hughlecaine.com/en/sackbut.html) beschreibt die ursprüngliche Idee mit vertikaler Kraft für Lautstärke, seitlicher Kraft für Tonhöhe und Vorwärtsdruck für Klangfarbe. Beim Prototyp spielt rechts eine einzelne Stimme, links gestalten mehrere Finger den Klang, darunter ein verschiebbares Kontaktfeld für den Zeigefinger. Die Beschreibung von tieffrequenter Rausch-FM und hohen Formanten betrifft auch die Weiterentwicklung von 1971. Sie rechtfertigt keine Datierung sämtlicher Funktionen auf 1948.

Die Bedienhinweise des [virtuellen Instruments von Ingenium](https://sackbut.ingenium.ca/en/instrument/) erläutern u.a. Tremolo, Helligkeit, Formantlage und -tiefe. Sie dienen nur als funktionale Anregung. Unsere Achsen, Filter, Modulatoren und Bereiche sind eigene Entscheidungen.
