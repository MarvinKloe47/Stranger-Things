# Codex M1 Bericht
Branch feature/m1-codex-core. Gemeinsame Claude-Basis 9ffb804. Core c2d28d6, Importer def01b2, Regressionen/Fixes b7339c8. Abschlussdokumentation im nachfolgenden Commit; finalen Hash mit git log -1 ermitteln.

Implementierung und Grenzen: COMBAT_IMPLEMENTATION.md. Tests: TEST_REPORT_M1.md. Vertrag und Delta: INTEGRATION_CONTRACT.md / CLAUDE_HANDOFF.md. Start: python -m http.server 8765 --bind 127.0.0.1 im Core-Worktree; Browser http://127.0.0.1:8765; Importer /tools/sprite-importer/.

Geaendert seit Basis: js/runtime.js, core.js, animation.js, game.js; World, Character, DrawableObject, MovableObjects, Orc, Troll, Endboss, Cloud, Coin; levels/level1.js; Tests und Importer. Exakte Liste: git diff --name-only 9ffb804..HEAD. Claude-Dateien CSS, game-ui, world-hud und index.html seit gemeinsamer Basis nicht veraendert.

Bekannte Grenzen: praktische Abnahme blockiert; Platzhalter zeigen nicht alle neuen Aktionszustaende eigenstaendig; alter Shop kann weiterhin ein im M1 bereits verfuegbares Special verkaufen, UI-Anpassung bei Claude erforderlich. Touch-Heavy/Dodge benoetigen passende Buttons. Darstellung liest bisher teils Legacyobjekte; neuer Snapshotvertrag fuer Claudes HUD ist vorhanden. Prototypadapter in core.js sollen spaeter schrittweise in Klassenmodule ueberfuehrt werden. Keine Performance-/Game-Feel-Freigabe ohne praktischen Test.

Keine Pushes, keine Entwicklungsbranch-Merges, kein Zugriff mit Aenderungen auf Claudes Worktree. Untracked docs.zip und assets/img/11_Marvel bleiben unberuehrt und uncommitted. M1 nicht als vollstaendig praktisch abgenommen deklarieren.
