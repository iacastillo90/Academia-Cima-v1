/**
 * Tokens para JS (GSAP, React Three Fiber, Rive), donde no llegan las variables CSS.
 * Deben coincidir con tokens.css. Fuente: .claude/skills/cima-design/references/tokens.md
 */

export const color = {
  niebla: '#F4F1EC',
  piedra: '#2B2A33',
  noche: '#14131A',
  alba: '#E8B65A',
  brasa: '#C8643B',
  cielo: '#B9CBD9',
  musgo: '#5E7A5A',
  latente: '#9A93A8',
} as const;

export const instrumentColor = {
  piano: '#EFE6D2',
  canto: '#E8B65A',
  guitarra: '#8C6A3F',
  bateria: '#B8502A',
} as const;

/** Curvas como arreglos cubic-bezier, para motion y GSAP (CustomEase). */
export const ease = {
  ascenso: [0.22, 1, 0.36, 1],
  respiro: [0.45, 0, 0.55, 1],
} as const;

/** Duraciones en milisegundos. */
export const duration = {
  micro: 150,
  ui: 250,
  vista: 400,
  celebracion: 1000,
  respiro: 5000,
} as const;
