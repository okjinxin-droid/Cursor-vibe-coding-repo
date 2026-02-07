// ═══════════════════════════════════════════════════════════════
// EPIC RETRO ANIMATION — Animagent-style early 2000s vibes
// ═══════════════════════════════════════════════════════════════

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// ─── Shooting stars ───────────────────────────────────────────
const shootingStars = [];
const STAR_COUNT = 4;

class ShootingStar {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height * 0.5;
    this.length = 15 + Math.random() * 25;
    this.speed = 8 + Math.random() * 12;
    this.angle = Math.PI / 4 + Math.random() * 0.2;
    this.vx = Math.cos(this.angle) * this.speed;
    this.vy = Math.sin(this.angle) * this.speed;
    this.alpha = 0.9;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x > canvas.width + 50 || this.y > canvas.height + 50) this.reset();
  }
  draw() {
    const grad = ctx.createLinearGradient(this.x, this.y, this.x - this.length * Math.cos(this.angle), this.y - this.length * Math.sin(this.angle));
    grad.addColorStop(0, `rgba(255,255,255,${this.alpha})`);
    grad.addColorStop(0.3, 'rgba(200,220,255,0.5)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x - this.length * Math.cos(this.angle), this.y - this.length * Math.sin(this.angle));
    ctx.stroke();
  }
}

for (let i = 0; i < STAR_COUNT; i++) {
  const s = new ShootingStar();
  s.x = Math.random() * canvas.width;
  s.y = Math.random() * canvas.height;
  shootingStars.push(s);
}

// ─── Floating orbs (retro glow) ───────────────────────────────
const orbs = [];
const ORB_COUNT = 8;
const colors = ['#ff00ff', '#00ffff', '#ffff00', '#ff0080', '#00ff80'];

class Orb {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.radius = 20 + Math.random() * 50;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.phase = Math.random() * Math.PI * 2;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.phase += 0.02;
    if (this.x < -100 || this.x > canvas.width + 100) this.vx *= -1;
    if (this.y < -100 || this.y > canvas.height + 100) this.vy *= -1;
  }
  draw() {
    const pulse = 0.3 + 0.2 * Math.sin(this.phase);
    const alpha = 0.15 + pulse * 0.1;
    const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 2);
    grad.addColorStop(0, hexToRgba(this.color, alpha));
    grad.addColorStop(0.5, hexToRgba(this.color, alpha * 0.3));
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius * 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function hexToRgba(hex, a) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
}

for (let i = 0; i < ORB_COUNT; i++) orbs.push(new Orb());

// ─── Visitor counter (fake animated count) ────────────────────
const counterEl = document.getElementById('count');
if (counterEl) {
  let target = 12847;
  let current = 0;
  const duration = 3000;
  const startTime = performance.now();
  function updateCounter() {
    const elapsed = performance.now() - startTime;
    const t = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - t, 2);
    current = Math.floor(ease * target);
    counterEl.textContent = String(current).padStart(5, '0');
    if (t < 1) requestAnimationFrame(updateCounter);
  }
  requestAnimationFrame(updateCounter);
}

// ─── Main loop ────────────────────────────────────────────────
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  orbs.forEach(o => {
    o.update();
    o.draw();
  });

  shootingStars.forEach(s => {
    s.update();
    s.draw();
  });

  requestAnimationFrame(animate);
}
animate();
