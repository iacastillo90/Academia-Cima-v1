'use client';

import { useId } from 'react';
import { Input } from '@/components/atoms/Input/Input';
import { formatPercent } from '@/lib/format';
import { parseScore } from '@/lib/grades';
import styles from './GradeRow.module.css';

export interface GradeRowProps {
  studentName: string;
  skill: string;
  /** Peso de la habilidad dentro de su materia, de 0 a 1. */
  weight: number;
  /** Texto tal como lo escribe el profesor: "4,3" o "4.3". */
  value: string;
  onChange: (value: string) => void;
  /**
   * false dentro de un grupo por estudiante (Clase de hoy): el nombre va una sola vez arriba
   * y la fila muestra solo la habilidad. El nombre sigue en la etiqueta accesible.
   */
  showName?: boolean;
  /** Gancho para la simulación (D-023). */
  simId?: string;
}

/** Fila de calificación rápida de la Clase de hoy. */
export function GradeRow({
  studentName,
  skill,
  weight,
  value,
  onChange,
  showName = true,
  simId,
}: GradeRowProps) {
  const id = useId();
  const invalid = value.trim() !== '' && parseScore(value) === null;
  return (
    <div className={styles.row}>
      <div className={styles.who}>
        {showName ? (
          <>
            <span className={styles.name}>{studentName}</span>
            <span className={styles.skill}>
              {skill}, pesa {formatPercent(weight)}
            </span>
          </>
        ) : (
          <>
            <span className={styles.name}>{skill}</span>
            <span className={styles.skill}>Pesa {formatPercent(weight)}</span>
          </>
        )}
      </div>
      <div className={styles.score}>
        <label htmlFor={id} className="visually-hidden">
          Nota de {studentName} en {skill}
        </label>
        <Input
          id={id}
          inputMode="decimal"
          placeholder="–"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          needsSupport={invalid}
          aria-describedby={invalid ? `${id}-support` : undefined}
          className={styles.input}
          data-sim={simId}
        />
      </div>
      {invalid && (
        <p id={`${id}-support`} className={styles.support}>
          Escribe una nota entre 0,0 y 5,0, con un decimal como máximo.
        </p>
      )}
    </div>
  );
}
