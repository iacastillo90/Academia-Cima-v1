'use client';

import { useState } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { TextArea } from '@/components/atoms/TextArea/TextArea';
import { Panel } from '@/components/molecules/Panel/Panel';
import { useToast } from '@/components/organisms/ToastHost/ToastHost';
import { TODAY_CLASSES, draftWeeklyReport } from '@/lib/demo/school';
import { getStudent } from '@/lib/demo/students';
import { useDemo } from '@/stores/demo';
import styles from './Admin.module.css';

/**
 * Reporte semanal IA en borrador: las cifras vienen del sistema y la redacción (simulada, sin
 * servidor, D-022) solo las cita. Nada llega a las familias hasta que una persona lo aprueba.
 */
export function WeeklyReport() {
  const report = draftWeeklyReport('laura');
  const status = useDemo((s) => s.report.status);
  const edits = useDemo((s) => s.report.edits);
  const { editReport, approveReport } = useDemo.getState();
  const [editing, setEditing] = useState<number | null>(null);
  const [draft, setDraft] = useState('');
  const toast = useToast();
  const families = TODAY_CLASSES.laura.studentIds.map(getStudent).filter((s) => s.guardian).length;
  const approved = status === 'aprobado';

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Reporte semanal</h1>
        <p className={styles.lead}>
          Piano de Laura · {report.week}. La IA redacta con las cifras del sistema; tú revisas y
          apruebas.
        </p>
      </header>

      <Panel
        id="reporte"
        title="Borrador para las familias"
        aside={
          <span className={styles.badge} data-status={status}>
            {approved ? 'Aprobado' : 'Borrador'}
          </span>
        }
      >
        <div className={styles.figures} aria-label="Cifras del sistema">
          {report.figures.map((f) => (
            <div key={f.label} className={styles.figure}>
              <span className={styles.figureLabel}>{f.label}</span>
              <span className={styles.figureValue}>{f.value}</span>
            </div>
          ))}
        </div>
        <p className={styles.note}>
          Estas cifras las calcula la plataforma. El texto solo las repite tal cual.
        </p>

        <div className={styles.report}>
          {report.paragraphs.map((original, i) => {
            const text = edits[i] ?? original;
            const isEditing = editing === i;
            return (
              <div key={i} className={styles.paragraph} data-edited={edits[i] ? true : undefined}>
                {isEditing ? (
                  <>
                    <label className="visually-hidden" htmlFor={`parrafo-${i}`}>
                      Párrafo {i + 1}
                    </label>
                    <TextArea
                      id={`parrafo-${i}`}
                      rows={4}
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      data-sim={`parrafo-${i}`}
                    />
                    <div className={styles.inline}>
                      <Button
                        size="sm"
                        data-sim={`guardar-parrafo-${i}`}
                        onClick={() => {
                          editReport(i, draft);
                          setEditing(null);
                          toast.show('Cambio guardado en el borrador');
                        }}
                      >
                        Guardar cambio
                      </Button>
                      <Button size="sm" variant="quiet" onClick={() => setEditing(null)}>
                        Cancelar
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <p>{text}</p>
                    {!approved && (
                      <Button
                        size="sm"
                        variant="quiet"
                        data-sim={`editar-parrafo-${i}`}
                        onClick={() => {
                          setDraft(text);
                          setEditing(i);
                        }}
                      >
                        Editar
                      </Button>
                    )}
                    {edits[i] && <span className={styles.editedTag}>Editado por coordinación</span>}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {approved ? (
          <p className={styles.approved} role="status">
            Aprobado. Quedó listo para las {families} familias del grupo; se envía con el resto de
            comunicaciones del viernes.
          </p>
        ) : (
          <div className={styles.inline}>
            <Button
              data-sim="aprobar-reporte"
              disabled={editing !== null}
              onClick={() => {
                approveReport();
                toast.show('Reporte aprobado');
              }}
            >
              Aprobar reporte
            </Button>
            <p className={styles.note}>Nada llega a las familias sin esta aprobación.</p>
          </div>
        )}
      </Panel>
      {toast.node}
    </div>
  );
}
