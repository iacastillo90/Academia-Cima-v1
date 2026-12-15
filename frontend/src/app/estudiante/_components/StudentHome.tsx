'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Button } from '@/components/atoms/Button/Button';
import { LevelBadge } from '@/components/atoms/LevelBadge/LevelBadge';
import { Panel } from '@/components/molecules/Panel/Panel';
import { Greeting } from '@/components/organisms/Greeting/Greeting';
import { useToast } from '@/components/organisms/ToastHost/ToastHost';
import { announce } from '@/lib/announce';
import { INSTRUMENT_NAME, LEVELS, SUBJECTS } from '@/lib/demo/catalog';
import { NEW_ACHIEVEMENT, NEXT_GOAL, RESTORE_MISSION, TASKS, tasksFor } from '@/lib/demo/school';
import { TEACHERS, firstName, type SubjectId } from '@/lib/demo/students';
import { formatPercent, formatScore } from '@/lib/format';
import { useDemo, type Mood } from '@/stores/demo';
import { TaskUpload } from './TaskUpload';
import { useStudent } from './useStudent';
import styles from './StudentHome.module.css';

const STAGE_NAME = { brotando: 'Brotando', floreciendo: 'Floreciendo', radiante: 'Radiante' };

const MOODS: { id: Mood; label: string; reply: string }[] = [
  {
    id: 'con-energia',
    label: 'Con energía',
    reply: 'Aprovechemos: hoy es buen día para subir el tempo un poco.',
  },
  {
    id: 'normal',
    label: 'Normal',
    reply: 'Perfecto. Diez minutos de práctica mantienen la racha.',
  },
  {
    id: 'cansado',
    label: 'Cansado',
    reply: 'Gracias por contarlo. Hoy basta con cinco minutos suaves; también cuentan.',
  },
];

const CYCLE = ['Aprende', 'Practica', 'Feedback', 'Avanza'] as const;

