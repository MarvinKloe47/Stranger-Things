> Historischer M0-Stand. M1 ersetzt die Runtime-/Combat-Aussagen: siehe COMBAT_IMPLEMENTATION.md und TEST_REPORT_M1.md. Freigabe fuer M1 liegt vor; praktische Abnahme noch offen. Trollpfade und Orc.takeHit waren im M0-Bericht fehlerhaft bewertet, siehe BASELINE_TEST.md.

# Offene Entscheidungen
|Entscheidung|Empfehlung|Zeitpunkt|
|---|---|---|
|Assetherkunft/Rechte inkl. Audio und Schrift|Belege sammeln, unklare Inhalte durch freigegebene Platzhalter ersetzen|vor M1-Assetintegration|
|Captain America oder neutraler Testheld|Gameplayprofil Captain, zul?ssige neutrale Darstellung|M1-Freigabe|
|Gemeinsame Simulationszeit|fixed 60 Hz, Messung vor Tuning|M1.2|
|Dodge und Combo-Balance|Startwerte im Combat-Entwurf testen|M1.4?5|
|Angriffsslots|zun?chst zwei, Fairness pr?fen|M1.6|
|Engine und mobile Verpackung|Canvas vorl?ufig behalten; sp?tere Entscheidung anhand Messung|nach M1|
|Storagefehler und Migration|versionierter Snapshot, alte Keys lesend ?bernehmen|vor M3|
|Projektnamen/Altdateien|City Fighters als technischer Bestand, keine pauschalen Umbenennungen|sp?ter|

## Risiken
Fehlende Trollbilder behindern Browser-Baseline. Unbekannte Assetlizenzen verhindern sichere Weitergabe. Getrennte Timer erschweren reproduzierbare K?mpfe. Globale Bindungen und doppelte Trollklasse erschweren Modulmigration. Vollst?ndiges RPG-Ziel ?bersteigt M1 deutlich; Meilensteingrenzen beibehalten.

## Freigabegrenze
Nutzerauftrag Abschnitt 19/20 verlangt ausdr?ckliche Freigabe vor M1 oder Refactoring. Dokumentation ist erlaubt; diese Grenze gilt auch f?r kleine produktive Reparaturen.
