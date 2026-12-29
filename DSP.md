# Signalweg

Eine Stimme erzeugt alle Samples in voice.js. Der Hauptthread sendet Parameter und das zuletzt gedrückte Ereignis. Beim Loslassen fällt die Priorität an die nächste gehaltene Note zurück. Ohne gehaltene Taste bleibt die letzte Sollfrequenz für die Ausklingphase bestehen.

1. Gleichstufige Stimmung mit A4 = 440 Hz, Oktavfaktor 2 und Pitch Bend in Halbtönen. Ein Einpol glättet die Frequenz mit 0,8 bis 480,8 ms Zeitkonstante. Das Frequenzverhältnis ersetzt die analoge Teilerkette. Die Grundfrequenz ist auf 20 % der Abtastrate begrenzt.
2. Phasenakkumulator mit 5,4-Hz-Vibrato, separatem Sinusmodulator bei doppelter Grundfrequenz und geglättetem weißem Rauschen als Frequenzabweichung. Die Modulatorphase läuft unabhängig von der modulierten Trägerphase.
3. Sinusrekursion bis zum 24. Teilton. Welle hebt die zunächst schwachen ungeraden Teiltöne und zusätzlich die geraden Anteile bis zum 1/k-Spektrum an. Licht multipliziert jedes Gewicht mit 1/(1+(f/fc)²), fc von 450 bis 14400 Hz. Die Formantglocke von 230 bis 3680 Hz verstärkt nahe Komponenten bis zum Faktor 7. Das XY-Feld steuert Welle und Licht. Die Gewichte laufen blockweise mit 9 ms Zeitkonstante nach. Oberhalb 42 % der Abtastrate sinkt das Zielgewicht auf null. FM, schnelle Sprünge und Sättigung können Aliasing verursachen.
4. Eine asymmetrische Kennlinie verstärkt die positive Halbwelle um 14 % und begrenzt mit x/√(1+x²). Der Regler Röhre verändert den Eingangspegel. Auf die Kennlinie folgt ein Gleichspannungsblocker. tube.wat ist die Quelle des eingebetteten Bytefeldes. Zur Änderung mit wat2wasm tube.wat -o tube.wasm übersetzen und Dateibytes im Uint8Array ersetzen. Bei gesperrtem WASM greift dieselbe Formel in JavaScript.
5. Die Lautstärke folgt Anschlag oder Druck mit getrennten Zeitkonstanten für Anstieg und Abfall (4–1004 bzw. 4–1604 ms). Pegel skaliert das Ergebnis. Die Nadel zeigt abklingende Spitzen ohne VU-Kalibrierung. WAV erfasst den Monoausgang vor der Systemlautstärke.

Diese Werte sind Entwurfsparameter. Es fehlen Originalmessungen zum Abgleich. Die Schaltung wird funktional interpretiert, einschließlich einer frei gewählten Röhrenkennlinie.
