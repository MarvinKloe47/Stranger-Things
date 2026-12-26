# ?bergabe an Claude Code
Status: nur Dokumentation; keine Implementierung und kein abgestimmter Vertrag. Bestehende UI/CSS-Dateien bleiben erhalten.

Codex: Session, Simulation, Combat, AI, Assetvalidierung, Persistenz und Tests. Claude: UI, HUD, Animationdarstellung und visuelle Effekte. Gemeinsame ?nderungen an index.html, World und game.js vorab einem Besitzer zuordnen. Separate Branches/Worktrees; keine parallelen ?nderungen derselben Datei.

## Vorgeschlagener Vertrag v1
Command: {type: 'light'|'heavy'|'dodge'|'special', actorId, inputTick}. Movement als separater normalisierter Intent. UI sendet Commands, ver?ndert keine Entit?ten direkt.
Snapshot: {version:1, phase, hero:{id,hp,maxHp,coins}, abilities:[{id,unlocked,cooldownRemaining,cooldownTotal}], mission:{id,section}, enemies:[{id,hp,maxHp}]}. Zeiten in Sekunden, HP absolute Werte; Darstellung berechnet Prozentwerte.
Events: attackStarted, hitConfirmed, damageApplied, entityDefeated, abilityUsed, missionFinished. Payload enth?lt eventId, tick, sourceId, targetId und worldPosition soweit zutreffend. Pr?sentation transformiert Weltkoordinaten ?ber Kamera. Ein Event nur einmal verarbeiten; Audio und Shake nicht pro Renderframe ausl?sen.

N?chster Integrationsschritt nach Freigabe: Snapshotadapter vor Systemumbau, dann HUD-Migration. Pflichtf?lle: locked/ready/cooldown, paused, win/lose, fehlendes Asset. debugMode/F2 erhalten. Keine ungekl?rten Marvel-Assets hinzuf?gen. Vertr?ge und Besitz vor erstem parallelem Implementierungscommit best?tigen.
