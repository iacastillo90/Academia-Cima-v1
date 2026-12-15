'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import styles from './HeroScene.module.css';

const MountainScene = dynamic(() => import('./MountainScene'), { ssr: false });

const VIDEO = '/assets/video/portada-monte';
const POSTER = `${VIDEO}.jpg`;

type Mode = 'pending' | '3d' | 'video' | 'still';

/**
 * Elige cómo mostrar el monte:
 * - 3D cuando hay WebGL y un equipo con margen.
 * - Video en bucle cuando no hay WebGL, el equipo es modesto o el 3D no va fluido.
 * - Imagen fija con movimiento reducido o ahorro de datos.
 */
function pickMode(): Mode {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'still';
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return 'still';
  if ((nav.hardwareConcurrency ?? 4) <= 2 || (nav.deviceMemory ?? 4) <= 2) return 'video';
  try {
    const canvas = document.createElement('canvas');
    return canvas.getContext('webgl2') || canvas.getContext('webgl') ? '3d' : 'video';
  } catch {
    return 'video';
  }
}

export interface HeroSceneProps {
  /** El elemento cuya salida de la vista marca el final del ascenso. */
  heroId: string;
}

/**
 * Capa del monte en el hero. Llega después del contenido (carga diferida) y encima del
 * respaldo de niebla en CSS, que es lo que se ve mientras carga.
 */
export function HeroScene({ heroId }: HeroSceneProps) {
  const [mode, setMode] = useState<Mode>('pending');
  const progress = useRef(0);

  useEffect(() => {
    // Primero el contenido; el monte cuando el navegador esté libre.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
    idle(() => setMode(pickMode()));
  }, []);

  useEffect(() => {
    if (mode !== '3d') return;
    const hero = document.getElementById(heroId);
    if (!hero) return;
    const onScroll = () => {
      const height = hero.offsetHeight || 1;
      progress.current = Math.min(1, Math.max(0, window.scrollY / height));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mode, heroId]);

  if (mode === '3d') return <MountainScene progress={progress} onSlow={() => setMode('video')} />;
  if (mode === 'video') {
    return (
      <video
        className={styles.media}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={POSTER}
        data-hero-media="video"
      >
        <source src={`${VIDEO}.webm`} type="video/webm" />
        <source src={`${VIDEO}.mp4`} type="video/mp4" />
      </video>
    );
  }
  if (mode === 'still') {
    // eslint-disable-next-line @next/next/no-img-element -- exportación estática, sin optimizador
    return <img className={styles.media} src={POSTER} alt="" data-hero-media="still" />;
  }
  return null;
}
