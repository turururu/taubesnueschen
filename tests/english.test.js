let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}

/* --- ENGLISCH Daten-Audit --- */
assert(ENGLISCH.length===21,'ENGLISCH hat '+ENGLISCH.length+' Fragen (erwartet 21)');
const qs=new Set();
ENGLISCH.forEach((it,i)=>{
  assert(it.options.length===4,'ENGLISCH['+i+']hat '+it.options.length+' Optionen');
  const dup=it.options.filter((o,j)=>it.options.indexOf(o)!==j);
  assert(dup.length===0,'ENGLISCH['+i+']doppelte Optionen: '+JSON.stringify(dup));
  assert(it.a>=0&&it.a<it.options.length,'ENGLISCH['+i+']ungueltiger a-Index');
  assert(it.options[it.a]!==undefined,'ENGLISCH['+i+']korrekte Antwort fehlt');
  assert(!qs.has(it.q),'ENGLISCH['+i+']doppelte Frage: '+it.q);
  qs.add(it.q);
});

/* --- Runden-Smoke --- */
for(let r=0;r<300;r++){
  const round=buildEnglischRound();
  assert(round.length===10,'Englisch-Runde: '+round.length+' Fragen');
  for(const it of round){
    assert(it.options.length===4,'opts');
    assert(new Set(it.options).size===4,'duplicates in: '+it.q);
    assert(typeof it.a==='number'&&it.options[it.a]!==undefined,'valid a: '+it.q);
    const orig=ENGLISCH.find(e=>e.q===it.q);
    assert(it.options[it.a]===orig.options[orig.a],'korrekte Antwort erhalten bei: '+it.q);
  }
}

/* ---kompletter Perfekt-Lauf--- */
startQuiz('Englisch',buildEnglischRound(),'englisch',null);
for(let q=0;q<S.items.length;q++){answer(S.items[S.i].a);_els['next'].onclick();}
assert(BEST.englisch===3,'perfekte Englisch-Runde -> 3 Sterne (bekam '+BEST.englisch+')');
assert(totalStars()===3,'totalStars zaehlt Englisch (bekam '+totalStars()+')');
assert($id('starcount').textContent.indexOf('/ 101')>0,'Sterne-Anzeige / 101');

/* --- Nochmal-Button fuer Englisch --- */
_els['again'].onclick();
assert(S.label==='Englisch'&&S.bestKey==='englisch','Nochmal startet Englisch neu');

/* --- Menu rendert mit BEST.englisch --- */
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('m-englisch')>0,'Menue zeigt Englisch-Karte');
assert(app.innerHTML.indexOf('Englisch')>0,'Menue-Text Englisch');

console.log(fails===0?'ENGLISH TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);