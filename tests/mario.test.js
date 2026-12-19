let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}

/* --- 32 Level: 8 Welten mit je 4 Arealen --- */
assert(MARIO_MAX===32,'32 Level (bekam '+MARIO_MAX+')');
assert(MARIO_LEVELS.length===32,'MARIO_LEVELS hat 32 Level');
assert(JSON.stringify(buildMarioLevel(19))===JSON.stringify(buildMarioLevel(19)),'Level 19 ist reproduzierbar');
assert(MARIO_LEVELS[31].width>MARIO_LEVELS[0].width,'spätere Welten sind länger');
assert(marioLabel(1)==='1-1'&&marioLabel(4)==='1-4'&&marioLabel(32)==='8-4','Welt-Namen 1-1 bis 8-4');
assert(marioWorld(5)===2&&marioTheme(5)===0,'Level 5 ist Welt 2-1');

/* --- vier Areale, je 8 Level --- */
assert(MARIO_THEMES.length===4,'4 Areale');
['Wiese','Untergrund','Himmel','Burg'].forEach((name,k)=>{
  assert(MARIO_THEMES[k].name===name,'Areal '+k+' heißt '+name);
  const n=MARIO_LEVELS.filter(L=>L.theme===k).length;
  assert(n===8,'Areal '+name+' hat 8 Level (bekam '+n+')');
});
assert(MARIO_LEVELS.filter(L=>L.area==='Himmel').every(L=>L.foes.length===0),'Himmel hat keine Gegner');
assert(MARIO_THEMES[0].clouds&&MARIO_THEMES[2].clouds,'Wolken über Wiese und Himmel');
assert(!MARIO_THEMES[1].clouds&&!MARIO_THEMES[3].clouds,'keine Wolken im Untergrund und in der Burg');

/* --- Sterne-Schwellen (10 %, Hälfte, alle) --- */
assert(starsFromMario(0)===0&&starsFromMario(3)===0,'0-3 Level -> 0 Sterne');
assert(starsFromMario(4)===1&&starsFromMario(15)===1,'4-15 -> 1 Stern');
assert(starsFromMario(16)===2&&starsFromMario(31)===2,'16-31 -> 2 Sterne');
assert(starsFromMario(32)===3,'alle 32 -> 3 Sterne');

/* --- Aufbau jedes Levels --- */
MARIO_LEVELS.forEach((L,i)=>{
  const n=i+1;
  assert(L.ground.length>1,'Level '+n+': mehrere Böden');
  assert(L.flag.x>L.ground[L.ground.length-1].x,'Level '+n+': Flagge am Ende');
  assert(L.coins.length>=3,'Level '+n+': Münzen vorhanden');
  assert(L.start.x>0&&L.start.y>0,'Level '+n+': Startpunkt');
  for(let k=1;k<L.ground.length;k++){
    const prev=L.ground[k-1],cur=L.ground[k];
    const gap=cur.x-(prev.x+prev.w);
    assert(gap<=2,'Level '+n+': Lücke '+gap+' zu groß');
    assert(prev.y-cur.y<=1,'Level '+n+': Stufe zu hoch');
  }
});

