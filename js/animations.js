/* ═══════════════════════════════════════════════════
   Fortune Fries — Animations Engine
   Shake effects, confetti, device motion
   ═══════════════════════════════════════════════════ */

const Animations = {

  startCupShake(duration, onComplete) {
    const cup = document.getElementById('cup-image');
    const sound = document.getElementById('shake-sound');
    if (!cup) return;

    cup.classList.add('shaking');

    // Sound text pop
    if (sound) {
      sound.classList.add('show');
      setTimeout(() => sound.classList.remove('show'), 600);
    }

    // Try vibration API
    if (navigator.vibrate) {
      navigator.vibrate([50, 30, 50, 30, 50, 30, 50]);
    }

    setTimeout(() => {
      cup.classList.remove('shaking');
      if (onComplete) onComplete();
    }, duration || 1500);
  },

  revealFortuneStick(number) {
    const stick = document.querySelector('.fortune-stick-anim');
    if (stick) {
      stick.setAttribute('data-num', number);
      stick.classList.add('revealed');
      setTimeout(() => stick.classList.remove('revealed'), 2000);
    }
  },

  fireConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    const particles = [];
    const colors = ['#16924A', '#FFC107', '#F58220', '#E53935', '#FFFFFF'];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * -0.5,
        w: Math.random() * 8 + 4,
        h: Math.random() * 6 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 3,
        vy: Math.random() * 3 + 2,
        spin: (Math.random() - 0.5) * 0.15,
        angle: Math.random() * Math.PI * 2,
        opacity: 1,
      });
    }

    let frame = 0;
    const maxFrames = 180;

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.spin;
        p.vy += 0.03;

        if (frame > maxFrames - 40) {
          p.opacity = Math.max(0, p.opacity - 0.025);
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
        ctx.restore();
      }

      if (frame < maxFrames) {
        requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    animate();
  },

  setupDeviceMotion(onShake) {
    let lastAccel = 0;
    let shakeTimeout = null;

    const handler = (e) => {
      const acc = e.accelerationIncludingGravity;
      if (!acc) return;
      const total = Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);
      const delta = Math.abs(total - lastAccel);
      lastAccel = total;

      if (delta > 25 && !shakeTimeout) {
        shakeTimeout = setTimeout(() => { shakeTimeout = null; }, 1500);
        if (onShake) onShake();
      }
    };

    // iOS 13+ requires permission
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      document.body.addEventListener('click', () => {
        DeviceMotionEvent.requestPermission()
          .then(state => { if (state === 'granted') window.addEventListener('devicemotion', handler); })
          .catch(() => {});
      }, { once: true });
    } else if (typeof DeviceMotionEvent !== 'undefined') {
      window.addEventListener('devicemotion', handler);
    }
  },
};
