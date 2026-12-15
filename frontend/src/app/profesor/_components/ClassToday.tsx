'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
import { Button } from '@/components/atoms/Button/Button';
import { Input } from '@/components/atoms/Input/Input';
import { LevelBadge } from '@/components/atoms/LevelBadge/LevelBadge';
import { ListenButton } from '@/components/atoms/ListenButton/ListenButton';
import { TextArea } from '@/components/atoms/TextArea/TextArea';
import { GradeRow } from '@/components/molecules/GradeRow/GradeRow';
import { Panel } from '@/components/molecules/Panel/Panel';
import { Stat } from '@/components/molecules/Stat/Stat';
import { Greeting } from '@/components/organisms/Greeting/Greeting';
import { useToast } from '@/components/organisms/ToastHost/ToastHost';
import { SUBJECTS } from '@/lib/demo/catalog';
import { SAMPLE_SCORE_FILE, TODAY_CLASSES, periodScores, overallAverage } from '@/lib/demo/school';
import { getStudent, type TeacherId } from '@/lib/demo/students';
import { formatPercent, formatScore } from '@/lib/format';
import { meanOf, parseScore, weightedAverage } from '@/lib/grades';
import { useDemo } from '@/stores/demo';
import { useCurrentAccount } from '@/stores/session';
import styles from './ClassToday.module.css';

