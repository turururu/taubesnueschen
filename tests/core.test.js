let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}
for(const d of ['leicht','mittel','schwer']){
  for(let r=0;r<300;r++){
    const it=makeMath(d);
    assert(it.options.length===4,'4 options '+d);
    assert(new Set(it.options).size===4,'unique '+d+': '+it.q);
    assert(it.options[it.a]!==undefined,'correct idx '+d);
    assert(it.options.every(o=>o>=0&&Number.isInteger(o)),'non-neg int '+it.q);
    const m=it.q.match(/^(\d+)\s*([+−×:])\s*(\d+)(?:\s*([+−×:])\s*(\d+))? = \?$/);
    assert(m,'parse: '+it.q);
    if(m){
      const a=+m[1],b=+m[3];let exp;
      if(m[4]){const c=+m[5];exp=m[2]==='×'?a*b+c:a+b+c}
      else switch(m[2]){case '+':exp=a+b;break;case '−':exp=a-b;break;case '×':exp=a*b;break;case ':':exp=a/b;break}
      assert(exp===it.options[it.a],'calc '+it.q+' -> '+it.options[it.a]+' (want '+exp+')');
    }
  }
}
for(let r=0;r<50;r++){
  const round=buildDeutschRound();
  assert(round.length===10,'10 deutsch questions');
  for(const it of round){assert(it.options.length===4,'4 opts');assert(typeof it.a==='number'&&it.options[it.a]!==undefined,'valid a')}
}
for(let i=0;i<3;i++){
  const round=buildStoryRound(i);
  assert(round.length===3,'3 story questions');
  for(const it of round)assert(it.options.length===3&&it.options[it.a]!==undefined,'story opts valid');
}
startQuiz('Mathe',buildMathRound('leicht'),'mathe',null);
for(let q=0;q<10;q++){answer(S.items[S.i].a);_els['next'].onclick();}
assert(BEST.mathe===3,'perfect round -> 3 stars (got '+BEST.mathe+')');
startQuiz('Deutsch',buildDeutschRound(),'deutsch',null);
for(let q=0;q<10;q++){answer((S.items[S.i].a+1)%4);_els['next'].onclick();}
assert(BEST.deutsch===0,'all wrong -> 0 stars kept');
startQuiz('Lesen: Test',buildStoryRound(0),null,0,'geschichten');
for(let q=0;q<3;q++){answer(S.items[S.i].a);_els['next'].onclick();}
assert(BEST.geschichten[0]===3,'story perfect -> 3 stars');
assert(starsFrom(10,10)===3&&starsFrom(9,10)===3&&starsFrom(6,10)===2&&starsFrom(3,10)===1&&starsFrom(2,10)===0,'quiz star thresholds');
assert(starsFrom(3,3)===3&&starsFrom(2,3)===2&&starsFrom(1,3)===1&&starsFrom(0,3)===0,'story star thresholds');
const src={q:'x',options:['a','b','c','d'],a:2,hint:''};
for(let r=0;r<200;r++){const s=shuffleOpts(src);assert(s.options[s.a]==='c','shuffle keeps answer correct');assert(s.options.length===4,'shuffle length')}
// v7: Titel-Klick ("TaubesNüsschen") zurück zum Anfang (Menü)
assert(typeof _els['htitle'].onclick==='function','htitle onclick registriert');
startQuiz('Mathe',buildMathRound('leicht'),'mathe',null);
assert(S.screen==='quiz','Quiz gestartet');
_els['htitle'].onclick();
assert(S.screen==='menu','Titel-Klick aus dem Quiz -> Menü');
S={screen:'start'};_els['htitle'].onclick();
assert(S.screen==='start','Titel-Klick im Start bleibt im Start');
S={screen:'menu'};_els['htitle'].onclick();
assert(S.screen==='menu','Titel-Klick im Menü bleibt im Menü');
console.log(fails===0?'ALL TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);
