> Historischer M0-Stand. M1 ersetzt die Runtime-/Combat-Aussagen: siehe COMBAT_IMPLEMENTATION.md und TEST_REPORT_M1.md. Freigabe fuer M1 liegt vor; praktische Abnahme noch offen. Trollpfade und Orc.takeHit waren im M0-Bericht fehlerhaft bewertet, siehe BASELINE_TEST.md.

# Kampfsystem
## Verifizierter Bestand
Character: 100 HP, Angriff 300 ms, Cooldown 900 ms, aktives Fenster 90?210 ms, Hitboxbreite 42. Set verhindert Mehrfachtreffer je Attacke. Regul?re Treffer verursachen 1 Punkt, Boss erh?lt 25. Troll besitzt 2 Trefferpunkte; Orc wird ohne takeHit-Funktion direkt entfernt. Spezialstrahl: 55 Bossschaden, 520 ms Lebensdauer, 360?72 Basisfl?che, 4500 ms Cooldown; regul?re Gegner werden direkt entfernt. Gegnerschaden ist 20, Spielerschutzfenster 500 ms.
Troll: 1700 ms Cooldown, 650 ms Angriff, Fenster 220?560 ms. Boss: 100 HP, 820 ms Angriff, aktives Fenster 320?610 ms, Recovery 950 ms und Cooldown 3200 ms. Das sind implementierte Werte, keine Balancingempfehlung.

## M1-Vorschlag
Light-Dreierkette und Heavy mit Startup/Active/Recovery als Daten. Buffer initial 120 ms, Dodge initial 300 ms mit 120 ms Unverwundbarkeit; alle Werte ausdr?cklich Startannahmen zum Spieltest. Specials zun?chst ein Schildwurf statt kompletter Ability-Suite. Block, Perfect Dodge, Counter, Launcher, Luftkombos und Ultimate schrittweise nach dem Kernprototyp.

Attackdefinition: id, Dauer, aktive Intervalle, Schaden, Reichweite, Knockback, Hitstun, Cancel- und Combofenster. Attackinstanz: ownerId, attackId, startTick, bereits getroffene targetIds. Treffer nur bei aktiver Attacke, g?ltigem Ziel und ?berlappung. DamageResolver liefert applied/blocked/immune; Ziel erst bei erfolgreicher Anwendung verbrauchen, sofern Design keine andere Regel vorsieht.

Hitstop friert Simulation kurz ein, Darstellung bleibt aktiv. Shake und Sparks sind Pr?sentationsereignisse mit begrenzter Intensit?t. Keine Musik f?r technische Pr?fungen hinzuf?gen.

Tests nach Freigabe: Fensterr?nder, Treffer hinter Spieler, ein Treffer pro Ziel/Attacke, neue Attacke trifft erneut, tote Gegner treffen nicht, Dodge immun, Cooldown bei Pause, Combo bei fr?hem/sp?tem Input. Tests verwenden Fakeclock und Seed, keine Wartezeiten.
