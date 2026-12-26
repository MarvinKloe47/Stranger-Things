# Sprint Setup
Originalbasis: 32c03365370219af1b63867f10a05b284bf23c66 (main).
M0-Dokumentation gesichert in 18aba56. Gemeinsamer Vertrags-/Adaptercommit: b43cd2a.
- integration/m1-combat-prototype: C:/Users/Marvin/Desktop/Dev Akademie/City-Fighters-Integration-M1
- feature/m1-codex-core: C:/Users/Marvin/Desktop/Dev Akademie/Stranger Things
- feature/m1-claude-visuals: C:/Users/Marvin/Desktop/Dev Akademie/City-Fighters-Claude-M1

Dieser Setup-Commit wird beiden Featurebranches vor Arbeitsbeginn hinzugefuegt. Exakte Historie: git log --oneline -5; git worktree list. Keine Pushes.
Urspruenglich untracked docs.zip bleibt unveraendert im urspruenglichen Arbeitsverzeichnis und wird nicht committed. M0-Dokumente wurden explizit gesichert. Keine produktiven Nutzeraenderungen vorhanden.

Core starten: python -m http.server 8765 --bind 127.0.0.1 im Core-Worktree; URL http://127.0.0.1:8765.
Claude starten: python -m http.server 8766 --bind 127.0.0.1 im Claude-Worktree; URL http://127.0.0.1:8766.
Integration optional Port 8767. Tests Core: node --test tests/*.test.cjs.
Integration erst nach Review: beide Featurebranches im Integration-Worktree mergen, Konflikte bewusst aufloesen. Kein automatischer Push. index.html-Includes fuer Runtime, Core, Animation und Contracts bereits auf gemeinsamer Basis.
