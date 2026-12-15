let fails=0;
function assert(c,m){if(!c){fails++;console.log('FAIL: '+m)}}
function steps(fn,n){for(let i=0;i<n;i++)fn(1/60)}

/* --- Breakout --- */
startBreakout();
assert(S.screen==='breakout'&&S.bricks.length===40,'Breakout startet mit 40 Steinen');
assert(S.paddles.length===1,'Breakout 1P: ein Schläger');
S.ball={x:S.paddles[0].x+S.paddles[0].w/2,y:BR_H-40,vx:0,vy:250,r:8};
steps(dt=>brStep(dt),20);
assert(S.ball.vy<0,'Ball prallt am Schläger nach oben ab');
startBreakout();
const br0=S.bricks[0];
S.ball={x:br0.x+br0.w/2,y:br0.y+br0.h+4,vx:0,vy:-250,r:8};
steps(dt=>brStep(dt),10);
assert(S.score>=50,'Stein zerschlagen gibt Punkte');
startBreakout('2p');
assert(S.paddles.length===2,'Breakout 2P: zwei Schläger');
const bx0=S.paddles[0].x,bx1=S.paddles[1].x;
ARCADE_KEYS.a=true;ARCADE_KEYS.ArrowLeft=true;
steps(dt=>brStep(dt),12);
ARCADE_KEYS.a=false;ARCADE_KEYS.ArrowLeft=false;
assert(S.paddles[0].x<bx0&&S.paddles[1].x<bx1,'beide Spieler bewegen gleichzeitig (A/D + Pfeile)');

/* --- Stack --- */
startStack();
assert(S.screen==='stack'&&S.blocks.length===1,'Stack startet mit Basisblock');
stackDrop();
assert(S.blocks.length===2&&S.score1===1,'volltreffend abgelegt zählt 1 Block');
startStack();
S.curX=S.blocks[0].x+S.blocks[0].w-10;
stackDrop();
assert(S.blocks[1].w===10,'Überstand wird abgeschnitten (10px Rest)');
startStack();
S.curX=S.blocks[0].x+S.blocks[0].w+30;
stackDrop();
assert(S.phase==='over','komplett daneben = vorbei');
startStack('2p');
stackDrop();
assert(S.score1===1&&S.turn===2,'2P: erster Block zählt für Spieler 1, Zug wechselt');
stackDrop();
assert(S.score2===1&&S.turn===1,'2P: zweiter Block zählt für Spieler 2');

/* --- Ballon-Flug --- */
startBalloon();
assert(S.screen==='balloon'&&S.players.length===1,'Ballon startet solo');
ARCADE_KEYS[' ']=true;
blStep(1/60);
ARCADE_KEYS[' ']=false;
assert(S.players[0].vy<0,'Leertaste lässt den Ballon aufsteigen');
startBalloon();
S.pipes=[{x:S.players[0].x-70,gapY:S.players[0].y-56,p1:false,p2:false}];
for(let i=0;i<30;i++){S.players[0].y=S.pipes[0].gapY+BL_GAP/2;S.players[0].vy=0;blStep(1/60)}
assert(S.players[0].score>=1,'durchs Rohr geflogen = Punkt');
startBalloon();
S.pipes=[{x:S.players[0].x-10,gapY:200,p1:false,p2:false}];
S.players[0].y=100;S.players[0].vy=0;
blStep(1/60);
assert(S.phase==='over','Rohr berührt = Game Over');
startBalloon('2p');
ARCADE_KEYS[' ']=true;
blStep(1/60);
ARCADE_KEYS[' ']=false;
assert(S.players[0].vy<0&&S.players[1].vy>=0,'2P: Leertaste steuert nur Spieler 1');

