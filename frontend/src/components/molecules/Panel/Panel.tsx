import type { ReactNode } from 'react';
import styles from './Panel.module.css';

export interface PanelProps {
  title: string;
  /** Una línea bajo el título. */
  description?: ReactNode;
  /** Acciones a la derecha del título (por ejemplo, un enlace o un estado). */
  aside?: ReactNode;
  /** Nivel del título; h2 por defecto. */
  level?: 2 | 3;
  id?: string;
  className?: string;
  children: ReactNode;
}

/** Bloque sobrio de los paneles: superficie elevada, título y contenido. */
export function Panel({
  title,
  description,
  aside,
  level = 2,
  id,
  className,
  children,
}: PanelProps) {
  const Heading = level === 2 ? 'h2' : 'h3';
  const headingId = id ? `${id}-titulo` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={[styles.panel, className].filter(Boolean).join(' ')}
    >
      <header className={styles.header}>
        <div className={styles.titles}>
          <Heading id={headingId} className={styles.title}>
            {title}
          </Heading>
          {description && <p className={styles.description}>{description}</p>}
        </div>
        {aside && <div className={styles.aside}>{aside}</div>}
      </header>
      {children}
    </section>
  );
}
