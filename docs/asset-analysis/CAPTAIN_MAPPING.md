# Captain America ? Referenzmapping, nicht Runtimefreigabe
captain-america.reference.json enthaelt einen konkreten, validierbaren Idle-Kandidaten aus den ersten zwoelf oberen Kacheln. Breite 96px, x=1+97*i; Kacheln 0?4 und 9?11 y=17/h=112, Kacheln 5?8 y=1/h=128. Die erste Zeile zeigt stanceartige Posen; Reihenfolge/Clipabgrenzung ist eine Arbeitsannahme, nicht das verifizierte Originalspiel.

Boden aller Kandidaten: Sheet-y=128 (exklusive Unterkante der Figur). Pivot.y ist deshalb 111 bzw. 127; Pivot.x wurde aus der Silhouettenmitte ohne opakes Magenta ermittelt (46,5?50,5px). Fuer stabile Laufanimation Pivot-X nach Fuss-/Beckenpruefung vereinheitlichen; nicht pro Frame auf neue Boundingbox zentrieren. Die gemessenen Rohpivots dokumentieren Bildinhalt, keine endgueltigen Riganker. Neue Modellposition ist Fussanker; bestehende Character.x/y sind Oberkante: vor Integration Adapter vereinbaren.

|Spielzustand|Mappingvorbereitung|Dauer als Startannahme|
|---|---|---|
|Idle|12 obere Kandidaten konkret vermessen; separates Schild fehlt in diesen Posen|0,10 s/Frame|
|Walk|Schrittposen rechts oben/naechste Zeile, noch nicht einzeln zugeschnitten|0,08?0,10 s|
|Jump/Fall|Luft-/Rollposen sichtbar; Phasen manuell trennen|0,08 s, Apex halten|
|Light1/2/3|Unterschiedliche Punch-/Kickfolgen sichtbar; feste Frame-ID-Listen noch zu kuratieren|Dauer an Core 0,36/0,35/0,48 s anpassen|
|Heavy|Starke Punch-/Shieldfolgen als Kandidat|Core 0,70 s gesamt|
|Dodge|Kein dedizierter Clip eindeutig verifiziert; Roll-/Dashposen als Fallback|Core 0,30 s|
|Special|Wurfposen und getrennte Schildrotation vorhanden; Koerper/Projektil separat|Koerper 0,35 s, Schildrotation 0,05?0,08 s|
|Hurt|Reaktionsposen unten; Auswahl offen|0,07?0,10 s|
|Knockdown/Death|Fall-/Bodenposen vorhanden; Death-Endpose nicht separat belegt|0,10?0,14 s, Endframe halten|
|Block/Victory|Schild-/Siegesposen Kandidaten, nicht ausdefiniert|spaeter|

Fehlend: verlaessliche Cliplabels, Originaltimings, finale Fussanker, eindeutige Dodge-/Deathclips, Shield-Attachpoints, framebezogene Boxen und geklaerte Nutzungsrechte. Keine erfundenen fertigen Comboexports. Gameplayboxen bleiben Core-besessen. Vor Import eines irgendwann genehmigten Derivats opakes Magenta kontrolliert entfernen; Runtime kann aktuell keinen Colorkey. Metadaten allein beheben das nicht.
