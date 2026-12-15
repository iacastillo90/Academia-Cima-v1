const score = new Intl.NumberFormat('es-CO', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const percent = new Intl.NumberFormat('es-CO', { style: 'percent', maximumFractionDigits: 1 });
const cop = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

/** 4,3 */
export const formatScore = (value: number) => score.format(value);
/** 87,5 % (recibe 0,875) */
export const formatPercent = (ratio: number) => percent.format(ratio);
/** $ 1.234.567 */
export const formatCOP = (value: number) => cop.format(value);

/** "Laura Méndez" → "LM" */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
