// ===== Сцена «Зимний лес» + стартовый экран =====
Engine.init('scene');
const ctx = Engine.ctx;

const W = () => window.innerWidth;
const H = () => window.innerHeight;

// --- звёзды: дробные координаты (0..1), чтобы пережить ресайз ---
const stars = [];
for (let i = 0; i < 140; i++) {
  stars.push({
    x: Math.random(),
    y: Math.random() * 0.6,
    r: Engine.rand(0.4, 1.6),
    ph: Math.random() * Math.PI * 2,
    sp: Engine.rand(0.5, 2)
  });
}

// --- снег: три слоя параллакса (далёкий медленный — близкий быстрый) ---
const snowLayers = [
  { n: 90, rMin: 0.5, rMax: 1.4, sMin: 8,  sMax: 18,  dAmp: 4,  a: 0.5,  flakes: [] },
  { n: 60, rMin: 1.2, rMax: 2.2, sMin: 20, sMax: 35,  dAmp: 10, a: 0.75, flakes: [] },
  { n: 35, rMin: 2.0, rMax: 3.4, sMin: 40, sMax: 70,  dAmp: 20, a: 0.95, flakes: [] }
];
for (const L of snowLayers) {
  for (let i = 0; i < L.n; i++) {
    L.flakes.push({
      x: Math.random(),
      y: Math.random(),
      r: Engine.rand(L.rMin, L.rMax),
      s: Engine.rand(L.sMin, L.sMax),  // пиксели в секунду
      d: Engine.rand(-L.dAmp, L.dAmp) // ветерок
    });
  }
}

// --- огоньки вокруг макушки ---
const sparks = [];
for (let i = 0; i < 16; i++) {
  sparks.push({
    ang: Math.random() * Math.PI * 2,
    rad: Engine.rand(20, 70),
    sp: Engine.rand(0.001, 0.003),
    ph: Math.random() * Math.PI * 2
  });
}

function drawSky() {
  const g = ctx.createLinearGradient(0, 0, 0, H());
  g.addColorStop(0, '#0b1026');
  g.addColorStop(0.7, '#1b2a4a');
  g.addColorStop(1, '#274060');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W(), H());
}

