'use client';

import { useEffect, useRef } from 'react';
import { HeroAtmosphere } from './HeroAtmosphere';
import styles from './HeroScene.module.css';

export interface HeroSceneProps {
  /** El elemento cuya salida de la vista marca el final del ascenso. */
  heroId: string;
}

/**
 * Fondo interactivo instantáneo del hero:
 * - Imagen 4K del monte al amanecer visible en el primer cuadro (sin demoras de carga).
 * - Paralaje 3D suave al mover el cursor y apertura de niebla al hacer scroll.
 * - Atmósfera viva en Canvas con rayos solares y partículas de luz ascendentes.
 */
export function HeroScene({ heroId }: HeroSceneProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const hero = document.getElementById(heroId);
    if (!hero) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateParallax = () => {
      const layer = layerRef.current;
      if (!layer || reduced) return;
      const p = progress.current;
      const dx = -pointer.current.tx * 14;
      const dy = -pointer.current.ty * 10 - p * 22;
      const scale = 1.06 + p * 0.06;
      layer.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    };

    const onScroll = () => {
      const height = hero.offsetHeight || 1;
      progress.current = Math.min(1, Math.max(0, window.scrollY / height));
      updateParallax();
    };

    const onMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      updateParallax();
    };

    const onLeave = () => {
      pointer.current.tx = 0;
      pointer.current.ty = 0;
      updateParallax();
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    if (!reduced) {
      hero.addEventListener('pointermove', onMove, { passive: true });
      hero.addEventListener('pointerleave', onLeave, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, [heroId]);

  return (
    <div className={styles.stage} data-hero-media="interactive-4k">
      <div ref={layerRef} className={styles.backdropLayer}>
        <picture>
          <source
            type="image/webp"
            srcSet="/assets/img/hero-monte.webp 1920w, /assets/img/hero-monte-4k.webp 3840w"
            sizes="100vw"
          />
          <img
            className={styles.media}
            src="/assets/img/hero-monte.webp"
            alt=""
            width={3840}
            height={2160}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <div className={styles.scrim} aria-hidden="true" />
      <HeroAtmosphere progress={progress} pointer={pointer} />
    </div>
  );
}
