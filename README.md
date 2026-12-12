# 🛷 Taubesnüschen – Das Lernspiel

Ein einzelnes HTML-Lernspiel für Kinder – im Stil von **Anton** (Mathe-Quiz) und **Antolin** (Leseförderung mit Leseschlitten). Keine Abhängigkeiten, kein Build: einfach `index.html` im Browser öffnen.

## 🎮 Spielen

- **Lokal:** `index.html` doppelklicken (läuft komplett offline im Browser)
- **Online:** [GitHub Pages](https://turururu.github.io/anton-antolin/)

## ✨ Inhalte

| Fach | Inhalt |
|---|---|
| ➕ Mathe | 3 Level (Leicht / Mittel / Schwer), 10 Fragen pro Runde |
| 🧭 Mathe-Entdeckungen | 19 Themen à 2 Herausforderungen (Geheimzahlen, Brüche, Potenzen, …) |
| 🔤 Deutsch | 21 Fragen: Gegenteile, Wortarten, Mehrzahl, Satzbau |
| 🇬🇧 Englisch | 21 Fragen: Vokabeln, Zahlen, kleine Grammatik |
| 📖 Lesen | 3 Lesegeschichten mit Fragen (Antolin-Stil) |
| 🎄 Adventskalender | 24 Türchen – im Dezember öffnet jeden Tag ein Türchen |

⭐ **Sternesammeln:** max. 80 Sterne (Mathe 3 + Deutsch 3 + Englisch 3 + Geschichten 9 + Entdeckungen 38 + Advent 24). Der Spielstand liegt in `localStorage` und überlebt Reloads; alte Spielstände werden automatisch migriert.

## 🧪 Tests

Alle Testsuiten mit Node ausführen (keine Installation nötig):

```bash
bash tests/run.sh
```

Der Runner extrahiert den Spielcode aus `index.html` und prüft pro Suite:

- **Kern-Tests:** 900 generierte Mathe-Aufgaben (Rechenwege per Regex nachgerechnet), Runden-Build, Spielabläufe, Sterne-Schwellen, `shuffleOpts`
- **Daten-Audit:** doppelte Fragen/Optionen in Deutsch & Geschichten, Shuffle-Korrektheit
- **Englisch / Entdeckungen:** Daten-Audits, 300 Runden Smoke-Test, perfekter Spiel durch bis zu den Sternen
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

## 📝 Hinweis

Ein Lern-Spiel zum Ausprobieren – keine offizielle App von Anton oder Antolin.