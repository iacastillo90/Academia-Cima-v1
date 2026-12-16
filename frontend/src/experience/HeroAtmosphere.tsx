'use client';

import { useEffect, useRef, type MutableRefObject } from 'react';
import styles from './HeroScene.module.css';

export interface HeroAtmosphereProps {
  progress: MutableRefObject<number>;
  pointer: MutableRefObject<{ x: number; y: number; tx: number; ty: number }>;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  alpha: number;
}

interface CloudWisp {
  x: number;
  y: number;
  rx: number;
  ry: number;
  side: -1 | 1;
  speed: number;
  alpha: number;
}

/**
 * Capa atmosférica interactiva instantánea (sin bloqueo de CPU ni carga diferida pesada):
 * rayos solares dinámicos que responden al cursor, niebla que se abre con el scroll
 * y partículas de luz del alba ascendiendo a 60 fps.
 */
export function HeroAtmosphere({ progress, pointer }: HeroAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: Particle[] = Array.from({ length: 64 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      z: 0.35 + ((i * 19) % 10) * 0.065,
      r: 1.2 + (i % 4) * 0.75,
      vy: 0.018 + ((i * 29) % 7) * 0.005,
      vx: (((i * 17) % 11) - 5) * 0.0018,
      phase: i * 0.7,
      alpha: 0.3 + ((i * 13) % 7) * 0.08,
    }));

    const clouds: CloudWisp[] = [
      { x: 0.22, y: 0.74, rx: 0.42, ry: 0.14, side: -1, speed: 0.012, alpha: 0.22 },
      { x: 0.76, y: 0.7, rx: 0.46, ry: 0.15, side: 1, speed: 0.009, alpha: 0.2 },
      { x: 0.48, y: 0.84, rx: 0.52, ry: 0.16, side: -1, speed: 0.007, alpha: 0.26 },
      { x: 0.62, y: 0.58, rx: 0.35, ry: 0.11, side: 1, speed: 0.011, alpha: 0.14 },
    ];

    let raf = 0;
    let last = performance.now();
    let t = 0;
    let visible = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    io.observe(canvas);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w > 0 && h > 0) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (visible) {
        t += dt;
        const p = pointer.current;
        p.x += (p.tx - p.x) * Math.min(1, dt * 6);
        p.y += (p.ty - p.y) * Math.min(1, dt * 6);

        const open = progress.current;
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        const dpr = canvas.width / Math.max(1, w);

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        // 1. Volumetric golden sunrise glow anchored near the sun peak (68%, 27%)
        const sunX = w * (0.68 + p.x * 0.035);
        const sunY = h * (0.27 + p.y * 0.025 - open * 0.08);
        const sunR = Math.max(w, h) * 0.55;
        const sunGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR);
        sunGrad.addColorStop(0, 'rgb(255 232 164 / 0.28)');
        sunGrad.addColorStop(0.35, 'rgb(245 190 92 / 0.14)');
        sunGrad.addColorStop(1, 'rgb(245 190 92 / 0)');
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, w, h);

        // 2. Soft diagonal sunbeams reacting gently to time & cursor
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        for (let i = 0; i < 4; i++) {
          const baseAngle = 0.48 + i * 0.24 + Math.sin(t * 0.35 + i) * 0.03 + p.x * 0.05;
          const beamLen = Math.max(w, h) * 1.15;
          const spread = 0.08 + (i % 2) * 0.04;
          const bx = sunX + Math.cos(baseAngle) * beamLen;
          const by = sunY + Math.sin(baseAngle) * beamLen;
          const beamGrad = ctx.createLinearGradient(sunX, sunY, bx, by);
          beamGrad.addColorStop(0, `rgb(255 224 148 / ${0.12 - i * 0.015})`);
          beamGrad.addColorStop(0.65, 'rgb(248 192 98 / 0.03)');
          beamGrad.addColorStop(1, 'rgb(248 192 98 / 0)');
          ctx.fillStyle = beamGrad;
          ctx.beginPath();
          ctx.moveTo(sunX, sunY);
          ctx.lineTo(
            sunX + Math.cos(baseAngle - spread) * beamLen,
            sunY + Math.sin(baseAngle - spread) * beamLen,
          );
          ctx.lineTo(
            sunX + Math.cos(baseAngle + spread) * beamLen,
            sunY + Math.sin(baseAngle + spread) * beamLen,
          );
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // 3. Drifting cloud mist wisps that part smoothly on scroll
        for (let i = 0; i < clouds.length; i++) {
          const c = clouds[i];
          const cx =
            w * c.x +
            Math.sin(t * c.speed * 10 + i * 2) * w * 0.04 +
            c.side * open * w * 0.28 +
            p.x * w * 0.02 * (i % 2 ? 1 : -1);
          const cy = h * c.y + open * h * 0.08 + p.y * h * 0.015;
          const rx = w * c.rx;
          const ry = h * c.ry;
          const alpha = c.alpha * (1 - open * 0.78);
          if (alpha <= 0.005) continue;

          ctx.save();
          ctx.translate(cx, cy);
          ctx.scale(1, ry / Math.max(1, rx));
          const cGrad = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
          cGrad.addColorStop(0, `rgb(255 244 224 / ${alpha})`);
          cGrad.addColorStop(0.55, `rgb(228 234 242 / ${alpha * 0.5})`);
          cGrad.addColorStop(1, 'rgb(228 234 242 / 0)');
          ctx.fillStyle = cGrad;
          ctx.beginPath();
          ctx.arc(0, 0, rx, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 4. Rising golden light motes (la luz sube, nunca rebota)
        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          pt.y -= pt.vy * dt;
          pt.x += pt.vx * dt + Math.sin(t * 0.8 + pt.phase) * 0.00025;
          if (pt.y < -0.04) pt.y = 1.04;
          if (pt.x < -0.04) pt.x = 1.04;
          if (pt.x > 1.04) pt.x = -0.04;

          const px = pt.x * w + p.x * w * 0.025 * pt.z;
          const py = pt.y * h + p.y * h * 0.02 * pt.z;
          const radius = pt.r * pt.z;
          const flicker = 0.72 + Math.sin(t * 2.2 + pt.phase) * 0.28;
          const a = pt.alpha * flicker;

          ctx.fillStyle = `rgb(255 236 178 / ${a})`;
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [progress, pointer]);

  return <canvas ref={canvasRef} className={styles.atmosphere} aria-hidden="true" />;
}
