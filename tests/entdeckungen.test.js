let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}

/* --- ENTDECKUNGEN Daten-Audit --- */
assert(ENTDECKUNGEN.length===19,'ENTDECKUNGEN hat '+ENTDECKUNGEN.length+' Themen (erwartet 19)');
const titles=new Set();
ENTDECKUNGEN.forEach((t,i)=>{
  assert(t.titel&&t.emoji&&t.text,'THEMA['+i+'] fehlt Felder');
  assert(!titles.has(t.titel),'THEMA['+i+'] doppelter Titel: '+t.titel);
  titles.add(t.titel);
  assert(Array.isArray(t.fragen)&&t.fragen.length===2,'THEMA['+i+'] hat '+t.fragen.length+' Fragen (erwartet 2)');
  t.fragen.forEach((f,j)=>{
    assert(f.options.length===4,'THEMA['+i+'] F'+j+' hat '+f.options.length+' Optionen');
    const dup=f.options.filter((o,k)=>f.options.indexOf(o)!==k);
    assert(dup.length===0,'THEMA['+i+'] F'+j+' doppelte Optionen: '+JSON.stringify(dup));
    assert(f.a>=0&&f.a<f.options.length,'THEMA['+i+'] F'+j+' ungueltiger a-Index');
    assert(f.options[f.a]!==undefined,'THEMA['+i+'] F'+j+' korrekt Antwort fehlt');
    assert(typeof f.q==='string'&&f.q.length>0,'THEMA['+i+'] F'+j+' q fehlt');
    assert(typeof f.hint==='string','THEMA['+i+'] F'+j+' hint fehlt');
  });
});

/* --- Sterne-Logik --- */
assert(starsFrom(2,2)===2&&starsFrom(1,2)===1&&starsFrom(0,2)===0,'starsFrom fuer 2 Fragen');
assert(starsFrom(3,3)===3&&starsFrom(0,3)===0,'starsFrom fuer 3 Fragen');
assert(starsFrom(9,10)===3&&starsFrom(5,10)===1&&starsFrom(2,10)===0,'starsFrom fuer 10 Fragen');
assert(starStr(2,2)==='⭐⭐'&&starStr(1,2)==='⭐☆'&&starStr(0,2)==='☆☆','starStr max 2');
assert(starStr(3)==='⭐⭐⭐'&&starStr(1)==='⭐☆☆','starStr default 3');

/* --- Runden-Smoke: alle 19 Themen --- */
for(let i=0;i<ENTDECKUNGEN.length;i++){
  for(let r=0;r<20;r++){
    const round=buildTopicRound(i);
    assert(round.length===2,'Thema '+i+': Runde hat '+round.length);
    for(const it of round){
      assert(it.options.length===4,'opts Thema '+i);
      assert(new Set(it.options).size===4,'dups in Thema '+i+': '+it.q);
      const orig=ENTDECKUNGEN[i].fragen.find(f=>f.q===it.q);
      assert(orig,'Frage verloren: '+it.q);
      assert(it.options[it.a]===orig.options[orig.a],'korrekte Antwort erhalten bei: '+it.q);
    }
  }
}

/* --- Perfekt-Lauf Thema 0 --- */
startQuiz('Entdecken: '+ENTDECKUNGEN[0].titel,buildTopicRound(0),null,0,'entdeckungen');
assert(S.arrKey==='entdeckungen'&&S.storyIdx===0,'startQuiz set arrKey/storyIdx');
answer(S.items[S.i].a);_els['next'].onclick();
answer(S.items[S.i].a);_els['next'].onclick();
assert(BEST.entdeckungen[0]===2,'perfekte Thema-Runde -> 2 Sterne (bekam '+BEST.entdeckungen[0]+')');
assert(totalStars()===2,'totalStars zaehlt Entdeckungen (bekam '+totalStars()+')');
assert($id('starcount').textContent.indexOf('/ 122')>0,'Sterne-Anzeige / 122');

/* --- Nochmal-Button fuer Entdecken --- */
_els['again'].onclick();
assert(S.label.indexOf('Entdecken')===0&&S.arrKey==='entdeckungen'&&S.storyIdx===0,'Nochmal startet Thema neu');
assert(S.items.length===2,'Nochmal-Runde hat 2 Fragen');

/* --- Teilweise Runde: bestes Ergebnis bleibt --- */
startQuiz('Entdecken: '+ENTDECKUNGEN[1].titel,buildTopicRound(1),null,1,'entdeckungen');
answer((S.items[0].a+1)%S.items[0].options.length);_els['next'].onclick(); // falsch
answer(S.items[1].a);_els['next'].onclick(); // richtig
assert(BEST.entdeckungen[1]===1,'1 von 2 -> 1 Stern (bekam '+BEST.entdeckungen[1]+')');
assert(BEST.entdeckungen[0]===2,'bester Wert bleibt erhalten');

/* --- Menu rendert Entdeckungen-Karte --- */
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('m-entdecken')>0,'Menue zeigt Entdeckungen-Karte');
assert(app.innerHTML.indexOf('Mathe-Entdeckungen')>0,'Menue-Text Mathe-Entdeckungen');
assert(app.innerHTML.indexOf('0 / 38')===-1||app.innerHTML.indexOf('3 / 38')>0,'Menue-Sterne: '+((app.innerHTML.match(/\d+ \/ 38/)||['?'])[0]));

/* --- Entdecken-Screen + readTopic rendern --- */
S={screen:'entdecken'};render();
assert(app.innerHTML.indexOf('Thema 19 von 19')>0,'Entdecken-Screen listet 19 Themen');
readTopic(5);
assert($id('q').onclick!=null,'readTopic setzt Quiz-Button');
$id('q').onclick();
assert(S.label==='Entdecken: Klammern – Wer zuerst?'&&S.arrKey==='entdeckungen','readTopic startet Thema 6');

/* --- Geschichten-Regression (arrKey-Mechik) --- */
startQuiz('Lesen: '+GESCH[0].titel,buildStoryRound(0),null,0,'geschichten');
for(let q=0;q<3;q++){answer(S.items[S.i].a);_els['next'].onclick();}
assert(BEST.geschichten[0]===3,'perfekte Geschichte -> 3 Sterne (bekam '+BEST.geschichten[0]+')');

/* --- v9: animierte Erklaerbilder (VIS) --- */
assert(VIS.length===ENTDECKUNGEN.length,'VIS hat '+VIS.length+' Bilder (erwartet 19)');
VIS.forEach((v,i)=>{
  assert(typeof v==='string'&&v.length>300,'VIS['+i+'] zu kurz');
  const open=(v.match(/<svg/g)||[]).length,close=(v.match(/<\/svg>/g)||[]).length;
  assert(open===1&&close===1,'VIS['+i+'] svg nicht eindeutig');
  assert(v.indexOf('<svg')<v.indexOf('</svg>'),'VIS['+i+'] svg-Reihenfolge');
});
for(let i=0;i<ENTDECKUNGEN.length;i++){
  readTopic(i);
  assert(app.innerHTML.indexOf('topic-visual')>0,'readTopic('+i+') zeigt Bild');
  assert(app.innerHTML.indexOf(VIS[i])>0,'readTopic('+i+') bettet VIS['+i+'] ein');
}

console.log(fails===0?'ENTDECKUNGEN TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);