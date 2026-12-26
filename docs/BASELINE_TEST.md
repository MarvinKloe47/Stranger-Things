# Baseline vor M1
Basis: 32c03365370219af1b63867f10a05b284bf23c66; Dokumentationscommit 18aba56.
Lokaler Server: python -m http.server 8765 --bind 127.0.0.1. Chrome nativ per Computer Use: Hauptmenue und Start erfolgreich sichtbar, Canvas mit Spieler, Gegnern und HUD dargestellt. Browser Access Host ist nicht verfuegbar; natives UI ist erreichbar, automatisierter DOM-/Consolezugriff nicht vorhanden. Tastendruecke bei fokussierter Adresszeile sind kein gueltiger Bewegungstest.

Nicht als bestanden behauptet: Bewegung, Sprung, Nahkampf, Special, Bossabschluss, Kauf/Persistenz, Touch, Orientierung, zehn echte Browser-Neustarts, Storageverweigerung, DevTools-Konsole/Netzwerk und Frametimes. Diese werden soweit moeglich durch Headless-VM-Regressionen ergaenzt; VM ist kein Browser.

Korrektur M0: Alle 27 Troll-Referenzen in der geladenen Troll-Klasse zeigen bereits auf existierende Dateien unter 3_enemies_troll. Attack und Death sind vorhanden. Orc besitzt takeHit. Alte Aussagen im Audit/Combat-Dokument waren fehlerhaft. Die nicht geladene demogorgon.class.js bleibt unangetastet.

Fortsetzung M1: erneute Browserversuche wegen fehlendem Browser Access Host und nativer Eingabesperre blockiert. Aktuelle Details in TEST_REPORT_M1.md.
