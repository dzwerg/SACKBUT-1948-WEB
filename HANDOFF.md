# Übergabe · SACKBUT 1948 WEB

## Betrieb

Das öffentliche Repository dzwerg/SACKBUT-1948-WEB verwendet main zur Entwicklung und gh-pages für die statische Veröffentlichung ab Wurzelverzeichnis mit .nojekyll. Nach erfolgreichen Tests beide Zweige mit `git push origin main main:gh-pages` synchronisieren. Das Anlegen von gh-pages hat die Veröffentlichung aktiviert. Der erste Pages-Workflow war erfolgreich. Die öffentliche Startseite unter https://dzwerg.github.io/SACKBUT-1948-WEB/ lieferte HTTP 200.

Das FTP-Paket entsteht im Repository mit `git archive --format=zip -o ../SACKBUT-1948-WEB-FTP.zip HEAD`. Alle Pfade sind relativ. Nur index.html, style.css, voice.js und app.js sind technisch zum Spielen nötig. Lizenz beibehalten.

## Prüfung und Grenzen

- `node test.cjs` prüft die DSP-Klasse mit simulierter Worklet-Umgebung, alle 32 Klänge bei 44,1/48/96 kHz auf endliche, von null verschiedene Signale unter Vollaussteuerung und den unmodulierten Referenzton per Nulldurchgang.
- Lokalen Server wie in README starten, dann `python3 smoke.py` mit Playwright und Chromium unter /usr/bin/chromium. Getestet wurden fünf Fenstergrößen von 320 bis 1366 Pixel Breite, runde Regler, echtes AudioWorklet, WAV-Daten, Notenpriorität, Panic, Würfel/Undo, Klangexport und Import, CC Learn sowie simulierte MPE-Nachrichten und zwei gleichzeitige Touchpunkte. Screenshots werden in /tmp abgelegt.
- Öffentliche Dateien per HTTPS mit curl prüfen und mit dem Checkout vergleichen. Der Cloud-Chromium meldete beim direkten externen Aufruf ERR_CERT_AUTHORITY_INVALID. Die interaktiven Prüfungen liefen daher auf localhost.
- Ausstehende Praxistests betreffen insbesondere physische Drucksensoren, ROLI Seaboard, iOS/Safari und Langzeitaufnahmen. Der Pegelmesser ist eine Spielhilfe. Die Tests ersetzen keinen Hörvergleich mit dem historischen Gerät.

## Abhängigkeiten

Keine externen Laufzeitpakete, CDNs, Fonts, Samples oder eingebetteten Fremdressourcen. Browser-APIs für Audio, MIDI, Zeiger, Speicher, Canvas und Downloads. Optionale Entwicklungswerkzeuge außerhalb der Auslieferung sind WABT 1.0.39 (Apache-2.0) zum Übersetzen des eigenen WAT, Prettier 3.10.3 (MIT) zum Formatieren und Playwright Python 1.62.0 (Apache-2.0) mit System-Chromium zum Testen. Node und Python verwenden ansonsten Standardbibliotheken. Die MIT-Lizenz dieses Projekts umfasst die eigenen Dateien. Die verlinkten historischen Quellen behalten ihre jeweiligen Rechte.
