import type { InputHTMLAttributes } from 'react';
import styles from './Input.module.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Marca el campo como "necesita apoyo" (nunca rojo de alarma). */
  needsSupport?: boolean;
}

export function Input({ needsSupport = false, className, ...rest }: InputProps) {
  const classes = [styles.input, needsSupport && styles.support, className]
    .filter(Boolean)
    .join(' ');
  return <input className={classes} aria-invalid={needsSupport || undefined} {...rest} />;
}
