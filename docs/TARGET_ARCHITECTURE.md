> Historischer M0-Stand. M1 ersetzt die Runtime-/Combat-Aussagen: siehe COMBAT_IMPLEMENTATION.md und TEST_REPORT_M1.md. Freigabe fuer M1 liegt vor; praktische Abnahme noch offen. Trollpfade und Orc.takeHit waren im M0-Bericht fehlerhaft bewertet, siehe BASELINE_TEST.md.

# Zielarchitektur ? Vorschlag, nicht implementiert
Ein inkrementeller Umbau gen?gt; kein ECS-Framework und keine Engine-Migration.

|Baustein|Verantwortung|Abh?ngigkeiten|
|---|---|---|
|Session|start, pause, finish, dispose|Clock, Input, World|
|Simulation|fixed update(dt), Entit?ten, Zust?nde|Konfiguration, RNG|
|Combat/Damage|Attackinstanzen, aktive Fenster, Treffer und Reaktionen|Hitboxen, Simulationszeit|
|Animation|Clip, Zeit, Frames, Abschluss|validierte Metadaten|
|AI/Spawn/Mission|Intent, Angriffsslots, Wellen, Ziele|Simulation, RNG|
|Presentation|Canvas, HUD, Effekte, Audio|Snapshots und Ereignisse|
|SaveRepository|Validierung, Version, Migration, Fehlerstatus|Storageadapter|

Einheiten: Weltpixel, Sekunden f?r neue Simulationsvertr?ge; bestehende Millisekunden durch Adapter umrechnen. Simulationszustand enth?lt keine Image-, Audio- oder DOM-Objekte. IDs statt Objektreferenzen an externen Schnittstellen. Ein Seed pro Session erm?glicht reproduzierbare F?lle.

Ein zentraler RAF treibt fixed steps (Vorschlag 1/60 s) und Rendering; begrenzte Nachholschritte verhindern eine Aufholspirale. Pause friert Simulation einschlie?lich Cooldowns ein. finish stoppt Gameplay, erlaubt Ergebnisdarstellung. dispose entfernt alle aktiven Ressourcen idempotent.

Zuerst kleine Systeme aus World herausl?sen. Vererbung f?r kompatible Bestandsobjekte vorerst erhalten; F?higkeiten und Attackdefinitionen als Daten und komponierbare Funktionen einf?hren. Inventar und Loot erst zu ihren Meilensteinen.
