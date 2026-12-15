'use client';

import { StudentCard } from '@/components/molecules/StudentCard/StudentCard';
import { Panel } from '@/components/molecules/Panel/Panel';
import { Stat } from '@/components/molecules/Stat/Stat';
import { overallAverage, periodScores, studentsOf, teacherIndicators } from '@/lib/demo/school';
import type { TeacherId } from '@/lib/demo/students';
import { formatPercent, formatScore } from '@/lib/format';
import { useCurrentAccount } from '@/stores/session';
import styles from './TeacherIndicators.module.css';

/** Indicadores del profesor: cómo va cada estudiante y quién necesita apoyo. */
export function TeacherIndicators() {
  const account = useCurrentAccount();
  const teacherId = (account?.personId ?? 'laura') as TeacherId;
  const data = teacherIndicators(teacherId);
  const students = [...studentsOf(teacherId)].sort(
    (a, b) => Number(b.needsSupport) - Number(a.needsSupport) || a.attendance - b.attendance,
  );

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Indicadores</h1>
        <p className={styles.lead}>Tus {data.students} estudiantes en las últimas 8 semanas.</p>
      </header>

      <div className={styles.stats}>
        <Stat
          label="Asistencia"
          value={formatPercent(data.attendance)}
          trend={[-0.04, -0.02, -0.03, -0.01, -0.02, 0, -0.01, 0].map((d) => data.attendance + d)}
          trendLabel="Asistencia de las últimas 8 semanas, en subida"
        />
        <Stat label="Promedio" value={data.average === null ? '–' : formatScore(data.average)} />
        <Stat label="Tareas por revisar" value={String(data.pendingTasks)} />
        <Stat
          label="Necesitan apoyo"
          value={String(data.needsSupport.length)}
          tone={data.needsSupport.length ? 'support' : 'success'}
          detail={data.needsSupport.length ? 'Mira su contexto abajo' : 'Nadie por ahora'}
        />
      </div>

      {data.needsSupport.map((student) => (
        <Panel
          key={student.id}
          title={`${student.name} necesita apoyo`}
          className={styles.support}
          description={`Asistencia de ${formatPercent(student.attendance)} y tareas atrasadas. Una llamada corta suele ayudar más que un recordatorio.`}
        >
          <StudentCard
            name={student.name}
            instrument={student.instrument}
            level={student.level}
            attendance={student.attendance}
            stage={student.stage}
            latent={student.latent}
            needsSupport
          />
        </Panel>
      ))}

      <Panel
        title="Tus estudiantes"
        description="Primero quien necesita apoyo, luego por asistencia."
      >
        <ul className={styles.list}>
          {students.map((student) => {
            const average = overallAverage(periodScores(student)).value;
            return (
              <li key={student.id} className={styles.row}>
                <StudentCard
                  name={student.name}
                  instrument={student.instrument}
                  level={student.level}
                  attendance={student.attendance}
                  stage={student.stage}
                  latent={student.latent}
                  needsSupport={student.needsSupport}
                />
                <span className={styles.average}>
                  <span className="visually-hidden">Promedio </span>
                  {average === null ? '–' : formatScore(average)}
                </span>
              </li>
            );
          })}
        </ul>
      </Panel>
    </div>
  );
}
