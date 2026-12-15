import { useId } from 'react';
import { Input, type InputProps } from '@/components/atoms/Input/Input';
import styles from './FormField.module.css';

export interface FormFieldProps extends Omit<InputProps, 'id' | 'needsSupport'> {
  label: string;
  hint?: string;
  /** Mensaje que orienta cuando el valor necesita apoyo. */
  supportMessage?: string;
}

export function FormField({ label, hint, supportMessage, ...inputProps }: FormFieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const supportId = supportMessage ? `${id}-support` : undefined;
  const describedBy = [hintId, supportId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <Input
        id={id}
        aria-describedby={describedBy}
        needsSupport={Boolean(supportMessage)}
        {...inputProps}
      />
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {supportMessage && (
        <p id={supportId} className={styles.support}>
          {supportMessage}
        </p>
      )}
    </div>
  );
}