/* --- Pong --- */
startPong();
assert(S.screen==='pong'&&S.mode==='solo','Pong startet solo gegen Computer');
S.ball={x:45,y:S.p1.y+32,vx:-220,vy:0};
steps(dt=>poStep(dt),15);
assert(S.ball.vx>0,'Ball prallt am linken Schläger ab');
S.ball={x:12,y:10,vx:-300,vy:0};
steps(dt=>poStep(dt),10);
assert(S.p2.score>=1,'Tor auf links zählt für Spieler 2/Computer');
startPong('2p');
const py0=S.p1.y,py1=S.p2.y;
ARCADE_KEYS.w=true;ARCADE_KEYS.ArrowDown=true;
steps(dt=>poStep(dt),12);
ARCADE_KEYS.w=false;ARCADE_KEYS.ArrowDown=false;
assert(S.p1.y<py0&&S.p2.y>py1,'Pong 2P: beide bewegen gleichzeitig (W/S + Pfeile)');

/* --- Geisterlabyrinth --- */
assert(MAZE_MAP.length===15&&MAZE_MAP.every(r=>r.length===19),'Labyrinth ist 19×15');
assert(MAZE_MAP[0].split('').every(c=>c==='#')&&MAZE_MAP[14].split('').every(c=>c==='#'),'Labyrinth oben/unten zu');
{
  // alle Pellets von P aus erreichbar?
  let start=null;const pellets=[];
  MAZE_MAP.forEach((row,y)=>{for(let x=0;x<row.length;x++){
    if(row[x]==='P')start={x,y};
    if(row[x]==='.'||row[x]==='o')pellets.push(x+','+y);
  }});
  const seen=new Set([start.x+','+start.y]);const q=[start];
  while(q.length){
    const c=q.pop();
    for(const d of MZ_DIRS){
      const nx=c.x+d.x,ny=c.y+d.y,key=nx+','+ny;
      if(mazePassable(nx,ny)&&!seen.has(key)){seen.add(key);q.push({x:nx,y:ny})}
    }
  }
  assert(start&&pellets.every(k=>seen.has(k)),'alle Pellets sind erreichbar ('+pellets.length+')');
}
startMaze();
assert(S.screen==='maze'&&S.heroes.length===1&&S.ghosts.length===4,'Labyrinth startet solo mit 4 Geistern');
S.heroes[0].px=2*MZ_TILE+12;S.heroes[0].py=1*MZ_TILE+12;
steps(dt=>mazeStep(dt),3);
assert(S.heroes[0].score>=10,'Pellet einsammeln gibt Punkte');
{
  const ghost={tx:8,ty:4,dir:{x:1,y:0},id:0};
  const d=mazeGhostChoose(ghost,8,1,false);
  assert(d.x===0&&d.y===-1,'Geist wählt Weg Richtung Spieler (nach oben)');
  const dead={tx:1,ty:1,dir:{x:0,y:-1},id:1};
  const d2=mazeGhostChoose(dead,1,1,false);
  assert(mazePassable(dead.tx+d2.x,dead.ty+d2.y),'Geist in Sackgasse darf umkehren');
}
startMaze('2p');
mazeSetWant(S.heroes[0],0,-1);
mazeSetWant(S.heroes[1],0,-1);
S.touchWant1=null;S.touchWant2=null;
steps(dt=>mazeStep(dt),75);
assert(S.heroes[0].ty<12&&S.heroes[1].ty<12,'beide Helden gleichzeitig unterwegs (getrennte Steuerung)');
startMaze();
S.fright=5;
S.ghosts[0].px=S.heroes[0].px;S.ghosts[0].py=S.heroes[0].py;
mazeStep(1/60);
assert(S.heroes[0].lives===3&&S.heroes[0].score>=200,'blauen Geist fressen gibt 200 Punkte statt Schaden');

