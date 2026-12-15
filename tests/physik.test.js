let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}

/* --- Daten-Audit --- */
assert(PHYSIK.length===21,'PHYSIK hat '+PHYSIK.length+' Fragen (erwartet 21)');
const qs=new Set();
PHYSIK.forEach((it,i)=>{
  assert(it.options.length===4,'PHYSIK['+i+'] hat '+it.options.length+' Optionen');
  const dup=it.options.filter((o,j)=>it.options.indexOf(o)!==j);
  assert(dup.length===0,'PHYSIK['+i+'] doppelte Optionen: '+JSON.stringify(dup));
  assert(it.a>=0&&it.a<it.options.length,'PHYSIK['+i+'] ungueltiger a-Index');
  assert(it.options[it.a]!==undefined,'PHYSIK['+i+'] korrekte Antwort fehlt');
  assert(!qs.has(it.q),'PHYSIK['+i+'] doppelte Frage: '+it.q);
  qs.add(it.q);
});

/* --- Runden-Smoke --- */
for(let r=0;r<200;r++){
  const round=buildPhysikRound();
  assert(round.length===10,'Physik-Runde: '+round.length+' Fragen');
  for(const it of round){
    assert(new Set(it.options).size===4,'dups in Physik: '+it.q);
    assert(typeof it.a==='number'&&it.options[it.a]!==undefined,'valid a: '+it.q);
    const orig=PHYSIK.find(e=>e.q===it.q);
    assert(it.options[it.a]===orig.options[orig.a],'korrekte Antwort erhalten bei: '+it.q);
  }
}

/* --- Perfekt-Lauf --- */
startQuiz('Physik',buildPhysikRound(),'physik',null);
for(let q=0;q<S.items.length;q++){answer(S.items[S.i].a);_els['next'].onclick();}
assert(BEST.physik===3,'perfekte Physik-Runde -> 3 Sterne (bekam '+BEST.physik+')');
assert(totalStars()===3,'totalStars zaehlt Physik (bekam '+totalStars()+')');
assert($id('starcount').textContent.indexOf('/ 137')>0,'Sterne-Anzeige / 137');
_els['again'].onclick();
assert(S.label==='Physik'&&S.bestKey==='physik','Nochmal startet Physik neu');

/* --- Menue --- */
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('m-physik')>0,'Menue zeigt Physik-Karte');
assert(app.innerHTML.indexOf('Kräfte, Magnete, Licht und Strom')>0,'Menue-Text Physik');

console.log(fails===0?'PHYSIK TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);