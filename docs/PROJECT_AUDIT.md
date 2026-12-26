> Historischer M0-Stand. M1 ersetzt die Runtime-/Combat-Aussagen: siehe COMBAT_IMPLEMENTATION.md und TEST_REPORT_M1.md. Freigabe fuer M1 liegt vor; praktische Abnahme noch offen. Trollpfade und Orc.takeHit waren im M0-Bericht fehlerhaft bewertet, siehe BASELINE_TEST.md.

# M0 ? Technische Bestandsaufnahme
Stand: 26.12.2026. Fakten stammen aus dem lokalen Quellstand; Empfehlungen sind Zielentw?rfe. Der Arbeitsbaum war zu Beginn sauber. Keine Produktionsdateien ge?ndert.

## Ergebnis
HTML5, CSS3, modernes JavaScript und Canvas 2D; keine manifestierten externen Bibliotheken, kein package.json, kein Buildsystem, keine Testsuite. 22 JavaScript-Dateien. index.html l?dt globale Skripte in fester Reihenfolge. Lokaler statischer Webserver ist der vorgesehene Startweg.

Vorhanden: ein Spieler, horizontale Bewegung, Sprung, Nahkampf mit aktiven Trefferfenstern, deduplizierte Treffer, zwei regul?re Gegnerklassen, zustandsbasierter Boss, M?nzen, lokal gespeicherter Spezial-Unlock, Shop, HUD, Spezialstrahl, Audio, Touchsteuerung, Orientierungshinweis, Neustart und Ergebnisbildschirm. Keine Heldenauswahl, XP, Ausr?stung, Lootboxen, Komboketten oder Dodge.

## Verifikation und Grenzen
Node vm.Script akzeptiert alle 22 JS-Dateien syntaktisch. Erster Pr?fversuch scheiterte an PowerShell-Quoting; korrigierter Versuch erfolgreich. Das ist kein Browser- oder Gameplaytest. Kein Buildkommando vorhanden; daher kein Buildlauf m?glich. Ein echter Browserstart und vollst?ndiger Spieldurchlauf sind noch offen. Keine Performancewerte erhoben.
Statische Pr?fung findet 27 fehlende PNG-Pfade der Troll-Klasse unter assets/img/3_enemies_demogorgon. Der vorhandene Ordner hei?t 3_enemies_troll; dort existieren nur neun passende Walk-Dateien, die Attack-/Death-Dateien fehlen ebenfalls. Ein blo?es Umbenennen behebt nicht alles.

## Priorisierte Befunde
|Priorit?t|Befund und Evidenz|Auswirkung / Empfehlung|
|---|---|---|
|P0|models/demogorgon.class.js definiert ebenfalls Troll, wird aber nicht durch index.html geladen|Nicht zus?tzlich laden: doppelte Klassenbindung; Altbestand zun?chst erhalten|
|P0|models/troll.class.js: 27 fehlende Bildpfade|Unsichtbare/defekte Gegnerdarstellung m?glich; zul?ssige Ersatzframes oder bewusster Fallback|
|P1|js/runtime.js h?ngt jede RAF-ID an animationFrameIds an, entfernt erledigte IDs nicht|Speicher w?chst mit Laufzeit; aktive Handles begrenzen|
|P1|Character: 30-Hz-Bewegung, Gravity/World: 60 Hz, Darstellung RAF, Zeitfenster Date.now|Getrennte Uhren, Tab-Throttling und keine reproduzierbare Simulation; gemeinsame Simulationszeit|
|P1|World.checkGameResult stoppt nur World.run ?ber gameFinished|Entity-Timer laufen nach Ergebnis weiter; explizite Sessionzust?nde|
|P1|World.checkCollisions konsumiert Angriff vor canTakeDamage|Treffer kann w?hrend Unverwundbarkeit verbraucht werden; Semantik festlegen und testen|
|P1|Shop schreibt Coins und Unlock getrennt, Speicherfehler werden verschluckt|Teilpersistenz m?glich; versionierter Snapshot und Fehlerstatus|
|P2|Character f?nf Attackframes ? 100 ms gegen?ber 300 ms Angriffsdauer|Animation und Damage-Timeline nicht deckungsgleich|
|P2|generateEnemySpawns bricht nach 500 Versuchen ab|Weniger Gegner als angefordert m?glich; Seed, Validierung und Fallback|
|P2|Bildcaches pro Objekt, kein zentraler Ladeabschluss|Doppelte Image-Objekte und fehlendes Fehlerfeedback|

## Empfehlung
Stack f?r PC-Prototyp beibehalten. Canvas tr?gt diesen Umfang; klare Daten und reine Simulation erleichtern sp?teren Port. JavaScript-Code ist nicht direkt nach Unity ?bertragbar. Mobile Packaging, Speicherbudgets und native Plattformanforderungen separat messen. Keine endg?ltige Engineentscheidung vor Browserverifikation.

## N?chste Schritte
Zuerst Browser-Baseline und Asset-Rechte kl?ren, dann nach ausdr?cklicher M1-Freigabe Lifecycle und Simulation extrahieren. Keine Reparatur wurde im Rahmen M0 ausgef?hrt.
