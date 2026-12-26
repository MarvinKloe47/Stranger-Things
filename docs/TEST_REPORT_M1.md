# M1 Testbericht
Letzter Lauf: node --test tests/*.test.cjs ? 18 Tests bestanden, 0 fehlgeschlagen.

VM-Harness laedt echte index.html-Scriptreihenfolge und World/Entities. DOM, Canvas, Image und Storage sind simuliert. Kein Ersatz fuer Browser-Rendering, Audio, reale Pointerevents oder subjektives Game Feel.

Abgedeckt: gleiche 300-px-Wegstrecke bei 30/60/144 Render-Hz; aktive Fensterr?nder; Treffer hinter Spieler; DamageResolver applied/blocked/immune; ein Treffer je Ziel, neue Attacke trifft erneut; Dodge-Immunitaet und Ablauf; Cooldown-Pause; Combo bei fr?hem, gepuffertem und sp?tem Input; tote Gegner; Slotlimit; Dispose ohne verbleibende Ressourcen; zehn World-Neustarts mit konstantem Jobbestand; Seed; Storageverweigerung; Snapshot-Freeze/Eventzustellung; begrenzte Nachholschritte; Finish mit weiterem Rendering; Heavy; Schildrueckflug; eingefrorene Projektile; Boss-Sieg; Hitstop; Metadatenfehler, variable Dauern, Spiegelung, Einzelbildlisten, Fallbackcache; Importer-Grid, Pivot, Clip, Play/Pause und Exportvalidierung.

Fruehere Fehlversuche: Encoding-/BOM-Fehler bei lokalen Skriptedits und fehlendes naturalHeight im Image-Teststub wurden vor c2d28d6 korrigiert. Aktueller Lauf ohne Fehler.

## Praktische Abnahme ? offen
Browser Access Host meldet unavailable. Native Chrome-Steuerung ist lesbar, Mutationen werden wiederholt mit user input was detected in this window abgewiesen. Frische Zustandsabfragen und erneuter Versuch haben dies nicht aufgeloest. Kein Umgehen der Eingabesperre. Der aus M0 belegte Menue-/Spielstart ist kein Nachweis fuer den aktuellen Core-Stand.

Nicht praktisch abgenommen: kompletter Durchlauf, Kombotiming unter realer Eingabe, Dodge-/Schildlesbarkeit, Touch/Orientierung, Shop/Persistenz im Browser, zehn UI-Neustarts, Konsole/Netzwerk, Frametimes, Importer mit echtem Datei-Picker sowie Game Feel. Keine entsprechenden Erfolgsbehauptungen. M1 ist technisch vorbereitet, aber die vollstaendige praktische Abnahme bleibt blockiert.

Nach Entsperrung: lokalen Server starten, / und /tools/sprite-importer/ pruefen; drei Durchlaeufe mit D/H/Shift/S/P, Tod/Sieg, zehn Neustarts, DevTools-Netzwerk/Console, Touch und Portrait. Frametimes mit benannter Hardware erfassen und Timingfeedback dokumentieren.
