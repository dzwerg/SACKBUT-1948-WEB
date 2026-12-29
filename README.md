# SACKBUT 1948 WEB

**DATENZWERGS EDELSCHROTT · MIT · 0 €**

[Instrument auf GitHub Pages](https://dzwerg.github.io/SACKBUT-1948-WEB/)

Eine freie monophone Interpretation des Electronic Sackbut. Halte A, bewege das XY-Feld und drücke zusätzlich G. Lass G los, um zur ersten Note zurückzukehren. Teacher führt durch weitere Übungen.

## Lokal und per FTP

ZIP entpacken und im Ordner mit index.html den Befehl `python3 -m http.server 8111 --bind 127.0.0.1` ausführen. Im aktuellen Chromium http://localhost:8111 öffnen. Der statische Server arbeitet offline. Alternativ die entpackten Dateien direkt in dasselbe Verzeichnis eines HTTPS-Webspaces hochladen. Es gibt keinen Build-Schritt, kein Backend, keine Registrierung und keine externen Laufzeitabrufe. AudioWorklet benötigt einen sicheren Kontext. Restriktive CSP muss Worklets aus Blob-URLs zulassen.

## Ausdruck

- Auf der Taste seitlich ziehen für Bend, nach oben für mehr Licht. Ohne Kraftsensor bestimmt die Anschlagposition den Pegel. Mit Shift ziehen für kontinuierliche Lautstärke. Touchdruck 0,5 ist bei vielen Geräten ein Platzhalter und wird ignoriert. Für unabhängige Klanggestaltung einen zweiten Finger auf das XY-Feld legen.
- Computerklaviatur ab A, weiße Tasten A S D F G H J K L. Y und Z stehen beide für die schwarze Taste zwischen G und H. Plus und Minus schalten Register. Esc oder Panic beendet alle Noten.
- MIDI anklicken und den Browserzugriff erlauben. Velocity, Channel Pressure, Poly Pressure, CC7, CC74 und Bend ±2 werden verarbeitet. Für ROLI Seaboard MPE Lower Zone wählen, Master auf Kanal 1 mit ±2 und Member 2–16 mit ±48 Halbtönen einstellen. MPE bleibt monophon. Keine automatische RPN-Konfiguration. Web MIDI ist browserabhängig.
- Learn anklicken, Regler berühren und CC senden. Erneut klicken bricht ab, Doppelklick löscht Zuordnungen. CC74, 120 und 123 bleiben reserviert.
- Das Würfelsymbol erzeugt einen Klang mit unverändertem Pegelregler. Undo nimmt den letzten Wurf zurück. Speichern legt einen lokalen Klang an. Export und Import übertragen jeweils einen Klang als JSON mit Name und zwölf Reglerwerten. WAV startet und beendet die Aufnahme als PCM16. Der Browser hält die Aufnahme bis zum Download im RAM.

Historische Grundlage und Grenzen siehe [PLAN.md](PLAN.md) mit Quellen von Ingenium und Gayle Young. [DSP.md](DSP.md) erklärt die Synthese, [HANDOFF.md](HANDOFF.md) die Tests und Veröffentlichung. Alle Grafiken entstehen mit CSS und Canvas. Kein Museumscode, keine fremden Zeichnungen, Samples oder ROMs.

In memoriam Hugh Le Caine (1914–1977).