/* --- Blöcke und Röhren --- */
assert(MARIO_LEVELS.every(L=>L.blocks.some(b=>b.type==='m')),'jedes Level hat einen Pilz-Block');
MARIO_LEVELS.forEach((L,i)=>{
  L.blocks.forEach(b=>{
    const gr=L.ground.find(g=>b.x>=g.x&&b.x<g.x+g.w);
    assert(gr,'Level '+(i+1)+': Block steht über einem Boden');
    assert(b.y<=gr.y-4&&b.y>=gr.y-6,'Level '+(i+1)+': Block hängt über dem Boden');
  });
  L.pipes.forEach(p=>{
    const gr=L.ground.find(g=>p.x>=g.x&&p.x+1<g.x+g.w);
    assert(gr,'Level '+(i+1)+': Röhre steht auf einem Boden');
    assert(p.y+p.h===gr.y,'Level '+(i+1)+': Röhre steht auf dem Boden auf');
  });
});
assert(MARIO_LEVELS.some(L=>L.pipes.length>0),'es gibt Röhren');
assert(MARIO_LEVELS.some(L=>L.blocks.some(b=>b.y<L.ground.find(g=>b.x>=g.x&&b.x<g.x+g.w).y-4)),'es gibt Treppen aus Ziegeln');
assert(MARIO_LEVELS.filter(L=>L.castle).length===8,'die 8 Burg-Level haben eine Burg am Ende');
assert(MARIO_LEVELS.every(L=>!L.castle||L.lava),'Burg-Level haben Lava');
assert(MARIO_LEVELS.every(L=>!L.castle||L.theme===3),'nur 8-4-Arten haben eine Burg');
assert(marioRows(true,'stand').length===24&&marioRows(false,'stand').length===16,'große Figur 24 Zeilen, kleine 16');

/* --- Bewegung: beschleunigen, bremsen, rutschen --- */
BEST.mario=0;startMario();marioGo(0);
S.foes=[];S.ml=0;S.mr=1;
for(let i=0;i<24;i++)marioStep(1/60);
assert(Math.abs(S.vx-MARIO_RUN)<1,'Mario wird so schnell wie erlaubt (bekam '+Math.round(S.vx)+')');
const full=S.vx;
S.mr=0;
for(let i=0;i<20;i++)marioStep(1/60);
assert(S.vx===0,'ohne Taste bremst Mario ab');
S.vx=full;S.ml=1;
marioStep(1/60);
assert(S.vx<full-20,'beim Umdrehen rutscht Mario (vx '+Math.round(S.vx)+')');

/* --- Sprung: nach Tempo, kürzer beim Loslassen --- */
S.ml=0;S.mr=0;S.vx=0;S.vy=0;S.onGround=true;S.jumpWant=true;S.jumpHold=true;
marioStep(1/60);
const slowJump=-S.vy;
S.x=MARIO_LEVELS[0].start.x;S.y=MARIO_LEVELS[0].start.y;S.vy=0;S.onGround=true;S.vx=MARIO_RUN;
S.jumpWant=true;S.jumpHold=true;
marioStep(1/60);
assert(-S.vy>slowJump+50,'mit Tempo springt Mario höher');
S.x=MARIO_LEVELS[0].start.x;S.y=MARIO_LEVELS[0].start.y;S.vy=0;S.onGround=true;S.vx=0;
S.jumpWant=true;S.jumpHold=false;
marioStep(1/60);
assert(-S.vy<slowJump*0.75,'Loslassen macht den Sprung kurz');

/* --- Sprungweite reicht für Lücke 2 --- */
const peak=MARIO_JUMP*MARIO_JUMP/(2*MARIO_G);
const air=2*MARIO_JUMP/MARIO_G;
assert(peak>MARIO_T*1.2,'Sprung ist höher als 1 Feld (bekam '+Math.round(peak)+'px)');
assert(air*MARIO_RUN>MARIO_T*3,'Sprung reicht über 2 Felder (bekam '+Math.round(air*MARIO_RUN)+'px)');

/* --- Jede Lücke und jede Stufe ist mit einem Sprung zu schaffen --- */
const V0=MARIO_JUMP+120;                 // schnellster Absprung
const PEAK=V0*V0/(2*MARIO_G);
const AIR=2*V0/MARIO_G;
const REACH=AIR*MARIO_RUN;               // weiteste Sprungweite
MARIO_LEVELS.forEach((L,i)=>{
  for(let k=1;k<L.ground.length;k++){
    const prev=L.ground[k-1],cur=L.ground[k];
    const gap=cur.x-(prev.x+prev.w);
    assert(REACH>gap*MARIO_T+MARIO_PW+10,
      'Level '+(i+1)+': Lücke '+gap+' ist überspringbar (Weite '+Math.round(REACH)+'px)');
    const step=(prev.y-cur.y)*MARIO_T;
    if(step>0)assert(PEAK>step+10,
      'Level '+(i+1)+': Stufe '+step+'px ist überspringbar (Höhe '+Math.round(PEAK)+'px)');
  }
});
assert(REACH>MARIO_T*2+MARIO_PW,'ein Sprung reicht über 2 Felder (bekam '+Math.round(REACH)+'px)');

