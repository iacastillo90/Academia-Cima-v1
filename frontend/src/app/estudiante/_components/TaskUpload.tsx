'use client';

import { useRef } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import type { Task } from '@/lib/demo/school';
import { useDemo } from '@/stores/demo';
import styles from './TaskUpload.module.css';

/** Archivo de ejemplo para la demo: no hace falta tener una grabación a mano. */
export const SAMPLE_TASK_FILE = 'arpegio-do-mayor-80-pulsos.m4a';

export interface TaskUploadProps {
  task: Task;
  onDone?: (fileName: string) => void;
}

/** Subir una tarea. En la demo el archivo no sale del navegador (D-022). */
export function TaskUpload({ task, onDone }: TaskUploadProps) {
  const delivered = useDemo((s) => s.delivered[task.id]);
  const deliver = useDemo((s) => s.deliver);
  const input = useRef<HTMLInputElement>(null);

  function send(name: string) {
    deliver(task.id, name);
    onDone?.(name);
  }

  return (
    <div className={styles.task}>
      <div className={styles.text}>
        <h3 className={styles.title}>{task.title}</h3>
        <p className={styles.detail}>{task.detail}</p>
      </div>
      {delivered ? (
        <p className={styles.done}>
          <span className={styles.light} aria-hidden="true" />
          Entregada: {delivered}
        </p>
      ) : (
        <div className={styles.actions}>
          <input
            ref={input}
            type="file"
            accept="audio/*,video/*,application/pdf,image/*"
            className="visually-hidden"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) send(file.name);
              e.target.value = '';
            }}
          />
          <Button onClick={() => input.current?.click()}>Subir archivo</Button>
          <Button
            variant="quiet"
            data-sim={`subir-${task.id}`}
            onClick={() => send(SAMPLE_TASK_FILE)}
          >
            Usar la grabación de ejemplo
          </Button>
        </div>
      )}
    </div>
  );
}
