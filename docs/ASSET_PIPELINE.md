> Historischer M0-Stand. M1 ersetzt die Runtime-/Combat-Aussagen: siehe COMBAT_IMPLEMENTATION.md und TEST_REPORT_M1.md. Freigabe fuer M1 liegt vor; praktische Abnahme noch offen. Trollpfade und Orc.takeHit waren im M0-Bericht fehlerhaft bewertet, siehe BASELINE_TEST.md.

# Asset-Pipeline und Sprite-Importer
## Machbarkeit
Browser-JavaScript passt zum Bestand: PNG via File/Blob und Image laden, Canvas drawImage f?r Framezuschnitt, Export von JSON und optional PNG-Blobs. Keine Engine oder zus?tzliche Laufzeitbibliothek n?tig. Grid und manuelle Rechtecke zun?chst offline in separatem Tool; noch nichts implementiert.

Metadaten v1: schemaVersion, image, frameRects[{id,x,y,w,h,pivot}], clips[{id,frames:[{frameId,durationMs}],loop}], hurtboxes und hitboxes in lokalen Framekoordinaten. Griddefinition wird beim Import in explizite Rechtecke ?bersetzt. Pivot als Pixel relativ zur Frameoberkante; Spiegelung transformiert Boxen und Pivot gemeinsam. Laufzeitadapter unterst?tzt bestehende Einzelbildlisten und Sheets.

Validierung: positive endliche Dauer, ganzzahlige Rechtecke innerhalb PNG, eindeutige IDs, vorhandene Framereferenzen, positive Boxfl?chen, g?ltiger Pivot und verst?ndliche Fehlermeldung. Transparenz ?ber RGBA erhalten. Palette Swaps als optionale feste Farbliste mit Alpha-Erhalt und Cache; keine dynamische Pixelauswertung pro Frame. Export round-trip testen; keine Spritegrafiken ungepr?ft ?berschreiben.

## Recherche vom 26.12.2026
- [Streets of Fight von Ansimuz](https://ansimuz.itch.io/streets-of-fight): Produktseite verf?gbar, nennt pers?nliche und kommerzielle Nutzung, neun Spieler- und vier Gegneranimationen, 47 px Sprites und 240 px B?hne. Technisch passende neutrale Basis, aber andere Aufl?sung als bestehende Figuren. Archivinhalt, genaue Clips und beigef?gte Lizenz noch nicht gepr?ft; nichts heruntergeladen.
- [The Spriters Resource ? Nutzungsbedingungen](https://www.spriters-resource.com/page/tou/): verf?gbare Referenzplattform, keine generelle kommerzielle Nutzungserlaubnis. [Hilfeseite](https://www.spriters-resource.com/page/help/) erkl?rt, dass die Plattform die Rechte an gesch?tzten Spielgrafiken nicht vergeben kann. Keine ?bernahme als freie Assets.
- Marvel vs. Capcom, Marvel Super Heroes und X-Men: Children of the Atom: nur Referenzkandidaten; konkrete vollst?ndige Sheets/Animationen und Editionen hier nicht verifiziert. Keine Freigabe oder automatische Downloads.
- OpenGameArt und Itch.io: Einzelangebote ben?tigen jeweils Lizenz, Urheber, Downloadstand und technische Pr?fung. Kein konkretes OpenGameArt-Paket ausgew?hlt oder als geeignet behauptet.

## Aufnahmeprozess
Quelle, Autor, Lizenztext, Kauf-/Erlaubnisbeleg, Attribution und ?nderungsrechte pro Paket dokumentieren. Dann Vollst?ndigkeit, Bildma?e, Transparenz, Pivots und Clips pr?fen; erst danach Manifest und Import. Vorhandene Assets bleiben erhalten, Rechte sind jedoch nicht allein durch lokale Existenz belegt. Zun?chst eigene/gekl?rte Platzhalter f?r neue Mechaniken. Struktur unter assets/characters, enemies, bosses, environments, effects erst schrittweise erg?nzen; bestehende Pfade kompatibel halten.
