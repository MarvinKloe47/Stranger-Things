> Historischer M0-Stand. M1 ersetzt die Runtime-/Combat-Aussagen: siehe COMBAT_IMPLEMENTATION.md und TEST_REPORT_M1.md. Freigabe fuer M1 liegt vor; praktische Abnahme noch offen. Trollpfade und Orc.takeHit waren im M0-Bericht fehlerhaft bewertet, siehe BASELINE_TEST.md.

# Schrittweiser Refactoring-Plan
Alle Schritte ben?tigen die Freigabe nach M0. Pro Schritt eigener kleiner Commit; keine gleichzeitige Bearbeitung gemeinsamer Dateien mit Claude.

1. Baseline: statischer Server, Browserkonsole/Netzwerk, Start, Kampf, Tod, Sieg, zehn Neustarts, Shop und gesperrter Storage. Ergebnis reproduzierbar festhalten. Asset-Fallback und Rechte entscheiden.
2. Lifecycle: Timerbesitz aktiv verfolgen, erledigte Handles entfernen, Entit?ten beim Entfernen abmelden. Finish/Pause/Dispose trennen. Akzeptanz: nach Dispose keine aktiven Handles, keine Zustands?nderungen.
3. Clock/Input: feste Simulationsschritte und Action-Buffer, Eingabeadapter erhalten. Bestehende nominale Geschwindigkeit 300 px/s zun?chst bewahren. Akzeptanz: gleiche Wegstrecke bei unterschiedlichen Renderfrequenzen.
4. Kampf: AABB und DamageResolver als reine Funktionen extrahieren; bestehende Fenster und deduplizierte Treffer bewahren. Unverwundbarkeit vor Verbrauch aufl?sen.
5. Animation/Assets: Adapter f?r Sheets und Einzelbilder, Ladefehlerstatus, validierte Clipdaten. Keine pauschale Pfadumbenennung.
6. AI/Level: bestehende Factory behalten, RNG injizieren, Archetypen und Angriffsslots hinzuf?gen.
7. Pr?sentation: HUD aus read-only Snapshot bedienen, Kampfevents f?r Claude bereitstellen.
8. Persistenz erst vor M3 konsolidieren; alte Storagekeys lesend migrieren, nie voreilig l?schen.

Risiken: gleichzeitiger Wechsel aller Takte ver?ndert Game Feel; deshalb jeweils Referenzszenarien pr?fen. Altes Verhalten ?ber Adapter vergleichen. R?cknahme ?ber einzelne regul?re Revert-Commits m?glich; keine destruktiven Git-Befehle.
