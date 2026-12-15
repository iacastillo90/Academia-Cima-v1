import styles from './LevelBadge.module.css';

const TOTAL_LEVELS = 9;

export interface LevelBadgeProps {
  level: number;
  compact?: boolean;
}

/** Nivel actual con la línea de ascenso de 9 tramos; los alcanzados llevan luz. */
export function LevelBadge({ level, compact = false }: LevelBadgeProps) {
  const current = Math.min(Math.max(Math.round(level), 1), TOTAL_LEVELS);
  return (
    <span
      className={[styles.badge, compact && styles.compact].filter(Boolean).join(' ')}
      role="img"
      aria-label={`Nivel ${current} de ${TOTAL_LEVELS}`}
    >
      <span className={styles.label} aria-hidden="true">
        {compact ? current : `Nivel ${current}`}
      </span>
      <svg className={styles.path} viewBox="0 0 54 18" aria-hidden="true">
        {Array.from({ length: TOTAL_LEVELS }, (_, i) => {
          const x = 3 + i * 6;
          const y = 15 - i * 1.5;
          const reached = i < current;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i === current - 1 ? 2.6 : 1.6}
              className={reached ? styles.reached : styles.ahead}
            />
          );
        })}
      </svg>
    </span>
  );
}