/* --- Lauf-Test: Mario kommt auf 1-1 vom Start weg --- */
BEST.mario=0;startMario();marioGo(0);
S.foes=[];S.ml=0;S.mr=1;
for(let f=0;f<40;f++)marioStep(1/60);
assert(S.phase==='play'&&S.x>MARIO_LEVELS[0].start.x+90,'Mario läuft los (x='+Math.round(S.x)+')');
assert(S.lives===3,'kein Leben verloren beim Loslaufen');

/* --- Pilz: Block von unten treffen, Pilz macht groß --- */
BEST.mario=0;startMario();marioGo(0);
S.foes=[];
const mb=S.blocks.find(b=>b.type==='m');
S.ml=0;S.mr=0;S.vx=0;
S.x=mb.x*MARIO_T+3;S.y=mb.gy*MARIO_T-MARIO_PH;
S.vy=0;S.onGround=true;S.jumpWant=true;S.jumpHold=true;
for(let i=0;i<40&&!mb.used;i++)marioStep(1/60);
assert(mb.used===true,'der Pilz-Block ist danach leer');
assert(S.items.length===1&&S.items[0].kind==='mush','ein Pilz erscheint');
const mit=S.items[0];
assert(mit.rise<1,'Pilz wächst langsam aus dem Block (nicht sofort voll da)');
for(let i=0;i<90&&mit.rise<1;i++)marioStep(1/60);
assert(mit.rise>=1,'Pilz ist nach der Wachszeit voll da');
assert(Math.abs((mit.y+20)-mit.by*MARIO_T)<0.01,'Pilz steht auf dem Block');
const mx0=mit.x;
for(let i=0;i<30;i++)marioStep(1/60); // 0,5 s laufen
const moved=(mit.x-mx0)/MARIO_T;
assert(moved>0.5&&moved<1.5,'Pilz läuft langsam (~2 Felder/s, bekam '+moved.toFixed(2)+')');
// Mario stellt sich dem Pilz auf dem Boden in den Weg
S.x=mit.x+36;S.y=mb.gy*MARIO_T-MARIO_PH;S.vy=0;S.vx=0;S.ml=0;S.mr=0;
for(let i=0;i<180&&!S.big;i++)marioStep(1/60);
assert(S.big===true,'der Pilz macht Mario groß');
assert(S.phase==='play','Mario lebt nach dem Pilz');

/* --- Blume: als großer Mario gibt der Block eine Blume --- */
marioGo(0);S.foes=[];S.big=true;S.ml=0;S.mr=0;S.vx=0;
const mb2=S.blocks.find(b=>b.type==='m');
S.x=mb2.x*MARIO_T+3;S.y=mb2.gy*MARIO_T-MARIO_BH;
S.vy=0;S.onGround=true;S.jumpWant=true;S.jumpHold=true;
for(let i=0;i<40&&!mb2.used;i++)marioStep(1/60);
assert(mb2.used===true,'der Blume-Block ist danach leer');
assert(S.items.length===1&&S.items[0].kind==='flower','eine Blume erscheint');
const flw=S.items[0];
assert(flw.rise<1,'Blume wächst langsam aus dem Block');
for(let i=0;i<90&&flw.rise<1;i++)marioStep(1/60);
assert(flw.rise>=1,'Blume ist nach der Wachszeit voll da');
// Mario stellt sich auf den Block zur Blume
S.x=flw.x;S.y=flw.by*MARIO_T-MARIO_BH;S.vy=0;S.vx=0;S.ml=0;S.mr=0;
for(let i=0;i<60&&!S.fire;i++)marioStep(1/60);
assert(S.fire===true,'die Blume gibt Feuer');
// Für die Feuerkugel-Tests zurück auf den Boden stellen
S.x=mb2.x*MARIO_T+3;S.y=mb2.gy*MARIO_T-MARIO_BH;S.vy=0;S.vx=0;S.onGround=true;

