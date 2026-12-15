'use client';

import { Panel } from '@/components/molecules/Panel/Panel';
import { LEVELS, SUBJECTS } from '@/lib/demo/catalog';
import { periodScores, subjectAverage } from '@/lib/demo/school';
import type { SubjectId } from '@/lib/demo/students';
import { formatPercent, formatScore } from '@/lib/format';
import { useStudent } from './useStudent';
import styles from './StudentPages.module.css';

/** Tu ruta: los 9 tramos hasta la cima y cómo vas en cada materia. */
export function StudentProgress() {
  const { student } = useStudent();
  const scores = periodScores(student);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Tu ruta</h1>
        <p className={styles.lead}>
          Vas en el tramo {student.level} de 9. Cada tramo se completa con las cuatro materias.
        </p>
      </header>

      <Panel title="Nueve tramos hasta la cima">
        <ol className={styles.route}>
          {[...LEVELS].reverse().map((level) => {
            const state =
              level.number < student.level
                ? 'hecho'
                : level.number === student.level
                  ? 'ahora'
                  : 'despues';
            return (
              <li
                key={level.number}
                className={styles.routeStep}
                data-state={state}
                aria-current={state === 'ahora' ? 'step' : undefined}
              >
                <span className={styles.routeNumber}>{level.number}</span>
                <span className={styles.routeText}>
                  <span className={styles.routeName}>{level.name}</span>
                  <span className={styles.routeLine}>
                    {state === 'ahora' ? 'Aquí estás. ' : ''}
                    {level.line}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </Panel>

      <div className={styles.grid}>
        {SUBJECTS.map((subject) => {
          const average = subjectAverage(scores, subject.id);
          const progress = student.progress[subject.id as SubjectId];
          return (
            <Panel
              key={subject.id}
              level={2}
              title={subject.name}
              aside={
                <span className={styles.big}>
                  {average.value === null ? '–' : formatScore(average.value)}
                </span>
              }
              description={`Llevas ${formatPercent(progress)} del tramo.`}
            >
              <ul className={styles.skills}>
                {subject.skills.map((skill) => (
                  <li key={skill.id}>
                    <span>
                      {skill.name}
                      <span className={styles.weight}> · pesa {formatPercent(skill.weight)}</span>
                    </span>
                    <strong>{formatScore(scores[skill.id])}</strong>
                  </li>
                ))}
              </ul>
            </Panel>
          );
        })}
      </div>
    </div>
  );
}
