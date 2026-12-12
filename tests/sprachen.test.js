let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}

/* --- PORTUGUES Daten-Audit --- */
assert(PORTUGUES.length===21,'PORTUGUES hat '+PORTUGUES.length+' Fragen (erwartet 21)');
const pqs=new Set();
PORTUGUES.forEach((it,i)=>{
  assert(it.options.length===4,'PORTUGUES['+i+'] hat '+it.options.length+' Optionen');
  const dup=it.options.filter((o,j)=>it.options.indexOf(o)!==j);
  assert(dup.length===0,'PORTUGUES['+i+'] doppelte Optionen: '+JSON.stringify(dup));
  assert(it.a>=0&&it.a<it.options.length,'PORTUGUES['+i+'] ungueltiger a-Index');
  assert(it.options[it.a]!==undefined,'PORTUGUES['+i+'] korrekte Antwort fehlt');
  assert(!pqs.has(it.q),'PORTUGUES['+i+'] doppelte Frage: '+it.q);
  pqs.add(it.q);
});

/* --- FRANCAIS Daten-Audit --- */
assert(FRANCAIS.length===21,'FRANCAIS hat '+FRANCAIS.length+' Fragen (erwartet 21)');
const fqs=new Set();
FRANCAIS.forEach((it,i)=>{
  assert(it.options.length===4,'FRANCAIS['+i+'] hat '+it.options.length+' Optionen');
  const dup=it.options.filter((o,j)=>it.options.indexOf(o)!==j);
  assert(dup.length===0,'FRANCAIS['+i+'] doppelte Optionen: '+JSON.stringify(dup));
  assert(it.a>=0&&it.a<it.options.length,'FRANCAIS['+i+'] ungueltiger a-Index');
  assert(it.options[it.a]!==undefined,'FRANCAIS['+i+'] korrekte Antwort fehlt');
  assert(!fqs.has(it.q),'FRANCAIS['+i+'] doppelte Frage: '+it.q);
  fqs.add(it.q);
});

/* --- Runden-Smoke --- */
[['PT',PORTUGUES,buildPortuguesRound],['FR',FRANCAIS,buildFrancaisRound]].forEach(function(pair){
  const name=pair[0],src=pair[1],build=pair[2];
  for(let r=0;r<200;r++){
    const round=build();
    assert(round.length===10,name+'-Runde: '+round.length+' Fragen');
    for(const it of round){
      assert(new Set(it.options).size===4,name+' duplicates in: '+it.q);
      assert(typeof it.a==='number'&&it.options[it.a]!==undefined,name+' valid a: '+it.q);
      const orig=src.find(e=>e.q===it.q);
      assert(it.options[it.a]===orig.options[orig.a],name+' korrekte Antwort erhalten bei: '+it.q);
    }
  }
});

/* --- Perfekt-Lauf Portugiesisch + Nochmal-Button --- */
startQuiz('Portugiesisch',buildPortuguesRound(),'portugues',null);
for(let q=0;q<S.items.length;q++){answer(S.items[S.i].a);_els['next'].onclick();}
assert(BEST.portugues===3,'perfekte Portugiesisch-Runde -> 3 Sterne (bekam '+BEST.portugues+')');
_els['again'].onclick();
assert(S.label==='Portugiesisch'&&S.bestKey==='portugues','Nochmal startet Portugiesisch neu');

/* --- Perfekt-Lauf Franzoesisch + Nochmal-Button --- */
startQuiz('Französisch',buildFrancaisRound(),'francais',null);
for(let q=0;q<S.items.length;q++){answer(S.items[S.i].a);_els['next'].onclick();}
assert(BEST.francais===3,'perfekte Franzoesisch-Runde -> 3 Sterne (bekam '+BEST.francais+')');
assert(totalStars()===6,'totalStars zaehlt beide Sprachen (bekam '+totalStars()+')');
_els['again'].onclick();
assert(S.label==='Französisch'&&S.bestKey==='francais','Nochmal startet Franzoesisch neu');

/* --- Sterne-Anzeige + Menu --- */
assert($id('starcount').textContent.indexOf('/ 122')>0,'Sterne-Anzeige / 122');
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('m-portugues')>0,'Menue zeigt Portugiesisch-Karte');
assert(app.innerHTML.indexOf('m-francais')>0,'Menue zeigt Franzoesisch-Karte');
assert(app.innerHTML.indexOf('Portugiesisch')>0&&app.innerHTML.indexOf('Französisch')>0,'Menue-Text beide Sprachen');

console.log(fails===0?'SPRACHEN TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);