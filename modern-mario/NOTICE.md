# Modern Mario – Herkunft & Änderungen

Dieses Verzeichnis enthält eine lokal eingebettete Kopie von
[mariohtml5](https://github.com/robertkleffner/mariohtml5) (Infinite Mario,
HTML5-Port von Rob Kleffner, 2011, basierend auf Notch' Infinite Mario),
ausgeliefert unter der [Unlicense](LICENSE) (Public Domain).

Wir führen sie bewusst als **vendored Fork/Kopie mit Referenz** und behalten
die Upstream-Bilder und -Sounds unverändert: Sämtliche Dateien in `images/`
(alle 15) und die referenzierten Effekte in `sounds/` stammen direkt aus dem
Upstream-Repo (Stand Commit `1dcf623`) und werden hier nur mit Lizenz und
Herkunftsverweis weitergeführt.

Änderungen gegenüber dem Upstream-Stand (Commit `1dcf623`):

- Nur tatsächlich referenzierte Dateien übernommen (Code, Enjine-Engine,
  Bilder, Sound-Effekte). Nicht übernommen: `.git`, Minified-Builds,
  Testseiten, `midi/`-Musikdateien (die Musik-Wiedergabe ist upstream
  bereits deaktiviert; MIDI.js wurde upstream entfernt).
- `index.html`: jQuery-CDN entfernt (nur für ein `document.ready` nötig),
  Start jetzt per `DOMContentLoaded`; responsive Canvas-Darstellung;
  deutscher Titel.
- `code/levelState.js` (markiert mit „TaubesNüsschen“):
  - **Betretbare Röhren wie in SMB1**: ↓ auf einer Röhre steigt in einen
    Untergrund-Bonusräum (Münzen, ?-Block) ab, die rechte Röhre führt
    zurück in die Oberflächenwelt an derselben Stelle (Level, Hintergrund,
    Sprites, Kamera und Spielerzustand werden komplett gerettet/wiederhergestellt).
  - **SMB1-Kamera-Lock**: Der Bildschirm scrollt nie nach links zurück.
  - **Tasten-Aliase** (`Enjine/keyboardInput.js`): Pfeil-oben und **Enter**
    gelten wie **S** (Springen; Enter startet außerdem Titel-/Weltkarten-
    Screens), Leertaste wie **A** (Rennen/Schießen). Eingabe über moderne
    `code`/`key`-Felder mit `keyCode`-Fallback, Stuck-Key-Schutz bei
    Fokusverlust sowie Key-Weiterleitung von der Elternseite (iPad/Bluetooth).
- Unveränderte Spiellogik, Grafiken und Sounds aus dem Upstream-Repo.

Eingebettet wird das Spiel per `<iframe>` aus dem „Modern Mario“-Bereich
im Mario-Tab des Hauptspiels (`../index.html`).
