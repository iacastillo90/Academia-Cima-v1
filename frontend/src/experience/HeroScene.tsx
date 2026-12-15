'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

const MountainScene = dynamic(() => import('./MountainScene'), { ssr: false });

/** ¿Vale la pena el 3D aquí? Sin WebGL, con movimiento reducido o en equipos modestos, no. */
function canRender3D() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number };
  if ((nav.hardwareConcurrency ?? 4) <= 2 || (nav.deviceMemory ?? 4) <= 2) return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export interface HeroSceneProps {
  /** El elemento cuya salida de la vista marca el final del ascenso. */
  heroId: string;
}

/**
 * Capa 3D del hero. Llega después del contenido (carga diferida) y encima del respaldo
 * estático de niebla, que es lo que se ve mientras carga o si no hay 3D.
 */
export function HeroScene({ heroId }: HeroSceneProps) {
  const [enabled, setEnabled] = useState(false);
  const progress = useRef(0);

  useEffect(() => {
    if (!canRender3D()) return;
    // Primero el contenido; el 3D cuando el navegador esté libre.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
    idle(() => setEnabled(true));
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const hero = document.getElementById(heroId);
    if (!hero) return;
    const onScroll = () => {
      const height = hero.offsetHeight || 1;
      progress.current = Math.min(1, Math.max(0, window.scrollY / height));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [enabled, heroId]);

  if (!enabled) return null;
  return <MountainScene progress={progress} />;
}
