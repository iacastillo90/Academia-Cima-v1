'use client';

import { useEffect, useRef, useState } from 'react';
import { LEVELS } from '@/lib/demo/catalog';
import styles from './RouteReveal.module.css';

const STEP_MS = 580;

/**
 * Ruta interactiva de 9 niveles:
 * - Al entrar en vista, sube animada del 1 al 9 iluminando cada tramo y cambiando su fotografía.
 * - Al hacer clic en cualquier número (o usar Anterior/Siguiente), fija ese tramo y muestra
 *   su foto y descripción breve en el panel derecho.
 */
export function RouteReveal() {
  const container = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(1);
  const [active, setActive] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  const startedOnce = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || startedOnce.current) return;
        startedOnce.current = true;
        io.disconnect();
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          setLit(LEVELS.length);
          setActive(LEVELS.length);
          return;
        }
        setLit(1);
        setActive(1);
        setPlaying(true);
      },
      { threshold: 0.28 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || reduced) return;
    const timer = window.setInterval(() => {
      setActive((prev) => {
        const next = prev + 1;
        if (next >= LEVELS.length) {
          window.clearInterval(timer);
          setLit(LEVELS.length);
          setPlaying(false);
          return LEVELS.length;
        }
        setLit((l) => Math.max(l, next));
        return next;
      });
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [playing, reduced]);

  function selectLevel(num: number) {
    setPlaying(false);
    setLit(LEVELS.length);
    setActive(num);
  }

  function replay() {
    if (reduced) {
      setLit(LEVELS.length);
      setActive(LEVELS.length);
      return;
    }
    setLit(1);
    setActive(1);
    setPlaying(true);
  }

  const current = LEVELS[active - 1] ?? LEVELS[0];
  // Se muestra de la cima (9) hacia abajo (1): se lee como un monte que se sube.
  const levels = [...LEVELS].reverse();

  return (
    <div ref={container} className={styles.layout}>
      <ol className={styles.route} reversed aria-label="Ruta de 9 niveles">
        {levels.map((level) => {
          const isLit = level.number <= lit;
          const isActive = level.number === active;
          return (
            <li
              key={level.number}
              className={styles.step}
              data-lit={isLit || undefined}
              data-active={isActive || undefined}
              style={{ ['--step' as string]: level.number }}
            >
              <button
                type="button"
                className={styles.stepButton}
                aria-current={isActive ? 'step' : undefined}
                aria-pressed={isActive}
                onClick={() => selectLevel(level.number)}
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
              </button>
            </li>
          );
        })}
      </ol>

      <aside className={styles.preview} aria-live="polite" aria-label="Detalle del tramo elegido">
        <div className={styles.card}>
          <div className={styles.figure}>
            {LEVELS.map((level) => (
              /* eslint-disable-next-line @next/next/no-img-element -- exportación estática */
              <img
                key={level.number}
                src={level.image}
                alt={level.number === active ? level.imageAlt : ''}
                width={1600}
                height={1200}
                loading={level.number === 1 ? 'eager' : 'lazy'}
                decoding="async"
                className={styles.photo}
                data-active={level.number === active || undefined}
                aria-hidden={level.number === active ? undefined : true}
              />
            ))}
            <span className={styles.badge}>
              Tramo {current.number} de {LEVELS.length}
            </span>
          </div>

          <div className={styles.cardBody}>
            <div className={styles.cardHead}>
              <h3 className={styles.cardTitle}>{current.name}</h3>
              <p className={styles.cardTag}>{current.line}</p>
            </div>
            <p className={styles.cardDesc}>{current.detail}</p>

            <div className={styles.controls}>
              <div className={styles.navGroup}>
                <button
                  type="button"
                  className={styles.navBtn}
                  disabled={active <= 1}
                  onClick={() => selectLevel(active - 1)}
                >
                  Anterior
                </button>
                <button
                  type="button"
                  className={styles.navBtn}
                  disabled={active >= LEVELS.length}
                  onClick={() => selectLevel(active + 1)}
                >
                  Siguiente
                </button>
              </div>
              <button type="button" className={styles.replayBtn} onClick={replay}>
                {playing ? 'Subiendo...' : 'Ver ascenso 1 al 9'}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
