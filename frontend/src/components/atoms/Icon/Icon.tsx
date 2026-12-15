import styles from './Icon.module.css';

/**
 * Íconos de línea propios de CIMA: una sola familia, trazo de 1,6 y puntas redondas.
 * Decorativos por defecto; el texto de al lado es el que nombra la acción.
 */
const PATHS = {
  inicio: 'M4 11.5 12 5l8 6.5M6.5 10v9h11v-9M10 19v-5h4v5',
  clase: 'M5 5.5h14v10H5zM9 19.5h6M12 15.5v4M8.5 9h3M8.5 12h7M15 8.2v1.6',
  indicadores: 'M4.5 19.5h15M7 16v-4M11 16V8.5M15 16v-6M19 16V6',
  progreso: 'M4 19 9.5 9l3.5 5 2.5-3.5L20 19M15 5.5a1.5 1.5 0 1 0 0 .01',
  tareas: 'M9 6.5h10M9 12h10M9 17.5h10M4.5 6.5l1 1 1.8-2M4.5 12l1 1 1.8-2M4.5 17.5l1 1 1.8-2',
  boletin: 'M7 3.5h7l4 4v13H7zM14 3.5v4h4M10 12h5M10 15.5h5',
  academia: 'M3.5 9.5 12 5l8.5 4.5M5.5 10.5v7M10 10.5v7M14 10.5v7M18.5 10.5v7M3.5 19.5h17',
  reportes: 'M6 4h9l3 3v13H6zM9 10h6M9 13.5h6M9 17h3',
  estudiantes:
    'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8M16 11.2a2.6 2.6 0 1 0-.9-5M17 14.4c2 .5 3.2 2 3.5 4.6',
  pagos: 'M3.5 7h17v11h-17zM3.5 10.5h17M7 14.5h3',
  salir: 'M14 5H6.5v14H14M10.5 12h9M16.5 8.5 20 12l-3.5 3.5',
  menu: 'M4.5 7h15M4.5 12h15M4.5 17h15',
  cerrar: 'M6 6l12 12M18 6 6 18',
  correo: 'M4 6.5h16v11H4zM4.5 7l7.5 6 7.5-6',
  telefono:
    'M7 4.5h3l1.5 4-2 1.3a10 10 0 0 0 4.7 4.7l1.3-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 5 6.5a2 2 0 0 1 2-2z',
  ubicacion:
    'M12 20.5s-6-5.6-6-10.5a6 6 0 0 1 12 0c0 4.9-6 10.5-6 10.5zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  reloj: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 7.5V12l3 2',
} as const;

export type IconName = keyof typeof PATHS;

export interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

export function Icon({ name, size = 20, className }: IconProps) {
  return (
    <svg
      className={[styles.icon, className].filter(Boolean).join(' ')}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
