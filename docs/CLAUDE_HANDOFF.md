# Claude Handoff ? M1
Gemeinsame Basis enthaelt js/contracts.js und dessen Include in index.html. Snapshotadapter sofort nutzbar; Core-Implementierung folgt auf eigenem Branch. Verbindlicher Vertrag: INTEGRATION_CONTRACT.md. Keine direkte Abstimmung mit externem Claude-Prozess erfolgt; Nutzer kann diesen Worktree uebergeben.

Claude: js/game-ui.js, models/world-hud.js, index.html, CSS, neue Praesentationsmodule/Assets. Codex: js/runtime.js, js/game.js, World, Entities, Level, js/core.js, js/animation.js, Importer, Tests. Contracts bleiben Core-besessen; Aenderungsbedarf dokumentieren. Weitere Includes fuer core.js und animation.js werden ebenfalls jetzt auf gemeinsamer Basis vorbereitet. HUD kann getSnapshot und subscribe verwenden. phase und Combo/Animationserweiterungen siehe Vertrag. D/H/Shift/S und P sind vorgesehene Desktopaktionen; Touchadapter akzeptiert attack/heavy/dodge/special. Keine erfundenen fertigen Menuefunktionen.

Start und Worktrees: SPRINT_SETUP.md. Integration erfolgt spaeter durch bewusstes Merge, keine gegenseitigen Dateikopien.
