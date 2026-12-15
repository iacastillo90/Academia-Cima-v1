'use client';

import { useEffect, useState } from 'react';
import { announce } from '@/lib/announce';
import styles from './ListenButton.module.css';

export interface ListenButtonProps {
  /** Texto que se lee en voz alta. */
  text: string;
  /** Qué se escucha, para la etiqueta accesible: "la anotación". */
  what?: string;
  simId?: string;
}

/** Lee un texto en voz alta con la voz del navegador (texto a voz, sin servidor). */
export function ListenButton({ text, what = 'el texto', simId }: ListenButtonProps) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  function toggle() {
    const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
    if (!synth) {
      announce('Este navegador no puede leer en voz alta.');
      return;
    }
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-CO';
    const voice = synth.getVoices().find((v) => v.lang.startsWith('es'));
    if (voice) utterance.voice = voice;
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    synth.cancel();
    synth.speak(utterance);
    setSpeaking(true);
  }

  return (
    <button
      type="button"
      className={styles.listen}
      onClick={toggle}
      aria-pressed={speaking}
      data-sim={simId}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true" className={styles.icon}>
        <path d="M3 8h3l4-3.5v11L6 12H3z" />
        <path className={styles.wave} d="M13 7.5a3.5 3.5 0 0 1 0 5M15.2 5.5a6.5 6.5 0 0 1 0 9" />
      </svg>
      <span>{speaking ? 'Detener' : 'Escuchar'}</span>
      <span className="visually-hidden"> {what}</span>
    </button>
  );
}