/* --- Feuerkugel besiegt einen Gumba --- */
S.foes=[{kind:'goomba',x:S.x/MARIO_T+1.4,y:S.blocks[0].gy,from:0,to:999,dir:1}];
S.facing=1;S.vx=0;
marioFire();
assert(S.shots.length===1,'Feuerkugel kommt raus');
for(let i=0;i<40&&S.foes.length;i++)marioStep(1/60);
assert(S.foes.length===0,'Feuerkugel besiegt den Gumba');

/* --- großer Mario zerbricht einen Ziegel --- */
const lb=MARIO_LEVELS.find(L=>L.blocks.some(b=>b.type==='b'));
marioGo(lb.n-1);
const bb=S.blocks.find(b=>b.type==='b');
S.big=true;S.fire=false;S.ml=0;S.mr=0;S.vx=0;S.foes=[];
S.x=bb.x*MARIO_T+3;S.y=bb.gy*MARIO_T-MARIO_BH;
S.vy=0;S.onGround=true;S.jumpWant=true;S.jumpHold=true;
const nrect=S.rects.length;
for(let i=0;i<50&&!bb.used;i++)marioStep(1/60);
assert(bb.used===true,'großer Mario zerbricht den Ziegel');
assert(S.rects.length===nrect-1,'der Ziegel ist aus dem Weg');

/* --- Schildkröte: Panzer und Anstoßen --- */
const lk=MARIO_LEVELS.find(L=>L.foes.some(f=>f.kind==='koopa'));
marioGo(lk.n-1);
const k=S.foes.find(f=>f.kind==='koopa');
S.foes=[k];S.items=[];S.big=false;S.fire=false;S.hurt=0;S.ml=0;S.mr=0;S.vx=0;
S.x=k.x*MARIO_T+2;S.y=(k.y-1)*MARIO_T-22;S.vy=260;S.onGround=false;
marioStep(1/60);
assert(S.foes[0]&&S.foes[0].shell===true,'Sprung auf die Schildkröte macht einen Panzer');
const sh=S.foes[0];
S.vy=0;S.vx=0;S.x=sh.x*MARIO_T-12;S.y=(sh.y-1)*MARIO_T+10;S.onGround=true;
marioStep(1/60);
assert(S.foes[0]&&S.foes[0].slide===true,'Anstoßen schiebt den Panzer los');
assert(Math.abs(S.foes[0].vx)<=10,'der Panzer rast nicht (vx '+S.foes[0].vx+')');
const sx0=S.foes[0].x;
marioStep(1/60);
assert(Math.abs(S.foes[0].x-sx0)<0.25,'der Panzer springt nicht ('+Math.abs(S.foes[0].x-sx0).toFixed(2)+' Felder pro Bild)');

/* --- Treffer: großer Mario wird klein, kleiner Mario verliert ein Leben --- */
marioGo(0);S.big=true;S.fire=true;S.hurt=0;
marioHurt();
assert(S.big===false&&S.fire===false,'Treffer macht den großen Mario klein');
assert(S.phase==='play','er lebt nach dem Treffer weiter');
const lives=S.lives;
S.hurt=0;marioHurt();
assert(S.lives===lives-1,'der kleine Mario verliert ein Leben');
assert(S.x===MARIO_LEVELS[0].start.x,'danach startet das Level neu');

/* --- Zeit läuft ab --- */
marioGo(0);S.foes=[];S.time=0.01;S.lives=3;
marioStep(1/60);
assert(S.time>=MARIO_TIME-1,'abgelaufene Zeit startet neu und setzt die Uhr');

