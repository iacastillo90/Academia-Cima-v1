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

export interface WeightedScore {
  /** Peso de la habilidad dentro de su materia, de 0 a 1. */
  weight: number;
  /** Nota de 0 a 5, o null si todavía no tiene. */
  score: number | null;
}

export interface Average {
  /** Promedio de 0 a 5, o null si no hay ninguna nota. */
  value: number | null;
  /** true si faltó alguna habilidad por calificar. */
  partial: boolean;
}

/**
 * Promedio ponderado de CIMA (D-021): las habilidades sin nota se excluyen y se repondera
 * sobre las calificadas; si faltó alguna, el resultado es parcial. Es la única fórmula de
 * promedio de la plataforma: la usan la Clase de hoy, el boletín y los indicadores.
 */
export function weightedAverage(scores: readonly WeightedScore[]): Average {
  let total = 0;
  let weights = 0;
  let missing = false;
  for (const { weight, score } of scores) {
    if (score === null) {
      missing = true;
      continue;
    }
    total += score * weight;
    weights += weight;
  }
  if (weights === 0) return { value: null, partial: scores.length > 0 };
  return { value: Math.round((total / weights) * 10) / 10, partial: missing };
}

/** Promedio simple de varios promedios (por ejemplo, de varias materias), con la misma regla. */
export function meanOf(values: readonly (number | null)[]): Average {
  return weightedAverage(values.map((score) => ({ weight: 1, score })));
}
