'use client';

import { useEffect, useRef, useState } from 'react';
import { LEVELS } from '@/lib/demo/catalog';
import styles from '../portada.module.css';

/** La ruta de 9 niveles: los tramos se iluminan de abajo hacia arriba al entrar en vista. */
export function RouteReveal() {
  const list = useRef<HTMLOListElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer: number | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (reduced) {
          setLit(LEVELS.length);
          return;
        }
        let n = 0;
        timer = window.setInterval(() => {
          n += 1;
          setLit(n);
          if (n >= LEVELS.length) window.clearInterval(timer);
        }, 140);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  // Se muestra de la cima (9) hacia abajo (1): se lee como un monte que se sube.
  const levels = [...LEVELS].reverse();
  return (
    <ol ref={list} className={styles.route} reversed aria-label="Ruta de 9 niveles">
      {levels.map((level) => (
        <li
          key={level.number}
          className={styles.step}
          data-lit={level.number <= lit || undefined}
          style={{ ['--step' as string]: level.number }}
        >
          <span className={styles.stepNumber} aria-hidden="true">
            {level.number}
          </span>
          <span className={styles.stepBody}>
            <span className={styles.stepName}>
              <span className="visually-hidden">Nivel {level.number}: </span>
              {level.name}
            </span>
            <span className={styles.stepLine}>{level.line}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
