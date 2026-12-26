# Wiederverwendbare Helden-/Skinpipeline und Claude-Abstimmung
Vertrag bleibt schemaVersion 1 aus INTEGRATION_CONTRACT.md: frameRects [{id,x,y,w,h,image?}], clips [{id,loop,frames:[{frameId,duration}]}], pivots/hurtboxes/hitboxes nach Frame-ID. Dauer Sekunden; Pixel lokal im unskalierten Frame; Pivot benennt den Weltanker. Spiegelung von Boxen und Pivot gemeinsam durch AnimationAdapter.transform/draw. Keine absoluten Laufzeitpfade.

1. Originaldatei mit SHA256 und Herkunft/Lizenz erfassen; Original unveraendert halten.
2. Kandidaten lokal untersuchen. Archive mit Pfadvalidierung in separaten temporaeren Ordner extrahieren, kein pauschales Uebernehmen.
3. Native Aufloesung und Alpha pruefen. Grid nur bei bestaetigten Zellen; Arcade-Atlanten mit manuellen Rechtecken bearbeiten.
4. Stabilen Fuss-/Beckenanker festlegen, nicht Boundingbox je Frame zentrieren. Projektile und VFX getrennt.
5. Clips kuratieren; variable Dauern an Corefenster anpassen. Fehlende Animationen als explizite Fallbacks dokumentieren.
6. Metadaten bounds-validieren, exportieren/importieren, Spiegelung und Boden testen. Bilder nur nach Rechtefreigabe uebernehmen.
7. Skins behalten Frame-IDs, Clipnamen und Riganker. Andere Silhouetten erhalten eigene Metadaten; Palette Swap nur bei identischem Layout. Keine Stat-/Hitboxaenderung durch Skin.
8. Repositorypfade relativ und eindeutig; Lizenzmanifest mit Aufnahmeentscheidung. Nie lokale Originalpfade im Laufzeitcode.

An Claude: konkrete Formatvorlage captain-america.reference.json; keine Grafikfreigabe. Bitte Fussanker-Konvention, finale Clipauswahl und getrennte Shielddarstellung bestaetigen, bevor Grafik integriert wird. Aktueller Held nutzt noch Top-left-Koordinaten. Diese Datei ist die Integrationsanfrage; keine Antwort oder Zustimmung von Claude liegt vor, sein Worktree blieb unveraendert. Keine Nachricht an externe Dienste gesendet.

Pruefung: CC0 Tiny-FX-Testblatt tests/fixtures/sprites/hit-spark-ember.png mit Lizenz; 8 Zellen je 128px, 1/14 s als Paketempfehlung, One-shot. Kein Marvelbild als Testfixture. node --test tests/*.test.cjs. Echter Browser-/Datei-Picker-Test bleibt durch die dokumentierte Browserumgebung unbestaetigt.
