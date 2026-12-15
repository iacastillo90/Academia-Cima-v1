/** Escala de notas de CIMA: de 0,0 a 5,0 con un decimal como máximo. */
export const MIN_SCORE = 0;
export const MAX_SCORE = 5;

// Un dígito, y si hay decimales, uno solo con coma o punto: "4", "4,3", "4.3".
const SCORE_FORMAT = /^\d(?:[.,]\d)?$/;

/**
 * Convierte "4,3" en 4.3. Devuelve null si el texto no es una nota válida:
 * vacío, fuera de 0,0–5,0, con más de un decimal o en otro formato ("0x5", "1e0", "+4").
 * Vive fuera de los componentes de cliente para poder usarse también en el servidor.
 */
export function parseScore(raw: string): number | null {
  const trimmed = raw.trim();
  if (!SCORE_FORMAT.test(trimmed)) return null;
  const n = Number(trimmed.replace(',', '.'));
  return n >= MIN_SCORE && n <= MAX_SCORE ? n : null;
}
