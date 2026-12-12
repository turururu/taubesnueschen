let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}
assert(BEST.mathe===2&&BEST.deutsch===1,'alter Stand erhalten');
assert(BEST.englisch===0,'fehlender englisch-Key -> 0');
assert(BEST.portugues===0,'fehlender portugues-Key -> 0');
assert(BEST.francais===0,'fehlender francais-Key -> 0');
assert(BEST.geometrie===0,'fehlender geometrie-Key -> 0');
assert(BEST.literatur===0,'fehlender literatur-Key -> 0');
assert(BEST.kunst===0,'fehlender kunst-Key -> 0');
assert(BEST.physik===0,'fehlender physik-Key -> 0');
assert(BEST.simon===0,'fehlender simon-Key -> 0');
assert(Array.isArray(BEST.geschichten)&&BEST.geschichten[2]===2,'geschichten erhalten');
assert(totalStars()===6,'totalStars mit altem Stand (bekam '+totalStars()+')');
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('m-englisch')>0,'Menue rendert mit altem Stand');
console.log(fails===0?'MIGRATION OK':'FAILURES: '+fails);
process.exit(fails===0?0:1);