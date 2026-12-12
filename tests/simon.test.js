let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}

/* --- Sterne-Schwellen --- */
assert(starsFromSimon(0)===0&&starsFromSimon(1)===0,'0-1 Runden -> 0 Sterne');
assert(starsFromSimon(2)===1&&starsFromSimon(3)===1,'2-3 Runden -> 1 Stern');
assert(starsFromSimon(4)===2&&starsFromSimon(5)===2,'4-5 Runden -> 2 Sterne');
assert(starsFromSimon(6)===3&&starsFromSimon(9)===3,'ab 6 Runden -> 3 Sterne');

/* --- Menue --- */
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('m-simon')>0,'Menue zeigt Simon-Karte');
assert(app.innerHTML.indexOf('Sternchen-Reihe')>0,'Menue-Text Simon');
$id('m-simon').onclick();
assert(S.screen==='simon'&&S.phase==='intro','Simon-Karte oeffnet Intro');
assert(app.innerHTML.indexOf('Sternchen-Simon')>0,'Intro zeigt Titel');
assert(BEST.simon===0,'Simon startet mit 0 Sternen');

/* --- Spielstart: Runde 1 mit einem Sternchen --- */
$id('s-start').onclick();
assert(S.phase==='input'&&S.round===1&&S.seq.length===1,'Start -> Runde 1, Reihe laenge 1, Input-Phase');

/* tippe die komplette Reihe – Reihenlaenge fixieren, sonst laest die
   synchrone Stub-Timer die-naechste-Runde waehrend der Schleife nach */
function tapAll(){const n=S.seq.length;for(let k=0;k<n;k++)simonTap(S.seq[k])}

/* --- 0 Sterne: Fehler in Runde 1 --- */
simonTap((S.seq[0]+1)%4);
assert(S.phase==='over','Falscher Tipp -> Spiel vorbei');
assert(BEST.simon===0,'0 Runden -> 0 Sterne');

/* --- 1 Stern: 2 Runden geschafft --- */
$id('again').onclick();
assert(S.phase==='input'&&S.round===1&&S.seq.length===1,'Nochmal -> frisches Spiel');
tapAll();
assert(S.round===2&&S.phase==='input'&&S.seq.length===2,'Runde 2 automatisch gestartet');
tapAll();
simonTap((S.seq[0]+1)%4);
assert(S.phase==='over'&&BEST.simon===1,'2 Runden -> 1 Stern (bekam '+BEST.simon+')');

/* --- 3 Sterne: 6 Runden geschafft --- */
$id('again').onclick();
for(let r=1;r<=6;r++){
  assert(S.phase==='input'&&S.round===r,'Runde '+r+' erreicht (Phase '+S.phase+', Runde '+S.round+')');
  tapAll();
}
assert(S.round===7&&S.seq.length===7,'Nach 6 Runden -> Runde 7 mit 7 Sternchen');
simonTap((S.seq[0]+1)%4);
assert(BEST.simon===3,'6 Runden -> 3 Sterne (bekam '+BEST.simon+')');
assert(totalStars()===3,'totalStars zaehlt Simon (bekam '+totalStars()+')');
assert($id('starcount').textContent.indexOf('/ 122')>0,'Sterne-Anzeige / 122');

/* --- Zurueck zum Menue --- */
$id('menu').onclick();
assert(S.screen==='menu','Ergebnis -> Menue');

console.log(fails===0?'SIMON TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);