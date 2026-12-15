# Movimiento

## Principios (UX.md §5)

1. **La luz sube, nunca rebota.** El movimiento principal es ascendente y sereno. Sin rebotes ni sobreimpulsos.
2. **Curvas**: `--ease-ascenso: cubic-bezier(0.22, 1, 0.36, 1)` para entradas; `--ease-respiro: cubic-bezier(0.45, 0, 0.55, 1)` para bucles.
3. **Duraciones**: `--dur-micro` 150 ms · `--dur-ui` 250 ms · `--dur-vista` 400 ms · `--dur-celebracion` 1000 ms (rango 800–1200).
4. **Respiración**: lo vivo (avatar, niebla) respira en bucles de 4 a 6 s (`--dur-respiro` 5 s).
5. **Celebrar con luz**: resplandor, halo y partículas que suben.
6. **El trabajo no espera**: en profesor y admin nada bloquea más de 250 ms.
7. **`prefers-reduced-motion`**: todo tiene versión estática equivalente. Obligatorio.

## Herramienta según el caso

| Caso | Herramienta | Notas |
|---|---|---|
| Botones, check-in, calificación, toasts, listas | `motion` (`motion/react`) o CSS | Preferir CSS si basta con una transición |
| Coreografía de scroll de la portada | `gsap` + `@gsap/react` (`useGSAP`) + ScrollTrigger | Solo portada y onboarding |
| Scroll suave | `lenis` | Solo en la portada; nunca dentro de la plataforma |
| Avatar y celebraciones | `@rive-app/react-canvas` | Máquina de estados; ver `avatar.md` |
| Escenas 3D | `@react-three/fiber` + `@react-three/drei` | Solo cliente; ver `3d-pipeline.md` |
| Cambio de vista | View Transitions API con respaldo de `motion` | 400 ms |

## Ejemplos

CSS con tokens:

```css
.button {
  transition:
    background-color var(--dur-micro) var(--ease-ascenso),
    transform var(--dur-micro) var(--ease-ascenso);
}
.button:active { transform: translateY(1px); }

@media (prefers-reduced-motion: reduce) {
  .button { transition: none; }
}
```

Entrada ascendente con `motion`:

```tsx
'use client';
import { motion, useReducedMotion } from 'motion/react';

export function Rise({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

Scroll de la portada con GSAP:

```tsx
'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FogReveal() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to('.fog-layer', {
        yPercent: -30, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    });
  }, { scope: root });
  return <div ref={root}>{/* capas */}</div>;
}
```

## Qué no hacer

- Entradas fade-and-slide en cada sección o hover en cada tarjeta: un solo momento orquestado por pantalla.
- Animaciones que bloquean el trabajo, sonidos que interrumpen, confeti.
