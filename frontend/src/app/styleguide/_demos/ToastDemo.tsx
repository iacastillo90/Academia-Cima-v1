'use client';

import { useCallback, useState } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { Toast } from '@/components/molecules/Toast/Toast';
import styles from '../styleguide.module.css';

export function ToastDemo() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <div className={styles.row}>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Guardar asistencia
      </Button>
      {open && <Toast message="Asistencia guardada" onClose={close} />}
    </div>
  );
}
