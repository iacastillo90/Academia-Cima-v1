'use client';

import { useState } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import styles from '../styleguide.module.css';

const CURVES = [
  { key: 'ascenso', name: 'Ascenso', use: 'Entradas y logros' },
  { key: 'respiro', name: 'Respiro', use: 'Bucles de lo vivo' },
] as const;

export function MotionDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className={styles.motionDemo}>
      <div className={styles.motionTracks} key={run}>
        {CURVES.map((c) => (
          <div key={c.key} className={styles.motionTrack}>
            <span className={styles.motionDot} data-curve={c.key} />
            <div>
              <p className={styles.motionName}>{c.name}</p>
              <p className={styles.small}>{c.use}</p>
            </div>
          </div>
        ))}
      </div>
      <Button variant="secondary" size="sm" onClick={() => setRun((n) => n + 1)}>
        Repetir
      </Button>
    </div>
  );
}
