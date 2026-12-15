'use client';

import { useState } from 'react';
import { StudentCard } from '@/components/molecules/StudentCard/StudentCard';
import { Panel } from '@/components/molecules/Panel/Panel';
import { INSTRUMENTS, INSTRUMENT_NAME, type Instrument } from '@/lib/demo/catalog';
import { ENROLLMENT_FEE, MONTHLY_FEE } from '@/lib/demo/school';
import { STUDENTS, TEACHERS } from '@/lib/demo/students';
import { formatCOP } from '@/lib/format';
import styles from './Admin.module.css';

const DATE = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
const asDate = (iso: string) => DATE.format(new Date(`${iso}T12:00:00`));

/** Estudiantes y matrículas: quién llegó este mes y la lista completa por instrumento. */
export function AdminStudents() {
  const [filter, setFilter] = useState<Instrument | 'todos'>('todos');
  const fresh = STUDENTS.filter((s) => s.enrolledOn.startsWith('2026-12'));
  const list = STUDENTS.filter((s) => filter === 'todos' || s.instrument === filter).sort((a, b) =>
    a.name.localeCompare(b.name, 'es'),
  );

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Estudiantes y matrículas</h1>
        <p className={styles.lead}>{STUDENTS.length} estudiantes activos.</p>
      </header>

      {fresh.map((student) => (
        <Panel
          key={student.id}
          id={`matricula-${student.id}`}
          title="Matrícula nueva"
          className={styles.fresh}
          description={`Se matriculó el ${asDate(student.enrolledOn)}.`}
        >
          <StudentCard
            name={student.name}
            instrument={student.instrument}
            level={student.level}
            attendance={student.attendance}
            stage={student.stage}
          />
          <ul className={styles.facts}>
            <li>
              <strong>Edad:</strong> {student.age} años
            </li>
            {student.guardian && (
              <li>
                <strong>Acudiente:</strong> {student.guardian}
              </li>
            )}
            <li>
              <strong>Profesor:</strong> {TEACHERS[student.teacherId].name}
            </li>
            <li>
              <strong>Matrícula:</strong> {formatCOP(ENROLLMENT_FEE)}, pagada
            </li>
            <li>
              <strong>Mensualidad:</strong> {formatCOP(MONTHLY_FEE[student.instrument])}
            </li>
          </ul>
        </Panel>
      ))}

      <Panel
        title="Todos los estudiantes"
        aside={
          <div className={styles.filters} role="group" aria-label="Filtrar por instrumento">
            {(['todos', ...INSTRUMENTS.map((i) => i.id)] as const).map((id) => (
              <button
                key={id}
                type="button"
                className={styles.filter}
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
              >
                {id === 'todos' ? 'Todos' : INSTRUMENT_NAME[id]}
              </button>
            ))}
          </div>
        }
      >
        <ul className={styles.list} aria-live="polite">
          {list.map((student) => (
            <li key={student.id}>
              <StudentCard
                name={student.name}
                instrument={student.instrument}
                level={student.level}
                attendance={student.attendance}
                stage={student.stage}
                latent={student.latent}
                needsSupport={student.needsSupport}
              />
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