/** Inicio del estudiante (DEMO.md escena 3): su compañero, su ruta y lo de hoy. */
export function StudentHome() {
  const { student, latent, todayGrade } = useStudent();
  const toast = useToast();
  const checkIn = useDemo((s) => s.checkIn[student.id]);
  const achievementSeen = useDemo((s) => s.achievementSeen[student.id] ?? false);
  const restored = useDemo((s) => s.restored[student.id] ?? false);
  const diary = useDemo((s) => s.diary);
  const delivered = useDemo((s) => s.delivered);
  const { setCheckIn } = useDemo.getState();

  const teacher = TEACHERS[student.teacherId];
  const pending = tasksFor(student.id).find((t) => t.status === 'pendiente' && !delivered[t.id]);
  const lastFeedback = tasksFor(student.id).find((t) => t.feedback);
  const level = LEVELS[student.level - 1];
  const hasAchievement = NEW_ACHIEVEMENT.studentId === student.id && !achievementSeen;
  const mood = MOODS.find((m) => m.id === checkIn);
  const deliveredCount = TASKS.filter((t) => t.studentId === student.id && delivered[t.id]).length;
  const cycleStep = todayGrade ? (pending ? 1 : 3) : pending ? 1 : 2;

  return (
    <div className={styles.page}>
      {hasAchievement && <Celebration studentId={student.id} />}

      <Greeting
        lead={`${INSTRUMENT_NAME[student.instrument]} con ${firstName(teacher.name)}, nivel ${student.level}: ${level.name}.`}
      />

      <section
        className={styles.companion}
        data-latent={latent || undefined}
        aria-label="Tu compañero"
      >
        <div className={styles.companionArt}>
          <Avatar
            stage={student.stage}
            latent={latent}
            size={136}
            label={`Tu compañero, ${STAGE_NAME[student.stage].toLowerCase()}${latent ? ', con poca luz' : ''}`}
          />
        </div>
        <div className={styles.companionText}>
          <p className={styles.stage}>
            {STAGE_NAME[student.stage]}
            {latent ? ' · con poca luz' : ''}
          </p>
          {latent ? (
            <>
              <h2 className={styles.companionTitle}>Tu compañero te extrañó</h2>
              <p>
                Perdió un poco de brillo estas dos semanas, pero sigue aquí y no retrocede. Con
                cinco minutos le devuelves la luz.
              </p>
            </>
          ) : restored ? (
            <>
              <h2 className={styles.companionTitle}>Volvió la luz</h2>
              <p>Gracias por volver. Tu compañero brilla otra vez y tu racha empieza hoy.</p>
            </>
          ) : (
            <>
              <h2 className={styles.companionTitle}>
                {student.streak > 0 ? `${student.streak} días seguidos` : 'Hoy empieza tu racha'}
              </h2>
              <p>{NEXT_GOAL[student.id] ?? 'Sigue tu ruta a tu ritmo.'}</p>
            </>
          )}
          <LevelBadge level={student.level} />
        </div>
      </section>

      {latent && <Mission studentId={student.id} />}

      <Panel
        id="check-in"
        title="¿Cómo llegas hoy?"
        description="Tu respuesta ajusta lo que te proponemos; no se califica."
      >
        <div className={styles.moods} role="group" aria-label="¿Cómo llegas hoy?">
          {MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              className={styles.mood}
              aria-pressed={checkIn === m.id}
              data-sim={`animo-${m.id}`}
              onClick={() => {
                setCheckIn(student.id, m.id);
                announce(m.reply);
              }}
            >
              {m.label}
            </button>
          ))}
        </div>
        {mood && <p className={styles.reply}>{mood.reply}</p>}
      </Panel>

      <div className={styles.columns}>
        <Panel title="Tu racha y tu meta">
          <div className={styles.streak}>
            <span className={styles.streakValue}>{restored ? 1 : student.streak}</span>
            <span className={styles.streakLabel}>
              {(restored ? 1 : student.streak) === 1 ? 'día' : 'días'} seguidos practicando
            </span>
          </div>
          <ol className={styles.week} aria-label="Esta semana">
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => {
              const done = restored ? i === 1 : student.streak >= 7 || i < student.streak % 7;
              return (
                <li key={i} className={styles.day} data-done={done || undefined}>
                  <span aria-hidden="true">{d}</span>
                  <span className="visually-hidden">{done ? 'practicaste' : 'sin práctica'}</span>
                </li>
              );
            })}
          </ol>
          <p className={styles.goal}>
            <span className={styles.goalLabel}>Siguiente meta</span>
            {NEXT_GOAL[student.id]}
          </p>
        </Panel>

        <Panel title="Tu ciclo" description="Cada clase da una vuelta completa.">
          <ol className={styles.cycle}>
            {CYCLE.map((step, i) => (
              <li
                key={step}
                className={styles.cycleStep}
                data-state={i < cycleStep ? 'hecho' : i === cycleStep ? 'ahora' : 'despues'}
                aria-current={i === cycleStep ? 'step' : undefined}
              >
                <span className={styles.cycleDot} aria-hidden="true" />
                {step}
              </li>
            ))}
          </ol>
          <p className={styles.hint}>
            {cycleStep === 1
              ? 'Ahora toca practicar: tienes una tarea lista para subir.'
              : cycleStep === 2
                ? `Tu tarea está entregada; ${firstName(teacher.name)} te dará feedback.`
                : 'Ya tienes feedback de hoy. Con eso avanzas al siguiente paso.'}
          </p>
        </Panel>
      </div>

      {(todayGrade || lastFeedback) && (
        <Panel
          id="nota-de-hoy"
          title={todayGrade ? `${todayGrade.teacherName} te calificó hoy` : 'Último feedback'}
          className={todayGrade ? styles.fresh : undefined}
        >
          {todayGrade ? (
            <div className={styles.gradeToday}>
              <ul className={styles.gradeList}>
                {todayGrade.skills.map((s) => (
                  <li key={s.name}>
                    <span>{s.name}</span>
                    <strong>{formatScore(s.score)}</strong>
                  </li>
                ))}
              </ul>
              <p className={styles.gradeAverage}>
                {todayGrade.subjectName}:{' '}
                <strong>
                  {todayGrade.average.value === null ? '–' : formatScore(todayGrade.average.value)}
                </strong>
                {todayGrade.average.partial && ' (parcial, falta una habilidad)'}
              </p>
              {diary?.note && <blockquote className={styles.quote}>{diary.note}</blockquote>}
            </div>
          ) : (
            lastFeedback && (
              <blockquote className={styles.quote}>{lastFeedback.feedback}</blockquote>
            )
          )}
        </Panel>
      )}

      {pending && (
        <Panel id="tarea" title="Tu tarea" description={`Para el ${pending.due.toLowerCase()}.`}>
          <TaskUpload task={pending} onDone={(name) => toast.show(`Tarea entregada: ${name}`)} />
        </Panel>
      )}
      {!pending && deliveredCount > 0 && (
        <Panel title="Tu tarea">
          <p>Entregada. {firstName(teacher.name)} la revisa antes de la próxima clase.</p>
        </Panel>
      )}

      <Panel
        title="Progreso por materia"
        description={`Cuánto llevas del nivel ${student.level}.`}
        aside={
          <Link href="/estudiante/progreso" className={styles.link}>
            Ver tu ruta
          </Link>
        }
      >
        <ul className={styles.subjects}>
          {SUBJECTS.map((subject) => {
            const value = student.progress[subject.id as SubjectId] + (restored ? 0.02 : 0);
            return (
              <li key={subject.id} className={styles.subject}>
                <span className={styles.subjectName}>{subject.name}</span>
                <span className={styles.bar} aria-hidden="true">
                  <span
                    className={styles.fill}
                    style={{ inlineSize: `${Math.round(value * 100)}%` }}
                  />
                </span>
                <span className={styles.subjectValue}>{formatPercent(value)}</span>
              </li>
            );
          })}
        </ul>
      </Panel>

      <p>
        <Link href="/estudiante/boletin" className={styles.link} data-sim="ver-boletin">
          Ver tu boletín del periodo
        </Link>
      </p>

      {toast.node}
    </div>
  );
}

