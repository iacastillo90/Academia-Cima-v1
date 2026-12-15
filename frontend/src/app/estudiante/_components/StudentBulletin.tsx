'use client';

import { Logo } from '@/components/atoms/Logo/Logo';
import { Button } from '@/components/atoms/Button/Button';
import { INSTRUMENT_NAME, LEVELS, SUBJECTS } from '@/lib/demo/catalog';
import { overallAverage, periodScores, subjectAverage } from '@/lib/demo/school';
import { TEACHERS, firstName } from '@/lib/demo/students';
import { formatPercent, formatScore } from '@/lib/format';
import { useStudent } from './useStudent';
import styles from './StudentBulletin.module.css';

const OBSERVATIONS: Record<string, string> = {
  mateo:
    'Mateo cierra el periodo con una técnica sólida y una racha de práctica constante. Su pulso es de los más firmes del grupo. Para el próximo periodo trabajaremos la lectura del cifrado y la escucha en ensamble, los dos pasos que le faltan para el nivel 6.',
  valentina:
    'Valentina tiene una voz cálida y buena expresión. Las últimas semanas faltó a algunas clases; con una rutina corta en casa recupera el ritmo rápido.',
  samuel:
    'Samuel tiene buen oído. Necesita volver a la constancia: proponemos una clase de repaso y metas cortas por semana.',
  isabella:
    'Isabella empezó con mucha energía. Ya mantiene el pulso con una mano; el siguiente paso es coordinar las dos.',
};

/** Boletín del periodo: notas por materia y habilidad, asistencia y observación del profesor. */
export function StudentBulletin() {
  const { student } = useStudent();
  const scores = periodScores(student);
  const overall = overallAverage(scores);
  const teacher = TEACHERS[student.teacherId];
  const level = LEVELS[student.level - 1];

  return (
    <article className={styles.bulletin} aria-labelledby="boletin-titulo">
      <header className={styles.head}>
        <Logo size={36} />
        <div className={styles.period}>
          <p>Periodo 4 de 2026</p>
          <p>Octubre a diciembre</p>
        </div>
      </header>

      <div className={styles.identity}>
        <h1 id="boletin-titulo" className={styles.title}>
          Boletín de {student.name}
        </h1>
        <dl className={styles.facts}>
          <div>
            <dt>Instrumento</dt>
            <dd>{INSTRUMENT_NAME[student.instrument]}</dd>
          </div>
          <div>
            <dt>Profesor</dt>
            <dd>{teacher.name}</dd>
          </div>
          <div>
            <dt>Nivel</dt>
            <dd>
              {student.level}, {level.name}
            </dd>
          </div>
          <div>
            <dt>Asistencia</dt>
            <dd>{formatPercent(student.attendance)}</dd>
          </div>
          <div>
            <dt>Promedio general</dt>
            <dd className={styles.overall}>
              {overall.value === null ? '–' : formatScore(overall.value)}
            </dd>
          </div>
        </dl>
      </div>

      <div className={styles.subjects}>
        {SUBJECTS.map((subject) => {
          const average = subjectAverage(scores, subject.id);
          return (
            <section key={subject.id} aria-labelledby={`materia-${subject.id}`}>
              <h2 id={`materia-${subject.id}`} className={styles.caption}>
                <span>{subject.name}</span>
                <span className={styles.subjectAverage}>
                  <span className="visually-hidden">promedio </span>
                  {average.value === null ? '–' : formatScore(average.value)}
                </span>
              </h2>
              <table className={styles.table} aria-labelledby={`materia-${subject.id}`}>
                <thead>
                  <tr>
                    <th scope="col">Habilidad</th>
                    <th scope="col">Peso</th>
                    <th scope="col">Nota</th>
                  </tr>
                </thead>
                <tbody>
                  {subject.skills.map((skill) => (
                    <tr key={skill.id}>
                      <th scope="row">{skill.name}</th>
                      <td>{formatPercent(skill.weight)}</td>
                      <td>{formatScore(scores[skill.id])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          );
        })}
      </div>

      <section className={styles.observation} aria-labelledby="observacion">
        <h2 id="observacion" className={styles.observationTitle}>
          Observación de {firstName(teacher.name)}
        </h2>
        <p>
          {OBSERVATIONS[student.id] ??
            `${firstName(student.name)} avanza a buen ritmo en el nivel ${student.level}.`}
        </p>
      </section>

      <footer className={styles.foot}>
        <p>
          Escala de 0,0 a 5,0. El promedio de cada materia pondera sus habilidades; el general es el
          promedio de las cuatro materias. Datos ficticios de demostración.
        </p>
        <Button variant="secondary" className={styles.print} onClick={() => window.print()}>
          Imprimir o guardar en PDF
        </Button>
      </footer>
    </article>
  );
}
