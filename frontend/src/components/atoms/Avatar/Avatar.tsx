import styles from './Avatar.module.css';

export type AvatarStage = 'brotando' | 'floreciendo' | 'radiante';

export interface AvatarProps {
  stage: AvatarStage;
  /** Capa latente: pierde brillo, nunca muere ni retrocede de etapa (D-016). */
  latent?: boolean;
  size?: number;
  /** Nombre accesible; si falta, el avatar es decorativo. */
  label?: string;
}

const PETALS: Record<AvatarStage, number> = { brotando: 2, floreciendo: 5, radiante: 8 };

/**
 * Versión estática del avatar compañero. En H3 llega el Rive y esta queda como respaldo
 * (sin JS, con prefers-reduced-motion y en equipos lentos).
 */
export function Avatar({ stage, latent = false, size = 96, label }: AvatarProps) {
  const petals = PETALS[stage];
  const classes = [styles.avatar, styles[stage], latent && styles.latent].filter(Boolean).join(' ');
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
      <g className={styles.breath}>
        {Array.from({ length: petals }, (_, i) => (
          <ellipse
            key={i}
            className={styles.petal}
            cx="50"
            cy={stage === 'brotando' ? 34 : 28}
            rx={stage === 'brotando' ? 7 : 9}
            ry={stage === 'brotando' ? 13 : 17}
            transform={`rotate(${stage === 'brotando' ? -35 + i * 70 : (360 / petals) * i} 50 50)`}
          />
        ))}
        <circle className={styles.core} cx="50" cy="50" r={stage === 'brotando' ? 10 : 12} />
      </g>
    </svg>
  );
}
