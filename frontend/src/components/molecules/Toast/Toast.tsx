'use client';

import { useEffect, useRef } from 'react';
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

  // El temporizador no se reinicia si el padre pasa un onClose nuevo en cada render.
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  }, [onClose]);
  useEffect(() => {
    const timer = window.setTimeout(() => close.current(), duration);
    return () => window.clearTimeout(timer);
  }, [message, duration]);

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
