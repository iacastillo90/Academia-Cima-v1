'use client';

import Link from 'next/link';
import { StudentCard } from '@/components/molecules/StudentCard/StudentCard';
import { Panel } from '@/components/molecules/Panel/Panel';
import { Stat } from '@/components/molecules/Stat/Stat';
import {
  ACADEMY_TRENDS,
  PAST_DIARIES,
  RETENTION,
  academyAttendance,
  attendanceTrend,
  averageProgress,
  renewalRate,
  satisfactionScore,
  tasksFor,
} from '@/lib/demo/school';
import { STUDENTS, TEACHERS, firstName } from '@/lib/demo/students';
import { formatPercent, formatScore } from '@/lib/format';
import { useDemo } from '@/stores/demo';
import styles from './Admin.module.css';

/** Indicadores de la academia (DEMO.md escena 4). Las cifras salen del sistema. */
export function AdminHome() {
  const reportStatus = useDemo((s) => s.report.status);
  const support = STUDENTS.filter((s) => s.needsSupport);
  const overdue = STUDENTS.filter((s) => s.payment === 'atrasado');
  const newStudents = STUDENTS.filter((s) => s.enrolledOn.startsWith('2026-12'));
  const renewal = renewalRate();
  const satisfaction = satisfactionScore();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>La academia hoy</h1>
        <p className={styles.lead}>
          {STUDENTS.length} estudiantes, 3 profesores y 4 instrumentos. Últimas 8 semanas.
        </p>
      </header>

      <div className={styles.stats} data-sim="indicadores-academia">
        <Stat
          label="Asistencia"
          value={formatPercent(academyAttendance())}
          trend={attendanceTrend()}
          trendLabel="Asistencia de las últimas 8 semanas, en subida"
          detail="Promedio de 8 semanas"
        />
        <Stat
          label="Avance en el nivel"
          value={formatPercent(averageProgress())}
          detail="Promedio de las 4 materias"
        />
        <Stat
          label="Permanencia"
          value={formatPercent(RETENTION.value)}
          detail={`Siguen después de 6 meses (antes ${formatPercent(RETENTION.previous)})`}
          tone="success"
        />
        <Stat
          label="Renovación"
          value={formatPercent(renewal)}
          trend={[...ACADEMY_TRENDS.renewal, renewal]}
          trendLabel="Renovación de los últimos 5 ciclos, en subida"
          detail="Del último ciclo"
        />
        <Stat
          label="Satisfacción"
          value={`${formatScore(satisfaction)} de 5`}
          trend={[...ACADEMY_TRENDS.satisfaction, satisfaction]}
          trendLabel="Satisfacción de las últimas 5 encuestas, en subida"
          detail="Encuesta a familias y estudiantes"
        />
      </div>

      {support.map((student) => {
        const late = tasksFor(student.id).filter((t) => t.status === 'atrasada').length;
        const diary = PAST_DIARIES[student.teacherId].find((d) =>
          d.note.includes(firstName(student.name)),
        );
        return (
          <Panel
            key={student.id}
            id={`apoyo-${student.id}`}
            title={`${student.name} necesita apoyo`}
            className={styles.support}
            description="Lo marcan su asistencia, sus tareas y su pago. Así se ve el contexto completo."
          >
            <StudentCard
              name={student.name}
              instrument={student.instrument}
              level={student.level}
              attendance={student.attendance}
              stage={student.stage}
              needsSupport
            />
            <ul className={styles.facts}>
              <li>
                <strong>Asistencia:</strong> {formatPercent(student.attendance)} en 8 semanas
              </li>
              <li>
                <strong>Tareas:</strong> {late} atrasadas
              </li>
              <li>
                <strong>Pago:</strong>{' '}
                {student.payment === 'atrasado' ? `${student.daysLate} días de atraso` : 'Al día'}
              </li>
              <li>
                <strong>Profesor:</strong> {TEACHERS[student.teacherId].name}
              </li>
            </ul>
            {diary && (
              <blockquote className={styles.quote}>
                {diary.note}
                <span className={styles.quoteSource}>
                  Diario de {firstName(TEACHERS[student.teacherId].name)},{' '}
                  {diary.date.toLowerCase()}
                </span>
              </blockquote>
            )}
            <p className={styles.suggestion}>
              Sugerencia: una llamada de {firstName(TEACHERS[student.teacherId].name)} esta semana y
              una clase de repaso sin costo.
            </p>
          </Panel>
        );
      })}

      <div className={styles.cards}>
        <Link href="/admin/reportes" className={styles.card} data-sim="ir-reporte">
          <span className={styles.cardLabel}>Reporte semanal</span>
          <span className={styles.cardValue}>
            {reportStatus === 'aprobado' ? 'Aprobado' : '1 borrador por revisar'}
          </span>
          <span className={styles.cardDetail}>Piano de Laura</span>
        </Link>
        <Link href="/admin/estudiantes" className={styles.card} data-sim="ir-matriculas">
          <span className={styles.cardLabel}>Matrículas de diciembre</span>
          <span className={styles.cardValue}>{newStudents.length} nueva</span>
          <span className={styles.cardDetail}>{newStudents.map((s) => s.name).join(', ')}</span>
        </Link>
        <Link href="/admin/pagos" className={styles.card} data-sim="ir-pagos">
          <span className={styles.cardLabel}>Pagos</span>
          <span className={styles.cardValue}>{overdue.length} atrasados</span>
          <span className={styles.cardDetail}>
            {overdue.map((s) => firstName(s.name)).join(', ')}
          </span>
        </Link>
      </div>
    </div>
  );
}
