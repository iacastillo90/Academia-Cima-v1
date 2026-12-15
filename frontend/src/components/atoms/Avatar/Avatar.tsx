import type { CSSProperties } from 'react';
import styles from './Avatar.module.css';

export type AvatarStage = 'brotando' | 'floreciendo' | 'radiante';

export interface AvatarProps {
  stage: AvatarStage;
  /** Capa latente: pierde brillo, nunca muere ni retrocede de etapa (D-016). */
  latent?: boolean;
  size?: number;
  /** Nombre accesible; si falta, el avatar es decorativo. */
  label?: string;
  /**
   * Vida completa (pétalos que se mecen, luz que sube, parpadeo). Por defecto solo en
   * tamaños grandes: en las listas de los paneles basta con que respire.
   */
  alive?: boolean;
}

const PETALS: Record<AvatarStage, number> = { brotando: 2, floreciendo: 5, radiante: 8 };
const MOTES: Record<AvatarStage, number> = { brotando: 2, floreciendo: 4, radiante: 6 };

/**
 * El compañero del estudiante, en SVG animado con CSS (respaldo del Rive de UX.md).
 * Respira, mece sus pétalos, parpadea y suelta luz que sube; latente, se mueve más lento
 * y entrecierra los ojos, sin castigo. Con movimiento reducido queda quieto.
 */
export function Avatar({ stage, latent = false, size = 96, label, alive }: AvatarProps) {
  const petals = PETALS[stage];
  const full = alive ?? size >= 64;
  const classes = [styles.avatar, styles[stage], latent && styles.latent, full && styles.alive]
    .filter(Boolean)
    .join(' ');
  const sprout = stage === 'brotando';
  const coreR = sprout ? 10 : 12;

  return (
    <svg
      className={classes}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {stage === 'radiante' && <circle className={styles.halo} cx="50" cy="50" r="46" />}
      {full &&
        Array.from({ length: latent ? 1 : MOTES[stage] }, (_, i) => (
          <circle
            key={`m${i}`}
            className={styles.mote}
            cx={22 + ((i * 37) % 56)}
            cy={62 + ((i * 13) % 20)}
            r={i % 2 ? 1.6 : 2.2}
            style={{ '--i': i } as CSSProperties}
          />
        ))}
      <g className={styles.breath}>
        {sprout && <path className={styles.stem} d="M50 60 C 49 72, 52 80, 50 92" />}
        <g className={styles.ring}>
          {Array.from({ length: petals }, (_, i) => (
            <g key={i} transform={`rotate(${sprout ? -35 + i * 70 : (360 / petals) * i} 50 50)`}>
              <ellipse
                className={styles.petal}
                cx="50"
                cy={sprout ? 34 : 28}
                rx={sprout ? 7 : 9}
                ry={sprout ? 13 : 17}
                style={{ '--i': i } as CSSProperties}
              />
            </g>
          ))}
        </g>
        <circle className={styles.core} cx="50" cy="50" r={coreR} />
        {full &&
          (latent ? (
            <g className={styles.sleepy}>
              <path d="M43.5 50.5 q2 1.6 4 0" />
              <path d="M52.5 50.5 q2 1.6 4 0" />
            </g>
          ) : (
            <g className={styles.eyes}>
              <ellipse cx="45.5" cy="49.5" rx="1.7" ry="2.4" />
              <ellipse cx="54.5" cy="49.5" rx="1.7" ry="2.4" />
              <path className={styles.smile} d="M46.8 54.6 q3.2 2.4 6.4 0" />
            </g>
          ))}
      </g>
    </svg>
  );
}
