let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}

const FAECHER=[
 {name:'Biologie',label:'Biologie',arr:BIOLOGIE,key:'biologie',build:buildBiologieRound,menu:'m-biologie',text:'Tiere, Pflanzen und die Natur'},
 {name:'Chemie',label:'Chemie',arr:CHEMIE,key:'chemie',build:buildChemieRound,menu:'m-chemie',text:'Stoffe, Mischungen und kleine Versuche'},
 {name:'Geographie',label:'Geographie',arr:GEOGRAPHIE,key:'geographie',build:buildGeographieRound,menu:'m-geographie',text:'Kontinente, Meere, Flüsse und Länder'},
 {name:'Gesundheit',label:'Körper & Gesundheit',arr:GESUNDHEIT,key:'gesundheit',build:buildGesundheitRound,menu:'m-gesundheit',text:'Unser Körper, Sinne und gesunde Gewohnheiten'},
 {name:'Informatik',label:'Informatik',arr:INFORMATIK,key:'informatik',build:buildInformatikRound,menu:'m-informatik',text:'Computer, Programme und Internet'},
 {name:'Geschichte',label:'Geschichte',arr:GESCHICHTE,key:'geschichte',build:buildGeschichteRound,menu:'m-geschichte',text:'Ritter, Pyramiden und große Entdecker'},
 {name:'Philosophie',label:'Philosophie & Psychologie',arr:PHILOSOPHIE,key:'philosophie',build:buildPhilosophieRound,menu:'m-philosophie',text:'Gefühle, Denken und die Menschen'}
];

for(const f of FAECHER){
  /* --- Daten-Audit --- */
  assert(f.arr.length===21,f.name+': '+f.arr.length+' Fragen (erwartet 21)');
  const qs=new Set();
  f.arr.forEach((it,i)=>{
    assert(it.options.length===4,f.name+'['+i+']: '+it.options.length+' Optionen');
    const dup=it.options.filter((o,j)=>it.options.indexOf(o)!==j);
    assert(dup.length===0,f.name+'['+i+']: doppelte Optionen: '+JSON.stringify(dup));
    assert(it.a>=0&&it.a<it.options.length,f.name+'['+i+']: ungueltiger a-Index');
    assert(it.options[it.a]!==undefined,f.name+'['+i+']: korrekte Antwort fehlt');
    assert(!qs.has(it.q),f.name+'['+i+']: doppelte Frage: '+it.q);
    qs.add(it.q);
  });

  /* --- Runden-Smoke --- */
  for(let r=0;r<100;r++){
    const round=f.build();
    assert(round.length===10,f.name+'-Runde: '+round.length+' Fragen');
    for(const it of round){
      assert(new Set(it.options).size===4,'dups in '+f.name+': '+it.q);
      assert(typeof it.a==='number'&&it.options[it.a]!==undefined,'valid a: '+it.q);
      const orig=f.arr.find(e=>e.q===it.q);
      assert(it.options[it.a]===orig.options[orig.a],'korrekte Antwort erhalten bei: '+it.q);
    }
  }

  /* --- Perfekt-Lauf + Nochmal --- */
  startQuiz(f.label,f.build(),f.key,null);
  for(let q=0;q<S.items.length;q++){answer(S.items[S.i].a);_els['next'].onclick();}
  assert(BEST[f.key]===3,f.name+' perfekt -> 3 Sterne (bekam '+BEST[f.key]+')');
  _els['again'].onclick();
  assert(S.label===f.label&&S.bestKey===f.key,'Nochmal startet '+f.name+' neu');

  /* --- Menue --- */
  S={screen:'menu'};render();
  assert(app.innerHTML.indexOf(f.menu)>0,'Menue zeigt '+f.name+'-Karte');
  assert(app.innerHTML.indexOf(f.text)>0,'Menue-Text '+f.name);
}

assert(totalStars()===21,'totalStars zaehlt alle 7 neuen Faechar (bekam '+totalStars()+')');
assert($id('starcount').textContent.indexOf('/ 122')>0,'Sterne-Anzeige / 122');

console.log(fails===0?'NEUE FAECHER TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);