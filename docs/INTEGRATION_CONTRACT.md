# M1 Integration Contract v1
Verbindliche Core-Schnittstelle; keine externe Claude-Bestaetigung behauptet.
World.getSnapshot(): tief eingefrorener Snapshot {version:1, phase, tick, hero:{id,hp,maxHp,coins,x,y,animation}, abilities:[{id,unlocked,cooldownRemaining,cooldownTotal}], mission:{id,section}, enemies:[{id,hp,maxHp,x,y,animation}], combo:{index,hits}, camera:{x,y}, projectiles:[]}.
Neue oeffentliche Zeitwerte in Sekunden. tick ist der ganzzahlige 60-Hz-Simulationstick. Phase running/paused/win/lose/disposed.
World.command({type: light|heavy|dodge|special, actorId, inputTick}) liefert Boolean. Nur aktueller Held, laufende Session und nicht zukuenftige/nicht mehr als 8 Ticks alte Eingaben. World.setMovementIntent({x,jump}) normalisiert x auf [-1,1]. Bestehende Keyboard-/Touchadapter bleiben erhalten.
World.subscribe(listener) liefert unsubscribe. Events attackStarted, hitConfirmed, damageApplied, entityDefeated, abilityUsed, missionFinished: {eventId,tick,sourceId,targetId,worldPosition,...}. eventId ist innerhalb der Session eindeutig; listener exakt einmal pro Emission, nach Sessionwechsel Dedupzustand zuruecksetzen. Keine mutable Entityreferenz im Payload.
World.pause()/resume()/finish(result)/dispose(). GameRuntime besitzt Simulationszeit und Hitstop. Darstellung liest Snapshots und Events; keine konkurrierende Gameplayuhr.
Welt ? Canvas: screenX=worldX+snapshot.camera.x, screenY=worldY+snapshot.camera.y. Canvas ? CSS: mit clientRect.width/720 bzw height/480 skalieren. Shake nur Darstellung, kein Einfluss auf Boxen.
Claude besitzt index.html, CSS, js/game-ui.js und models/world-hud.js. Codex besitzt Runtime, World, game.js, Entities, Level, Importer und Tests. Vor dem Abzweigen benoetigte Script-Includes werden auf gemeinsamer Basis gesetzt. Weitere fremde Dateiaenderungen als Integrationsanforderung dokumentieren.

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
