
// @ts-nocheck
/* Auto-generated from sapiterbang.html — jangan diedit manual, regenerate via scripts. */
export function mountGame(handlers: Record<string, any> = {}): Record<string, any> {
  const __ivs = new Set()
  const __rafs = new Set()
  const __audios = []
  const __wins = []
  const __docs = []
  const __iv = (fn, ms) => { const id = setInterval(fn, ms); __ivs.add(id); return id }
  const __clrIv = (id) => { clearInterval(id); __ivs.delete(id) }
  const __raf = (fn) => { const id = requestAnimationFrame((t) => { __rafs.delete(id); fn(t) }); __rafs.add(id); return id }
  const __caf = (id) => { cancelAnimationFrame(id); __rafs.delete(id) }
  const __audio = (src) => { const a = new Audio(src); __audios.push(a); return a }
  const __winAdd = (...a) => { window.addEventListener(...a); __wins.push(a) }
  const __docAdd = (...a) => { document.addEventListener(...a); __docs.push(a) }
  const __bodyAdd = (...a) => { document.body.addEventListener(...a); __docs.push(['__body', ...a]) }
  const __alert = (msg) => {
    const text = String(msg)
    if (typeof handlers.alert === 'function') handlers.alert(text)
    else window.alert(text)
  }



    const startScreen = document.getElementById('startScreen');
    const gameWrapper = document.getElementById('gameWrapper');
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const gameOverGif = document.getElementById('gameOverGif');
    const deathMessage = document.getElementById('deathMessage');
    const overlayRestart = document.getElementById('overlayRestart');
    const restartBtn = document.getElementById('restartBtn');
    const winModal = document.getElementById('winModal');
    const closeWinBtn = document.getElementById('closeWinBtn');

    const bgImg = new Image(); bgImg.src = '/images/background.png';
    const bgm = __audio('/audio/backsound.mp3');
    const loseSfx = __audio('/audio/lose.mp3');
    const winSfx = __audio('/audio/win.mp3');
    const cowSfx = __audio('/audio/moo.mp3');
    bgm.loop = true; bgm.volume = 0.45; cowSfx.volume = 0.6;

    let WIDTH = 600, HEIGHT = 400;
    let sprite = new Image();
    let frameW = 64, frameH = 64, currentFrame = 0;
    let cow, pipes, balloons, score, gameOver, finished, gameLoopId;
    let hasClickedOnce = false;
    const TARGET = 10;
    let cowSfxInterval = null;
    let deathReason = '';

    sprite.onload = () => {
      frameW = sprite.width / 4; // 🟢 otomatis 4 frame horizontal
      frameH = sprite.height;
    };

    function resizeCanvasToWrapper() {
      const style = getComputedStyle(gameWrapper);
      const w = parseFloat(style.width);
      const h = parseFloat(style.height);
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      WIDTH = w; HEIGHT = h;
    }

    function resetGameState() {
      __caf(gameLoopId);
      resizeCanvasToWrapper();
      const scale = WIDTH / 600;
      cow = { x: WIDTH * 0.18, y: HEIGHT / 2, w: frameW * scale, h: frameH * scale, vel: 0, gravity: 0.6 * scale, lift: -10 * scale, tick: 0 };
      pipes = [];
      balloons = [];
      score = 0;
      gameOver = false;
      finished = false;
      hasClickedOnce = false;
      deathReason = '';
      gameOverGif.style.display = 'none';
      deathMessage.style.display = 'none';
      overlayRestart.style.display = 'none';
      if (cowSfxInterval) __clrIv(cowSfxInterval);
      cowSfxInterval = __iv(()=> { try { cowSfx.cloneNode(true).play(); } catch(e){} }, 4000);
    }

    function spawnPipe() {
      const gap = Math.max(HEIGHT * 0.18, 80) * 1.9;
      const top = Math.random() * (HEIGHT - gap - 60) + 30;
      pipes.push({ x: WIDTH + 10, y: top, gap });
      balloons.push({ x: WIDTH + 50, y: top + gap / 2, size: Math.max(20, Math.floor(24 * (WIDTH/600))), collected: false });
    }

    function update() {
      if (!hasClickedOnce || gameOver || finished) return;
      cow.vel += cow.gravity;
      cow.y += cow.vel;
      if (cow.y + cow.h >= HEIGHT) { deathReason = 'fall'; endGame(); }
      if (cow.y < 0) cow.y = 0;

      cow.tick++;
      if (cow.tick % 6 === 0) currentFrame = (currentFrame + 1) % 4; // animasi halus

      const speed = 2.5 * (WIDTH / 600);
      pipes.forEach(p => p.x -= speed);
      balloons.forEach(b => b.x -= speed);

      for (let p of pipes) {
        if (cow.x < p.x + 100 && cow.x + cow.w > p.x) {
          if (cow.y < p.y || cow.y + cow.h > p.y + p.gap) {
            deathReason = 'hit'; endGame(); break;
          }
        }
      }

      for (let b of balloons) {
        if (!b.collected) {
          const bx = b.x, by = b.y, bs = b.size;
          if (cow.x < bx + bs && cow.x + cow.w > bx - bs && cow.y < by + bs && cow.y + cow.h > by - bs) {
            b.collected = true; score++;
            if (score >= TARGET) finishGame();
          }
        }
      }

      pipes = pipes.filter(p => p.x + 100 > -50);
      balloons = balloons.filter(b => b.x + b.size > -50);

      if (pipes.length === 0 || pipes[pipes.length - 1].x < WIDTH - 400) spawnPipe();
    }

    function draw() {
      ctx.clearRect(0,0,WIDTH,HEIGHT);
      if (bgImg.complete) ctx.drawImage(bgImg, 0, 0, WIDTH, HEIGHT);
      else { ctx.fillStyle = '#87CEEB'; ctx.fillRect(0,0,WIDTH,HEIGHT); }

      ctx.fillStyle = 'green';
      pipes.forEach(p => {
        ctx.fillRect(p.x, 0, 100, p.y);
        ctx.fillRect(p.x, p.y + p.gap, 100, HEIGHT - (p.y + p.gap));
      });

      balloons.forEach(b => {
        if (!b.collected) {
          ctx.font = `${b.size}px serif`;
          ctx.textAlign = 'center';
          ctx.fillText('🎈', b.x, b.y);
        }
      });

      if (sprite && sprite.src) {
        ctx.drawImage(
          sprite,
          frameW * currentFrame, 0,
          frameW, frameH,
          cow.x, cow.y, cow.w, cow.h
        );
      } else {
        ctx.fillStyle = '#fff';
        ctx.fillRect(cow.x, cow.y, cow.w, cow.h);
      }

      ctx.fillStyle = '#000';
      ctx.font = `${Math.max(14, 18 * (WIDTH/600))}px Poppins, Arial`;
      ctx.fillText('Score: ' + score, 112, 26);
    }

    function gameLoop() {
      update();
      draw();
      if (!gameOver && !finished) gameLoopId = __raf(gameLoop);
    }

    function showGameOverOverlays() {
      gameOverGif.style.display = 'block';
      deathMessage.style.display = 'block';
      deathMessage.textContent = deathReason === 'fall' ? 'Dedek Trisha Jatuh 🥺' : 'Dedek Trisha Ketabrak 🥺';
      overlayRestart.style.display = 'block';
      overlayRestart.querySelector('button').focus();
    }

    function endGame() {
      if (gameOver) return;
      gameOver = true;
      try { bgm.pause(); } catch(e){}
      try { loseSfx.cloneNode(true).play(); } catch(e){}
      if (cowSfxInterval) __clrIv(cowSfxInterval);
      showGameOverOverlays();
    }

    function finishGame() {
      finished = true; gameOver = true;
      if (cowSfxInterval) __clrIv(cowSfxInterval);
      try { bgm.pause(); } catch(e){}
      try { winSfx.play(); } catch(e){}
      winModal.style.display = 'flex';
    }

    document.querySelectorAll('.char-select img').forEach(img => {
      img.addEventListener('click', () => {
        sprite.src = img.getAttribute('data-sprite');
        startScreen.style.display = 'none';
        gameWrapper.style.display = 'block';
        resizeCanvasToWrapper();
        resetGameState();
        try { bgm.currentTime = 0; bgm.play(); } catch(e){}
        gameLoop();
      });
    });

    canvas.addEventListener('click', () => {
      if (gameOver || finished) return;
      hasClickedOnce = true;
      cow.vel = cow.lift;
    });

    __winAdd('keydown', e => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (!gameOver && !finished) { hasClickedOnce = true; cow.vel = cow.lift; }
      }
    });

    restartBtn.addEventListener('click', () => {
      winModal.style.display = 'none';
      startScreen.style.display = 'flex';
      gameWrapper.style.display = 'none';
      overlayRestart.style.display = 'none';
      gameOverGif.style.display = 'none';
      deathMessage.style.display = 'none';
      try { bgm.pause(); bgm.currentTime = 0; } catch(e){}
    });

    closeWinBtn.addEventListener('click', () => {
      winModal.style.display = 'none';
      startScreen.style.display = 'flex';
      gameWrapper.style.display = 'none';
    });

    __winAdd('resize', () => resizeCanvasToWrapper());
  

  const __api = {}

  for (const k in __api) { if (typeof __api[k] !== 'function') delete __api[k] }

  const __noGlobals = ['open','close','name','length','top','self','parent','frames','status','location','document','window','history','navigator','alert','confirm','prompt','print','focus','blur','scroll','stop']
  const __exposed = []
  for (const k in __api) {
    if (__noGlobals.includes(k)) continue
    try { window[k] = __api[k]; __exposed.push([k, __api[k]]) } catch (e) {}
  }

  __api.__destroy = () => {
    __ivs.forEach((id) => clearInterval(id))
    __rafs.forEach((id) => cancelAnimationFrame(id))
    __audios.forEach((a) => { try { a.pause(); a.currentTime = 0 } catch (e) {} })
    __wins.forEach((a) => window.removeEventListener(...a))
    __docs.forEach((a) => {
      if (a[0] === '__body') document.body.removeEventListener(...a.slice(1))
      else document.removeEventListener(...a)
    })
    __exposed.forEach(([k, v]) => { if (window[k] === v) { try { delete window[k] } catch (e) {} } })
  }
  return __api
}
