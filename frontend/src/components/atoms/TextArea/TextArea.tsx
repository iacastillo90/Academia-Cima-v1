import type { TextareaHTMLAttributes } from 'react';
import styles from './TextArea.module.css';

export type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

/** Texto de varias líneas con el mismo aspecto que Input. */
export function TextArea({ className, rows = 3, ...rest }: TextAreaProps) {
  return (
    <textarea
      rows={rows}
      className={[styles.area, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
}
