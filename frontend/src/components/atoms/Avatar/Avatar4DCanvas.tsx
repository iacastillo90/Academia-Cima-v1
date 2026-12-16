'use client';

import { useEffect, useRef, useState } from 'react';
import type { AvatarStage } from './Avatar';
import styles from './Avatar.module.css';

export interface Avatar4DCanvasProps {
  stage: AvatarStage;
  latent: boolean;
  size: number;
  label?: string;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  z: number;
  scale: number;
}

interface Mote {
  angle: number;
  radius: number;
  height: number;
  speed: number;
  riseSpeed: number;
  size: number;
  phase: number;
}

interface Palette {
  aura: [number, number, number];
  coreLight: [number, number, number];
  coreMid: [number, number, number];
  coreDark: [number, number, number];
  petalTip: [number, number, number];
  petalBase: [number, number, number];
  petalRim: [number, number, number];
  ring: [number, number, number];
}

const PALETTES: Record<AvatarStage, Palette> = {
  brotando: {
    aura: [242, 206, 118],
    coreLight: [255, 245, 208],
    coreMid: [236, 186, 86],
    coreDark: [188, 122, 42],
    petalTip: [134, 184, 122],
    petalBase: [74, 124, 72],
    petalRim: [212, 240, 186],
    ring: [164, 208, 138],
  },
  floreciendo: {
    aura: [244, 188, 94],
    coreLight: [255, 248, 224],
    coreMid: [240, 184, 82],
    coreDark: [198, 114, 54],
    petalTip: [255, 214, 128],
    petalBase: [218, 108, 68],
    petalRim: [255, 240, 198],
    ring: [246, 194, 96],
  },
  radiante: {
    aura: [255, 210, 102],
    coreLight: [255, 252, 236],
    coreMid: [246, 194, 84],
    coreDark: [208, 130, 44],
    petalTip: [255, 236, 168],
    petalBase: [236, 146, 66],
    petalRim: [255, 250, 226],
    ring: [255, 216, 118],
  },
};

