import { useId, type CSSProperties } from 'react';
import { Avatar4DCanvas } from './Avatar4DCanvas';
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
   * Vida completa en 4D (profundidad 3D, anillos orbitales, luz que sube y respuesta
   * interactiva al cursor). Por defecto en tamaños grandes (`size >= 64`); en listas compactas
   * usa la versión SVG volumétrica ligera.
   */
  alive?: boolean;
}

const PETALS: Record<AvatarStage, number> = { brotando: 2, floreciendo: 5, radiante: 8 };

/**
 * El compañero del estudiante.
 * - En vistas protagonistas (`alive` o `size >= 64`): motor 4D en tiempo real con profundidad Z,
 *   iluminación especular, estelas orbitales e interacción con cursor/toque.
 * - En listas compactas: SVG volumétrico con degradados radiales y respiración serena.
 */
export function Avatar({ stage, latent = false, size = 96, label, alive }: AvatarProps) {
  const full = alive ?? size >= 64;
  const uid = useId().replace(/:/g, '');

  if (full) {
    return <Avatar4DCanvas stage={stage} latent={latent} size={size} label={label} />;
  }

  const petals = PETALS[stage];
  const classes = [styles.avatar, styles[stage], latent && styles.latent].filter(Boolean).join(' ');
  const sprout = stage === 'brotando';
  const coreR = sprout ? 11 : 13;
  const coreGradId = `core-${uid}`;
  const petalGradId = `petal-${uid}`;
  const haloGradId = `halo-${uid}`;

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
      <defs>
        <radialGradient id={coreGradId} cx="36%" cy="32%" r="68%">
          <stop offset="0%" stopColor="var(--avatar-core-hi)" />
          <stop offset="58%" stopColor="var(--avatar-light)" />
          <stop offset="100%" stopColor="var(--avatar-core-lo)" />
        </radialGradient>
        <linearGradient id={petalGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--avatar-petal-hi)" />
          <stop offset="100%" stopColor="var(--avatar-leaf)" />
        </linearGradient>
        <radialGradient id={haloGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--avatar-light)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--avatar-light)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle className={styles.halo} cx="50" cy="50" r="46" fill={`url(#${haloGradId})`} />

      <g className={styles.breath}>
        {sprout && <path className={styles.stem} d="M50 60 C 49 72, 52 80, 50 92" />}
        <g className={styles.ring}>
          {Array.from({ length: petals }, (_, i) => (
            <g key={i} transform={`rotate(${sprout ? -35 + i * 70 : (360 / petals) * i} 50 50)`}>
              <ellipse
                className={styles.petal}
                cx="50"
                cy={sprout ? 33 : 27}
                rx={sprout ? 7.5 : 9.5}
                ry={sprout ? 13.5 : 17.5}
                fill={`url(#${petalGradId})`}
                style={{ '--i': i } as CSSProperties}
              />
            </g>
          ))}
        </g>
        <circle className={styles.core} cx="50" cy="50" r={coreR} fill={`url(#${coreGradId})`} />
      </g>
    </svg>
  );
}
