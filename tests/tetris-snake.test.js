let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}
function tetFilled(){return S.board.reduce((a,row)=>a+row.filter(v=>v!==0).length,0)}
function tetCells(mat){return mat.reduce((a,row)=>a+row.reduce((b,v)=>b+(v?1:0),0),0)}

/* --- Tetris: Start, Kollision, Drehen, Fallenlassen, Linien --- */
startTetris();
assert(S.screen==='tetris'&&S.phase==='play','Tetris startet');
assert(S.board.length===20&&S.board[0].length===10,'Spielfeld ist 20×10');
assert(tetCells(S.mat)===4,'Startstein hat 4 Felder');
assert(S.next>=0&&S.next<=6,'Nächster Stein ist gesetzt');
assert(tetCollides(S.board,S.mat,S.x,TET_H)===true,'Stein kollidiert unter dem Boden');
assert(tetCollides(S.board,S.mat,-1,S.y)===true,'Stein kollidiert an der linken Wand');
const t0=S.x;
S.x=0;tetMove(-1);
assert(S.x===0,'Stein bleibt an der linken Wand');
S.x=t0;
const tBefore=JSON.stringify(S.mat);
for(let i=0;i<4;i++)S.mat=tetRotate(S.mat);
assert(JSON.stringify(S.mat)===tBefore,'4× drehen = Originalform (T/I)');
const xBefore=S.x;
tetHardDrop();
assert(tetFilled()===4,'Stein landet und wird eingebaut (4 Felder)');
assert(S.score>0,'Fallenlassen gibt Punkte');
assert(S.phase==='play','danach neuer Stein im Spiel');

/* Zeile löschen + Levelaufstieg */
startTetris();
for(let x=0;x<TET_W;x++)S.board[19][x]=1;
S.board[19][9]=0;
S.mat=tetRotate(TET_SHAPES[0]); // I senkrecht: 1 Spalte
S.x=7;S.y=0; /* gefüllte Spalte landet auf x=9 */
tetHardDrop();
assert(S.lines===1,'komplette unterste Reihe wird gelöscht');
assert(S.score>=100,'Reihe gibt Punkte');
S.lines=9;
S.board=tetNewBoard();
for(let x=0;x<TET_W;x++)S.board[19][x]=1;
S.board[19][9]=0;
S.mat=tetRotate(TET_SHAPES[0]);S.x=7;S.y=0;
tetHardDrop();
assert(S.level===2,'ab 10 Zeilen steigt das Level auf 2');

/* Game Over bei voller Stapelhöhe */
startTetris();
for(let y=0;y<6;y++)for(let x=0;x<TET_W;x++)S.board[y][x]=1;
tetSpawnPiece();
assert(S.phase==='over','volles Spielfeld = Game Over');

/* --- Schlange: Start, Laufen, Richtung, Essen, Kollisionen --- */
startSnake();
assert(S.screen==='snake'&&S.phase==='play','Schlange startet');
assert(S.snake.length===3,'Schlange ist 3 Felder lang');
assert(S.food&&S.food.x>=0&&S.food.x<SN_W&&S.food.y>=0&&S.food.y<SN_H,'Futter auf dem Feld');
assert(!S.snake.some(s=>s.x===S.food.x&&s.y===S.food.y),'Futter nicht auf der Schlange');
const hx0=S.snake[0].x;
snakeStep(200);
assert(S.snake[0].x===hx0+1&&S.snake.length===3,'Schlange läuft ein Feld nach rechts');
snakeSetDir(-1,0);
assert(S.pending.length===0,'Rückwärtsrichtung wird ignoriert');
snakeSetDir(0,-1);
const hy0=S.snake[0].y;
snakeStep(200);
assert(S.snake[0].y===hy0-1,'Schlange dreht nach oben ab');

startSnake();
S.food={x:12,y:10};
snakeStep(200);
snakeStep(200);
assert(S.snake.length===4,'Äpfel fressen lässt die Schlange wachsen');
assert(S.score===10,'Apfel gibt 10 Punkte');

startSnake();
S.snake=[{x:19,y:10},{x:18,y:10},{x:17,y:10}];
S.dir={x:1,y:0};S.pending=[];S.food={x:0,y:0};
snakeStep(200);
assert(S.phase==='play'&&S.snake[0].x===0&&S.snake[0].y===10,'rechte Wand: Schlange erscheint links wieder');
S.snake=[{x:5,y:0},{x:5,y:1},{x:5,y:2}];
S.dir={x:0,y:-1};S.pending=[];S.food={x:0,y:0};S.phase='play';
snakeStep(200);
assert(S.phase==='play'&&S.snake[0].y===SN_H-1,'obere Wand: Schlange erscheint unten wieder');

startSnake();
S.snake=[{x:5,y:5},{x:5,y:6},{x:6,y:6},{x:6,y:5},{x:7,y:5}];
S.dir={x:0,y:1};S.pending=[];S.food={x:0,y:0};
snakeStep(200);
assert(S.phase==='over','in sich selbst laufen = Game Over');

/* --- Menü zeigt beide neuen Spiele --- */
S={screen:'menu'};render();
assert(app.innerHTML.indexOf('id="m-tetris"')>0,'Menü zeigt Tetris-Karte');
assert(app.innerHTML.indexOf('id="m-snake"')>0,'Menü zeigt Schlange-Karte');
assert(maxStars()===137,'maxStars bleibt 137 (neue Spiele ohne Sterne)');

/* --- Modern Mario: Touch-Steuerung vorhanden --- */
let modernHtml='';
try{modernHtml=require('fs').readFileSync(process.cwd()+'/modern-mario/index.html','utf8')}catch(e){}
assert(modernHtml.indexOf('touch-controls')>0,'Modern: Touch-Steuerung vorhanden');
assert(modernHtml.indexOf('data-key="83"')>0,'Modern: Touch-Sprung (S) vorhanden');
assert(modernHtml.indexOf('data-key="39"')>0&&modernHtml.indexOf('data-key="37"')>0,'Modern: Touch-links/rechts vorhanden');
assert(modernHtml.indexOf('data-key="40"')>0,'Modern: Touch-Ducken/Röhre (↓) vorhanden');
let kbAliase='';
try{kbAliase=require('fs').readFileSync(process.cwd()+'/modern-mario/Enjine/keyboardInput.js','utf8')}catch(e){}
assert(kbAliase.indexOf('38: 83')>0,'Modern: Pfeil-oben ist Alias für S (Springen)');
assert(kbAliase.indexOf('32: 65')>0,'Modern: Leertaste ist Alias für A (Rennen/Schießen)');

console.log(fails===0?'TETRIS-SNAKE TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);
