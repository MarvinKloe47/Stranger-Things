> Historischer M0-Stand. M1 ersetzt die Runtime-/Combat-Aussagen: siehe COMBAT_IMPLEMENTATION.md und TEST_REPORT_M1.md. Freigabe fuer M1 liegt vor; praktische Abnahme noch offen. Trollpfade und Orc.takeHit waren im M0-Bericht fehlerhaft bewertet, siehe BASELINE_TEST.md.

# Roadmap und M1-Implementierungsplan
M0 liefert ausschlie?lich Analyse und Dokumentation. Browser-Spieltest bleibt als explizite Verifikationsl?cke im Audit erfasst. M1 startet erst mit ausdr?cklicher Freigabe.

|Paket|Abh?ngigkeit|Abnahme|
|---|---|---|
|M1.1 Baseline/Asset-Fallback|Freigabe, zul?ssige Platzhalter|Level startet ohne fehlende Laufzeitbilder|
|M1.2 Session und Clock|M1.1|Pause/Ende/Neustart ohne weiterlaufende Gameplaytimer|
|M1.3 Input und Bewegung|M1.2|Keyboard und Touch, Buffer, reproduzierbare Wegstrecke|
|M1.4 Combat-Daten|M1.3|Lightkette, Heavy, Trefferfenster, deduplizierter Schaden|
|M1.5 Dodge und Special|M1.4|Cooldown, Immunit?tsfenster und Schildwurf pr?fbar|
|M1.6 Drei Gegnerrollen|M1.4|Nahk?mpfer, langsamer Brute, Fernk?mpfer mit Telegraph; maximal zwei gleichzeitige Angriffsslots als Startwert|
|M1.7 Game Feel und Spieltest|M1.5?6|Hitstop, Knockback, lesbare Effekte, kein Ressourcenwachstum bei Neustarts|

M1 benutzt vorhandenen Levelabschnitt und einen Helden. Orc/Troll dienen als technische Basis; Fernkampf ben?tigt neue Logik, alle Chitauri-Darstellungen fehlen. Boss kann als Regressionstest bleiben, Loki-Phasen sind M2.

Abnahme: drei vollst?ndige Testrunden mit protokolliertem Feedback, keine Konsolenfehler oder fehlenden Ressourcen im aktiven Pfad, bestandene deterministische Kampftests, gemessene Frametimes auf benanntem PC. 60 FPS ist ein Ziel, kein gemessener Istwert.

M2: Wellen, Abschnitte, Loki-Phasen, Missionsergebnis. M3: drei Helden, Credits/XP, Upgrades, versionierte Saves. M4: Skins, Crates, Fragmente, Auswahl/Hauptmen?. M5: Schwierigkeiten, Controller, Audio, Balancing und Performance. Aufwandssch?tzungen erst nach Browser-Baseline.
