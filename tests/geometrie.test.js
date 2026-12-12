let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}

/* --- GEOMETRIE Daten-Audit --- */
assert(GEOMETRIE.length===21,'GEOMETRIE hat '+GEOMETRIE.length+' Fragen (erwartet 21)');
const gqs=new Set();
GEOMETRIE.forEach((it,i)=>{
  assert(it.options.length===4,'GEOMETRIE['+i+'] hat '+it.options.length+' Optionen');
  const dup=it.options.filter((o,j)=>it.options.indexOf(o)!==j);
  assert(dup.length===0,'GEOMETRIE['+i+'] doppelte Optionen: '+JSON.stringify(dup));
  assert(it.a>=0&&it.a<it.options.length,'GEOMETRIE['+i+'] ungueltiger a-Index');
  assert(it.options[it.a]!==undefined,'GEOMETRIE['+i+'] korrekte Antwort fehlt');
  assert(!gqs.has(it.q),'GEOMETRIE['+i+'] doppelte Frage: '+it.q);
  gqs.add(it.q);
});

/* --- Runden-Smoke --- */
for(let r=0;r<200;r++){
  const round=buildGeometrieRound();
  assert(round.length===10,'Geometrie-Runde: '+round.length+' Fragen');
  for(const it of round){
    assert(new Set(it.options).size===4,'duplicates in: '+it.q);
    assert(typeof it.a==='number'&&it.options[it.a]!==undefined,'valid a: '+it.q);
    const orig=GEOMETRIE.find(e=>e.q===it.q);
    assert(it.options[it.a]===orig.options[orig.a],'korrekte Antwort erhalten bei: '+it.q);
  }
}

/* --- Perfekt-Lauf + Nochmal-Button --- */
startQuiz('Geometrie',buildGeometrieRound(),'geometrie',null);
for(let q=0;q<S.items.length;q++){answer(S.items[S.i].a);_els['next'].onclick();}
assert(BEST.geometrie===3,'perfekte Geometrie-Runde -> 3 Sterne (bekam '+BEST.geometrie+')');
assert(totalStars()===3,'totalStars zaehlt Geometrie (bekam '+totalStars()+')');
assert($id('starcount').textContent.indexOf('/ 101')>0,'Sterne-Anzeige / 101');
_els['again'].onclick();
assert(S.label==='Geometrie'&&S.bestKey==='geometrie','Nochmal startet Geometrie neu');

/* --- Menu --- */
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('m-geometrie')>0,'Menue zeigt Geometrie-Karte');
assert(app.innerHTML.indexOf('Formen, Winkel, Körper')>0,'Menue-Text Geometrie');

console.log(fails===0?'GEOMETRIE TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);