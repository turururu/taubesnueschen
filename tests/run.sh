#!/usr/bin/env bash
# Führt alle Testsuiten des Spiels aus.
# Extrahiert den Spielcode aus index.html und führt jede Suite in Node aus
# (keine Installation nötig, nur Node).
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
T="$ROOT/tests"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

awk '/^<script>/{inb=1;next} /^<\/script>/{inb=0} inb' "$ROOT/index.html" > "$WORK/game.js"
node --check "$WORK/game.js" || { echo "FEHLER: Syntaxfehler in index.html"; exit 1; }

fail=0
suite(){ # $1=Anzeigename, $2=Seed-Datei (leer = kein Seed), $3=Testdatei
  echo "--- $1 ---"
  if [ -n "$2" ]; then
    cat "$T/stubs.js" "$T/$2" "$WORK/game.js" "$T/$3" | node || fail=1
  else
    cat "$T/stubs.js" "$WORK/game.js" "$T/$3" | node || fail=1
  fi
}
suite "Kern-Tests"       ""                 "core.test.js"
suite "Daten-Audit"      ""                 "audit.test.js"
suite "Englisch"         ""                 "english.test.js"
suite "Sprachen"         ""                 "sprachen.test.js"
suite "Geometrie"        ""                 "geometrie.test.js"
suite "Literatur & Kunst" ""                "kultur.test.js"
suite "Physik"           ""                 "physik.test.js"
suite "Neue Fächer"      ""                 "neue-faecher.test.js"
suite "Sternchen-Simon"  ""                 "simon.test.js"
suite "Entdeckungen"     ""                 "entdeckungen.test.js"
suite "Migration"        "seed_old_save.js" "migration.test.js"
suite "Adventskalender"  "seed_old_save.js" "advent.test.js"
suite "Hamster"          ""                 "hamster.test.js"
suite "Sokoban"          ""                 "soko.test.js"
suite "Tetris & Schlange" ""                "tetris-snake.test.js"
suite "Arcade (7 neue Spiele)" ""        "arcade.test.js"
suite "Mario"            ""                 "mario.test.js"

if [ "$fail" -eq 0 ]; then echo "ALLES GRÜN ✔"; else echo "ES GIBT FEHLER ✘"; exit 1; fi