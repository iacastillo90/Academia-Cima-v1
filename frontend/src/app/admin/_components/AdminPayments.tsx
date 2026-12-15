'use client';

import { Button } from '@/components/atoms/Button/Button';
import { Panel } from '@/components/molecules/Panel/Panel';
import { Stat } from '@/components/molecules/Stat/Stat';
import { useToast } from '@/components/organisms/ToastHost/ToastHost';
import { INSTRUMENT_NAME } from '@/lib/demo/catalog';
import { financeSummary, paymentRows } from '@/lib/demo/school';
import { firstName } from '@/lib/demo/students';
import { formatCOP, formatPercent } from '@/lib/format';
import { useDemo } from '@/stores/demo';
import styles from './Admin.module.css';

const STATUS = { 'al-dia': 'Al día', pendiente: 'Pendiente', atrasado: 'Atrasado' } as const;

/** Pagos y reporte financiero del mes. Pasarela real después de la demo (D-022). */
export function AdminPayments() {
  const rows = paymentRows();
  const finance = financeSummary();
  const reminders = useDemo((s) => s.reminders);
  const sendReminder = useDemo((s) => s.sendReminder);
  const toast = useToast();
  const overdue = rows.filter((r) => r.student.payment === 'atrasado');
  const pending = rows.filter((r) => r.student.payment === 'pendiente');
  const maxHistory = Math.max(...finance.history.map((h) => h.collected));
  const collectedRate = finance.collected / finance.expected;
  const previous = finance.history.at(-2)!.collected;
  // Si se cobra lo pendiente, diciembre cierra en lo esperado; se compara con noviembre.
  const growth = (finance.expected - previous) / previous;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Pagos</h1>
        <p className={styles.lead}>Diciembre de 2026. Montos en pesos colombianos.</p>
      </header>

      <div className={styles.stats}>
        <Stat
          label="Recaudado"
          value={formatCOP(finance.collected)}
          detail={`${formatPercent(collectedRate)} de lo esperado`}
          tone="success"
        />
        <Stat
          label="Pendiente del mes"
          value={formatCOP(finance.pending)}
          detail={`${pending.length} estudiantes`}
        />
        <Stat
          label="Atrasado"
          value={formatCOP(finance.overdue)}
          detail={`${overdue.length} estudiantes`}
          tone="support"
        />
        <Stat
          label="Matrículas nuevas"
          value={formatCOP(finance.enrollments)}
          detail="1 en diciembre"
        />
      </div>

      <Panel
        id="atrasados"
        title="Pagos atrasados"
        description="Un recordatorio amable suele bastar. En la demo no se envía nada."
      >
        <ul className={styles.list}>
          {overdue.map(({ student, owed }) => (
            <li key={student.id} className={styles.payRow}>
              <div>
                <p className={styles.payName}>{student.name}</p>
                <p className={styles.payMeta}>
                  {INSTRUMENT_NAME[student.instrument]} · {student.daysLate} días de atraso
                  {student.guardian ? ` · acudiente ${student.guardian}` : ''}
                </p>
              </div>
              <span className={styles.payAmount}>{formatCOP(owed)}</span>
              {reminders[student.id] ? (
                <span className={styles.sent}>Recordatorio listo</span>
              ) : (
                <Button
                  size="sm"
                  variant="secondary"
                  data-sim={`recordar-${student.id}`}
                  onClick={() => {
                    sendReminder(student.id);
                    toast.show(`Recordatorio preparado para ${firstName(student.name)}`);
                  }}
                >
                  Preparar recordatorio
                </Button>
              )}
            </li>
          ))}
        </ul>
      </Panel>

      <Panel
        id="reporte-financiero"
        title="Reporte financiero de diciembre"
        aside={
          <Button size="sm" variant="quiet" onClick={() => window.print()}>
            Imprimir
          </Button>
        }
      >
        <div className={styles.financeGrid}>
          <div>
            <h3 className={styles.subTitle}>Recaudo de los últimos 6 meses</h3>
            <ol className={styles.bars} aria-label="Recaudo mensual">
              {finance.history.map((h) => (
                <li key={h.month} className={styles.barItem}>
                  <span
                    className={styles.barFill}
                    style={{ blockSize: `${Math.round((h.collected / maxHistory) * 100)}%` }}
                    aria-hidden="true"
                  />
                  <span className={styles.barLabel}>{h.month.slice(0, 3)}</span>
                  <span className="visually-hidden">
                    {h.month}: {formatCOP(h.collected)}
                  </span>
                </li>
              ))}
            </ol>
            <p className={styles.note}>
              Diciembre lleva {formatPercent(collectedRate)} de lo esperado. Con lo pendiente y lo
              atrasado cobrados, cerraría en {formatCOP(finance.expected)}:{' '}
              {growth >= 0 ? 'un' : 'una baja del'} {formatPercent(Math.abs(growth))}
              {growth >= 0 ? ' más que noviembre' : ' frente a noviembre'}.
            </p>
          </div>
          <div>
            <h3 className={styles.subTitle}>Por instrumento</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Instrumento</th>
                  <th scope="col">Estudiantes</th>
                  <th scope="col">Ingreso esperado</th>
                </tr>
              </thead>
              <tbody>
                {finance.byInstrument.map((row) => (
                  <tr key={row.instrument}>
                    <th scope="row">{INSTRUMENT_NAME[row.instrument]}</th>
                    <td>{row.students}</td>
                    <td>{formatCOP(row.income)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Total</th>
                  <td>{rows.length}</td>
                  <td>{formatCOP(finance.expected)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </Panel>

      <Panel title="Todos los pagos del mes">
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Estudiante</th>
              <th scope="col">Mensualidad</th>
              <th scope="col">Estado</th>
            </tr>
          </thead>
          <tbody>
            {[...rows]
              .sort((a, b) => a.student.name.localeCompare(b.student.name, 'es'))
              .map(({ student, fee }) => (
                <tr key={student.id}>
                  <th scope="row">{student.name}</th>
                  <td>{formatCOP(fee)}</td>
                  <td>
                    <span className={styles.badge} data-status={student.payment}>
                      {STATUS[student.payment]}
                    </span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </Panel>
      {toast.node}
    </div>
  );
}
