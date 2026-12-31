import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';

const ROMANTIC_PALETTE = [
  '#f9a8d4', // soft pink
  '#f6d3a5', // rose gold
  '#fde68a', // champagne gold
  '#d8b4fe', // lavender
  '#fda4af', // blush rose
  '#fff1f2', // pearl white
];

const FireworksCanvas = forwardRef(function FireworksCanvas(
  { active = true, celebratory = false, lowPower = false },
  ref
) {
  const canvasRef = useRef(null);
  const spawnBurstRef = useRef(() => {});
  const burstTimersRef = useRef([]);
  const celebratingRef = useRef(celebratory);
  celebratingRef.current = celebratory;

  useImperativeHandle(ref, () => ({
    burst(count = 3) {
      for (let i = 0; i < count; i += 1) {
        const timer = setTimeout(() => spawnBurstRef.current(), i * 220);
        burstTimersRef.current.push(timer);
      }
    },
  }));

  useEffect(() => {
    if (!active) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let lastLaunch = 0;

    const rockets = [];
    const particles = [];
    const confetti = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnBurst = (x, y, customColor) => {
      const bx = typeof x === 'number' ? x : width * (0.18 + Math.random() * 0.64);
      const by = typeof y === 'number' ? y : height * (0.16 + Math.random() * 0.34);
      const color =
        customColor ||
        ROMANTIC_PALETTE[Math.floor(Math.random() * ROMANTIC_PALETTE.length)];
      const secondary =
        ROMANTIC_PALETTE[Math.floor(Math.random() * ROMANTIC_PALETTE.length)];
      const count = lowPower ? 28 : celebratingRef.current ? 64 : 44;

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = (1.4 + Math.random() * 4.0) * (lowPower ? 0.85 : 1);
        particles.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.014,
          size: 1.4 + Math.random() * 2.1,
          color: i % 3 === 0 ? secondary : color,
        });
      }

      const confettiCount = lowPower ? 6 : 14;
      for (let i = 0; i < confettiCount; i += 1) {
        confetti.push({
          x: bx + (Math.random() - 0.5) * 30,
          y: by + (Math.random() - 0.5) * 30,
          vx: (Math.random() - 0.5) * 2.4,
          vy: 0.8 + Math.random() * 1.8,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.15,
          alpha: 0.9,
          color: i % 2 === 0 ? '#fde68a' : '#f9a8d4',
        });
      }
    };

    const spawnRocket = () => {
      rockets.push({
        x: width * (0.15 + Math.random() * 0.7),
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -(7.8 + Math.random() * 3.0),
        targetY: height * (0.12 + Math.random() * 0.34),
        color: ROMANTIC_PALETTE[Math.floor(Math.random() * ROMANTIC_PALETTE.length)],
      });
    };

    spawnBurstRef.current = spawnBurst;
    resize();
    window.addEventListener('resize', resize);

    const animate = (timestamp) => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      const cadence = lowPower ? 2200 : celebratingRef.current ? 650 : 1550;
      if (!prefersReducedMotion && timestamp - lastLaunch > cadence) {
        lastLaunch = timestamp;
        spawnRocket();
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const rocket = rockets[i];
        rocket.x += rocket.vx;
        rocket.y += rocket.vy;
        rocket.vy *= 0.985;

        ctx.beginPath();
        ctx.arc(rocket.x, rocket.y, 2.1, 0, Math.PI * 2);
        ctx.fillStyle = rocket.color;
        ctx.fill();

        if (rocket.y <= rocket.targetY || rocket.vy > -1.8) {
          spawnBurst(rocket.x, rocket.y, rocket.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const particle = particles[i];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx *= 0.97;
        particle.vy = particle.vy * 0.97 + 0.04;
        particle.alpha -= particle.decay;

        if (particle.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = particle.alpha;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      for (let i = confetti.length - 1; i >= 0; i -= 1) {
        const piece = confetti[i];
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.rot += piece.vRot;
        piece.alpha -= 0.008;

        if (piece.alpha <= 0 || piece.y > height + 20) {
          confetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = piece.alpha;
        ctx.translate(piece.x, piece.y);
        ctx.rotate(piece.rot);
        ctx.fillStyle = piece.color;
        ctx.fillRect(-3, -1.5, 6, 3);
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      burstTimersRef.current.forEach(clearTimeout);
      burstTimersRef.current = [];
      spawnBurstRef.current = () => {};
    };
  }, [active, lowPower]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
      aria-hidden="true"
    />
  );
});

export default FireworksCanvas;
