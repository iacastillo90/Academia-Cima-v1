import { Avatar, type AvatarStage } from '@/components/atoms/Avatar/Avatar';
import { LevelBadge } from '@/components/atoms/LevelBadge/LevelBadge';
import { formatPercent } from '@/lib/format';
import styles from './StudentCard.module.css';

export type Instrument = 'piano' | 'canto' | 'guitarra' | 'bateria';

const INSTRUMENT_LABEL: Record<Instrument, string> = {
  piano: 'Piano',
  canto: 'Canto',
  guitarra: 'Guitarra',
  bateria: 'Batería',
};

export interface StudentCardProps {
  name: string;
  instrument: Instrument;
  level: number;
  /** Asistencia del mes, de 0 a 1. */
  attendance: number;
  stage: AvatarStage;
  latent?: boolean;
  needsSupport?: boolean;
}

/** Estudiante en una lista. Se usa como fila, no en rejillas de tarjetas idénticas. */
export function StudentCard({
  name,
  instrument,
  level,
  attendance,
  stage,
  latent = false,
  needsSupport = false,
}: StudentCardProps) {
  return (
    <article className={styles.card} data-instrument={instrument}>
      <Avatar stage={stage} latent={latent} size={48} />
      <div className={styles.body}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.meta}>
          {INSTRUMENT_LABEL[instrument]}, asistencia {formatPercent(attendance)}
        </p>
        {needsSupport && <p className={styles.support}>Necesita apoyo</p>}
      </div>
      <LevelBadge level={level} compact />
    </article>
  );
}
