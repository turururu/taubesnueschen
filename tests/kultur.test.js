let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}

function audit(name,arr){
  assert(arr.length===21,name+' hat '+arr.length+' Fragen (erwartet 21)');
  const qs=new Set();
  arr.forEach((it,i)=>{
    assert(it.options.length===4,name+'['+i+'] hat '+it.options.length+' Optionen');
    const dup=it.options.filter((o,j)=>it.options.indexOf(o)!==j);
    assert(dup.length===0,name+'['+i+'] doppelte Optionen: '+JSON.stringify(dup));
    assert(it.a>=0&&it.a<it.options.length,name+'['+i+'] ungueltiger a-Index');
    assert(it.options[it.a]!==undefined,name+'['+i+'] korrekte Antwort fehlt');
    assert(!qs.has(it.q),name+'['+i+'] doppelte Frage: '+it.q);
    qs.add(it.q);
  });
}
audit('LITERATUR',LITERATUR);
audit('KUNST',KUNST);

/* --- Runden-Smoke --- */
for(let r=0;r<200;r++){
  const pairs=[['Literatur',buildLiteraturRound,LITERATUR],['Kunst',buildKunstRound,KUNST]];
  for(const pair of pairs){
    const name=pair[0],round=pair[1](),src=pair[2];
    assert(round.length===10,name+'-Runde: '+round.length+' Fragen');
    for(const it of round){
      assert(new Set(it.options).size===4,'dups in '+name+': '+it.q);
      assert(typeof it.a==='number'&&it.options[it.a]!==undefined,'valid a: '+it.q);
      const orig=src.find(e=>e.q===it.q);
      assert(it.options[it.a]===orig.options[orig.a],'korrekte Antwort erhalten bei: '+it.q);
    }
  }
}

/* --- Perfekt-Lauf Literatur --- */
startQuiz('Deutsche Literatur',buildLiteraturRound(),'literatur',null);
for(let q=0;q<S.items.length;q++){answer(S.items[S.i].a);_els['next'].onclick();}
assert(BEST.literatur===3,'perfekte Literatur-Runde -> 3 Sterne (bekam '+BEST.literatur+')');
_els['again'].onclick();
assert(S.label==='Deutsche Literatur'&&S.bestKey==='literatur','Nochmal startet Literatur neu');

/* --- Perfekt-Lauf Kunst --- */
startQuiz('Kunst & Kultur',buildKunstRound(),'kunst',null);
for(let q=0;q<S.items.length;q++){answer(S.items[S.i].a);_els['next'].onclick();}
assert(BEST.kunst===3,'perfekte Kunst-Runde -> 3 Sterne (bekam '+BEST.kunst+')');
assert(totalStars()===6,'totalStars zaehlt Literatur + Kunst (bekam '+totalStars()+')');
assert($id('starcount').textContent.indexOf('/ 101')>0,'Sterne-Anzeige / 101');
_els['again'].onclick();
assert(S.label==='Kunst & Kultur'&&S.bestKey==='kunst','Nochmal startet Kunst neu');

/* --- Menu --- */
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('m-literatur')>0,'Menue zeigt Literatur-Karte');
assert(app.innerHTML.indexOf('m-kunst')>0,'Menue zeigt Kunst-Karte');
assert(app.innerHTML.indexOf('Brüdern Grimm bis Michael Ende')>0,'Menue-Text Literatur');
assert(app.innerHTML.indexOf('Maler, Musik, Schlösser')>0,'Menue-Text Kunst');

console.log(fails===0?'KULTUR TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);