'use client';

import { useEffect } from 'react';
import { announce } from '@/lib/announce';
import styles from './Toast.module.css';

export interface ToastProps {
  message: string;
  onClose: () => void;
  /** Milisegundos antes de cerrarse solo. */
  duration?: number;
}

/** Confirmación breve. Usa el mismo verbo que la acción: "Guardar asistencia" → "Asistencia guardada". */
export function Toast({ message, onClose, duration = 4000 }: ToastProps) {
  useEffect(() => {
    announce(message);
  }, [message]);

  useEffect(() => {
    const timer = window.setTimeout(onClose, duration);
    return () => window.clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className={styles.toast}>
      <span className={styles.light} aria-hidden="true" />
      <span>{message}</span>
      <button type="button" className={styles.close} onClick={onClose}>
        Cerrar
      </button>
    </div>
  );
}
