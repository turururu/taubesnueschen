let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}

/* --- Quiz: Daten-Audit --- */
assert(HAMSTER.length===21,'21 Hamster-Fragen (bekam '+HAMSTER.length+')');
const qs=new Set();
HAMSTER.forEach((it,i)=>{
  assert(it.options.length===4,'HAMSTER['+i+']: '+it.options.length+' Optionen');
  assert(new Set(it.options).size===4,'HAMSTER['+i+']: doppelte Optionen');
  assert(it.a>=0&&it.a<4,'HAMSTER['+i+']: ungueltiger a-Index');
  assert(!qs.has(it.q),'HAMSTER['+i+']: doppelte Frage: '+it.q);
  qs.add(it.q);
});

/* --- Quiz: Runden + Perfekt-Lauf --- */
for(let r=0;r<100;r++){
  const round=buildHamsterRound();
  assert(round.length===10,'Runde: '+round.length+' Fragen');
  for(const it of round){
    const orig=HAMSTER.find(e=>e.q===it.q);
    assert(it.options[it.a]===orig.options[orig.a],'Antwort bleibt richtig: '+it.q);
  }
}
startQuiz('Hamster',buildHamsterRound(),'hamster',null);
for(let q=0;q<S.items.length;q++){answer(S.items[S.i].a);_els['next'].onclick();}
assert(BEST.hamster===3,'perfekte Runde -> 3 Sterne (bekam '+BEST.hamster+')');
_els['again'].onclick();
assert(S.label==='Hamster'&&S.bestKey==='hamster','Nochmal startet Hamster neu');

/* --- Befehle: reine Logik --- */
const l1=runHamster(HAMSTER_LEVEL[0],['vor','nimm','vor','nimm','vor']);
assert(l1.ok===true,'Level 1 ist loesbar');
assert(l1.got===2&&l1.total===2,'beide Koerner genommen');
const l2=runHamster(HAMSTER_LEVEL[1],['vor','nimm','vor','nimm','links','vor']);
assert(l2.ok===true,'Level 2 ist loesbar');
const l3=runHamster(HAMSTER_LEVEL[2],['vor','nimm','vor','vor','nimm','links','vor','vor','vor']);
assert(l3.ok===true,'Level 3 ist loesbar');
const bad=runHamster(HAMSTER_LEVEL[0],['nimm','vor']);
assert(bad.ok===false&&bad.got===0,'ohne Koerner kein Sieg');
const wall=runHamster(HAMSTER_LEVEL[0],['nimm','nimm','links','links','vor']);
assert(wall.bonk===true,'Wand stoppt den Hamster');

/* --- Befehle: Spielablauf bis 3 Sterne --- */
startHamsterBefehle();
assert(S.screen==='hamster-befehle'&&S.level===0&&S.phase==='plan','Befehlsspiel startet');
['vor','nimm','vor','nimm','vor'].forEach(hbAdd);
assert(S.cmds.length===5,'Befehle landen in der Liste');
hbPlay(); // setTimeout im Stub laeuft synchron -> Lauf ist sofort fertig
assert(S.phase==='ok','Level 1 geschafft');
assert(BEST.hamsterBefehle===1,'1 Stern nach Level 1 (bekam '+BEST.hamsterBefehle+')');
_els['hlvl'].onclick();
assert(S.level===1&&S.phase==='plan'&&S.cmds.length===0,'Naechstes Level startet leer');
['vor','nimm','vor','nimm','links','vor'].forEach(hbAdd);
hbPlay();
assert(S.phase==='ok'&&BEST.hamsterBefehle===2,'Level 2 -> 2 Sterne');
_els['hlvl'].onclick();
['vor','nimm','vor','vor','nimm','links','vor','vor','vor'].forEach(hbAdd);
hbPlay();
assert(S.phase==='ok'&&BEST.hamsterBefehle===3,'Level 3 -> 3 Sterne');
_els['hagain'].onclick();
assert(S.level===0&&S.phase==='plan','Nochmal setzt zurueck auf Level 1');

/* Falscher Lauf: Loeschen und nochmal planen */
['links','links','vor'].forEach(hbAdd);
hbPlay();
assert(S.phase==='fail','falscher Lauf endet mit fail');
_els['hretry'].onclick();
assert(S.phase==='plan'&&S.cmds.length===0,'Nochmal leert die Befehle');

/* --- Sammel-Spiel --- */
assert(starsFromSammel(5)===3&&starsFromSammel(3)===2&&starsFromSammel(1)===1&&starsFromSammel(0)===0,'Sammel-Sterne');
startHamsterSammeln();
assert(S.screen==='hamster-sammeln'&&S.phase==='play'&&S.got===0,'Sammelspiel startet');
assert(S.corn.length===5,'5 Kerne liegen im Feld');
S.hx=S.corn[0][0];S.hy=S.corn[0][1];
sammelMove(0,0);
assert(S.got===1,'Korn wird eingesammelt');
assert(S.hx>=0&&S.hy>=0&&S.hx<SAMMEL_W&&S.hy<SAMMEL_H,'Hamster bleibt im Feld');
/* Katze faengt den Hamster */
S.cat.x=S.hx;S.cat.y=S.hy;S.moves=1;
sammelMove(0,0);
assert(S.phase==='over','Katze auf dem Hamster -> vorbei');

/* --- Menue + Sternesumme --- */
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('id="m-hamster"')>0,'Menue zeigt Hamster-Karte');
assert(app.innerHTML.indexOf('id="m-hamster-befehle"')>0,'Menue zeigt Befehle-Karte');
assert(app.innerHTML.indexOf('id="m-hamster-sammeln"')>0,'Menue zeigt Sammel-Karte');
assert(maxStars()===137,'maxStars 137 (bekam '+maxStars()+')');
assert($id('starcount').textContent.indexOf('/ 137')>0,'Sterne-Anzeige / 137');

console.log(fails===0?'HAMSTER TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);
