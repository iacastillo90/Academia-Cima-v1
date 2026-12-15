'use client';

import { Panel } from '@/components/molecules/Panel/Panel';
import { useToast } from '@/components/organisms/ToastHost/ToastHost';
import { tasksFor } from '@/lib/demo/school';
import { useDemo } from '@/stores/demo';
import { TaskUpload } from './TaskUpload';
import { useStudent } from './useStudent';
import styles from './StudentPages.module.css';

const STATUS = {
  pendiente: 'Por entregar',
  entregada: 'Entregada',
  revisada: 'Con feedback',
  atrasada: 'Atrasada',
} as const;

/** Tareas del estudiante: lo pendiente arriba, lo revisado con su feedback. */
export function StudentTasks() {
  const { student } = useStudent();
  const delivered = useDemo((s) => s.delivered);
  const toast = useToast();
  const tasks = tasksFor(student.id);
  const open = tasks.filter(
    (t) => (t.status === 'pendiente' || t.status === 'atrasada') && !delivered[t.id],
  );
  const rest = tasks.filter((t) => !open.includes(t));

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Tareas</h1>
        <p className={styles.lead}>
          {open.length ? `Tienes ${open.length} por entregar.` : 'Estás al día. Buen trabajo.'}
        </p>
      </header>

      {open.map((task) => (
        <Panel
          key={task.id}
          title={task.status === 'atrasada' ? 'Por entregar, con atraso' : 'Por entregar'}
          description={`Para el ${task.due.toLowerCase()}.`}
          className={task.status === 'atrasada' ? styles.late : undefined}
        >
          <TaskUpload task={task} onDone={(name) => toast.show(`Tarea entregada: ${name}`)} />
        </Panel>
      ))}

      {rest.length > 0 && (
        <Panel title="Anteriores">
          <ul className={styles.tasks}>
            {rest.map((task) => (
              <li key={task.id} className={styles.taskRow}>
                <div>
                  <p className={styles.taskTitle}>{task.title}</p>
                  <p className={styles.taskMeta}>
                    {delivered[task.id] ? `Entregada hoy: ${delivered[task.id]}` : task.due}
                  </p>
                  {task.feedback && <p className={styles.feedback}>{task.feedback}</p>}
                </div>
                <span
                  className={styles.status}
                  data-status={delivered[task.id] ? 'entregada' : task.status}
                >
                  {delivered[task.id] ? STATUS.entregada : STATUS[task.status]}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      )}
      {toast.node}
    </div>
  );
}