/** Celebración del logro nuevo: la luz sube (nunca rebota) y el avatar brilla. */
function Celebration({ studentId }: { studentId: string }) {
  const seeAchievement = useDemo((s) => s.seeAchievement);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    button.current?.focus();
    announce(`Logro nuevo: ${NEW_ACHIEVEMENT.title}`);
  }, []);
  return (
    <div
      className={styles.celebration}
      role="dialog"
      aria-modal="true"
      aria-labelledby="logro-titulo"
      onKeyDown={(e) => e.key === 'Escape' && seeAchievement(studentId)}
    >
      <div className={styles.rays} aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} style={{ '--i': i } as React.CSSProperties} />
        ))}
      </div>
      <div className={styles.celebrationCard}>
        <Avatar stage="radiante" size={150} />
        <p className={styles.celebrationKicker}>Logro nuevo</p>
        <h2 id="logro-titulo" className={styles.celebrationTitle}>
          {NEW_ACHIEVEMENT.title}
        </h2>
        <p className={styles.celebrationText}>{NEW_ACHIEVEMENT.detail}</p>
        <Button ref={button} data-sim="cerrar-logro" onClick={() => seeAchievement(studentId)}>
          Seguir subiendo
        </Button>
      </div>
    </div>
  );
}

/** Misión breve para salir de latente (D-016): gracia en vez de castigo. */
function Mission({ studentId }: { studentId: string }) {
  const restore = useDemo((s) => s.restore);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState<number[]>([]);
  const steps = RESTORE_MISSION.steps;
  const complete = done.length === steps.length;

  return (
    <Panel
      id="mision"
      title={RESTORE_MISSION.title}
      className={styles.mission}
      description="Una misión corta para retomar. No hay nada que recuperar ni que pagar."
    >
      {!started ? (
        <div>
          <Button data-sim="empezar-mision" onClick={() => setStarted(true)}>
            Empezar la misión
          </Button>
        </div>
      ) : (
        <>
          <ol className={styles.missionSteps}>
            {steps.map((step, i) => {
              const isDone = done.includes(i);
              return (
                <li key={step} className={styles.missionStep} data-done={isDone || undefined}>
                  <span className={styles.missionText}>{step}</span>
                  <Button
                    variant={isDone ? 'quiet' : 'secondary'}
                    size="sm"
                    disabled={isDone}
                    data-sim={`mision-paso-${i + 1}`}
                    onClick={() => setDone((d) => [...d, i])}
                  >
                    {isDone ? 'Hecho' : 'Listo'}
                  </Button>
                </li>
              );
            })}
          </ol>
          <div>
            <Button
              data-sim="completar-mision"
              disabled={!complete}
              onClick={() => {
                restore(studentId);
                announce('Misión completa. Tu compañero recuperó su luz.');
              }}
            >
              Devolverle la luz
            </Button>
          </div>
        </>
      )}
    </Panel>
  );
}
