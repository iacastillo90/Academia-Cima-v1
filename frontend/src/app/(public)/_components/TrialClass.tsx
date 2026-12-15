'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { FormField } from '@/components/molecules/FormField/FormField';
import { announce } from '@/lib/announce';
import { INSTRUMENTS, INSTRUMENT_NAME, type Instrument } from '@/lib/demo/catalog';
import styles from './TrialClass.module.css';

export interface TrialClassProps {
  label?: string;
  variant?: 'primary' | 'secondary' | 'quiet';
  className?: string;
}

/** Botón y formulario simulado de clase de prueba (DEMO.md escena 0). No envía nada. */
export function TrialClass({
  label = 'Agenda tu clase de prueba',
  variant = 'primary',
  className,
}: TrialClassProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [instrument, setInstrument] = useState<Instrument>('piano');
  const [sent, setSent] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);

  function open() {
    setSent(null);
    setMissing(false);
    dialog.current?.showModal();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setMissing(true);
      return;
    }
    const first = name.trim().split(' ')[0];
    const message = `Listo, ${first}. Te escribimos hoy para agendar tu clase de ${INSTRUMENT_NAME[instrument].toLowerCase()}.`;
    setSent(message);
    announce(message);
  }

  return (
    <>
      <Button variant={variant} className={className} onClick={open} data-sim="clase-prueba">
        {label}
      </Button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={titleId}>
        <div className={styles.inner}>
          <h2 id={titleId} className={styles.title}>
            {sent ? 'Te esperamos' : 'Tu clase de prueba'}
          </h2>
          {sent ? (
            <>
              <p className={styles.sent}>{sent}</p>
              <Button onClick={() => dialog.current?.close()}>Cerrar</Button>
            </>
          ) : (
            <form className={styles.form} onSubmit={submit} noValidate>
              <p className={styles.lead}>Una clase de 45 minutos para conocernos. Sin costo.</p>
              <FormField
                label="Tu nombre"
                name="nombre"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                supportMessage={missing && !name.trim() ? 'Cuéntanos cómo te llamas.' : undefined}
              />
              <FormField
                label="Celular o correo"
                name="contacto"
                autoComplete="email"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                supportMessage={
                  missing && !contact.trim() ? 'Necesitamos un dato para escribirte.' : undefined
                }
              />
              <fieldset className={styles.fieldset}>
                <legend className={styles.legend}>Instrumento</legend>
                <div className={styles.options}>
                  {INSTRUMENTS.map((i) => (
                    <label key={i.id} className={styles.option} data-instrument={i.id}>
                      <input
                        type="radio"
                        name="instrumento"
                        value={i.id}
                        checked={instrument === i.id}
                        onChange={() => setInstrument(i.id)}
                      />
                      {i.name}
                    </label>
                  ))}
                </div>
              </fieldset>
              <p className={styles.note}>Demo: este formulario no envía datos.</p>
              <div className={styles.actions}>
                <Button type="submit">Pedir mi clase</Button>
                <Button
                  variant="quiet"
                  data-sim="cerrar-clase-prueba"
                  onClick={() => dialog.current?.close()}
                >
                  Ahora no
                </Button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