/* --- Start-Level --- */
BEST.mario=0;startMario();
assert(S.screen==='mario'&&S.li===0&&S.phase==='play','Mario startet in Welt 1-1');
assert(S.lives===3&&S.score===0,'drei Leben und null Punkte am Start');
BEST.mario=999;startMario();
assert(S.li===31,'Start-Level wird auf das letzte Level begrenzt');
BEST.mario=0;

/* --- Level-Auswahl ohne Lösen --- */
S={screen:'mario',li:0,cleared:0,phase:'play',got:0,camX:0,ml:0,mr:0};
S.x=MARIO_LEVELS[0].start.x;S.y=MARIO_LEVELS[0].start.y;S.coins=[];S.foes=[];
marioGo(30);
assert(S.li===30&&S.phase==='play','marioGo springt zu Welt 8-3');
assert(BEST.mario===0,'Springen ändert den Spielstand nicht');

/* --- Menü --- */
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('id="m-mario"')>0,'Menü zeigt Mario-Karte');
assert(app.innerHTML.indexOf('32 Level in 8 Welten')>0,'Menükarte nennt 32 Level');
assert(maxStars()===137,'maxStars 137 (bekam '+maxStars()+')');

/* --- Modern-Modus (eingebettetes Infinite Mario per iframe) --- */
startMario();
assert(S.mode==='classic','Mario startet im Klassik-Modus');
marioSetMode('modern');
assert(S.mode==='modern'&&S.phase==='modern','Modern-Modus aktiv');
assert(app.innerHTML.indexOf('modern-mario/index.html')>0,'Modern-Modus lädt das eingebettete Spiel (iframe)');
assert(app.innerHTML.indexOf('id="mm-classic"')>0,'Modern-Modus zeigt Umschalter zurück zu Klassik');
marioSetMode('classic');
assert(S.mode==='classic'&&S.phase==='play','zurück im Klassik-Modus');
assert(app.innerHTML.indexOf('id="mario-canvas"')>0,'Klassik zeigt wieder die eigene Canvas');
{ /* Modern-Code (vendored) behält Röhren-Bonus + Kamera-Lock + ?-Block 18 */
  let code = '';
  try { code = require('fs').readFileSync(process.cwd() + '/modern-mario/code/levelState.js', 'utf8'); } catch(e) {}
  assert(code.indexOf('Mario.LevelState.prototype.EnterBonus') > 0, 'Modern: EnterBonus vorhanden (Röhren-Bonus)');
  assert(code.indexOf('Mario.LevelState.prototype.PipeBelow') > 0, 'Modern: PipeBelow vorhanden');
  assert(code.indexOf('LockedCameraX') > 0, 'Modern: SMB1-Kamera-Lock vorhanden');
  assert(code.indexOf('bonus.SetBlock(22, 10, 18)') > 0, 'Modern: Bonus-?-Block ist Tile 18 (nicht Kanonen-Tile 14)');
  let kb = '';
  try { kb = require('fs').readFileSync(process.cwd() + '/modern-mario/Enjine/keyboardInput.js', 'utf8'); } catch(e) {}
  assert(kb.indexOf('Enter: 13') > 0, 'Modern: Enter-Taste (13) definiert');
  assert(kb.indexOf('13: 83') > 0, 'Modern: Enter gilt wie S (Alias 13->83)');
  assert(kb.indexOf('CodeForEvent') > 0 && kb.indexOf('SetKey') > 0, 'Modern: code/key-basierte Eingabe mit SetKey');
  assert(kb.indexOf('ClearAll') > 0 && kb.indexOf('visibilitychange') > 0, 'Modern: Stuck-Key-Schutz (Blur/Visibility)');
  let idx = '';
  try { idx = require('fs').readFileSync(process.cwd() + '/index.html', 'utf8'); } catch(e) {}
  assert(idx.indexOf('id="modern-frame"') > 0, 'Modern: iframe hat id zum Fokussieren/Weiterleiten');
  assert(idx.indexOf('marioModernSet') > 0 && idx.indexOf('taubes-modern-key') > 0, 'Modern: Parent leitet Tasten ins iframe weiter');
}

console.log(fails===0?'MARIO TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);
