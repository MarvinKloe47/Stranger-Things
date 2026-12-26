# M1 Core Implementation
Runtime: ein RAF, 60-Hz-Fixed-Step, maximal fuenf Nachholschritte, verworfener Ueberhang. Alte Entity-Callbacks sind besitzgebundene Simulationsjobs statt nativer Timer. Simulationsuhr beginnt intern bei 10000 ms fuer Legacykompatibilitaet; oeffentliche Dauern sind Sekunden. Pause und Hitstop frieren Simulationszeit ein, Finish entfernt Jobs und laesst Rendering zu, Dispose entfernt Ressourcen idempotent.

js/core.js implementiert inkrementelle Prototypadapter fuer vorhandene Klassen; installCombatCore wird nach Laden der Klassenskripte aufgerufen. Alte Methoden bleiben als kompatible Grundlage erhalten. Dies ist ein Migrationsschritt, keine abgeschlossene Trennung von Simulation und Darstellung.

D: Light 1?3 durch erneutes Druecken im Combofenster; H: Heavy; Shift: Dodge; S: Schildwurf; P: Pause/Resume; Pfeile/Space: Bewegung/Sprung; F2: Debug. Bewegung 300 px/s. Sprungphysik bleibt bei 60 Hz mit Impuls 20 und Beschleunigung 1. Buffer 120 ms, Dodge 300 ms, Immunitaet 120 ms. Daten: Combat.config/attacks. Startup, aktive Fenster, Recovery, Cooldown, Knockback, Hitstun, Combo-/Cancelfenster sind konfigurierbar.

DamageResolver liefert applied/blocked/immune; nur angewandter Schaden verbraucht eine Ziel-ID. Schild verursacht einmal je Ziel Schaden und kehrt nach 0,45 s um. M1 schaltet Special unabhaengig vom alten Shop frei; Legacy-Unlock bleibt gespeichert.

Soldier/Brute bauen auf Orc/Troll auf; ein Orc erhaelt Gunnerrolle. Telegraph-Markierung, festgelegte Schussrichtung und zwei gemeinsame Angriffsslots einschliesslich Boss. Seed in World-Optionen. Bosszustandsautomat bleibt erhalten, kein Loki-M2-Kampf.

AnimationAdapter unterstuetzt Sheets, manuelle Rechtecke, Einzelbildlisten, variable Dauern, Loops, Pivot-/Boxtransformation und JSON-Roundtrip. ImageCache teilt Bilder, meldet Ladefehler und zeichnet eigenen neutralen SVG-Fallback. Keine neuen fremden Assets integriert. Importer: tools/sprite-importer/README.md.
