'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { CLASSES } from '@/lib/demo/academy';
import styles from './ClassTabs.module.css';

/** Qué se enseña en cada instrumento: pestañas con foto 4K, temario, edades y profesor. */
export function ClassTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = CLASSES.length - 1;
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
      next = active === last ? 0 : active + 1;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
      next = active === 0 ? last : active - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className={styles.tabs}>
      <div role="tablist" aria-label="Instrumentos" className={styles.list}>
        {CLASSES.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${c.id}`}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            data-instrument={c.id}
            data-sim={`clase-${c.id}`}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- exportación estática */}
            <img
              src={`${c.image}-640.webp`}
              alt=""
              width={48}
              height={48}
              className={styles.thumb}
              aria-hidden="true"
            />
            <span>{c.name}</span>
          </button>
        ))}
      </div>

      {CLASSES.map((c, i) => (
        <div
          key={c.id}
          role="tabpanel"
          id={`panel-${c.id}`}
          aria-labelledby={`tab-${c.id}`}
          tabIndex={0}
          hidden={i !== active}
          className={styles.panel}
          data-instrument={c.id}
        >
          <figure className={styles.figure}>
            <picture>
              <source
                type="image/webp"
                srcSet={`${c.image}-640.webp 640w, ${c.image}.webp 1600w, ${c.image}-4k.webp 3200w`}
                sizes="(min-width: 60rem) 40rem, 100vw"
              />
              <img
                src={`${c.image}.webp`}
                alt={c.imageAlt}
                width={1600}
                height={1200}
                loading="lazy"
                decoding="async"
                className={styles.image}
              />
            </picture>
          </figure>
          <div className={styles.body}>
            <h3 className={styles.headline}>{c.headline}</h3>
            <p className={styles.summary}>{c.summary}</p>
            <h4 className={styles.subhead}>Qué vas a aprender</h4>
            <ul className={styles.learn}>
              {c.learn.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <dl className={styles.facts}>
              <div>
                <dt>Edades</dt>
                <dd>{c.ages}</dd>
              </div>
              <div>
                <dt>Profesor</dt>
                <dd>{c.teacher}</dd>
              </div>
              <div>
                <dt>Niveles</dt>
                <dd>Del 1 al 9</dd>
              </div>
            </dl>
          </div>
        </div>
      ))}
    </div>
  );
}
