/**
 * FloatingHearts.js
 * Ambient floating heart particles rendered on a 2D canvas overlay
 */

const HEART_COUNT = 25;
const MIN_OPACITY = 0.12;
const MAX_OPACITY = 0.35;
const MIN_SPEED = 20;   // px/sec
const MAX_SPEED = 45;   // px/sec
const WAVE_AMPLITUDE = 15; // px horizontal oscillation

class Heart {
  constructor(canvasWidth, canvasHeight) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.reset(true);
  }

  reset(initial = false) {
    this.x = Math.random() * this.canvasWidth;
    this.y = initial
      ? Math.random() * this.canvasHeight
      : this.canvasHeight + 20;
    this.size = 6 + Math.random() * 12;
    this.speed = MIN_SPEED + Math.random() * (MAX_SPEED - MIN_SPEED);
    this.opacity = MIN_OPACITY + Math.random() * (MAX_OPACITY - MIN_OPACITY);
    this.waveOffset = Math.random() * Math.PI * 2;
    this.waveSpeed = 0.5 + Math.random() * 1.5;
    this.baseX = this.x;
  }

  update(dt) {
    this.y -= this.speed * dt;
    this.x = this.baseX + Math.sin(this.waveOffset + performance.now() * 0.001 * this.waveSpeed) * WAVE_AMPLITUDE;

    // Reset when off screen
    if (this.y < -30) {
      this.reset();
    }
  }
}

/**
 * Draw a heart shape on the 2D context
 */
function drawHeart(ctx, x, y, size, opacity) {
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = '#FF4D6D';
  ctx.beginPath();

  const topCurveHeight = size * 0.3;
  ctx.moveTo(x, y + topCurveHeight);

  // Left curve
  ctx.bezierCurveTo(
    x, y,
    x - size / 2, y,
    x - size / 2, y + topCurveHeight
  );
  ctx.bezierCurveTo(
    x - size / 2, y + (size + topCurveHeight) / 2,
    x, y + (size + topCurveHeight) / 1.2,
    x, y + size
  );

  // Right curve
  ctx.bezierCurveTo(
    x, y + (size + topCurveHeight) / 1.2,
    x + size / 2, y + (size + topCurveHeight) / 2,
    x + size / 2, y + topCurveHeight
  );
  ctx.bezierCurveTo(
    x + size / 2, y,
    x, y,
    x, y + topCurveHeight
  );

  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Initialize the floating hearts system
 * @param {HTMLCanvasElement} canvas
 * @returns {{ destroy: Function }}
 */
export function initFloatingHearts(canvas) {
  const ctx = canvas.getContext('2d');
  let animationId;
  let hearts = [];
  let lastTime = performance.now();

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.scale(dpr, dpr);

    // Recreate hearts on resize
    hearts = [];
    for (let i = 0; i < HEART_COUNT; i++) {
      hearts.push(new Heart(window.innerWidth, window.innerHeight));
    }
  }

  function animate() {
    animationId = requestAnimationFrame(animate);

    const now = performance.now();
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    hearts.forEach((heart) => {
      heart.update(dt);
      drawHeart(ctx, heart.x, heart.y, heart.size, heart.opacity);
    });
  }

  resize();
  animate();

  window.addEventListener('resize', resize);

  return {
    destroy() {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    },
  };
}
