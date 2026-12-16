/**
 * Tokens para JS (GSAP, React Three Fiber, Rive), donde no llegan las variables CSS.
 * Deben coincidir con tokens.css. Fuente: .claude/skills/cima-design/references/tokens.md
 */

export const color = {
  niebla: '#FAF7F2',
  piedra: '#2B2A33',
  noche: '#14131A',
  alba: '#F2B94B',
  brasa: '#D96B40',
  cielo: '#B9CBD9',
  musgo: '#52824E',
  latente: '#9A93A8',
} as const;

export const instrumentColor = {
  piano: '#EFE6D2',
  canto: '#F2B94B',
  guitarra: '#99703F',
  bateria: '#C6562B',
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
