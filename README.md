# 🛷 TaubesNüsschen – Das Lernspiel

Ein einzelnes HTML-Lernspiel für Kinder – Mathe, Deutsch, Englisch, Physik, Biologie, Chemie, Geographie, Körper & Gesundheit, Informatik, Geschichte, Philosophie, Entdeckungen, Lesegeschichten und Sternchen-Simon. Keine Abhängigkeiten, kein Build: einfach `index.html` im Browser öffnen.

## 🎮 Spielen

- **Lokal:** `index.html` doppelklicken (läuft komplett offline im Browser)
- **Online:** [GitHub Pages](https://turururu.github.io/taubesnueschen/)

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

⭐ **Sternesammeln:** max. 122 Sterne (Mathe 3 + Geometrie 3 + Deutsch 3 + Literatur 3 + Englisch 3 + Portugiesisch 3 + Französisch 3 + Kunst 3 + Physik 3 + Biologie 3 + Chemie 3 + Geographie 3 + Gesundheit 3 + Informatik 3 + Geschichte 3 + Philosophie 3 + Simon 3 + Geschichten 9 + Entdeckungen 38 + Advent 24). Der Spielstand liegt in `localStorage` und überlebt Reloads; alte Spielstände werden automatisch migriert.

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
- **Migration:** alter Spielstand ohne neue Fächer → korrekt ergänzt
- **Adventskalender:** Daten-Audit aller 24 Türchen, Datumlogik (Öffnung pro Tag), Türchen-Flüsse, Klickschutz

Die Dateien in `tests/` sind die Einzigen Quellen für die Spiellogik-Prüfung – `stubs.js` imitiert DOM und `localStorage`, damit der Code in Node läuft.

## 📁 Struktur

```
index.html          – das komplette Spiel (HTML + CSS + JS in einer Datei)
tests/run.sh        – Test-Runner
tests/*.test.js     – die Testsuiten
tests/stubs.js      – DOM/localStorage-Stub für Node
tests/seed_old_save.js – alter Spielstand für Migrations-Tests
```