const LATENT_PALETTE: Palette = {
  aura: [154, 147, 168],
  coreLight: [224, 218, 234],
  coreMid: [162, 154, 180],
  coreDark: [106, 98, 122],
  petalTip: [176, 168, 192],
  petalBase: [122, 114, 138],
  petalRim: [214, 208, 226],
  ring: [164, 156, 182],
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function mixRgb(a: [number, number, number], b: [number, number, number], t: number) {
  return `rgb(${Math.round(lerp(a[0], b[0], t))} ${Math.round(lerp(a[1], b[1], t))} ${Math.round(lerp(a[2], b[2], t))})`;
}

function mixRgba(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
  alpha: number,
) {
  return `rgb(${Math.round(lerp(a[0], b[0], t))} ${Math.round(lerp(a[1], b[1], t))} ${Math.round(lerp(a[2], b[2], t))} / ${alpha})`;
}

function rotate3D(v: Vec3, rx: number, ry: number, rz = 0): Vec3 {
  // Rotate around Z
  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  const x1 = v.x * cz - v.y * sz;
  const y1 = v.x * sz + v.y * cz;
  const z1 = v.z;

  // Rotate around Y (yaw)
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x2 = x1 * cy + z1 * sy;
  const y2 = y1;
  const z2 = -x1 * sy + z1 * cy;

  // Rotate around X (pitch)
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  return {
    x: x2,
    y: y2 * cx - z2 * sx,
    z: y2 * sx + z2 * cx,
  };
}

function project(v: Vec3, cx: number, cy: number, unit: number): Projected {
  const fov = 3.6;
  const scale = fov / (fov - v.z);
  return {
    x: cx + v.x * unit * scale,
    y: cy + v.y * unit * scale,
    z: v.z,
    scale,
  };
}

function createMotes(count: number): Mote[] {
  return Array.from({ length: count }, (_, i) => ({
    angle: (i / count) * Math.PI * 2,
    radius: 0.56 + ((i * 37) % 10) * 0.042,
    height: ((i * 53) % 100) / 100,
    speed: 0.35 + ((i * 19) % 7) * 0.07,
    riseSpeed: 0.14 + ((i * 23) % 5) * 0.03,
    size: 1.5 + (i % 3) * 0.85,
    phase: i * 0.9,
  }));
}

/**
 * Motor 4D interactivo para el compañero del estudiante:
 * profundidad 3D real (ordenación en Z, iluminación especular, anillos orbitales),
 * respiración temporal continua y seguimiento suave del cursor / toque.
 */
export function Avatar4DCanvas({ stage, latent, size, label }: Avatar4DCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ tx: 0, ty: 0, x: 0, y: 0, hover: false });
  const pulseRef = useRef(0);
  const stateRef = useRef({ stage, latent, latentMix: latent ? 1 : 0 });
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const prevLatent = stateRef.current.latent;
    stateRef.current.stage = stage;
    stateRef.current.latent = latent;
    if (prevLatent && !latent) {
      pulseRef.current = 1;
    }
  }, [stage, latent]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motes = createMotes(16);
    let raf = 0;
    let lastTime = performance.now();
    let t = 0;

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const { stage: curStage, latent: curLatent } = stateRef.current;
      const targetLatent = curLatent ? 1 : 0;
      stateRef.current.latentMix +=
        (targetLatent - stateRef.current.latentMix) * Math.min(1, dt * 3.5);
      const lMix = stateRef.current.latentMix;

      const pace = lerp(1, 0.52, lMix);
      if (!reduced) {
        t += dt * pace;
      }

      pulseRef.current = Math.max(0, pulseRef.current - dt * 1.15);
      const pulse = pulseRef.current;

      // Smooth pointer spring
      const p = pointer.current;
      p.x += (p.tx - p.x) * Math.min(1, dt * 8);
      p.y += (p.ty - p.y) * Math.min(1, dt * 8);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pxSize = Math.round(size * dpr);
      if (canvas.width !== pxSize || canvas.height !== pxSize) {
        canvas.width = pxSize;
        canvas.height = pxSize;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2 + (curStage === 'brotando' ? size * 0.02 : 0);
      const unit = size * 0.44;
      const pal = PALETTES[curStage];

      // 4D breathing + gentle ambient orbital sway + pointer 3D tilt
      const breath = reduced ? 0 : Math.sin(t * 1.35) * 0.045 + Math.sin(t * 2.7) * 0.012;
      const bloomBoost = pulse * 0.14;
      const rotY = p.x * 0.42 + (reduced ? 0 : Math.sin(t * 0.65) * 0.14);
      const rotX = -p.y * 0.34 + (reduced ? 0 : Math.cos(t * 0.5) * 0.1);
      const hoverFloat = reduced ? 0 : Math.sin(t * 1.1) * 0.035 - pulse * 0.05;

      // 1. Volumetric dawn aura behind everything
      const auraR = unit * (1.12 + breath * 1.6 + pulse * 0.28);
      const auraGrad = ctx.createRadialGradient(cx, cy, unit * 0.1, cx, cy, auraR);
      auraGrad.addColorStop(
        0,
        mixRgba(pal.aura, LATENT_PALETTE.aura, lMix, lerp(0.42, 0.16, lMix) + pulse * 0.25),
      );
      auraGrad.addColorStop(
        0.55,
        mixRgba(pal.aura, LATENT_PALETTE.aura, lMix, lerp(0.16, 0.06, lMix)),
      );
      auraGrad.addColorStop(1, 'rgb(255 255 255 / 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, auraR, 0, Math.PI * 2);
      ctx.fill();

      // 4D expanding harmonic pulse wave on click/restore
      if (pulse > 0.01) {
        const waveProg = 1 - pulse;
        const waveR = unit * (0.35 + waveProg * 0.85);
        ctx.strokeStyle = mixRgba(pal.ring, LATENT_PALETTE.ring, lMix, pulse * 0.65);
        ctx.lineWidth = Math.max(1.5, size * 0.018 * pulse);
        ctx.beginPath();
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Collect 3D drawables for depth-sorting
      type DrawItem = { z: number; draw: () => void };
      const drawables: DrawItem[] = [];

      // 2. Stem for brotando
      if (curStage === 'brotando') {
        const base = project(
          rotate3D({ x: 0, y: 0.24 + hoverFloat, z: -0.05 }, rotX, rotY),
          cx,
          cy,
          unit,
        );
        const mid = project(
          rotate3D({ x: 0.05, y: 0.52 + hoverFloat, z: 0.02 }, rotX, rotY),
          cx,
          cy,
          unit,
        );
        const tip = project(
          rotate3D({ x: -0.02, y: 0.84 + hoverFloat, z: 0 }, rotX, rotY),
          cx,
          cy,
          unit,
        );
        drawables.push({
          z: -0.08,
          draw: () => {
            ctx.strokeStyle = mixRgb(pal.petalBase, LATENT_PALETTE.petalBase, lMix);
            ctx.lineWidth = Math.max(2.5, unit * 0.085);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(base.x, base.y);
            ctx.quadraticCurveTo(mid.x, mid.y, tip.x, tip.y);
            ctx.stroke();
          },
        });
      }

      // 3. 3D Sculpted Petals
      const petalCount = curStage === 'brotando' ? 2 : curStage === 'floreciendo' ? 5 : 8;
      const ringTilt = curStage === 'brotando' ? 0.1 : 0.25;
      for (let i = 0; i < petalCount; i++) {
        const angle =
          curStage === 'brotando'
            ? (i === 0 ? -0.68 : 0.68) - Math.PI / 2
            : (i / petalCount) * Math.PI * 2 +
              (reduced ? 0 : t * (curStage === 'radiante' ? 0.22 : 0.08));

        const wave = reduced ? 0 : Math.sin(t * 1.9 + i * 1.25) * 0.09;
        const radialDist =
          (curStage === 'brotando' ? 0.42 : 0.54) + bloomBoost * 0.3 + breath * 0.4;
        const localPos: Vec3 = {
          x: Math.cos(angle) * radialDist,
          y: Math.sin(angle) * radialDist + hoverFloat + (curStage === 'brotando' ? 0.12 : 0),
          z: Math.sin(angle * 2 + (reduced ? 0 : t)) * ringTilt + wave * 0.4,
        };
        const worldPos = rotate3D(localPos, rotX, rotY);
        const pCenter = project(worldPos, cx, cy, unit);

        const baseAnchor = rotate3D(
          {
            x: Math.cos(angle) * 0.18,
            y: Math.sin(angle) * 0.18 + hoverFloat,
            z: 0,
          },
          rotX,
          rotY,
        );
        const pBase = project(baseAnchor, cx, cy, unit);

        const pLen = unit * (curStage === 'brotando' ? 0.36 : 0.42) * pCenter.scale;
        const pWid = unit * (curStage === 'brotando' ? 0.19 : 0.24) * pCenter.scale;
        const dirAngle = Math.atan2(pCenter.y - pBase.y, pCenter.x - pBase.x);

        drawables.push({
          z: worldPos.z,
          draw: () => {
            ctx.save();
            ctx.translate(pCenter.x, pCenter.y);
            ctx.rotate(dirAngle);

            const grad = ctx.createLinearGradient(-pLen * 0.5, 0, pLen * 0.5, 0);
            grad.addColorStop(0, mixRgba(pal.petalBase, LATENT_PALETTE.petalBase, lMix, 0.92));
            grad.addColorStop(0.55, mixRgba(pal.petalTip, LATENT_PALETTE.petalTip, lMix, 0.92));
            grad.addColorStop(1, mixRgba(pal.petalRim, LATENT_PALETTE.petalRim, lMix, 0.96));

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, 0, pLen * 0.52, pWid * 0.52, 0, 0, Math.PI * 2);
            ctx.fill();

            // Specular rim sheen on each 3D petal
            ctx.strokeStyle = mixRgba(
              pal.petalRim,
              LATENT_PALETTE.petalRim,
              lMix,
              lerp(0.55, 0.2, lMix),
            );
            ctx.lineWidth = Math.max(1, size * 0.01);
            ctx.stroke();
            ctx.restore();
          },
        });
      }

      // 4. 3D Gyroscopic Orbital Rings for floreciendo & radiante
      if (curStage !== 'brotando') {
        const ringCount = curStage === 'radiante' ? 2 : 1;
        for (let r = 0; r < ringCount; r++) {
          const segments = 28;
          const rRadius = (r === 0 ? 0.74 : 0.86) + breath * 0.5 + bloomBoost * 0.4;
          const tiltA = r === 0 ? 0.95 + (reduced ? 0 : Math.sin(t * 0.4) * 0.18) : -0.85;
          const spinA = (reduced ? 0.4 : t * (r === 0 ? 0.45 : -0.35)) + r * 1.2;

          for (let s = 0; s < segments; s++) {
            const a0 = (s / segments) * Math.PI * 2;
            const a1 = ((s + 1) / segments) * Math.PI * 2;
            const v0 = rotate3D(
              {
                x: Math.cos(a0) * rRadius,
                y: Math.sin(a0) * rRadius * 0.42,
                z: Math.sin(a0) * rRadius * 0.55,
              },
              rotX + tiltA * 0.35,
              rotY + spinA * 0.3,
              r === 0 ? 0.35 : -0.45,
            );
            const v1 = rotate3D(
              {
                x: Math.cos(a1) * rRadius,
                y: Math.sin(a1) * rRadius * 0.42,
                z: Math.sin(a1) * rRadius * 0.55,
              },
              rotX + tiltA * 0.35,
              rotY + spinA * 0.3,
              r === 0 ? 0.35 : -0.45,
            );
            const midZ = (v0.z + v1.z) * 0.5;
            const p0 = project({ ...v0, y: v0.y + hoverFloat }, cx, cy, unit);
            const p1 = project({ ...v1, y: v1.y + hoverFloat }, cx, cy, unit);
            const depthAlpha = THREE_CLAMP((midZ + 0.9) / 1.8, 0.14, 0.85) * lerp(1, 0.4, lMix);

            drawables.push({
              z: midZ,
              draw: () => {
                ctx.strokeStyle = mixRgba(pal.ring, LATENT_PALETTE.ring, lMix, depthAlpha);
                ctx.lineWidth = Math.max(1, size * (r === 0 ? 0.014 : 0.01) * p0.scale);
                ctx.beginPath();
                ctx.moveTo(p0.x, p0.y);
                ctx.lineTo(p1.x, p1.y);
                ctx.stroke();
              },
            });
          }
        }
      }

      // 5. 3D Volumetric Core Orb + Expressive 3D Face
      const coreWorld = rotate3D({ x: 0, y: hoverFloat, z: 0 }, rotX, rotY);
      const coreProj = project(coreWorld, cx, cy, unit);
      const coreR =
        unit *
        (curStage === 'brotando' ? 0.29 : 0.34) *
        (1 + breath * 0.9 + pulse * 0.1) *
        coreProj.scale;

      drawables.push({
        z: coreWorld.z,
        draw: () => {
          // Light source shifts subtly opposite to rotation for crisp 3D sphere illusion
          const lx = coreProj.x - coreR * (0.34 - p.x * 0.18);
          const ly = coreProj.y - coreR * (0.36 - p.y * 0.18);

          const sphereGrad = ctx.createRadialGradient(
            lx,
            ly,
            coreR * 0.08,
            coreProj.x,
            coreProj.y,
            coreR,
          );
          sphereGrad.addColorStop(0, mixRgb(pal.coreLight, LATENT_PALETTE.coreLight, lMix));
          sphereGrad.addColorStop(0.55, mixRgb(pal.coreMid, LATENT_PALETTE.coreMid, lMix));
          sphereGrad.addColorStop(1, mixRgb(pal.coreDark, LATENT_PALETTE.coreDark, lMix));

          ctx.save();
          ctx.shadowColor = mixRgba(pal.aura, LATENT_PALETTE.aura, lMix, lerp(0.55, 0.2, lMix));
          ctx.shadowBlur = coreR * 0.6;
          ctx.fillStyle = sphereGrad;
          ctx.beginPath();
          ctx.arc(coreProj.x, coreProj.y, coreR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Glossy Fresnel rim + specular catchlight
          ctx.strokeStyle = mixRgba(
            pal.coreLight,
            LATENT_PALETTE.coreLight,
            lMix,
            lerp(0.7, 0.25, lMix),
          );
          ctx.lineWidth = Math.max(1, size * 0.012);
          ctx.beginPath();
          ctx.arc(coreProj.x, coreProj.y, coreR - 0.5, 0, Math.PI * 2);
          ctx.stroke();

          // Face projected onto front surface of sphere so eyes & smile track in 3D!
          const faceShiftX = Math.sin(rotY) * coreR * 0.42;
          const faceShiftY = Math.sin(rotX) * coreR * 0.34;
          const fx = coreProj.x + faceShiftX;
          const fy = coreProj.y + faceShiftY;
          const eyeSpread = coreR * 0.36;
          const eyeY = fy - coreR * 0.06;

          // Natural blink every ~5s
          const blinkPhase = (t * 0.22) % 1;
          const isBlinking = !reduced && blinkPhase > 0.94 && blinkPhase < 0.985;
          const happyPulse = pulse > 0.2;

          ctx.fillStyle = '#181620';
          ctx.strokeStyle = '#181620';
          ctx.lineCap = 'round';

          if (curLatent || happyPulse) {
            ctx.lineWidth = Math.max(1.5, coreR * 0.095);
            const curveDir = happyPulse ? -1 : 1;
            const rEye = coreR * 0.14;
            [-1, 1].forEach((side) => {
              ctx.beginPath();
              ctx.arc(
                fx + side * eyeSpread,
                eyeY + (happyPulse ? 2 : 0),
                rEye,
                happyPulse ? Math.PI * 1.12 : 0.15,
                happyPulse ? Math.PI * 1.88 : Math.PI - 0.15,
              );
              ctx.stroke();
            });
            void curveDir;
          } else if (isBlinking) {
            ctx.lineWidth = Math.max(1.5, coreR * 0.09);
            [-1, 1].forEach((side) => {
              ctx.beginPath();
              ctx.moveTo(fx + side * eyeSpread - coreR * 0.1, eyeY);
              ctx.lineTo(fx + side * eyeSpread + coreR * 0.1, eyeY);
              ctx.stroke();
            });
          } else {
            const rxEye = coreR * 0.11;
            const ryEye = coreR * 0.145;
            [-1, 1].forEach((side) => {
              const ex = fx + side * eyeSpread;
              ctx.beginPath();
              ctx.ellipse(ex, eyeY, rxEye, ryEye, 0, 0, Math.PI * 2);
              ctx.fill();
              // Tiny joyful eye catchlight
              ctx.fillStyle = '#FFFDF7';
              ctx.beginPath();
              ctx.arc(ex - rxEye * 0.28, eyeY - ryEye * 0.28, rxEye * 0.35, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#181620';
            });
          }

          if (!curLatent) {
            ctx.lineWidth = Math.max(1.3, coreR * 0.085);
            ctx.beginPath();
            ctx.arc(fx, fy + coreR * 0.12, coreR * 0.2, 0.25, Math.PI - 0.25);
            ctx.stroke();
          }
        },
      });

      // 6. Orbiting 3D Stardust Motes
      const activeMotes = curLatent
        ? 4
        : curStage === 'brotando'
          ? 7
          : curStage === 'floreciendo'
            ? 11
            : 16;
      for (let i = 0; i < activeMotes; i++) {
        const m = motes[i];
        const life = reduced ? m.height : (m.height + t * m.riseSpeed) % 1;
        const theta = m.angle + (reduced ? 0 : t * m.speed);
        const yPos = 0.72 - life * 1.48;
        const rMod = m.radius * (0.85 + Math.sin(life * Math.PI) * 0.28);
        const mVec = rotate3D(
          { x: Math.cos(theta) * rMod, y: yPos, z: Math.sin(theta) * rMod },
          rotX * 0.6,
          rotY * 0.6,
        );
        const mProj = project(mVec, cx, cy, unit);
        const fade = Math.sin(life * Math.PI);
        const alpha = fade * lerp(0.9, 0.35, lMix);

        drawables.push({
          z: mVec.z,
          draw: () => {
            const mr = m.size * (size / 110) * mProj.scale * (0.7 + fade * 0.4);
            ctx.fillStyle = mixRgba(pal.coreLight, LATENT_PALETTE.coreLight, lMix, alpha);
            ctx.beginPath();
            ctx.arc(mProj.x, mProj.y, Math.max(1, mr), 0, Math.PI * 2);
            ctx.fill();
          },
        });
      }

      // Painter's algorithm: sort back-to-front by Z depth
      drawables.sort((a, b) => a.z - b.z);
      for (const item of drawables) {
        item.draw();
      }

      ctx.restore();
      if (!reduced) {
        raf = requestAnimationFrame(drawFrame);
      }
    };

    raf = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(raf);
  }, [size, reduced]);

  return (
    <div
      className={styles.stage4d}
      style={{ width: size, height: size }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointer.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        pointer.current.hover = true;
      }}
      onPointerLeave={() => {
        pointer.current.tx = 0;
        pointer.current.ty = 0;
        pointer.current.hover = false;
      }}
      onClick={() => {
        pulseRef.current = 1;
      }}
    >
      <canvas
        ref={canvasRef}
        className={styles.canvas4d}
        width={size}
        height={size}
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
      />
    </div>
  );
}

function THREE_CLAMP(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}
