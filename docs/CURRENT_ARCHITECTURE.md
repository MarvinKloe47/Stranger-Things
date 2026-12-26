> Historischer M0-Stand. M1 ersetzt die Runtime-/Combat-Aussagen: siehe COMBAT_IMPLEMENTATION.md und TEST_REPORT_M1.md. Freigabe fuer M1 liegt vor; praktische Abnahme noch offen. Trollpfade und Orc.takeHit waren im M0-Bericht fehlerhaft bewertet, siehe BASELINE_TEST.md.

# Aktuelle Architektur
## Einstieg und Abh?ngigkeiten
index.html ? runtime ? DrawableObject ? MovableObjects ? Entityklassen ? World/HUD ? Level/Factory ? game-ui/game. init bindet DOM, Audio und Controls. startGame setzt Session zur?ck und erzeugt nach 140 ms World. resetGameSession ruft dispose und GameRuntime.clearAll auf.

## Verantwortlichkeiten
- js/game.js: globale Session, DOM, Input, Touch/Joystick und Orientierung.
- js/game-ui.js: Men?s, Shop, Speicherzugriff und Neustart.
- js/runtime.js: globale Timerregistrierung und Bereinigung.
- models/world.js: Levelinstanz, Kampfaufl?sung, Kamera, Rendering, Spezialeffekt und Ergebnis.
- models/world-hud.js: zus?tzliche World-Pr?sentation; globale Kopplung statt Modulimport.
- DrawableObject: Laden, Einzelbildzeichnung und Debugrechteck. MovableObjects: Gravitation und Bewegung.
- Character: Steuerung, Cooldowns, Animation, Trefferliste und Hitboxen.
- Orc: nach links laufender einfacher Gegner. Troll: zwei Trefferpunkte, Angriff/Walk/Death, starre Linksbewegung. Endboss: Verfolgung, Awakening, Attack, Hurt, Recovery und Death.
- Level: Objektcontainer; levels/level1.js: pro Session zuf?llige Spawns und statische Kulisse.
- AudioManager: HTMLAudio-Instanzen, Lautst?rken, gespeicherter Mutezustand.

## Taktung und Datenfluss
World.run pr?ft bei 60 Hz Trigger, Boss, Zust?nde, Schaden, Spezialeffekte, Coins, Cleanup und Ergebnis. Rendering l?uft getrennt per RAF. Character bewegt sich bei 30 Hz um 10 Pixel (nominal 300 px/s). Gravitation: 60 Hz, Sprungimpuls 20, Beschleunigung 1 pro Tick. Animationen haben eigene Intervalle. Date.now steuert Kampf. Keine zentrale Pause oder Deltazeit.

## Level und Darstellung
720?480 Canvas, Levelende x=3200, Boss x=3080, Aktivierung bei Ann?herung auf 420 px. Sieben wiederholte helle Hintergrundlagen ohne unterschiedliche Parallaxgeschwindigkeiten, sechs Wolken, zw?lf Coins. Bis zu sieben Orcs und f?nf Trolls ?ber getrennte Zufallspositionierungen. Kein Wellensystem oder Missionszustandsautomat.
Character nutzt horizontale Sheets (Walk 8, Jump 12, Hurt 2, Dead 4, Attack 5 Frames). Gegner/Boss verwenden Einzelbilder. Keine allgemeinen Metadaten, Pivots oder framebezogenen Hitboxen.

## Persistenz
localStorage: stranger-things-coins, stranger-things-special-unlocked und stranger-things-music-muted. Keine Saveversion oder Migration. Coins werden bei Sammlung gespeichert; Special kostet 300. Logik und UI teilen Verantwortung f?r Speicherzustand.
