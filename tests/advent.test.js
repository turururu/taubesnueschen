let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}
const RealDate=globalThis.Date;
function setNow(y,m,d){globalThis.Date=function(){return new RealDate(y,m,d)}}

/* --- ADVENT Daten-Audit --- */
assert(ADVENT.length===24,'ADVENT hat '+ADVENT.length+' Türchen (erwartet 24)');
const frs=new Set();
ADVENT.forEach((t,i)=>{
  assert(t.emoji&&t.frage&&t.fakt&&typeof t.hint==='string','TÜR['+i+'] fehlt Felder');
  assert(!frs.has(t.frage),'TÜR['+i+'] doppelte Frage: '+t.frage);frs.add(t.frage);
  assert(t.options.length===4,'TÜR['+i+'] hat '+t.options.length+' Optionen');
  const dup=t.options.filter((o,j)=>t.options.indexOf(o)!==j);
  assert(dup.length===0,'TÜR['+i+'] doppelte Optionen: '+JSON.stringify(dup));
  assert(t.a>=0&&t.a<4&&t.options[t.a]!==undefined,'TÜR['+i+'] ungueltiger a-Index');
});

/* --- Datumlogik --- */
setNow(2026,10,15); // 15. November
assert(adventOpen()===0,'vor Dezember: 0 Türen offen (bekam '+adventOpen()+')');
setNow(2026,11,1);  // 1. Dezember
assert(adventOpen()===1,'1. Dezember: 1 Tür offen');
setNow(2026,11,12); // 12. Dezember
assert(adventOpen()===12,'12. Dezember: 12 Türen offen');
setNow(2026,11,24); // Heiligabend
assert(adventOpen()===24,'24. Dezember: alle offen');
setNow(2027,0,5);   // Januar danach: Kalender ruht bis zum nächsten Dezember
assert(adventOpen()===0,'im Januar: 0 Türen offen ( Kalender ruht)');
setNow(2026,11,12); // zurück auf "heute" für die restlichen Tests

/* --- Migration: alter Stand ohne Advent --- */
assert(Array.isArray(BEST.advent)&&BEST.advent.length===24,'Migration füllt 24 advent-Felder');
assert(BEST.advent.every(v=>v===-1),'alle Türen unbeantwortet (-1)');
assert(totalStars()===6,'totalStars nach Migration unverändert (bekam '+totalStars()+')');

/* --- Menü-Karte --- */
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('m-advent')>0,'Menü zeigt Adventskalender-Karte');
assert(app.innerHTML.indexOf('Adventskalender')>0,'Menü-Text Adventskalender');
assert(app.innerHTML.indexOf('0 / 24')>0,'Menü-Sterne 0 / 24');

/* --- Advent-Screen (heute: 12.12.) --- */
S={screen:'advent'};render();
assert(app.innerHTML.indexOf('Tür 24')>0,'Screen zeigt alle 24 Türen');
assert(app.innerHTML.indexOf('door-locked')>0,'zukunftige Türen locked');
assert(app.innerHTML.indexOf('door-today')>0,'heutige Tür (12) markiert');
assert(app.innerHTML.indexOf('Heute!')>0,'Heute-Label sichtbar');
assert(app.innerHTML.indexOf('Offen')>0,'offene Türen marked');

/* --- Locked-Klick --- */
adventClick(23); // Tür 24 ist noch zu
assert(S.screen==='advent','locked Tür (24) öffnet nicht');
assert($id('advent-msg').innerHTML.indexOf('24. Dezember')>0,'Locked-Hinweis nennt Datum');

/* --- Tür 12 öffnen + richtig beantworten --- */
adventClick(11);
assert(S.screen==='advent-door'&&S.di===11,'Tür 12 öffnet');
assert(S.opts.options.length===4,'Tür-Opts haben 4 Optionen');
assert(S.opts.options[S.opts.a]===ADVENT[11].options[ADVENT[11].a],'korrekte Antwort nach Shuffle erhalten');
adventAnswer(S.opts.a);
assert(BEST.advent[11]===1,'Tür 12 richtig -> 1 Stern');
assert($id('after').innerHTML.indexOf('Richtig')>0,'Feedback: Richtig');
assert($id('after').innerHTML.indexOf(ADVENT[11].fakt)>0,'Fakt zur Tür angezeigt');
assert(totalStars()===7,'totalStars zählt Adventstern (bekam '+totalStars()+')');
assert($id('starcount').textContent.indexOf('/ 101')>0,'Header zeigt / 101');

/* --- Erneut öffnen: Nur-Lesen-Ansicht --- */
$id('back').onclick();
assert(S.screen==='advent','Zurück-Button funktioniert');
adventClick(11);
assert(app.innerHTML.indexOf('Richtig gelöst')>0,'beantwortete Tür: Nur-Lesen-Ansicht');
assert(app.innerHTML.indexOf('correct')>0,'korrekte Lösung hervorgehoben');

/* --- Tür 1 falsch beantworten --- */
$id('back').onclick();
S={screen:'advent'};render();
adventClick(0);
assert(S.screen==='advent-door'&&S.di===0,'Tür 1 öffnet');
const wrong=(S.opts.a+1)%S.opts.options.length;
adventAnswer(wrong);
assert(BEST.advent[0]===0,'Tür 1 falsch -> 0 Sterne');
assert($id('after').innerHTML.indexOf('Leider falsch')>0,'Feedback: Leider falsch');
assert(totalStars()===7,'falsche Tür zählt nicht als Stern');

/* --- Nur-Lesen nach falscher Antwort --- */
$id('back').onclick();
adventClick(0);
assert(app.innerHTML.indexOf('Geöffnet, aber leider ohne Stern')>0,'Nur-Lesen nach falscher Antwort');

/* --- Mehrfach-Klickschutz --- */
$id('back').onclick();
adventClick(1); // Tür 2 noch offen
const vor=BEST.advent[1];
adventAnswer(S.opts.a);
adventAnswer((S.opts.a+1)%4); // zweiter Klick darf nichts ändern
assert(BEST.advent[1]===1,'zweiter Antwort-Klick ignoriert');

/* --- Start-Screen nennt Adventskalender --- */
S={screen:'start'};render();
assert(app.innerHTML.indexOf('Adventskalender')>0,'Start-Screen nennt Adventskalender');

/* --- Endstand --- */
assert(totalStars()===8,'totalStars am Ende: 8 (bekam '+totalStars()+')');
console.log(fails===0?'ADVENT TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);