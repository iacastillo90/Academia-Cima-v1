'use client';

import { useCurrentAccount } from '@/stores/session';
import styles from './Greeting.module.css';

export interface GreetingProps {
  /** Línea bajo el saludo. */
  lead?: string;
}

/** "Hola, Laura": ser visto por tu nombre al llegar. */
export function Greeting({ lead }: GreetingProps) {
  const account = useCurrentAccount();
  const firstName = account?.name.split(' ')[0];
  return (
    <header className={styles.greeting}>
      <h1 className={styles.title}>{firstName ? `Hola, ${firstName}` : 'Hola'}</h1>
      {lead && <p className={styles.lead}>{lead}</p>}
    </header>
  );
}
