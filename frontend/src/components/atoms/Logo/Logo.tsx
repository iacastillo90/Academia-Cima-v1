import styles from './Logo.module.css';

export interface LogoProps {
  /** `full`: marca y nombre. `mark`: solo la marca (favicon, espacios chicos). */
  variant?: 'full' | 'mark';
  /** Tamaño de la marca en píxeles. */
  size?: number;
  className?: string;
}

/**
 * Marca de Academia CIMA: un monte con un sendero de 9 tramos (los 9 niveles) que sube
 * hasta la cima, donde espera la luz del alba; abajo, una línea de niebla. El trazo usa currentColor para servir sobre noche o niebla.
 */
export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg
      className={[styles.mark, className].filter(Boolean).join(' ')}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <circle className={styles.halo} cx="28" cy="6.5" r="5.6" />
      <circle className={styles.light} cx="28" cy="6.5" r="2.4" />
      <path className={styles.ridge} d="M3.5 40 L16.5 22 L20.5 26.5 L28 13 L44.5 40" />
      {/* El sendero: 9 tramos (pathLength 17 con trazos de 1) que suben hasta la cima */}
      <path
        className={styles.trail}
        d="M18 39.5 C 31 37.5, 31 33, 23.5 31.5 C 17 30, 21 25.5, 27 24.5 C 31 23.6, 27.5 19.5, 28 16.5"
        pathLength={17}
      />
      <path className={styles.fog} d="M8 44 H40" />
    </svg>
  );
}

export function Logo({ variant = 'full', size = 40, className }: LogoProps) {
  if (variant === 'mark') return <LogoMark size={size} className={className} />;
  return (
    <span className={[styles.logo, className].filter(Boolean).join(' ')}>
      <LogoMark size={size} />
      <span className={styles.words}>
        <span className={styles.name}>CIMA</span>{' '}
        <span className={styles.tagline}>Academia de música</span>
      </span>
    </span>
  );
}
