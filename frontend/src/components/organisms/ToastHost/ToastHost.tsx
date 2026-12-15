'use client';

import { useCallback, useState } from 'react';
import { Toast } from '@/components/molecules/Toast/Toast';
import styles from './ToastHost.module.css';

/** Una confirmación a la vez, fija abajo. Devuelve el nodo y la función para mostrarla. */
export function useToast() {
  const [message, setMessage] = useState<{ text: string; key: number } | null>(null);
  const show = useCallback((text: string) => setMessage({ text, key: Date.now() }), []);
  const close = useCallback(() => setMessage(null), []);
  const node = message ? (
    <div className={styles.host}>
      <Toast key={message.key} message={message.text} onClose={close} />
    </div>
  ) : null;
  return { show, node };
}
