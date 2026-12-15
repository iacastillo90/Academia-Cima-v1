import type { ReactNode } from 'react';
import { RoleShell } from '@/components/templates/RoleShell/RoleShell';

const NAV = [
  { href: '/estudiante', label: 'Inicio' },
  { href: '/estudiante/progreso', label: 'Progreso' },
  { href: '/estudiante/tareas', label: 'Tareas' },
  { href: '/estudiante/boletin', label: 'Boletín' },
] as const;

export default function EstudianteLayout({ children }: { children: ReactNode }) {
  return (
    <RoleShell role="estudiante" nav={NAV}>
      {children}
    </RoleShell>
  );
}
