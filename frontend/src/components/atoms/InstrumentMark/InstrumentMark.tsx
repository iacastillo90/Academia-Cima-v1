import type { Instrument } from '@/lib/demo/catalog';
import styles from './InstrumentMark.module.css';

/**
 * Firma abstracta de cada instrumento (sin íconos de stock): teclas, onda de voz,
 * seis cuerdas y anillos de parche. Se ilumina con el acento del instrumento.
 */
export function InstrumentMark({
  instrument,
  size = 72,
}: {
  instrument: Instrument;
  size?: number;
}) {
  return (
    <svg
      className={styles.mark}
      data-instrument={instrument}
      width={size}
      height={size}
      viewBox="0 0 72 72"
      aria-hidden="true"
      focusable="false"
    >
      {instrument === 'piano' &&
        Array.from({ length: 7 }, (_, i) => (
          <line key={i} x1={12 + i * 8} y1={18} x2={12 + i * 8} y2={i % 3 === 2 ? 38 : 54} />
        ))}
      {instrument === 'canto' && (
        <>
          <path d="M8 36 C 16 18, 24 18, 32 36 S 48 54, 56 36 S 64 26, 66 30" />
          <path className={styles.soft} d="M8 44 C 16 30, 24 30, 32 44 S 48 58, 56 44" />
        </>
      )}
      {instrument === 'guitarra' &&
        Array.from({ length: 6 }, (_, i) => (
          <line key={i} x1={8} y1={16 + i * 8} x2={64} y2={20 + i * 7} />
        ))}
      {instrument === 'bateria' && (
        <>
          <circle cx="36" cy="36" r="8" />
          <circle cx="36" cy="36" r="17" />
          <circle className={styles.soft} cx="36" cy="36" r="26" />
        </>
      )}
    </svg>
  );
}
