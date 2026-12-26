# Lokales Sprite-Inventar

1034 PNG-Dateien untersucht, einschliesslich Archivinhalt. Vollstaendige Masse, Pixelmodus, transparente und teiltransparente Pixel sowie opakes Magenta: image-inventory.json. Originalhashes: source-sha256.json. Originale unveraendert. Keine Marvel-Grafik in Git oder Laufzeit integriert.

|Paket|PNG-Dateien|Befund|
|---|---:|---|
|loose Marvel reference|5|Details in JSON|
|free-pixel-hit-and-impact-sparks-v1.0.1.zip|305|Details in JSON|
|sprite_kitchen_combat_essentials_v0.1.zip|82|Details in JSON|
|Streets of Fight files.zip|81|Details in JSON|
|tiny-pixel-fx-vol1.zip|500|Details in JSON|
|xeno-grunt.7z|61|Details in JSON|

## Charaktere ? Bildpruefung
Captain America: blaues Kostuem, A-Maske, Schild und Schild-Effekte. Spider-Man: rot/blau, Netzprojektile und Luftposen. Hulk: gruen, schwere Schlaege und Truemmer. Iron Man: rot/gold, Repulsoren, Flug und Kanonen. Loki: gruener Mantel, Hornhelm, Speer, Magie und Portraets; anderer, gemalter Stil und keine vollstaendige Lauf-/Sprungsequenz. Namen werden durch sichtbaren Inhalt gestuetzt; Herkunftsangaben aus Dateinamen sind keine Rechtebelege.

Alle vier Arcade-Sheets sind unregelmaessige Atlanten: transparente Zwischenraeume, aber OPake magentafarbene Hintergruende innerhalb der Framekacheln. Alpha allein entfernt diese nicht. Loki RGBA hat transparente Bereiche; schwarze Flaechen und Konturen muessen gesondert beurteilt werden. Kein automatischer globaler Schwarz- oder Magenta-Key ohne Farbanalyse. Keine Originaldatei konvertiert.

Captain 1919x6083, Spider-Man 1917x5966, Hulk 1920x6920, Iron Man 1917x9527; alle indizierte PNG. Loki 2943x1212 RGBA. Keine verifizierten Clipnamen, Originalgeschwindigkeiten oder vollstaendigen Framezahlen fuer Marvel vorhanden. Koerper, Geschosse und Effekte getrennt zuordnen.

Streets of Fight: Brawler Girl (jab, jump, idle, hurt, walk, dive_kick, punch, kick, jump_kick), Enemy Punk (idle, hurt, walk, punch), Kulissen/Props, Einzelbilder und Sheets. Fehlende dedizierte Dodge-/Block-/Death-Clips nicht als vorhanden deklarieren.
Xeno Grunt: 14 native Sheets, 64x64-Zellen, Skalierungsvarianten 1x bis 5x. Attack1 9, Attack2 7, Death falling 1, Death grounded 1, Falling 1, Idle 2, Jump effect 3, Jumping 1, Knockback 1, Prep jump 1, Projectile explosion 4, Range attack 7, Range projectile 1, Run 8 Frames. Native PNGs dekodiert; Rechte siehe Lizenzbericht.

Mira Forge: 16 Effekte in 32/64 px, Hit/Ring/Slash je 8 Frames, Crit 10; 12 fps laut Readme. Sprite Kitchen: 8 Effekte, 73 Frames, 64px, 24 fps, jeweilige Origins im manifest.json; One-shot mit transparentem Endframe. Tiny FX: Varianten von Hit, Ring, Explosion, Slash, Dust, Sparkle, Parry und Zap, 8 Frames, vorgeschlagen 14 fps; konkrete Blattmasse im Inventar. 128px-Testblatt 1024x128 ist eine skalierte Variante, nicht die native 32px-Zelle.

## Werkzeuge und Grenzen
Pillow, py7zr und pypdf nur in temporaeres Analyseverzeichnis installiert, keine Spielabhaengigkeiten. Erster Pillow-Versuch schlug ohne Modul fehl; Windows tar konnte LZMA nicht lesen. Anschliessend Archive erfolgreich mit py7zr untersucht. Keine Vollabnahme im Browser behauptet.