/* --- Froschstraße --- */
startFrogger();
assert(S.screen==='frogger'&&S.frogs.length===1,'Froschstraße startet solo');
{
  const lane=S.lanes[0],{items,w}=frLaneItems(lane);
  const cycle=(lane.len+lane.gap)*FR_T;
  assert(items.length&&items[0]<=0&&items[items.length-1]<FR_W&&items.every((v,i)=>i===0||v-items[i-1]===cycle),'Stamm-Muster läuft lückenlos über die Breite (zyklisch)');
}
{
  const lane=S.lanes[0],{items,w}=frLaneItems(lane);
  const ix=items.find(v=>v>=0&&v+w/2>=60&&v+w/2<=420);
  const cx=ix+w/2,f=S.frogs[0];
  f.gx=cx/FR_T-0.5;f.gy=1;f.cx=cx;f.cy=1*FR_T+20; // Zielmitte = gx*40+20 = cx
  const beforeX=f.cx;
  steps(dt=>frStep(dt),20);
  assert(S.phase==='play'&&f.cx<beforeX-2,'Stamm trägt den Frosch mit (Richtung links)');
}
{
  startFrogger();
  const lane=S.lanes[3],{items,w}=frLaneItems(lane);
  const f=S.frogs[0],cx=items[0]+w/2;
  f.gx=cx/FR_T;f.gy=5;f.cx=cx;f.cy=5*FR_T+20;
  steps(dt=>frStep(dt),5);
  assert(f.lives===2&&f.gy===8,'Auto erwischt den Frosch: Leben -1 und Neustart unten');
}
{
  startFrogger();
  const f=S.frogs[0];
  f.gx=5;f.gy=1;f.cx=5*FR_T+20;f.cy=1*FR_T+20;
  f.bestRow=1; // Zielreihe noch nicht geschafft in diesem Durchlauf
  ARCADE_KEYS.ArrowUp=true;
  steps(dt=>frStep(dt),90);
  ARCADE_KEYS.ArrowUp=false;
  assert(f.score>=100&&f.gy===8,'Zielbank erreicht: +100 Punkte und Neustart unten');
}
startFrogger('2p');
assert(S.frogs.length===2,'Froschstraße 2P: zwei Frösche');

/* --- Sternen-Schießen --- */
startInvaders();
assert(S.screen==='invaders'&&S.formation.invaders.length===24,'Sternen-Schießen startet mit 8×3 Aliens');
ivFire(0);ivFire(0);
assert(S.bullets.length===1,'Abklingzeit verhindert Doppelschuss');
{
  const inv=S.formation.invaders.filter(v=>v.col===0).sort((a,b)=>b.row-a.row)[0]; // unterster in Spalte 0 zuerst getroffen
  const ix=S.formation.ox+inv.col*44+13,iy=S.formation.oy+inv.row*34+10;
  S.bullets=[{x:ix,y:iy+30,vy:-420,owner:0}];
  steps(dt=>ivStep(dt),8);
  assert(inv.alive===false&&S.ships[0].score===100,'Treffer zerstört Alien (+100)');
}
{
  startInvaders();
  S.formation.ox=IV_W-8-(7*44+26);S.formation.dir=1;
  const oy0=S.formation.oy;
  steps(dt=>ivStep(dt),30);
  assert(S.formation.dir===-1&&S.formation.oy>oy0,'Formation kehrt am Rand um und steigt ab');
}
startInvaders('2p');
ivFire(0);ivFire(1);
assert(S.bullets.length===2&&S.bullets[0].owner===0&&S.bullets[1].owner===1,'2P: jeder Spieler schießt mit eigenem Schuss');

/* --- Menü --- */
S={screen:'menu'};render();
for(const id of ['m-breakout','m-stack','m-balloon','m-pong','m-maze','m-frogger','m-invaders']){
  assert(app.innerHTML.indexOf('id="'+id+'"')>0,'Menü zeigt '+id);
}
assert(maxStars()===137,'maxStars bleibt 137 (neue Spiele ohne Sterne)');

console.log(fails===0?'ARCADE TESTS PASSED':'FAILURES: '+fails);
process.exit(fails===0?0:1);
