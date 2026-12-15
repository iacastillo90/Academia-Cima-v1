import styles from './Stat.module.css';

export type StatTone = 'neutral' | 'success' | 'support' | 'latent';

export interface StatProps {
  label: string;
  value: string;
  /** Contexto corto bajo la cifra: "3 de 6 presentes", "+2 puntos en el mes". */
  detail?: string;
  tone?: StatTone;
  /** Serie pequeña para la tendencia (valores en cualquier escala). */
  trend?: readonly number[];
  trendLabel?: string;
}

/** Una cifra con su etiqueta. Las cifras vienen del sistema, nunca de la IA. */
export function Stat({ label, value, detail, tone = 'neutral', trend, trendLabel }: StatProps) {
  return (
    <div className={styles.stat} data-tone={tone}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
      {detail && <span className={styles.detail}>{detail}</span>}
      {trend && trend.length > 1 && <Sparkline values={trend} label={trendLabel ?? label} />}
    </div>
  );
}

function Sparkline({ values, label }: { values: readonly number[]; label: string }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * 100;
      const y = 22 - ((v - min) / span) * 18;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const [lastX, lastY] = points.split(' ').at(-1)!.split(',');
  return (
    <svg
      className={styles.spark}
      viewBox="0 0 100 26"
      preserveAspectRatio="none"
      role="img"
      aria-label={label}
    >
      <polyline points={points} className={styles.line} vectorEffect="non-scaling-stroke" />
      <circle cx={lastX} cy={lastY} r="2.4" className={styles.dot} />
    </svg>
  );
}