function drawStars(t) {
  for (const s of stars) {
    const a = 0.3 + 0.7 * Math.abs(Math.sin(t / 1000 * s.sp + s.ph));
    ctx.fillStyle = `rgba(255, 255, 255, ${a})`;
    ctx.beginPath();
    ctx.arc(s.x * W(), s.y * H(), s.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawMoon() {
  const mx = W() * 0.82, my = H() * 0.16;
  const mr = Math.min(W(), H()) * 0.05;
  const g = ctx.createRadialGradient(mx, my, mr * 0.5, mx, my, mr * 4);
  g.addColorStop(0, 'rgba(255, 246, 210, 0.35)');
  g.addColorStop(1, 'rgba(255, 246, 210, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
  Engine.circle(mx, my, mr, '#f5edd0');
  Engine.circle(mx - mr * 0.3, my - mr * 0.2, mr * 0.12, 'rgba(200, 190, 160, 0.6)');
  Engine.circle(mx + mr * 0.25, my + mr * 0.3, mr * 0.08, 'rgba(200, 190, 160, 0.5)');
}

function drawForest() {
  const horizon = H() * 0.78;
  ctx.fillStyle = '#12233d';
  for (let i = 0; i < 26; i++) {
    const fx = (i / 25) * W() + Math.sin(i * 7.3) * 30;
    const fh = 60 + (Math.sin(i * 3.7) + 1) * 45;
    ctx.beginPath();
    ctx.moveTo(fx, horizon - fh);
    ctx.lineTo(fx - fh * 0.35, horizon);
    ctx.lineTo(fx + fh * 0.35, horizon);
    ctx.closePath();
    ctx.fill();
  }
}

function drawGround() {
  ctx.fillStyle = '#d9e7f2';
  ctx.beginPath();
  ctx.ellipse(W() * 0.2, H() + 60, W() * 0.5, 140, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#e9f2fa';
  ctx.beginPath();
  ctx.ellipse(W() / 2, H() + 80, W() * 0.8, 200, 0, Math.PI, 0);
  ctx.fill();
}

function drawSparks(cx, cy, t) {
  for (const s of sparks) {
    s.ang += s.sp * 16;
    const wob = Math.sin(t / 500 + s.ph) * 8;
    const x = cx + Math.cos(s.ang) * (s.rad + wob);
    const y = cy + Math.sin(s.ang) * (s.rad + wob) * 0.6;
    const a = 0.4 + 0.6 * Math.abs(Math.sin(t / 400 + s.ph));
    ctx.fillStyle = `rgba(255, 190, 80, ${a})`;
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawTree(cx, baseY, h) {
  ctx.fillStyle = '#4e342e';
  ctx.fillRect(cx - h * 0.035, baseY - h * 0.1, h * 0.07, h * 0.1);

  for (let i = 0; i < 3; i++) {
    const w = h * (0.6 - i * 0.15);
    const top = baseY - h * (0.2 + i * 0.23);
    const bottom = top + h * 0.32;
    // зелёный ярус
    ctx.fillStyle = '#14532d';
    ctx.beginPath();
    ctx.moveTo(cx, top);
    ctx.lineTo(cx - w / 2, bottom);
    ctx.lineTo(cx + w / 2, bottom);
    ctx.closePath();
    ctx.fill();
    // снежная шапка
    ctx.fillStyle = 'rgba(240, 248, 255, 0.92)';
    ctx.beginPath();
    ctx.moveTo(cx, top);
    ctx.lineTo(cx - w * 0.28, top + h * 0.13);
    ctx.lineTo(cx + w * 0.28, top + h * 0.13);
    ctx.closePath();
    ctx.fill();
  }

  // свечение и пульс звезды
  const sy = baseY - h * 0.94;
  const pulse = 1 + 0.15 * Math.sin(Date.now() / 300);
  const g = ctx.createRadialGradient(cx, sy, 0, cx, sy, h * 0.14 * pulse);
  g.addColorStop(0, 'rgba(255, 215, 100, 0.5)');
  g.addColorStop(1, 'rgba(255, 215, 100, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(cx - h * 0.2, sy - h * 0.2, h * 0.4, h * 0.4);
  Engine.star(cx, sy, h * 0.05 * pulse, '#ffd54f');

  drawSparks(cx, baseY - h * 0.88, Date.now());
}

function updateAndDrawSnow(dt) {
  for (const L of snowLayers) {
    ctx.fillStyle = `rgba(255, 255, 255, ${L.a})`;
    for (const f of L.flakes) {
      f.y += (f.s * dt / 1000) / H();
      f.x += (f.d * dt / 1000) / W();
      if (f.y > 1) { f.y = -0.02; f.x = Math.random(); }
      if (f.x > 1) f.x = 0; else if (f.x < 0) f.x = 1;
      ctx.beginPath();
      ctx.arc(f.x * W(), f.y * H(), f.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

// --- главный цикл с dt (дельта времени) ---
let last = performance.now();
function loop(now) {
  const dt = Math.min(now - last, 50);
  last = now;

  drawSky();
  drawStars(now);
  drawMoon();
  drawForest();
  drawGround();
  drawTree(W() / 2, H() * 0.85, Math.min(W(), H()) * 0.52);
  updateAndDrawSnow(dt);

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// --- стартовый экран: обратный отсчёт и кнопка ---
const overlay = document.getElementById('overlay');
const startBtn = document.getElementById('start-btn');
const countdownEl = document.getElementById('countdown');
const sparksEl = document.getElementById('sparks-count');

function refreshUI() {
  sparksEl.textContent = State.data.sparks;
  const ms = State.msUntilStart();
  if (ms > 0) {
    const s = Math.floor(ms / 1000);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    countdownEl.textContent = `До первой дверцы: ${h} ч ${m} мин ${sec} сек`;
    startBtn.disabled = true;
    startBtn.textContent = 'Сказка начнётся 1 декабря';
  } else {
    countdownEl.textContent = '';
    startBtn.disabled = false;
    startBtn.textContent = State.isDayDone(1) ? 'Продолжить сказку' : 'Начать сказку';
  }
}
setInterval(refreshUI, 1000);
refreshUI();

startBtn.addEventListener('click', () => {
  overlay.classList.add('hidden');
});