# 🛷 TaubesNüsschen – Das Lernspiel

Ein einzelnes HTML-Lernspiel für Kinder – Mathe, Deutsch, Englisch, Physik, Biologie, Chemie, Geographie, Körper & Gesundheit, Informatik, Geschichte, Philosophie, Entdeckungen, Lesegeschichten, Sternchen-Simon, drei Hamster-Spiele, Sokoban, Mario (Klassik & Modern), Tetris und Schlange. Keine Abhängigkeiten, kein Build: einfach `index.html` im Browser öffnen.

## 🎮 Spielen

- **Lokal:** `index.html` doppelklicken (läuft komplett offline im Browser)
- **Online:** [GitHub Pages](https://turururu.github.io/taubesnueschen/) – als PWA installierbar (Startbildschirm-Icon, Offline-Modus per Service Worker)
- **Entwicklung lokal (optional):** `node tools/serve.mjs` startet einen Mini-Server ohne Abhängigkeiten auf http://127.0.0.1:8000/ mit Live-Reload (Seite lädt bei jeder Änderung neu). Fürs reine Spielen reicht weiterhin ein Doppelklick auf `index.html`.

## ✨ Inhalte

| Fach | Inhalt |
|---|---|
| ➕ Mathe | 3 Level (Leicht / Mittel / Schwer), 10 Fragen pro Runde |
| 🧭 Mathe-Entdeckungen | 19 Themen à 2 Herausforderungen mit animierten Erklärbildern (Geheimzahlen, Brüche, Potenzen, …) |
| 📐 Geometrie | 21 Fragen: Formen, Winkel, Körper & Symmetrie |
| 🔤 Deutsch | 21 Fragen: Gegenteile, Wortarten, Mehrzahl, Satzbau |
| 📚 Deutsche Literatur | 21 Fragen: Märchen, bekannte Autoren & Bücher |
| 🇬🇧 Englisch | 21 Fragen: Vokabeln, Zahlen, kleine Grammatik |
| 🇵🇹 Portugiesisch | 21 Fragen: Vokabeln, Zahlen, Grüße – aus Portugal |
| 🇫🇷 Französisch | 21 Fragen: Vokabeln, Zahlen, kleine Grammatik |
| 🎨 Kunst & Kultur | 21 Fragen: Malerei, Musik, Wahrzeichen & Traditionen |
| ⚛️ Physik | 21 Fragen: Kräfte, Magnete, Strom & Licht |
| 🌿 Biologie | 21 Fragen: Tiere, Pflanzen & die Natur |
| ⚗️ Chemie | 21 Fragen: Stoffe, Mischungen & kleine Versuche |
| 🌍 Geographie | 21 Fragen: Kontinente, Meere, Flüsse & Länder |
| 🩺 Körper & Gesundheit | 21 Fragen: Sinne, Organe & gesunde Gewohnheiten |
| 💻 Informatik | 21 Fragen: Computer, Programme & Internet |
| 🏰 Geschichte | 21 Fragen: Ritter, Pyramiden & große Entdecker |
| 🤔 Philosophie & Psychologie | 21 Fragen: Gefühle, Denken & die Menschen |
| 📖 Lesen | 3 Lesegeschichten mit Fragen – Sternchen sammeln |
| 🎄 Adventskalender | 24 Türchen – im Dezember öffnet jeden Tag ein Türchen |
| 🌟 Sternchen-Simon | Merkspiel: Sternchen-Reihe merken, piepsen & nachtippen – immer eine Runde länger |
| 🐹 Hamster | 21 Fragen: Futter, Fell & wilde Verwandte |
| 🥜 Hamster-Befehle | 3 Level: den Hamster programmieren mit „vor“, „links um“ und „nimm“ |
| 🌰 Hamster-Sammeln | Mit Pfeiltasten Kerne sammeln und der Katze ausweichen |
| 🍄 Mario – **Klassik** | 32 Level in 8 Welten (Wiese, Untergrund, Himmel, Burg): laufen mit Anlauf und Rutschen, Sprung nach Tempo (Taste halten = höher), Münzen, Röhren, Gegner von oben treffen, Feuerkugeln (X), Flagge; Burg-Level (x-4) mit Lava in den Gruben und Burg am Ziel. Pilze machen Mario groß, dann zerbricht er Ziegel und die Blume gibt Feuer; Schildkröten verlieren ihren Panzer. Zeit, Leben, Punkte. Level-Auswahl (Dropdown, ◀ ▶, N/P) |
| 🍄 Mario – **Modern** ✨ | Endlos generiertes „Infinite Mario“ (vendored Fork/Kopie von [robertkleffner/mariohtml5](https://github.com/robertkleffner/mariohtml5), Unlicense – Bilder und Sounds unverändert aus dem Upstream-Repo) im eingebetteten Fenster, näher an SMB1 getrimmt: Original-Lauf/Sprung/Physik, herauswachsende Pilze & Feuerblumen, Panzer, Ranken, Bullet Bills, Weltkarte mit Untergrund-/Himmel-/Burg-Leveln, **betretbare Röhren** (↓ auf der Röhre → Untergrund-Bonusräum mit Münzen; rechte Röhre → zurück) und **SMB1-Kamera** (scrollt nie zurück). Steuerung: Pfeiltasten, **S/↑/Enter** = springen & starten (Enter startet auch auf Titel-/Weltkarte), **A** = rennen/schießen. Tastatur wird von der Elternseite ins iframe weitergeleitet – funktioniert auch auf dem iPad mit Bluetooth-Tastatur ohne vorheriges Antippen des Spiels. Umschalter oben im Mario-Tab zwischen Klassik und Modern. Details & Lizenz: `modern-mario/NOTICE.md` |
| 📦 Sokoban | 110 Level im TI-83-Look: Kisten auf die Ziele schieben, grüner Bildschirm, Pfeiltasten. Level-Auswahl (Dropdown, ◀ ▶, N/P) – auch ohne Spielstand. Level 1–20 sind eigene kleine Level, Level 21–110 der vollständige XSokoban-Satz mit 90 Leveln (Thinking Rabbit, 1988; Screens aus dem XSokoban-Quelltext von Andrew Myers) |
| 🧱 Tetris | Steine drehen, Reihen abräumen, Level für Level schneller – mit Vorschau (nächster Stein), Geister-Schatten, Punkte & eigenem Rekord. Tastatur und Touch-Buttons (◀ ▶ ▼ ⟳ ⤓), Pause mit P |
| 🐍 Schlange | Äpfel fressen und wachsen – an den Rändern geht es auf der anderen Seite weiter (nur der eigene Schwanz ist tödlich), immer schneller. Tastatur (Pfeile/WASD), Touch-D-Pad und Wischen auf dem Spielfeld, Pause mit P, eigener Rekord |
| 🎾 Breakout | Ball zurückwerfen und Steine zertrümmern, Level werden schneller. **1–2 Spieler:** im 2P-Modus steuern beide je einen Schläger (A/D links, Pfeile rechts, Finger auf der jeweiligen Bildschirmhälfte) und spielen gemeinsam mit einem Ball. Eigener Rekord |
| 🏗️ Stack | Turm stapeln: Block gut getimt ablegen, Überstand fällt ab. **2 Spieler:** abwechselnd ablegen, wer danebenlegt, verliert. Tastatur (Leertaste/↑/W), Button oder Tippen aufs Spielfeld, eigener Rekord |
| 🎈 Ballon-Flug | Mit dem Ballon durch die Lücken flattern, Tempo steigt. **2 Spieler gleichzeitig:** jeder mit eigenem Ballon in denselben Rohren (🧑 Leertaste/W oder linke Hälfte, 🧑‍🤝‍🧑 ↑/Enter oder rechte Hälfte), wer zuerst kracht, verliert. Eigener Rekord |
| 🏓 Pong | Gegen den Computer (wird bei langen Ballwechseln schneller) oder **2 Spieler** an einer Tastatur (🧑 W/S links, 🧑‍🤝‍🧑 ↑/↓ rechts), Finger ziehen die Schläger. Zuerst 7 Punkte |
| 👻 Geisterlabyrinth | Alle Sterne einsammeln und den Geistern ausweichen; Power-Sterne machen die Geister blau und essbar (+200). **2 Spieler** im selben Labyrinth (🧑 WASD, 🧑‍🤝‍🧑 Pfeiltasten, je eigenes D-Pad), Geister jagen den nächsten Helden. Eigener Rekord |
| 🐸 Froschstraße | Über Autos und Flüsse (Stämme mitfahren!) zur Blumenwiese, Zeitlimit pro Durchquerung. **2 Spieler** gleichzeitig (🧑 WASD, 🧑‍🤝‍🧑 Pfeiltasten, je eigenes D-Pad). Eigener Rekord |
| 🚀 Sternen-Schießen | Absinkende Weltraum-Ballons abschießen, bevor sie landen; Wellen werden schneller. **2 Spieler** als Team mit zwei Schiffen (🧑 A/D + W, 🧑‍🤝‍🧑 ←/→ + ↑/Enter, je eigene Feuer-Buttons). Eigener Rekord |

⭐ **Sternesammeln:** max. 137 Sterne (Mathe 3 + Geometrie 3 + Deutsch 3 + Literatur 3 + Englisch 3 + Portugiesisch 3 + Französisch 3 + Kunst 3 + Physik 3 + Biologie 3 + Chemie 3 + Geographie 3 + Gesundheit 3 + Informatik 3 + Geschichte 3 + Philosophie 3 + Hamster 3 + Simon 3 + Hamster-Befehle 3 + Hamster-Sammeln 3 + Sokoban 3 + Mario 3 + Geschichten 9 + Entdeckungen 38 + Advent 24). Der Spielstand liegt in `localStorage` und überlebt Reloads; alte Spielstände werden automatisch migriert.

## 🧪 Tests

Alle Testsuiten mit Node ausführen (keine Installation nötig):

```bash
bash tests/run.sh
```

Der Runner extrahiert den Spielcode aus `index.html` und prüft pro Suite:

- **Kern-Tests:** 900 generierte Mathe-Aufgaben (Rechenwege per Regex nachgerechnet), Runden-Build, Spielabläufe, Sterne-Schwellen, `shuffleOpts`
- **Daten-Audit:** doppelte Fragen/Optionen in Deutsch & Geschichten, Shuffle-Korrektheit
- **Englisch / Entdeckungen:** Daten-Audits, 300 Runden Smoke-Test, perfekter Spiel durch bis zu den Sternen
- **Sprachen:** Portugiesisch & Französisch – Daten-Audit, Runden-Smoke, Perfekt-Läufe, Nochmal-Buttons
- **Geometrie:** Daten-Audit, Runden-Smoke, Perfekt-Lauf, Nochmal-Button
- **Literatur & Kunst:** Daten-Audits, Runden-Smokes, Perfekt-Läufe, Nochmal-Buttons
- **Physik:** Daten-Audit, Runden-Smoke, Perfekt-Lauf, Nochmal-Button
- **Neue Fächer:** Biologie, Chemie, Geographie, Körper & Gesundheit, Informatik, Geschichte, Philosophie – Daten-Audits, Runden-Smokes, Perfekt-Läufe, Nochmal-Buttons
- **Sternchen-Simon:** Sterne-Schwellen, Spielablauf (Runden, Richtig/Falsch tippen, Ergebnis, Menükarte)
- **Hamster:** Quiz-Daten-Audit, Befehls-Logik (3 Level, Wand, Körner), Sammel-Spiel, Menükarten
- **Mario:** 32 fest erzeugte Level in 8 Welten (4 Areale je Welt), Aufbau (Lücken ≤ 2 Felder, Stufen ≤ 1 Feld), Beschleunigen, Bremsen, Rutschen, Sprunghöhe nach Tempo, Sprung abbrechen, jede Lücke und jede Stufe rechnerisch überspringbar, Lauf-Test, Pilz-Block (Pilz/Blume wachsen langsam heraus, Pilz läuft dann mit ~2 Feldern/s, fällt über Kanten und wendet an Wänden), großer und kleiner Mario, Ziegel zerschlagen, Feuerblume, Feuerkugel besiegt einen Gumba, Schildkröten-Panzer, Zeit, Leben, Sterne-Schwellen, Start-Level, Level-Auswahl, Modern-Modus-Umschalter (iframe), Röhren-Bonus + Kamera-Lock im vendored Code
- **Tetris & Schlange:** Tetris (Kollision, Drehen mit Wand-Kicks, 7er-Beutel, Fallenlassen, Linien löschen, Punkte/Level, Game Over), Schlange (Laufen, Richtungswechsel ohne Rückwärts, Wachsen, Wrap-around an allen Rändern, Selbst-Kollision), Menükarten, Modern-Mario-Touch-Steuerung vorhanden
- **Arcade (7 neue Spiele):** Breakout (Schläger-Prall, Steine, gleichzeitige 2P-Steuerung), Stack (Timer-Physik, Überstand-Abschnitt, 2P-Zugwechsel), Ballon-Flug (Flattern, Rohr-Kollision, 2P gleichzeitig), Pong (Computer-KI, 2P lokal, beide Schläger gleichzeitig), Geisterlabyrinth (Labyrinth-Erreichbarkeit aller Pellets per BFS, Geister-KI an Kreuzungen, Sackgassen-Umkehr, Pellet-/Power-Essen, Geist fressen, 2 Helden gleichzeitig), Froschstraße (zyklische Fahrstreifen, Stamm-Mitfahren, Auto-Kollision, Zielbank), Sternen-Schießen (Formation mit Rand-Abstieg, Schuss-Abklingzeit, Treffer/Punkte, 2 Schiffe), Menükarten aller 7 Spiele, maxStars bleibt 137
- **Sokoban:** alle 110 Level auf Bauform geprüft (Kisten = Ziele, ein Spieler, geschlossene Wände, keine Kiste in der Ecke), die 20 eigenen Level zusätzlich mit einem Löser; Wand, Kisten schieben, Undo, Neustart, Sterne, Weiterkommen, Level-Auswahl ohne Lösung
- **Migration:** alter Spielstand ohne neue Fächer → korrekt ergänzt
- **Adventskalender:** Daten-Audit aller 24 Türchen, Datumlogik (Öffnung pro Tag), Türchen-Flüsse, Klickschutz

Die Dateien in `tests/` sind die Einzigen Quellen für die Spiellogik-Prüfung – `stubs.js` imitiert DOM und `localStorage`, damit der Code in Node läuft.

## 📁 Struktur

```
index.html          – das komplette Spiel (HTML + CSS + JS in einer Datei)
modern-mario/       – eingebettetes „Infinite Mario“ (HTML5-Port, Unlicense) für den Modern-Modus, siehe modern-mario/NOTICE.md
sw.js               – Service Worker (Offline-Cache, nur auf GitHub Pages aktiv)
manifest.webmanifest – PWA-Manifest (Installierbarkeit, Startbildschirm)
icon.svg            – Vektor-Icon (Favicon-Vorlage)
icon-192.png        – PWA-Icon 192×192 (erzeugt von tools/generate-icons.mjs)
icon-512.png        – PWA-Icon 512×512 (erzeugt von tools/generate-icons.mjs)
apple-touch-icon.png – iOS-Startbildschirm-Icon 180×180
tools/serve.mjs     – lokaler Dev-Server mit Live-Reload (Node ≥18, ohne Abhängigkeiten)
tools/generate-icons.mjs – PNG-Icons aus der Szene neu erzeugen
tests/run.sh        – Test-Runner
tests/*.test.js     – die Testsuiten
tests/stubs.js      – DOM/localStorage-Stub für Node
tests/seed_old_save.js – alter Spielstand für Migrations-Tests
.github/workflows/tests.yml – CI: alle Tests bei jedem Push automatisch
```

Hinweise:

- Das Spiel erscheint automatisch im **Dark Mode**, wenn das Gerät ihn aktiviert, und respektiert `prefers-reduced-motion` (weniger Animationen).
- Nach Änderungen an `index.html`/Assets die Cache-Version in `sw.js` (`CACHE`) erhöhen, damit GitHub-Pages-Nutzer die neue Version erhalten.
- Für die GitHub-Pages-Version ist kein Build nötig: Das Repo wird unverändert ausgeliefert (statisch), `index.html` läuft auch per Doppelklick komplett offline.

