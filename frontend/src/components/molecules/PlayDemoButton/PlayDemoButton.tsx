'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useDemo } from '@/stores/demo';
import { useSession } from '@/stores/session';
import { useSimulation } from '@/stores/simulation';
import styles from './PlayDemoButton.module.css';

export interface PlayDemoButtonProps {
  /** `light` sobre fondos oscuros (portada, login); `dark` sobre los paneles. */
  tone?: 'light' | 'dark';
  className?: string;
}

/** "Ver la demo en acción": deja la academia como al principio y arranca la simulación (D-023). */
export function PlayDemoButton({ tone = 'light', className }: PlayDemoButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const status = useSimulation((s) => s.status);
  const start = useSimulation((s) => s.start);

  return (
    <button
      type="button"
      className={[styles.play, styles[tone], className].filter(Boolean).join(' ')}
      disabled={status !== 'idle'}
      onClick={() => {
        useDemo.getState().reset();
        useSession.getState().logout();
        if (pathname !== '/') router.push('/');
        window.scrollTo({ top: 0 });
        start();
      }}
    >
      <span className={styles.icon} aria-hidden="true">
        <svg viewBox="0 0 16 16">
          <path d="M5 3.5v9l7-4.5z" />
        </svg>
      </span>
      {status === 'idle' ? 'Ver la demo en acción' : 'Demo en curso'}
    </button>
  );
}
