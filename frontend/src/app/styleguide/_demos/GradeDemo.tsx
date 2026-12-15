'use client';

import { useState } from 'react';
import { GradeRow } from '@/components/molecules/GradeRow/GradeRow';
import { formatScore } from '@/lib/format';
import { parseScore } from '@/lib/grades';
import styles from '../styleguide.module.css';

// Habilidades provisionales: los nombres reales de las 12 habilidades llegan con el seed (H2).
const ROWS = [
  { key: 'tecnica', skill: 'Técnica', weight: 0.4 },
  { key: 'lectura', skill: 'Lectura', weight: 0.35 },
  { key: 'ritmo', skill: 'Ritmo', weight: 0.25 },
] as const;

export function GradeDemo() {
  const [values, setValues] = useState<Record<string, string>>({
    tecnica: '4,5',
    lectura: '4,0',
    ritmo: '',
  });

  const graded = ROWS.map((r) => ({ ...r, score: parseScore(values[r.key] ?? '') })).filter(
    (r): r is typeof r & { score: number } => r.score !== null,
  );
  const weightSum = graded.reduce((sum, r) => sum + r.weight, 0);
  const average =
    weightSum > 0 ? graded.reduce((sum, r) => sum + r.score * r.weight, 0) / weightSum : null;

  return (
    <div className={styles.gradeDemo}>
      <div>
        {ROWS.map((r) => (
          <GradeRow
            key={r.key}
            studentName="Mateo"
            skill={r.skill}
            weight={r.weight}
            value={values[r.key] ?? ''}
            onChange={(v) => setValues((prev) => ({ ...prev, [r.key]: v }))}
          />
        ))}
      </div>
      <p className={styles.average} aria-live="polite">
        <span className={styles.averageLabel}>Promedio ponderado de Mateo</span>
        <span className={styles.averageValue}>{average === null ? '—' : formatScore(average)}</span>
      </p>
    </div>
  );
}
