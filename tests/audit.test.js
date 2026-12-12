let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}
DEUTSCH.forEach((it,i)=>{
  const dup=it.options.filter((o,j)=>it.options.indexOf(o)!==j);
  if(dup.length)assert(false,'DEUTSCH['+i+'] doppelte Optionen: '+JSON.stringify(dup)+' | '+it.q);
  assert(it.options[it.a]!==undefined,'DEUTSCH['+i+'] ungueltiger a-Index');
});
GESCH.forEach((g,i)=>g.fragen.forEach((f,j)=>{
  const dup=f.options.filter((o,k)=>f.options.indexOf(o)!==k);
  if(dup.length)assert(false,'GESCH['+i+']['+j+'] doppelte Optionen: '+JSON.stringify(dup)+' | '+f.q);
}));
for(let r=0;r<500;r++){
  DEUTSCH.forEach((it,i)=>{
    const s=shuffleOpts(it);
    if(s.options[s.a]!==it.options[it.a])assert(false,'shuffle falsch bei DEUTSCH['+i+']');
    if(new Set(s.options).size!==s.options.length)assert(false,'shuffle liefert Duplikate bei DEUTSCH['+i+']');
  });
}
console.log(fails===0?'DATA OK':('PROBLEME: '+fails));
process.exit(fails?1:0);