/** Clase de hoy (DEMO.md escena 2): todo lo del día en un solo lugar, también en el celular. */
export function ClassToday() {
  const account = useCurrentAccount();
  const teacherId = (account?.personId ?? 'laura') as TeacherId;
  const session = TODAY_CLASSES[teacherId];
  const subject = SUBJECTS.find((s) => s.id === session.subjectId)!;
  const students = session.studentIds.map(getStudent);
  const toast = useToast();

  const presence = useDemo((s) => s.presence);
  const attendanceSaved = useDemo((s) => s.attendanceSaved);
  const grades = useDemo((s) => s.grades);
  const gradesSaved = useDemo((s) => s.gradesSaved);
  const diary = useDemo((s) => s.diary);
  const draft = useDemo((s) => s.diaryDraft);
  const materials = useDemo((s) => s.materials);
  const {
    setPresence,
    saveAttendance,
    setGrade,
    saveGrades,
    setDiaryDraft,
    saveDiary,
    addMaterial,
  } = useDemo.getState();
  const fileInput = useRef<HTMLInputElement>(null);

  const present = students.filter((s) => presence[s.id] === 'presente').length;
  const absent = students.filter((s) => presence[s.id] === 'ausente');
  const marked = students.every((s) => presence[s.id]);
  const inClass = students.filter((s) => presence[s.id] !== 'ausente');

  const todayAverage = (studentId: string) =>
    weightedAverage(
      subject.skills.map((skill) => ({
        weight: skill.weight,
        score: parseScore(grades[studentId]?.[skill.id] ?? ''),
      })),
    );
  const groupToday = meanOf(inClass.map((s) => todayAverage(s.id).value));
  const groupPeriod = meanOf(students.map((s) => overallAverage(periodScores(s)).value)).value;
  const attendanceRate =
    students.reduce((sum, s) => sum + s.attendance, 0) / Math.max(1, students.length);
  const needsSupport = students.filter((s) => s.needsSupport);

  return (
    <div className={styles.page}>
      <Greeting
        lead={`Tu clase de hoy: ${session.name}, a las ${session.time} en ${session.room}.`}
      />

      <section className={styles.today} aria-label="Resumen de la clase">
        <p className={styles.plan}>
          <span className={styles.planLabel}>Plan de hoy</span>
          {session.plan}
        </p>
        <div className={styles.stats}>
          <Stat
            label="Asistencia"
            value={marked ? `${present} de ${students.length}` : 'Sin marcar'}
            detail={attendanceSaved ? 'Guardada' : 'Toca cada nombre'}
            tone={marked ? 'success' : 'neutral'}
          />
          <Stat
            label={`Promedio de hoy en ${subject.name}`}
            value={groupToday.value === null ? 'Sin notas' : formatScore(groupToday.value)}
            detail={
              groupToday.value !== null && groupToday.partial ? 'Parcial' : 'Del grupo presente'
            }
          />
          <Stat
            label="Diario"
            value={diary ? 'Listo' : 'Pendiente'}
            detail="Un minuto al cerrar"
            tone={diary ? 'success' : 'neutral'}
          />
          <Stat
            label="Material"
            value={String(materials.length)}
            detail={materials.length === 1 ? 'archivo subido' : 'archivos subidos'}
          />
        </div>
      </section>

      <Panel
        id="asistencia"
        title="Asistencia"
        description="Toca para marcar. Todos empiezan sin marcar."
        aside={
          <Button
            variant="quiet"
            size="sm"
            data-sim="todos-presentes"
            onClick={() =>
              students.forEach((s) => !presence[s.id] && setPresence(s.id, 'presente'))
            }
          >
            Todos presentes
          </Button>
        }
      >
        <ul className={styles.roster}>
          {students.map((student) => {
            const value = presence[student.id];
            return (
              <li
                key={student.id}
                className={styles.rosterRow}
                data-presence={value ?? 'sin-marcar'}
              >
                <Avatar stage={student.stage} latent={student.latent} size={40} />
                <div className={styles.who}>
                  <span className={styles.name}>{student.name}</span>
                  <LevelBadge level={student.level} compact />
                </div>
                <div
                  className={styles.toggle}
                  role="group"
                  aria-label={`Asistencia de ${student.name}`}
                >
                  <button
                    type="button"
                    aria-pressed={value === 'presente'}
                    className={styles.toggleButton}
                    data-sim={`presente-${student.id}`}
                    onClick={() => setPresence(student.id, 'presente')}
                  >
                    Presente
                  </button>
                  <button
                    type="button"
                    aria-pressed={value === 'ausente'}
                    className={styles.toggleButton}
                    data-sim={`ausente-${student.id}`}
                    onClick={() => setPresence(student.id, 'ausente')}
                  >
                    Ausente
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        <div className={styles.actions}>
          <Button
            data-sim="guardar-asistencia"
            disabled={!marked}
            onClick={() => {
              saveAttendance();
              toast.show(
                absent.length
                  ? `Asistencia guardada: ${present} presentes, ${absent.length} ausente`
                  : 'Asistencia guardada: todos presentes',
              );
            }}
          >
            Guardar asistencia
          </Button>
          {!marked && <p className={styles.hint}>Marca a todos para guardar.</p>}
        </div>
      </Panel>

      <Panel
        id="notas"
        title={`Calificar ${subject.name}`}
        description="Escribe la nota de 0,0 a 5,0. El promedio se actualiza al instante; si falta una habilidad, queda parcial."
      >
        <div className={styles.gradeGroups}>
          {inClass.map((student) => {
            const average = todayAverage(student.id);
            return (
              <article
                key={student.id}
                className={styles.gradeGroup}
                data-sim={`grupo-${student.id}`}
              >
                <header className={styles.gradeHeader}>
                  <h3 className={styles.gradeName}>{student.name}</h3>
                  <p className={styles.gradeAverage} aria-live="polite">
                    <span className={styles.averageValue}>
                      {average.value === null ? '–' : formatScore(average.value)}
                    </span>
                    <span className={styles.averageLabel}>
                      {average.value === null
                        ? 'sin notas'
                        : average.partial
                          ? 'parcial'
                          : 'promedio'}
                    </span>
                  </p>
                </header>
                {subject.skills.map((skill) => (
                  <GradeRow
                    key={skill.id}
                    studentName={student.name}
                    skill={skill.name}
                    weight={skill.weight}
                    value={grades[student.id]?.[skill.id] ?? ''}
                    onChange={(v) => setGrade(student.id, skill.id, v)}
                    showName={false}
                    simId={`nota-${student.id}-${skill.id}`}
                  />
                ))}
              </article>
            );
          })}
        </div>
        <div className={styles.actions}>
          <Button
            data-sim="guardar-notas"
            onClick={() => {
              saveGrades();
              toast.show('Notas guardadas. Cada estudiante ya las ve en su panel.');
            }}
          >
            Guardar notas
          </Button>
          {gradesSaved && <p className={styles.hint}>Guardadas.</p>}
        </div>
      </Panel>

      <div className={styles.columns}>
        <Panel
          id="diario"
          title="Diario en un minuto"
          description="Qué se vio, una anotación y el material usado."
        >
          <form
            className={styles.diary}
            onSubmit={(e) => {
              e.preventDefault();
              saveDiary();
              toast.show('Diario guardado');
            }}
          >
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Qué se vio</span>
              <Input
                value={draft.covered}
                onChange={(e) => setDiaryDraft('covered', e.target.value)}
                data-sim="diario-visto"
              />
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Anotación</span>
              <TextArea
                value={draft.note}
                onChange={(e) => setDiaryDraft('note', e.target.value)}
                data-sim="diario-nota"
              />
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Material usado</span>
              <Input
                value={draft.material}
                onChange={(e) => setDiaryDraft('material', e.target.value)}
                data-sim="diario-material"
              />
            </label>
            <div className={styles.actions}>
              <Button type="submit" data-sim="guardar-diario" disabled={!draft.covered.trim()}>
                Guardar diario
              </Button>
            </div>
          </form>
          {diary && (
            <div className={styles.saved}>
              <p className={styles.savedLabel}>Anotación de hoy</p>
              <p className={styles.savedNote}>{diary.note || diary.covered}</p>
              <ListenButton
                text={diary.note || diary.covered}
                what="la anotación"
                simId="escuchar"
              />
            </div>
          )}
        </Panel>

        <Panel
          id="material"
          title="Material de la clase"
          description="Sube la partitura en PDF; tus estudiantes la ven en su panel."
        >
          <div className={styles.upload}>
            <input
              ref={fileInput}
              id="partitura"
              type="file"
              aria-label="Partitura en PDF"
              tabIndex={-1}
              accept="application/pdf"
              className="visually-hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                addMaterial(file.name);
                toast.show(`Partitura subida: ${file.name}`);
                e.target.value = '';
              }}
            />
            <Button variant="secondary" onClick={() => fileInput.current?.click()}>
              Subir PDF
            </Button>
            <Button
              variant="quiet"
              data-sim="partitura-ejemplo"
              onClick={() => {
                addMaterial(SAMPLE_SCORE_FILE);
                toast.show(`Partitura subida: ${SAMPLE_SCORE_FILE}`);
              }}
            >
              Usar la partitura de ejemplo
            </Button>
          </div>
          <p className={styles.hint}>Demo: el archivo no sale de este navegador.</p>
          {materials.length > 0 && (
            <ul className={styles.files}>
              {materials.map((name) => (
                <li key={name} className={styles.file}>
                  <span className={styles.fileIcon} aria-hidden="true">
                    PDF
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <Panel
        id="indicadores-clase"
        title="Indicadores de tu clase"
        aside={
          <Link href="/profesor/indicadores" className={styles.link} data-sim="ver-indicadores">
            Ver todos los indicadores
          </Link>
        }
      >
        <div className={styles.stats}>
          <Stat label="Asistencia en 8 semanas" value={formatPercent(attendanceRate)} />
          <Stat
            label="Promedio del periodo"
            value={groupPeriod === null ? '–' : formatScore(groupPeriod)}
          />
          <Stat
            label="Necesitan apoyo"
            value={String(needsSupport.length)}
            detail={
              needsSupport.length
                ? needsSupport.map((s) => s.name).join(', ')
                : 'Nadie en este grupo'
            }
            tone={needsSupport.length ? 'support' : 'success'}
          />
        </div>
      </Panel>

      {toast.node}
    </div>
  );
}
