# Claude Handoff ? M1
Gemeinsame Basis enthaelt js/contracts.js und dessen Include in index.html. Snapshotadapter sofort nutzbar; Core-Implementierung folgt auf eigenem Branch. Verbindlicher Vertrag: INTEGRATION_CONTRACT.md. Keine direkte Abstimmung mit externem Claude-Prozess erfolgt; Nutzer kann diesen Worktree uebergeben.

Claude: js/game-ui.js, models/world-hud.js, index.html, CSS, neue Praesentationsmodule/Assets. Codex: js/runtime.js, js/game.js, World, Entities, Level, js/core.js, js/animation.js, Importer, Tests. Contracts bleiben Core-besessen; Aenderungsbedarf dokumentieren. Weitere Includes fuer core.js und animation.js werden ebenfalls jetzt auf gemeinsamer Basis vorbereitet. HUD kann getSnapshot und subscribe verwenden. phase und Combo/Animationserweiterungen siehe Vertrag. D/H/Shift/S und P sind vorgesehene Desktopaktionen; Touchadapter akzeptiert attack/heavy/dodge/special. Keine erfundenen fertigen Menuefunktionen.

Start und Worktrees: SPRINT_SETUP.md. Integration erfolgt spaeter durch bewusstes Merge, keine gegenseitigen Dateikopien.

## Implementierungsdelta seit 9ffb804
- GameRuntime: now() intern Millisekunden, tick 60 Hz; phase running/paused/finished/disposed. World phase running/paused/win/lose/disposed. pause/resume/finish/dispose sind implementiert.
- command und setMovementIntent sind aktiv. D/H/Shift/S/P Desktop. Touch akzeptiert attack/heavy/dodge/special; neue Buttons durch Claude, bestehende Buttons bleiben.
- Snapshot v1 bleibt strukturell kompatibel. combo.index ist 0..3, combo.hits bestaetigte Treffer. hero.animation liefert idle/walk/jump/fall/light1/light2/light3/heavy/dodge/special/hurt. enemies.animation nutzt aktuell Legacy state; role/Telegraphfortschritt noch nicht als eigenes Feld. abilities enthaelt aktuell nur Special.
- projectiles: id,x,y,type shield|bullet. Weitere Renderdaten nur nach Vertragsabstimmung hinzufuegen. Koordinaten sind Weltpixel.
- Events synchron ueber subscribe; eventId pro World fortlaufend, tick Simulationstick. Listener beim Sessionwechsel neu abonnieren; Dispose leert Listener. damageApplied hat damage; attackStarted attackId; abilityUsed abilityId; missionFinished result. Manche Nicht-Trefferevents haben keine worldPosition.
- Hitstop Simulation, World.shakeEnabled=false deaktiviert bestehenden Praesentationsshake. Keine neue Gameplayuhr in der UI.
- Metadaten v1: frameRects [{id,x,y,w,h,image?}], clips [{id,loop,frames:[{frameId,duration}]}], pivots/hurtboxes/hitboxes als Maps mit frameId-Schluesseln. duration Sekunden; Rechtecke lokale Pixel. Optionale frame.image erlaubt Einzelbildlisten. AnimationAdapter.validate/parse/serialize/grid/fromImages, play/update/frame/draw/transform; ImageCache.load liefert {image,status,error}. Status loading/ready/error/fallback.
- Integrationsanforderung: Special in M1 sofort verfuegbar darstellen; Legacy-Kaufangebot ausblenden oder als Altmodus kennzeichnen. Pauseanzeige und P-Hinweis, H/Shift-Touchbuttons und eigene Animationsfallbacks ergaenzen. Kein direkter Gameplayzugriff erforderlich.
- Keine Aenderung von Claudes Worktree und keine automatische Zusammenfuehrung. Vertrag hier dokumentiert, externe Abstimmung nicht behauptet.

## Lokale Assetanalyse
Siehe asset-analysis/PIPELINE_HANDOFF.md, SPRITE_INVENTORY.md und CAPTAIN_MAPPING.md. Captain-JSON ist nur gesperrte Referenz; Foot-anchor versus bisher Top-left vor Integration abstimmen. Keine Schemaaenderung, keine Marvelgrafiken integriert. 19 automatisierte Tests bestanden.
