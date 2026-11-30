const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

// Холст на весь экран
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Фабрика снежинок: 200 штук со случайными параметрами
const flakes = [];
for (let i = 0; i < 200; i++) {
  flakes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.5 + 0.8,   // радиус
    speed: Math.random() * 1.2 + 0.4, // скорость падения
    drift: Math.random() * 0.6 - 0.3  // боковой ветерок
  });
}

function drawSky() {
  const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
  g.addColorStop(0, '#0b1026');
  g.addColorStop(0.7, '#1b2a4a');
  g.addColorStop(1, '#274060');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawGround() {
  ctx.fillStyle = '#e8f1f8';
  ctx.beginPath();
  ctx.ellipse(canvas.width / 2, canvas.height + 100,
              canvas.width * 0.75, 220, 0, Math.PI, 0);
  ctx.fill();
}

function drawStar(cx, cy, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + i * Math.PI / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const x = cx + Math.cos(angle) * rad;
    const y = cy + Math.sin(angle) * rad;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function drawTree(cx, baseY, h) {
  // ствол
  ctx.fillStyle = '#5d4037';
  ctx.fillRect(cx - h * 0.04, baseY - h * 0.12, h * 0.08, h * 0.12);
  // три яруса-треугольника
  ctx.fillStyle = '#1b5e20';
  for (let i = 0; i < 3; i++) {
    const w = h * (0.62 - i * 0.15);
    const top = baseY - h * (0.22 + i * 0.24);
    const bottom = top + h * 0.34;
    ctx.beginPath();
    ctx.moveTo(cx, top);
    ctx.lineTo(cx - w / 2, bottom);
    ctx.lineTo(cx + w / 2, bottom);
    ctx.closePath();
    ctx.fill();
  }
  // звезда «пульсирует» со временем
  const pulse = 1 + 0.15 * Math.sin(Date.now() / 300);
  drawStar(cx, baseY - h * 0.98, h * 0.06 * pulse, '#ffd54f');
}

function updateSnow() {
  for (const f of flakes) {
    f.y += f.speed;
    f.x += f.drift;
    if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
    if (f.x > canvas.width) f.x = 0;
    if (f.x < 0) f.x = canvas.width;
  }
}

function drawSnow() {
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  for (const f of flakes) {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Главный цикл: перерисовываем всё ~60 раз в секунду
function loop() {
  drawSky();
  drawGround();
  drawTree(canvas.width / 2, canvas.height * 0.85,
           Math.min(canvas.width, canvas.height) * 0.55);
  updateSnow();
  drawSnow();

  ctx.fillStyle = '#ffffff';
  ctx.font = `${Math.max(24, canvas.width * 0.03)}px Georgia`;
  ctx.textAlign = 'center';
  ctx.fillText('Год Огненной Козы', canvas.width / 2, canvas.height * 0.12);

  requestAnimationFrame(loop);
}
loop();