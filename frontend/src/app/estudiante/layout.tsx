import type { ReactNode } from 'react';
import { RoleShell } from '@/components/templates/RoleShell/RoleShell';

const NAV = [
  { href: '/estudiante', label: 'Inicio', icon: 'inicio' },
  { href: '/estudiante/progreso', label: 'Progreso', icon: 'progreso' },
  { href: '/estudiante/tareas', label: 'Tareas', icon: 'tareas' },
  { href: '/estudiante/boletin', label: 'Boletín', icon: 'boletin' },
] as const;

export default function EstudianteLayout({ children }: { children: ReactNode }) {
  return (
    <RoleShell role="estudiante" nav={NAV}>
      {children}
    </RoleShell>
  );
}
