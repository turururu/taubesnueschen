let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}

/* --- Level-Daten --- */
assert(SOKO_LEVELS.length===110,'110 Level (bekam '+SOKO_LEVELS.length+')');
SOKO_LEVELS.forEach((rows,i)=>{
  const s=parseSoko(rows);
  assert(s.goals.length>0,'Level '+i+': mindestens ein Ziel');
  assert(s.boxes.length===s.goals.length,'Level '+i+': Kisten = Ziele ('+s.boxes.length+'/'+s.goals.length+')');
  assert(s.px>0&&s.py>0,'Level '+i+': Spieler gefunden');
  assert(s.wall[0].every(c=>c==='#')&&s.wall[s.h-1].every(c=>c==='#'),'Level '+i+': Wand oben und unten');
});

/* --- Sterne-Schwellen --- */
assert(starsFromSoko(0)===0&&starsFromSoko(10)===0,'0-10 Level -> 0 Sterne');
assert(starsFromSoko(11)===1&&starsFromSoko(54)===1,'ab 10 % -> 1 Stern');
assert(starsFromSoko(55)===2&&starsFromSoko(109)===2,'ab der Haelfte -> 2 Sterne');
assert(starsFromSoko(110)===3,'alle 110 -> 3 Sterne');

/* --- Start + Wand --- */
startSoko();
assert(S.screen==='soko'&&S.li===0&&S.phase==='play','Sokoban startet in Level 1');
assert(sokoSolved()===false,'Level 1 am Start nicht geloest');
sokoMove(-1,0); // links ist Wand
assert(S.moves===0&&S.px===1,'Wand blockiert den Spieler');

/* --- Level 1 --- */
sokoMove(1,0);
assert(S.phase==='ok'&&S.moves===1&&S.pushes===1,'Level 1 in einem Zug geloest');
assert(BEST.soko===1,'1 Level geschafft (bekam '+BEST.soko+')');

/* --- Level 2 --- */
sokoNext();
assert(S.li===1&&S.phase==='play','Level 2 startet');
sokoMove(1,0);sokoMove(1,0);sokoMove(0,-1);sokoMove(-1,0);
assert(S.phase==='ok','Level 2 geloest');
assert(BEST.soko===2,'2 Level geschafft');

/* --- Undo in Level 3 --- */
sokoNext();
const before={x:S.px,y:S.py,moves:S.moves};
sokoMove(-1,0);
assert(S.px===before.x-1&&S.moves===1,'Zug ausgefuehrt');
sokoUndo();
assert(S.px===before.x&&S.moves===0,'Undo nimmt den Zug zurueck');

/* --- Level 3 --- */
sokoMove(0,-1);
assert(S.phase==='ok'&&BEST.soko===3,'Level 3 geloest');

/* --- Level 4 (zwei Kisten) --- */
sokoNext();
sokoMove(-1,0);sokoMove(0,-1);sokoMove(0,1);sokoMove(1,0);sokoMove(1,0);sokoMove(0,-1);
assert(S.phase==='ok'&&BEST.soko===4,'Level 4 geloest');

/* --- Level 5 --- */
sokoNext();
sokoMove(-1,0);sokoMove(0,-1);sokoMove(1,0);sokoMove(1,0);sokoMove(1,0);
assert(S.phase==='ok'&&BEST.soko===5,'Level 5 geloest');
assert(starsFromSoko(BEST.soko)===0,'5 Level -> noch 0 Sterne (1 Stern ab 11)');

/* --- Neustart und Weiterkommen --- */
sokoNext();
const lvl=S.li;
sokoMove(0,1);
sokoRestart();
assert(S.li===lvl&&S.moves===0&&S.phase==='play','R setzt das Level zurueck');
S={screen:'menu'};render();
startSoko();
assert(S.li===5,'Spiel startet beim naechsten offenen Level (bekam '+S.li+')');

/* --- Level-Auswahl ohne Loesung --- */
const saved=BEST.soko;
sokoGo(90);
assert(S.li===90&&S.phase==='play'&&S.moves===0,'sokoGo springt zu Level 91, ohne es zu loesen');
assert(BEST.soko===saved,'Springen aendert den Spielstand nicht');
sokoGo(-5);
assert(S.li===0,'sokoGo bleibt im Bereich');
sokoGo(999);
assert(S.li===SOKO_LEVELS.length-1,'sokoGo bleibt beim letzten Level');
sokoGo(saved);
assert(render&&app.innerHTML.indexOf('id="s-pick"')>0,'Level-Auswahl ist sichtbar');

/* --- Start-Level --- */
const keep=BEST.soko;
BEST.soko=999;
startSoko();
assert(S.li===SOKO_LEVELS.length-1,'Start-Level wird auf das letzte Level begrenzt');
BEST.soko=keep;
startSoko();
assert(S.li===keep,'Start-Level kommt aus dem Spielstand');

/* --- Menue --- */
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('id="m-soko"')>0,'Menue zeigt Sokoban-Karte');
assert(maxStars()===137,'maxStars 137 (bekam '+maxStars()+')');

console.log(fails===0?'SOKOBAN TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);
