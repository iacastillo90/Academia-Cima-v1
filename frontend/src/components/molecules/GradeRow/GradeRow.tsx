'use client';

import { useId } from 'react';
import { Input } from '@/components/atoms/Input/Input';
import { formatPercent } from '@/lib/format';
import styles from './GradeRow.module.css';

export interface GradeRowProps {
  studentName: string;
  skill: string;
  /** Peso de la habilidad dentro de su materia, de 0 a 1. */
  weight: number;
  /** Texto tal como lo escribe el profesor: "4,3" o "4.3". */
  value: string;
  onChange: (value: string) => void;
}

/** Convierte "4,3" en 4.3. Devuelve null si no es una nota válida entre 0 y 5. */
export function parseScore(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const n = Number(trimmed.replace(',', '.'));
  if (!Number.isFinite(n) || n < 0 || n > 5) return null;
  return Math.round(n * 10) / 10;
}

/** Fila de calificación rápida de la Clase de hoy. */
export function GradeRow({ studentName, skill, weight, value, onChange }: GradeRowProps) {
  const id = useId();
  const invalid = value.trim() !== '' && parseScore(value) === null;
  return (
    <div className={styles.row}>
      <div className={styles.who}>
        <span className={styles.name}>{studentName}</span>
        <span className={styles.skill}>
          {skill}, pesa {formatPercent(weight)}
        </span>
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
        />
      </div>
      {invalid && (
        <p id={`${id}-support`} className={styles.support}>
          Escribe una nota entre 0,0 y 5,0.
        </p>
      )}
    </div>
  );
}
