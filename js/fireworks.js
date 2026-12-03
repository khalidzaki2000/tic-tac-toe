const canvas = document.getElementById('fireworks-canvas');
const ctx = canvas.getContext('2d');

const COLORS = ['#c41e3a', '#d4af37', '#22c55e', '#ffffff', '#38bdf8'];
let particles = [];
let animationId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createBurst(x, y) {
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];

  for (let i = 0; i < 28; i++) {
    const angle = (Math.PI * 2 * i) / 28;
    const speed = 2 + Math.random() * 3.5;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color,
      size: 3 + Math.random() * 2,
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter((p) => p.alpha > 0.02);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05; 
    p.alpha -= 0.018;

    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;

  if (particles.length > 0) {
    animationId = requestAnimationFrame(animate);
  } else {
    animationId = null;
  }
}

export function launchFireworks() {
  resizeCanvas();

  for (let i = 0; i < 4; i++) {
    setTimeout(() => {
      const x = canvas.width * (0.2 + Math.random() * 0.6);
      const y = canvas.height * (0.15 + Math.random() * 0.35);
      createBurst(x, y);

      if (!animationId) {
        animate();
      }
    }, i * 350);
  }
}