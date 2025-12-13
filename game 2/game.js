(() => {
  // --- Canvas setup
  const canvas = document.getElementById('c');
  const ctx = canvas.getContext('2d');
  let DPR = Math.min(2, window.devicePixelRatio || 1);
  let W, H;
  function resize() {
    W = innerWidth; H = innerHeight;
    canvas.width = Math.floor(W*DPR);
    canvas.height = Math.floor(H*DPR);
    canvas.style.width = W+'px';
    canvas.style.height = H+'px';
    ctx.setTransform(DPR,0,0,DPR,0,0);
  }
  addEventListener('resize', resize); resize();

  // --- Game state
  let running = false, paused = false;
  let score = 0, high = Number(localStorage.getItem('sd_high')||0);
  document.getElementById('high').textContent = high;
  let speed = 420; // forward speed (pixels/sec)
  let difficultyTimer = 0;

  // --- Lanes
  const lanes = [-1,0,1];
  const laneSpacing = () => Math.min(140, W*0.11);
  function laneX(i){ return W/2 + i * laneSpacing(); }
  const groundY = () => Math.floor(H*0.74);

  // --- Player
  const player = {
    lane:0, x:0, y:0, width:44, height:64, vy:0,
    state:'run', jumpVel:-780, gravity:2400, slideTimer:0, alive:true
  };
  player.x = laneX(0);
  player.y = groundY();

  // Arrays for obstacles, pickups, powerups
  let obstacles=[], pickups=[], powerups=[];
  let spawnTimer=0, spawnInterval=0.9;

  // Input
  const keys={};
  addEventListener('keydown', e=>{
    keys[e.key]=true;
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) e.preventDefault();
  });
  addEventListener('keyup', e=>{ keys[e.key]=false; });

  function doLane(dir){ player.lane=Math.max(-1,Math.min(1,player.lane+dir)); }
  function doJump(){ if(player.state==='run'||player.state==='slide'){ player.vy=player.jumpVel; player.state='jump'; }}
  function doSlide(){ if(player.state==='run'){ player.state='slide'; player.slideTimer=0.5; }}

  // Touch swipe input
  let touchStart=null;
  canvas.addEventListener('touchstart',e=>{
    const t=e.changedTouches[0];
    touchStart={x:t.clientX,y:t.clientY,time:Date.now()};
  },{passive:true});
  canvas.addEventListener('touchend',e=>{
    const t=e.changedTouches[0];
    if(!touchStart) return;
    const dx=t.clientX-touchStart.x, dy=t.clientY-touchStart.y;
    if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)){ if(dx>0) doLane(1); else doLane(-1); }
    else if(Math.abs(dy)>40 && Math.abs(dy)>Math.abs(dx)){ if(dy<0) doJump(); else doSlide(); }
    else { doJump(); }
    touchStart=null;
  },{passive:true});

  // --- Entity spawn
  function spawnEntity(){
    const r=Math.random();
    const lane=lanes[Math.floor(Math.random()*3)];
    const x=W+160;
    if(r<0.6){ // obstacle
      obstacles.push({type:'barrier', x, lane, w:64,h:72,color:'#8f3b3b'});
    } else if(r<0.85){ pickups.push({x,lane,kind:'coin'}); }
    else { powerups.push({x,lane,kind:'magnet'}); }
  }

  // Reset
  function resetGame(){
    score=0; speed=420; difficultyTimer=0; spawnTimer=0;
    obstacles=[]; pickups=[]; powerups=[];
    player.lane=0; player.x=laneX(0); player.y=groundY();
    player.vy=0; player.state='run'; player.alive=true;
    document.getElementById('score').textContent=0;
  }

  // Overlap check
  function overlap(a,b){ return !(a.x+a.w<b.x||a.x>b.x+b.w||a.y+a.h<b.y||a.y>b.y+b.h); }

  // Main loop
  let last=performance.now();
  function loop(now){
    const dt=Math.min(40,now-last)/1000; last=now;
    if(!running||paused){ requestAnimationFrame(loop); return; }

    // Inputs
    if(keys['ArrowLeft']){doLane(-1);keys['ArrowLeft']=false;}
    if(keys['ArrowRight']){doLane(1);keys['ArrowRight']=false;}
    if(keys['ArrowUp']){doJump();keys['ArrowUp']=false;}
    if(keys['ArrowDown']){doSlide();keys['ArrowDown']=false;}

    // Difficulty & spawns
    difficultyTimer+=dt; if(difficultyTimer>6){difficultyTimer=0; speed*=1.06;}
    spawnTimer+=dt; if(spawnTimer>spawnInterval){ spawnTimer=0; spawnEntity(); }

    // Player lane movement
    const targetX=laneX(player.lane);
    player.x+=(targetX-player.x)*Math.min(1,dt*12);

    // Jump/slide physics
    if(player.state==='jump'){ player.vy+=player.gravity*dt; player.y+=player.vy*dt;
      if(player.y>=groundY()){ player.y=groundY(); player.vy=0; player.state='run'; } }
    else if(player.state==='slide'){ player.slideTimer-=dt; if(player.slideTimer<=0) player.state='run'; }

    // Move entities
    for(let o of obstacles) o.x-=speed*dt;
    for(let p of pickups) p.x-=speed*dt;
    for(let pu of powerups) pu.x-=speed*dt;

    // Cleanup
    obstacles=obstacles.filter(o=>o.x>-300);
    pickups=pickups.filter(p=>p.x>-120);
    powerups=powerups.filter(p=>p.x>-140);

    // Collision box
    const pbox={x:player.x-player.width/2,y:player.y-player.height,w:player.width,h:player.height};

    // Coin collect
    for(let i=pickups.length-1;i>=0;i--){
      const pc=pickups[i]; const box={x:pc.x-12,y:groundY()-38,w:24,h:24};
      if(overlap(pbox,box)){ pickups.splice(i,1); score+=10; }
    }

    // Obstacle hit
    for(let o of obstacles){
      const obBox={x:o.x-o.w/2,y:groundY()-o.h,w:o.w,h:o.h};
      if(overlap(pbox,obBox)){ running=false; showGameOver(); }
    }

    // Score update
    score+=Math.floor(60*dt*(speed/380));
    document.getElementById('score').textContent=score;

    render();
    requestAnimationFrame(loop);
  }

  // Render
  function render(){
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle='#111'; ctx.fillRect(0,0,W,H);

    // Player
    ctx.fillStyle='#ffd97a';
    ctx.fillRect(player.x-player.width/2, player.y-player.height, player.width, player.height);

    // Obstacles
    ctx.fillStyle='#ff6b6b';
    for(let o of obstacles) ctx.fillRect(o.x-o.w/2, groundY()-o.h, o.w, o.h);

    // Coins
    ctx.fillStyle='#ffd24a';
    for(let pk of pickups) ctx.beginPath(), ctx.arc(pk.x, groundY()-38, 10,0,Math.PI*2), ctx.fill();
  }

  // Game Over
  const overlay=document.getElementById('menu');
  function showGameOver(){
    overlay.classList.remove('hidden');
    overlay.querySelector('h2').textContent='You Crashed!';
    overlay.querySelector('.small').textContent='Score: '+score;
    if(score>high){ high=score; localStorage.setItem('sd_high',high); document.getElementById('high').textContent=high; }
  }

  // UI
  document.getElementById('startBtn').addEventListener('click',()=>{ if(!running) start(); });
  document.getElementById('menuStart').addEventListener('click',()=> start());
  document.getElementById('pauseBtn').addEventListener('click',()=>{
    paused=!paused;
    document.getElementById('pauseBtn').textContent=paused?'Resume':'Pause';
    if(!paused){ last=performance.now(); requestAnimationFrame(loop); }
  });

  function start(){ overlay.classList.add('hidden'); resetGame(); running=true; paused=false; last=performance.now(); requestAnimationFrame(loop); }

  render();
})();