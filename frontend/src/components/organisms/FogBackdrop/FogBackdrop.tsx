import type { ReactNode } from 'react';
import styles from './FogBackdrop.module.css';

export interface FogBackdropProps {
  children: ReactNode;
  className?: string;
}

/**
 * Mundo inmersivo sin 3D: noche abajo, alba arriba y niebla que respira.
 * Fondo del login y respaldo estático de la portada.
 */
export function FogBackdrop({ children, className }: FogBackdropProps) {
  return (
    <div className={[styles.backdrop, className].filter(Boolean).join(' ')}>
      <div className={styles.fog} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {children}
    </div>
  );
}
