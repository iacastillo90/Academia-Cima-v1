'use client';

import { useId, useState, type FormEvent } from 'react';
import { Button } from '@/components/atoms/Button/Button';
import { FormField } from '@/components/molecules/FormField/FormField';
import { announce } from '@/lib/announce';
import styles from './ContactForm.module.css';

/** Formulario de contacto de la demo: valida y confirma, pero no envía nada. */
export function ContactForm() {
  const messageId = useId();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [missing, setMissing] = useState(false);
  const [sent, setSent] = useState<string | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setMissing(true);
      return;
    }
    const first = name.trim().split(' ')[0];
    const text = `Gracias, ${first}. Te respondemos en el día hábil siguiente.`;
    setSent(text);
    announce(text);
  }

  if (sent) {
    return (
      <div className={styles.sent}>
        <p className={styles.sentText}>{sent}</p>
        <p className={styles.note}>Demo: el mensaje no salió de esta página.</p>
        <Button
          variant="secondary"
          onClick={() => {
            setSent(null);
            setName('');
            setContact('');
            setMessage('');
            setMissing(false);
          }}
        >
          Escribir otro mensaje
        </Button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate aria-label="Escríbenos">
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
          missing && !contact.trim() ? 'Necesitamos un dato para responderte.' : undefined
        }
      />
      <div className={styles.field}>
        <label htmlFor={messageId} className={styles.label}>
          Tu mensaje <span className={styles.optional}>(opcional)</span>
        </label>
        <textarea
          id={messageId}
          name="mensaje"
          rows={4}
          className={styles.textarea}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <p className={styles.note}>Demo: este formulario no envía datos.</p>
      <div>
        <Button type="submit">Enviar mensaje</Button>
      </div>
    </form>
  );
}
